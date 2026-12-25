// Loads the real game files into a Node sandbox, so the simulator always uses the game's own numbers and rules.
// Nothing is drawn: document, window and the canvas are one object that accepts everything and does nothing.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const OWN_FOLDER = path.resolve(__dirname, '../..');
const GAME_FOLDER = process.env.GAME_FOLDER || OWN_FOLDER; // another copy of the game can be measured, too
const NOT_NEEDED = ['src/main.js', 'src/start.js', 'src/account.js', 'src/day-plan.js']; // they start the page or talk to a server
// These tools measure the guests of the guest book, as in a game without the court. For the whole game see court.js.
const OF_THE_COURT = /^src\/(court|life|realm|rooms|founders)\/|^src\/(economy|outcome|keepsakes-places|keepsakes-feasts)\.js$/;
const WANTED_NAMES = [
  'GUEST_ROLES', 'PRICE_TALK', 'LASTING_SIZES', 'DAY_MIX', // only in games with a day by roles, see roles.js
  'Audience', 'GuestBook', 'StockBar', 'Fleet', 'KitchenPlace', 'STOCK_ITEMS', 'STORY_SLOTS', 'QUEUE_PLACES', 'STORIES', 'CAST', 'REQUESTS',
  'CHAPTERS', 'EVERYDAY', 'MORE_EVERYDAY', 'VILLAGER_REQUESTS', 'NEW_PEOPLE', 'GUESTS_A_DAY', 'CHANCE_WEIGHTS', 'LEVEL_STARTS', 'MASTER_COST', 'KEPT_FOR_KING', 'UPGRADES',
  'SHIP_KINDS', 'WORMS_PER_DAY', 'CATCHES', 'BITE', 'FOREST_SWINGS', 'WOOD_FOR_BLOW', 'FOREST_SHARE', 'KITCHEN_SHARE', 'INN_REWARDS', 'KITCHEN_ROUND', 'ROLL_KINDS', 'OVEN',
  'levelOf', 'personNamed',
  // only in games with debts and happiness, see src/realm-rules.js
  'partsOfAnswer', // only in games where a yes can bring something later, see src/quests/effects.js
  'STOCK_LIMITS', 'changeOfAnswer', 'missingGoodFor', 'readyRequest', 'realmVisitorsAfter', 'amountsOfMorning', 'countOfLeaving', 'moodOf', 'HAPPINESS_RULES', 'arrivalsFor', 'canStillBorrow',
];

function createSilentThing() {
  const answer = function silent() {};
  const handler = {
    get(target, key) {
      if (key === Symbol.toPrimitive) return () => 0;
      if (key === Symbol.iterator) return () => [][Symbol.iterator]();
      if (key === 'matches') return false;
      return silentThing;
    },
    set: () => true,
    apply: () => silentThing,
    construct: () => silentThing,
  };
  const silentThing = new Proxy(answer, handler);
  return silentThing;
}

// The files in the same order as in index.html. "without" leaves out more of them.
function readScriptNames(without) {
  const pagePath = path.join(GAME_FOLDER, 'index.html');
  const page = fs.readFileSync(pagePath, 'utf8');
  const matches = [...page.matchAll(/<script src="([^"?]+)[^"]*">/g)];
  const names = matches.map((match) => match[1]);
  return names.filter((name) => !NOT_NEEDED.includes(name) && !OF_THE_COURT.test(name) && !without?.test(name));
}

// A small random number generator, so that every kingdom can be played again exactly the same way.
function createRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let mixed = state;
    mixed = Math.imul(mixed ^ (mixed >>> 15), mixed | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    const whole = (mixed ^ (mixed >>> 14)) >>> 0;
    return whole / 4294967296;
  };
}

function loadGame({ without } = {}) {
  const silent = createSilentThing();
  const sandbox = { document: silent, window: silent, location: { hash: '', search: '', href: '' }, navigator: silent, performance: { now: () => 0 }, localStorage: silent, matchMedia: silent, Image: silent, Audio: silent, ImageData: silent, OfflineAudioContext: silent, AudioContext: silent, console };
  vm.createContext(sandbox);
  readScriptNames(without).forEach((name) => {
    const filePath = path.join(GAME_FOLDER, name);
    const code = fs.readFileSync(filePath, 'utf8');
    vm.runInContext(code, sandbox, { filename: name });
  });
  const isThere = (name) => vm.runInContext(`typeof ${name} !== 'undefined'`, sandbox);
  const names = WANTED_NAMES.filter(isThere);
  const list = names.join(', ');
  const game = vm.runInContext(`({ ${list} })`, sandbox);
  const sandboxMath = vm.runInContext('Math', sandbox);
  game.useSeed = (seed) => {
    sandboxMath.random = createRandom(seed);
  };
  game.random = () => sandboxMath.random();
  game.silent = silent;
  game.sandbox = sandbox;
  return game;
}

module.exports = { loadGame, createRandom, GAME_FOLDER };
