// The view outside: sky, slow clouds, hills and the town. The town grows with the number of people, one house after
// the other; when a level is reached it looks exactly as TOWN_LEVELS says. New houses only rise in the morning.
// Other things that can be seen outside, like a balloon, come from keepsakes.js. Snow lies on hills and roofs once Little
// Winter lives here.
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

// Every building: kind, x, roof colour and lift (how much higher up the hill) as in TOWN_LEVELS.
function plannedTown(level) {
  const { houses, churchX, castleX } = TOWN_LEVELS[level];
  const buildings = houses.map(([x, roof, lift]) => ({ id: `house${x}`, kind: 'house', x, roof, lift }));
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

const fromBackHouses = (buildings) => [...buildings].sort((a, b) => b.lift - a.lift);
const groundOf = ({ x, lift }) => farHillTop(x) + 2 - lift;

function drawBuilding(layer, building, isSnowy) {
  const { kind, x, roof, lift } = building;
  if (kind === 'house') drawFarHouse(layer, x, FAR[roof], lift);
  if (kind === 'church') drawFarTower(layer, x, groundOf(building), 9, FAR.blue);
  if (kind === 'castle') drawFarCastle(layer, x);
  if (isSnowy) snowOnRoofs(layer, building);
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

// The same two hills as drawHills(), in white. Some grass still looks out.
function drawSnowyHills(layer) {
  drawHills(layer);
  const topOf = { far: (x) => Math.round(50 - 4 * Math.sin(x / 30 + 1)), near: (x) => Math.round(60 - 3 * Math.sin(x / 42 + 4)) };
  for (let x = 0; x < VIEW.width; x += 1) {
    const [far, near] = [topOf.far(x), topOf.near(x)];
    layer.rect(x, far, 1, FLOOR_Y - far, SNOW[3]);
    layer.rect(x, far, 1, 2, SNOW[4]);
    layer.rect(x, near, 1, FLOOR_Y - near, SNOW[2]);
    layer.rect(x, near, 1, 2, SNOW[4]);
  }
  for (let i = 0; i < 46; i += 1) {
    const x = Math.floor(noiseAt(i, 3, 6) * VIEW.width);
    const isNear = i % 2 === 0;
    const y = isNear ? topOf.near(x) + 3 + Math.floor(noiseAt(i, 4, 6) * 6) : topOf.far(x) + 2 + Math.floor(noiseAt(i, 5, 6) * 5);
    if (!isNear && y >= topOf.near(x) - 1) continue;
    layer.rect(x, y, 2 + (i % 3 === 0), 1, isNear ? SNOW[1] : SNOW[2]);
    if (i % 4 === 0) layer.rect(x + 1, y, 1, 1, PALETTE.grass[isNear ? 2 : 3]);
  }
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

function buildTownLayer(buildings, isSnowy) {
  const layer = new PixelLayer(VIEW.width, VIEW.height);
  fromBackHouses(buildings).forEach((building) => drawBuilding(layer, building, isSnowy));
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
    this.sky = tinted(VIEW.width, VIEW.height, drawSky);
    this.hills = tinted(VIEW.width, VIEW.height, drawHills);
    this.cloud = drawCloud();
    tintLayer(this.cloud, TINT.view);
    this.time = 0;
    this.snow = 0; // from 0 to 1
    this.newSnow = null; // the white hills and roofs, while the snow is still falling on the old ones
    this.buildings = townFor(people);
    this.stand(this.buildings);
    this.rising = [];
    this.risingTime = 0;
    this.onRise = null; // called when a new building starts to rise, and when it stands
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
    this.rising = newOnes.map((building, i) => ({
      building, layer: buildTownLayer([building], this.isSnowy), start: i * gap, hasStarted: false, stands: false,
    }));
    this.risingTime = -1; // waits for build()
    return newOnes.length;
  }

  stand(buildings) {
    this.present = buildings;
    this.standing = buildTownLayer(buildings, this.isSnowy);
  }

  get isSnowy() {
    return this.snow === 1;
  }

  // "share" is how much of the snow lies there already.
  letItSnow(share) {
    if (share === this.snow) return;
    this.newSnow ??= { hills: tinted(VIEW.width, VIEW.height, drawSnowyHills), town: buildTownLayer(this.present, true) };
    this.snow = share;
    if (!this.isSnowy) return;
    this.hills = this.newSnow.hills;
    this.standing = this.newSnow.town;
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
    painter.stampRows(this.sky, first, count);
    CLOUDS.forEach(({ x, y }) => {
      const drift = wantsLessMotion.matches ? 0 : this.time * CLOUD_SPEED;
      const place = (x + drift - CLOUD_ROAD.from) % CLOUD_ROAD.length;
      painter.stamp(this.cloud, place + CLOUD_ROAD.from, y);
    });
    others.drawBehindHills(painter);
    painter.stampRows(this.hills, first, count);
    if (this.newSnow) painter.faded(this.snow, () => painter.stampRows(this.newSnow.hills, first, count));
    others.drawBehindTown(painter);
    painter.stampRows(this.standing, first, count);
    if (this.newSnow) painter.faded(this.snow, () => painter.stampRows(this.newSnow.town, first, count));
    this.rising.forEach((entry) => this.drawRising(painter, entry));
    others.drawOverTown(painter);
    if (darkness === 0) return;
    this.drawNight(painter, darkness);
    others.drawInNightSky(painter, darkness);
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

  // Drawn once for every town.
  lightLamps() {
    const { buildings, rising } = this;
    const homes = buildings.filter((building) => !rising.some((entry) => entry.building === building));
    const layer = new PixelLayer(VIEW.width, VIEW.height);
    homes.flatMap(lampsOf).forEach(([x, y]) => {
      layer.rect(x - 1, y - 1, 3, 3, LAMP.glow);
      layer.rect(x, y, 1, 1, LAMP.color);
    });
    return { layer, buildings, rising };
  }

  // The hills get dark, and there is a light in every home.
  drawNight(painter, darkness) {
    const { first, count } = VIEW_ROWS;
    painter.rect(0, first, VIEW.width, count, `rgba(${NIGHT_COLOR}, ${darkness})`);
    const brightness = smooth(shareOf(darkness, 0.12, 0.4));
    if (this.lamps?.buildings !== this.buildings || this.lamps.rising !== this.rising) this.lamps = this.lightLamps();
    painter.faded(brightness, () => painter.stampRows(this.lamps.layer, first, count));
  }
}
