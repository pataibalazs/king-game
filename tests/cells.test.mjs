// The three cells under the stairs: whom the guard brings, what each of the fourteen does with the answers of the king, how they go, and
// that everything is there again after a reload.
import './without-founders.mjs';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const { openKingdom, seeded } = createRequire(import.meta.url)('../tools/balance/court.js');
const plain = (value) => JSON.parse(JSON.stringify(value)); // things of the game come from another world

function open(seed = 1, text) {
  const { kingdom, game, run, court } = openKingdom(seed, text);
  if (!text) game.day = 10;
  game.stock.set({ gold: 900, bread: 300, wood: 200, people: 60, happiness: 60 });
  const cells = kingdom.part('cells');
  const hall = (name, accepted) => cells.answered(run('specials').requestOf({ id: `special:cells:${name}` }), accepted);
  // The king listens to somebody, and the days go by until he has said all this: { soup: true, pipe: false }.
  const listen = (who, answers) => Object.entries(answers).forEach(([visit, accepted]) => {
    game.day += 1;
    const self = cells.prisonerCalled(who);
    assert.equal(cells.waitingFrom(self), `${who}-${visit}`);
    cells.answer(self, accepted);
  });
  const lock = (who) => { if (!cells.brought.includes(who)) hall(`${who}-caught`, true); };
  return { kingdom, game, run, court, cells, hall, listen, lock, people: run('CELL_PEOPLE'), words: plain(run('CELLS_WORDS')), ended: (who) => cells.ended[who]?.end };
}

function playDays(kingdom, days, random, each) {
  const last = kingdom.day + days;
  while (kingdom.day < last) {
    while (!kingdom.isDayOver) {
      const { request, canPay } = kingdom.ask();
      const accepted = Boolean(request.isForced || (canPay && random() < 0.6));
      each(request, accepted);
      kingdom.answer(accepted);
    }
    kingdom.sleep();
  }
}

test('the guard brings somebody every five days or so, never before the eighth day and never on a day of its own', () => {
  let innocent = 0;
  let caught = 0;
  [1, 2, 3, 4].forEach((seed) => {
    const kingdom = openKingdom(seed);
    const { run } = kingdom;
    const people = run('CELL_PEOPLE');
    const days = [];
    playDays(kingdom, 44, seeded(seed * 3), ({ id }) => {
      const [, who] = /^special:cells:([a-z]+)-caught$/.exec(id) ?? [];
      if (!who && id !== 'special:cells:full') return;
      const { day } = kingdom;
      assert.ok(day >= 8, `day ${day}`);
      assert.ok(!run('isSpecialDay')(day) && !run("kingdom.part('seasons')").isFeastOn(day), `day ${day}`);
      days.push(day);
      if (!who) return;
      caught += 1;
      innocent += Number(Boolean(people[who].isInnocent));
    });
    days.slice(1).forEach((day, i) => assert.ok(day - days[i] >= 4, days.join(' '))); // he may have waited in the queue
    assert.ok(days.length >= 4 && days.length <= 9, days.join(' '));
  });
  assert.ok(innocent / caught > 0.15 && innocent / caught < 0.42, `${innocent} of ${caught}`);
});

test('there are fourteen of them, and each has his words, his buttons, two answers and an end', () => {
  const { run, people, words } = open();
  const rows = run('courtScales').rows;
  assert.equal(Object.keys(people).length, 14);
  Object.entries(people).forEach(([who, { story, law, longest, name }]) => {
    ['caught', ...story.map(([visit]) => visit)].forEach((visit) => {
      const request = run('specials').requestOf({ id: `special:cells:${who}-${visit}` });
      assert.ok(request?.words && request.thanks && request.sorry, `${who}-${visit}`);
      assert.ok(request.answers.yes.length <= 18 && request.answers.no.length <= 18, `${who}-${visit}`);
    });
    if (who !== 'amos') assert.ok(words.ends[`${who}-long`], `${name} would sit there for ever`);
    Object.keys(law).forEach((visit) => assert.ok(story.some(([asked]) => asked === visit), `${who} never asks ${visit}`));
    assert.ok(!longest || longest > 3);
  });
  [...rows.keys()].filter((id) => id.startsWith('special:cells:')).forEach((id) => assert.ok(run('specials').requestOf({ id }), id));
  Object.values(words.ends).forEach(([, change, news]) => { assert.ok(run('readChange')(change)); assert.ok(news.length <= 110, news); });
});

test('each answer leads where the law of a prisoner says', () => {
  const story = (who, answers) => {
    const one = open();
    one.lock(who);
    one.listen(who, answers);
    return one;
  };
  const kept = story('jory', { soup: false, pipe: true, tip: true });
  assert.equal(kept.cells.tip.isTrue, true);
  assert.equal(kept.cells.prisoners.length, 0);
  assert.equal(story('jory', { soup: true, pipe: true, tale: true }).cells.tip.isTrue, false);
  assert.ok(story('jory', { soup: true, pipe: true, tale: false, work: true }).cells.coming.some(({ visit }) => visit === 'jory-back'));
  assert.equal(story('balm', { green: false, cold: true, gold: true, truth: true }).ended('balm'), 'balm-honest');
  assert.equal(story('balm', { green: true, cold: true, truth: true }).ended('balm'), 'balm-again');
  assert.equal(story('sprout', { paint: true, mouse: false, door: true, free: true }).ended('sprout'), 'sprout-gate');
  assert.equal(story('sprout', { paint: true, mouse: true, door: true, free: true }).ended('sprout'), 'sprout-gold');
  assert.equal(story('expert', { sock: true, lock: true, dice: true, watch: true }).ended('expert'), 'expert-watch');
  assert.equal(story('expert', { sock: false, lock: true, dice: true }).ended('expert'), 'expert-won');
  assert.equal(story('flynn', { picture: true, spoon: true, hand: false }).ended('flynn'), 'flynn-dug');
  assert.equal(story('flynn', { picture: true, spoon: true, hand: true, way: true }).ended('flynn'), 'flynn-honest');
  assert.equal(story('lucian', { letter: false, guard: false, mask: true, new: true }).ended('lucian'), 'lucian-robs');
  assert.equal(story('amos', { soup: true, chess: true, daughter: true, home: false }).cells.prisonerCalled('amos').stays, true);
  assert.equal(story('twins', { bowl: true, bed: false, quarrel: true, one: true }).ended('twins'), 'twins-two');
  assert.equal(story('maud', { song: true, window: true, cat: false, wash: true }).ended('maud'), 'maud-free');
});

test('the king listens to one of them on a day, and the answer counts like one in the hall', () => {
  const { game, cells, court, lock, kingdom } = open();
  ['maud', 'dot'].forEach(lock);
  assert.equal(cells.isWaiting, false, 'on the day of the arrival nobody asks for anything');
  game.day += 1;
  assert.equal(cells.isWaiting, true);
  const { yeses } = court;
  const later = court.later.length;
  cells.answer(cells.prisonerCalled('dot'), true);
  assert.equal(court.yeses, yeses + 1);
  assert.equal(court.later.length, later + 1);
  assert.equal(cells.isWaiting, false);
  assert.ok('cells:dot-lamp' in kingdom.part('fates').answers);
  game.day += 1;
  assert.equal(cells.isWaiting, true);
});

test('when all three are full, somebody has to go, but never old Amos when he lives there', () => {
  const { game, cells, lock, hall, listen, ended } = open();
  lock('amos');
  listen('amos', { soup: true, chess: true, daughter: true, home: false });
  ['maud', 'dot'].forEach((who) => { lock(who); game.day += 1; });
  Object.assign(cells, { nextOn: game.day });
  assert.equal(cells.visitOn(game.day, []), 'full');
  const { guest } = cells;
  const request = cells.requestOf('full');
  assert.match(request.words, /Maud Hopkins/);
  hall('full', true);
  assert.equal(ended('maud'), 'left');
  assert.deepEqual(plain(cells.prisoners.map(({ who }) => who)).sort(), ['amos', 'dot', guest].sort());
  assert.equal(new Set(cells.prisoners.map(({ place }) => place)).size, 3);
});

test('two bad ones side by side whisper, and go through the wall when nobody puts them apart', () => {
  const evenings = (one, count) => { for (let i = 0; i < count; i += 1) { one.cells.evening(one.game.day); one.game.day += 1; } };
  const quiet = open();
  ['flynn', 'sprout'].forEach(quiet.lock);
  evenings(quiet, 3);
  const [first] = quiet.cells.friends;
  assert.equal(quiet.cells.waitingFrom(first), 'whisper');
  quiet.cells.answer(first, false);
  assert.equal(quiet.cells.friends, null);
  const loud = open();
  ['flynn', 'sprout'].forEach(loud.lock);
  evenings(loud, 6);
  assert.equal(loud.cells.prisoners.length, 0);
  assert.ok(loud.court.later.some(({ news }) => /through the wall together/.test(news) && !/[{}]/.test(news)));
});

test('nobody sits there for ever, and every one of them eats a little bread', () => {
  const { game, cells, lock, ended, kingdom, court } = open();
  ['bertil', 'percival'].forEach(lock);
  const { bread } = game.stock.amounts();
  const news = kingdom.storybook.news.length;
  cells.evening(game.day);
  assert.equal(game.stock.amounts().bread, bread - court.scaled({ bread: 2 }).bread);
  assert.equal(kingdom.storybook.news.length, news + 1);
  for (let i = 0; i < 12; i += 1) { game.day += 1; cells.evening(game.day); }
  assert.equal(ended('bertil'), 'bertil-long');
  assert.ok(cells.coming.some(({ visit }) => visit === 'percival-true'));
});

test('the daughter of Sir Percival comes on the third day, and only while he is there', () => {
  const { game, cells, lock, hall, ended } = open();
  lock('percival');
  game.day += 3;
  assert.equal(cells.visitOn(game.day, []), 'percival-lunch');
  hall('percival-lunch', true);
  assert.equal(ended('percival'), 'percival-free');
  assert.ok(!cells.coming.some(({ visit }) => visit === 'percival-lunch'));
});

test('a true secret marks the next liar, a false one somebody honest, and only one of them', () => {
  const { cells, game } = open();
  const [liar, honest] = [{ id: 'a', name: 'A', isLie: true }, { id: 'b', name: 'B' }];
  const until = game.day + 4;
  cells.tip = { isTrue: true, until, key: '' };
  assert.deepEqual([honest, liar, { ...liar, id: 'c' }].map((request) => cells.isMarked(request)), [false, true, false]);
  cells.answered(liar, false);
  assert.equal(cells.tip, undefined);
  cells.tip = { isTrue: false, until, key: '' };
  assert.deepEqual([liar, honest].map((request) => cells.isMarked(request)), [false, true]);
});

test('whoever sits in a cell does not stand in the hall as a regular', () => {
  const { cells, lock, hall } = open();
  assert.equal(cells.isAway('jory'), false);
  lock('jory');
  assert.equal(cells.isAway('jory'), true);
  hall('balm-caught', false);
  assert.equal(cells.isAway('balm'), false);
});

test('everything is there again after a reload, and what nobody knows is left out', () => {
  const { kingdom, cells, lock, listen, run } = open(3);
  ['flynn', 'percival', 'twins'].forEach(lock);
  listen('flynn', { picture: true, spoon: false });
  listen('twins', { bowl: true, bed: true, quarrel: true });
  cells.tip = { isTrue: true, until: 99, key: 'a|A' };
  const saved = plain(cells.pack());
  assert.ok(run('fits')(saved, cells.example));
  const other = open(4).cells;
  other.unpack(plain(saved));
  assert.deepEqual(plain(other.pack()), saved);
  other.unpack({ ...plain(saved), prisoners: [...saved.prisoners, { ...saved.prisoners[0], who: 'nobody' }], called: 'nobody-caught', coming: [{ visit: 'nobody-back', day: 3 }] });
  assert.equal(other.prisoners.length, 3);
  assert.equal(other.called, '');
  assert.equal(other.coming.length, 0);
  assert.equal(kingdom.part('cells').prisoners.length, 3);
});
