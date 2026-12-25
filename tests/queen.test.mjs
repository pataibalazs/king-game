// The queen from the other hill: every way through the story comes to an end, she always knows what the king has done the last time,
// she and the girl of court/child.js never come on the same day, and a saved kingdom goes on where it was.
import './without-founders.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const { openKingdom } = createRequire(import.meta.url)('../tools/balance/court.js');
const LAST_DAY = 90;
const ENDS = ['thrones', 'friends', 'hat', 'wall', 'enemies'];
const NUMBER = '(?:two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|twenty|thirty|forty|fifty|hundred|\\d+)';
const AMOUNT = new RegExp(`(?<![-\\w])${NUMBER}(?: [a-z]+)? (?:gold|coins?|money|loaf|loaves|breads?|logs?|wood|planks?|people|folk)\\b`, 'i');

// Only her story, without the other guests: whoever asks is answered as the plan says, and with a yes when it says nothing.
function openStory(seed = 1) {
  const opened = openKingdom(seed);
  const { game, kingdom } = opened;
  const story = kingdom.part('queen');
  kingdom.part('child').end = 'mill'; // the girl goes first on every day of hers, and here nobody answers her
  const visits = [];
  const live = (plan, until = LAST_DAY) => {
    for (; game.day < until && !story.end; game.day += 1) {
      const request = story.next([], game.day);
      if (!request) continue;
      const id = request.id.split(':')[2];
      visits.push({ id, day: game.day, name: request.name });
      story.answered(request, plan[id] ?? true);
    }
    return visits;
  };
  return { ...opened, game, kingdom, story, visits, live };
}

const HONEST = { goat: false, harvest: false, song: false, letter: false, honey: false, day: true, suitor: false };
const DISTANT = { bridge: false, half: false, chess: false, hail: false, help: false };
const WAYS = {
  thrones: HONEST,
  friends: { ...HONEST, miss: false },
  hat: { ...HONEST, suitor: true },
  wall: { ...DISTANT, song: false, letter: false, honey: false, mend: false },
  enemies: { mend: false },
};

test('every way through the story comes to its own end, with 11 to 15 visits in 20 to 45 days', () => {
  Object.entries(WAYS).forEach(([end, plan]) => {
    [true, false].forEach((last) => {
      const { story, live } = openStory();
      const visits = live({ ...plan, ...(end !== 'thrones' && { [end]: last }) });
      assert.equal(story.end, end, `${visits.map(({ id }) => id)}: trust ${story.trust}, like ${story.like}`);
      const days = visits.at(-1).day - visits[0].day;
      assert.ok(visits[0].day >= 10, `she comes on day ${visits[0].day}`);
      assert.ok(days >= 20 && days <= 45, `${end} ends after ${days} days`);
      assert.ok(visits.length >= 11 && visits.length <= 15, `${end} has ${visits.length} visits`);
      visits.slice(1).forEach(({ day }, i) => assert.ok(day - visits[i].day >= 2, `${end}: two visits in ${day - visits[i].day} days`));
      assert.equal(story.next([], LAST_DAY + 30), null);
    });
  });
});

test('he says no to her when she asks him, and they are friends', () => {
  const { story, live } = openStory();
  assert.equal(live({ ...HONEST, thrones: false }).at(-1).id, 'thrones');
  assert.equal(story.end, 'friends');
});

// All the ways there are, only counted: { end -> its share }
function allWays(run, isVane) {
  return JSON.parse(run(`(() => {
    const story = kingdom.part('queen');
    const kept = { said: story.said, end: story.end, isVane: story.isVane };
    story.end = '';
    const ends = {};
    const go = (said, share) => {
      story.said = said;
      story.isVane = ${isVane};
      const id = story.nextVisit;
      const last = { thrones: ['thrones', 'friends'], friends: ['friends', 'friends'], hat: ['hat', 'hat'], wall: ['wall', 'wall'], enemies: ['enemies', 'enemies'] }[id];
      [true, false].forEach((answer, i) => {
        if (last) ends[last[i]] = (ends[last[i]] ?? 0) + share / 2;
        else go({ ...said, [id]: answer }, share / 2);
      });
    };
    go({}, 1);
    Object.assign(story, kept);
    return JSON.stringify(ends);
  })()`));
}

test('whoever answers without thinking finds every end now and then', () => {
  const { run } = openStory();
  [true, false].forEach((isVane) => {
    const ways = allWays(run, isVane);
    assert.deepEqual(Object.keys(ways).sort(), [...ENDS].sort());
    ENDS.forEach((end) => assert.ok(ways[end] > (end === 'thrones' ? 0.005 : 0.03) && ways[end] < 0.6, JSON.stringify(ways)));
  });
});

test('neither a yes to everything nor a no to everything makes them friends', () => {
  const [yes, no] = [{}, Object.fromEntries(openStory().story.names.map((id) => [id, false]))].map((plan) => {
    const { story, live } = openStory();
    live(plan);
    return story.end;
  });
  assert.equal(yes, 'wall'); // she was sorry, he was sorry, and still she cannot believe him
  assert.equal(no, 'wall');
});

test('the first thing that she says is what the king has done the last time', () => {
  const { run } = openStory();
  const rows = JSON.parse(run(`JSON.stringify(kingdom.part('queen').names.map((id) => [id, talk.rows.get('special:queen:' + id)[0].map(({ words }) => words).join(' ')]))`));
  const hers = rows.filter(([id]) => !['goat', 'harvest', 'half', 'honey'].includes(id)); // these come for the first time, and say who they are
  assert.deepEqual(hers.filter(([, words]) => !/\{(before|told)\}/.test(words)).map(([id]) => id), []);
  // whatever way one goes, she has words for it
  Object.values(WAYS).forEach((plan) => {
    const { story, kingdom } = openStory();
    while (story.nextVisit) {
      const id = story.nextVisit;
      const first = run(`talk.rows.get('special:queen:${id}')[0][0].words`);
      if (Object.keys(story.said).length > 0 && first.includes('{')) {
        const said = story.named(first);
        assert.ok(said.length > first.length && !said.includes('It is me again.') && !/[{}]/.test(said), `${id} after ${story.lastVisit}: ${said}`);
      }
      if (!story.said || ENDS.includes(id)) break;
      story.said[id] = plan[id] ?? true;
      if (id === 'help') story.isVane = false;
    }
    assert.ok(kingdom);
  });
});

test('no brace is left in anything that is said, on any way', () => {
  Object.entries(WAYS).forEach(([end, plan]) => {
    const { live, run } = openStory(4);
    live(plan);
    const lines = JSON.parse(run(`(() => {
      const requests = kingdom.part('queen').heard.map(({ request }) => request);
      const bubbles = requests.flatMap((request) => [...(talk.turnsOf(request) ?? []).map(({ words }) => words), request.words, request.thanks, request.sorry, ...Object.values(request.news ?? {})]);
      const later = requests.flatMap(({ court }) => Object.values(court.later).flat().map(({ news }) => news));
      return JSON.stringify([...bubbles, ...later].filter(Boolean).map((line) => courtScales.sized(line, requests[0])));
    })()`));
    assert.ok(lines.length > 80);
    assert.deepEqual(lines.filter((line) => /[{}]|undefined/.test(line)), [], end);
  });
});

test('her words are short, and nobody names an amount before the answer', () => {
  const { run } = openStory();
  const lines = JSON.parse(run(`(() => {
    const rows = [...courtScales.rows].filter(([id]) => id.startsWith('special:queen:')).map(([, row]) => row);
    return JSON.stringify({
      asked: rows.map(({ words }) => words), answers: rows.flatMap(({ thanks, sorry }) => [thanks, sorry]),
      last: [...Object.values(QUEEN_WORDS.before), ...Object.values(QUEEN_WORDS.told)], news: Object.values(QUEEN_WORDS.gossip).map(([, , news]) => news), asides: Object.values(QUEEN_WORDS.aside).flat(),
    });
  })()`));
  const tooLong = (list, most) => list.filter((line) => line.length > most);
  assert.equal(lines.asked.length, openStory().story.names.length);
  assert.deepEqual(tooLong(lines.asked, 120), []);
  assert.deepEqual(tooLong(lines.answers, 84), []);
  assert.deepEqual(tooLong(lines.last, 80), []);
  assert.deepEqual(tooLong(lines.news, 120), []);
  assert.deepEqual(tooLong(lines.asides, 14), []);
  assert.deepEqual([...lines.asked, ...lines.last].filter((line) => AMOUNT.test(line)), []);
});

test('only one long story is told on a day, in whole kingdoms', () => {
  [5, 6].forEach((seed) => {
    const kingdomOfSeed = openKingdom(seed);
    const { game, kingdom } = kingdomOfSeed;
    const story = kingdom.part('queen');
    let begun = 0;
    while (kingdomOfSeed.day <= 95) {
      const told = new Set();
      while (!kingdomOfSeed.isDayOver) {
        const { request, canPay } = kingdomOfSeed.ask();
        const id = String(request.id);
        ['child', 'rival', 'queen'].filter((name) => id.startsWith(`special:${name}:`)).forEach((name) => told.add(name));
        if (game.storybook.sagaOf.has(id)) told.add(game.storybook.sagaOf.get(id));
        if (id === 'special:queen:goat') begun = game.day;
        kingdomOfSeed.answer(canPay && !(id.startsWith('special:queen:') && HONEST[id.split(':')[2]] === false));
      }
      if (told.has('queen')) assert.deepEqual([...told], ['queen'], `day ${game.day}`);
      const { lateNews } = kingdomOfSeed.sleep();
      lateNews.forEach(({ text }) => assert.ok(!/[{}]/.test(text ?? ''), text));
    }
    assert.ok(begun >= 12 && begun <= 23, `she came on day ${begun}`);
    assert.ok(story.end, `seed ${seed} has no end on day 95: ${Object.keys(story.said)}`);
  });
});

test('her signs in the hall come one after the other, and they are gone when it has broken', () => {
  const { story, live } = openStory(3);
  assert.equal(story.signs.goat, false);
  live(HONEST);
  const { goat, board, moves, banner, cups, isDusty } = story.signs;
  assert.deepEqual({ goat, board, banner, cups, isDusty }, { goat: true, board: true, banner: true, cups: 2, isDusty: false });
  assert.ok(moves >= 7);
  const broken = openStory(3);
  broken.live(WAYS.enemies);
  assert.equal(broken.story.signs.isDusty, true);
  assert.equal(broken.story.signs.banner, false);
});

test('on her throne she says a word to some of the guests, and never more than a few letters', () => {
  const { story, live, game, kingdom, run } = openStory(8);
  const guests = [...kingdom.audience.guestBook.guests.keys()].slice(0, 90).map((id) => run('courtScales').weigh(kingdom.audience.guestBook.requestOf(id)));
  assert.ok(guests.every((request) => story.asideFor(request) === ''));
  live(HONEST);
  assert.equal(story.end, 'thrones');
  run(`kingdom.storybook.facts.add('queen-thrones')`);
  const words = guests.map((request, i) => {
    game.decisions = i;
    return story.asideFor(request);
  });
  const share = words.filter(Boolean).length / words.length;
  assert.ok(share > 0.2 && share < 0.6, `${share}`);
  assert.equal(story.asideFor({ id: 'tax-collector', isForced: true, words: '' }), '');
});

test('a saved kingdom goes on in the middle of the story', () => {
  const whole = openStory(9);
  whole.live(HONEST);
  [12, 25, 40, 50].forEach((day) => {
    const before = openStory(9);
    before.live(HONEST, day);
    const saved = JSON.parse(JSON.stringify(before.kingdom.pack()));
    const after = openStory(9);
    after.game.day = before.game.day;
    after.kingdom.unpack(saved);
    assert.deepEqual(JSON.parse(JSON.stringify(after.story.pack())), JSON.parse(JSON.stringify(before.story.pack())));
    after.live(HONEST);
    assert.deepEqual([...before.visits, ...after.visits].map(({ id }) => id), whole.visits.map(({ id }) => id));
    assert.equal(after.story.end, 'thrones');
  });
});

test('a kingdom from before the story opens, and she comes to it, too', () => {
  const { kingdom, story, game } = openStory(10);
  const saved = JSON.parse(JSON.stringify(kingdom.pack()));
  delete saved.queen;
  kingdom.unpack(saved);
  assert.deepEqual(Object.keys(story.said), []);
  game.day = 80;
  assert.equal(story.next([], 80).id, 'special:queen:goat');
  kingdom.unpack({ ...saved, queen: { said: 'nonsense' } }); // a damaged one is left alone
  assert.deepEqual(Object.keys(story.said), []);
});

test('she does not come on the day that is the same for everybody', () => {
  const { story, run, game } = openStory(11);
  game.day = 16;
  run('dailyKingdom = {}');
  assert.equal(story.next([], 16), null);
  assert.equal(story.hasDay(16), false);
  run('dailyKingdom = null');
  assert.ok(story.next([], 16));
});

test('something of her stays in the hall after every end', () => {
  const { run } = openStory();
  const { gifts, ends } = JSON.parse(run(`JSON.stringify({ gifts: Object.keys(KEEPSAKE_GIFTS).filter((fact) => fact.startsWith('queen-')), ends: Object.keys(QUEEN_WORDS.ends) })`));
  assert.deepEqual(gifts.sort(), ends.map((end) => `queen-${end}`).sort());
  assert.deepEqual(ends.sort(), [...ENDS].sort());
});
