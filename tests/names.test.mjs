// All scripts of the game share their names, so a name that two files declare stops the second file.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { gameFile, gameScripts } from './load-game.mjs';

const DECLARATION = /^(?:const|let|class|function|async function) (\w+)/gm;
const PANEL = ['things', 'kingdom', 'parts', 'guests', 'window'].map((name) => `src/panel/${name}.js`); // see account.js
const STARTED_LATER = ['src/main.js', 'src/account.js', ...PANEL]; // see start.js

test('no name is declared in two scripts', () => {
  const addresses = new Set([...gameScripts('src/start.js'), ...STARTED_LATER]);
  const owners = new Map();
  const problems = [];
  addresses.forEach((address) => {
    const code = readFileSync(gameFile(address), 'utf8');
    [...code.matchAll(DECLARATION)].forEach(([, name]) => {
      if (owners.has(name)) problems.push(`${name}: ${owners.get(name)} and ${address}`);
      owners.set(name, address);
    });
  });
  assert.ok(owners.size > 100);
  assert.deepEqual(problems, []);
});
