// The basket on the steps: every way through the story comes to an end, she is called by her name everywhere, only one long story is
// told on a day, and a saved kingdom goes on where it was.
import './without-founders.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const { openKingdom } = createRequire(import.meta.url)('../tools/balance/court.js');
const LAST_DAY = 60;
const NUMBER = '(?:two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|twenty|thirty|forty|fifty|hundred|\\d+)';
const AMOUNT = new RegExp(`(?<![-\\w])${NUMBER}(?: [a-z]+)? (?:gold|coins?|money|loaf|loaves|breads?|logs?|wood|planks?|people|folk)\\b`, 'i');

// Only her story, without the other guests: whoever asks is answered as the plan says, and with a yes when it says nothing.
function openStory(seed = 1, isFather = true) {
  const opened = openKingdom(seed);
  const { game, kingdom } = opened;
  const story = kingdom.part('child');
  story.isFather = isFather;
  const visits = [];
  const live = (plan, until = LAST_DAY) => {
    for (; game.day < until && !story.end; game.day += 1) {
      const request = story.next([], game.day);
      if (!request) continue;
      const id = request.id.split(':')[2];
      const isYes = plan[id] ?? true;
      visits.push({ id, day: game.day, name: request.name, accepted: isYes });
      story.answered(request, isYes);
    }
    return visits;
  };
  return { ...opened, game, kingdom, story, visits, live };
}

const NO_TO_ALL = { name: false, gate: false, supper: false, sword: false, window: false, lessons: false, afraid: false, throne: false, father: false, liar: false };
const WAYS = {
  captain: { window: false, throne: false, father: false },
  doctor: { sword: false, window: false, afraid: false, throne: false },
  builder: { supper: false, sword: false, lessons: false, window: false },
  sailor: { gate: false, supper: false, sword: false },
  letter: NO_TO_ALL,
  castle: { basket: false },
  mill: { basket: false, work: false },
};

test('every way through the story comes to its own end, about 35 days after the basket', () => {
  Object.entries(WAYS).forEach(([end, plan]) => {
    [true, false].forEach((last) => {
      const { story, live } = openStory();
      const visits = live({ [end]: last, ...plan });
      assert.equal(story.end, end);
      const days = visits.at(-1).day - visits[0].day;
      assert.ok(days >= 27 && days <= 40, `${end} ends after ${days} days`);
      visits.slice(1).forEach(({ day }, i) => assert.ok(day - visits[i].day >= 2, `${end}: two visits in ${day - visits[i].day} days`));
      assert.equal(story.next([], LAST_DAY + 30), null);
    });
  });
});

test('whoever is not her father has other words, and the story goes on after him', () => {
  const { story, live } = openStory(2, false);
  assert.ok(live({}).some(({ id }) => id === 'liar'));
  assert.ok(story.end);
});

test('she is called by the name that the king gave her', () => {
  [[true, 'Wren'], [false, 'Pickle']].forEach(([isWren, name]) => {
    const { story, live, run } = openStory(3);
    const visits = live({ name: isWren });
    assert.deepEqual([...new Set(visits.filter(({ id }) => ['supper', 'sword', 'window', 'throne'].includes(id)).map((visit) => visit.name))], [name]);
    assert.equal(story.named('{child} and {child}'), `${name} and ${name}`);
    const news = run('courtScales').sized(story.heard.find(({ request }) => request.id.endsWith('gate')).request.news.yes, story.requestOf('gate'));
    assert.ok(news.includes(name) && !news.includes('{'), news);
  });
});

test('no brace is left in anything that is said, on any way', () => {
  Object.entries(WAYS).forEach(([end, plan]) => {
    const { story, live, run } = openStory(4);
    live(plan);
    const said = run(`(() => {
      const story = kingdom.part('child');
      const requests = story.heard.map(({ request }) => request);
      const bubbles = requests.flatMap((request) => [...(talk.turnsOf(request) ?? []).map(({ words }) => words), request.words, request.thanks, request.sorry, ...Object.values(request.news ?? {})]);
      const later = requests.flatMap(({ court }) => Object.values(court.later).flat().map(({ news }) => news));
      return JSON.stringify([...bubbles, ...later, ...Object.values(CHILD_WORDS.doings).flat().map(([, news]) => news), ...Object.values(CHILD_WORDS.throne.later)].filter(Boolean).map((line) => courtScales.sized(line, requests[0])));
    })()`);
    const lines = JSON.parse(said);
    assert.ok(lines.length > 40);
    assert.deepEqual(lines.filter((line) => /[{}]|undefined/.test(line)), [], end);
    assert.ok(story.heard.length >= 5);
  });
});

test('from the second visit on, the first thing that is said is what the king had answered', () => {
  const { run } = openStory();
  const missing = JSON.parse(run(`(() => {
    const visits = kingdom.part('child').names.filter((id) => !['basket', 'father', 'liar', 'letter', 'hello'].includes(id));
    return JSON.stringify(visits.filter((id) => !talk.rows.get('special:child:' + id)?.[0][0].words.includes('{last}')));
  })()`));
  assert.deepEqual(missing, []);
  const silent = JSON.parse(run(`JSON.stringify(kingdom.part('child').names.flatMap((id) => [id + ':yes', id + ':no']).filter((key) => !CHILD_WORDS.last[key]))`));
  const withoutNext = ['captain', 'doctor', 'builder', 'sailor', 'letter', 'work'].flatMap((id) => [`${id}:yes`, `${id}:no`]);
  assert.deepEqual(silent.filter((key) => !withoutNext.includes(key)).sort(), ['throne:no', 'throne:yes']); // after the throne comes Clement, who does not know
});

test('her words are short, and nobody names an amount before the answer', () => {
  const { run } = openStory();
  const lines = JSON.parse(run(`JSON.stringify({
    asked: [...courtScales.rows].filter(([id]) => id.startsWith('special:child:')).map(([, row]) => row.words),
    answers: [...courtScales.rows].filter(([id]) => id.startsWith('special:child:')).flatMap(([, row]) => [row.thanks, row.sorry]),
    last: Object.values(CHILD_WORDS.last), throne: [...['brave', 'kind', 'clever', 'wild'].flatMap((side) => Object.values(CHILD_WORDS.throne[side])), CHILD_WORDS.throne.poor],
    news: [...Object.values(CHILD_WORDS.doings).flat().map(([, words]) => words), ...Object.values(CHILD_WORDS.throne.later)],
  })`));
  const tooLong = (list, most) => list.filter((line) => line.replaceAll('{child}', 'Pickle').length > most);
  assert.equal(lines.asked.length, 21);
  assert.deepEqual(tooLong(lines.asked, 120), []);
  assert.deepEqual(tooLong(lines.answers, 84), []);
  assert.deepEqual(tooLong(lines.last, 80), []);
  assert.deepEqual(tooLong(lines.throne, 84), []);
  assert.deepEqual(tooLong(lines.news, 110), []);
  assert.deepEqual([...lines.asked, ...lines.last, ...lines.throne].filter((line) => AMOUNT.test(line)), []);
  const sentences = Object.values(lines).flat().flatMap((line) => line.split(/[.!?:]+/));
  assert.deepEqual(sentences.filter((sentence) => sentence.trim().split(/\s+/).length > 14), []);
});

test('only one long story is told on a day, in whole kingdoms', () => {
  let judged = 0;
  [5, 6, 7].forEach((seed) => {
    const kingdomOfSeed = openKingdom(seed);
    const { game, kingdom } = kingdomOfSeed;
    const story = kingdom.part('child');
    let begun = 0;
    while (kingdomOfSeed.day <= 66) { // the days of the small cases put her off a little
      const told = new Set();
      while (!kingdomOfSeed.isDayOver) {
        const { request, canPay } = kingdomOfSeed.ask();
        const id = String(request.id);
        if (id.startsWith('special:child:')) told.add('child');
        if (id.startsWith('special:rival:')) told.add('rival');
        if (game.storybook.sagaOf.has(id)) told.add(game.storybook.sagaOf.get(id));
        if (id === 'special:child:basket') begun = game.day;
        kingdomOfSeed.answer(canPay);
      }
      if (told.has('child')) assert.deepEqual([...told], ['child'], `day ${game.day}`);
      const { lateNews } = kingdomOfSeed.sleep();
      lateNews.forEach(({ text }) => assert.ok(!/[{}]/.test(text ?? ''), text));
    }
    assert.ok(begun >= 7 && begun <= 10, `the basket came on day ${begun}`);
    assert.ok(story.end, `seed ${seed} has no end on day 66`);
    judged += story.judged ? 1 : 0; // a king without gold on the first morning sends her to the mill, and there is no throne
  });
  assert.ok(judged >= 2, `somebody has come before her throne in ${judged} kingdoms`);
});

test('on the throne she takes one guest from the town, and nobody else', () => {
  const { story, live, game, kingdom, run } = openStory(8);
  live({ gate: false, supper: false }, 34);
  assert.equal(story.seat, 'hers');
  const guests = [...kingdom.audience.guestBook.guests.keys()].slice(0, 60).map((id) => run('courtScales').weigh(kingdom.audience.guestBook.requestOf(id)));
  const hers = guests.filter((request) => story.isForHer(request));
  assert.ok(hers.length > 30);
  assert.ok(!story.isForHer({ id: 'tax-collector', isForced: true, words: '' }));
  assert.ok(!story.isForHer(run(`specials.requestOf({ id: 'special:regular:' + kingdom.part('regulars').names[0] })`)));
  hers.forEach((request) => {
    const { yes, words } = story.judge(request);
    assert.equal(typeof yes, 'boolean');
    assert.ok(words.length > 10);
  });
  assert.match(story.whyNotKing(hers[0]), /Wren/);
  game.stock.changeTo({ ...game.stock.amounts(), gold: 0, bread: 0, wood: 0 });
  const dear = hers.find((request) => run('courtScales').missingFor(request).length > 0);
  assert.equal(story.judge(dear).yes, false); // she cannot give what is not there
  story.answered(hers[0], true);
  assert.equal(story.seat, '');
  assert.deepEqual({ ...story.judged }, { name: hers[0].name, yes: true });
  assert.ok(!story.isForHer(hers[1]));
});

test('a saved kingdom goes on in the middle of the story, and she waits on the throne again', () => {
  const plan = WAYS.sailor;
  const whole = openStory(9);
  whole.live(plan);
  [8, 15, 27, 33].forEach((day) => {
    const before = openStory(9);
    before.live(plan, day);
    const saved = JSON.parse(JSON.stringify(before.kingdom.pack()));
    const after = openStory(9);
    after.game.day = before.game.day;
    after.kingdom.unpack(saved);
    assert.deepEqual(JSON.parse(JSON.stringify(after.story.pack())), JSON.parse(JSON.stringify(before.story.pack())));
    assert.equal(after.story.childName, before.story.childName);
    after.live(plan);
    assert.deepEqual([...before.visits, ...after.visits].map(({ id }) => id), whole.visits.map(({ id }) => id));
    assert.equal(after.story.end, 'sailor');
  });
});

test('a kingdom from before the story opens, and the basket comes to it, too', () => {
  const { kingdom, story, game } = openStory(10);
  const saved = JSON.parse(JSON.stringify(kingdom.pack()));
  delete saved.child;
  kingdom.unpack(saved);
  assert.deepEqual(Object.keys(story.said), []);
  game.day = 80;
  assert.equal(story.next([], 80).id, 'special:child:basket');
  kingdom.unpack({ ...saved, child: { said: 'nonsense' } }); // a damaged one is left alone
  assert.deepEqual(Object.keys(story.said), []);
});

test('nobody brings a basket on the day that is the same for everybody', () => {
  const { story, run, game } = openStory(11);
  game.day = 7;
  run('dailyKingdom = {}');
  assert.equal(story.next([], 7), null);
  run('dailyKingdom = null');
  assert.ok(story.next([], 7));
});

test('she grows in four steps, and she is not beside the throne when she is gone', () => {
  const { story, live } = openStory(12);
  const ages = [];
  for (let day = 5; day <= 45; day += 1) {
    live(WAYS.captain, day);
    if (story.age && ages.at(-1) !== story.age) ages.push(story.age);
  }
  assert.deepEqual(ages, ['cradle', 'crawl', 'small', 'girl']);
  assert.equal(story.age, '');
  const stays = openStory(12);
  stays.live({ ...WAYS.captain, captain: false });
  assert.equal(stays.story.age, 'girl');
  const atMill = openStory(12);
  atMill.live(WAYS.mill);
  assert.equal(atMill.story.age, '');
});

test('something of her stays in the hall after every end, and she does something on her own from every side', () => {
  const { run } = openStory();
  const { gifts, ends, doings } = JSON.parse(run(`JSON.stringify({ gifts: Object.keys(KEEPSAKE_GIFTS).filter((fact) => fact.startsWith('child-')), ends: Object.keys(CHILD_WORDS.ends), doings: CHILD_WORDS.doings })`));
  assert.deepEqual(gifts.sort(), ends.map((end) => `child-${end}`).sort());
  Object.entries(doings).forEach(([side, list]) => {
    const isGood = ([change]) => !/[gbw]-/.test(change) && !/m-/.test(change);
    assert.ok(list.some(isGood) && !list.every(isGood), `${side} has good and bad days`);
  });
  const { story, live } = openStory(13);
  const told = [];
  const { expect } = story;
  story.expect = (change, news, days) => { told.push(news); expect.call(story, change, news, days); };
  live(WAYS.captain);
  assert.ok(told.length >= 4, `${told.length} times`);
  assert.equal(new Set(told).size, told.length);
});
