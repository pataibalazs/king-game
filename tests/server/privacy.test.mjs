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
  assert.match(await readOwn('src/account.js'), /href = '\/privacy'/);
  assert.match(await readOwn('ideas.html'), /href="\/privacy"/);
});

test('the page has no script and asks nobody else for anything', async () => {
  const page = await readOwn('privacy.html');
  assert.doesNotMatch(page, /<script|<iframe|<img|\son\w+=|javascript:|https?:|\/\/\w/i);
  const styles = [...page.matchAll(/<link [^>]*href="([^"]+)"/g)].map(([, path]) => path);
  assert.deepEqual(styles, ['ideas.css']);
  assert.doesNotMatch(await readOwn('ideas.css'), /url\(|@import|https?:/);
});
