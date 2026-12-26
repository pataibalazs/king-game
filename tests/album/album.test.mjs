// The book of faces: who counts, which seals are earned, and what a save may look like.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Device, memoryStorage, SAVE_KEY } from './device.mjs';

const plain = (value) => JSON.parse(JSON.stringify(value));
const membersOf = (device, group) => plain(device.run(`album.membersOf('${group}').map(({ id }) => id)`));
const everybody = (device) => plain(device.run('album.members.map(({ id }) => id)'));
const sealsOf = (device) => Object.keys(device.album.seals).sort();

test('the book has the 17 guests of today, each of them once and in a known group', () => {
  const device = new Device();
  const ids = everybody(device);
  const groups = plain(device.run('Object.keys(ALBUM_GROUPS)'));
  const inGroups = groups.flatMap((group) => membersOf(device, group));
  const inGuestBook = plain(device.run('[...audience.guestBook.guests.values()].filter(({ comesToCourt }) => comesToCourt).map(({ id }) => id)'));
  assert.equal(ids.length, 33);
  assert.equal(new Set(ids).size, 33);
  assert.deepEqual([...inGroups].sort(), [...ids].sort());
  assert.deepEqual([...inGuestBook].sort(), [...ids].sort());
});

test('a meeting notes the first day, the answers and that the face is new', () => {
  const device = new Device();
  device.meet('a-quiet-stranger', true);
  device.run('kingdom.day = 4');
  device.meet('a-quiet-stranger', false);
  device.meet('a-quiet-stranger', true);
  assert.deepEqual(device.album.faces['a-quiet-stranger'], { day: 1, yes: 2, no: 1, isNew: true });
  assert.equal(device.run('album.metCount()'), 1);
  assert.equal(device.run('album.hasNews'), true);
  device.run('album.markAllSeen()');
  assert.equal(device.run('album.hasNews'), false);
  device.meet('a-quiet-stranger', true);
  assert.equal(device.run('album.hasNews'), false, 'he is no new face any more');
});

test('people who are not in the guest book get no page', () => {
  const device = new Device();
  device.meet('villager');
  device.meet('constructor');
  assert.deepEqual(device.names, []);
  assert.equal(device.run('album.metCount()'), 0);
});

test('seals for the number of faces come exactly once and at the right face', () => {
  const device = new Device();
  const earnedAt = new Map();
  everybody(device).forEach((id, i) => {
    const earned = device.meet(id);
    earned.forEach((seal) => earnedAt.set(seal, i + 1));
  });
  const wanted = { 'first-guest': 1, 'faces-10': 10, everybody: 33 };
  Object.entries(wanted).forEach(([seal, count]) => assert.equal(earnedAt.get(seal), count, seal));
  assert.deepEqual(device.meet('a-quiet-stranger'), [], 'nothing is earned twice');
});

test('a whole group, and not one less', () => {
  const groups = { village: 'whole-village', court: 'whole-court', animals: 'whole-animals', special: 'whole-special' };
  Object.entries(groups).forEach(([group, seal]) => {
    const device = new Device();
    const ids = membersOf(device, group);
    const last = ids.pop();
    ids.forEach((id) => device.meet(id, false));
    assert.ok(!sealsOf(device).includes(seal), group);
    assert.ok(device.meet(last, false).includes(seal), group);
  });
});

test('ten refusals in a row, and a yes begins the row again', () => {
  const device = new Device();
  const refuse = (times) => Array.from({ length: times }, () => device.meet('a-quiet-stranger', false)).flat();
  refuse(9);
  device.meet('a-quiet-stranger', true);
  assert.ok(!sealsOf(device).includes('ten-refusals'));
  assert.ok(!refuse(9).includes('ten-refusals'));
  assert.ok(refuse(1).includes('ten-refusals'));
});

test('animals, a regular guest, the end of a story and a rare guest', () => {
  const device = new Device();
  const animals = membersOf(device, 'animals');
  animals.slice(0, 2).forEach((id) => device.meet(id, true));
  device.meet(animals[2], false);
  assert.ok(!sealsOf(device).includes('animal-lover'), 'a no does not count');
  assert.ok(device.meet(animals[2], true).includes('animal-lover'));
  const visits = Array.from({ length: 5 }, () => device.meet('odo-bigpumpkin', false).includes('regular'));
  assert.deepEqual(visits, [false, false, false, false, true]);
  assert.ok(device.meet('scarlet-the-pirate', true, true).includes('story-end'));
  assert.ok(device.meet('goldie-the-wish-fish').includes('rare-guest'));
});

test('a story ends with the last yes of somebody who came more than once', () => {
  const device = new Device();
  const isOver = (id, day) => {
    device.run(`audience.guestBook.record({ id: '${id}' }, ${day}, true, 0)`);
    return device.run(`isStoryOver({ id: '${id}' }, true, audience.guestBook)`);
  };
  const kinds = plain(device.run('[...audience.guestBook.guests.values()].map(({ id, kind, visits }) => ({ id, kind, visits: visits.length }))'));
  const story = kinds.find(({ kind, visits }) => kind === 'series' && visits > 1);
  const once = kinds.find(({ kind }) => kind === 'once');
  const answers = Array.from({ length: story.visits }, (_, i) => isOver(story.id, i * 10 + 1));
  assert.equal(answers.pop(), true);
  assert.ok(answers.every((answer) => answer === false));
  assert.equal(isOver(once.id, 1), false);
});

test('every seal has its own drawing, colour and words, and none of them speaks of goods', () => {
  const device = new Device();
  const seals = plain(device.run('ROYAL_SEALS'));
  const wax = plain(device.run('Object.keys(PALETTE)'));
  assert.ok(seals.length >= 10 && seals.length <= 17);
  assert.equal(new Set(seals.map(({ id }) => id)).size, seals.length);
  seals.forEach(({ title, words, wax: color }) => {
    assert.ok(title.length <= 26, title);
    assert.ok(words.length <= 64, words);
    assert.ok(wax.includes(color), color);
    assert.doesNotMatch(`${title} ${words}`, /gold|wood|bread|costs/i);
  });
});

// ---- saving
test('the book is in the save of the kingdom and comes back with it', () => {
  const device = new Device();
  device.meet('a-quiet-stranger');
  device.meet('chestnut', false);
  device.save();
  const before = device.album;
  assert.deepEqual(device.saved.album, before);
  device.open();
  assert.deepEqual(device.album, before);
  assert.equal(device.run('kingdom.decisions'), 2);
});

test('a new kingdom begins on day 1, and everybody stays in the book', () => {
  const device = new Device();
  device.run('kingdom.day = 12');
  device.meet('a-quiet-stranger'); // it was not saved yet
  device.startOver();
  assert.equal(device.run('kingdom.day'), 1);
  assert.equal(device.run('kingdom.decisions'), 0);
  assert.deepEqual(device.names, ['a-quiet-stranger']);
  assert.equal(device.album.faces['a-quiet-stranger'].day, 12);
  device.startOver();
  assert.deepEqual(device.names, ['a-quiet-stranger'], 'also when it is done twice');
});

test('a save from the time before the book opens, and brings the people who were answered', () => {
  const device = new Device();
  device.run("audience.guestBook.record({ id: 'a-quiet-stranger' }, 2, true, 0)");
  device.run("audience.guestBook.record({ id: 'paloma-daub' }, 3, false, 0)");
  device.save();
  const { album, ...old } = device.saved;
  const storage = memoryStorage({ [SAVE_KEY]: JSON.stringify({ ...old, day: 3, guests: { ...old.guests, counts: { ...old.guests.counts, 3: 5 } } }) });
  const later = new Device({ storage });
  assert.equal(later.run('kingdom.day'), 3, 'the kingdom itself is opened');
  assert.deepEqual(later.album.faces, { 'a-quiet-stranger': { day: 0, yes: 1, no: 0, isNew: false }, 'paloma-daub': { day: 0, yes: 0, no: 1, isNew: false } });
  assert.deepEqual(sealsOf(later), ['first-guest']);
});

test('a damaged book never costs the kingdom, and a damaged kingdom never costs the book', () => {
  const device = new Device();
  device.run('kingdom.decisions = 5');
  device.meet('a-quiet-stranger');
  device.save();
  const { saved } = device;
  const damaged = [null, 7, 'x', [], { faces: 3 }, { faces: { 'a-quiet-stranger': null, chestnut: { yes: -4, no: 'x' }, 'BAD ID': { yes: 1 } }, seals: [1], refusedInRow: -1 }];
  damaged.forEach((album) => {
    const storage = memoryStorage({ [SAVE_KEY]: JSON.stringify({ ...saved, album }) });
    const opened = new Device({ storage });
    assert.equal(opened.run('kingdom.decisions'), 6);
    assert.deepEqual(opened.names, []);
  });
  const withoutStock = { ...saved, stock: null };
  const opened = new Device({ storage: memoryStorage({ [SAVE_KEY]: JSON.stringify(withoutStock) }) });
  assert.equal(opened.run('kingdom.decisions'), 0);
  assert.deepEqual(opened.names, ['a-quiet-stranger']);
});

test('somebody who is not in the game any more does not count, but is not thrown away', () => {
  const device = new Device();
  device.meet('a-quiet-stranger');
  device.save();
  const { saved } = device;
  saved.album.faces['somebody-removed'] = { day: 2, yes: 9, no: 0, isNew: true };
  saved.album.seals['seal-of-tomorrow'] = { isNew: true };
  const opened = new Device({ storage: memoryStorage({ [SAVE_KEY]: JSON.stringify(saved) }) });
  opened.run("album.faceOf('a-quiet-stranger').isNew = false; album.sealOf('first-guest').isNew = false");
  assert.equal(opened.run('album.metCount()'), 1);
  assert.equal(opened.run('album.mostVisits()'), 1);
  assert.equal(opened.run('album.hasNews'), false);
  assert.ok('somebody-removed' in opened.saved.album.faces);
  assert.ok('seal-of-tomorrow' in opened.saved.album.seals);
});
