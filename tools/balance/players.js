// The kinds of players. Each answers with a yes (true) or a no (false).
// A real player does not see the numbers. "greedy" and "careful" know them, so they show the limits, not a normal game.
const { GOODS } = require('./requests.js');

const VALUES = { gold: 1, bread: 1, wood: 1, people: 2 }; // see docs/balance.md
const CAREFUL_RESERVE = { gold: 50, bread: 10, wood: 10, people: 5 };

function canPay(change, stock) {
  return GOODS.every((key) => stock[key] + (change[key] || 0) >= 0);
}

// What a change is really worth: nobody can pay more than he has.
function worthOf(change, stock) {
  let worth = 0;
  GOODS.forEach((key) => {
    const wanted = change[key] || 0;
    const real = Math.max(-stock[key], wanted);
    worth += real * VALUES[key];
  });
  return worth;
}

const hasInHand = (change, stock, kept = {}) => GOODS.every((key) => {
  const cost = -(change[key] || 0);
  return cost <= 0 || stock[key] - cost >= (kept[key] ?? 0);
});

// Only in games with debts and happiness. "context" is { request, role, mood }.
const BIG_PRICE = 100; // gold
const SENSIBLE = { mostDebt: -100, savesFrom: 50, taxesFrom: -60 };
const HELP_LIMITS = { gold: SENSIBLE.mostDebt, bread: -10, wood: -20, people: 0 }; // nobody goes hungry without wood
const isBig = (change) => -change.gold >= BIG_PRICE;
const isDeepInDebt = (stock) => stock.gold <= SENSIBLE.mostDebt; // then even somebody who loves his people lets the taxes come

// A small debt is fine when it brings something that is missing, or when the people need a yes.
const isHelpInTrouble = (change, stock, role, mood) => {
  const bringsMissing = GOODS.some((key) => stock[key] < 0 && change[key] > 0);
  const calmsPeople = mood !== 'calm' && role === 'villager';
  const isBearable = GOODS.every((key) => {
    const left = stock[key] + change[key];
    return change[key] >= 0 || left >= HELP_LIMITS[key];
  });
  return isBearable && (bringsMissing || calmsPeople);
};

// Somebody who thinks a little: he pays what he has, makes debts only for something big that he can pay back, and looks
// after the people as soon as they grumble.
function sensibleAnswer(change, refusal, stock, random, { request, role, mood }) {
  if (request.isIll || request.mission?.isOpen) return false; // a fifth of the people would die, or all of them would be unhappy for ever
  if (request.id === 'angry-villagers') return true;
  if (request.id === 'tax-collector') return isDeepInDebt(stock) || (mood === 'calm' && stock.gold <= SENSIBLE.taxesFrom);
  const isFree = GOODS.every((key) => change[key] >= 0);
  if (isFree) return true;
  if (isBig(change)) {
    const goldLeft = stock.gold + change.gold;
    const isCalm = mood === 'calm';
    const hasOthers = hasInHand({ ...change, gold: 0 }, stock);
    return isCalm && hasOthers && stock.gold >= 0 && goldLeft >= SENSIBLE.mostDebt;
  }
  if (isHelpInTrouble(change, stock, role, mood)) return true;
  if (role === 'villager') return hasInHand(change, stock);
  const isPoor = stock.gold < SENSIBLE.savesFrom && change.gold < 0;
  return !isPoor && hasInHand(change, stock);
}

// The same king, but he waits for something huge: he only pays small prices in the meantime, and lets things of 100 to 250 gold go.
const SAVER = { hugePrice: 300, mostDebt: -150, smallShare: 0.15 };
function saverAnswer(change, refusal, stock, random, context) {
  const price = -change.gold;
  const isGuest = context.role !== undefined;
  const isHuge = price >= SAVER.hugePrice;
  const isTooMuch = isGuest && !isHuge && price > stock.gold * SAVER.smallShare;
  const isNeeded = context.mood !== 'calm' && context.role === 'villager';
  if (isTooMuch && !isNeeded) return false;
  if (isHuge) return context.mood === 'calm' && stock.gold - price >= SAVER.mostDebt;
  return sensibleAnswer(change, refusal, stock, random, context);
}

// Never a debt, and always something kept back. Only when the people grumble he gives villagers what is there.
function carefulAnswer(change, refusal, stock, random, { request, role, mood } = {}) {
  if (request?.isIll || request?.mission?.isOpen) return false;
  if (request?.id === 'angry-villagers') return true;
  if (request?.id === 'tax-collector') return isDeepInDebt(stock);
  if (mood !== undefined && isHelpInTrouble(change, stock, role, mood)) return true;
  const isGrumbling = mood !== undefined && mood !== 'calm';
  const kept = isGrumbling && role === 'villager' ? {} : CAREFUL_RESERVE;
  return hasInHand(change, stock, kept);
}

const PLAYERS = {
  yes: { label: 'Mindenre igent mond', answer: () => true },
  no: { label: 'Mindenre nemet mond', answer: () => false },
  random: { label: 'Véletlenszerűen dönt', answer: (change, refusal, stock, random) => random() < 0.5 },
  kind: { label: 'Kedves: igent mond, ha ki tudja fizetni', answer: (change, refusal, stock) => canPay(change, stock) },
  greedy: {
    label: 'Kapzsi: csak azt fogadja el, ami megéri',
    answer: (change, refusal, stock) => worthOf(change, stock) > worthOf(refusal, stock),
  },
  careful: {
    label: 'Óvatos: mindig hagy tartalékot',
    answer: carefulAnswer,
  },
};

// For games with debts and happiness only, so run.js does not play him in the others.
const REALM_PLAYERS = { ...PLAYERS, sensible: { label: 'Gondolkodik egy kicsit', answer: sensibleAnswer }, saver: { label: 'Nagy dologra gyűjt', answer: saverAnswer } };

module.exports = { PLAYERS, REALM_PLAYERS, VALUES, CAREFUL_RESERVE, canPay, worthOf };
