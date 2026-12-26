// The drawings for taxes and unrest: the two groups in the hall, the village outside and the icon.
import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { CHROME, openBrowser, startServer } from './browser.mjs';

const skip = CHROME ? false : 'no Chrome here';
const LESS_MOTION = { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] };
let server;
let browser;
let tab;

// Helpers that the page needs for looking at drawings.
const PAGE_TOOLS = `
  window.pixelsOf = (layer) => layer.context.getImageData(0, 0, layer.width, layer.height).data;
  window.pictureOfLayer = (layer) => layer.canvas.toDataURL();
  window.isDrawn = (layer, x, y) => pixelsOf(layer)[(y * layer.width + x) * 4 + 3] > 0;
  window.REALM_IDS = ['tax-collector', 'angry-villagers'];
  window.painterOn = (layer) => ({
    rect: (...place) => layer.rect(...place),
    stamp: (other, x, y) => layer.stamp(other, x, y),
    stampRows: (other) => layer.stamp(other),
    faded: (opacity, paint) => paint(),
  });
`;

async function openGame({ isStill = false } = {}) {
  const page = await browser.newPage();
  if (isStill) await page.send('Emulation.setEmulatedMedia', LESS_MOTION);
  await page.goTo(`${server.address}/play`);
  await page.until('typeof saveKingdom === "function" && Boolean(game)');
  await page.run(PAGE_TOOLS);
  return page;
}

before(async () => {
  if (skip) return;
  server = await startServer();
  browser = await openBrowser();
  tab = await openGame();
});

after(async () => {
  await browser?.close();
  server?.close();
});

test('both looks have their names and are not in the plan of the guests', { skip }, async () => {
  const answer = await tab.run(`({
    ids: Object.entries(REALM_LOOKS).map(([key, { id }]) => [key, id]),
    isInCast: CAST.some(({ id }) => REALM_IDS.includes(id)),
  })`);
  assert.deepEqual(answer.ids, [['tax-collector', 'tax-collector'], ['angry-villagers', 'angry-villagers']]);
  assert.equal(answer.isInCast, false);
});

test('nobody is cut off at the edge of the drawing, in no pose', { skip }, async () => {
  const cutOff = await tab.run(`{
    const problems = [];
    const legs = ['stand', 'stride', 'push', 'pass', 'reach'];
    const faces = [{}, { eyesClosed: true }, { mouthOpen: true }, { smiling: true }, { headTurned: true }];
    REALM_IDS.forEach((id) => legs.forEach((leg) => faces.forEach((face) => [true, false].forEach((flipped) => {
      const sprite = castSprite(REALM_LOOKS[id], { ...STANDING, legs: leg, ...face }, flipped, 1);
      const { left, right, top } = boundsOf(sprite);
      // An outline may touch the edge, the drawing inside of it may not.
      const data = pixelsOf(sprite);
      const [r, g, b] = [1, 3, 5].map((start) => parseInt(OUTLINE.slice(start, start + 2), 16));
      const isOutline = (x, y) => {
        const start = (y * SPRITE.width + x) * 4;
        return data[start + 3] === 0 || (data[start] === r && data[start + 1] === g && data[start + 2] === b);
      };
      const isCut = [...Array(SPRITE.height).keys()].some((y) => !isOutline(0, y) || !isOutline(SPRITE.width - 1, y));
      if (isCut || top < 1 || right - left < (REALM_LOOKS[id].members.length > 1 ? 30 : 18)) problems.push([id, leg, JSON.stringify(face), flipped]);
    }))));
    problems;
  }`);
  assert.deepEqual(cutOff, []);
});

test('the parts that move give the whole drawing again', { skip }, async () => {
  const wrong = await tab.run(`{
    const problems = [];
    REALM_IDS.forEach((id) => ['stand', 'stride'].forEach((legs) => [true, false].forEach((flipped) => {
      const pose = { ...STANDING, legs };
      const whole = castSprite(REALM_LOOKS[id], pose, flipped, 1);
      const parts = personSprite(REALM_LOOKS[id], pose, flipped, 1);
      const together = blankSprite((layer) => [parts.legs, parts.body, parts.head].forEach((part) => layer.stamp(part)));
      if (pictureOfLayer(together) !== pictureOfLayer(whole)) problems.push([id, legs, flipped]);
    })));
    problems;
  }`);
  assert.deepEqual(wrong, []);
});

test('a head that sinks leaves no hole', { skip }, async () => {
  const holes = await tab.run(`REALM_IDS.map((id) => {
    const parts = personSprite(REALM_LOOKS[id], STANDING, true, 1);
    const sad = blankSprite((layer) => {
      layer.stamp(parts.legs);
      layer.stamp(parts.body);
      layer.stamp(parts.head, 0, 1);
    });
    let count = 0;
    for (let y = 1; y < SPRITE.height - 1; y += 1) {
      for (let x = 0; x < SPRITE.width; x += 1) {
        const isHole = !isDrawn(sad, x, y) && isDrawn(sad, x, y - 1) && isDrawn(sad, x, y + 1);
        const wasOpen = !isDrawn(castSprite(REALM_LOOKS[id], STANDING, true, 1), x, y);
        if (isHole && !wasOpen) count += 1;
      }
    }
    return count;
  })`);
  assert.deepEqual(holes, [0, 0]);
});

test('talking, blinking, joy, sorrow and hunger look different', { skip }, async () => {
  const counts = await tab.run(`REALM_IDS.map((id) => {
    const look = REALM_LOOKS[id];
    const poses = [{}, { mouthOpen: true }, { eyesClosed: true }, { smiling: true }, { legs: 'stride' }];
    const pictures = poses.map((pose) => pictureOfLayer(castSprite(look, { ...STANDING, ...pose }, true, 1)));
    const hungry = pictureOfLayer(castSprite(look, STANDING, true, 0));
    return new Set([...pictures, hungry]).size;
  })`);
  assert.deepEqual(counts, [5, 6]); // the small glasses of the tax collector hide his smile
});

test('the drawings go away with the guests', { skip }, async () => {
  const left = await tab.run(`{
    REALM_IDS.forEach((id) => personSprite(REALM_LOOKS[id], STANDING, true, 1));
    REALM_IDS.forEach((id) => forgetDrawings(REALM_LOOKS[id]));
    [...castSprites.keys()].filter((key) => REALM_IDS.some((id) => key.includes(id))).length;
  }`);
  assert.equal(left, 0);
});

test('a calm village has nothing new', { skip }, async () => {
  const answer = await tab.run(`[5, 70, 270, 600, 1200].map((people) => {
    const town = new Town(people);
    town.unrest.renew(town.mood, town.buildings, town.homes, null);
    return town.unrest.things.length === 0 && boundsOf(town.unrest.layer).right === 0;
  })`);
  assert.deepEqual(answer, [true, true, true, true, true]);
});

test('nothing stands on a roof or on a gift, however big the town is', { skip }, async () => {
  const answer = await tab.run(`{
    const nothing = { festival: 0, towers: 0, garden: 0, pumpkins: 0, statue: 0, sapling: 0, scarf: 0 };
    const everything = { festival: 3, towers: 3, garden: 3, pumpkins: 3, statue: 3, sapling: 3, scarf: 3 };
    const single = Object.keys(nothing).flatMap((name) => [1, 2].map((count) => ({ ...nothing, [name]: count })));
    const problems = [];
    const fewest = { grumbling: 99, unrest: 99 };
    [nothing, everything, ...single].forEach((things) => {
      const view = buildKeepsakeView(things);
      const gifts = pixelsOf(view);
      for (let people = 0; people <= 1000; people += 17) {
        ['grumbling', 'unrest'].forEach((mood) => {
          const unrest = new VillageUnrest();
          const buildings = townFor(people);
          unrest.renew(mood, buildings, buildings, view);
          unrest.draw(painterOn(unrest.layer), 0);
          const drawn = pixelsOf(unrest.layer);
          const isThere = (x, y) => drawn[(y * VIEW.width + x) * 4 + 3] > 0;
          fewest[mood] = Math.min(fewest[mood], unrest.things.length);
          const kinds = unrest.things.map(([kind]) => kind);
          if (mood === 'unrest' && !kinds.some((kind) => /barricade/i.test(kind))) problems.push(['no barricade', people]);
          if (mood === 'grumbling' && kinds.some((kind) => kind !== 'sign')) problems.push(['not only signs', people]);
          for (let i = 3; i < drawn.length; i += 4) if (drawn[i] > 0 && gifts[i] > 0) { problems.push(['gift', mood, people, things]); break; }
          buildings.filter(({ kind }) => kind === 'house').forEach((house) => {
            const roofTop = groundOf(house) - 7;
            for (let y = roofTop; y < roofTop + 3; y += 1) for (let x = house.x - 3; x <= house.x + 3; x += 1) if (isThere(x, y)) problems.push(['roof', mood, people, house.id]);
          });
        });
      }
    });
    ({ problems: problems.slice(0, 5), fewest });
  }`);
  assert.deepEqual(answer.problems, []);
  assert.ok(answer.fewest.grumbling >= 3, `grumbling: ${answer.fewest.grumbling}`);
  assert.ok(answer.fewest.unrest >= 6, `unrest: ${answer.fewest.unrest}`);
});

const FLAMES_NOW = `[0, 0.3, 0.6].map((time) => {
  const town = new Town(90);
  const layer = new PixelLayer(VIEW.width, VIEW.height);
  town.unrest.renew('unrest', town.buildings, town.homes, null);
  town.unrest.draw(painterOn(layer), time);
  town.unrest.drawNight(painterOn(layer), 1, time);
  return pictureOfLayer(layer);
})`;

test('the flames move, but not for somebody who wants less motion', { skip }, async () => {
  const moving = await tab.run(FLAMES_NOW);
  const stillTab = await openGame({ isStill: true });
  const still = await stillTab.run(FLAMES_NOW);
  assert.equal(new Set(moving).size, 3);
  assert.equal(new Set(still).size, 1);
});

test('a new day brings a new mood, also after the gifts have changed', { skip }, async () => {
  const answer = await tab.run(`{
    const town = new Town(90);
    town.mood = 'unrest';
    const layer = new PixelLayer(VIEW.width, VIEW.height);
    town.draw(painterOn(layer), 0.8);
    const loud = town.unrest.things.length;
    town.mood = 'grumbling';
    town.draw(painterOn(layer), 0);
    const quieter = town.unrest.things.length;
    town.mood = 'calm';
    town.draw(painterOn(layer), 0);
    ({ loud, quieter, calm: town.unrest.things.length });
  }`);
  assert.ok(answer.loud > answer.quieter && answer.quieter > 0);
  assert.equal(answer.calm, 0);
});

for (const heart of ['happiness', 'calmHeart', 'sadHeart']) test(`the icon ${heart} has the size of the others`, { skip }, async () => {
  const { width, height, address } = await tab.run(`{
    const icon = drawIcon('${heart}');
    const { right, left, top } = boundsOf(icon);
    ({ width: right - left, height: icon.height - top, address: iconPicture('${heart}') });
  }`);
  assert.ok(width >= 16 && width <= 24);
  assert.ok(height >= 14 && height <= 20);
  assert.match(address, /^<img src="data:image\/png/);
});

test('nothing went wrong on the page', { skip }, () => {
  const ownProblems = tab.problems.filter((problem) => !/404|ERR_|fonts/.test(problem));
  assert.deepEqual(ownProblems, []);
});
