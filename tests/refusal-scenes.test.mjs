import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const { openKingdom } = createRequire(import.meta.url)('../tools/balance/court.js');

test('each refusal scene belongs to an immediate ribbon and an existing show', () => {
  const { rows, run } = openKingdom(37);
  const scenes = run('REFUSAL_SCENES');
  const library = run('Happenings.library');
  const existing = run(`(key) => {
    const [id, visit] = key.split('#');
    return (CHAPTER_HAPPENINGS[id] ?? GUEST_HAPPENINGS[id]?.[visit])?.no;
  }`);
  assert.ok(Object.keys(scenes).length >= 125);
  for (const [id, scene] of Object.entries(scenes)) {
    assert.ok(rows.get(id)?.atOnce.no?.news, id);
    assert.ok(!existing(id), id);
    for (const piece of [scene].flat()) assert.equal(typeof library[piece.name], 'function', id);
  }
  const plan = run('Happenings.prototype.planFor');
  assert.equal(plan({ rowId: 'finn-highwind#0' }, false)[0].what, 'bun');
  run('dailyKingdom = {}');
  assert.equal(plan.call({ visitOf: () => 0 }, { rowId: 'finn-highwind#0' }, false).length, 0);
});
