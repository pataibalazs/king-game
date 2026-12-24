// Reads the prices that guests say in their requests: "Forty-five gold" and "45 gold" are both 45.
const NUMBER_WORDS = {
  one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14,
  fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90,
};
const PART = `(?:${Object.keys(NUMBER_WORDS).join('|')}|hundred|and|\\d+)`;
const PRICE = new RegExp(`\\b(${PART}(?:[ -]${PART})*) gold\\b`, 'gi');

const LEAST_NAMED = 10; // whoever takes so much gold has to say it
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

// All amounts of gold in a request, in the order in which they are said.
function saidPrices(words) {
  const matches = [...words.matchAll(PRICE)];
  return matches.map((match) => numberFrom(match[1]));
}

// What is wrong with the price of a request, or null.
function describePriceProblem(words, change) {
  const taken = Math.max(0, -(change.gold ?? 0));
  const said = saidPrices(words);
  const isEveryNumberTrue = said.every((price) => price === taken);
  if (!isEveryNumberTrue) return `says ${said.join(' and ')} gold, but takes ${taken}`;
  if (taken > MOST_NAMED) return `takes more than ${MOST_NAMED} gold`;
  if (taken >= LEAST_NAMED && said.length === 0) return `takes ${taken} gold and does not say it`;
  return null;
}

module.exports = { LEAST_NAMED, saidPrices, describePriceProblem };
