// Writes lib/ranking-numbers.mjs: what the ranking has to know about the game, taken from the game's own files.
// Run it whenever guests or prices have changed; tests/server/ranking-rules.test.mjs notices when somebody forgot:
//   node tools/ranking/write-numbers.mjs
import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { EIGHTH_NUMBERS } from '../../lib/ranking-eighth-numbers.mjs';

const require = createRequire(import.meta.url);
const { loadGame } = require('../balance/load-game.js');

const TARGET = new URL('../../lib/ranking-numbers.mjs', import.meta.url);
const RANKED = ['gold', 'people'];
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
  return mostOfVisits(guest, ({ gold = 0 }, luck, mostPrice) => Math.max(0, -gold, mostPrice));
}

function mostOfVisits({ kind, visits }, read) {
  const gains = visits.map(({ change, mostLuck, mostPrice }) => read(change ?? {}, mostLuck ?? {}, mostPrice ?? 0));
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
  const start = Object.fromEntries(game.STOCK_ITEMS.map(({ key, amount }) => [key, amount]));
  const { fishPerDay, innPerDay, facts, harbour } = EIGHTH_NUMBERS; // the last game with a harbour and an inn; older kingdoms still have what came from there
  return {
    start: { gold: start.gold, people: start.people },
    guests: readGuests(game),
    mornings: readMornings(game),
    storyBest: readStoryBest(game),
    fishPerDay,
    innPerDay,
    arrivals: readArrivals(game),
    facts,
    leastGold: readLeastGold(game),
    taxes: readTaxes(game),
    harbour,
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
