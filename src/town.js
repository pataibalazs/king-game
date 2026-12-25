// The view outside: sky, slow clouds, layered hills, seasonal trees and the town. The town grows with the number of
// people, one house after the other; when a level is reached it looks exactly as TOWN_LEVELS says. New houses only rise
// in the morning. Other things that can be seen outside, like a balloon, come from keepsakes.js.
// Each season has its own cached sky, hills, trees and weather. When Little Winter stays (snow-outside), a snowy patch
// remains on the far-right hill all year while winter covers every hill and roof in snow.
const VIEW_ROWS = { first: 11, count: 61 }; // the part that can be seen through the windows
const CLOUD_SPEED = 0.55; // squares per second
const CLOUD_ROAD = { from: -44, length: 252 };
const RISE_SECONDS = 0.6;
const RISE_GAP = 0.34; // between two houses
const LONGEST_BUILDING = 2.4; // seconds for all the houses together, before the last one rises
const RISE_DEPTH = 14; // squares under the ground where a building starts
const DUST_SECONDS = 0.7;
const SNOW = ['#7f98d0', '#9dbcf0', '#b9d5fa', '#d8e9fd', '#ffffff']; // white with the blue of the sky in its shade
const LAMP = { color: '#ffd873', glow: 'rgba(255, 200, 96, 0.28)' };
const SNOW_PATCH_X = 160; // Little Winter's hill on the far right, in non-winter seasons

const SEASON_SKIES = {
  spring: [PALETTE.blue[3], PALETTE.blue[4], '#d5f2f4', '#fcebd6'],
  summer: [PALETTE.blue[3], PALETTE.blue[4], '#c9eef8', '#f4f6d8'],
  autumn: ['#4880c4', '#7eb0d4', '#e8d4ad', '#f4c67a'],
  winter: ['#6884b6', '#9cb6dc', '#d2e2f6', '#eef3fa'],
};
const CLOUD_TONES = {
  spring: ['#ffffff', '#e2eef8'],
  summer: ['#ffffff', '#dbeaf7'],
  autumn: ['#fff4e0', '#e6d0bc'],
  winter: ['#f4f7fc', '#c4d5ec'],
};
const SEASON_DUSK = {
  spring: '104, 52, 102',
  summer: null,
  autumn: '146, 66, 42',
  winter: '22, 34, 78',
};

// Hill curves: farTop and nearTop stay identical to room.js / prosperity.js so houses and keepsakes never shift.
const ridgeTop = (x) => Math.round(44 - 3.5 * Math.sin(x / 34 + 2.5) - 1.5 * Math.sin(x / 15));
const nearHillTop = (x) => Math.round(60 - 3 * Math.sin(x / 42 + 4));

// Trees placed inside the five windows, clear of every house, the statue (117), circus (150.5) and snowman (176.5).
// [x, variant, isFir]
const FAR_TREES = [
  [4, 0, true], [91, 1, false], [113, 0, true], [146, 1, false], [190, 0, true],
];
const NEAR_TREES = [
  [15, 0, false], [74, 1, false], [89, 0, true], [107, 0, false], [123, 1, false],
  [140, 1, false], [156, 0, true], [172, 0, false], [187, 1, false],
];

// Drifting seasonal particles across the five windows: deterministic, sparse and smooth.
const DRIFT_BITS = WINDOWS.flatMap(({ x, width, top, base }, win) => [0, 1, 2].map((i) => ({
  x: x - width / 2 + 2 + noiseAt(win, i, 11) * (width - 4),
  top: top + 1,
  height: base - top - 1,
  pace: 2.3 + noiseAt(i, win, 13) * 2.1,
  wind: 1.4 + noiseAt(win, i, 17) * 1.6,
  sway: 1.1 + noiseAt(i, win, 19) * 1.5,
  phase: noiseAt(win, i, 23) * 40,
  kind: (win + i) % 3,
})));

// Every building: kind, x, roof colour and lift (how much higher up the hill) as in TOWN_LEVELS.
function plannedTown(level) {
  const { houses, churchX, castleX } = TOWN_LEVELS[level];
  const buildings = houses.map(([x, roof, lift]) => ({ id: `house${x}/${lift}`, kind: 'house', x, roof, lift }));
  if (churchX) buildings.push({ id: 'church', kind: 'church', x: churchX, lift: 0 });
  if (castleX) buildings.push({ id: 'castle', kind: 'castle', x: castleX, lift: 0 });
  return buildings;
}

// The houses of the next level arrive one by one on the way there. Houses in front come first.
function townFor(people) {
  const level = levelOf('people', people);
  const town = plannedTown(level);
  const isLastLevel = level === TOWN_LEVELS.length - 1;
  if (isLastLevel) return town;
  const nextTown = plannedTown(level + 1);
  const isIn = (list, building) => list.some(({ id }) => id === building.id);
  const goingAway = town.filter((building) => !isIn(nextTown, building));
  const hasRoom = ({ x }) => !goingAway.some((other) => Math.abs(other.x - x) < 7);
  const arriving = nextTown.filter((building) => building.kind === 'house' && !isIn(town, building) && hasRoom(building));
  const [start, end] = [LEVEL_STARTS.people[level], LEVEL_STARTS.people[level + 1]];
  const arrivedCount = Math.floor(((people - start) / (end - start)) * arriving.length);
  const inFrontFirst = [...arriving].sort((a, b) => a.lift - b.lift);
  return [...town, ...inFrontFirst.slice(0, arrivedCount)];
}

// Before people arrived every morning the town was complete with 200 of them. The number that shows the same town today, so
// an older kingdom loses no house. It is rounded up, because a house that was almost there may stand.
const OLD_TOWN_STARTS = [0, 20, 50, 100, 200];

function townPeopleFromOldScale(people) {
  const level = OLD_TOWN_STARTS.findLastIndex((start) => people >= start);
  const newStarts = LEVEL_STARTS.people;
  const isComplete = level === OLD_TOWN_STARTS.length - 1;
  if (isComplete) return newStarts[level];
  const oldLength = OLD_TOWN_STARTS[level + 1] - OLD_TOWN_STARTS[level];
  const newLength = newStarts[level + 1] - newStarts[level];
  const share = (people - OLD_TOWN_STARTS[level]) / oldLength;
  return newStarts[level] + Math.ceil(share * newLength);
}

const fromBackHouses = (buildings) => [...buildings].sort((a, b) => b.lift - a.lift);
const groundOf = ({ x, lift }) => farHillTop(x) + 2 - lift;

// snowMode: 'none' | 'patch' (Little Winter's right hill only) | 'full' (winter everywhere)
function drawBuilding(layer, building, snowMode) {
  const { kind, x, roof, lift } = building;
  if (kind === 'house') drawFarHouse(layer, x, FAR[roof], lift);
  if (kind === 'church') drawFarTower(layer, x, groundOf(building), 9, FAR.blue);
  if (kind === 'castle') drawFarCastle(layer, x);
  const snowy = snowMode === true || snowMode === 'full' || (snowMode === 'patch' && x >= SNOW_PATCH_X + 2);
  if (snowy) snowOnRoofs(layer, building);
}

// The upper part of every roof is white, the lower edge keeps its colour, so one still knows the houses.
function snowOnRoofs(layer, building) {
  const { kind, x } = building;
  const ground = groundOf(building);
  const onTower = (middle, height) => {
    layer.rect(middle - 1, ground - height - 3, 2, 1, SNOW[4]);
    layer.rect(middle - 2, ground - height - 2, 2, 1, SNOW[4]);
  };
  if (kind === 'house') {
    layer.rect(x - 1, ground - 7, 3, 1, SNOW[4]);
    layer.rect(x - 2, ground - 6, 2 + (x % 2), 1, SNOW[4]);
    layer.rect(x - 3, ground - 5, 1, 1, SNOW[3]);
  }
  if (kind === 'church') onTower(x, 9);
  if (kind !== 'castle') return;
  [[x - 6, 9], [x + 7, 9], [x, 13]].forEach(([middle, height]) => onTower(middle, height));
  [-4, 3].forEach((left) => layer.rect(x + left, ground - 7, 2, 1, SNOW[4]));
}

function drawSeasonSky(layer, season) {
  const stops = SEASON_SKIES[season] ?? SEASON_SKIES.summer;
  for (let y = 0; y < FLOOR_Y; y += 1) {
    for (let x = 0; x < VIEW.width; x += 1) {
      layer.dot(x, y, toneAt(stops, y / 70, x, y, 1));
    }
  }
}

function drawSeasonCloud(season) {
  const [light, shade] = CLOUD_TONES[season] ?? CLOUD_TONES.summer;
  const cloud = new PixelLayer(44, 20);
  const puffs = [[8, 12, 7, 4], [16, 9, 8, 7], [26, 11, 8, 5], [33, 13, 6, 3]];
  for (const [centerX, centerY, radiusX, radiusY] of puffs) {
    for (let y = -radiusY; y < radiusY; y += 1) {
      for (let x = -radiusX; x < radiusX; x += 1) {
        if ((x / radiusX) ** 2 + (y / radiusY) ** 2 >= 1 || centerY + y > 15) continue;
        cloud.dot(centerX + x, centerY + y, y < 0 ? light : shade);
      }
    }
  }
  tintLayer(cloud, TINT.view);
  return cloud;
}

// One distant pixel tree in the palette of the season.
function drawSeasonTree(layer, x, base, season, variant, isFir, isSmall) {
  const { wood, brown, leaf, grass, pink, orange, gold, red, green } = PALETTE;
  const trunkH = isSmall ? 2 : 3;
  const trunkW = isSmall ? 1 : 2;
  const trunkX = isSmall ? x : x - 1;
  layer.rect(trunkX, base - trunkH, trunkW, trunkH, season === 'winter' ? brown[1] : wood[2]);
  if (!isSmall) layer.dot(trunkX, base - trunkH, wood[3]);

  if (season === 'winter') {
    if (isFir) {
      const tiers = isSmall ? [[1, -6], [3, -5], [5, -3], [5, -2]] : [[1, -9], [3, -8], [5, -6], [3, -5], [7, -4], [7, -3]];
      tiers.forEach(([w, dy], i) => {
        const left = x - Math.floor(w / 2);
        layer.rect(left, base + dy, w, 1, i % 2 === 0 ? SNOW[4] : green[1]);
        if (i % 2 === 1 && w >= 5) layer.rect(left, base + dy, 2, 1, SNOW[3]);
      });
      return;
    }
    // Bare forked branches with crisp snow perched on top.
    const top = base - trunkH;
    layer.rect(x - 1, top - 2, 1, 3, brown[1]);
    layer.rect(x + 1, top - 3, 1, 3, brown[1]);
    if (!isSmall) {
      layer.rect(x - 3, top - 4, 2, 1, brown[1]);
      layer.rect(x - 2, top - 3, 1, 2, brown[1]);
      layer.rect(x + 2, top - 5, 2, 1, brown[1]);
      layer.rect(x, top - 6, 1, 5, brown[1]);
      layer.rect(x - 1, top - 5, 1, 1, brown[1]);
      layer.rect(x - 4, top - 5, 3, 1, SNOW[4]);
      layer.rect(x - 1, top - 7, 3, 1, SNOW[4]);
      layer.rect(x + 2, top - 6, 3, 1, SNOW[3]);
    } else {
      layer.rect(x - 2, top - 3, 1, 2, brown[1]);
      layer.rect(x - 2, top - 4, 2, 1, SNOW[4]);
      layer.rect(x + 1, top - 4, 2, 1, SNOW[3]);
    }
    return;
  }

  if (isFir) {
    const ramp = season === 'autumn' ? [green[0], green[1], green[2], leaf[3]] : [green[0], green[1], green[2], grass[3]];
    const tiers = isSmall ? [[1, -6], [3, -5], [3, -4], [5, -3], [5, -2]] : [[1, -9], [3, -8], [3, -7], [5, -6], [5, -5], [7, -4], [7, -3]];
    tiers.forEach(([w, dy], i) => {
      const left = x - Math.floor(w / 2);
      layer.rect(left, base + dy, w, 1, ramp[i % 2 ? 1 : 2]);
      layer.rect(left, base + dy, Math.max(1, Math.floor(w / 3)), 1, ramp[3]);
    });
    return;
  }

  // Round crown: 3-4 flat tones lit from the top left.
  let tones;
  if (season === 'spring') {
    tones = variant === 0
      ? [leaf[2], pink[2], pink[3], pink[4], '#ffffff'] // cherry blossom
      : [leaf[2], leaf[3], '#f4f0e4', '#ffffff', pink[4]]; // white apple blossom
  } else if (season === 'autumn') {
    tones = variant === 0
      ? [orange[1], orange[2], gold[2], gold[3], gold[4]] // golden crown
      : [red[1], red[2], red[3], orange[3], gold[4]]; // warm crimson-orange crown
  } else {
    tones = variant === 0
      ? [leaf[1], leaf[2], leaf[3], grass[3], grass[4]] // lush summer crown
      : [green[1], green[2], leaf[3], grass[3], grass[4]];
  }
  const rx = isSmall ? 2.6 : 4.2;
  const ry = isSmall ? 2.4 : 3.6;
  const cy = base - trunkH - (isSmall ? 1.5 : 2.8);
  for (let dy = Math.floor(-ry); dy <= Math.ceil(ry); dy += 1) {
    for (let dx = Math.floor(-rx); dx <= Math.ceil(rx); dx += 1) {
      const nx = dx / rx;
      const ny = dy / ry;
      if (nx * nx + ny * ny > 1) continue;
      const light = 0.52 - nx * 0.32 - ny * 0.38;
      let idx = light > 0.72 ? 4 : light > 0.48 ? 3 : light > 0.25 ? 2 : 1;
      if (season === 'spring' && dy > ry * 0.45 && dx > 0) idx = 0; // touch of spring leaf below the blossoms
      layer.dot(x + dx, Math.round(cy) + dy, tones[idx]);
    }
  }
  // Tiny fallen petals or leaves at the base of the trunk.
  if (!isSmall && (season === 'spring' || season === 'autumn')) {
    const speck = season === 'spring' ? pink[4] : tones[3];
    layer.dot(x - 3, base, speck);
    layer.dot(x + 2, base, tones[2]);
  }
}

// The same two hills as drawHills(), in white. Some grass still looks out.
function drawSnowyHills(layer) {
  drawSeasonHills(layer, 'winter', false);
}

// Layered hills for each season, keeping exact farHillTop and nearHillTop curves.
function drawSeasonHills(layer, season, snowPatch) {
  const { grass, leaf, green, gold, orange, wood, pink } = PALETTE;
  const ridgeColor = {
    spring: mixColors(green[3], HAZE, 0.48),
    summer: mixColors(grass[3], HAZE, 0.55),
    autumn: mixColors(orange[2], HAZE, 0.48),
    winter: SNOW[1],
  }[season];
  const farColor = {
    spring: grass[3],
    summer: grass[3],
    autumn: mixColors(gold[2], orange[3], 0.3),
    winter: SNOW[3],
  }[season];
  const farCrest = {
    spring: grass[4],
    summer: null,
    autumn: gold[3],
    winter: SNOW[4],
  }[season];
  const nearColor = {
    spring: mixColors(grass[2], grass[3], 0.45),
    summer: grass[2],
    autumn: mixColors(wood[3], orange[2], 0.4),
    winter: SNOW[2],
  }[season];
  const nearCrest = {
    spring: grass[3],
    summer: null,
    autumn: gold[2],
    winter: SNOW[4],
  }[season];

  for (let x = 0; x < VIEW.width; x += 1) {
    const ridge = ridgeTop(x);
    const far = farHillTop(x);
    const near = nearHillTop(x);
    const inPatch = snowPatch && season !== 'winter' && x >= SNOW_PATCH_X;
    const patchBlend = inPatch ? clamp((x - SNOW_PATCH_X) / 8, 0, 1) : 0;

    if (ridge < far) {
      const col = inPatch && (patchBlend > 0.7 || ditherAt(x, ridge) + 0.5 < patchBlend) ? SNOW[1] : ridgeColor;
      layer.rect(x, ridge, 1, far - ridge, col);
      if (season === 'winter') layer.dot(x, ridge, SNOW[2]);
    }
    const useSnowFar = season === 'winter' || (inPatch && (patchBlend >= 1 || ditherAt(x, far) + 0.5 < patchBlend));
    const useSnowNear = season === 'winter' || (inPatch && (patchBlend >= 1 || ditherAt(x, near) + 0.5 < patchBlend));

    layer.rect(x, far, 1, FLOOR_Y - far, useSnowFar ? SNOW[3] : farColor);
    if (useSnowFar) layer.rect(x, far, 1, 2, SNOW[4]);
    else if (farCrest) layer.rect(x, far, 1, 2, farCrest);

    layer.rect(x, near, 1, FLOOR_Y - near, useSnowNear ? SNOW[2] : nearColor);
    if (useSnowNear) layer.rect(x, near, 1, 2, SNOW[4]);
    else if (nearCrest) layer.rect(x, near, 1, 1, nearCrest);
  }

  // Soft hill texture: meadow tufts, spring blossoms, autumn stubble, or snow drifts.
  const count = season === 'summer' ? 18 : 42;
  for (let i = 0; i < count; i += 1) {
    const x = Math.floor(noiseAt(i, 3, 6) * VIEW.width);
    const isNear = i % 2 === 0;
    const far = farHillTop(x);
    const near = nearHillTop(x);
    const y = isNear ? near + 2 + Math.floor(noiseAt(i, 4, 6) * 7) : far + 2 + Math.floor(noiseAt(i, 5, 6) * 5);
    if (!isNear && y >= near - 1) continue;
    const isSnow = season === 'winter' || (snowPatch && x >= SNOW_PATCH_X + 3);
    if (isSnow) {
      layer.rect(x, y, 2 + (i % 3 === 0), 1, isNear ? SNOW[1] : SNOW[2]);
      if (i % 4 === 0) layer.rect(x + 1, y, 1, 1, grass[isNear ? 2 : 3]);
    } else if (season === 'spring') {
      if (isNear && i % 4 === 0) layer.dot(x, y, [pink[4], '#ffffff', gold[4]][(i >> 2) % 3]);
      else layer.rect(x, y, 2, 1, isNear ? grass[3] : grass[4]);
    } else if (season === 'autumn') {
      layer.rect(x, y, 2 + (i % 3 === 0), 1, isNear ? (i % 4 === 0 ? gold[3] : wood[2]) : gold[3]);
    } else if (isNear) {
      layer.rect(x, y, 2, 1, i % 4 === 0 ? leaf[3] : grass[3]);
    }
  }

  // Far-hill trees sit behind the houses.
  FAR_TREES.forEach(([x, variant, isFir]) => {
    const treeSeason = snowPatch && x >= SNOW_PATCH_X + 2 ? 'winter' : season;
    drawSeasonTree(layer, x, farHillTop(x) + 1, treeSeason, variant, isFir, true);
  });
}

function drawNearTreesLayer(season, snowPatch) {
  const layer = new PixelLayer(VIEW.width, VIEW.height);
  NEAR_TREES.forEach(([x, variant, isFir]) => {
    const treeSeason = snowPatch && x >= SNOW_PATCH_X + 2 ? 'winter' : season;
    drawSeasonTree(layer, x, nearHillTop(x) + 3, treeSeason, variant, isFir, false);
  });
  tintLayer(layer, TINT.view);
  if (season === 'winter') drawFrostOn(layer);
  return layer;
}

// Frost ferns clinging to the lower corners and edges of all five arched windows, baked into the winter layer.
function drawFrostOn(layer) {
  const ice = SNOW[3];
  const white = SNOW[4];
  WINDOWS.forEach((win, winIndex) => {
    for (let y = win.top + 4; y < win.base; y += 1) {
      const half = windowHalfWidth(win, y);
      if (half <= 2) continue;
      const fromBottom = win.base - 1 - y;
      const left = Math.ceil(win.x - half);
      const right = Math.floor(win.x + half) - 1;
      const cornerReach = fromBottom < 9 ? Math.max(0, 4 - Math.floor(fromBottom / 2.2)) : 0;
      const sideCrystal = noiseAt(y, winIndex, 31) > 0.72 ? 1 : 0;
      const reach = cornerReach + sideCrystal;
      for (let i = 0; i < reach; i += 1) {
        if (i === reach - 1 && (y + i) % 2 === 0 && cornerReach > 1) continue;
        const col = i === 0 ? white : ice;
        layer.dot(left + i, y, col);
        layer.dot(right - i, y, col);
      }
      if (fromBottom === 0) {
        for (let x = left; x <= right; x += 1) {
          if (Math.abs(x - win.x) > 3 || noiseAt(x, winIndex, 41) > 0.45) layer.dot(x, y, (x + winIndex) % 3 === 0 ? white : ice);
        }
      } else if (fromBottom === 1) {
        for (let x = left; x <= right; x += 1) {
          if (Math.abs(x - win.x) > 5 && noiseAt(x, winIndex, 43) > 0.4) layer.dot(x, y, ice);
        }
      }
    }
  });
}

// Small autumn harvest wagon (wooden cart piled with golden hay and pumpkins, pulled by a pony).
function buildHarvestWagon(turn) {
  const { wood, brown, gold, orange, leaf, black } = PALETTE;
  const layer = new PixelLayer(17, 10);
  // Hay and pumpkins in the cart.
  layer.rect(1, 2, 8, 3, gold[3]);
  layer.rect(2, 1, 6, 1, gold[4]);
  layer.dot(3, 2, orange[3]);
  layer.dot(6, 2, orange[3]);
  layer.dot(4, 1, leaf[2]);
  // Wooden cart bed.
  layer.rect(0, 4, 10, 3, wood[3]);
  layer.rect(0, 4, 10, 1, wood[4]);
  layer.rect(0, 6, 10, 1, wood[2]);
  // Shafts to the pony.
  layer.rect(10, 5, 3, 1, wood[2]);
  // Pony.
  layer.rect(11, 3, 4, 3, brown[3]);
  layer.rect(11, 3, 2, 1, brown[4]);
  layer.rect(14, 2, 2, 2, brown[3]);
  layer.dot(15, 2, brown[2]);
  layer.dot(11 + turn, 6, brown[1]);
  layer.dot(14 - turn, 6, brown[1]);
  layer.dot(11 + turn, 7, brown[1]);
  layer.dot(14 - turn, 7, brown[1]);
  // Two turning wheels.
  [2, 7].forEach((wx) => {
    layer.rect(wx - 1, 6, 3, 3, black[1]);
    layer.dot(wx, 7, turn ? gold[3] : wood[3]);
  });
  tintLayer(layer, TINT.view);
  return layer;
}

// Snow on the upper edge of a drawing that has the light of the view already, under its outline. "depthAt" says how deep
// it is in a column.
function coverWithSnow(layer, depthAt) {
  const snow = new PixelLayer(SNOW.length, 1);
  SNOW.forEach((color, i) => snow.dot(i, 0, color));
  tintLayer(snow, TINT.view);
  const tones = snow.context.getImageData(0, 0, SNOW.length, 1).data;
  const { data } = layer.context.getImageData(0, 0, layer.width, layer.height);
  const isFilled = (x, y) => y < layer.height && data[(y * layer.width + x) * 4 + 3] > 0;
  for (let x = 0; x < layer.width; x += 1) {
    let top = 0;
    while (top < layer.height && !isFilled(x, top)) top += 1;
    const depth = depthAt(x);
    for (let i = 0; i < depth; i += 1) {
      const y = top + 1 + i;
      const tone = (depth > 1 && i === depth - 1 ? 3 : 4) * 4;
      if (isFilled(x, y) && isFilled(x, y + 1)) layer.dot(x, y, `rgb(${tones[tone]}, ${tones[tone + 1]}, ${tones[tone + 2]})`);
    }
  }
}

function lampsOf(building) {
  const { kind, x } = building;
  const ground = groundOf(building);
  if (kind === 'castle') return [[x - 3, ground - 4], [x + 3, ground - 4], [x, ground - 9]];
  if (kind === 'church') return [[x - 1, ground - 6]];
  return [[x + 1, ground - 3]];
}

function buildTownLayer(buildings, snowMode) {
  const layer = new PixelLayer(VIEW.width, VIEW.height);
  fromBackHouses(buildings).forEach((building) => drawBuilding(layer, building, snowMode));
  tintLayer(layer, TINT.view);
  return layer;
}

function tinted(width, height, draw) {
  const layer = new PixelLayer(width, height);
  draw(layer);
  tintLayer(layer, TINT.view);
  return layer;
}

class Town {
  constructor(people) {
    this.season = typeof seasonOf === 'function' ? seasonOf(1) : 'summer';
    this.prevSeason = this.season;
    this.seasonBlend = 1; // 0..1: on the first day of a new season it sits near 0.5 ("half there")
    this.earlyLights = 0; // extra afternoon lamp glow in winter or on the Night of Lanterns
    this.cache = new Map();
    this.wagons = [0, 1].map(buildHarvestWagon);
    this.time = 0;
    this.snow = 0; // Little Winter's snow, from 0 to 1
    this.newSnow = null; // while Little Winter's snowfall is settling
    this.buildings = townFor(people);
    this.stand(this.buildings);
    this.rising = [];
    this.risingTime = 0;
    this.mood = 'calm'; // of the people: 'calm', 'grumbling' or 'unrest', see unrest-view.js
    this.unrest = new VillageUnrest();
    this.lasting = null; // what else stands outside, see lasting/lasting.js
    this.onRise = null; // called when a new building starts to rise, and when it stands
  }

  // Static layers for one season and snow state, built once and reused every frame.
  layersFor(season, hasSnowPatch) {
    const patch = Boolean(hasSnowPatch && season !== 'winter');
    const key = `${season}:${patch ? 1 : 0}`;
    if (!this.cache.has(key)) {
      this.cache.set(key, {
        sky: tinted(VIEW.width, VIEW.height, (layer) => drawSeasonSky(layer, season)),
        hills: tinted(VIEW.width, VIEW.height, (layer) => drawSeasonHills(layer, season, patch)),
        nearTrees: drawNearTreesLayer(season, patch),
        cloud: drawSeasonCloud(season),
      });
    }
    return this.cache.get(key);
  }

  snowModeFor(season) {
    if (season === 'winter') return 'full';
    return this.isSnowy ? 'patch' : 'none';
  }

  // Called by life/seasons.js on startup, morning, and across the first day of a new season.
  setSeason(season, blend = 1, prevSeason = season) {
    const changed = season !== this.season || prevSeason !== this.prevSeason || Math.abs(blend - this.seasonBlend) > 0.005;
    if (!changed) return;
    const roofChanged = this.snowModeFor(season) !== this.snowModeFor(this.season)
      || this.snowModeFor(prevSeason) !== this.snowModeFor(this.prevSeason)
      || (blend < 1) !== (this.seasonBlend < 1);
    this.season = season;
    this.prevSeason = prevSeason;
    this.seasonBlend = clamp(blend, 0, 1);
    if (roofChanged) this.rebuildTownLayers();
  }

  rebuildTownLayers() {
    this.standing = buildTownLayer(this.present, this.snowModeFor(this.season));
    this.prevStanding = this.seasonBlend < 1 && this.prevSeason !== this.season
      ? buildTownLayer(this.present, this.snowModeFor(this.prevSeason))
      : null;
  }

  // Prepares the town for a new number of people. Returns how many new buildings are going to rise.
  plan(people) {
    const known = new Set(this.buildings.map(({ id }) => id));
    const buildings = townFor(people);
    const newOnes = fromBackHouses(buildings.filter(({ id }) => !known.has(id))).reverse();
    this.buildings = buildings;
    if (wantsLessMotion.matches) {
      this.stand(buildings);
      return 0;
    }
    const gap = Math.min(RISE_GAP, LONGEST_BUILDING / Math.max(1, newOnes.length));
    this.stand(buildings.filter(({ id }) => known.has(id)));
    const snowMode = this.snowModeFor(this.season);
    this.rising = newOnes.map((building, i) => ({
      building, layer: buildTownLayer([building], snowMode), start: i * gap, hasStarted: false, stands: false,
    }));
    this.risingTime = -1; // waits for build()
    return newOnes.length;
  }

  stand(buildings) {
    this.present = buildings;
    this.rebuildTownLayers();
  }

  get isSnowy() {
    return this.snow === 1;
  }

  // Little Winter's snowfall: "share" is how much of the snow lies there already.
  letItSnow(share) {
    if (share === this.snow) return;
    if (this.season !== 'winter') {
      this.newSnow ??= {
        hills: tinted(VIEW.width, VIEW.height, (layer) => drawSeasonHills(layer, this.season, true)),
        nearTrees: drawNearTreesLayer(this.season, true),
        town: buildTownLayer(this.present, 'patch'),
      };
    }
    this.snow = share;
    if (!this.isSnowy) return;
    this.rebuildTownLayers();
    this.newSnow = null;
  }

  build() {
    if (this.rising.length > 0 && this.risingTime < 0) this.risingTime = 0;
  }

  get isGrowing() {
    return this.rising.some(({ stands }) => !stands);
  }

  update(delta) {
    this.time += delta;
    if (this.rising.length === 0 || this.risingTime < 0) return;
    this.risingTime += delta;
    this.rising.forEach((entry) => {
      if (!entry.hasStarted && this.risingTime >= entry.start) {
        entry.hasStarted = true;
        this.onRise?.(entry.building, false);
      }
      if (!entry.stands && this.risingTime >= entry.start + RISE_SECONDS) {
        entry.stands = true;
        this.onRise?.(entry.building, true);
      }
    });
    const lastEnd = this.rising[this.rising.length - 1].start + RISE_SECONDS + DUST_SECONDS;
    if (this.risingTime < lastEnd) return;
    this.stand(this.buildings);
    this.rising = [];
  }

  draw(painter, darkness, others) {
    const { first, count } = VIEW_ROWS;
    const isBlending = this.seasonBlend < 1 && this.prevSeason !== this.season;
    const now = this.layersFor(this.season, this.isSnowy);
    const prev = isBlending ? this.layersFor(this.prevSeason, this.isSnowy) : null;

    if (prev) {
      painter.stampRows(prev.sky, first, count);
      painter.faded(this.seasonBlend, () => painter.stampRows(now.sky, first, count));
    } else {
      painter.stampRows(now.sky, first, count);
    }

    CLOUDS.forEach(({ x, y }) => {
      const drift = wantsLessMotion.matches ? 0 : this.time * CLOUD_SPEED;
      const place = (x + drift - CLOUD_ROAD.from) % CLOUD_ROAD.length;
      painter.stamp(now.cloud, place + CLOUD_ROAD.from, y);
    });

    others?.drawBehindHills(painter);

    if (prev) {
      painter.stampRows(prev.hills, first, count);
      painter.faded(this.seasonBlend, () => painter.stampRows(now.hills, first, count));
    } else {
      painter.stampRows(now.hills, first, count);
    }
    if (this.newSnow) painter.faded(this.snow, () => painter.stampRows(this.newSnow.hills, first, count));

    others?.drawBehindTown(painter);

    if (this.prevStanding && isBlending) {
      painter.stampRows(this.prevStanding, first, count);
      painter.faded(this.seasonBlend, () => painter.stampRows(this.standing, first, count));
    } else {
      painter.stampRows(this.standing, first, count);
    }
    if (this.newSnow) painter.faded(this.snow, () => painter.stampRows(this.newSnow.town, first, count));

    this.rising.forEach((entry) => this.drawRising(painter, entry));
    this.lasting?.drawView(painter);
    this.unrest.renew(this.mood, this.buildings, this.homes, this.lasting?.view);
    this.unrest.draw(painter, this.time);

    if (prev) {
      painter.stampRows(prev.nearTrees, first, count);
      painter.faded(this.seasonBlend, () => painter.stampRows(now.nearTrees, first, count));
    } else {
      painter.stampRows(now.nearTrees, first, count);
    }
    if (this.newSnow) painter.faded(this.snow, () => painter.stampRows(this.newSnow.nearTrees, first, count));

    if (this.season === 'autumn') this.drawHarvestWagon(painter, isBlending ? this.seasonBlend : 1);

    others?.drawOverTown(painter);

    this.drawWeather(painter, isBlending ? this.seasonBlend : 1);

    if (darkness > 0 || this.earlyLights > 0) {
      this.drawNight(painter, darkness);
      if (darkness > 0) others?.drawInNightSky(painter, darkness);
    }
  }

  // Harvest wagon rolling smoothly along the near meadow in autumn.
  drawHarvestWagon(painter, opacity) {
    const cycle = 28;
    const x = wantsLessMotion.matches ? 114 : -18 + ((this.time * 7.6) % (cycle * 7.6));
    if (x < -18 || x > VIEW.width + 2) return;
    const bump = wantsLessMotion.matches ? 0 : 0.3 * Math.abs(Math.sin(x * 0.6));
    const y = nearHillTop(Math.round(clamp(x + 8, 0, VIEW.width - 1))) - 6 - bump;
    const frame = wantsLessMotion.matches ? 0 : Math.floor(Math.abs(x) / 1.8) % 2;
    if (opacity < 1) painter.faded(opacity, () => painter.stamp(this.wagons[frame], x, y));
    else painter.stamp(this.wagons[frame], x, y);
  }

  // Smoothly drifting blossom petals, autumn leaves and winter flakes (sub-pixel positions, never noisy).
  drawWeather(painter, strength) {
    const { season } = this;
    if (season === 'summer') return;
    const t = wantsLessMotion.matches ? 1.5 : this.time;
    const colors = {
      spring: ['#ffffff', PALETTE.pink[4], PALETTE.pink[3]],
      autumn: [PALETTE.gold[3], PALETTE.orange[3], PALETTE.red[3]],
      winter: ['#ffffff', SNOW[4], SNOW[3]],
    }[season];
    const alpha = (season === 'winter' ? 0.85 : 0.78) * strength;
    painter.faded(alpha, () => {
      DRIFT_BITS.forEach(({ x, top, height, pace, wind, sway, phase, kind }) => {
        const speed = season === 'winter' ? pace * 0.85 : pace;
        const fallen = (phase * 3 + t * speed) % height;
        const y = top + fallen;
        const fade = Math.min(1, fallen / 4, (height - fallen) / 4);
        if (fade <= 0.05) return;
        const driftX = season === 'autumn'
          ? Math.sin(t * 1.15 + phase) * sway * 1.4 + Math.sin(t * 2.4 + phase) * 0.5
          : Math.sin(t * 0.8 + phase) * sway + ((t * wind * 0.35 + phase) % 5) - 2.5;
        const wide = season === 'autumn' && Math.sin(t * 2.2 + phase) > 0 ? 2 : 1;
        painter.rect(x + driftX, y, wide, 1, colors[kind]);
      });
    });
  }

  // A building comes up from the ground, and dust flies where it breaks through.
  drawRising(painter, { building, layer, start }) {
    const time = this.risingTime - start;
    if (time < 0) return;
    const { x } = building;
    const ground = groundOf(building);
    const reach = building.kind === 'castle' ? 13 : 6;
    const depth = (1 - slowDown(shareOf(time, 0, RISE_SECONDS))) * RISE_DEPTH;
    painter.within(x - reach, ground - 20, reach * 2 + 1, 20, () => painter.stamp(layer, 0, depth));
    this.drawDust(painter, x, ground, time, reach - 2);
  }

  drawDust(painter, x, ground, time, reach) {
    for (let i = 0; i < 10; i += 1) {
      const share = shareOf(time, 0.06 + noiseAt(i, x) * 0.35, DUST_SECONDS);
      if (share === 0 || share === 1) continue;
      const side = i % 2 ? 1 : -1;
      const far = reach * (0.4 + noiseAt(i, x, 2) * 0.6) + slowDown(share) * 4;
      const height = 1 + noiseAt(i, x, 3) * 3 * slowDown(share);
      const size = share < 0.5 ? 2 : 1;
      painter.faded(1 - share, () => painter.rect(x + side * far, ground - height - size, size, size, FAR.wall[4]));
    }
  }

  // The buildings that stand already.
  get homes() {
    if (this.rising.length === 0) return this.buildings;
    return this.buildings.filter((building) => !this.rising.some((entry) => entry.building === building));
  }

  // Drawn once for every town and every mood.
  lightLamps() {
    const { buildings, rising, mood } = this;
    const layer = new PixelLayer(VIEW.width, VIEW.height);
    this.homes.forEach((building) => {
      const isShut = hasShutters(building, mood);
      lampsOf(building).forEach(([x, y]) => {
        if (!isShut) layer.rect(x - 1, y - 1, 3, 3, LAMP.glow);
        layer.rect(x, y, 1, 1, isShut ? LAMP.glow : LAMP.color); // only a chink of light behind a shutter
      });
    });
    return { layer, buildings, rising, mood };
  }

  // The hills get dark with a subtle seasonal dusk tint, and there is a light in every home.
  drawNight(painter, darkness) {
    const { first, count } = VIEW_ROWS;
    if (darkness > 0) {
      const duskTint = SEASON_DUSK[this.season];
      if (duskTint) {
        const duskShare = arch(clamp(darkness / 0.72, 0, 1)) * 0.24;
        if (duskShare > 0.01) painter.rect(0, first, VIEW.width, count, `rgba(${duskTint}, ${duskShare})`);
      }
      painter.rect(0, first, VIEW.width, count, `rgba(${NIGHT_COLOR}, ${darkness})`);
    }
    const nightLamps = smooth(shareOf(darkness, 0.12, 0.4));
    const brightness = Math.max(nightLamps, this.earlyLights);
    if (brightness <= 0.01) return;
    if (this.lamps?.buildings !== this.buildings || this.lamps.rising !== this.rising || this.lamps.mood !== this.mood) this.lamps = this.lightLamps();
    painter.faded(brightness, () => painter.stampRows(this.lamps.layer, first, count));
    this.unrest.drawNight(painter, nightLamps, this.time);
    if (nightLamps > 0) this.lasting?.drawLights(painter, nightLamps);
  }
}
