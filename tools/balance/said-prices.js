// Compares what guests say about their price with what they really take. PRICE_TALK in src/quests/roles.js knows who says the exact number
// ("Forty-five gold" and "45 gold" are both 45, "twelve logs" is 12 wood and "ten loaves" is 10 bread) and who only hints, see price-hints.js.
const { sizeOf, hintsIn } = require('./price-hints.js');

const NUMBER_WORDS = {
  one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14,
  fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90,
};
const PART = `(?:${Object.keys(NUMBER_WORDS).join('|')}|hundred|and|\\d+)`;
const UNITS = { gold: 'gold', bread: 'loaves', wood: 'logs' }; // what stands behind the number
const GOODS = Object.keys(UNITS);
const COUNTED_THINGS = 'gold|coins?|pennies|purses?|bags?|chests?|loaves|loaf|bread|baskets?|logs?|wood|planks?|boards?|sticks?|carts?|cartloads?';
const COUNTED_PRICE = new RegExp(`\\b(?:${Object.keys(NUMBER_WORDS).join('|')}|hundred|\\d+)(?: \\w+)? (?:${COUNTED_THINGS})\\b`, 'i'); // "ten gold", "two full purses"

const MOST_TAKEN = 500;

function numberFrom(text) {
  const parts = text.toLowerCase().split(/[ -]/);
  let number = 0;
  parts.forEach((part) => {
    if (part === 'and') return;
    if (part === 'hundred') number *= 100;
    else number += NUMBER_WORDS[part] ?? Number(part);
  });
  return number;
}

// All amounts of one good in a request, in the order in which they are said.
function saidAmounts(words, good) {
  const unit = UNITS[good];
  const amount = new RegExp(`\\b(${PART}(?:[ -]${PART})*) ${unit}\\b`, 'gi');
  const matches = [...words.matchAll(amount)];
  return matches.map((match) => numberFrom(match[1]));
}

const saidPrices = (words) => saidAmounts(words, 'gold');

function takenOf(change, good) {
  const difference = change[good] ?? 0;
  return Math.max(0, -difference);
}

const takesSomething = (change) => GOODS.some((good) => takenOf(change, good) > 0);

// What is wrong with the numbers that somebody says about one good, or null.
function describeNumberProblem(good, words, taken) {
  const unit = UNITS[good];
  const said = saidAmounts(words, good);
  const isEveryNumberTrue = said.every((price) => price === taken);
  if (!isEveryNumberTrue) return `says ${said.join(' and ')} ${unit}, but takes ${taken}`;
  if (taken > 0 && said.length === 0) return `takes ${taken} ${unit} and does not say it`;
  return null;
}

// What is wrong with the hints that somebody gives about one good, or null.
function describeHintProblem(good, words, taken) {
  const hints = hintsIn(words, good);
  const names = hints.map(({ hint, size }) => `"${hint}" (${size})`);
  if (taken === 0) return hints.length > 0 ? `hints at ${good} with ${names.join(' and ')}, but takes none` : null;
  if (hints.length === 0) return `takes ${taken} ${good} without a hint`;
  const size = sizeOf(good, taken);
  const isEveryHintTrue = hints.every((hint) => hint.size === size);
  return isEveryHintTrue ? null : `hints at ${good} with ${names.join(' and ')}, but ${taken} is ${size}`;
}

function describeProblemOfHinter(words, change) {
  const isReadable = /[a-z]/i.test(words); // nobody understands the black shape, so nobody can be misled by it
  if (!isReadable) return null;
  const [countedPrice] = words.match(COUNTED_PRICE) ?? [];
  if (countedPrice) return `only hints at prices, but says "${countedPrice}"`;
  const problems = GOODS.map((good) => describeHintProblem(good, words, takenOf(change, good)));
  const found = problems.filter((problem) => problem !== null);
  return found.length > 0 ? found.join(', ') : null;
}

function describeProblemOfSayer(words, change) {
  const problems = GOODS.map((good) => describeNumberProblem(good, words, takenOf(change, good)));
  const found = problems.filter((problem) => problem !== null);
  return found.length > 0 ? found.join(', ') : null;
}

// What is wrong with the way in which a request talks about its price, or null. talk is the entry of the guest in PRICE_TALK.
function describePriceProblem(words, change, talk) {
  const expensive = GOODS.find((good) => takenOf(change, good) > MOST_TAKEN);
  if (expensive) return `takes more than ${MOST_TAKEN} ${expensive}`;
  if (!talk && takesSomething(change)) return 'takes something, but is not in PRICE_TALK';
  return talk === 'hints' ? describeProblemOfHinter(words, change) : describeProblemOfSayer(words, change);
}

module.exports = { saidAmounts, saidPrices, takesSomething, describePriceProblem };
