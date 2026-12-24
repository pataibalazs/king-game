// The short sound of a visitor before the first word: a name without a file would only be silence, and nobody would notice.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const ROOT = new URL('../', import.meta.url);

test('every sound that somebody brings along is there', () => {
  const files = readdirSync(new URL('src/', ROOT), { recursive: true }).filter((name) => name.endsWith('.js'));
  const wanted = files.flatMap((name) => {
    const text = readFileSync(new URL(`src/${name}`, ROOT), 'utf8');
    return [...text.matchAll(/\bmark: '([\w-]+)'/g)].map(([, mark]) => ({ name, mark }));
  });
  assert.ok(wanted.length > 50, `only ${wanted.length} found`);
  const silent = wanted.filter(({ mark }) => !existsSync(new URL(`sound/${mark}.mp3`, ROOT)));
  assert.deepEqual(silent, []);
});
