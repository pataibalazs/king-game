// Writes lib/ranking-numbers.mjs: what the ranking has to know about the game, taken from the game's own files.
// Run it whenever guests, prices or the harbour have changed; tests/server/ranking-rules.test.mjs notices when somebody forgot:
//   node tools/ranking/write-numbers.mjs
import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const require = createRequire(import.meta.url);
const { loadGame } = require('../balance/load-game.js');

const TARGET = new URL('../../lib/ranking-numbers.mjs', import.meta.url);
const RANKED = ['gold', 'people'];
const FESTIVALS = 60; // the last one costs millions
const HEAD = '// Written by tools/ranking/write-numbers.mjs from the files of the game. Do not change it by hand.\n';

const range = (count) => Array.from({ length: count }, (_, i) => i);
const roundUp = (number) => Math.ceil(number * 1000) / 1000;

// ---- the guests
// The most that a yes can bring, or take: a number for every visit, and one for all visits after those.
function gainsOf(guest, key) {
  return mostOfVisits(guest, ({ [key]: amount = 0 }) => Math.max(0, amount));
}

function pricesOf(guest) {
  return mostOfVisits(guest, ({ gold = 0 }) => Math.max(0, -gold));
}

function mostOfVisits({ kind, visits }, read) {
  const gains = visits.map(({ change }) => read(change ?? {}));
  const [first, ...later] = gains;
  const best = Math.max(0, ...later);
  const again = later.length > 0 ? best : first;
  const isGamble = kind === 'gamble'; // its second visit is the good ending or the bad one
  return isGamble ? { visits: [first, best], again: best } : { visits: gains, again };
}

function readGuests(game) {
  const { guests } = new game.GuestBook();
  const entries = [];
  guests.forEach((guest, id) => {
    const refusals = guest.visits.map(({ changeIfRefused }) => changeIfRefused ?? {});
    const isPaidForNo = refusals.some((change) => RANKED.some((key) => change[key] > 0));
    const isPricedForNo = refusals.some(({ gold = 0 }) => gold < 0);
    if (isPricedForNo) throw new Error(`${id} takes gold for a no, and lib/ranking-rules.mjs does not count that yet`);
    if (isPaidForNo) throw new Error(`${id} gives something for a no, and lib/ranking-rules.mjs does not count that yet`);
    const gold = gainsOf(guest, 'gold');
    const people = gainsOf(guest, 'people');
    const price = pricesOf(guest);
    const amounts = [...gold.visits, ...people.visits, ...price.visits];
    if (amounts.some((amount) => amount > 0)) entries.push([id, { gold, people, price }]);
  });
  return Object.fromEntries(entries);
}

// What comes in every morning when every guest who brings such a thing has done so.
function readMornings(game) {
  const { guests } = new game.GuestBook();
  const visits = [...guests.values()].flatMap((guest) => guest.visits);
  const countOf = (key) => visits.filter(({ effect }) => effect === key).length;
  return { gold: countOf('gold'), people: countOf('people') };
}

// The people of stories.js came only in the first version. The best answer that any of them could get.
function readStoryBest(game) {
  const { CHAPTERS, EVERYDAY, MORE_EVERYDAY, VILLAGER_REQUESTS } = game;
  const requests = [...Object.values(CHAPTERS), ...EVERYDAY, ...MORE_EVERYDAY, ...VILLAGER_REQUESTS];
  const changes = requests.flatMap(({ change, changeIfRefused }) => [change ?? {}, changeIfRefused ?? {}]);
  const bestOf = (key) => Math.max(...changes.map((change) => change[key] ?? 0));
  return { gold: bestOf('gold'), people: bestOf('people') };
}

// ---- the harbour. The game's own Fleet says what every fleet earns, so also a new rule for it is in here.
const MINUTES = 60; // in an hour
const perMinute = (fleet) => fleet.goldPerMinute ?? fleet.goldPerHour / MINUTES; // the first harbour counted in minutes

function paceOf(game, ships, sails, hold, isBest) {
  const facts = isBest ? new Set(['harbour-open', 'harbour-crane', 'harbour-light']) : new Set(['harbour-open']);
  const fleet = new game.Fleet(() => facts);
  fleet.ships = game.SHIP_KINDS.slice(0, ships).map((kind) => ({ kind, time: 0 }));
  fleet.levels = { sails, hold, chest: 0 };
  const pace = perMinute(fleet);
  return roundUp(pace);
}

function costsOf(game, upgrade) {
  const fleet = new game.Fleet(() => new Set());
  return range(game.UPGRADES[upgrade].most).map((level) => {
    fleet.levels[upgrade] = level;
    return fleet.costOf(upgrade);
  });
}

function readFestivals(game) {
  const fleet = new game.Fleet(() => new Set());
  const costs = [];
  const people = [];
  range(FESTIVALS).forEach((count) => {
    fleet.festivals = count;
    costs.push(fleet.festivalCost);
    people.push(fleet.festivalPeople);
  });
  return { costs, people };
}

function readHarbour(game) {
  const { SHIP_KINDS, UPGRADES } = game;
  const sailsSteps = range(UPGRADES.sails.most + 1);
  const holdSteps = range(UPGRADES.hold.most + 1);
  const pacesOf = (ships, isBest) => sailsSteps.map((sails) => holdSteps.map((hold) => paceOf(game, ships, sails, hold, isBest)));
  const fleets = SHIP_KINDS.map((_, i) => ({ plain: pacesOf(i + 1, false), best: pacesOf(i + 1, true) }));
  const costs = { ships: SHIP_KINDS.map(({ cost }) => cost), sails: costsOf(game, 'sails'), hold: costsOf(game, 'hold'), chest: costsOf(game, 'chest'), master: game.MASTER_COST };
  return { goldPerMinute: fleets, costs, festivals: readFestivals(game) };
}

// ---- debts and taxes, only in games that have them (src/realm-rules.js)
function readOrNull(game, name) {
  return vm.runInContext(`typeof ${name} === 'undefined' ? null : ${name}`, game.sandbox);
}

// "debt" is what the king owes at least when the collector comes, and what a tax takes away of it at least.
function readTaxes(game) {
  const rules = readOrNull(game, 'DEBT_RULES');
  if (!rules) return null;
  const { offeredFrom, taxBase, taxPerPerson, taxMost } = rules;
  const debt = Math.min(-offeredFrom, taxBase);
  if (!(debt > 0)) throw new Error('The tax collector comes without debts, and lib/ranking-rules.mjs does not count that yet');
  const collector = readOrNull(game, 'TAX_COLLECTOR');
  return { collector, debt, base: taxBase, perPerson: taxPerPerson, most: taxMost };
}

function readLeastGold(game) {
  const limits = readOrNull(game, 'STOCK_LIMITS');
  return limits?.gold ?? 0;
}

// ---- everything together
export function readNumbers() {
  const game = loadGame();
  const read = (code) => vm.runInContext(code, game.sandbox);
  const start = Object.fromEntries(game.STOCK_ITEMS.map(({ key, amount }) => [key, amount]));
  const purses = game.CATCHES.map(({ change }) => change?.gold ?? 0);
  const innRewards = game.INN_REWARDS.map(({ people }) => people);
  return {
    start: { gold: start.gold, people: start.people },
    secondsPerAnswer: read('REACTION_SECONDS'),
    guests: readGuests(game),
    mornings: readMornings(game),
    storyBest: readStoryBest(game),
    fishPerDay: game.WORMS_PER_DAY * Math.max(...purses),
    innPerDay: Math.max(...innRewards),
    facts: { harbour: read('PLACES.harbour.fact'), inn: read('PLACES.inn.fact'), better: ['harbour-crane', 'harbour-light'] },
    leastGold: readLeastGold(game),
    taxes: readTaxes(game),
    harbour: readHarbour(game),
  };
}

// One line for every entry, so a change can be read in a diff.
export function textOf(numbers) {
  const lines = Object.entries(numbers).map(([key, value]) => `  ${key}: ${JSON.stringify(value)},`);
  return `${HEAD}export const NUMBERS = {\n${lines.join('\n')}\n};\n`;
}

const isStarted = process.argv[1] === fileURLToPath(import.meta.url);
if (isStarted) {
  const numbers = readNumbers();
  const text = textOf(numbers);
  writeFileSync(TARGET, text);
  console.log(`Written: lib/ranking-numbers.mjs, ${text.length} letters`);
}
