// node tools/balance/check-roles.js
// Compares every visit with the role of its character: who should change no goods, and whose goods are too small or too big.
const { loadGame } = require('./load-game.js');
const { GOODS, listAllRequests } = require('./requests.js');

const MOST_FOR_VILLAGER = 3;
const TRADE = { least: 3, most: 12 };

function describeProblem(role, change) {
  const sizes = GOODS.map((key) => Math.abs(change[key]));
  const biggest = Math.max(...sizes);
  const isWhole = sizes.every(Number.isInteger);
  const isOneGold = Math.abs(change.gold) === 1 && sizes.filter((size) => size > 0).length === 1;
  if (!isWhole) return 'is no whole number';
  if (role === 'funny' && biggest > 0 && !isOneGold) return 'a funny visit changes goods';
  if (role === 'villager' && biggest > MOST_FOR_VILLAGER) return `more than ${MOST_FOR_VILLAGER} for a villager`;
  if (role === 'trade' && (biggest < TRADE.least || biggest > TRADE.most)) return `a trade outside ${TRADE.least} to ${TRADE.most}`;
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
  visits.forEach(({ id, visit, change }) => {
    const problem = describeProblem(roles[id], change);
    if (problem) lines.push(`${id}, visit ${visit}: ${problem} ${JSON.stringify(change)}`);
  });
  const counts = {};
  Object.values(roles).forEach((role) => { counts[role] = (counts[role] || 0) + 1; });
  console.log('characters', JSON.stringify(counts), 'a day', JSON.stringify(mix));
  console.log(lines.length === 0 ? 'Every visit fits its role.' : lines.join('\n'));
}

main();
