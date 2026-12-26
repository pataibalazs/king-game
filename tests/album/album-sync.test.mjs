// The books of two devices become one, whichever kingdom is kept, and a book is never mixed with somebody else's.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Device, SaveServer } from './device.mjs';

const BOTH = ['a-quiet-stranger', 'chestnut'];

async function twoDevices() {
  const server = new SaveServer();
  const home = new Device({ server });
  const phone = new Device({ server });
  await home.sync('Anna');
  await phone.sync('Anna');
  return { server, home, phone };
}

test('uniting does not depend on the order and can be done again', () => {
  const device = new Device();
  const one = { faces: { a: { day: 5, yes: 2, no: 0, isNew: true }, b: { day: 0, yes: 1, no: 1, isNew: false } }, seals: { x: { isNew: true } }, refusedInRow: 2 };
  const other = { faces: { a: { day: 3, yes: 1, no: 4, isNew: false }, b: { day: 7, yes: 1, no: 0, isNew: true }, c: { day: 1, yes: 1, no: 0, isNew: true } }, seals: { y: { isNew: false } }, refusedInRow: 0 };
  const unite = (first, second) => JSON.parse(device.run(`JSON.stringify(packRecords(uniteRecords(readRecords(${JSON.stringify(first)}), readRecords(${JSON.stringify(second)}))))`));
  const united = unite(one, other);
  const wanted = {
    faces: { a: { day: 3, yes: 2, no: 4, isNew: false }, b: { day: 7, yes: 1, no: 1, isNew: false }, c: { day: 1, yes: 1, no: 0, isNew: true } },
    seals: { x: { isNew: true }, y: { isNew: false } }, refusedInRow: 2,
  };
  assert.deepEqual(united, wanted);
  assert.deepEqual(unite(other, one), wanted);
  assert.deepEqual(unite(united, other), wanted);
});

test('what one device has met is on the other one after the next look', async () => {
  const { home, phone } = await twoDevices();
  home.meet('a-quiet-stranger');
  await home.sync('Anna');
  await phone.sync('Anna');
  assert.deepEqual(phone.names, ['a-quiet-stranger']);
  assert.equal(phone.asked, 0);
});

for (const answer of ['local', 'remote']) {
  test(`both have played on and the player keeps "${answer}": nobody is lost on any side`, async () => {
    const { server, home, phone } = await twoDevices();
    home.meet('a-quiet-stranger');
    phone.meet('chestnut', false);
    await home.sync('Anna');
    await phone.sync('Anna', answer);
    assert.equal(phone.asked, 1);
    assert.deepEqual(phone.names, BOTH);
    assert.deepEqual(server.facesOf('Anna'), BOTH);
    await home.sync('Anna');
    assert.deepEqual(home.names, BOTH);
    assert.equal(home.asked, 0);
  });
}

test('deciding later loses nothing either', async () => {
  const { server, home, phone } = await twoDevices();
  home.meet('a-quiet-stranger');
  phone.meet('chestnut');
  await home.sync('Anna');
  await phone.sync('Anna', 'later');
  assert.deepEqual(phone.names, ['chestnut']);
  assert.deepEqual(server.facesOf('Anna'), ['a-quiet-stranger']);
  await phone.sync('Anna', 'remote');
  assert.deepEqual(phone.names, BOTH);
  assert.deepEqual(server.facesOf('Anna'), BOTH);
});

test('signing in for the first time on a device with a book of its own', async () => {
  const server = new SaveServer();
  const home = new Device({ server });
  home.run('kingdom.day = 9; audience.guestBook.guestCounts.set(9, 7)');
  home.meet('a-quiet-stranger');
  await home.sync('Anna');
  const phone = new Device({ server });
  phone.meet('chestnut');
  phone.startOver(); // day 1 without any work, so the account's kingdom comes without a question
  await phone.sync('Anna');
  assert.equal(phone.asked, 0);
  assert.equal(phone.run('kingdom.day'), 9);
  assert.deepEqual(phone.names, BOTH);
  assert.deepEqual(server.facesOf('Anna'), BOTH, 'the account learns the new face at once');
});

test('a new kingdom goes to the account together with the book', async () => {
  const { server, home, phone } = await twoDevices();
  home.meet('a-quiet-stranger');
  await home.sync('Anna');
  home.startOver();
  await home.sync('Anna');
  assert.equal(server.saves.get('Anna').kingdom.decisions, 0);
  assert.deepEqual(server.facesOf('Anna'), ['a-quiet-stranger']);
  await phone.sync('Anna');
  assert.deepEqual(phone.names, ['a-quiet-stranger']);
});

test('a restart begins the account again as well, also when another device has played on, and nobody comes back into the book', async () => {
  const { server, home, phone } = await twoDevices();
  home.meet('a-quiet-stranger');
  await home.sync('Anna');
  await phone.sync('Anna');
  phone.meet('chestnut');
  await phone.sync('Anna'); // the phone is ahead now
  home.restart();
  await home.sync('Anna');
  assert.equal(home.asked, 0);
  assert.equal(server.saves.get('Anna').kingdom.decisions, 0);
  assert.deepEqual([home.names, server.facesOf('Anna')], [[], []]);
  await phone.sync('Anna', 'remote');
  assert.deepEqual([phone.names, phone.run('kingdom.decisions')], [[], 0]);
  home.meet('chestnut');
  await home.sync('Anna'); // from here on everything goes on as usual
  await phone.sync('Anna');
  assert.deepEqual([phone.names, phone.asked], [['chestnut'], 0]);
});

test('a restart of one player leaves the account of another one alone', async () => {
  const server = new SaveServer();
  const home = new Device({ server });
  home.meet('a-quiet-stranger');
  await home.sync('Anna');
  const other = new Device({ server });
  other.clock.now += 500; // no two saves at the very same moment
  other.meet('chestnut');
  await other.sync('Berta');
  home.restart();
  await home.sync('Berta');
  assert.deepEqual(server.facesOf('Berta'), ['chestnut']);
});

test('when both know the same, nothing is sent again', async () => {
  const { server, home, phone } = await twoDevices();
  home.meet('a-quiet-stranger');
  await home.sync('Anna');
  await phone.sync('Anna');
  const { uploads } = server;
  await home.sync('Anna');
  await phone.sync('Anna');
  await home.sync('Anna');
  assert.equal(server.uploads, uploads);
});

test('an old page that has saved without a book does not take the faces away', async () => {
  const { server, home } = await twoDevices();
  home.meet('a-quiet-stranger');
  await home.sync('Anna');
  const save = server.saves.get('Anna');
  const { album, ...withoutBook } = save.kingdom;
  server.saves.set('Anna', { kingdom: { ...withoutBook, decisions: 3 }, savedAt: save.savedAt + 5 });
  await home.sync('Anna');
  assert.equal(home.run('kingdom.decisions'), 3);
  assert.deepEqual(home.names, ['a-quiet-stranger']);
  assert.deepEqual(server.facesOf('Anna'), ['a-quiet-stranger']);
});

test('somebody else on the same computer gets a book of their own', async () => {
  const server = new SaveServer();
  const home = new Device({ server });
  home.meet('a-quiet-stranger');
  await home.sync('Anna');
  await home.sync('Berta', 'remote'); // "Start a new one"
  assert.deepEqual(home.names, []);
  home.meet('chestnut');
  await home.sync('Berta');
  assert.deepEqual(server.facesOf('Berta'), ['chestnut']);
  await home.sync('Anna');
  assert.deepEqual(home.names, ['a-quiet-stranger']);
  assert.deepEqual(server.facesOf('Anna'), ['a-quiet-stranger']);
});

test('taking the kingdom of somebody else along takes the book too', async () => {
  const server = new SaveServer();
  const home = new Device({ server });
  home.meet('a-quiet-stranger');
  await home.sync('Anna');
  await home.sync('Berta', 'local'); // "Take it with me"
  assert.deepEqual(server.facesOf('Berta'), ['a-quiet-stranger']);
});
