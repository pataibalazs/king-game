// Which kingdoms are ranked: every one that was really played, and none that cannot have been.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { FIRST_NUMBERS } from '../../lib/ranking-first-numbers.mjs';
import { NUMBERS } from '../../lib/ranking-numbers.mjs';
import { FASTEST, TROUBLE, judge } from '../../lib/ranking-rules.mjs';
import { SECOND_NUMBERS } from '../../lib/ranking-second-numbers.mjs';
import { readNumbers, textOf } from '../../tools/ranking/write-numbers.mjs';
import { HonestPlayer, openGame } from './honest-player.mjs';

const MINUTE = 60;
const HOUR = 60 * MINUTE;
const START = Date.UTC(2027, 0, 8, 9); // when only the game of today can be played, and all sailing counts

function begin(seed, values = {}) {
  const game = openGame(seed);
  return new HonestPlayer(game, { now: START, ...values });
}

function playUntil(player, day) {
  while (player.day < day) player.playDay();
}

const judgeNow = (player, notes = null, values = {}) => judge({ kingdom: player.save(), savedAt: player.now, notes, now: player.now, ...values });

function change(kingdom, edit) {
  const copy = structuredClone(kingdom);
  edit(copy);
  return copy;
}

test('the numbers are those of the game (otherwise run: node tools/ranking/write-numbers.mjs)', async () => {
  const written = await readFile(new URL('../../lib/ranking-numbers.mjs', import.meta.url), 'utf8');
  const numbers = readNumbers();
  assert.equal(written, textOf(numbers));
});

test('a greedy but honest player is always ranked, with every save and with each one alone', () => {
  for (const seed of [1, 2, 3, 4, 5, 6]) {
    const player = begin(seed);
    let notes = null;
    while (player.day < 40) {
      player.playDay();
      if (player.day % 3 === 0) player.stayAway(8 * HOUR);
      if (player.day % 5 === 0) player.pass(20 * MINUTE);
      const result = judgeNow(player, notes);
      const alone = judgeNow(player);
      const { gold, people } = player.stock.amounts();
      assert.deepEqual([result.trouble, alone.trouble], [null, null], `seed ${seed}, day ${player.day}`);
      assert.deepEqual([result.gold, result.people, result.day], [Math.floor(gold), people, player.day]);
      notes = result.notes;
    }
  }
});

test('somebody who taps as fast as the game allows is ranked, and faster is not possible', () => {
  for (const seed of [1, 2, 3]) {
    const player = begin(seed, { pause: 0.5, night: 5.5 }); // about the fastest that was ever measured
    const first = judgeNow(player);
    let notes = first.notes;
    while (player.day < 150) {
      player.playDay({ visits: false });
      const results = [judgeNow(player, notes), judgeNow(player, first.notes)];
      assert.deepEqual(results.map(({ trouble }) => trouble), [null, null], `seed ${seed}, day ${player.day}`);
      notes = results[0].notes;
    }
  }
  const player = begin(4);
  const { notes } = judgeNow(player);
  player.pass(MINUTE);
  const isBelieved = (days, answers) => {
    const kingdom = change(player.save(), (copy) => { copy.day += days; copy.decisions = 0; copy.stories.answers += answers; });
    return judge({ kingdom, savedAt: player.now, notes, now: player.now }).trouble === null;
  };
  const mostNights = Math.floor((MINUTE + FASTEST.half) / (FASTEST.night + FASTEST.answer));
  assert.deepEqual([isBelieved(mostNights, mostNights), isBelieved(mostNights + 1, mostNights + 1)], [true, false]);
});

// ---- the people who come every morning by themselves
const ARRIVALS_TEST = { skip: NUMBERS.arrivals ? false : 'nobody arrives by himself in this game' };

test('in the happiest kingdom everybody who arrives is believed, with every save, with each one alone, and after many days', ARRIVALS_TEST, () => {
  for (const seed of [1, 2, 3, 4]) {
    const player = begin(seed, { happiest: 100 });
    const first = judgeNow(player);
    let notes = null;
    while (player.day < 60) {
      player.playDay();
      player.pass(11 * MINUTE); // so that every save becomes the one to compare with
      const results = [judgeNow(player, notes), judgeNow(player), judgeNow(player, first.notes)];
      const troubles = results.map(({ trouble }) => trouble);
      assert.deepEqual(troubles, [null, null, null], `seed ${seed}, day ${player.day}`);
      notes = results[0].notes;
    }
  }
});

test('of the people who arrive in the nights as many are believed as the happiest kingdom can get, and hardly more', ARRIVALS_TEST, () => {
  const { peopleForOne, factor } = NUMBERS.arrivals;
  for (const people of [15, 100, 1000, 50000]) {
    const player = begin(5, { says: () => false });
    player.playDay({ visits: false });
    const { notes } = judgeNow(player);
    notes.proof.facts.people = people; // as if there had been so many at the last good save
    const { left } = notes.proof;
    for (const nights of [1, 7, 30]) {
      const later = begin(5, { says: () => false });
      while (later.day < player.day + nights) later.playDay({ visits: false });
      let most = people;
      for (let night = 0; night < nights; night += 1) most += Math.floor(factor * Math.sqrt(most / peopleForOne));
      const isBelieved = (count) => {
        const kingdom = change(later.save(), (copy) => { copy.stock.people = count; });
        return judge({ kingdom, savedAt: later.now, notes, now: later.now }).trouble === null;
      };
      const others = left.people + (NUMBERS.mornings.people + NUMBERS.innPerDay) * nights; // presents of the morning, and the inn
      const mostWithOthers = (Math.sqrt(people + others) + (factor * nights) / (2 * Math.sqrt(peopleForOne))) ** 2 + 1;
      assert.ok(isBelieved(most), `${people} people, ${nights} nights: ${most}`);
      assert.ok(!isBelieved(Math.ceil(mostWithOthers)), `${people} people, ${nights} nights: more than ${mostWithOthers}`);
    }
  }
});

test('without a night nobody arrives, and the same night does not bring people twice', ARRIVALS_TEST, () => {
  const player = begin(6, { says: () => false });
  while (player.day < 4) player.playDay({ visits: false });
  const { notes } = judgeNow(player);
  const arriving = Math.floor(NUMBERS.arrivals.factor * Math.sqrt(player.stock.amounts().people / NUMBERS.arrivals.peopleForOne));
  const { left } = notes.proof; // who can still come from the inn today
  const isBelieved = (more) => {
    const kingdom = change(player.save(), (copy) => { copy.stock.people += more; });
    return judge({ kingdom, savedAt: player.now, notes, now: player.now }).trouble === null;
  };
  assert.deepEqual([isBelieved(left.people), isBelieved(left.people + 1)], [true, false]);
  let last = notes;
  let taken = 0;
  player.playDay({ visits: false });
  for (let i = 0; i < 40; i += 1) {
    player.pass(11 * MINUTE);
    const lie = change(player.save(), (copy) => { copy.stock.people += taken + 1; });
    const result = judge({ kingdom: lie, savedAt: player.now, notes: last, now: player.now });
    if (result.trouble) break;
    taken += 1;
    last = result.notes;
  }
  assert.ok(taken <= left.people + arriving + NUMBERS.innPerDay + NUMBERS.mornings.people + 1, `${taken} people were invented in one night`);
});

test('those who arrived pay taxes as well, also when they have left again', ARRIVALS_TEST, () => {
  for (const seed of [31, 32, 33]) {
    const isRich = ({ change: asked = {} }) => (asked.gold ?? 0) < 0;
    const player = begin(seed, { happiest: 100, says: (request) => isRich(request) || request.id === NUMBERS.taxes.collector });
    let notes = null;
    let taxes = 0;
    while (player.day < 60) {
      const isTaxDay = player.queue.some(({ id }) => id === NUMBERS.taxes.collector);
      if (isTaxDay) taxes += 1;
      player.playDay();
      if (player.day % 2 === 0) player.stock.changeTo({ ...player.stock.amounts(), people: 5 }); // they move away
      const result = judgeNow(player, notes);
      assert.deepEqual([result.trouble, judgeNow(player).trouble], [null, null], `seed ${seed}, day ${player.day}`);
      notes = result.notes;
    }
    assert.ok(taxes > 3, `only ${taxes} taxes`);
  }
});

test('the inn and the fish can be visited at any moment of the day, and every moment can be saved', () => {
  const player = begin(20, { pause: 2.4 });
  playUntil(player, 12);
  let notes = null;
  while (player.day < 30) {
    player.pass(11 * MINUTE); // so that every save becomes the one to compare with
    const morning = judgeNow(player, notes);
    player.visitPlaces({ buys: false });
    const later = judgeNow(player, morning.notes);
    assert.deepEqual([morning.trouble, later.trouble], [null, null], `day ${player.day}`);
    player.pass(11 * MINUTE);
    notes = judgeNow(player, later.notes).notes;
    player.playDay({ visits: false });
  }
});

// The best rhythm for the ships: four minutes with the page open and three with it hidden, on every day of the king. No guest
// brings gold, so nothing hides a limit that is too low. It begins before all sailing counts, and goes on after that day.
test('all gold of the ships and of the sea is believed, for one boat and for a whole fleet', () => {
  for (const [seed, isWholeFleet] of [[6, false], [9, false], [12, false], [2, true]]) {
    const player = begin(seed, { now: Date.UTC(2027, 0, 6, 12) });
    const { fleet, stock } = player;
    while (player.day < 30 || !player.isOpen('harbour')) player.playDay();
    while (isWholeFleet && fleet.nextShip) fleet.buyShip();
    player.says = () => false;
    let notes = null;
    const collect = () => {
      const gold = fleet.empty();
      stock.apply({ gold });
      const result = judgeNow(player, notes);
      assert.equal(result.trouble, null, `seed ${seed}, day ${player.day}`);
      notes = result.notes;
    };
    while (player.day < 150) {
      while (player.decisions < player.audience.countOf(player.day)) player.answerOne();
      player.pass(2 * MINUTE);
      collect();
      player.stayAway(3 * MINUTE);
      collect();
      player.pass(2 * MINUTE);
      collect();
      player.visitPlaces({ buys: false });
      collect();
      player.sleep();
      collect();
    }
  }
});

const isSpender = ({ change = {}, mission }) => (change.gold ?? 0) < 0 || mission?.everyEvening.gold < 0; // buys whatever the guests offer, and nothing brings gold but taxes

test('debts and taxes are part of an honest kingdom', { skip: openGame(1).realm ? false : 'this game has no debts' }, () => {
  let taxCount = 0;
  let debtCount = 0;
  for (const seed of [31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50]) {
    const says = (request, random) => request.id === 'tax-collector' || isSpender(request) || (seed % 2 === 0 && random() < 0.5);
    const player = begin(seed, { says, luck: 0 });
    let notes = null;
    while (player.day < 60) {
      const count = player.audience.countOf(player.day);
      while (player.decisions < count) {
        const isTax = player.queue[0].id === 'tax-collector';
        player.answerOne();
        taxCount += isTax ? 1 : 0;
        const { gold } = player.stock.amounts();
        debtCount += gold < 0 ? 1 : 0;
        if (seed % 3 === 0) player.pass(11 * MINUTE);
        const result = judgeNow(player, notes);
        assert.deepEqual([result.trouble, judgeNow(player).trouble], [null, null], `seed ${seed}, day ${player.day}, ${gold} gold`);
        assert.equal(result.gold, Math.floor(player.stock.amountOf('gold'))); // with a master, the ships pay in the meantime
        notes = result.notes;
      }
      player.playDay();
    }
  }
  assert.equal(taxCount > 20 && debtCount > 100, true, `${taxCount} taxes, ${debtCount} times in debt`);
});

// So only the presents and the inn bring people, and nothing else can hide a mistake.
function bringsNobody({ id, change: { people = 0 } = {} }) {
  const entries = [NUMBERS, SECOND_NUMBERS, FIRST_NUMBERS].map(({ guests }) => guests[id]);
  const everBrought = entries.some((guest) => guest?.people.visits.some((amount) => amount > 0));
  return people <= 0 && !everBrought;
}

// Made with HonestPlayer in the folders of the two older games: rich kingdoms and one in debt of each, and one that gets the same
// present several times every morning.
test('kingdoms that began in an older game stay in the ranking, and go on in the game of today', async () => {
  const text = await readFile(new URL('./older-kingdoms.json', import.meta.url), 'utf8');
  const olderKingdoms = JSON.parse(text);
  const openedAt = [Date.UTC(2026, 11, 26), Date.UTC(2026, 11, 30), START, Date.UTC(2027, 1, 1)];
  olderKingdoms.forEach(({ game: name, now: savedAt, kingdom }, i) => {
    openedAt.forEach((now) => {
      const label = `${name} game, day ${kingdom.day}`;
      const old = judge({ kingdom, savedAt, notes: null, now });
      assert.equal(old.trouble, null, label);
      const player = HonestPlayer.goOn(openGame(40 + i), structuredClone(kingdom), { now: savedAt, says: bringsNobody });
      player.stayAway((now - savedAt) / 1000);
      let { notes } = old;
      const check = () => {
        player.pass(11 * MINUTE); // so that every save becomes the one to compare with
        const result = judgeNow(player, notes);
        assert.deepEqual([result.trouble, judgeNow(player).trouble], [null, null], `${label}, now ${player.day}`);
        notes = result.notes;
      };
      while (player.day < kingdom.day + 12) {
        player.visitPlaces({ buys: false });
        check();
        player.playDay({ visits: false });
        check();
      }
    });
  });
});

test('many days without a connection can be sent at once', () => {
  const player = begin(7);
  playUntil(player, 3);
  const { notes } = judgeNow(player);
  playUntil(player, 30);
  assert.equal(judgeNow(player, notes).trouble, null);
  const sentLater = player.now + 5 * 24 * HOUR * 1000;
  assert.equal(judgeNow(player, notes, { now: sentLater }).trouble, null);
});

test('another device: the kingdom that the player keeps is ranked, the older one as well', () => {
  const one = begin(8);
  const other = begin(9);
  playUntil(one, 12);
  playUntil(other, 6);
  const { notes } = judgeNow(one);
  assert.equal(judgeNow(other, notes, { isChosen: true }).trouble, null);
  assert.equal(judgeNow(other, notes).trouble, null, 'a new kingdom after "Start a new kingdom"');
});

test('a clock that is wrong does not hurt', () => {
  const player = begin(10);
  playUntil(player, 5);
  const inOneYear = player.now + 365 * 24 * HOUR * 1000;
  const { notes, trouble } = judgeNow(player, null, { savedAt: inOneYear });
  assert.equal(trouble, null);
  playUntil(player, 6);
  assert.equal(judgeNow(player, notes, { savedAt: 1 }).trouble, null);
});

// ---- cheating
test('gold, people and days that were typed in are noticed in a kingdom that the server knows', () => {
  const player = begin(11);
  playUntil(player, 15);
  const { notes } = judgeNow(player);
  player.pass(MINUTE);
  const kingdom = player.save();
  const edits = [
    (copy) => { copy.stock.gold += 5000; },
    (copy) => { copy.fleet.gold += 5000; },
    (copy) => { copy.stock.people += 10; },
    (copy) => { copy.fleet.guests += 500; },
    (copy) => { copy.day += 50; },
    (copy) => { copy.day += 10; copy.stories.answers += 70; },
    (copy) => { copy.day += 20; copy.stories.answers += 20; copy.stock.people += 260; copy.decisions = 0; },
    (copy) => { copy.fleet.levels.sails = 9999; },
    (copy) => { copy.fleet.ships = Array(500).fill(copy.fleet.ships[0]); },
  ];
  edits.forEach((edit) => {
    const lie = change(kingdom, edit);
    const result = judge({ kingdom: lie, savedAt: player.now, notes, now: player.now });
    const { trouble, gold, people, day } = result;
    assert.deepEqual({ trouble, gold, people, day }, { trouble: TROUBLE.impossible, gold: null, people: null, day: null }, String(edit));
    assert.equal(result.notes, notes, 'it is compared with the last good save again');
  });
  assert.equal(judge({ kingdom, savedAt: player.now, notes, now: player.now }).trouble, null, 'the true kingdom still counts');
});

test('a penalty for a stopped mission can lead into debt, but only when there was such a mission', { skip: openGame(1).realm ? false : 'this game has no debts' }, () => {
  const player = begin(18, { says: (request) => !isSpender(request), luck: 0 });
  playUntil(player, 12);
  const withPenalty = (yeses) => change(player.save(), (copy) => {
    copy.queue[0] = { id: 'revenge-telon-pusk', isForced: true };
    copy.guests.history['telon-pusk'].visitsDone = yeses;
  });
  const afterTax = (notes, yeses) => {
    const kingdom = change(withPenalty(yeses), (copy) => { copy.stock.gold += 150; copy.queue[0] = { id: 'tax-collector', isForced: true }; });
    return judge({ kingdom, savedAt: player.now, notes, now: player.now }).trouble;
  };
  const judged = (yeses) => judge({ kingdom: withPenalty(yeses), savedAt: player.now, notes: null, now: player.now });
  const { notes: stopped, trouble } = judged(1);
  const { notes: neverBegan } = judged(0);
  player.pass(MINUTE);
  assert.equal(trouble, null);
  assert.equal(afterTax(stopped, 1), null);
  assert.equal(afterTax(neverBegan, 0), TROUBLE.impossible);
});

test('the owners of missions are those of the game', () => {
  const text = readFileSync(new URL('../../src/quests/todays-cast.js', import.meta.url), 'utf8');
  const rules = readFileSync(new URL('../../lib/ranking-rules.mjs', import.meta.url), 'utf8');
  const missions = text.slice(text.indexOf('const MISSIONS = {'), text.indexOf('// What he builds'));
  const owners = [...missions.matchAll(/^ {2}'([a-z-]+)': \{.*penalty: (\d+)/gm)].filter(([, , penalty]) => Number(penalty) > 0).map(([, id]) => id);
  assert.ok(owners.length >= 4);
  assert.ok(rules.includes(`const MISSION_OWNERS = [${owners.map((id) => `'${id}'`).join(', ')}];`));
});

test('a tax is only believed when there were debts', { skip: openGame(1).realm ? false : 'this game has no debts' }, () => {
  const player = begin(18, { says: (request) => !isSpender(request), luck: 0 });
  playUntil(player, 12);
  const { notes } = judgeNow(player);
  player.pass(MINUTE);
  const richer = change(player.save(), (copy) => { copy.stock.gold += 150; });
  assert.equal(judge({ kingdom: richer, savedAt: player.now, notes, now: player.now }).trouble, TROUBLE.impossible);
  const expecting = change(richer, (copy) => { copy.queue[0] = { id: 'tax-collector', isForced: true }; });
  assert.equal(judge({ kingdom: expecting, savedAt: player.now, notes, now: player.now }).trouble, TROUBLE.impossible, 'not by naming the collector either');
  const deeper = change(player.save(), (copy) => { copy.stock.gold = -201; });
  assert.equal(judge({ kingdom: deeper, savedAt: player.now, notes, now: player.now }).trouble, TROUBLE.impossible, 'nobody can owe more');
});

// This king only wants new people, so his gold comes from taxes and from the sea, and he spends it at once.
test('a tax that was spent at once does not take away the fish of the same day', { skip: openGame(1).realm ? false : 'this game has no debts' }, () => {
  const bringsPeople = ({ id, change: { people = 0 } = {}, effect }) => people > 0 || Boolean(effect) || id === 'tax-collector';
  for (let seed = 101; seed <= 130; seed += 1) {
    const player = begin(seed, { pause: 8, says: bringsPeople });
    let notes = null;
    const check = () => {
      const result = judgeNow(player, notes);
      assert.equal(result.trouble, null, `seed ${seed}, day ${player.day}`);
      notes = result.notes;
    };
    while (player.day < 40) {
      while (player.decisions < player.audience.countOf(player.day)) {
        player.answerOne();
        check();
        if (player.decisions === 4) player.pass(11 * MINUTE);
      }
      player.visitPlaces();
      check();
      player.playDay({ visits: false });
    }
  }
});

test('a tax is as large as the debts allow, and no larger', { skip: openGame(1).realm ? false : 'this game has no debts' }, () => {
  const player = begin(19, { says: isSpender, luck: 0 });
  const isCollectorNext = () => player.queue[0].id === 'tax-collector';
  while (!isCollectorNext()) {
    if (player.decisions < player.audience.countOf(player.day)) player.answerOne();
    else player.sleep();
  }
  const { notes, trouble } = judgeNow(player);
  assert.equal(trouble, null);
  const { gold: owned } = player.stock.amounts();
  player.says = () => true;
  player.answerOne();
  const { gold } = player.stock.amounts();
  assert.equal(owned < 0 && gold > 0, true, `${owned} gold before the tax, ${gold} after it`);
  assert.equal(judgeNow(player, notes).trouble, null, 'the tax of the game');
  const richerBy = (more) => {
    const kingdom = change(player.save(), (copy) => { copy.stock.gold += more; });
    return judge({ kingdom, savedAt: player.now, notes, now: player.now }).trouble;
  };
  assert.equal(richerBy(300), TROUBLE.impossible);
  assert.equal(richerBy(1e11), TROUBLE.impossible);
});

test('the crews rest, so waiting for some days is not worth much', () => {
  const player = begin(21, { says: () => true });
  while (!player.isOpen('harbour')) player.playDay();
  playUntil(player, player.day + 10);
  const { notes } = judgeNow(player);
  const now = player.now + 72 * HOUR * 1000;
  const goldPerHour = player.fleet.goldPerHour;
  const waitedWith = (gold) => {
    const kingdom = change(player.save(), (copy) => { copy.stock.gold += gold; });
    return judge({ kingdom, savedAt: now, notes, now }).trouble;
  };
  assert.equal(waitedWith(goldPerHour), null);
  assert.equal(waitedWith(goldPerHour * 72 * 0.3), TROUBLE.impossible);
});

test('a kingdom that nobody has seen before must be possible as well', () => {
  const player = begin(12);
  playUntil(player, 15);
  const kingdom = player.save();
  const edits = [
    (copy) => { copy.stock.gold += 1e6; },
    (copy) => { copy.stock.people += 500; },
    (copy) => { copy.day = 900; },
    (copy) => { copy.day = 100; copy.stock.people += 600; },
    (copy) => { copy.day = 1; },
    (copy) => { Object.values(copy.guests.history).forEach((past) => { past.visitsDone = 900; }); },
  ];
  edits.forEach((edit) => {
    const lie = change(kingdom, edit);
    assert.equal(judge({ kingdom: lie, savedAt: player.now, notes: null, now: player.now }).trouble, TROUBLE.impossible, String(edit));
  });
});

test('the time of the ships is used only once, however often somebody saves', () => {
  const player = begin(13);
  playUntil(player, 15);
  const start = player.now;
  let { notes } = judgeNow(player);
  const kingdom = player.save();
  const { gold } = kingdom.stock;
  let best = gold;
  for (let minute = 1; minute <= 120; minute += 1) {
    const now = start + minute * MINUTE * 1000;
    for (const step of [1000, 100, 10, 1]) {
      const lie = change(kingdom, (copy) => { copy.stock.gold = best + step; });
      const result = judge({ kingdom: lie, savedAt: now, notes, now });
      if (result.trouble === null) {
        best += step;
        notes = result.notes;
      }
    }
  }
  const { notes: firstNotes } = judgeNow({ save: () => kingdom, now: start });
  const lie = change(kingdom, (copy) => { copy.stock.gold = best * 1.2 + 60; });
  const atOnce = judge({ kingdom: lie, savedAt: start, notes: firstNotes, now: start + 120 * MINUTE * 1000 });
  assert.equal(atOnce.trouble, TROUBLE.impossible, 'many small lies give hardly more than a single one');
});

// Somebody who does not play, and only adds the same small amount every ten minutes.
function smallLies(kingdom, start, step, hours) {
  let { notes } = judge({ kingdom, savedAt: start, notes: null, now: start });
  const { gold: before } = kingdom.stock;
  let gold = before;
  for (let count = 1; count <= hours * 6; count += 1) {
    const now = start + count * 10 * MINUTE * 1000;
    const lie = change(kingdom, (copy) => { copy.stock.gold = gold + step; });
    const result = judge({ kingdom: lie, savedAt: now, notes, now });
    if (result.trouble === null) {
      gold += step;
      notes = result.notes;
    }
  }
  return gold - before;
}

test('many small lies bring hardly more than the crews can sail', () => {
  const player = begin(23);
  while (player.day < 40 || !player.isOpen('harbour')) player.playDay();
  const { fleet } = player;
  while (fleet.nextShip) fleet.buyShip();
  Object.keys(fleet.levels).forEach((name) => {
    while (!fleet.isAtBest(name)) fleet.improve(name);
  });
  const kingdom = player.save();
  const hours = 72;
  const nights = hours * NUMBERS.harbour.sailing.perHour; // minutes
  const atOnce = 80; // minutes that can have been left from before, and the fish; they count only once
  const most = ((nights + atOnce) / 60) * fleet.goldPerHour;
  for (const step of [1, 5, 10, 20, 32, 50]) {
    const gold = smallLies(kingdom, player.now, step, hours);
    assert.equal(gold <= most, true, `${gold} gold with steps of ${step}, and at most ${most} are possible`);
  }
});

// ---- the mark of the admin panel
test('the mark cannot be taken off, also not by calling the same kingdom a new one', () => {
  const player = begin(14);
  playUntil(player, 10);
  const clean = judgeNow(player);
  const kingdom = player.save();
  for (const mark of [1, 0, null, 'x']) {
    const marked = judge({ kingdom: { ...kingdom, panelChanges: mark }, savedAt: player.now, notes: clean.notes, now: player.now });
    assert.deepEqual([marked.trouble, marked.gold, marked.people], [TROUBLE.marked, null, null]);
    const tricks = [
      kingdom, change(kingdom, (copy) => { copy.stories.jobs.reverse(); }), change(kingdom, (copy) => { copy.stories.jobs = []; }),
      change(kingdom, (copy) => { copy.day = 1; }), change(kingdom, (copy) => { copy.stories.answers = 0; }),
    ];
    let { notes } = marked;
    tricks.forEach((trick) => {
      [false, true].forEach((isChosen) => {
        const result = judge({ kingdom: trick, savedAt: player.now, isChosen, notes, now: player.now });
        assert.equal(result.trouble === null, false);
        notes = result.notes;
      });
    });
  }
});

test('after the mark a truly new kingdom counts, when the server has seen its first day', () => {
  const old = begin(15);
  playUntil(old, 10);
  const { notes } = judge({ kingdom: { ...old.save(), panelChanges: 2 }, savedAt: old.now, notes: null, now: old.now });
  const fresh = begin(16, { now: old.now });
  fresh.answerOne();
  const first = judgeNow(fresh, notes);
  assert.equal(first.trouble, null);
  playUntil(fresh, 12);
  const later = judgeNow(fresh, first.notes);
  assert.equal(later.trouble, null);
  assert.equal(later.notes.markedAt, notes.markedAt, 'never forgotten');
  assert.equal(judgeNow(old, later.notes).trouble, TROUBLE.marked, 'the old kingdom again, without its mark');
  assert.equal(judgeNow(old, later.notes, { isChosen: true }).trouble, TROUBLE.marked);
  assert.equal(judgeNow(fresh, notes).trouble, TROUBLE.marked, 'a new one whose beginning was never seen');
});

test('any JSON is judged without an error', () => {
  const player = begin(17);
  playUntil(player, 4);
  const kingdom = player.save();
  const values = [null, -1, 1.5, 1e300, 'x', [], {}, [[]], true];
  const paths = ['day', 'decisions', 'stock', 'stories', 'guests', 'fleet'];
  const parts = [['stock', 'gold'], ['stock', 'people'], ['stories', 'answers'], ['stories', 'facts'], ['stories', 'jobs'], ['guests', 'history'], ['fleet', 'ships'], ['fleet', 'levels'], ['fleet', 'gold']];
  values.forEach((value) => {
    const broken = paths.map((path) => ({ ...kingdom, [path]: value }));
    const deeper = parts.map(([path, key]) => ({ ...kingdom, [path]: { ...kingdom[path], [key]: value } }));
    [...broken, ...deeper].forEach((one) => {
      const result = judge({ kingdom: one, savedAt: player.now, notes: null, now: player.now });
      assert.equal(result.gold === null || Number.isSafeInteger(result.gold), true);
    });
  });
  const strange = JSON.parse('{"__proto__": {"visitsDone": 5}, "constructor": {"visitsDone": 5}, "toString": {"visitsDone": 3}}');
  const result = judge({ kingdom: { ...kingdom, guests: { ...kingdom.guests, history: strange } }, savedAt: player.now, notes: null, now: player.now });
  assert.equal(typeof result, 'object');
});

// ---- what guests bring in the evening, see src/quests/effects.js
test('gold and people that come later are believed on every evening', () => {
  const says = ({ change = {} }) => (change.people ?? 0) >= 0; // gold, bread and people, now and later
  for (const seed of [51, 52, 53, 54]) {
    const player = begin(seed, { says, luck: 0 });
    let notes = null;
    const check = () => {
      player.pass(11 * MINUTE); // so that every save becomes the one to compare with
      const result = judgeNow(player, notes);
      assert.deepEqual([result.trouble, judgeNow(player).trouble], [null, null], `seed ${seed}, day ${player.day}, ${player.decisions} answers`);
      notes = result.notes;
    };
    let mostRunning = 0;
    while (player.day < 25) {
      while (player.decisions < player.audience.countOf(player.day)) {
        player.answerOne();
        check();
      }
      mostRunning = Math.max(mostRunning, player.audience.effects.running.length);
      player.receiveLateGifts();
      check();
      player.sleep();
      check();
    }
    assert.ok(mostRunning > 3, `seed ${seed}: ${mostRunning}`);
  }
});

// The game before the effects brought the presents in the morning, and neither its saves nor the notes about them know them.
test('a kingdom with presents that began before the effects goes on without a break', () => {
  const player = begin(56, { says: bringsNobody, luck: 0 });
  const { guestBook } = player.audience;
  guestBook.morningGifts = { gold: 1, people: 1 };
  let notes = null;
  const checkOld = () => {
    player.pass(11 * MINUTE);
    const kingdom = change(player.save(), (copy) => { delete copy.effects; });
    const result = judge({ kingdom, savedAt: player.now, notes, now: player.now });
    assert.equal(result.trouble, null, `old game, day ${player.day}`);
    notes = structuredClone(result.notes);
    delete notes.proof.facts.owed;
  };
  const check = () => {
    player.pass(11 * MINUTE);
    const result = judgeNow(player, notes);
    assert.equal(result.trouble, null, `day ${player.day}`);
    notes = result.notes;
  };
  const { game } = player;
  const { partsOfAnswer } = game;
  game.partsOfAnswer = null;
  while (player.day < 8) {
    while (player.decisions < player.audience.countOf(player.day)) player.answerOne();
    checkOld();
    player.sleep();
    player.stock.apply(guestBook.morningGifts);
    checkOld();
  }
  player.answerOne();
  checkOld();
  game.partsOfAnswer = partsOfAnswer;
  while (player.day < 20) {
    while (player.decisions < player.audience.countOf(player.day)) player.answerOne();
    check();
    player.receiveLateGifts();
    check();
    player.sleep();
    check();
  }
});

test('nobody gets ranked by inventing what is still to come, or by getting it twice', () => {
  const player = begin(55, { says: ({ id }) => id === 'poppy-the-baker', luck: 0 });
  player.answerOne();
  const { notes } = judgeNow(player);
  player.pass(11 * MINUTE);
  const isBelieved = (edit) => judge({ kingdom: change(player.save(), edit), savedAt: player.now, notes, now: player.now }).trouble === null;
  assert.ok(isBelieved(() => {}));
  assert.ok(!isBelieved((copy) => { copy.effects.running.push({ id: 'x', left: { gold: 5000 }, evenings: 2 }); }));
  assert.ok(!isBelieved((copy) => { copy.effects.running.push({ id: 'x', left: { people: 50 }, evenings: 2 }); }));
  assert.ok(!isBelieved((copy) => { copy.effects.running.push({ id: 'x', left: { gold: -5000 }, evenings: 2 }); copy.stock.gold += 5000; }));
  assert.ok(!isBelieved((copy) => { copy.stock.gold += 5000; }));
});
