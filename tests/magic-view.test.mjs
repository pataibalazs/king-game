// The strange hall of Fungilina and Doc Tremor copies its picture in hundreds of strips. Copied from the graphics card one by one
// they made the game nearly stand still (3 pictures in a second instead of 60).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { gameScripts, loadGame } from './load-game.mjs';

const NEEDED = ['src/magic-view.js'];
const HELPERS = `
  const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
  const smooth = (value) => value;
  const wantsLessMotion = { matches: false };`;

// Canvases that remember where they keep their picture and what is copied from where.
function rememberingCanvases() {
  const copies = [];
  const newCanvas = (name) => {
    const canvas = { name, style: {}, isOnCard: null };
    const context = {
      drawImage(from) { copies.push({ from, to: canvas }); },
      getImageData: (x, y, width, height) => ({ data: new Uint8ClampedArray(width * height * 4) }),
      putImageData() {}, save() {}, restore() {}, translate() {}, rotate() {}, scale() {},
    };
    canvas.getContext = (kind, { willReadFrequently = false } = {}) => {
      canvas.isOnCard ??= !willReadFrequently; // the first one decides
      return context;
    };
    return canvas;
  };
  return { copies, newCanvas };
}

for (const effect of ['funky', 'quake']) {
  test(`${effect}: the picture leaves the graphics card at most once, not strip by strip`, () => {
    const { copies, newCanvas } = rememberingCanvases();
    const document = { createElement: () => newCanvas('own') };
    const without = gameScripts('src/magic-view.js').filter((address) => !NEEDED.includes(address));
    const run = loadGame({ last: 'src/magic-view.js', without, world: { document, shown: newCanvas('shown'), room: newCanvas('room') }, before: HELPERS });
    run('room').getContext('2d');
    run(`const view = new MagicView(shown, room); view.update(0.05, '${effect}');`);
    const fetches = copies.filter(({ from, to }) => from.isOnCard && !to.isOnCard);
    const returns = copies.filter(({ from, to }) => !from.isOnCard && to.isOnCard);
    assert.ok(copies.length > 100, 'it is drawn in strips');
    assert.ok(copies.some(({ to }) => to.name === 'shown'));
    assert.ok(fetches.length <= 1, `${fetches.length} times from the card`);
    assert.ok(returns.length <= 1, `${returns.length} times back to the card`);
    assert.ok(fetches.every(({ from }) => from.name !== 'room'), 'the big picture is made small before it is fetched');
  });
}
