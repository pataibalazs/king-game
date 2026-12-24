// The kinds of players. Each answers with a yes (true) or a no (false).
// A real player does not see the numbers. "greedy" and "careful" know them, so they show the limits, not a normal game.
const { GOODS } = require('./requests.js');

const VALUES = { gold: 1, bread: 1, wood: 1, people: 2 }; // see docs/balance.md
const CAREFUL_RESERVE = 15; // of every good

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
    answer: (change, refusal, stock) => GOODS.every((key) => {
      const cost = -(change[key] || 0);
      return cost <= 0 || stock[key] - cost >= CAREFUL_RESERVE;
    }),
  },
};

module.exports = { PLAYERS, VALUES, CAREFUL_RESERVE, canPay, worthOf };
