// Google asks for this page, so it must be reachable, and what it says about itself must be true.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const ROOT = new URL('../../', import.meta.url);
const readOwn = (path) => readFile(new URL(path, ROOT), 'utf8');

test('the address leads to the page, and the sign-in and the ideas lead to the address', async () => {
  const { rewrites } = JSON.parse(await readOwn('vercel.json'));
  const rule = rewrites.find(({ source }) => source === '/privacy');
  assert.match(await readOwn(rule.destination.slice(1)), /<h1>Privacy<\/h1>/);
  assert.equal((await readOwn('.vercelignore')).includes('privacy'), false);
  assert.match(await readOwn('src/window-parts.js'), /href = '\/privacy'/);
  assert.match(await readOwn('ideas.html'), /href="\/privacy"/);
});

test('the page has no script and asks nobody else for anything', async () => {
  const page = await readOwn('privacy.html');
  assert.doesNotMatch(page, /<script|<iframe|<img|\son\w+=|javascript:|https?:|\/\/\w/i);
  const styles = [...page.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map(([, path]) => path);
  assert.deepEqual(styles, ['fonts/baloo2.css', 'ideas.css']);
  const others = [...page.matchAll(/<link rel="(?!stylesheet)[^"]+" href="([^"]+)"/g)].map(([, path]) => path);
  others.forEach((path) => assert.match(path, /^icons\/king/)); // only the icon of the game
  assert.doesNotMatch(page, /@|mailto/); // no address of a person
});

test('every page takes its letters from us, and the browser may not ask anybody else', async () => {
  for (const name of ['index.html', 'admin.html', 'ideas.html', 'privacy.html']) {
    const page = await readOwn(name);
    assert.match(page, /href="fonts\/baloo2\.css"/, name);
    assert.doesNotMatch(page, /https?:/, name);
  }
  const fonts = await readOwn('fonts/baloo2.css');
  const files = [...fonts.matchAll(/url\('([^']+)'\)/g)].map(([, file]) => file);
  assert.deepEqual(files, ['baloo2-latin-ext.woff2', 'baloo2-latin.woff2']);
  for (const file of files) {
    const start = (await readFile(new URL(`fonts/${file}`, ROOT))).subarray(0, 4);
    assert.equal(start.toString(), 'wOF2');
  }
  assert.match(await readOwn('fonts/OFL.txt'), /SIL OPEN FONT LICENSE Version 1\.1/);
  const { headers } = JSON.parse(await readOwn('vercel.json'));
  const policy = headers[0].headers.find(({ key }) => key === 'Content-Security-Policy').value;
  assert.doesNotMatch(policy, /https?:|\*/);
});
