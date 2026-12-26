// The front page is at / and the game at /play. Both must have the same safety rules, and nothing may lead to nowhere.
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { test } from 'node:test';

const ROOT = new URL('../../', import.meta.url);
const OWN_ADDRESS = 'https://king-game-beta.vercel.app/';
const PAGES = ['front.html', 'index.html', 'admin.html', 'ideas.html', 'privacy.html', 'characters.html'];
const ICONS = ['icons/king-32.png', 'icons/king.svg', 'icons/king-180.png'];
const readOwn = (path) => readFile(new URL(path, ROOT), 'utf8');
const settings = JSON.parse(await readOwn('vercel.json'));
const front = await readOwn('front.html');

function valuesOf(page, pattern) {
  const found = page.matchAll(pattern);
  return [...found].map(([, value]) => value);
}

// Width and height of a WebP without losses stand in its first bytes, one less than they are.
async function sizeOf(path) {
  const bytes = await readFile(new URL(path, ROOT));
  assert.equal(bytes.toString('latin1', 12, 16), 'VP8L', path);
  const bits = bytes.readUInt32LE(21);
  const width = (bits & 0x3fff) + 1;
  const height = ((bits >> 14) & 0x3fff) + 1;
  return { width, height };
}

test('/ shows the front page and /play the game', () => {
  const [route, ...others] = settings.routes;
  assert.deepEqual(others, []);
  assert.equal(route.dest, '/front.html');
  const pattern = new RegExp(route.src);
  assert.equal(pattern.test('/'), true);
  ['/play', '/index.html', '/api/me', '/privacy'].forEach((path) => assert.equal(pattern.test(path), false, path));
  const play = settings.rewrites.find(({ source }) => source === '/play');
  assert.equal(play.destination, '/index.html');
});

test('the front page has the same safety rules as every other address', () => {
  // A route comes before the list of headers, so it has to bring them itself.
  const forEverything = settings.headers.find(({ source }) => source === '/(.*)');
  const pairs = forEverything.headers.map(({ key, value }) => [key, value]);
  const expected = Object.fromEntries(pairs);
  assert.deepEqual(settings.routes[0].headers, expected);
});

test('the page obeys these rules: nothing is written into it, and nobody else is asked', () => {
  assert.doesNotMatch(front, /<style|\sstyle=|\son\w+=|javascript:/i);
  const scripts = valuesOf(front, /<script([^>]*)>/g);
  scripts.forEach((script) => assert.match(script, / src="front\//));
  const addresses = valuesOf(front, /(https?:[^"]*)/g);
  addresses.forEach((address) => assert.equal(address.startsWith(OWN_ADDRESS), true, address));
});

test('every file and every link of the front page is there', async () => {
  const files = valuesOf(front, /(?:src|href)="(?!\/|#|https?:)([^"]+)"/g);
  const styles = await readOwn('front/front.css');
  const inStyles = valuesOf(styles, /url\('([^']+)'\)/g).map((path) => new URL(path, 'file:///front/').pathname.slice(1));
  const shared = valuesOf(front, /og:image" content="([^"]+)"/g).map((address) => address.slice(OWN_ADDRESS.length));
  assert.equal(shared.length, 1);
  [...files, ...inStyles, ...shared].forEach((path) => assert.equal(existsSync(new URL(path, ROOT)), true, path));
  const known = ['/', ...settings.rewrites.map(({ source }) => source)];
  const links = valuesOf(front, /href="(\/[^"]*)"/g);
  links.forEach((link) => assert.equal(known.includes(link), true, link));
  const jumps = valuesOf(front, /href="#([^"]+)"/g);
  jumps.forEach((id) => assert.match(front, new RegExp(`id="${id}"`)));
});

test('the pictures have the size that is written in the page, and stay light', async () => {
  const pictures = front.matchAll(/src="(front\/pictures\/[^"]+\.webp)" width="(\d+)" height="(\d+)"/g);
  for (const [, path, width, height] of pictures) {
    const size = await sizeOf(path);
    assert.deepEqual(size, { width: Number(width), height: Number(height) }, path);
  }
  const paths = new Set(valuesOf(front, /src="(front\/pictures\/[^"]+)"/g));
  let bytes = 0;
  for (const path of paths) {
    const { size } = await stat(new URL(path, ROOT));
    bytes += size;
  }
  assert.ok(bytes < 200_000, `${bytes} bytes of pictures`);
});

test('every page has the icon of the game', async () => {
  for (const name of PAGES) {
    const page = await readOwn(name);
    const icons = valuesOf(page, /<link rel="(?:icon|apple-touch-icon)" href="([^"]+)"/g);
    assert.deepEqual(icons, ICONS, name);
  }
  ICONS.forEach((path) => assert.equal(existsSync(new URL(path, ROOT)), true, path));
});

test('the other pages lead back to the game, not to the front page', async () => {
  for (const name of ['admin.html', 'ideas.html', 'privacy.html']) {
    const page = await readOwn(name);
    assert.match(page, /href="\/play"/, name);
    assert.doesNotMatch(page, /href="(\.?\/)"/, name);
  }
});

test('the front page looks for the same saved kingdom as the game', async () => {
  const save = await readOwn('src/save.js');
  const script = await readOwn('front/front.js');
  const [key] = valuesOf(save, /const SAVE_KEY = '([^']+)'/g);
  const [version] = valuesOf(save, /const SAVE_VERSION = (\d+)/g);
  assert.match(script, new RegExp(`KINGDOM_KEY = '${key}'`));
  assert.match(script, new RegExp(`KINGDOM_VERSION = ${version};`));
});

test('nothing of the front page is left out when the site is put online', async () => {
  const ignored = await readOwn('.vercelignore');
  assert.doesNotMatch(ignored, /front|icons|fonts/);
});
