// What an evening in the garden, the music room, the workshop and the snail post is worth, for every rank of the kingdom.
//   node tools/balance/evenings.js
// Everybody plays without a plan: he plants what is there, tries things that he has not tried yet and takes any strip of paper.
// He comes to the garden and to the post every third day, because the king goes out to one place in an evening.
const { openKingdom, seeded } = require('./court.js');

const WORTH = { gold: 1, bread: 2, wood: 2, people: 7, happiness: 0 }; // in gold
const RANKS = ['hamlet', 'village', 'town', 'city', 'capital'];
const EVERY = 3; // days
const SUMMER = 8; // the rain of the spring makes every harvest larger
const EVENINGS = 30;

const worthOf = (change) => Object.entries(change).reduce((sum, [key, amount]) => sum + amount * WORTH[key], 0);
const oneOf = (list, random) => list[Math.floor(random() * list.length)];

function open(place, rank) {
  const { kingdom, court } = openKingdom(3);
  court.rank = rank;
  kingdom.game.day = SUMMER;
  kingdom.stockBar.changeTo({ gold: 9000, bread: 3000, wood: 3000, people: 100, happiness: 90 });
  kingdom.learn(`${place}-open`);
  const part = kingdom.part(place);
  part.learned?.(`${place}-open`);
  return { kingdom, part };
}

const PLACES = {
  // The nettles are cleared as soon as he has some gold, and that is counted as well.
  garden(rank, random) {
    const { kingdom, part: garden } = open('garden', rank);
    let worth = 0;
    for (let day = 0; day < EVENINGS * EVERY; day += 1) {
      if (day % EVERY === 0) {
        garden.beds.forEach((bed, i) => {
          if (bed.weed) garden.pullWeed(i);
          if (garden.isRipe(bed) && garden.fitsBasket(bed.kind)) worth += worthOf(garden.harvest(i).gives);
          if (bed.isWild && day > 12 && day % (4 * EVERY) === 0) {
            worth -= garden.clearingPrice;
            garden.clear(i);
          }
          if (!bed.kind && !bed.isWild && !bed.sleeps) {
            const kind = oneOf(garden.box.filter((id) => garden.packetsOf(id) > 0), random);
            worth -= garden.priceOf(kind);
            garden.plant(i, kind);
          }
          while (garden.isThirsty(bed)) garden.drink(i);
        });
      }
      kingdom.game.day += 1;
      garden.newDay(kingdom.game.day);
    }
    return worth / EVENINGS;
  },

  music(rank) {
    const { part: music } = open('music', rank);
    let worth = 0;
    for (let i = 0; i < EVENINGS; i += 1) {
      music.wish = { ...music.newWish(i + 1), isDone: false };
      worth += music.fulfil().gold;
    }
    return worth / EVENINGS;
  },

  workshop(rank, random) {
    const { kingdom, part: workshop } = open('workshop', rank);
    let worth = 0;
    for (let i = 0; i < EVENINGS; i += 1) {
      kingdom.game.day += 1;
      while (workshop.triesLeft > 0) {
        const [one, other] = [0, 1].map(() => oneOf(workshop.things, random));
        const isSold = workshop.freeLeft === 0; // the last try is paid for, so he makes something that he can sell
        const wanted = isSold && Object.keys(workshop.made).length > 0 ? 'known' : 'new';
        if (workshop.resultOf(one, other) !== wanted) continue;
        if (workshop.freeLeft === 0) worth -= workshop.price.wood * WORTH.wood;
        workshop.pull(one, other);
        worth += worthOf(workshop.take(undefined, () => {}).change);
      }
    }
    return worth / EVENINGS;
  },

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
