import assert from 'node:assert/strict';
import { after, before, beforeEach, test } from 'node:test';
import { deleteAccount } from '../../lib/account.mjs';
import { readIdeas, voteForIdea, writeAnswer, writeIdea } from '../../lib/ideas.mjs';
import { nameKingdom } from '../../lib/kingdom-name.mjs';
import { whoAmI } from '../../lib/login.mjs';
import { readSave, writeSave } from '../../lib/saves.mjs';
import { FakeSupabase, addPlayer, call, cookieFrom, makeDatabase, makeRequest, makeServices, makeUser } from './helpers.mjs';

const TABLES = ['saves', 'idea_names', 'ideas', 'idea_answers', 'idea_votes', 'idea_uses', 'ranking', 'kingdom_names'];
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

const send = (handle, method, { cookie }, body, options) => call(handle, makeRequest('/api/me', { method, cookie, body, ...options }), services);
const remove = (player, body = {}, options = {}) => send(deleteAccount, 'DELETE', player, body, options);
const isSignedIn = async ({ cookie }) => (await call(whoAmI, makeRequest('/api/me', { cookie }), services)).body.user !== null;

// Everybody has a named kingdom and an idea, answers everybody and votes for everything.
async function fill(players) {
  const ids = [];
  for (const [index, player] of players.entries()) {
    await send(writeSave, 'PUT', player, { kingdom: { version: 2, day: index + 1 }, savedAt: 1766571000000, baseSavedAt: null });
    await send(nameKingdom, 'PUT', player, { kingdomName: `Kingdom ${index}` });
    const { body } = await send(writeIdea, 'POST', player, { words: `Idea ${index}`, name: `Player ${index}` });
    ids.push(body.idea.id);
  }
  for (const player of players) {
    for (const id of ids) {
      await send(writeAnswer, 'POST', player, { idea: id, words: 'Yes' });
      await send(voteForIdea, 'PUT', player, { id, isVoted: true });
    }
  }
}

async function countRows(player) {
  const counts = {};
  for (const table of TABLES) {
    const { rows } = await database.postgres.query(`SELECT count(*)::int AS count FROM public.${table} WHERE player_id = $1`, [player.user.id]);
    counts[table] = rows[0].count;
  }
  return counts;
}

test('everything of the player is gone, and nothing of anybody else', async () => {
  await fill([ada, ben]);
  assert.deepEqual(await countRows(ada), { saves: 1, idea_names: 1, ideas: 1, idea_answers: 2, idea_votes: 2, idea_uses: 3, ranking: 1, kingdom_names: 1 });
  const answer = await remove(ada);
  assert.deepEqual([answer.status, answer.body], [200, { user: null }]);
  assert.equal(cookieFrom(answer.cookies), '');
  assert.equal(answer.cookies.some((cookie) => cookie.startsWith('__Host-king=;')), true);
  assert.deepEqual(await countRows(ada), { saves: 0, idea_names: 0, ideas: 0, idea_answers: 0, idea_votes: 0, idea_uses: 0, ranking: 0, kingdom_names: 0 });
  assert.equal((await database.postgres.query('SELECT 1 FROM auth.users WHERE id = $1', [ada.user.id])).rows.length, 0);
  // Ben loses only the answer and the vote that belonged to Ada's idea
  assert.deepEqual(await countRows(ben), { saves: 1, idea_names: 1, ideas: 1, idea_answers: 1, idea_votes: 1, idea_uses: 3, ranking: 1, kingdom_names: 1 });
  assert.equal(await isSignedIn(ben), true);
  assert.equal((await send(readSave, 'GET', ben)).status, 200);
  const { ideas } = (await call(readIdeas, makeRequest('/api/ideas'), services)).body;
  assert.deepEqual(ideas.map(({ words, votes, answerCount }) => [words, votes, answerCount]), [['Idea 1', 1, 1]]);
});

test('only the account of the session is deleted, whatever the request says', async () => {
  const { id } = ben.user;
  assert.equal((await remove(ada, { id, player: id, user: { id }, player_id: id })).status, 200);
  assert.equal(await isSignedIn(ben), true);
  assert.equal(await isSignedIn(ada), false);
});

test('nobody deletes without a session, from another site or by a plain form', async () => {
  assert.equal((await remove({ cookie: null })).status, 401);
  assert.equal((await remove(ada, {}, { origin: 'https://evil.example' })).status, 403);
  assert.equal((await remove(ada, {}, { origin: null })).status, 403);
  assert.equal((await remove(ada, {}, { type: 'text/plain' })).status, 415);
  assert.equal(await isSignedIn(ada), true);
});

test('a second click does no harm, one after the other or at the same moment', async () => {
  assert.equal((await remove(ada)).status, 200);
  assert.equal((await remove(ada)).status, 401);
  const both = await Promise.all([remove(ben), remove(ben)]);
  const statuses = both.map(({ status }) => status);
  assert.equal(statuses.includes(200), true);
  assert.equal(statuses.every((status) => status === 200 || status === 401), true, statuses.join());
});

test('an admin is not special: the own account goes, the one of somebody else stays', async () => {
  const admin = await addPlayer(services, makeUser({ email: 'admin@example.com' }));
  await fill([admin, ben]);
  assert.equal((await remove(admin, { id: ben.user.id })).status, 200);
  assert.equal(await isSignedIn(admin), false);
  assert.equal(await isSignedIn(ben), true);
  assert.equal((await countRows(admin)).ideas, 0);
  assert.equal((await countRows(ben)).ideas, 1);
});

test('when Supabase fails nothing is deleted and nobody is signed out; ten tries a day', async () => {
  const { deleteUser } = services.supabase;
  const failures = [[500, 'unexpected_failure'], [404, 'not_found'], [403, 'not_admin']]; // only "user_not_found" means that it is gone
  for (let i = 0; i < 10; i += 1) {
    const failure = failures[i % failures.length];
    services.supabase.deleteUser = () => services.supabase.refuse(...failure);
    const answer = await remove(ada);
    assert.deepEqual([answer.status, answer.body, answer.cookies], [500, { error: 'Something went wrong' }, []]);
  }
  services.supabase.deleteUser = deleteUser;
  assert.equal((await remove(ada)).status, 429);
  assert.equal(await isSignedIn(ada), true);
  await database.postgres.exec('UPDATE public.idea_uses SET day = day - 1');
  assert.equal((await remove(ada)).status, 200);
});

test('voting a lot does not stand in the way', async () => {
  await database.postgres.query("INSERT INTO public.idea_uses VALUES ($1, 'change', (now() at time zone 'utc')::date, 300)", [ada.user.id]);
  assert.equal((await remove(ada)).status, 200);
});
