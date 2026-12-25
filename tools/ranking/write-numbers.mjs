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
const MOST_PEOPLE = 30; // enough to see everything that is rounded in a tax
const CROWDS = 3000; // so many kingdoms, each with one person more, show whether the arrivals are understood
const HEAD = '// Written by tools/ranking/write-numbers.mjs from the files of the game. Do not change it by hand.\n';

const range = (count) => Array.from({ length: count }, (_, i) => i);
const roundUp = (number) => Math.ceil(number * 1000) / 1000;

// ---- the guests
// The most that a yes can bring, or take: a number for every visit, and one for all visits after those.
function gainsOf(guest, key) {
  return mostOfVisits(guest, (change, luck) => Math.max(0, change[key] ?? 0, luck[key] ?? 0));
}

function pricesOf(guest) {
  return mostOfVisits(guest, ({ gold = 0 }) => Math.max(0, -gold));
}

function mostOfVisits({ kind, visits }, read) {
  const gains = visits.map(({ change, mostLuck }) => read(change ?? {}, mostLuck ?? {}));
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
const SECONDS = 60; // in a minute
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
  return { goldPerMinute: fleets, costs, festivals: readFestivals(game), sailing: readSailing(game) };
}

// How long the ships sail, in minutes. Null when the crews never rest. "perDay": on every day of the king, with the page
// open and while it is closed or hidden. "lastTrip": the trip that a ship is on when its crew begins to rest. "perHour": in
// every other hour, and "perNight" in the longest time that counts while the game is closed.
function readSailing(game) {
  const workSeconds = readOrNull(game, 'WORK_A_DAY');
  if (!workSeconds) return null;
  const away = readOrNull(game, 'AWAY');
  const perDay = (workSeconds + away.full) / SECONDS;
  const trips = game.SHIP_KINDS.map(({ seconds }) => seconds);
  const lastTrip = Math.max(...trips) / SECONDS;
  const perHour = away.lazy * MINUTES;
  const mostHours = away.most / (MINUTES * SECONDS);
  const perNight = perHour * mostHours;
  return { perDay, lastTrip, perHour, perNight };
}

// ---- debts and taxes, only in games that have them (src/realm-rules.js)
function readOrNull(game, name) {
  return vm.runInContext(`typeof ${name} === 'undefined' ? null : ${name}`, game.sandbox);
}

// What the game's own taxFor() gives for these debts and people.
function taxOf(game, debt, people) {
  const amounts = JSON.stringify({ gold: -debt, people });
  const { change } = vm.runInContext(`taxFor(${amounts})`, game.sandbox);
  return change.gold;
}

// "debt" is what the king owes at least when the collector comes, and what a tax takes away of it at least. "paysDebt"
// tells whether a larger debt also makes a larger tax. "base" has what is rounded up in it.
function readTaxes(game) {
  const rules = readOrNull(game, 'DEBT_RULES');
  if (!rules) return null;
  const { offeredFrom, taxPerPerson, taxMost } = rules;
  const leastDebt = -offeredFrom;
  const debt = Math.min(leastDebt, taxOf(game, leastDebt, 0));
  if (!(debt > 0)) throw new Error('The tax collector comes without debts, and lib/ranking-rules.mjs does not count that yet');
  const mostDebt = -readLeastGold(game);
  const paysDebt = taxOf(game, mostDebt, 0) > taxOf(game, 0, 0);
  const debts = range(mostDebt + 1);
  const crowds = range(MOST_PEOPLE + 1);
  const bases = debts.flatMap((owed) => crowds.map((people) => {
    const paidBack = paysDebt ? owed : 0;
    const tax = taxOf(game, owed, people);
    return tax - paidBack - people * taxPerPerson;
  }));
  const collector = readOrNull(game, 'TAX_COLLECTOR');
  return { collector, debt, paysDebt, base: Math.max(...bases), perPerson: taxPerPerson, most: taxMost };
}

function readLeastGold(game) {
  const limits = readOrNull(game, 'STOCK_LIMITS');
  return limits?.gold ?? 0;
}

// The best a day at the harbour can bring: the best catch again and again, and one of those that are only once in the sea.
export function readFish({ CATCHES, WORMS_PER_DAY }) {
  const bestOf = (catches) => Math.max(0, ...catches.map(({ change }) => change?.gold ?? 0));
  const wonders = CATCHES.filter(({ isOnce }) => isOnce);
  const others = CATCHES.filter(({ isOnce }) => !isOnce);
  return WORMS_PER_DAY * bestOf(others) + bestOf(wonders);
}

// ---- the people who come every morning by themselves, only in games that have them (src/realm-rules.js)
// At the best happiness they are the square root of people / peopleForOne, times "factor", without the fraction. The game's own
// arrivalsFor() has to agree, otherwise its rule has changed and lib/ranking-rules.mjs has to change as well.
function readArrivals(game) {
  const rules = readOrNull(game, 'ARRIVALS');
  if (!rules) return null;
  const { peopleForOne, factors } = rules;
  const factor = Math.max(...factors.map((point) => point.factor));
  const crowds = range(CROWDS);
  const mostHappiness = readOrNull(game, 'HAPPINESS_RULES').most;
  const inGame = vm.runInContext(`(people) => arrivalsFor({ people, happiness: ${mostHappiness} })`, game.sandbox);
  const isUnderstood = crowds.every((people) => inGame(people) === Math.floor(factor * Math.sqrt(people / peopleForOne)));
  if (!isUnderstood) throw new Error('People arrive by another rule now, and lib/ranking-rules.mjs does not count that yet');
  return { peopleForOne, factor };
}

// ---- everything together
export function readNumbers() {
  const game = loadGame();
  const read = (code) => vm.runInContext(code, game.sandbox);
  const start = Object.fromEntries(game.STOCK_ITEMS.map(({ key, amount }) => [key, amount]));
  const innRewards = game.INN_REWARDS.map(({ people }) => people);
  return {
    start: { gold: start.gold, people: start.people },
    guests: readGuests(game),
    mornings: readMornings(game),
    storyBest: readStoryBest(game),
    fishPerDay: readFish(game),
    innPerDay: Math.max(...innRewards),
    arrivals: readArrivals(game),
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

// The numbers of an older game that stay as they are (lib/ranking-second-numbers.mjs) were made with this file and the
// folder of that game in the variable GAME_FOLDER.
const isStarted = process.argv[1] === fileURLToPath(import.meta.url);
if (isStarted) {
  const numbers = readNumbers();
  const text = textOf(numbers);
  writeFileSync(TARGET, text);
  console.log(`Written: lib/ranking-numbers.mjs, ${text.length} letters`);
}
