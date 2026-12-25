// What an evening in the snail post is worth, for every rank of the kingdom.
//   node tools/balance/evenings.js
// The king plays without a plan and takes any strip of paper. He comes every third day, because he goes out to one place in
// an evening.
const { openKingdom, seeded } = require('./court.js');

const WORTH = { gold: 1, bread: 2, wood: 2, people: 7, happiness: 0 }; // in gold
const RANKS = ['hamlet', 'village', 'town', 'city', 'capital'];
const EVERY = 3; // days
const DAY = 8;
const EVENINGS = 30;

const worthOf = (change) => Object.entries(change).reduce((sum, [key, amount]) => sum + amount * WORTH[key], 0);

function open(place, rank) {
  const { kingdom, court } = openKingdom(3);
  court.rank = rank;
  kingdom.game.day = DAY;
  kingdom.stockBar.changeTo({ gold: 9000, bread: 3000, wood: 3000, people: 100, happiness: 90 });
  kingdom.learn(`${place}-open`);
  const part = kingdom.part(place);
  part.learned?.(`${place}-open`);
  return { kingdom, part };
}

const PLACES = {
  post(rank, random) {
    const { kingdom, part: post } = open('post', rank);
    let worth = 0;
    for (let i = 0; i < EVENINGS; i += 1) {
      for (let day = 0; day < EVERY; day += 1) {
        kingdom.game.day += 1;
        post.deliver();
      }
      [...post.back].forEach((letter) => { worth += worthOf(post.open(letter).change); });
      while (post.inbox.length > 0 && post.freeSnail >= 0) {
        post.draft = { id: post.inbox[0], picks: [0, 1, 2].map(() => Math.floor(random() * 3)) };
        worth -= post.price;
        post.send('good');
      }
    }
    return worth / EVENINGS;
  },
};

module.exports = { PLACES, WORTH };
if (require.main === module) {
  console.log(`${''.padEnd(10)}${RANKS.map((name) => name.padStart(9)).join('')}`);
  Object.entries(PLACES).forEach(([place, playIn]) => {
    console.log(`${place.padEnd(10)}${RANKS.map((_, rank) => playIn(rank, seeded(5)).toFixed(0).padStart(9)).join('')}`);
  });
}
