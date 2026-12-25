// The land that runs past the royal carriage. A land is a pile of long drawings that go on at their own ends, and each one moves
// with its own speed: the grass in front fast, the hills slowly, the clouds almost not at all. Everything follows one number, the
// way that the carriage has gone, so nothing can slip, and at the end of a drawing there is no seam.
const LAND_LENGTH = 416; // squares until a drawing begins again; twice the width of the picture
const LAND_ROAD = { top: 86, bottom: 107 };
const SKY_BOTTOM = 80;
const LAND_CLOUD_WAY = 0.02; // how far a cloud moves for one square of road
const LAND_CLOUDS = [{ x: 8, y: 1 }, { x: 96, y: 9 }, { x: 158, y: 0 }, { x: 236, y: 12 }, { x: 318, y: 4 }];
const SNOWFLAKES = 46;
const LOOKING_UP = { from: 16, to: 176 }; // sheep look at the carriage while they are in this part of the picture

const landWave = (x, count, phase = 0) => Math.sin((x / LAND_LENGTH) * 2 * Math.PI * count + phase); // only whole waves, so both ends fit

class LandLayer {
  // speed: squares for one square of road. draw(layer, land): paints the rows from "top" on.
  constructor({ speed, top, height, draw }, season) {
    this.speed = speed;
    this.top = top;
    this.layer = new PixelLayer(LAND_LENGTH, height);
    this.layer.context.translate(0, -top);
    draw(new LandBrush(this.layer), season);
    this.layer.context.setTransform(1, 0, 0, 1, 0, 0);
  }

  // Both pieces are placed from one number, so there is never a gap between them.
  draw(painter, way) {
    const start = (((way * this.speed) % LAND_LENGTH) + LAND_LENGTH) % LAND_LENGTH;
    const { context } = painter;
    const { canvas, height } = this.layer;
    const firstColumn = Math.floor(start);
    const left = Math.round((firstColumn - start) * ROOM_SCALE);
    const top = (this.top + CEILING_HEIGHT) * ROOM_SCALE;
    const wide = Math.min(LAND_LENGTH - firstColumn, VIEW.width + 1);
    context.drawImage(canvas, firstColumn, 0, wide, height, left, top, wide * ROOM_SCALE, height * ROOM_SCALE);
    const rest = VIEW.width + 1 - wide;
    if (rest > 0) context.drawImage(canvas, 0, 0, rest, height, left + wide * ROOM_SCALE, top, rest * ROOM_SCALE, height * ROOM_SCALE);
  }
}

// Paints on one long drawing. What sticks out at one end comes in at the other one.
class LandBrush {
  constructor(layer) {
    this.layer = layer;
  }

  // topAt(x): the crest. ramp: from the deep part to the crest. deep: over how many rows it gets darker.
  hill(topAt, ramp, { bottom = VIEW.height, deep = 26, crest = null, tint = TINT.view, dither = 0.9 } = {}) {
    const hill = new PixelLayer(LAND_LENGTH, bottom + 10);
    for (let x = 0; x < LAND_LENGTH; x += 1) {
      const top = Math.round(topAt(x));
      for (let y = top; y < bottom; y += 1) hill.dot(x, y, toneAt(ramp, 0.98 - (y - top) / deep, x, y, dither));
      if (crest) hill.rect(x, top, 1, 1, crest);
    }
    if (tint) tintLayer(hill, tint);
    this.layer.stamp(hill);
  }

  // The middle of the lower edge of the drawing stands at x, y.
  place(prop, x, y) {
    const left = Math.round(x - prop.width / 2);
    [-LAND_LENGTH, 0, LAND_LENGTH].forEach((shift) => {
      if (left + shift < LAND_LENGTH && left + shift + prop.width > 0) this.layer.stamp(prop, left + shift, Math.round(y) - prop.height);
    });
  }

  // Many of one kind at places that look like chance. count is spread over the whole length.
  scatter(props, count, seed, yAt, loose = 0.8) {
    const gap = LAND_LENGTH / count;
    for (let i = 0; i < count; i += 1) {
      const x = Math.round((i + 0.5 + (noiseAt(i, seed, 5) - 0.5) * loose) * gap);
      const y = yAt(((x % LAND_LENGTH) + LAND_LENGTH) % LAND_LENGTH, i);
      this.place(props[Math.floor(noiseAt(i, seed, 8) * props.length)], x, y);
    }
  }

  specks(count, seed, top, bottom, colors, widest = 3) {
    for (let i = 0; i < count; i += 1) {
      const x = Math.floor(noiseAt(i, seed, 2) * LAND_LENGTH);
      const y = Math.floor(top + noiseAt(i, seed, 3) * (bottom - top));
      const wide = 1 + Math.floor(noiseAt(i, seed, 4) * widest);
      const color = colors[i % colors.length];
      for (let j = 0; j < wide; j += 1) this.layer.dot((x + j) % LAND_LENGTH, y, color);
    }
  }

  // The road with its two ruts. Pebbles and grass at its edge show how fast it runs.
  road(ramp, edge) {
    const { top, bottom } = LAND_ROAD;
    const road = new PixelLayer(LAND_LENGTH, VIEW.height);
    for (let x = 0; x < LAND_LENGTH; x += 1) {
      const upper = Math.round(top + 0.8 * landWave(x, 13) + 0.7 * landWave(x, 31, 2));
      const lower = Math.round(bottom + 0.8 * landWave(x, 17, 1) + 0.6 * landWave(x, 37));
      for (let y = upper; y < lower; y += 1) {
        const inRut = Math.abs(y - 93 - 0.6 * landWave(x, 9)) < 1 || Math.abs(y - 101 - 0.6 * landWave(x, 11, 3)) < 1.2;
        road.dot(x, y, toneAt(ramp, 0.74 - (inRut ? 0.24 : 0) - (y === upper ? 0.3 : 0) + (noiseAt(x >> 1, y, 6) - 0.5) * 0.16, x, y, 0.5));
      }
      if (noiseAt(x, 1, 7) > 0.62) road.rect(x, upper - 1, 1, 2, edge[Math.floor(noiseAt(x, 2, 7) * edge.length)]);
      if (noiseAt(x, 3, 7) > 0.62) road.rect(x, lower - 2, 1, 3, edge[Math.floor(noiseAt(x, 4, 7) * edge.length)]);
    }
    tintLayer(road, 0.36);
    this.layer.stamp(road);
    this.specks(70, 11, top + 2, bottom - 1, [ramp[ramp.length - 1], ramp[1], ramp[0]], 2);
  }
}

// What the ground looks like in a season: [deep, ..., crest].
const MEADOWS = {
  spring: [PALETTE.grass[2], mixColors(PALETTE.grass[2], PALETTE.grass[3], 0.5), PALETTE.grass[3], mixColors(PALETTE.grass[3], PALETTE.grass[4], 0.5)],
  summer: [PALETTE.leaf[2], PALETTE.grass[2], mixColors(PALETTE.grass[2], PALETTE.grass[3], 0.5), PALETTE.grass[3]],
  autumn: [PALETTE.wood[3], mixColors(PALETTE.wood[3], PALETTE.gold[2], 0.5), PALETTE.gold[2], mixColors(PALETTE.gold[2], PALETTE.gold[3], 0.6)],
  winter: [SNOW[1], SNOW[2], SNOW[3], SNOW[4]],
};
const DIRT_ROAD = [PALETTE.dirt[2], PALETTE.dirt[3], PALETTE.dirt[4], mixColors(PALETTE.dirt[4], PALETTE.plaster[2], 0.5), PALETTE.plaster[2]];
const SNOW_ROAD = [SNOW[0], SNOW[1], SNOW[2], SNOW[3], SNOW[4]];
const SAND_ROAD = [PALETTE.plaster[0], PALETTE.plaster[1], PALETTE.plaster[2], PALETTE.plaster[3], PALETTE.plaster[4]];
const FLOWERS = [PALETTE.red[3], '#ffffff', PALETTE.blue[3], PALETTE.pink[3], PALETTE.gold[4]];
const hazed = (ramp, share, haze = HAZE) => mixRamp(ramp, haze, share);
const isSnowyIn = (season) => season === 'winter';

// ---- the parts of a land that several lands share
const farRidge = (draw) => ({ speed: 0.05, top: 34, height: 40, draw });
const farHills = (draw) => ({ speed: 0.16, top: 30, height: 56, draw });
const nearHills = (draw) => ({ speed: 0.42, top: 16, height: 66, draw });
const field = (draw) => ({ speed: 1, top: 14, height: VIEW.height - 14, draw });
const foreground = (draw) => ({ speed: 1.45, top: 88, height: VIEW.height - 88, draw });

const drawRoadside = (brush, season, ramp) => {
  const tufts = [0, 1, 2, 3].map((i) => flowerTuft(season, FLOWERS[i]));
  brush.scatter([...tufts, fieldStone(isSnowyIn(season))], 15, 21, (x, i) => 113 + (i % 3));
  brush.scatter([reeds(ramp, 13)], 7, 22, () => 113);
};

const sheepOnField = [{ kind: 'sheep', x: 46, y: 84 }, { kind: 'sheep', x: 68, y: 81 }, { kind: 'sheep', x: 190, y: 83 }, { kind: 'sheep', x: 296, y: 82 }, { kind: 'sheep', x: 318, y: 85 }];

// name -> { layers, watchers, skies, ownSeason, isCloudless, hasSnowfall }; only the layers are needed. More of them are in
// journey-lands.js. season: as in the kingdom, but in the mountains there is always snow. Every land is drawn when the king comes there.
const LANDS = {
  hills: {
    layers: [
      farRidge((brush, season) => brush.hill((x) => 46 - 4 * landWave(x, 3, 1) - 2 * landWave(x, 7), hazed(MEADOWS[season], 0.62), { bottom: 74, crest: null })),
      farHills((brush, season) => {
        const top = (x) => 55 - 5 * landWave(x, 2, 2) - 2.5 * landWave(x, 5);
        brush.hill(top, hazed(MEADOWS[season], 0.3), { bottom: 86, deep: 30 });
        const trees = [roundTree(season), firTree(season, 20)].map((tree) => shrunkProp(tree));
        brush.scatter(trees, 11, 31, (x) => top(x) + 3);
        [[70, PALETTE.roof], [84, PALETTE.blue], [250, PALETTE.roof]].forEach(([x, roof]) => brush.place(shrunkProp(cottage(roof, { isSnowy: isSnowyIn(season) })), x, top(x) + 5));
        brush.place(windmill(), 330, top(330) + 3);
      }),
      nearHills((brush, season) => {
        const top = (x) => 67 - 3.5 * landWave(x, 3, 4) - 1.5 * landWave(x, 8);
        brush.scatter([roundTree(season), roundTree(season, 1), firTree(season, 34), poplar(season)], 9, 41, (x) => top(x) + 5);
        brush.hill(top, hazed(MEADOWS[season], 0.08), { bottom: 82, deep: 24 });
      }),
      field((brush, season) => {
        const top = (x) => 77 - 1.2 * landWave(x, 4) - 0.6 * landWave(x, 11);
        [[128, 0], [374, 1]].forEach(([x, variant]) => brush.place(roundTree(season, variant), x, 80));
        brush.hill(top, MEADOWS[season], { deep: 40, tint: 0.3 });
        for (let x = 13; x < LAND_LENGTH; x += 26) if (x < 104 || (x > 156 && x < 338)) brush.place(fence(isSnowyIn(season)), x, 79 - Math.round(1.2 * landWave(x, 4)));
        brush.place(haystack(), 236, 86);
        brush.specks(60, 12, 80, 86, [MEADOWS[season][0], MEADOWS[season][3]]);
        brush.road(isSnowyIn(season) ? SNOW_ROAD : DIRT_ROAD, MEADOWS[season]);
        brush.scatter([bush(season), bush(season, 1), flowerTuft(season, FLOWERS[1]), flowerTuft(season, FLOWERS[0])], 10, 43, () => 87);
        brush.place(milestone(), 144, 87);
      }),
      foreground((brush, season) => drawRoadside(brush, season, MEADOWS[season])),
    ],
    watchers: sheepOnField,
  },
};

// The same drawing at half the size, for things that are far away.
function shrunkProp(prop) {
  const small = new PixelLayer(Math.ceil(prop.width / 2), Math.ceil(prop.height / 2));
  const { data } = prop.context.getImageData(0, 0, prop.width, prop.height);
  for (let y = 0; y < small.height; y += 1) {
    for (let x = 0; x < small.width; x += 1) {
      const start = (Math.min(y * 2 + 1, prop.height - 1) * prop.width + x * 2) * 4;
      if (data[start + 3] > 0) small.dot(x, y, `rgb(${data[start]}, ${data[start + 1]}, ${data[start + 2]})`);
    }
  }
  tintLayer(small, 0.3);
  return small;
}

class Land {
  constructor(id, season) {
    const { layers, watchers = [], ownSeason = season, skies = SEASON_SKIES[ownSeason], isCloudless = false, hasSnowfall = false } = typeof id === 'string' ? LANDS[id] : id;
    this.id = id;
    this.hasSnowfall = hasSnowfall;
    this.sky = this.buildSky(skies);
    this.cloud = isCloudless ? null : drawSeasonCloud(ownSeason);
    this.layers = layers.map((layer) => new LandLayer(layer, ownSeason));
    this.watchers = watchers.map((watcher) => ({ ...watcher, drawings: watcherDrawings(watcher.kind) }));
  }

  buildSky(stops) {
    const sky = new PixelLayer(VIEW.width, SKY_BOTTOM + CEILING_HEIGHT);
    for (let y = 0; y < sky.height; y += 1) for (let x = 0; x < VIEW.width; x += 1) sky.dot(x, y, toneAt(stops, (y - 6) / 66, x, y, 1));
    return sky;
  }

  // wind: seconds of this journey, so the clouds also go on while the carriage stands.
  drawSky(painter, way, wind) {
    painter.stamp(this.sky, 0, -CEILING_HEIGHT);
    if (!this.cloud) return; // nobody sees the sun either
    daylight.drawBehindHills(painter);
    const road = LAND_LENGTH;
    LAND_CLOUDS.forEach(({ x, y }) => {
      const place = (((x - way * LAND_CLOUD_WAY - wind * CLOUD_SPEED) % road) + road) % road;
      if (place - 60 < VIEW.width) painter.stamp(this.cloud, place - 60, y);
    });
  }

  drawBehindRoad(painter, way, wind) {
    this.drawSky(painter, way, wind);
    const road = this.layers.filter(({ speed }) => speed <= 1);
    road.forEach((layer) => layer.draw(painter, way));
    this.drawWatchers(painter, way);
  }

  drawWatchers(painter, way) {
    this.watchers.forEach(({ x, y, drawings }) => {
      const place = (((x - way) % LAND_LENGTH) + LAND_LENGTH) % LAND_LENGTH;
      const left = place > LAND_LENGTH - 20 ? place - LAND_LENGTH : place;
      if (left > VIEW.width) return;
      const isLooking = left > LOOKING_UP.from && left < LOOKING_UP.to;
      const drawing = isLooking ? drawings.look : drawings.rest;
      painter.stamp(drawing, left, y - drawing.height);
    });
  }

  drawInFront(painter, way, wind) {
    this.layers.filter(({ speed }) => speed > 1).forEach((layer) => layer.draw(painter, way));
    if (this.hasSnowfall) this.drawSnowfall(painter, way, wind);
  }

  // Every flake has its own size, and the big ones are near: they fall faster, and the road takes them along.
  drawSnowfall(painter, way, wind) {
    const [wide, high] = [VIEW.width + 20, VIEW.height + CEILING_HEIGHT + 8];
    for (let i = 0; i < SNOWFLAKES; i += 1) {
      const depth = noiseAt(i, 1, 21);
      const speed = 9 + depth * 11;
      const drift = 3 * Math.sin(wind * 0.9 + i);
      const x = (((noiseAt(i, 2, 21) * wide + drift - way * (0.3 + depth)) % wide) + wide) % wide;
      const y = (noiseAt(i, 3, 21) * high + wind * speed) % high;
      const size = depth > 0.7 ? 2 : 1;
      painter.rect(x - 10, y - CEILING_HEIGHT - 4, size, size, depth > 0.35 ? '#ffffff' : SNOW[3]);
    }
  }
}
