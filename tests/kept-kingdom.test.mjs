// Nothing gets lost: a kingdom that is closed at any moment and opened again has the same guests, the same day and the same parts.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';

const { openKingdom, seeded } = createRequire(import.meta.url)('../tools/balance/court.js');
const plain = (value) => JSON.parse(JSON.stringify(value));

// ---- what is another one after a reload, and may be
// The next day is planned a little earlier, the places are counted from its beginning, and nobody needs the first tasks any more.
const PLANNED_EARLIER = ['guests/mix', 'guests/day', 'guests/place', 'guests/plannedDay', 'guests/coming', 'guests/history', 'guests/counts', 'guests/bigDays', 'parts/royal-tasks/taught'];
const LEARNED_IN_A_FRAME = ['parts/garden']; // it hears of its gate in update(), and nothing is drawn here
function differencesOf(one, other, path = '') {
  if ([...PLANNED_EARLIER, ...LEARNED_IN_A_FRAME].includes(path) || JSON.stringify(one) === JSON.stringify(other)) return [];
  const areObjects = [one, other].every((value) => value !== null && typeof value === 'object');
  if (!areObjects) return [`${path}: ${JSON.stringify(one)} became ${JSON.stringify(other)}`];
  return [...new Set([...Object.keys(one), ...Object.keys(other)])].flatMap((key) => differencesOf(one[key], other[key], path ? `${path}/${key}` : key));
}
const heardIn = ({ queue }) => plain(queue.map(({ id, name, words, thanks, sorry, answers }) => ({ id, name, words, thanks, sorry, answers })));

function assertFits(kingdom, text, when) {
  const saved = JSON.parse(text);
  assert.ok(kingdom.run('isKingdom')(saved), `${when}: the save is a kingdom`);
  kingdom.kingdom.parts.forEach((part, name) => {
    if (part.pack) assert.ok(kingdom.run('fits')(saved.parts[name], part.example ?? {}), `${when}: ${name} would begin again`);
  });
}

function assertKept(kingdom, when) {
  const other = openKingdom(99, kingdom.packed());
  assert.deepEqual(differencesOf(JSON.parse(kingdom.packed()), JSON.parse(other.packed())), [], when);
  assert.deepEqual(heardIn(other), heardIn(kingdom), when);
  assert.equal(other.game.decisionsWanted, kingdom.game.decisionsWanted, `${when}: the day is as long as before`);
}

// "each" is called after every answer, in the evening and in the night.
function playOn(kingdom, days, random, share, each = () => {}) {
  const lastDay = kingdom.day + days;
  while (kingdom.day < lastDay) {
    while (!kingdom.isDayOver) {
      const { request, canPay } = kingdom.ask();
      kingdom.answer(Boolean(request.isForced || (canPay && random() < share)));
      const isMoment = !kingdom.queue[0].isStep && !kingdom.isDayOver; // between two questions of one guest nothing is saved
      if (isMoment) each('day');
    }
    const evening = () => {
      kingdom.game.state = 'evening';
      each('evening');
      return { gold: 20 };
    };
    kingdom.sleep({ evening, asleep: () => each('night') });
  }
}

test('a kingdom that is closed at any moment goes on as it was', { timeout: 60_000 }, () => {
  [[1, 0.5], [7, 0.7], [11, 0.4]].forEach(([seed, share]) => {
    const kingdom = openKingdom(seed);
    let moments = 0;
    playOn(kingdom, 40, seeded(seed * 77 + 5), share, (moment) => {
      const when = `kingdom ${seed}, day ${kingdom.day}, ${moment}`;
      const text = kingdom.packed();
      assertFits(kingdom, text, when);
      moments += 1;
      if (moments % 67 !== 0) return;
      if (moment === 'night') openKingdom(99, text); // the morning brings other things by chance
      else assertKept(kingdom, when);
    });
  });
});

// ---- saves that are older, damaged or from tomorrow
const NEW_PARTS = ['child', 'clubs', 'queen', 'swap', 'statue', 'stool', 'pocket', 'cells', 'rumours', 'hard-times', 'ways', 'souls', 'villains', 'feast-days', 'special-days', 'royal-tasks', 'bets'];
function kingdomOfDay(day) {
  const kingdom = openKingdom(2);
  const random = seeded(159);
  playOn(kingdom, day - 1, random, 0.6);
  for (let i = 0; i < 2 || kingdom.queue[0].isStep; i += 1) {
    const { request, canPay } = kingdom.ask();
    kingdom.answer(Boolean(request.isForced || (canPay && random() < 0.6)));
  }
  return kingdom;
}

test('a kingdom without the new parts, with unknown names or with parts of another day opens and goes on', { timeout: 60_000 }, () => {
  const text = kingdomOfDay(24).packed();
  const later = JSON.parse(kingdomOfDay(26).packed());
  const goesOn = (change) => {
    const saved = JSON.parse(text);
    change(saved);
    playOn(openKingdom(3, JSON.stringify(saved)), 2, seeded(5), 0.5);
  };
  goesOn((saved) => NEW_PARTS.forEach((name) => delete saved.parts[name]));
  goesOn((saved) => { delete saved.parts; });
  goesOn((saved) => NEW_PARTS.forEach((name) => { saved.parts[name] = later.parts[name] ?? saved.parts[name]; }));
  goesOn((saved) => { saved.queue = ['way', 'child', 'queen'].map((kind) => ({ id: `special:${kind}:nobody` })).concat({ id: 'nobody' }); });
  goesOn((saved) => { saved.queue = ['stool', 'swap', 'statue', 'day', 'rumour'].map((kind) => ({ id: `special:${kind}:nobody` })); });
  goesOn((saved) => { saved.queue = ['feast', 'hard', 'cells', 'nothing'].map((kind) => ({ id: `special:${kind}:nobody` })); });
  goesOn((saved) => {
    const far = saved.day + 500;
    saved.guests = { ...saved.guests, day: far, plannedDay: far + 1, counts: { [far]: 3, [far + 1]: 3 } };
    saved.day = far;
  });
});

// ---- what was lost once
test('whoever has stayed after a hard time is still remembered at night', () => {
  const kingdom = openKingdom(4);
  kingdom.run('hardTimes').leaveThing('rats', kingdom.day);
  const keysOf = (one) => plain(one.kingdom.part('night-events').answers.map(({ key }) => key));
  assert.ok(keysOf(kingdom).some((key) => key.startsWith('hard:')));
  assert.deepEqual(keysOf(openKingdom(5, kingdom.packed())), keysOf(kingdom));
});

test('no task asks for fewer than no smiles', () => {
  const { game, run } = openKingdom(4);
  game.stock.set({ people: 80, happiness: -18 });
  const goals = plain(run('royalTasks').kinds.mood.goals());
  assert.ok(goals.every((goal) => goal > 0), String(goals));
});

test('a task gets the day back on which only the people of a special day came', () => {
  const { kingdom, run } = openKingdom(4);
  const tasks = kingdom.part('royal-tasks');
  run('kingdom.game').day = 10;
  kingdom.part('special-days').begin('bees', 10);
  tasks.task = { kind: 'bread', goal: 2, count: 0, size: 1, since: 9, start: 0, last: false, isReached: false, isPaid: false, reward: { gold: 50 } };
  tasks.morning(11);
  assert.equal(tasks.task.since, 10);
  assert.notEqual(tasks.stage, 'leaving');
});

test('the heir finds whole logs, and the court is still there after a reload', () => {
  const kingdom = openKingdom(4);
  const { court, game } = kingdom;
  while (!kingdom.isDayOver) {
    kingdom.ask();
    kingdom.answer(false);
  }
  Object.assign(court, { rank: 2, laws: ['open-gate', 'free-well'], yeses: 64, isPacking: true, graceLeft: 1 });
  game.stock.set({ gold: 90, bread: 30, wood: 20, people: 130, happiness: 0 });
  let text = '';
  kingdom.sleep({ asleep: () => { text = kingdom.packed(); } });
  const { change } = JSON.parse(text).parts.court.report;
  assert.ok(Object.values(change).every(Number.isInteger), JSON.stringify(change));
  const { court: opened } = openKingdom(5, text);
  assert.deepEqual([opened.rank, opened.kings, opened.yeses], [1, 2, 64]);
  const older = JSON.parse(text);
  older.parts.court.report.change.wood = 17.5;
  assert.equal(openKingdom(5, JSON.stringify(older)).court.yeses, 64);
});

test('the great evening waits until the king has seen it', () => {
  const kingdom = openKingdom(4);
  const { court, game } = kingdom;
  Object.assign(court, { rank: 4, caught: 20, noes: 90, tales: 9 });
  game.stock.set({ gold: 900 });
  court.holdCouncil(kingdom.day);
  assert.equal(court.isSeated, true);
  const opened = openKingdom(5, kingdom.packed());
  assert.deepEqual(plain(opened.court.vote), plain(court.vote));
  const shown = opened.run(`(() => {
    const votes = [];
    roundTable.vote = (results, isSeated) => { votes.push({ hands: results.filter(({ isWon }) => isWon).length, isSeated }); return { isOpen: true, dialog: { addEventListener: (event, close) => close() } }; };
    windowQueue.waiting = [];
    court.start();
    windowQueue.waiting.forEach(({ show }) => show());
    return votes;
  })()`);
  assert.deepEqual(plain(shown), [{ hands: court.hands, isSeated: true }]);
  assert.equal(opened.court.vote, undefined);
});

test('a night that is saved brings the same gifts as one that is not', () => {
  const { court, game, run } = openKingdom(4);
  court.rank = 1;
  ['soul-crow', 'soul-letterbox'].forEach((fact) => { run('kingdom').learn(fact); game.outcome.seen.add(fact); });
  game.stock.set({ gold: 150 });
  assert.equal(game.outcome.giftsOfMorning().length, 2);
  const saved = game.outcome.afterGifts(game.stock.amounts());
  game.outcome.wakeUp();
  assert.deepEqual(plain(game.stock.amounts()), plain(saved));
});

test('Pim does not begin again after he has said everything', () => {
  const kingdom = openKingdom(4);
  const ways = kingdom.kingdom.part('ways');
  const early = kingdom.run('courtScales').weigh(ways.requestOf('pim-song'));
  const late = early.patience.next();
  assert.notEqual(late.words, early.words);
  kingdom.queue[0] = late;
  const [again] = openKingdom(5, kingdom.packed()).queue;
  assert.equal(again.words, late.words);
  assert.deepEqual(plain(again.change), plain(late.change));
  ways.noteVisit(late, true);
  assert.equal(ways.requestOf('pim-song').words, early.words);
});

test('Nobody can be drawn as every guest whom he may play', () => {
  const { run } = openKingdom(4);
  const { withFace, broken } = run(`(() => {
    const { guestBook, storybook } = kingdom.audience;
    const people = new Map([...guestBook.guests.values(), ...storybook.chapters.values()].filter(({ look }) => look && !look.animal && !look.members).map(({ name, look }) => [name, look]));
    const layer = new PixelLayer(SPRITE.width, SPRITE.height);
    const cannotBeDrawn = ([, look]) => {
      const played = WAY_LOOKS.playedBy(look, 'tail');
      try {
        drawCastHead(layer, played, STANDING, castColors(played, STANDING), 0, 0, false);
        return false;
      } catch (error) {
        return true;
      }
    };
    return { withFace: [...people.values()].filter(({ face }) => typeof face === 'string').length, broken: [...people].filter(cannotBeDrawn).map(([name]) => name) };
  })()`);
  assert.ok(withFace > 0);
  assert.deepEqual(plain(broken), []);
});

test('the best moment of the day says the name of the girl, and the same words as the list of the evening', () => {
  const { game, kingdom, run } = openKingdom(4);
  const child = kingdom.part('child');
  Object.assign(child, { said: { basket: true, name: true } });
  const request = run('courtScales').weigh(child.requestOf('gate'));
  game.queue.first = { request, hands: 0 };
  assert.match(request.news.no, /\{child\}/);
  game.outcome.show(request, false, []);
  assert.ok(game.outcome.moment.text.includes(child.childName));
  assert.doesNotMatch(game.outcome.moment.text, /[{}]/);
});

test('the evening has a picture of a guest who draws himself, also after a reload', () => {
  const { game, kingdom } = openKingdom(4);
  const request = kingdom.part('rival').requestOf('beam');
  game.queue.first = { request, hands: 0 };
  game.outcome.show(request, true, []);
  const moment = plain(game.outcome.moment);
  assert.deepEqual(moment.look, {});
  assert.equal(typeof game.outcome.lookOf(moment)?.animal, 'function');
});
