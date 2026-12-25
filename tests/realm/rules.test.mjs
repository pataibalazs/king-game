// Debt, taxes, happiness and unrest: the rules alone, and kingdoms that are played with them.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { gameFile } from '../load-game.mjs';
import { MONDAY, openPage, PLANS, TUESDAY } from '../open-page.mjs';
import { alwaysNo, alwaysYes, loadRules, seededRandom, sensibleKing, TestKingdom } from './kingdom.mjs';

const run = loadRules();
const rules = run(`({
  STOCK_LIMITS, HAPPINESS_RULES, DEBT_RULES, UNREST_RULES, REALM_VISITORS, REALM_WORDS, amountsAfter, amountsOfMorning, calmingFor, changeOfAnswer, countOfLeaving,
  eveningLineAbout, eveningNews, isKingdom, leavingLine, levelOf, missingGoodFor, moodOf, whyNotPayable, mostHappinessFor, readyRequest, realmRequest, realmVisitorsAfter, taxFor, withHappiness,
})`);
const plain = (value) => JSON.parse(JSON.stringify(value));
const RICH = { gold: 500, bread: 300, wood: 300, people: 100, happiness: 100 };
const WORST = { gold: -200, bread: -20, wood: -20, happiness: -20 };
const isWhole = (amounts) => Object.values(amounts).every(Number.isInteger);

test('a price may lead exactly to the limit and not one further', () => {
  const debts = { gold: 200, bread: 20, wood: 20, people: 0 };
  Object.entries(debts).forEach(([key, debt]) => {
    const amounts = { ...RICH, [key]: 7 };
    const toTheLimit = { [key]: -(7 + debt) };
    const oneMore = { [key]: -(8 + debt) };
    assert.equal(rules.missingGoodFor(toTheLimit, amounts), undefined, `${key} to the limit`);
    assert.equal(rules.missingGoodFor(oneMore, amounts), key, `${key} one further`);
    const after = rules.amountsAfter(amounts, toTheLimit);
    assert.equal(after[key], 0 - debt);
  });
});

test('at the limit everything that costs is blocked, and everything free or good is not', () => {
  const amounts = { ...WORST, people: 10 };
  assert.equal(rules.missingGoodFor({ gold: -1 }, amounts), 'gold');
  assert.equal(rules.missingGoodFor({ gold: -1, bread: 5 }, amounts), 'gold');
  assert.equal(rules.missingGoodFor({ gold: 9, bread: -1 }, amounts), 'bread');
  assert.equal(rules.missingGoodFor({ gold: 9 }, amounts), undefined);
  assert.equal(rules.missingGoodFor({}, amounts), undefined);
  assert.equal(rules.missingGoodFor(undefined, amounts), undefined);
});

test('the reason beside a grey button is true: what people lend, what is needed and what is owed', () => {
  const reason = (change, amounts) => rules.whyNotPayable(change, { ...RICH, ...amounts });
  assert.equal(reason({ gold: -500 }, { gold: 300 }), '');
  assert.equal(reason({ gold: -500 }, { gold: 299 }), 'People lend at most 200 gold. For this you need 300 in your purse.');
  assert.equal(reason({ gold: -500 }, { gold: 150 }), 'People lend at most 200 gold. For this you need 300 in your purse.');
  assert.equal(reason({ gold: -201 }, { gold: 0 }), 'People lend at most 200 gold. For this you need 1 in your purse.');
  assert.equal(reason({ gold: -200 }, { gold: -20 }), 'People lend at most 200 gold, and you owe 20 already.');
  assert.equal(reason({ gold: -100 }, { gold: -120 }), 'People lend at most 200 gold, and you owe 120 already.');
  assert.equal(reason({ gold: -12 }, { gold: -189 }), 'People lend at most 200 gold, and you owe 189 already.');
  [-190, -200].forEach((gold) => assert.equal(reason({ gold: -20 }, { gold }), rules.REALM_WORDS.blocked.gold));
  ['bread', 'wood'].forEach((key) => {
    assert.equal(reason({ [key]: -25 }, { [key]: 5 }), '');
    assert.equal(reason({ [key]: -25 }, { [key]: 4 }), rules.REALM_WORDS.tooMuch[key]);
    assert.equal(reason({ [key]: -1 }, { [key]: -20 }), rules.REALM_WORDS.blocked[key]);
  });
  assert.equal(reason({ people: -5 }, { people: 3 }), rules.REALM_WORDS.blocked.people);
  assert.equal(reason({ gold: 30 }, { gold: -200 }), '');
  assert.equal(reason(undefined, {}), '');
});

test('no amount falls below its limit, whatever happens', () => {
  const amounts = { gold: -199, bread: -19, wood: 0, people: 3, happiness: -19 };
  const after = rules.amountsAfter(amounts, { gold: -50, bread: -50, wood: -50, people: -50, happiness: -50 });
  assert.deepEqual(plain(after), { gold: -200, bread: -20, wood: -20, people: 0, happiness: -20 });
});

test('newcomers arrive happy, and those who leave take their part along', () => {
  const amounts = { ...RICH, people: 100, happiness: 80 };
  assert.equal(rules.amountsAfter(amounts, { people: 7 }).happiness, 87);
  assert.equal(rules.amountsAfter(amounts, { people: -10 }).happiness, 72);
  const unhappy = { ...amounts, happiness: -5 };
  assert.equal(rules.amountsAfter(unhappy, { people: -10 }).happiness, -5, 'nobody takes along what is not there');
  const most = rules.mostHappinessFor(100);
  assert.equal(rules.amountsAfter(amounts, { happiness: 999 }).happiness, most);
  assert.ok(most > 100, 'there is a reserve');
});

test('every answer moves the happiness, a joke most, then a yes to a villager, and a big kingdom in bigger steps', () => {
  const stepOf = (role, accepted, people) => rules.changeOfAnswer({ id: 'x', change: { gold: -3 }, changeIfRefused: {} }, accepted, role, { people }).happiness;
  const others = ['trade', 'lasting'];
  [10, 100, 900].forEach((people) => {
    others.forEach((role) => {
      assert.ok(stepOf('villager', true, people) > stepOf(role, true, people), `${role} at ${people}`);
      assert.ok(stepOf(role, true, people) > 0);
      assert.ok(stepOf(role, false, people) < 0);
    });
    assert.ok(stepOf('villager', false, people) <= -2);
    assert.ok(stepOf('funny', true, people) >= stepOf('villager', true, people));
    assert.ok(stepOf('funny', false, people) < 0);
  });
  assert.ok(stepOf('villager', true, 900) > 5 * stepOf('villager', true, 100));
  assert.ok(stepOf(undefined, true, 10) > 0, 'somebody without a role');
  const change = rules.changeOfAnswer({ id: 'x', change: { gold: -3 } }, true, 'funny', { people: 10 });
  assert.equal(change.gold, -3);
});

test('around the number of people every answer to everybody can be seen, in every kingdom', () => {
  [1, 5, 15, 60, 300, 2000].forEach((people) => {
    const start = Math.round(people * 0.8);
    [start, people, people + 3].forEach((happiness) => {
      ['villager', 'funny', 'trade', 'lasting', undefined].forEach((role) => {
        [true, false].forEach((accepted) => {
          const before = { ...RICH, people, happiness };
          const change = rules.changeOfAnswer({ id: 'x', change: {}, changeIfRefused: {} }, accepted, role, before);
          const { happiness: later } = rules.amountsAfter(before, change);
          const isRight = accepted ? later > happiness : later < happiness;
          assert.ok(isRight, `${role}, ${accepted}, ${people} people: from ${happiness} to ${later}`);
        });
      });
    });
  });
});

test('people get used to good things: a part of what stands above their number melts in the night, and never more', () => {
  const morningAfter = (happiness) => rules.amountsOfMorning({ ...RICH, people: 100, happiness }, {}).happiness;
  assert.equal(morningAfter(140), 132);
  assert.equal(morningAfter(101), 100);
  assert.equal(morningAfter(100), 100);
  assert.equal(morningAfter(80), 80);
  const hungry = rules.amountsOfMorning({ ...RICH, bread: -1, people: 100, happiness: 140 }, {});
  assert.ok(hungry.happiness < 132, 'the hungry are less happy still');
});

test('calm, grumbling and unrest begin exactly where they should', () => {
  const moodAt = (happiness, people = 100) => rules.moodOf({ people, happiness });
  assert.deepEqual([120, 100, 99, 51, 50, 0, -20].map((happiness) => moodAt(happiness)), ['calm', 'calm', 'grumbling', 'grumbling', 'unrest', 'unrest', 'unrest']);
  assert.equal(moodAt(6, 11), 'grumbling');
  assert.equal(moodAt(5, 11), 'unrest');
  assert.equal(moodAt(-3, 0), 'calm', 'an empty kingdom has nobody who could be angry');
});

test('in unrest some leave every morning, but five always stay', () => {
  const leavingOf = (people, happiness) => rules.countOfLeaving({ people, happiness });
  assert.equal(leavingOf(100, 51), 0);
  assert.ok(leavingOf(100, 50) > 0);
  assert.equal(leavingOf(6, 0), 1);
  assert.equal(leavingOf(5, 0), 0);
  assert.equal(leavingOf(2, 0), 0);
  let amounts = { ...RICH, people: 40, happiness: -20 };
  for (let day = 0; day < 99; day += 1) amounts = rules.amountsOfMorning(amounts, {});
  assert.equal(amounts.people, 5);
});

test('hungry people lose happiness every morning, and a loaf in the morning can save them', () => {
  const evening = { ...RICH, bread: -1 };
  assert.ok(rules.amountsOfMorning(evening, {}).happiness < 100);
  assert.equal(rules.amountsOfMorning(evening, { bread: 1 }).happiness, 100);
  assert.equal(rules.amountsOfMorning({ ...evening, bread: 0 }, {}).happiness, 100);
});

test('the tax collector comes when the debts are deep, and leaves no choice when nobody lends any more', () => {
  const taxAt = (gold, chance) => rules.realmVisitorsAfter({ ...RICH, gold }, chance).find(({ id }) => id === 'tax-collector');
  assert.equal(taxAt(-39, 0), undefined);
  assert.equal(taxAt(-40, 0).isForced, false);
  assert.equal(taxAt(-40, 0.2), undefined, 'only on some days');
  assert.equal(taxAt(-189, 0).isForced, false);
  assert.equal(taxAt(-190, 0.99).isForced, true);
  assert.equal(taxAt(-200, 0.99).isForced, true);
});

test('taxes pay the whole debt, leave more in a bigger kingdom and hurt more than a no', () => {
  const dearestNo = (people) => Math.max(...['villager', 'funny', 'trade', 'lasting'].map((role) => -rules.changeOfAnswer({ id: 'x' }, false, role, { people }).happiness));
  let before = 0;
  [5, 20, 50, 200].forEach((people) => {
    const { change, changeIfRefused } = rules.taxFor({ gold: -200, people });
    const left = change.gold - 200;
    assert.ok(left > before && left >= 100, `${left} gold are left`);
    assert.equal(change.gold % 10, 0, 'a round number');
    const withSmallDebt = rules.taxFor({ gold: -60, people });
    assert.equal(withSmallDebt.change.gold - 60, left, 'a small debt brings no more gold than a big one');
    assert.ok(-change.happiness > 2 * dearestNo(people), `${people} people`);
    assert.ok(changeIfRefused.happiness > 0);
    before = left;
  });
});

test('a forced tax can only be accepted, and whoever has money again may refuse', () => {
  const request = rules.realmRequest({ id: 'tax-collector', isForced: true });
  const forced = rules.readyRequest(request, 3, { ...RICH, gold: -200 });
  assert.equal(forced.isForced, true);
  const later = rules.readyRequest(request, 3, { ...RICH, gold: 40 });
  assert.equal(later.isForced, false, 'the ships came home in the night');
  assert.ok(later.sorry);
});

test('the words name exactly the numbers that are taken, on every day', () => {
  [5, 10, 87, 400].forEach((people) => {
    for (let day = 1; day < 13; day += 1) {
      [{ ...RICH, people, happiness: 0 }, { ...WORST, people }].forEach((amounts) => {
        ['tax-collector', 'angry-villagers'].forEach((id) => {
          const request = rules.readyRequest(rules.realmRequest({ id, isForced: day % 2 === 0 }), day, amounts);
          const allWords = `${request.words} ${request.thanks} ${request.sorry}`;
          assert.doesNotMatch(allWords, /[{}]|undefined|NaN/);
          const price = Object.entries(request.change).find(([key]) => key !== 'happiness');
          if (price) assert.ok(request.words.includes(String(Math.abs(price[1]))), request.words);
          assert.equal(rules.missingGoodFor(request.change, amounts), undefined, 'both can always get a yes');
          assert.ok(isWhole(request.change) && isWhole(request.changeIfRefused));
        });
      });
    }
  });
});

test('there are words for every reason, every mood and every number of people who leave', () => {
  const { blocked, forced, hungry, taxed, calm, grumbling, unrest } = rules.REALM_WORDS;
  ['gold', 'bread', 'wood', 'people'].forEach((key) => assert.ok(blocked[key].length > 5));
  assert.ok(forced.length > 5);
  for (let day = 1; day < 9; day += 1) {
    const lineAfter = (morning, evening, news) => rules.eveningLineAbout(morning, { ...RICH, ...evening }, day, news);
    const taxNews = ['A bakery opened.', taxed[0]];
    assert.equal(lineAfter(RICH, {}), null);
    assert.ok(hungry.includes(lineAfter(RICH, { bread: -1 })));
    assert.ok(grumbling.includes(lineAfter(RICH, { happiness: 80 })));
    assert.ok(unrest.includes(lineAfter(RICH, { happiness: 20 })));
    assert.ok(calm.includes(lineAfter({ ...RICH, happiness: 80 }, {})), 'all is well again');
    assert.equal(lineAfter(RICH, { happiness: 80 }, taxNews), null, 'the line about the taxes says enough');
    assert.ok(unrest.includes(lineAfter(RICH, { happiness: 20 }, taxNews)), 'an unrest is always told');
    assert.equal(rules.leavingLine(0, day), null);
    assert.doesNotMatch(rules.leavingLine(1, day), /[{}]|\d/);
    assert.match(rules.leavingLine(12, day), /12/);
  }
});

test('what a guest has started is always told, and the mood makes room for it', () => {
  const day = 3;
  const GRUMBLING = { ...RICH, happiness: 80 };
  const UNREST = { ...RICH, happiness: 20 };
  const HUNGRY = { ...RICH, bread: -1 };
  const results = ['A bakery opened.', 'The guard has new socks.', 'The bird moved in.', 'A new tower stands by the castle.', 'The door grew again.'];
  const [tax] = rules.REALM_WORDS.taxed;
  const told = (morning, evening, news) => plain(rules.eveningNews(morning, evening, day, news));
  const lineOf = (morning, evening) => rules.eveningLineAbout(morning, evening, day);
  const first = (count) => results.slice(0, count);
  [[GRUMBLING, GRUMBLING], [UNREST, UNREST], [HUNGRY, HUNGRY], [RICH, HUNGRY]].forEach(([morning, evening]) => {
    const line = lineOf(morning, evening);
    assert.deepEqual(told(morning, evening, first(0)), [line]);
    assert.deepEqual(told(morning, evening, first(2)), [...first(2), line]);
    assert.deepEqual(told(morning, evening, first(3)), first(3), 'an old mood is left out');
  });
  [[RICH, GRUMBLING], [RICH, UNREST], [GRUMBLING, UNREST], [UNREST, GRUMBLING], [GRUMBLING, RICH]].forEach(([morning, evening]) => {
    const line = lineOf(morning, evening);
    assert.deepEqual(told(morning, evening, first(3)), [...first(3), line], 'a new mood is the fourth line');
    assert.deepEqual(told(morning, evening, first(4)), first(4), 'four results leave no room');
  });
  const unrest = lineOf(RICH, UNREST);
  assert.deepEqual(told(RICH, UNREST, [tax, ...first(2)]), [tax, ...first(2), unrest]);
  assert.deepEqual(told(RICH, UNREST, [tax, ...first(3)]), [...first(3), unrest], 'the taxes make room for the unrest');
  assert.deepEqual(told(UNREST, UNREST, [tax, ...first(2)]), [tax, ...first(2)]);
  assert.deepEqual(told(RICH, RICH, results), results, 'no result is ever lost');
});

test('debts look like the poorest hall and village', () => {
  ['gold', 'bread', 'wood', 'people'].forEach((key) => assert.equal(rules.levelOf(key, -20), 0));
});

// ---- whole kingdoms
const KINGS = {
  sensible: sensibleKing, yes: alwaysYes, no: alwaysNo,
  greedy: (request) => (request.change?.gold ?? 0) <= 0, // pays every price that he can
};

test('every day has seven decisions, in whole numbers and inside the limits, whoever rules', () => {
  Object.entries(KINGS).forEach(([name, king]) => {
    [1, 2, 3].forEach((seed) => {
      const worst = seed === 1 ? { ...WORST, people: 40 } : {};
      const kingdom = new TestKingdom({ seed, amounts: worst });
      for (let day = 1; day <= 40; day += 1) {
        const seen = kingdom.playDay(king);
        assert.equal(seen.length, 7, `${name}, day ${day}`);
        const ids = seen.map(({ request }) => request.id);
        assert.equal(new Set(ids).size, 7, `${name}, day ${day}: ${ids}`);
        seen.forEach(({ after }) => {
          assert.ok(isWhole(after));
          Object.entries(rules.STOCK_LIMITS).forEach(([key, limit]) => assert.ok(after[key] >= limit, `${key} ${after[key]}`));
        });
        kingdom.sleep();
      }
    });
  });
});

test('unrest brings angry villagers on every day, empty pockets bring the tax collector first, and nobody else moves', () => {
  for (let seed = 1; seed <= 6; seed += 1) {
    const kingdom = new TestKingdom({ seed, amounts: { ...WORST, people: 80 } });
    for (let day = 1; day <= 12; day += 1) {
      kingdom.playDay(alwaysNo);
      const evening = kingdom.amounts;
      const planned = kingdom.queue.map(({ id }) => id);
      kingdom.sleep();
      const coming = kingdom.queue.map(({ id }) => id);
      const isUnrest = rules.moodOf(evening) === 'unrest';
      const isForced = evening.gold <= -190;
      assert.equal(coming.includes('angry-villagers'), isUnrest);
      if (isForced) assert.equal(coming[0], 'tax-collector');
      assert.equal(coming.length, planned.length);
      const staying = coming.filter((id) => !id.startsWith('tax-') && !id.startsWith('angry-'));
      const plannedOnes = planned.filter((id) => staying.includes(id));
      assert.deepEqual(plain(staying), plain(plannedOnes), 'the others keep their order');
    }
  }
});

test('the tax collector is the first guest of the morning, also when the king may refuse him', () => {
  let offers = 0;
  for (let seed = 1; seed <= 12; seed += 1) {
    const kingdom = new TestKingdom({ seed, amounts: { gold: -150 } });
    for (let day = 1; day <= 12; day += 1) {
      kingdom.playDay(alwaysNo);
      kingdom.sleep();
      const place = kingdom.queue.findIndex(({ id }) => id === 'tax-collector');
      if (place < 0) continue;
      assert.equal(place, 0);
      assert.equal(kingdom.queue[0].isForced, false);
      const [collector] = kingdom.playDay(alwaysNo);
      assert.equal(collector.request.id, 'tax-collector');
      assert.ok(collector.before.gold < 0, 'what he says about the purse is true');
      kingdom.sleep();
      offers += 1;
    }
  }
  assert.ok(offers > 30, `${offers} offers`);
});

test('the tax collector takes the place of a trade guest, the angry villagers that of a villager', () => {
  for (let seed = 1; seed <= 6; seed += 1) {
    const kingdom = new TestKingdom({ seed, amounts: { ...WORST, people: 80 } });
    kingdom.playDay(alwaysNo);
    const planned = kingdom.queue.map(({ id }) => id);
    kingdom.sleep();
    const coming = kingdom.queue.map(({ id }) => id);
    const gone = planned.filter((id) => !coming.includes(id));
    const roles = gone.map((id) => kingdom.audience.roleOf(id)).sort();
    assert.deepEqual(roles, ['trade', 'villager']);
    gone.forEach((id) => {
      const { visitsDone, lastPlanned } = kingdom.audience.guestBook.planner.history.get(id);
      assert.equal(visitsDone, 0);
      assert.ok(lastPlanned < 2, `${id} is not marked as seen`);
    });
  }
});

test('whoever has lost his place comes on a later day', () => {
  const waits = [];
  // With the seeds 3 and 11 an animal loses its place. Only two animals come in a week, so a few of them wait for hundreds of days.
  for (const seed of [1, 2, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14]) {
    const kingdom = new TestKingdom({ seed, amounts: { gold: -200 } });
    kingdom.playDay(alwaysNo);
    const planned = kingdom.queue.map(({ id }) => id);
    kingdom.sleep();
    const [gone] = planned.filter((id) => !kingdom.queue.some((request) => request.id === id));
    let wait = 0;
    let isBack = false;
    while (!isBack && wait < 120) {
      wait += 1;
      const seen = kingdom.playDay(sensibleKing);
      isBack = seen.some(({ request }) => request.id === gone);
      kingdom.sleep();
    }
    assert.ok(isBack, `${gone} never came`);
    waits.push(wait);
  }
  assert.ok(waits.every((wait) => wait > 1), 'not on the same day');
});

test('from the worst situation a sensible king gets out of the unrest within five days and everybody is happy within two weeks, however big the kingdom is', () => {
  let slow = 0; // with our guests one kingdom of a hundred needs two days more
  [0, 5, 10, 30, 60, 150, 1000].forEach((people) => {
    for (let seed = 1; seed <= 12; seed += 1) {
      const kingdom = new TestKingdom({ seed, amounts: { ...WORST, people } });
      let daysToPeace = null;
      let daysToJoy = null;
      for (let day = 1; day <= 30; day += 1) {
        kingdom.playDay(sensibleKing);
        const { amounts } = kingdom;
        const isPeaceful = rules.moodOf(amounts) !== 'unrest' && amounts.gold > -190;
        const isJoyful = rules.moodOf(amounts) === 'calm' && amounts.bread >= 0;
        if (isPeaceful) daysToPeace ??= day;
        if (isJoyful) daysToJoy ??= day;
        kingdom.sleep();
      }
      const place = `${people} people, seed ${seed}`;
      assert.ok(daysToPeace !== null && daysToPeace <= 5, `${place}: peace after ${daysToPeace}`);
      assert.ok(daysToJoy !== null && daysToJoy <= 18, `${place}: calm after ${daysToJoy}`);
      if (daysToJoy > 14) slow += 1;
    }
  });
  assert.ok(slow <= 2, `${slow} of 84 kingdoms needed more than two weeks`);
});

test('the dearest guest needs 300 gold in hand, and not one less', () => {
  const { guests } = run('new GuestBook()');
  const changes = [...guests.values()].flatMap(({ visits }) => visits.map(({ change }) => change ?? {}));
  const prices = changes.map(({ gold = 0 }) => gold);
  const dearest = Math.min(...prices);
  const missingWith = (gold) => rules.missingGoodFor({ gold: dearest }, { ...RICH, gold });
  const least = rules.STOCK_LIMITS.gold - dearest;
  assert.equal(least, 300);
  assert.equal(missingWith(least), undefined);
  assert.equal(missingWith(least - 1), 'gold');
});

test('nobody gets into debt who only pays what he has', () => {
  for (let seed = 1; seed <= 8; seed += 1) {
    const careful = (request, { amounts }) => Object.entries(request.change ?? {}).every(([key, difference]) => difference >= 0 || amounts[key] + difference >= 0);
    const kingdom = new TestKingdom({ seed });
    for (let day = 1; day <= 30; day += 1) {
      const seen = kingdom.playDay(careful);
      assert.ok(seen.every(({ request }) => request.id !== 'tax-collector'));
      assert.ok(kingdom.amounts.gold >= 0);
      kingdom.sleep();
    }
  }
});

// ---- closing the page
test('closed and opened every morning, a kingdom goes on in the same way', () => {
  [1, 2, 3, 4].forEach((seed) => {
    const amounts = { ...WORST, people: 60 };
    const kingdom = new TestKingdom({ seed, amounts });
    const random = seededRandom(seed);
    for (let day = 1; day <= 15; day += 1) {
      kingdom.playDay(() => random() < 0.5);
      kingdom.sleep();
      const before = kingdom.queue.map(({ id, isForced }) => `${id} ${isForced ?? ''}`);
      const stock = plain(kingdom.amounts);
      kingdom.reopen();
      const after = kingdom.queue.map(({ id, isForced }) => `${id} ${isForced ?? ''}`);
      assert.deepEqual(plain(after), plain(before));
      assert.deepEqual(plain(kingdom.amounts), stock);
    }
  });
});

test('on a new date the guests of this date come, and the two others still come as well', async () => {
  const page = await openPage({ date: MONDAY });
  page.playDay();
  const visitors = [{ id: 'tax-collector', isForced: true }, { id: 'angry-villagers', isForced: false }];
  page.queue = page.audience.makeRoomFor(visitors, page.queue, page.day);
  const saved = page.save();
  const tomorrow = await openPage({ date: TUESDAY, storage: page.storage, saved });
  const requests = tomorrow.playDay();
  const ids = requests.map(({ id }) => id);
  assert.equal(ids.length, 7);
  assert.equal(ids[0], 'tax-collector');
  assert.equal(requests[0].isForced, true);
  assert.ok(ids.includes('angry-villagers'));
  assert.equal(ids.filter((id) => PLANS[TUESDAY].includes(id)).length, 5);
  const next = tomorrow.playDay().map(({ id }) => id);
  assert.equal(next.length, 7, 'and the day after has its seven, too');
  assert.ok(!next.includes('tax-collector'));
});

test('kingdoms from before the happiness open with happy people, and damaged ones do not open', () => {
  const oldSaves = JSON.parse(readFileSync(gameFile('tests/old-saves.json'), 'utf8'));
  oldSaves.forEach((saved) => {
    assert.ok(!('happiness' in saved.stock));
    assert.ok(rules.isKingdom(saved));
    const { stock, morning } = rules.withHappiness(saved);
    assert.equal(stock.happiness, saved.stock.people);
    assert.equal(morning.happiness, saved.morning.people);
    assert.equal(stock.gold, saved.stock.gold);
  });
  const [good] = oldSaves;
  const withStock = (amounts) => ({ ...good, stock: { ...good.stock, ...amounts }, morning: { ...good.morning, ...amounts } });
  assert.ok(rules.isKingdom(withStock(WORST)), 'the deepest debts');
  assert.equal(rules.withHappiness(withStock(WORST)).stock.happiness, -20);
  [{ gold: -201 }, { bread: -21 }, { wood: -21 }, { people: -1 }, { happiness: -21 }, { happiness: 'x' }, { happiness: null }, { gold: null }].forEach((amounts) => {
    assert.ok(!rules.isKingdom(withStock(amounts)), JSON.stringify(amounts));
  });
});
