// The houses of the town square: what each of them costs, what it brings on an evening and when it has paid itself back, and
// how a king gets on who builds them.
//   node tools/balance/square.js [kingdoms] [days] [players]      for example: node tools/balance/square.js 20 60 careful,yes
const { openKingdom, play, report } = require('./court.js');

const WORTH = { gold: 1, bread: 2, wood: 2, people: 7, mood: 6 }; // in gold of a town
const LEVELS = ['plain', 'fine'];
const TOWN = 2; // the rank that may build a square
const EGG = { every: 5, gold: 40 }; // of the fine Goose Hotel

const worthOf = (change) => Object.entries(change).reduce((sum, [key, amount]) => sum + amount * WORTH[key], 0);
const tell = (change) => Object.entries(change).map(([key, amount]) => `${amount > 0 ? '+' : ''}${amount} ${key}`).join(', ');

// One row for every house and level: { id, level, price, brings, worth (more than before), days }. The helpers come home.
function table(plans) {
  return Object.entries(plans).flatMap(([id, { price, fine, brings }]) => LEVELS.map((level, i) => {
    const { people, ...goods } = [price, fine][i];
    const eggs = id === 'geese' && i === 1 ? EGG.gold / EGG.every : 0;
    const worth = worthOf(brings[i]) + eggs - (i > 0 ? worthOf(brings[0]) : 0);
    return { id, level, price: goods, brings: brings[i], eggs, worth, days: worthOf(goods) / worth };
  }));
}

// Somebody who loves to build: whenever there is enough left over he spends the evening on the square. A house that brings
// what he is short of comes first.
function builder(keeps) {
  return ({ kingdom, court }) => {
    const square = kingdom.part('square');
    if (court.rank < TOWN && square.sites.length === 0) return null;
    const has = kingdom.stockBar.amounts();
    const canSpare = (price) => Object.entries(price).every(([key, amount]) => has[key] - amount >= (keeps[key] ?? 0) * court.size);
    const spend = (price, spot) => kingdom.give(Object.fromEntries(Object.entries(price).map(([key, amount]) => [key, -amount])), spot);
    let isOut = false;
    square.ribbons.forEach(({ plot }) => { kingdom.give({ people: square.open(plot) }); isOut = true; });
    if (square.coins > 0 && isOut) kingdom.give({ gold: square.takeCoins() });
    const needs = (id) => { const [plain] = square.plans[id].brings; return Object.entries(plain).reduce((sum, [key, amount]) => sum + (amount * WORTH[key]) / Math.max(1, (has[key === 'mood' ? 'happiness' : key] ?? 1) / 20), 0); };
    const next = [...square.freePlans].sort((one, other) => needs(other) - needs(one)).find((id) => canSpare(square.priceOf(id)));
    const plot = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].find((name) => !square.siteOn(name));
    if (next && plot && square.busySites.length < 2) {
      square.choose(plot, next);
      spend(square.give(plot, square.priceOf(next)));
      isOut = true;
    } else {
      const fine = square.sites.find((site) => square.canBeautify(site) && canSpare(square.finePriceOf(site.id)));
      if (fine) {
        spend(square.finePriceOf(fine.id));
        Object.assign(square.siteOn(fine.plot), { level: 2 });
        square.hasChanged();
        isOut = true;
      }
    }
    return isOut ? {} : null;
  };
}

module.exports = { EGG, WORTH, builder, table };
if (require.main === module) {
  const [kingdoms = 12, days = 60, players = 'careful,sensible,yes'] = process.argv.slice(2);
  table(openKingdom(1).kingdom.part('square').plans).forEach(({ id, level, price, brings, eggs, worth, days: until }) => {
    console.log(`${id.padEnd(12)} ${level}   ${tell(price).replaceAll('+', '').padEnd(18)} every evening ${`${tell(brings)}${eggs ? ` and an egg worth ${eggs}` : ''}`.padEnd(42)} ${String(worth).padStart(3)} gold more, paid back after ${until.toFixed(1)} days`);
  });
  players.split(',').forEach((player) => {
    [['without a square', undefined], ['who builds', builder({ gold: 40, wood: 5 })]].forEach(([name, goesOut]) => {
      console.log(`\n${name}`);
      report(player, Array.from({ length: Number(kingdoms) }, (_, i) => play(player, i + 1, Number(days), goesOut)));
    });
  });
}
