// The name of a kingdom: which ones are possible, that there is only one of each, and who may give it.
import assert from 'node:assert/strict';
import { after, before, beforeEach, test } from 'node:test';
import { nameKingdom } from '../../lib/kingdom-name.mjs';
import { whoAmI } from '../../lib/login.mjs';
import { FakeSupabase, addPlayer, call, makeDatabase, makeRequest, makeServices, makeUser } from './helpers.mjs';

const PATH = '/api/me';
let database;
let services;
let ada;
let ben;
before(async () => {
  database = await makeDatabase();
});
beforeEach(async () => {
  await database.postgres.exec('DELETE FROM auth.users');
  services = makeServices(new FakeSupabase(), database);
  ada = await addPlayer(services);
  ben = await addPlayer(services, makeUser({ email: 'ben@example.com' }));
});
after(() => database.postgres.close());

const send = (player, body, options) => call(nameKingdom, makeRequest(PATH, { method: 'PUT', cookie: player?.cookie, body, ...options }), services);
const nameIt = (player, kingdomName) => send(player, { kingdomName });
const nameOf = async (player) => (await call(whoAmI, makeRequest(PATH, { cookie: player.cookie }), services)).body.user.kingdomName;
const forgetName = () => database.postgres.exec('DELETE FROM public.kingdom_names; DELETE FROM public.idea_uses');

test('a new player has no name, and nothing of the Google account is taken for it', async () => {
  assert.equal(await nameOf(ada), null);
  const { status, body } = await nameIt(ada, '  Ada\u2019s   Land ');
  assert.deepEqual([status, body], [200, { kingdomName: "Ada's Land" }]);
  assert.equal(await nameOf(ada), "Ada's Land");
  assert.equal(await nameOf(ben), null);
});

test('letters of every language, digits, spaces, - and \' are fine', async () => {
  const names = ['Ab', 'Árvíztűrő Tükörfúrógép', 'Королевство 7', '王国', 'ممלכה', 'राज्य', 'مملكة الشمس', 'ประเทศไทย', "Rock 'n' Roll", "'s-Hertogenbosch", 'a'.repeat(24), '7 - 7'];
  for (const name of names) {
    await forgetName();
    const { status, body } = await nameIt(ada, name);
    assert.deepEqual([status, body.kingdomName], [200, name.normalize('NFKC')], name);
  }
});

test('nothing invisible, no other signs, not too short and not too long', async () => {
  const names = [
    '', 'A', ' A ', 'a'.repeat(25), '--', "- '", 'a@b.example', '<b>x</b>', 'Ada!', 'Ada_', 'Ada 👑', 'A/B',
    'A\u200bda', 'A\u200dda', 'A\u202eda', 'A\u2066da', '\u3164\u3164', 'Ada\u115f', 'A\u034fda', 'A\u0000da', 'A\u00adda', `A${'\u0301'.repeat(6)}`, '\u0301\u0301a',
    undefined, null, 5, ['Ada'], { name: 'Ada' },
  ];
  for (const name of names) {
    const { status } = await nameIt(ada, name);
    assert.equal(status, 400, JSON.stringify(name));
  }
  assert.equal(await nameOf(ada), null);
});

test('capital letters, more spaces and other forms of the same letters make no new name', async () => {
  await nameIt(ada, 'Őrség Straße');
  for (const name of ['őrség straße', 'ŐRSÉG  STRASSE', 'O\u030brse\u0301g Straße', 'Őrség\u00a0Straße']) {
    const { status, body } = await nameIt(ben, name);
    assert.deepEqual([status, body.trouble], [409, 'kingdom_name_taken'], name);
  }
  assert.equal(await nameOf(ben), null);
  assert.equal((await nameIt(ben, 'Őrség')).status, 200);
});

test('of two who want the same name at the same moment one gets it', async () => {
  const answers = await Promise.all([nameIt(ada, 'Avalon'), nameIt(ben, 'avalon')]);
  assert.deepEqual(answers.map(({ status }) => status).sort(), [200, 409]);
});

test('a slip can be put right at once, and after that once a day', async () => {
  await nameIt(ada, 'Avalom');
  assert.equal((await nameIt(ada, 'Avalon')).status, 200);
  assert.equal((await nameIt(ada, 'Avalon')).status, 200, 'the same name is no change');
  const early = await nameIt(ada, 'Camelot');
  assert.deepEqual([early.status, early.body.trouble], [429, 'kingdom_name_too_soon']);
  assert.equal(await nameOf(ada), 'Avalon');
  await database.postgres.exec("UPDATE public.kingdom_names SET changed_at = now() - interval '25 hours'");
  assert.equal((await nameIt(ada, 'Camelot')).status, 200);
  assert.equal((await nameIt(ben, 'Avalon')).status, 200, 'the old name is free');
  await database.postgres.exec("UPDATE public.kingdom_names SET changed_at = null");
  assert.equal((await nameIt(ada, 'AVALON')).body.trouble, 'kingdom_name_taken');
});

test('only with a session, from our own page, and not without end', async () => {
  const body = { kingdomName: 'Avalon' };
  assert.equal((await send(null, body)).status, 401);
  for (const origin of ['https://evil.example', null]) assert.equal((await send(ada, body, { origin })).status, 403);
  assert.equal((await send(ada, body, { type: 'text/plain' })).status, 415);
  await database.postgres.query("INSERT INTO public.idea_uses VALUES ($1, 'change', (now() at time zone 'utc')::date, 300)", [ada.user.id]);
  assert.equal((await send(ada, body)).status, 429);
  assert.equal(await nameOf(ada), null);
});

test('when the database does not answer nobody is taken for somebody without a name', async () => {
  const failing = { ...services, database: { call: () => Promise.reject(new Error('down')) } };
  const { status } = await call(whoAmI, makeRequest(PATH, { cookie: ada.cookie }), failing);
  assert.equal(status, 500);
});
