// The first ten days, for somebody who has never played: one new thing after the other, and lines that can be understood alone.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';

const { openKingdom } = createRequire(import.meta.url)('../tools/balance/court.js');
const DAYS = 10;
const plain = (value) => JSON.parse(JSON.stringify(value ?? null));
const world = openKingdom(5);

test('a line on the ribbon says whom it is about, because the evening shows it again without the visit', () => {
  const lines = plain(world.run('[...readWeights(COURT_TEXTS)].map(([id, { atOnce }]) => [id, atOnce.no?.news])')).filter(([id, line]) => /#[01]$/.test(id) && line);
  assert.ok(lines.length > 200, `${lines.length} lines`);
  const unclear = lines.filter(([, line]) => /^(They|It|This|That|Then|So|One of them|Both)\b/.test(line));
  assert.deepEqual(unclear, []);
});

test('whoever asks for a promise again says first who he is', () => {
  const askAgain = plain(world.run("Object.entries(CHAPTERS).filter(([id, { comesBack }]) => id.startsWith('errand-') && comesBack).map(([id]) => id)"));
  assert.ok(askAgain.length > 30);
  assert.deepEqual(askAgain.filter((id) => !world.run(`talk.rows.has('${id}~no')`)), []);
});

test('the new people come one after the other', () => {
  const firsts = plain(world.run('Object.fromEntries(Object.entries(SPECIALS).map(([kind, { from = 1 }]) => [kind, from]))'));
  assert.ok(firsts.quarrel < firsts.bet && firsts.bet < firsts.scribe, JSON.stringify(firsts));
  assert.ok(world.run('SPECIAL_DAY_TIMES.first') > 7, 'the first week has the usual rules');
});

test('on the evening of day 3 the king hears how far the village is', () => {
  const opened = openKingdom(2);
  const told = [];
  while (opened.day <= DAYS) {
    const { day } = opened;
    while (!opened.isDayOver) {
      opened.ask();
      opened.answer(false);
    }
    opened.sleep({ evening: () => {
      if (plain(opened.run('kingdom.storybook.news')).some((line) => line.startsWith('Your commune is not a village yet.'))) told.push(day);
      return {};
    } });
  }
  assert.equal(told[0], 3);
});
