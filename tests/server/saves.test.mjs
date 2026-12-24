import assert from 'node:assert/strict';
import { after, before, beforeEach, test } from 'node:test';
import { readSave, writeSave } from '../../lib/saves.mjs';
import { FakeSupabase, addPlayer, call, makeDatabase, makeRequest, makeServices } from './helpers.mjs';

const KINGDOM = { version: 2, day: 3, decisions: 4, stock: { gold: 10 }, words: 'Árvíztűrő "king" \u2028' };
let database;
let services;
let cookie;
before(async () => {
  database = await makeDatabase();
  services = makeServices(new FakeSupabase(), database);
});
beforeEach(async () => {
  await database.postgres.exec('DELETE FROM auth.users');
  ({ cookie } = await addPlayer(services));
});
after(() => database.postgres.close());

const read = (as = cookie) => call(readSave, makeRequest('/api/save', { cookie: as }), services);
const write = (body, options) => call(writeSave, makeRequest('/api/save', { method: 'PUT', cookie, body, ...options }), services);

test('reading and writing need a session', async () => {
  assert.equal((await read(null)).status, 401);
  assert.equal((await read('__Host-king=base64-e30')).status, 401);
  assert.equal((await read('__Host-king=nonsense')).status, 401);
  const answer = await write({ kingdom: KINGDOM, savedAt: 5, baseSavedAt: null }, { cookie: null });
  assert.equal(answer.status, 401);
});

test('a kingdom comes back as it was, and only to its own player', async () => {
  const { cookie: other } = await addPlayer(services);
  assert.deepEqual((await read()).body, { kingdom: null, savedAt: null });
  assert.equal((await write({ kingdom: KINGDOM, savedAt: 1766571000000, baseSavedAt: null })).status, 200);
  assert.deepEqual((await read()).body, { kingdom: KINGDOM, savedAt: 1766571000000 });
  assert.deepEqual((await read(other)).body, { kingdom: null, savedAt: null });
});

test('a save that does not know the last one gets 409 and the last one', async () => {
  const later = { ...KINGDOM, day: 9 };
  await write({ kingdom: KINGDOM, savedAt: 100, baseSavedAt: null });
  assert.equal((await write({ kingdom: later, savedAt: 200, baseSavedAt: 100 })).status, 200);
  for (const baseSavedAt of [100, null]) {
    const answer = await write({ kingdom: KINGDOM, savedAt: 300, baseSavedAt });
    assert.equal(answer.status, 409);
    assert.equal(answer.body.savedAt, 200);
    assert.deepEqual(answer.body.kingdom, later);
    assert.equal(typeof answer.body.error, 'string');
  }
  assert.equal((await write({ kingdom: later, savedAt: 200, baseSavedAt: 100 })).status, 200, 'the same save sent again');
  assert.equal((await read()).body.savedAt, 200);
});

test('another site cannot write', async () => {
  const body = { kingdom: KINGDOM, savedAt: 5, baseSavedAt: null };
  for (const origin of ['https://evil.example', 'null', null, 'http://king.example']) {
    assert.equal((await write(body, { origin })).status, 403);
  }
  assert.equal((await write(body, { type: 'text/plain' })).status, 415);
  assert.equal((await read()).body.kingdom, null);
});

test('wrong and too large saves are refused', async () => {
  const good = { kingdom: KINGDOM, savedAt: 5, baseSavedAt: null };
  const wrong = [
    { ...good, kingdom: null }, { ...good, kingdom: [] }, { ...good, kingdom: { day: 1 } }, { ...good, kingdom: { version: 2, day: 0 } },
    { ...good, savedAt: '5' }, { ...good, savedAt: -1 }, { ...good, savedAt: 1.5 }, { ...good, baseSavedAt: 'x' }, { kingdom: KINGDOM, savedAt: 5 }, [],
  ];
  for (const body of wrong) assert.equal((await write(body)).status, 400, JSON.stringify(body));
  assert.equal((await write('{not json')).status, 400);
  const large = { ...good, kingdom: { ...KINGDOM, words: 'x'.repeat(70 * 1024) } };
  assert.equal((await write(large)).status, 413);
});
