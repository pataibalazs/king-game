// What the simulator needs to know about debts, taxes and happiness. The rules themselves stand in src/realm-rules.js.
const { GOODS } = require('./requests.js');

const FELT_SHARE = 0.1; // a price is felt when it takes at least so much of what the king has of that good

const hasRealm = (game) => game.changeOfAnswer !== undefined; // older games have no debts

function possibleAnswers(game, request, amounts) {
  const missingGood = game.missingGoodFor(request.change, amounts);
  return { canAccept: missingGood === undefined, canRefuse: !request.isForced };
}

// free: a yes costs nothing. small: the price is hardly felt. dilemma: both answers hurt, because the price is felt or leads
// into debt, and a no often makes somebody unhappy. cannot: a yes is blocked. forced: the king has no choice.
function judgeInRealm({ change, before, canAccept, canRefuse, request }) {
  if (!canRefuse) return 'forced';
  if (!canAccept) return 'cannot';
  if (request.id === 'tax-collector') return 'dilemma'; // gold against happiness
  const costs = GOODS.filter((key) => change[key] < 0);
  if (costs.length === 0) return 'free';
  const isFelt = costs.some((key) => {
    const left = before[key] + change[key];
    return left < 0 || -change[key] >= before[key] * FELT_SHARE;
  });
  return isFelt ? 'dilemma' : 'small';
}

const PIECES_KEPT = 30; // a king who thinks buys until he has so many of them ...
const GOLD_KEPT = 20; // ... and has so much gold left

// The request of somebody who sells pieces, with the number that a king who thinks would ask for.
function withUsefulPieces(game, request, amounts) {
  if (!request.sells) return request;
  const { good, price } = request.sells;
  const missing = PIECES_KEPT - amounts[good];
  const payable = Math.floor((amounts.gold - GOLD_KEPT) / price);
  const most = game.mostPiecesOf(request, amounts);
  const wanted = Math.min(missing, payable, most);
  return game.withPieces(request, Math.max(1, wanted));
}

module.exports = { hasRealm, withUsefulPieces, possibleAnswers, judgeInRealm };
