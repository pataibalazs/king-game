// Plays evenings in the cellar without a picture: how much a careful, a middle and a greedy digger carry home from each layer.
//   node tools/balance/cellar.js [evenings]        for example: node tools/balance/cellar.js 400
// All of them see what the king sees and choose well: they dig where the strokes near them bring the most.
const { openKingdom, seeded } = require('./court.js');

const LOG = 2; // gold; so much a log is worth beside a coin
const REACH = 5; // strokes; so far a digger looks around
const OF_A_FIND = 6; // gold; what something for the shelf is worth to him
const WAY = { wide: 21, deep: 11 }; // squares of a layer

// Who stops when. The sign is what everybody sees above the king, see CELLAR_SIGNS.
const DIGGERS = {
  careful: { stops: (mine) => mine.sign >= 2 }, // at the first crack
  middle: { stops: (mine) => mine.sign >= 3 }, // when the first stones fall
  props: { stops: (mine) => mine.sign >= 3, buys: true }, // the same, but once he pays for new props
  brave: { stops: (mine) => mine.sign >= 4 }, // when the beam groans
  greedy: { stops: () => false }, // when the lamp is empty
};

function worthOf({ kind, amount }) {
  if (kind === 'gold' || kind === 'crystal') return amount;
  if (kind === 'wood') return amount * LOG;
  if (!kind || kind === 'rock' || kind === 'bone') return 0;
  return kind === 'oil' ? 1.5 : OF_A_FIND;
}

// The way to the block that brings the most for a stroke, together with everything that lies before it.
function wayToTheBest(mine) {
  const [strokes, worth, from] = [new Map([[mine.here, 0]]), new Map([[mine.here, 0]]), new Map()];
  const waiting = Array.from({ length: REACH + 6 }, () => []);
  const done = new Set();
  let best = null;
  waiting[0].push(mine.here);
  for (let count = 0; count <= REACH; count += 1) {
    for (let i = 0; i < waiting[count].length; i += 1) {
      const here = waiting[count][i];
      if (done.has(here) || strokes.get(here) !== count) continue;
      done.add(here);
      const rate = count > 0 ? (worth.get(here) + (0.01 * here) / WAY.wide) / count : -1;
      if (count > 0 && rate > (best?.rate ?? -1)) best = { rate, id: here };
      mine.stepsFrom(here).filter((next) => !done.has(next)).forEach((next) => {
        const block = mine.isFree(next) ? null : mine.blockAt(next);
        const sum = count + (block ? block.strength - (mine.cuts.get(next) || 0) : 0);
        if (strokes.has(next) && strokes.get(next) <= sum) return;
        strokes.set(next, sum);
        worth.set(next, worth.get(here) + (block ? worthOf(block) : 0));
        from.set(next, here);
        waiting[sum].push(next);
      });
    }
  }
  const way = [];
  for (let id = best?.id; id !== undefined && id !== mine.here; id = from.get(id)) way.unshift(id);
  return way;
}

// One evening on fresh ground. Returns { gold, wood, fell, strokes }.
function digAnEvening(mine, digger, layer, random) {
  const { stops, buys } = DIGGERS[digger];
  Object.assign(mine, { seed: 1 + Math.floor(random() * 999998), cuts: new Map(), found: [], loose: -1, day: -1, here: 10 + layer * WAY.deep * WAY.wide });
  mine.fillLamp();
  let [paid, strokes] = [0, 0];
  const isEnough = () => !mine.canDig || (stops(mine) && !(buys && mine.props === 0 && mine.oil >= 7));
  while (!isEnough()) {
    if (stops(mine)) {
      paid -= mine.price.wood;
      mine.prop();
    }
    const way = wayToTheBest(mine);
    if (way.length === 0) break;
    for (const id of way) {
      while (!mine.isFree(id) && !isEnough() && !stops(mine)) {
        const { falls, opens, kind } = mine.strike(id, random());
        strokes += 1;
        if (falls) return { gold: 0, wood: -paid, fell: true, strokes };
        mine.loose = -1;
        if (opens && mine.isShelfThing(kind)) mine.find(kind);
      }
      if (!mine.isFree(id)) break;
      mine.here = id;
    }
  }
  const { gold, wood } = mine.carryUp();
  return { gold, wood: wood - paid, fell: false, strokes };
}

// The middle of many evenings: { worth, gold, wood, falls (of a hundred), strokes }.
function manyEvenings(digger, layer, evenings, seed = 7) {
  const { kingdom } = openKingdom(seed);
  const mine = kingdom.part('cellar');
  const random = seeded(seed * 31 + layer);
  const all = Array.from({ length: evenings }, () => digAnEvening(mine, digger, layer, random));
  const middle = (read) => all.reduce((sum, one) => sum + read(one), 0) / evenings;
  const [gold, wood] = [middle((one) => one.gold), middle((one) => one.wood)];
  return { worth: gold + wood * LOG, gold, wood, falls: 100 * middle((one) => Number(one.fell)), strokes: middle((one) => one.strokes) };
}

module.exports = { DIGGERS, LOG, manyEvenings };
if (require.main === module) {
  const evenings = Number(process.argv[2] ?? 300);
  console.log(`What an evening brings in a hamlet, in gold (a log is worth ${LOG}), and how often the ceiling comes down:`);
  for (let layer = 0; layer < 6; layer += 1) {
    const cells = Object.keys(DIGGERS).map((digger) => {
      const { worth, falls, strokes } = manyEvenings(digger, layer, evenings);
      return `${digger} ${worth.toFixed(0).padStart(2)} (${falls.toFixed(0)}%, ${strokes.toFixed(0)} strokes)`;
    });
    console.log(`layer ${layer + 1}   ${cells.join('   ')}`);
  }
}
