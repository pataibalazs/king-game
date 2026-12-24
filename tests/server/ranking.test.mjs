// The two rankings, from the request to the database.
import assert from 'node:assert/strict';
import { after, before, beforeEach, test } from 'node:test';
import { deleteAccount } from '../../lib/account.mjs';
import { hideRanked, joinRanking, leaveRanking, readRankings } from '../../lib/ranking.mjs';
import { NUMBERS } from '../../lib/ranking-numbers.mjs';
import { readSave, writeSave } from '../../lib/saves.mjs';
import { HonestPlayer, openGame } from './honest-player.mjs';
import { FakeSupabase, addPlayer, call, makeDatabase, makeRequest, makeServices, makeUser } from './helpers.mjs';

const HOUR = 3600 * 1000;
const PATH = '/api/ranking';
let database;
let services;
let ada;
let ben;
let admin;
before(async () => {
  database = await makeDatabase();
});
beforeEach(async () => {
  await database.postgres.exec('DELETE FROM auth.users');
  services = makeServices(new FakeSupabase(), database);
  ada = await addPlayer(services);
  ben = await addPlayer(services, makeUser({ email: 'ben@example.com' }));
  admin = await addPlayer(services, makeUser({ email: 'admin@example.com' }));
});
after(() => database.postgres.close());

const send = (handle, method, player, body, options) => call(handle, makeRequest(PATH, { method, cookie: player?.cookie, body, ...options }), services);
const join = (player, body = {}, options) => send(joinRanking, 'POST', player, body, options);
const leave = (player, body = {}, options) => send(leaveRanking, 'DELETE', player, body, options);
const hide = (player, body, options) => send(hideRanked, 'PATCH', player, body, options);
const look = () => call(readRankings, makeRequest(PATH), services);
const lookAs = (player) => call(readRankings, makeRequest(`${PATH}?me`, { cookie: player.cookie }), services);
const save = (player, kingdom, savedAt, baseSavedAt = null, values = {}) => send(writeSave, 'PUT', player, { kingdom, savedAt, baseSavedAt, ...values });

// A kingdom that was really played until a day, a few hours ago.
function playedUntil(day, seed) {
  const game = openGame(seed);
  const player = new HonestPlayer(game, { now: Date.now() - 6 * HOUR });
  while (player.day < day) player.playDay({ buys: false });
  return player;
}

async function addKingdom(player, name, day, seed) {
  const played = playedUntil(day, seed);
  const kingdom = played.save();
  assert.equal((await save(player, kingdom, played.now)).status, 200);
  assert.equal((await join(player, { name })).status, 200);
  return { played, kingdom, savedAt: played.now };
}

test('nobody is shown before joining, and leaving takes effect at once', async () => {
  const played = playedUntil(5, 1);
  await save(ada, played.save(), played.now);
  assert.deepEqual((await look()).body, { people: [], gold: [], mine: null, hidden: null });
  const { mine } = (await lookAs(ada)).body;
  assert.deepEqual(mine, { name: null, isJoined: false, isHidden: false, isSaved: true, trouble: null });
  assert.equal((await join(ada)).body.trouble, 'name_needed');
  assert.deepEqual((await look()).body.people, []);
  assert.deepEqual((await join(ada, { name: 'Ada' })).body, { joined: true });
  const { gold, people } = played.stock.amounts();
  const { body } = await look();
  assert.deepEqual(body.people, [{ place: 1, name: 'Ada', amount: people, day: 5, isMine: false }]);
  assert.deepEqual(body.gold, [{ place: 1, name: 'Ada', amount: Math.floor(gold), day: 5, isMine: false }]);
  assert.equal((await lookAs(ada)).body.gold[0].isMine, true);
  assert.deepEqual((await leave(ada)).body, { joined: false });
  assert.deepEqual((await look()).body.people, []);
  assert.equal((await join(ada)).status, 200, 'the nickname is known now');
  assert.equal((await look()).body.people.length, 1);
});

test('the numbers in a request to join count for nothing', async () => {
  await addKingdom(ada, 'Ada', 3, 2);
  const honest = (await look()).body;
  await join(ada, { gold: 1e9, people: 1e9, day: 99, result: { gold: 1e9 }, kingdom: { stock: { gold: 1e9 } } });
  assert.deepEqual((await look()).body, honest);
});

test('no answer holds an id, an address or the name at Google', async () => {
  await addKingdom(ada, 'Ada', 3, 3);
  await addKingdom(admin, 'Boss', 4, 4);
  const answers = [await look(), await lookAs(ada), await lookAs(admin)];
  const text = JSON.stringify(answers.map(({ body }) => body));
  for (const secret of [ada.user.id, admin.user.id, 'example.com', 'Ada King', 'googleusercontent']) assert.equal(text.includes(secret), false, secret);
  const keys = Object.keys(answers[0].body.people[0]);
  assert.deepEqual(keys.sort(), ['amount', 'day', 'isMine', 'name', 'place']);
});

test('the public list may be kept for a short time, the personal one never', async () => {
  assert.equal((await look()).headers.get('cache-control'), 'public, max-age=0, s-maxage=30');
  assert.match((await lookAs(ada)).headers.get('cache-control'), /no-store/);
  const withCookie = await call(readRankings, makeRequest(PATH, { cookie: ada.cookie }), services);
  assert.equal(withCookie.body.mine, null, 'without ?me a cookie changes nothing');
  assert.deepEqual(withCookie.cookies, []);
  const stranger = await call(readRankings, makeRequest(`${PATH}?me`), services);
  assert.deepEqual([stranger.status, stranger.body.mine, stranger.body.hidden], [200, null, null]);
});

test('ten places, the own one below them, and the same place for the same amount on the same day', async () => {
  const amounts = [50, 90, 90, 80, 70, 60, 40, 30, 20, 10, 9, 8];
  for (const [i, amount] of amounts.entries()) {
    const player = await addPlayer(services, makeUser({ email: `p${i}@example.com` }));
    const values = [player.user.id, amount, amount * 2];
    await database.postgres.query('INSERT INTO public.idea_names VALUES ($1, $2)', [player.user.id, `Player ${i}`]);
    await database.postgres.query("INSERT INTO public.ranking VALUES ($1, true, false, $2, $3, 5, null, '{}')", values);
    amounts[i] = { amount, player };
  }
  const { people, gold } = (await look()).body;
  assert.deepEqual(gold.map(({ place }) => place), [1, 1, 3, 4, 5, 6, 7, 8, 9, 10]);
  assert.deepEqual(people.map(({ amount }) => amount), [180, 180, 160, 140, 120, 100, 80, 60, 40, 20]);
  const last = (await lookAs(amounts[11].player)).body.gold;
  assert.equal(last.length, 11);
  assert.deepEqual(last[10], { place: 12, name: 'Player 11', amount: 8, day: 5, isMine: true });
  assert.equal((await lookAs(amounts[1].player)).body.gold.length, 10);
});

test('a kingdom in debt is saved, and stands last with the amount as it is', async () => {
  const hasDebts = NUMBERS.leastGold < 0;
  const { kingdom, savedAt } = await addKingdom(ada, 'Ada', 4, 14);
  await addKingdom(ben, 'Ben', 4, 15);
  const poor = structuredClone(kingdom);
  Object.assign(poor.stock, { gold: -120, bread: -7, wood: -3, happiness: -5 });
  assert.equal((await save(ada, poor, savedAt + 1, savedAt)).status, 200);
  assert.deepEqual((await send(readSave, 'GET', ada)).body.kingdom, poor);
  const { gold } = (await look()).body;
  const rows = gold.map(({ place, name, amount }) => [place, name, name === 'Ada' ? amount : 'some']);
  assert.deepEqual(rows, hasDebts ? [[1, 'Ben', 'some'], [2, 'Ada', -120]] : [[1, 'Ben', 'some']]);
});

test('a kingdom that cannot be real is saved, but not ranked, until it is real again', async () => {
  const { kingdom, savedAt } = await addKingdom(ada, 'Ada', 6, 5);
  const lie = structuredClone(kingdom);
  lie.stock.gold += 100000;
  assert.equal((await save(ada, lie, savedAt + 1, savedAt)).status, 200);
  assert.deepEqual((await send(readSave, 'GET', ada)).body.kingdom, lie);
  assert.deepEqual((await look()).body.gold, []);
  const { mine } = (await lookAs(ada)).body;
  assert.deepEqual([mine.isJoined, mine.trouble], [true, 'impossible']);
  assert.equal((await save(ada, lie, savedAt + 2, savedAt + 1)).status, 200);
  assert.deepEqual((await look()).body.gold, [], 'not at the second time either');
  await leave(ada);
  await join(ada);
  assert.deepEqual((await look()).body.gold, [], 'joining again does not help');
  assert.equal((await save(ada, kingdom, savedAt + 3, savedAt + 2)).status, 200);
  assert.equal((await look()).body.gold.length, 1);
});

test('the mark of the admin panel stays, also when the next save comes without it or at the same moment', async () => {
  const { kingdom, savedAt } = await addKingdom(ada, 'Ada', 6, 6);
  const marked = { ...kingdom, panelChanges: 1 };
  await save(ada, marked, savedAt + 1, savedAt);
  assert.equal((await lookAs(ada)).body.mine.trouble, 'marked');
  for (const isChosen of [false, true]) await save(ada, kingdom, savedAt + 1, savedAt + 1, { isChosen });
  assert.equal((await lookAs(ada)).body.mine.trouble, 'marked');
  const unaware = { gold: 5, people: 5, day: 5, trouble: null, notes: { proof: null, markedAt: null } };
  const values = { player: ada.user.id, new_kingdom: kingdom, new_saved_at: savedAt + 2, base_saved_at: savedAt + 1, result: unaware };
  assert.equal(await database.call('write_judged_save', values), true);
  assert.deepEqual((await look()).body.gold, []);
});

test('kingdoms from before the ranking are judged when their player joins, with the mark as well', async () => {
  const played = playedUntil(8, 7);
  const kingdom = played.save();
  await database.call('write_save', { player: ada.user.id, new_kingdom: kingdom, new_saved_at: played.now, base_saved_at: null });
  await database.call('write_save', { player: ben.user.id, new_kingdom: { ...kingdom, panelChanges: 3 }, new_saved_at: played.now, base_saved_at: null });
  await join(ada, { name: 'Ada' });
  await join(ben, { name: 'Ben' });
  assert.deepEqual((await look()).body.people.map(({ name }) => name), ['Ada']);
  assert.equal((await lookAs(ben)).body.mine.trouble, 'marked');
  // and when the next save comes first
  await database.postgres.exec('DELETE FROM public.ranking');
  await save(ben, kingdom, played.now + 1, played.now);
  assert.equal((await lookAs(ben)).body.mine.trouble, 'marked');
});

test('somebody without a save can join, and is shown with the first one', async () => {
  await join(ada, { name: 'Ada' });
  assert.deepEqual((await lookAs(ada)).body.mine, { name: 'Ada', isJoined: true, isHidden: false, isSaved: false, trouble: null });
  assert.deepEqual((await look()).body.people, []);
  const played = playedUntil(2, 8);
  await save(ada, played.save(), played.now);
  assert.equal((await look()).body.people.length, 1);
});

test('a refused save changes nothing in the ranking', async () => {
  const { kingdom, savedAt } = await addKingdom(ada, 'Ada', 4, 9);
  const before = (await look()).body;
  assert.equal((await save(ada, { ...kingdom, panelChanges: 1 }, savedAt + 5, savedAt - 1)).status, 409);
  assert.deepEqual((await look()).body, before);
});

test('when judging fails the kingdom is saved all the same', async () => {
  const failing = { ...database, call: (name, values) => (name === 'find_ranking_notes' ? Promise.reject(new Error('down')) : database.call(name, values)) };
  const played = playedUntil(2, 10);
  const request = makeRequest('/api/save', { method: 'PUT', cookie: ada.cookie, body: { kingdom: played.save(), savedAt: played.now, baseSavedAt: null } });
  assert.equal((await call(writeSave, request, { ...services, database: failing })).status, 200);
  assert.equal((await send(readSave, 'GET', ada)).body.savedAt, played.now);
});

test('an admin hides an entry, and it stays hidden when its player leaves and joins again', async () => {
  await addKingdom(ada, 'Ada', 3, 11);
  for (const player of [ada, ben]) assert.equal((await hide(player, { name: 'Ada', isHidden: true })).status, 403);
  assert.equal((await hide(null, { name: 'Ada', isHidden: true })).status, 401);
  assert.equal((await hide(admin, { name: 'Ada', isHidden: true })).status, 200);
  assert.deepEqual((await look()).body.people, []);
  await leave(ada);
  await join(ada);
  assert.deepEqual((await look()).body.people, []);
  assert.equal((await lookAs(ada)).body.mine.isHidden, true);
  assert.equal((await lookAs(ada)).body.hidden, null, 'only admins see who is hidden');
  assert.deepEqual((await lookAs(admin)).body.hidden, ['Ada']);
  assert.equal((await hide(admin, { name: 'Ada', isHidden: false })).status, 200);
  assert.equal((await look()).body.people.length, 1);
  assert.equal((await hide(admin, { name: 'Nobody', isHidden: true })).status, 404);
  for (const body of [{}, { name: 5, isHidden: true }, { name: 'Ada' }, { name: 'Ada', isHidden: 'yes' }]) assert.equal((await hide(admin, body)).status, 400, JSON.stringify(body));
});

test('changes need a session and our own page, and there is a limit', async () => {
  for (const act of [join, leave]) {
    assert.equal((await act(null)).status, 401);
    for (const origin of ['https://evil.example', null]) assert.equal((await act(ada, {}, { origin })).status, 403);
    assert.equal((await act(ada, {}, { type: 'text/plain' })).status, 415);
  }
  await join(ada, { name: 'Ada' });
  assert.equal((await join(ben, { name: 'ADA' })).body.trouble, 'name_taken');
  for (const name of ['x@example.com', '<b>', ' ', 'a'.repeat(21)]) assert.equal((await join(ben, { name })).status >= 400, true, name);
  await database.postgres.query("UPDATE public.idea_uses SET uses = 100000 WHERE player_id = $1", [ada.user.id]);
  assert.equal((await join(ada)).status, 429);
  assert.equal((await leave(ada)).status, 200, 'leaving is always possible');
});

test('a deleted account is gone from the ranking, and a new nickname is shown there', async () => {
  await addKingdom(ada, 'Ada', 3, 12);
  await addKingdom(ben, 'Ben', 3, 13);
  await send(deleteAccount, 'DELETE', ada, {});
  assert.deepEqual((await look()).body.people.map(({ name }) => name), ['Ben']);
  assert.equal((await database.postgres.query('SELECT 1 FROM public.ranking')).rows.length, 1);
  await database.postgres.exec("UPDATE public.idea_names SET name = 'Benedict'");
  assert.deepEqual((await look()).body.gold.map(({ name }) => name), ['Benedict']);
});

test('without a database the ranking says so', async () => {
  const answer = await call(readRankings, makeRequest(PATH), { ...services, database: null });
  assert.equal(answer.status >= 500, true);
  assert.doesNotMatch(answer.headers.get('cache-control') ?? '', /s-maxage/);
});
