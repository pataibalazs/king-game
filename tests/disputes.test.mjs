import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const { openKingdom } = createRequire(import.meta.url)('../tools/balance/court.js');

test('each verdict brings the right loser back and four pairs make peace', () => {
  const { run, game, kingdom } = openKingdom(17);
  const pairs = kingdom.part('quarrels');
  const specials = kingdom.part('specials');
  const cases = run('DISPUTES');
  assert.equal(cases.length, 12);
  assert.equal(cases.filter((entry) => entry.reunion).length, 4);
  const check = (request) => {
    const restored = specials.requestOf(request);
    assert.equal(restored.name, request.name);
    assert.ok(restored.court);
    for (const change of [restored.change, restored.changeIfRefused]) assert.ok(Object.values(change).some(Boolean));
    for (const text of [request.thanks, request.sorry]) assert.ok(text && text.length <= 84, text);
    for (const text of Object.values(request.news)) assert.ok(text && text.length <= 86, text);
    for (const { words } of request.dialogue ?? [request]) assert.ok(words.length <= 100, words);
  };
  for (const entry of cases) for (const accepted of [true, false]) {
    game.day = 10;
    pairs.order = [entry.id];
    pairs.verdicts = {};
    const request = pairs.next([], game.day);
    check(request);
    assert.ok(request.dialogue.length >= 4 && request.dialogue.length <= 6);
    assert.ok(request.dialogue.every((line, i) => line.act && line.side === (i % 2 ? 'right' : 'left')));
    for (const side of [request, request.partner]) assert.notEqual(side.name, 'A Villager');
    pairs.answered(request, accepted);
    pairs.unpack(pairs.pack());
    game.day = pairs.verdicts[entry.id].followUpDue;
    assert.ok(game.day >= 14 && game.day <= 19);
    assert.equal(pairs.next([], game.day - 1), null);
    const loser = pairs.next([], game.day);
    assert.equal(loser.name, (accepted ? request.partner : request).name);
    assert.equal(kingdom.part('talk').turnsOf(loser).length, 2);
    check(loser);
    pairs.answered(loser, !accepted);
    const reunion = pairs.next([], game.day + 8);
    if (entry.reunion) {
      check(reunion);
      assert.equal(reunion.partner.name, request.partner.name);
      pairs.answered(reunion, true);
    }
    assert.equal(pairs.next([], game.day + 20), null);
  }
});
