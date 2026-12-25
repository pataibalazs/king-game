// The Club of No and the Society of Yes: who founds what follows from the answers of the king, the members are his own guests, and two
// answers near the end decide which of four ends it takes.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const { openKingdom } = createRequire(import.meta.url)('../tools/balance/court.js');
const plain = (value) => JSON.parse(JSON.stringify(value)); // things of the game come from another world
const GUESTS = ['ben-the-carpenter#0', 'poppy-the-baker#0', 'kit-ridgeway#0', 'marigold-brolly#0', 'humphrey-lampwick#0', 'lorenzo-longspoon#0'];

function open(seed = 1) {
  const { kingdom, game, run } = openKingdom(seed);
  const clubs = kingdom.part('clubs');
  run('longJokes').parts = [clubs]; // nobody swaps meanwhile
  const hear = (rowIds, yes) => rowIds.forEach((rowId) => clubs.answered({ id: rowId.split('#')[0], rowId }, yes));
  const fill = ({ yes = 0, no = 0 }) => {
    for (let i = 0; i < yes; i += 1) hear([GUESTS[i % 3]], true);
    for (let i = 0; i < no; i += 1) hear([GUESTS[3 + (i % 3)]], false);
  };
  const play = (says, days = 70) => {
    const seen = [];
    for (let day = game.day + 1; day <= days; day += 1) {
      game.day = day;
      const request = run('longJokes').next([], day);
      if (request) {
        const visit = request.id.split(':')[2];
        clubs.answered(run('specials').requestOf(request), says(visit));
        seen.push({ day, visit, name: request.name, partner: request.partner?.name, clubNames: plain(request.clubNames) });
      }
      clubs.evening(day);
    }
    return seen;
  };
  return { kingdom, game, run, clubs, hear, fill, play };
}

test('the side with more answers is founded first, and the other one a week later', () => {
  const strict = open(1);
  strict.fill({ no: 10, yes: 4 });
  const seen = strict.play(() => false);
  assert.equal(seen[0].visit, 'nay');
  assert.ok(seen[0].day >= 6);
  const clara = seen.find(({ visit }) => visit === 'clara');
  assert.ok(clara.day - seen[0].day >= 7);
  const kind = open(2);
  kind.fill({ yes: 12 });
  const others = kind.play(() => true);
  assert.equal(others[0].visit, 'clara');
  assert.ok(others.some(({ visit }) => visit === 'nay-alone'), 'nobody was refused, so Wendell Nay is alone');
});

test('nothing is founded before nine answers of one kind, nor in the kingdom of the day', () => {
  const { fill, play } = open(3);
  fill({ yes: 8, no: 8 });
  assert.deepEqual(play(() => true, 40), []);
});

test('it takes about a month, never two on one day, and ends in one of four ways', () => {
  const ways = { wedding: { bride: true, wall: false }, perhaps: { bride: false, wall: false }, school: { bride: true, wall: true }, march: { bride: false, wall: true } };
  Object.entries(ways).forEach(([end, said], i) => {
    const { clubs, kingdom, fill, play } = open(4 + i);
    fill({ yes: 9, no: 12 });
    const seen = play((visit) => said[visit] ?? visit.length % 2 === 0);
    assert.equal(clubs.end, end);
    assert.ok(kingdom.has(`clubs-${end}`));
    assert.equal(seen.length, 12);
    assert.equal(new Set(seen.map(({ visit }) => visit)).size, 12);
    seen.slice(1).forEach(({ day }, at) => assert.ok(day - seen[at].day >= 2, 'too soon'));
    const length = seen.at(-1).day - seen[0].day;
    assert.ok(length >= 22 && length <= 34, `${length} days`);
    if (end !== 'wedding') return;
    const [bride, wedding] = ['bride', 'end-wedding'].map((visit) => seen.find((one) => one.visit === visit));
    assert.deepEqual([wedding.name, wedding.partner], [bride.name, bride.partner]);
  });
});

test('the side that was treated worse leaves the town, and its badges with it', () => {
  const { clubs, fill, play } = open(9);
  fill({ yes: 9, no: 12 });
  play((visit) => ['holiday', 'cake', 'morning', 'horse', 'lend', 'garden', 'bridge', 'clara', 'wall'].includes(visit) || (visit !== 'bride' && !clubs.first));
  assert.equal(clubs.end, 'march');
  const [no, yes] = clubs.likes;
  assert.equal(clubs.loser, no < yes ? 'no' : 'yes');
  Object.values(clubs.people).filter(({ side }) => side === clubs.loser).forEach(({ rowId }) => assert.equal(clubs.badgeOf({ rowId }), null));
});

test('the members are guests whom this king has answered, with their own names', () => {
  const { kingdom, fill, play } = open(10);
  const nameOf = (rowId) => kingdom.part('so-far').requestOf(rowId).name;
  fill({ yes: 9, no: 12 });
  const seen = play(() => true);
  const refused = GUESTS.slice(3).map(nameOf);
  assert.ok(refused.includes(seen[0].partner), seen[0].partner);
  assert.ok(seen.every(({ clubNames }) => clubNames.member && clubNames.other && clubNames.wish && clubNames.before));
});

test('a badge shows what the king said the last time', () => {
  const { clubs, hear, fill, play } = open(11);
  fill({ yes: 9, no: 12 });
  const badge = () => clubs.badgeOf({ rowId: GUESTS[4] });
  assert.equal(badge(), null, 'there is no club yet');
  play(() => true, 24);
  assert.ok(clubs.isFounded('yes'));
  hear([GUESTS[4]], false);
  assert.equal(badge(), 'no');
  hear([GUESTS[4]], true);
  assert.equal(badge(), 'yes');
  assert.equal(clubs.badgeOf({ rowId: 'agatha-longreed#0' }), null);
});

test('it goes on after the game is opened again, at every moment', () => {
  const { clubs, fill, play, game } = open(12);
  fill({ yes: 12, no: 5 });
  for (let days = 8; days < 50; days += 7) {
    play((visit) => visit !== 'wall', days);
    const saved = plain(clubs.pack());
    const other = open(13);
    other.game.day = game.day;
    other.clubs.unpack(plain(saved));
    assert.deepEqual(plain(other.clubs.pack()), saved);
    assert.equal(other.clubs.heard.length, clubs.answers.length);
    assert.ok(other.clubs.heard.every(({ request }) => request.words && request.look && request.name));
  }
  const strange = open(14).clubs;
  strange.unpack({ ...plain(clubs.pack()), next: 'nobody', called: 'nobody', end: 'nobody', answers: [{ visit: 'nobody', yes: true, member: 'x', other: 'x#1' }] });
  assert.equal(strange.called, '');
});

test('the words fit into their places, and every name in braces is known', () => {
  const { run, clubs } = open(15);
  const { buttons, told, before, evenings, ends, wishes, hello } = plain(run('CLUBS_WORDS'));
  Object.values(buttons).flatMap(Object.values).forEach((text) => assert.ok(text.length <= 14, text));
  const filled = (line) => line.replace(/\{(member|other)\}/g, 'Humphrey Lampwick');
  Object.values(told).flatMap(Object.values).forEach((line) => assert.ok(filled(line).length <= 86, line));
  [...Object.values(before), ...Object.values(hello)].forEach((line) => assert.ok(line.length <= 100, line));
  evenings.forEach(([, line]) => assert.ok(line.length <= 86, line));
  Object.values(ends).forEach(({ news }) => assert.ok(news.length <= 110, news));
  const long = Object.values(wishes).sort((one, other) => other.length - one.length)[0];
  const rows = [...run('courtScales').rows].filter(([id]) => id.startsWith('special:clubs:'));
  assert.equal(rows.length, Object.keys(buttons).length);
  rows.forEach(([id, { words, thanks, sorry, later }]) => {
    assert.ok(filled(words).length <= 120, id);
    [thanks, sorry].forEach((line) => assert.ok(line.length <= 84, `${id}: ${line.length} ${line}`));
    [...later.yes, ...later.no].forEach(({ news }) => assert.ok(filled(news).length <= 125, `${id}: ${filled(news).length} ${news}`));
    const { clubNames } = clubs.requestOf(id.split(':')[2]);
    run('talk').rows.get(id).flat().forEach(({ words: said }) => {
      const line = clubs.named(said, { clubNames: { ...clubNames, wish: long } });
      assert.ok(!line.includes('{') && line.length <= 110, `${id}: ${line}`);
    });
  });
});
