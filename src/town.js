// The view outside: sky, slow clouds, hills and the town. The town grows with the number of people, one house after
// the other; when a level is reached it looks exactly as TOWN_LEVELS says. New houses only rise in the morning.
const VIEW_ROWS = { first: 11, count: 61 }; // the part that can be seen through the windows
const CLOUD_SPEED = 0.55; // squares per second
const CLOUD_ROAD = { from: -44, length: 252 };
const RISE_SECONDS = 0.6;
const RISE_GAP = 0.34; // between two houses
const LONGEST_BUILDING = 2.4; // seconds for all the houses together, before the last one rises
const RISE_DEPTH = 14; // squares under the ground where a building starts
const DUST_SECONDS = 0.7;
const LAMP = { color: '#ffd873', glow: 'rgba(255, 200, 96, 0.28)' };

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

function drawBuilding(layer, building) {
  const { kind, x, roof, lift } = building;
  if (kind === 'house') drawFarHouse(layer, x, FAR[roof], lift);
  if (kind === 'church') drawFarTower(layer, x, groundOf(building), 9, FAR.blue);
  if (kind === 'castle') drawFarCastle(layer, x);
}

function lampsOf(building) {
  const { kind, x } = building;
  const ground = groundOf(building);
  if (kind === 'castle') return [[x - 3, ground - 4], [x + 3, ground - 4], [x, ground - 9]];
  if (kind === 'church') return [[x - 1, ground - 6]];
  return [[x + 1, ground - 3]];
}

function buildTownLayer(buildings) {
  const layer = new PixelLayer(VIEW.width, VIEW.height);
  fromBackHouses(buildings).forEach((building) => drawBuilding(layer, building));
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
    this.buildings = townFor(people);
    this.standing = buildTownLayer(this.buildings);
    this.rising = [];
    this.risingTime = 0;
    this.mood = 'calm'; // of the people: 'calm', 'grumbling' or 'unrest', see unrest-view.js
    this.unrest = new VillageUnrest();
    this.lasting = null; // what else stands outside, see lasting/lasting.js
    this.onRise = null; // called when a new building starts to rise, and when it stands
  }

  // Prepares the town for a new number of people. Returns how many new buildings are going to rise.
  plan(people) {
    const known = new Set(this.buildings.map(({ id }) => id));
    const buildings = townFor(people);
    const newOnes = fromBackHouses(buildings.filter(({ id }) => !known.has(id))).reverse();
    this.buildings = buildings;
    if (wantsLessMotion.matches) {
      this.standing = buildTownLayer(buildings);
      return 0;
    }
    const gap = Math.min(RISE_GAP, LONGEST_BUILDING / Math.max(1, newOnes.length));
    this.standing = buildTownLayer(buildings.filter(({ id }) => known.has(id)));
    this.rising = newOnes.map((building, i) => ({
      building, layer: buildTownLayer([building]), start: i * gap, hasStarted: false, stands: false,
    }));
    this.risingTime = -1; // waits for build()
    return newOnes.length;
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
    this.standing = buildTownLayer(this.buildings);
    this.rising = [];
  }

  draw(painter, darkness) {
    const { first, count } = VIEW_ROWS;
    painter.stampRows(this.sky, first, count);
    CLOUDS.forEach(({ x, y }) => {
      const drift = wantsLessMotion.matches ? 0 : this.time * CLOUD_SPEED;
      const place = (x + drift - CLOUD_ROAD.from) % CLOUD_ROAD.length;
      painter.stamp(this.cloud, place + CLOUD_ROAD.from, y);
    });
    painter.stampRows(this.hills, first, count);
    painter.stampRows(this.standing, first, count);
    this.rising.forEach((entry) => this.drawRising(painter, entry));
    this.lasting?.drawView(painter);
    this.unrest.renew(this.mood, this.buildings, this.homes, this.lasting?.view);
    this.unrest.draw(painter, this.time);
    if (darkness > 0) this.drawNight(painter, darkness);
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

  // The hills get dark, and there is a light in every home.
  drawNight(painter, darkness) {
    const { first, count } = VIEW_ROWS;
    painter.rect(0, first, VIEW.width, count, `rgba(${NIGHT_COLOR}, ${darkness})`);
    const brightness = smooth(shareOf(darkness, 0.12, 0.4));
    painter.faded(brightness, () => this.homes.forEach((building) => {
      const isShut = hasShutters(building, this.mood);
      lampsOf(building).forEach(([x, y]) => {
        if (!isShut) painter.rect(x - 1, y - 1, 3, 3, LAMP.glow);
        painter.rect(x, y, 1, 1, isShut ? LAMP.glow : LAMP.color); // only a chink of light behind a shutter
      });
    }));
    this.unrest.drawNight(painter, brightness, this.time);
    this.lasting?.drawLights(painter, brightness);
  }
}
