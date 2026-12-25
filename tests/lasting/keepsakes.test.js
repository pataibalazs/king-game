// node --test tests/lasting    Checks the list of things that stay against the guests and their stories.
const assert = require('node:assert');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const ROOT = join(__dirname, '..', '..');
const FILES = ['src/lasting/keepsakes.js', 'src/lasting/news.js', 'src/quests/roles.js', 'src/quests/stories.js'];
const NAMES = '({ NOBODY, KEEPSAKE_GIVERS, KEEPSAKE_NEWS, GUEST_ROLES, STORIES, countKeepsakes, keepsakesOfMorning, saidYesOn, keepsakeNewsFor })';

function loadLists() {
  const sources = FILES.map((file) => readFileSync(join(ROOT, file), 'utf8'));
  const code = `${sources.join('\n')}\n${NAMES}`;
  return vm.runInNewContext(code);
}

const lists = loadLists();

test('everything comes from a guest of the guest book', () => {
  const given = Object.entries(lists.KEEPSAKE_GIVERS).filter(([, guestId]) => guestId !== lists.NOBODY);
  given.forEach(([thing, guestId]) => {
    assert.ok(lists.STORIES[guestId], `${thing}: nobody is called ${guestId}`);
    assert.ok(lists.GUEST_ROLES[guestId], `${guestId} has no role`);
  });
});

test('every line of news belongs to a visit that exists', () => {
  Object.entries(lists.KEEPSAKE_NEWS).forEach(([thing, lines]) => {
    const guestId = lists.KEEPSAKE_GIVERS[thing];
    if (guestId === lists.NOBODY) return;
    const visitCount = 1 + lists.STORIES[guestId].later.length;
    Object.keys(lines).forEach((count) => assert.ok(Number(count) <= visitCount, `${thing} ${count}`));
  });
});

test('counts follow the history of the guest book, also when a guest is missing in it', () => {
  const history = new Map([['orlando-archwright', { visitsDone: 2 }]]);
  const things = lists.countKeepsakes(history);
  assert.strictEqual(things.towers, 2);
  assert.strictEqual(things.garden, 0);
});

test('news come once, and not for guests who leave nothing', () => {
  const second = lists.keepsakeNewsFor('orlando-archwright', { towers: 2 });
  const third = lists.keepsakeNewsFor('orlando-archwright', { towers: 3 });
  const nobody = lists.keepsakeNewsFor('robin-the-bard', { towers: 2 });
  assert.match(second, /towers/);
  assert.strictEqual(third, null);
  assert.strictEqual(nobody, null);
});

test('a yes counts from the next morning, a no changes nothing', () => {
  const guestId = lists.KEEPSAKE_GIVERS.towers;
  const settingsOf = () => ({ days: 5 });
  const plannerWith = (past) => ({ history: new Map([[guestId, past]]), settingsOf });
  const yesOnDay9 = plannerWith({ visitsDone: 2, nextDay: 14, lastPlanned: 9 });
  const noOnDay6 = plannerWith({ visitsDone: 1, nextDay: 14, lastPlanned: 6 });
  const onTheSameDay = lists.keepsakesOfMorning(yesOnDay9, 9);
  const onTheNextDay = lists.keepsakesOfMorning(yesOnDay9, 10);
  const afterTheNo = lists.keepsakesOfMorning(noOnDay6, 9);
  assert.strictEqual(onTheSameDay.towers, 1);
  assert.strictEqual(onTheNextDay.towers, 2);
  assert.strictEqual(afterTheNo.towers, 1);
});
