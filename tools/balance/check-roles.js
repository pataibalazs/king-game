// node tools/balance/check-roles.js
// Compares every visit with the role of its character: who should change no goods, and whose goods are too small or too big.
// Whoever says a price may take more than usual, and every price that is said has to be the one that is taken.
const { loadGame } = require('./load-game.js');
const { GOODS, listAllRequests } = require('./requests.js');
const { saidPrices, describePriceProblem } = require('./said-prices.js');

const MOST_FOR_VILLAGER = { gold: 15, others: 3 }; // gold is worth less than bread, wood and people, see docs/balance.md
const TRADE = { least: 3, mostGold: 80, mostOthers: 12 };

function describeProblem(role, change, words = '') {
  const priceProblem = describePriceProblem(words, change);
  if (priceProblem) return priceProblem;
  const hasSaidPrice = saidPrices(words).length > 0;
  const sizes = GOODS.map((key) => Math.abs(change[key]));
  const biggest = Math.max(...sizes);
  const gold = Math.abs(change.gold);
  const otherSizes = GOODS.filter((key) => key !== 'gold').map((key) => Math.abs(change[key]));
  const biggestOther = Math.max(...otherSizes);
  const isWhole = sizes.every(Number.isInteger);
  const isOneGold = Math.abs(change.gold) === 1 && sizes.filter((size) => size > 0).length === 1;
  if (!isWhole) return 'is no whole number';
  if (role === 'funny' && biggest > 0 && !isOneGold) return 'a funny visit changes goods';
  const isMuchForVillager = gold > MOST_FOR_VILLAGER.gold || biggestOther > MOST_FOR_VILLAGER.others;
  if (role === 'villager' && isMuchForVillager) return 'too much for a villager';
  const isSmallTrade = biggest < TRADE.least;
  const isBigTrade = gold > TRADE.mostGold || biggestOther > TRADE.mostOthers;
  if (role === 'trade' && !hasSaidPrice && isSmallTrade) return `a trade below ${TRADE.least}`;
  if (role === 'trade' && !hasSaidPrice && isBigTrade) return 'a trade that is too big';
  return null;
}

function main() {
  const game = loadGame();
  const { GUEST_ROLES: roles, LASTING_SIZES: sizes = {}, DAY_MIX: mix } = game;
  if (!roles) {
    console.log('This game has no roles.js yet.');
    return;
  }
  const visits = listAllRequests(game);
  const ids = new Set(visits.map(({ id }) => id));
  const lines = [];
  ids.forEach((id) => {
    if (!roles[id]) lines.push(`${id}: no role`);
    if (roles[id] === 'lasting' && !sizes[id]) lines.push(`${id}: lasting, but no size`);
  });
  Object.keys(roles).forEach((id) => {
    if (!ids.has(id)) lines.push(`${id}: has a role, but is nobody of the guest book`);
  });
  visits.forEach(({ id, visit, words, change }) => {
    const problem = describeProblem(roles[id], change, words);
    if (problem) lines.push(`${id}, visit ${visit}: ${problem} ${JSON.stringify(change)}`);
  });
  const counts = {};
  Object.values(roles).forEach((role) => { counts[role] = (counts[role] || 0) + 1; });
  console.log('characters', JSON.stringify(counts), 'a day', JSON.stringify(mix));
  console.log(lines.length === 0 ? 'Every visit fits its role.' : lines.join('\n'));
}

main();
