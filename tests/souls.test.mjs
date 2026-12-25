// Six whom one does not forget: each has a law that one can see or hear, a story that ends, and friends whose visits change.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const { openKingdom } = createRequire(import.meta.url)('../tools/balance/court.js');
const SIX = ['percival', 'hob', 'hush', 'ansgar', 'tatters', 'twins'];

function open(seed = 1) {
  const { kingdom, court, rows, run } = openKingdom(seed);
  const [regulars, souls] = ['regulars', 'souls'].map((name) => kingdom.part(name));
  const plan = run('COURT_SOULS');
  // Lets somebody come on a day and gives the answer. Returns the name of the visit.
  const visit = (who, day, answer) => {
    const request = regulars.meet(who, day);
    const name = request.id.replace(`special:regular:${who}-`, '');
    const isRightNo = plan[who]?.noHelps.includes(name);
    const accepted = typeof answer === 'boolean' ? answer : (answer === 'right') !== isRightNo;
    [regulars, souls].forEach((part) => part.answered(request, accepted));
    return name;
  };
  // The whole story with one kind of answer, or with one of its own for some visits.
  const story = (who, answer, special = {}) => {
    const names = [];
    for (let day = 10; !souls.endOf(who) && names.length < 30; day += 7) {
      const next = regulars.meet(who, day).id.replace(`special:regular:${who}-`, '');
      const accepted = special[next] ?? ((answer === 'right') !== plan[who].noHelps.includes(next));
      const request = regulars.requestOf(`${who}-${next}`);
      [regulars, souls].forEach((part) => part.answered(request, accepted));
      names.push(next);
    }
    return names;
  };
  const lookOf = (name) => regulars.requestOf(name).look.id;
  return { kingdom, court, rows, run, regulars, souls, plan, visit, story, lookOf };
}

test('nobody comes before the fourth day, they do not all begin on the same day, and each of them comes once a week', () => {
  const { regulars, visit } = open();
  const firstDays = SIX.map((who) => [4, 5, 6, 7, 8, 9].find((day) => regulars.waited(who, day) >= 1));
  assert.deepEqual([...firstDays].sort(), [4, 5, 6, 7, 8, 9]);
  SIX.forEach((who) => {
    assert.equal(regulars.waited(who, 3), 0, who);
    visit(who, 10, 'right');
    assert.ok(regulars.waited(who, 15) < 1 && regulars.waited(who, 17) >= 1, who);
  });
});

test('who is understood finds the good end after six to nine visits, and leaves his place to others', () => {
  const ENDS = { percival: 'the new post', hob: 'the gardener', hush: 'one word a day', ansgar: 'the ferry', tatters: 'back in the field', twins: 'two beds in the castle' };
  SIX.forEach((who) => {
    const { souls, regulars, story, plan } = open();
    const names = story(who, 'right');
    assert.equal(souls.endOf(who), ENDS[who]);
    assert.ok(names.length >= 6 && names.length <= 9, `${who}: ${names}`);
    assert.ok(!names.some((name) => plan[who].ever.includes(name)), `${who}: ${names}`);
    assert.equal(regulars.waited(who, 900), 0, `${who} does not come again`);
  });
});

test('who is never understood finds another end', () => {
  const ENDS = { percival: 'the closed letter', hush: 'the empty bowl', ansgar: 'tickets by the road', tatters: 'only a hat', twins: 'the lady with the gloves', hob: 'the king in the south' };
  SIX.forEach((who) => {
    const { souls, story, plan } = open();
    const names = story(who, 'wrong');
    assert.equal(souls.endOf(who), ENDS[who]);
    assert.ok(names.some((name) => plan[who].ever.includes(name)), `${who} asks for something small in between: ${names}`);
  });
});

test('the law can be seen or heard', () => {
  const { regulars, plan, lookOf, run } = open();
  const visitsOf = (who) => regulars.names.filter((name) => name.startsWith(`${who}-`)).map((name) => name.slice(who.length + 1));
  const wantsNo = (who, visit) => plan[who].noHelps.includes(visit);
  visitsOf('percival').filter((visit) => visit !== 'soles').forEach((visit) => assert.equal(/cold|parcel/.test(lookOf(`percival-${visit}`)), wantsNo('percival', visit), visit));
  visitsOf('hob').forEach((visit) => assert.equal(lookOf(`hob-${visit}`).endsWith('hang'), wantsNo('hob', visit), visit));
  visitsOf('hush').filter((visit) => visit !== 'word').forEach((visit) => assert.equal(/again|twice/.test(regulars.requestOf(`hush-${visit}`).words), !wantsNo('hush', visit), visit));
  visitsOf('twins').forEach((visit) => {
    const { look, partner } = regulars.requestOf(`twins-${visit}`);
    const isFull = look.id.endsWith('comb') || !/flat|sewn|hat/.test(partner.look.id);
    assert.equal(isFull, wantsNo('twins', visit), visit);
  });
  const smells = JSON.parse(run(`JSON.stringify([...talk.rows].filter(([id]) => id.startsWith('special:regular:percival-')).map(([id, [pages]]) => [id.slice(25).replace(/\\^.*/, ''), pages.map(({ words }) => words).join(' ')]))`));
  smells.filter(([, words]) => /smells of/.test(words)).forEach(([visit, words]) => assert.equal(/It smells of cold smoke|and it smells of cold smoke/.test(words), wantsNo('percival', visit), visit));
});

test('one can count the crows, and they decide', () => {
  const { visit, lookOf } = open();
  const crows = (name) => Number(lookOf(`tatters-${name}`).at(-1));
  assert.equal(crows('barn'), 1);
  visit('tatters', 10, true);
  assert.equal(crows('nest'), 2);
  visit('tatters', 17, true);
  visit('tatters', 24, true); // he chases them away
  assert.equal(crows('straw'), 0);
  assert.equal(crows('snow'), 3);
  assert.equal(open().story('tatters', 'right', { nest: false, snow: false }).at(-1), 'last');
  assert.equal(open().story('tatters', 'right', { nest: false }).at(-1), 'spring');
});

test('Hob asks again whether he may stay, and the twins may come home from the lady', () => {
  assert.deepEqual([...open().story('hob', 'right', { garden: false })].slice(6, 9).map((name) => (/cake|hen/.test(name) ? 'small' : name)), ['garden', 'small', 'garden']);
  const { souls, story } = open();
  assert.deepEqual([...story('twins', 'right', { lady: true })].slice(-4), ['lady', 'gloves', 'sorry', 'work']);
  assert.equal(souls.endOf('twins'), 'two beds in the castle');
});

test('a yes to one of them changes what another one says, asks or pays', () => {
  const { souls, rows, story, visit } = open();
  const costs = (name) => Object.fromEntries(Object.entries(rows.get(`special:regular:${name}`).yes));
  assert.deepEqual([...story('ansgar', 'right')].slice(0, 1), ['pond']);
  assert.equal(visit('nella', 10, true), 'oil');
  assert.equal(visit('nella', 20, true), 'ferry', 'Ansgar waits under her window');
  assert.equal(visit('nella', 30, true), 'wick', 'and then her own story goes on');
  visit('hob', 10, true);
  const letters = [...story('percival', 'right')];
  assert.ok(letters.includes('row') && !letters.includes('island'), 'Ansgar rows the postman');
  assert.ok(letters.includes('hood'), 'there is a letter for Hob');
  assert.deepEqual([costs('percival-island'), costs('percival-row')], [{ gold: -40 }, { bread: -3 }]);
  assert.equal(visit('wenna', 10, true), 'friday');
  assert.equal(visit('wenna', 20, true), 'dance');
  const work = [...story('hob', 'right')];
  assert.ok(work.includes('thanks') && !work.includes('truth'), 'the man from the letter pays for the others');
  assert.ok([...story('twins', 'right', { bread: true })].includes('hands'), 'Hob needs four small hands');
  const field = [...story('tatters', 'right')];
  assert.ok(field.includes('grass') && field.includes('spoon'), 'Hob cuts the grass, and a crow has the spoon of Thorn');
  assert.equal(souls.endOf('tatters'), 'back in the field');
});

test('five of the good ends stay in the castle and bring something', () => {
  const { run, regulars } = open();
  const facts = new Set(regulars.names.map((name) => regulars.requestOf(name)).filter(({ look, fact }) => fact && String(look.id).match(/percival|hob|hush|ansgar|tatters|twins/)).map(({ fact }) => fact.yes));
  assert.deepEqual([...facts].sort(), ['soul-crow', 'soul-ferry', 'soul-letterbox', 'soul-tub', 'soul-twins']);
  facts.forEach((fact) => assert.ok(run(`Boolean(KEEPSAKE_GIFTS['${fact}'] && KEEPSAKE_SPOTS['${fact}'] && Keepsakes.cards['${fact}'])`), fact));
});

test('what the king has said is saved, and names from nowhere are left out', () => {
  const { souls, story } = open();
  story('hush', 'right');
  const saved = JSON.parse(JSON.stringify(souls.pack()));
  const other = open().souls;
  other.unpack({ said: { ...saved.said, 'hush-song': true, 'moth-bread': true } });
  assert.deepEqual(JSON.parse(JSON.stringify(other.pack())), saved);
  assert.equal(other.endOf('hush'), 'one word a day');
});
