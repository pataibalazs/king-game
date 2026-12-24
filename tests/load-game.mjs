// Runs the game's own scripts in Node, without a page: everything index.html loads up to one file.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const here = dirname(fileURLToPath(import.meta.url));
export const ROOT = join(here, '..');

export function gameScripts(last) {
  const page = readFileSync(join(ROOT, 'index.html'), 'utf8');
  const tags = [...page.matchAll(/<script src="([^"]+)"/g)];
  const all = tags.map(([, address]) => address);
  const end = all.indexOf(last) + 1;
  return all.slice(0, end);
}

// Nothing is drawn here, so a canvas only has to be there.
const matchMedia = () => ({ matches: false, addEventListener() {} });
const nothing = new Proxy(() => nothing, { get: () => nothing, set: () => true });
const document = { createElement: () => nothing, addEventListener() {} };
const EMPTY_WORLD = { console, setTimeout, clearTimeout, AbortController, window: { matchMedia }, matchMedia, document };

// Returns a function that evaluates a piece of code among the game's constants.
// "world" has the few things of a browser that a test wants to play with, "before" is code that runs first.
export function loadGame({ last = 'src/audience.js', without = [], more = [], world = {}, before = '' } = {}) {
  const context = vm.createContext({ ...EMPTY_WORLD, ...world });
  vm.runInContext(before, context);
  const wanted = gameScripts(last).filter((address) => !without.includes(address));
  [...wanted, ...more].forEach((address) => {
    const code = readFileSync(join(ROOT, address), 'utf8');
    vm.runInContext(code, context, { filename: address });
  });
  return (code) => vm.runInContext(code, context);
}
