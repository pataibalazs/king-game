// "They say that the king...": a rumour begins with a true answer, grows in four steps, brings two visitors, and dies or leaves something.
import './without-founders.mjs';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const { openKingdom, seeded } = createRequire(import.meta.url)('../tools/balance/court.js');
const plain = (value) => JSON.parse(JSON.stringify(value)); // things of the game come from another world
const GUEST = 'ben-the-carpenter'; // somebody of the town who can speak

function open(seed = 1, text) {
  const { kingdom, game, run, court, packed } = openKingdom(seed, text);
  const rumours = kingdom.part('rumours');
  if (!text) Object.assign(game, { day: 9 });
  const guest = () => run(`courtScales.weigh({ ...audience.guestBook.guests.get('${GUEST}') }, '${GUEST}#0')`.replace('audience.', 'kingdom.audience.'));
  const visit = (name) => run('specials').requestOf({ id: `special:rumour:${name}` });
  // Feasts and special days belong to others.
  const nextDay = () => { do game.day += 1; while (!rumours.isOrdinary(game.day)); };
  const begin = (rumour, name = 'Emmet Undercanvas') => {
    Object.assign(rumours, { heard: [{ rumour, name, day: game.day }], now: undefined, nextOn: 0, called: '', calledOn: 0 });
    nextDay();
    rumours.heard[0].day = game.day;
    rumours.morning(game.day);
  };
  // A guest of the town comes, and says what the town says. Returns his first bubble.
  const hear = () => {
    const request = guest();
    const line = rumours.wordsFor(request);
    rumours.answered(request, true);
    return line;
  };
  const wake = () => { nextDay(); rumours.morning(game.day); };
  return { kingdom, game, run, court, rumours, begin, hear, wake, visit, guest, packed, RUMOURS: plain(run('RUMOURS')), answer: (name, accepted) => rumours.answered(visit(name), accepted) };
}

test('there are fourteen rumours, and each has its steps, its two visitors with a face of their own, and what stays', () => {
  const { RUMOURS, visit, run } = open();
  const looks = run('RumourLooks');
  const names = new Set();
  assert.equal(Object.keys(RUMOURS).length, 14);
  Object.entries(RUMOURS).forEach(([rumour, { truth, it, steps, denied, stays }]) => {
    assert.equal(steps.length, 4, rumour);
    [...steps, denied].forEach((line) => assert.ok(line.startsWith('They say') && line.length <= 78, `${rumour}: ${line}`)); // with a long name in it
    assert.ok(truth && it && stays.length === 2 && stays[1].length <= 110, rumour);
    assert.ok(looks.leftRows[rumour], `${rumour} has nothing to leave`);
    ['one', 'two'].forEach((place) => {
      const request = visit(`${rumour}-${place}`);
      assert.ok(request.look && request.words && request.thanks && request.sorry, `${rumour}-${place}`);
      assert.ok(request.words.length <= 120 && request.thanks.length <= 84 && request.sorry.length <= 84, `${rumour}-${place}`);
      ['yes', 'no'].forEach((answer) => assert.ok(request.court.later[answer].length > 0, `nothing comes of ${answer} to ${rumour}-${place}`));
      request.court.later.yes.concat(request.court.later.no).forEach(({ news }) => assert.ok(news.length <= 110, `${news.length}: ${news}`));
      names.add(request.name);
    });
  });
  assert.equal(names.size, 28);
});

test('whatever begins a rumour is really asked in the game, and fits to what the rumour says', () => {
  const { RUMOURS, run } = open();
  const rows = run('courtScales').rows;
  const isSoup = /soup/i;
  const FITS = { // what has to be in the words or in the change of everything that begins it
    soup: ({ words, change }) => isSoup.test(words) && change.bread < 0,
    planks: ({ change }) => change.wood < 0,
    song: ({ words, change }) => /sing|note/i.test(words) && change.gold < 0,
    coin: ({ words, change }) => /coin/.test(words) && change.gold < 0,
    feast: ({ words }) => /feast|festival|party/i.test(words),
    night: ({ words, change }) => /candle|lantern|lamp|oil|string/i.test(words) && change.gold < 0,
    winter: ({ change }) => change.gold < 0,
    chair: ({ words }) => /sleep|live|stay|wait|hide|stand by|sit by/i.test(words),
    moon: (request) => Boolean(request.isLie || request.court.promise || /^(special:regular:(balm|pennyfold)|special:crook)/.test(request.rowId)),
    shoe: ({ name }) => /^(Duchess|Count|Lord|Princess|Sir|Baron)/.test(name),
    fish: ({ words }) => /pier|harbour|crane|lighthouse|ferry/i.test(words),
  };
  Object.entries(RUMOURS).forEach(([rumour, { from }]) => Object.entries(from).forEach(([answer, ids]) => ids.forEach((id) => {
    assert.ok(['yes', 'no'].includes(answer) && (rows.has(id) || id === 'tax-collector'), `${rumour}: nobody asks ${id}`);
    const request = run('((id) => id.startsWith("special:") ? specials.requestOf({ id }) : id.includes("#") ? kingdom.part("so-far").requestOf(id) : kingdom.audience.personOf(id) ?? null)')(id);
    if (!request?.words) return; // the villagers have a row, but no visit of their own
    assert.ok(FITS[rumour]?.({ rowId: id, ...request }) ?? true, `${rumour} is not true for ${id}: ${request.words}`);
  })));
});

test('it grows one step a day in the mouths of the town, and nobody says it twice on one day', () => {
  const { RUMOURS, rumours, begin, hear, wake, answer, game } = open();
  begin('soup');
  const { steps } = RUMOURS.soup;
  assert.equal(hear(), steps[0].replace('{name}', 'Emmet Undercanvas'));
  assert.equal(hear(), null);
  wake();
  assert.equal(hear(), steps[1]);
  wake();
  assert.equal(hear(), null, 'the town waits for the one who believes it');
  assert.equal(rumours.next([], game.day).name, 'Osgood Pott');
  answer('soup-one', true);
  assert.equal(hear(), steps[2]);
  wake();
  assert.equal(hear(), steps[3]);
  wake();
  assert.equal(hear(), null);
});

test('animals, liars from elsewhere and whoever has much to say himself do not say it, and nobody says it of himself', () => {
  const { rumours, begin, guest, run } = open();
  begin('soup', 'Somebody');
  assert.ok(rumours.wordsFor(guest()));
  assert.equal(rumours.wordsFor({ ...guest(), look: { animal: 'cow' } }), null);
  assert.equal(rumours.wordsFor({ ...guest(), words: 'Yip! (He needs a home.)' }), null);
  assert.equal(rumours.wordsFor({ ...guest(), name: 'Somebody' }), null);
  assert.equal(rumours.wordsFor(run('specials').requestOf({ id: 'special:regular:odo-coin-1' })), null);
});

test('whoever tells the truth hears the opposite for one more day, and then it is over', () => {
  const { RUMOURS, rumours, begin, hear, wake, answer } = open();
  begin('moon');
  hear(); wake(); hear(); wake();
  answer('moon-one', false);
  assert.equal(hear(), null);
  wake();
  assert.equal(hear(), RUMOURS.moon.denied);
  assert.equal(rumours.now, undefined);
  assert.equal(rumours.past.at(-1).end, 'denied');
  assert.equal(rumours.left.length, 0);
});

test('when the king plays along something of it stays, but never more than three things', () => {
  const { rumours, begin, hear, wake, answer, court } = open();
  ['soup', 'planks', 'hen', 'moon'].forEach((rumour) => {
    begin(rumour);
    [0, 1].forEach(() => { hear(); wake(); });
    answer(`${rumour}-one`, true);
    [0, 1].forEach(() => { hear(); wake(); });
    answer(`${rumour}-two`, true);
  });
  assert.deepEqual(plain(rumours.left), ['soup', 'planks', 'hen']);
  assert.equal(rumours.past.filter(({ end }) => end === 'true').length, 4);
  assert.equal(court.later.filter(({ news }) => /stands over your window|wears a veil/.test(news)).length, 3);
});

test('Mother Murmur says that it is nearly all when something is missing, remembers the last answer, and can end a rumour', () => {
  const { rumours, begin, hear, wake, answer, visit, run, game } = open();
  const worth = (offer) => visit(`murmur-${offer}`).words.includes('nearly all');
  assert.deepEqual(['ships', 'better', 'vane', 'quiet'].map(worth), [true, false, true, false]);
  begin('fish');
  hear(); wake(); hear(); wake();
  answer('fish-one', true);
  hear(); wake();
  assert.equal(rumours.next([], game.day).name, 'Mother Murmur');
  const bubbles = () => run('talk').turnsOf(visit('murmur-better')).map(({ words }) => run('courtScales').sized(words, visit('murmur-better')));
  answer('murmur-ships', false);
  assert.match(bubbles()[0], /You said no to me/);
  assert.match(bubbles()[1], /you and the fish/);
  answer('murmur-quiet', true);
  assert.equal(rumours.now, undefined);
  assert.equal(rumours.past.at(-1).end, 'quiet');
});

test('in played kingdoms they come from the fourth day on, one visitor a day, never on a day of its own, and are the same after a reload', { timeout: 120_000 }, () => {
  let begun = 0;
  let days = 0;
  let steps = 0;
  [1, 2, 3, 4, 5].forEach((seed) => {
    const kingdom = openKingdom(seed);
    const { run } = kingdom;
    const random = seeded(seed * 11);
    const rumours = kingdom.kingdom.part('rumours');
    while (kingdom.day <= 45) {
      let visitors = 0;
      let lines = 0;
      while (!kingdom.isDayOver) {
        const { request, canPay } = kingdom.ask();
        const isOwn = request.id.startsWith('special:rumour:');
        const said = rumours.wordsFor(request);
        if (isOwn || said) {
          assert.ok(kingdom.day >= 4, `day ${kingdom.day}`);
          assert.ok(!run('isSpecialDay')(kingdom.day) && !run("kingdom.part('seasons')").isFeastOn(kingdom.day), `day ${kingdom.day}`);
        }
        visitors += Number(isOwn);
        lines += Number(Boolean(said));
        kingdom.answer(Boolean(request.isForced || (canPay && random() < 0.6)));
      }
      assert.ok(visitors <= 1 && lines <= 1, `day ${kingdom.day}: ${visitors} visitors, ${lines} lines`);
      steps += lines;
      kingdom.sleep();
      const again = openKingdom(99, kingdom.packed()).kingdom.part('rumours');
      if (kingdom.day % 9 === 0) assert.deepEqual(plain(again.pack()), plain(rumours.pack()));
    }
    const all = [...rumours.past, ...(rumours.now ? [rumours.now] : [])];
    assert.equal(new Set(all.map(({ rumour }) => rumour)).size, all.length, 'no rumour comes twice');
    begun += all.length;
    days += 45;
    console.log(`kingdom ${seed}: ${rumours.past.map(({ rumour, step, end }) => `${rumour} ${step} ${end}`).join(', ')}, Mother Murmur ${rumours.murmurs.length}`);
  });
  // In the first eight days only the founders come, and nobody tells rumours yet.
  assert.ok(days / begun >= 6 && days / begun <= 16, `one in ${(days / begun).toFixed(1)} days`);
  assert.ok(steps / begun > 2, `${steps} lines for ${begun}`);
});
