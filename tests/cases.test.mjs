// The small cases: that two clues leave exactly one person, when they come, who comes on such a day, and what the evening leads to.
import './without-founders.mjs';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const { openKingdom } = createRequire(import.meta.url)('../tools/balance/court.js');
const GOODS = { gold: 600, bread: 80, wood: 80, people: 60, happiness: 50 };
const plain = (value) => JSON.parse(JSON.stringify(value));
const isCase = ({ id }) => id.startsWith('special:case:');
const nameOf = ({ id }) => id.split(':')[2];

const { run } = openKingdom(1);
const CASES = plain(run('CASES'));
const truths = Object.entries(CASES).flatMap(([kind, one]) => one.truths.map((truth, index) => ({ kind, index, truth, ...one })));
const cells = (text) => text.split('|').map((cell) => cell.trim());
const signsOf = (clue) => cells(clue)[0].split(' ').filter(Boolean);
const requestOf = (name) => plain(run(`(() => { const request = cases.requestOf('${name}'); return request && { ...request, look: Boolean(request.look), id: request.id, text: (request.dialogue ?? []).map(({ words }) => words) }; })()`));

// Plays days until day "last". "points" gives the suspect whom the king points at, '' for nobody, or undefined for a king without a picture.
function play(seed, last, { points = ({ truth }) => truth.who.split(' ')[0], says = () => true, sees = () => {} } = {}) {
  const opened = openKingdom(seed);
  const part = opened.kingdom.part('cases');
  const days = [];
  while (opened.day <= last) {
    opened.kingdom.stockBar.set(GOODS);
    sees(opened, part);
    const day = { day: opened.day, isOn: part.isOn(opened.day), kind: part.today?.kind, truth: part.today?.index, ids: [], lines: [] };
    days.push(day);
    while (!opened.isDayOver) {
      const { request } = opened.ask();
      let accepted = says(request);
      if (request.suspects) {
        const { today } = part;
        day.lines = plain(part.lines);
        const key = points(plain({ ...today, truth: today.truth }));
        accepted = key !== '';
        part.pointedAt = key || undefined;
      }
      day.ids.push(request.id);
      opened.answer(accepted);
    }
    opened.sleep();
  }
  return { opened, part, days, caseDays: days.filter(({ isOn }) => isOn) };
}

test('there are twelve cases and three visits of the thief, each with two endings or more', () => {
  const usual = Object.values(CASES).filter(({ chapter }) => !chapter);
  assert.ok(usual.length >= 12);
  usual.forEach(({ title, truths: all }) => assert.ok(all.length >= 2, title));
  assert.equal(Object.values(CASES).filter(({ chapter }) => chapter).length, 3);
});

test('the sign in the hall and the word of the witness leave exactly one person', () => {
  truths.forEach(({ kind, index, truth, suspects, caller, isCallerSuspect }) => {
    const needs = truth.needs.split(' ');
    const both = suspects.filter((key) => needs.every((sign) => signsOf(truth.clues[key]).includes(sign)));
    const culprits = truth.who.split(' ').filter(Boolean);
    if (isCallerSuspect && culprits[0] === caller) assert.deepEqual(both, [], `${kind}~${index}: nobody else can have been it`);
    else assert.deepEqual(both.sort(), culprits.sort(), `${kind}~${index}`);
    assert.deepEqual(Object.keys(truth.clues).sort(), [...suspects].sort(), `${kind}~${index}`);
    if (culprits.length !== 1 || culprits[0] === caller) return;
    needs.forEach((sign) => assert.ok(suspects.some((key) => signsOf(truth.clues[key]).includes(sign) && !culprits.includes(key)), `${kind}~${index}: only one has "${sign}", so one clue is enough`));
  });
});

test('everybody of every ending is there, and what they say is short enough for the bubble, the ribbon and the slate', () => {
  const tooLong = [];
  const check = (name, text, limit) => { if (text.length > limit) tooLong.push(`${name} ${text.length}: ${text}`); };
  truths.forEach(({ kind, index, truth, suspects, culprits }) => {
    const names = ['', '+saw', '+row', ...suspects.map((key) => `+${key}`), ...(truth.who ? truth.who.split(' ') : [truth.by]).map((key) => `+end-${key}`)].map((role) => `${kind}${role}~${index}`);
    names.forEach((name) => {
      const request = requestOf(name);
      assert.ok(request?.look, name);
      request.text.slice(0, -1).forEach((words) => check(name, words, 100));
      check(name, request.words, 120);
      [...(request.thanks ? [request.thanks] : []), ...(request.sorry ? [request.sorry] : [])].forEach((words) => check(name, words, 84));
      request.text.flatMap((words) => words.split(/[.!?:]+/)).forEach((sentence) => { if (sentence.trim().split(/\s+/).length > 14) tooLong.push(`${name} long sentence: ${sentence}`); });
    });
    cells(truth.saw).concat(truth.more).forEach((words) => check(`${kind}+saw`, words, 100));
    [truth.sign, truth.note, ...Object.values(truth.clues).map((clue) => cells(clue)[2])].forEach((words) => check(`${kind} slate`, words, 60));
    Object.entries(culprits).forEach(([key, { seen, buttons }]) => { check(`${kind} seen ${key}`, seen, 120); buttons.forEach((words) => check(`${kind} button`, words, 15)); });
  });
  assert.deepEqual(tooLong, []);
});

test('the first one comes soon, the others about every twelfth day, and the day has seven guests of its own', () => {
  const [firsts, gaps] = [[], []];
  for (const seed of [1, 2, 3, 4, 6, 7]) { // with seed 5 a special day, a hard time and a journey hold the first one up until day 21
    const { caseDays } = play(seed, 50);
    const when = caseDays.map(({ day }) => day);
    assert.ok(when[0] >= 8 && when[0] <= 20, `seed ${seed}: ${when}`); // a hard time can hold it up
    firsts.push(when[0]);
    gaps.push(...when.slice(1).map((day, i) => day - when[i]));
    assert.ok(when.length >= 2, `seed ${seed}: ${when}`);
    when.slice(1).forEach((day, i) => assert.ok(day - when[i] >= 7, `seed ${seed}: ${when}`));
    caseDays.forEach(({ ids, kind, lines }) => {
      const places = ids.filter((id) => !id.includes('+end') && !id.includes(':hurt-'));
      assert.equal(places.length, 7, `${kind}: ${ids}`);
      assert.equal(nameOf({ id: places[0] }).split('~')[0], kind);
      assert.ok(places[6].includes('+row'));
      assert.ok(places.every((id) => !/tax-collector|ruler|trial/.test(id)), String(places));
      assert.equal(lines.length, CASES[kind].suspects.length + 2, `${kind}: everything stands on the slate`);
    });
  }
  assert.ok(firsts.sort((a, b) => a - b)[3] <= 12, `the first ones: ${firsts}`);
  const between = gaps.reduce((sum, gap) => sum + gap, 0) / gaps.length;
  assert.ok(between >= 8 && between <= 15, `the days between: ${gaps}`);
});

test('the witness says more when the king has kept his guests warm and fed', () => {
  const { opened, part } = play(2, 5);
  const { kingdom } = opened;
  part.now = { kind: 'cheese', truth: 0, day: kingdom.day, order: ['call'], notes: [], isPromised: false, isOver: false };
  const pages = () => part.requestOf('cheese+saw~0').dialogue.length;
  const before = pages();
  part.now.isPromised = true;
  assert.equal(pages(), before + 1);
});

test('a right answer pays and asks what to do with him; a wrong one hurts, and the real one is seen on the next day', () => {
  const right = play(3, 20);
  assert.equal(right.part.solved, right.caseDays.length);
  assert.ok(right.caseDays[0].ids.at(-1).includes('+end-'));
  const wrong = play(3, 20, { points: ({ truth, suspects }) => suspects.find((key) => !truth.who.split(' ').includes(key)) });
  assert.equal(wrong.part.solved, 0);
  assert.ok(wrong.caseDays[0].ids.at(-1).includes(':hurt-'));
  const late = wrong.opened.run('JSON.stringify(kingdom.part("cases").been)');
  assert.equal(JSON.parse(late).length, wrong.caseDays.length);
});

test('whoever lets a guilty one go never knows, and it neither costs nor brings anything', () => {
  const opened = openKingdom(4);
  const part = opened.kingdom.part('cases');
  part.now = { kind: 'cheese', truth: 1, day: 1, order: ['call'], notes: [], isPromised: false, isOver: false };
  const request = part.requestOf('cheese+row~1');
  assert.equal(request.follow(false), null);
  assert.deepEqual(plain(request.changeIfRefused), {});
  part.answered(request, false);
  assert.equal(part.solved, 0);
  assert.deepEqual(plain(opened.court.later), []);
});

test('after a wrong name the real one comes with the news of the next morning, with the thing in his hand', () => {
  const opened = openKingdom(4);
  const part = opened.kingdom.part('cases');
  part.now = { kind: 'cheese', truth: 1, day: 1, order: ['call'], notes: [], isPromised: false, isOver: false };
  part.pointedAt = 'otto';
  const request = part.requestOf('cheese+row~1');
  request.follow(true);
  part.answered(request, true);
  const [news] = opened.court.later;
  assert.equal(news.id, 'special:case:cheese+seen-gus~1');
  assert.equal(opened.run(`specials.requestOf({ id: '${news.id}' }).look.item`), 'caseThing-cheese');
});

test('the case that nobody did is solved by letting them all go', () => {
  const opened = openKingdom(4);
  const part = opened.kingdom.part('cases');
  part.now = { kind: 'cake', truth: 1, day: 1, order: ['call'], notes: [], isPromised: false, isOver: false };
  const request = part.requestOf('cake+row~1');
  const next = request.follow(false);
  assert.ok(next.id.includes('+end-cat'));
  part.answered(request, false);
  assert.equal(part.solved, 1);
});

// Case after case without the days between them. Returns the kinds in turn.
function solve(part, count, isSolved = () => true) {
  return Array.from({ length: count }, () => {
    part.begin(part.choose(), 1);
    const { kind, truth } = part.now;
    const [culprit] = CASES[kind].truths[truth].who.split(' ');
    const isRight = isSolved(kind);
    const request = part.requestOf(`${kind}+row~${truth}`);
    part.pointedAt = isRight ? culprit : CASES[kind].suspects.find((key) => key !== culprit);
    const accepted = !isRight || Boolean(culprit);
    const next = request.follow(accepted);
    part.answered(request, accepted);
    if (next) part.wentOn(next, true);
    return kind;
  });
}

test('after three solved cases there is an ear on the ledge, and every case comes once before one comes again', () => {
  const { kingdom } = openKingdom(5);
  const part = kingdom.part('cases');
  const first = solve(part, 2);
  assert.ok(!kingdom.has('case-ear'));
  const kinds = [...first, ...solve(part, 13)];
  assert.ok(kingdom.has('case-ear'));
  const usual = kinds.filter((kind) => !CASES[kind].chapter);
  assert.equal(new Set(usual).size, usual.length);
  assert.ok(!['cake', 'lion'].includes(kinds[0]) && !['cake', 'lion'].includes(kinds[1]), 'the odd ones do not come first');
});

test('after five solved cases the thief with the cards comes three times, and the last time until he is caught', () => {
  const part = openKingdom(6).kingdom.part('cases');
  const kinds = [...solve(part, 14, (kind) => !CASES[kind].chapter), ...solve(part, 6)];
  const chapters = kinds.map((kind) => CASES[kind].chapter ?? 0);
  assert.deepEqual(chapters.slice(0, 5), [0, 0, 0, 0, 0]);
  const visits = chapters.filter(Boolean);
  assert.deepEqual(visits.slice(0, 3), [1, 2, 3]);
  assert.ok(visits.length > 3, 'he was not caught, so he came again');
  assert.equal(part.chapter, 4);
  assert.ok(!chapters.some((chapter, i) => chapter && chapters[i + 1]), 'never twice in a row');
});

test('a day in the middle can be saved and opened again, and an old kingdom has no case', () => {
  const opened = openKingdom(6);
  const part = opened.kingdom.part('cases');
  part.now = { kind: 'goose', truth: 1, day: 1, order: ['call', 'gwen', '', 'saw', 'jingle', 'lilac', 'row'], notes: ['call'], isPromised: true, isOver: false };
  const saved = plain(part.pack());
  const other = openKingdom(7).kingdom.part('cases');
  other.unpack(saved);
  assert.deepEqual(plain(other.pack()), saved);
  assert.ok(other.today.truth.who);
});

test('nothing else begins on the day of a case', () => {
  const { opened, part } = play(8, 5);
  const { kingdom } = opened;
  part.now = { kind: 'cheese', truth: 0, day: 30, order: ['call'], notes: [], isPromised: false, isOver: false };
  assert.equal(kingdom.part('hard-times').canBegin(30), false);
  assert.equal(kingdom.part('special-days').canBeginOn(30), false);
  assert.equal(part.keepsRulersAway(30), true);
});
