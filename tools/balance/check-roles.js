// node tools/balance/check-roles.js
// Compares every visit with the role of its character: who should change no goods, and whose goods are too small or too big.
// Whoever takes gold may take more than usual, because everybody says or hints at a price, and what they say has to fit what they take.
const { loadGame } = require('./load-game.js');
const { GOODS, listAllRequests } = require('./requests.js');
const { takesSomething, describePriceProblem } = require('./said-prices.js');

const MOST_FOR_VILLAGER = { gold: 30, others: 10 }; // gold is worth less than bread, wood and people
const TRADE = { least: 5, mostGold: 300, mostOthers: 30 };
const MOST_FOR_FUN = 500; // gold; only a big madness

function describeProblem(role, talk, change, words) {
  const priceProblem = describePriceProblem(words, change, talk);
  if (priceProblem) return priceProblem;
  const hasPrice = change.gold < 0;
  const sizes = GOODS.map((key) => Math.abs(change[key]));
  const biggest = Math.max(...sizes);
  const gold = Math.abs(change.gold);
  const otherSizes = GOODS.filter((key) => key !== 'gold').map((key) => Math.abs(change[key]));
  const biggestOther = Math.max(...otherSizes);
  const isWhole = sizes.every(Number.isInteger);
  if (!isWhole) return 'is no whole number';
  if (biggest === 0) return 'changes nothing';
  if (role === 'funny' && gold > MOST_FOR_FUN) return 'too much for a joke';
  const isMuchForVillager = gold > MOST_FOR_VILLAGER.gold || biggestOther > MOST_FOR_VILLAGER.others;
  if (role === 'villager' && isMuchForVillager) return 'too much for a villager';
  const isSmallTrade = biggest < TRADE.least;
  const isBigTrade = gold > TRADE.mostGold || biggestOther > TRADE.mostOthers;
  if (role === 'trade' && !hasPrice && isSmallTrade) return `a trade below ${TRADE.least}`;
  if (role === 'trade' && !hasPrice && isBigTrade) return 'a trade that is too big';
  return null;
}

function main() {
  const game = loadGame();
  const { GUEST_ROLES: roles, PRICE_TALK: talks = {}, LASTING_SIZES: sizes = {}, DAY_MIX: mix } = game;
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
  const payingIds = new Set(visits.filter(({ change }) => takesSomething(change)).map(({ id }) => id));
  Object.keys(talks).forEach((id) => {
    if (!payingIds.has(id)) lines.push(`${id}: is in PRICE_TALK, but never takes anything`);
  });
  visits.forEach(({ id, visit, words, change }) => {
    const problem = describeProblem(roles[id], talks[id], change, words);
    if (problem) lines.push(`${id}, visit ${visit}: ${problem} ${JSON.stringify(change)}`);
  });
  const counts = {};
  Object.values(roles).forEach((role) => { counts[role] = (counts[role] || 0) + 1; });
  console.log('characters', JSON.stringify(counts), 'a day', JSON.stringify(mix));
  console.log(lines.length === 0 ? 'Every visit fits its role.' : lines.join('\n'));
}

main();
