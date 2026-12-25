// Reads the prices that guests say in their requests: "Forty-five gold" and "45 gold" are both 45, "twelve logs" is 12 wood
// and "ten loaves" is 10 bread.
const NUMBER_WORDS = {
  one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14,
  fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90,
};
const PART = `(?:${Object.keys(NUMBER_WORDS).join('|')}|hundred|and|\\d+)`;
const UNITS = { gold: 'gold', bread: 'loaves', wood: 'logs' }; // what stands behind the number

const LEAST_NAMED = 10; // whoever takes so much gold, bread or wood has to say it
const MOST_NAMED = 500;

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

// What is wrong with the price of a request in one good, or null.
function describeProblemWith(good, words, change) {
  const unit = UNITS[good];
  const difference = change[good] ?? 0;
  const taken = Math.max(0, -difference);
  const said = saidAmounts(words, good);
  const isEveryNumberTrue = said.every((price) => price === taken);
  if (!isEveryNumberTrue) return `says ${said.join(' and ')} ${unit}, but takes ${taken}`;
  if (taken > MOST_NAMED) return `takes more than ${MOST_NAMED} ${unit}`;
  if (taken >= LEAST_NAMED && said.length === 0) return `takes ${taken} ${unit} and does not say it`;
  return null;
}

// What is wrong with the prices of a request, or null.
function describePriceProblem(words, change) {
  const goods = Object.keys(UNITS);
  const problems = goods.map((good) => describeProblemWith(good, words, change));
  const found = problems.filter((problem) => problem !== null);
  return found.length > 0 ? found.join(', ') : null;
}

module.exports = { LEAST_NAMED, saidAmounts, saidPrices, describePriceProblem };
