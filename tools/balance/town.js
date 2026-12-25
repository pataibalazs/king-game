// The houses of the town: what each level costs, what it brings in a season and when it has paid itself back, and how a king gets
// on who makes them larger whenever there is enough left over.
//   node tools/balance/town.js [kingdoms] [days] [players]      for example: node tools/balance/town.js 20 60 careful,yes
const { openKingdom, play, report } = require('./court.js');

const WORTH = { gold: 1, bread: 2, wood: 2, people: 7, mood: 6 }; // in gold of a hamlet
const SEASON = 6; // days

const worthOf = (change) => Object.entries(change).reduce((sum, [key, amount]) => sum + amount * (WORTH[key] ?? 0), 0);
const tell = (change) => Object.entries(change).map(([key, amount]) => `${amount > 0 ? '+' : ''}${amount} ${key}`).join(', ');

// One row for every house and level: { id, level, price, brings, worth (more than before), days }.
function table(houses) {
  return Object.entries(houses).flatMap(([id, { price, brings }]) => brings.map((all, i) => {
    const worth = worthOf(all) - (i > 0 ? worthOf(brings[i - 1]) : 0);
    return { id, level: i + 1, price: price[i], brings: all, worth, days: worth > 0 ? (worthOf(price[i]) / worth) * SEASON : Infinity };
  }));
}

// Somebody who loves to build: in the evening the cheapest house that can be made larger, if enough is left over.
function builder(keeps) {
  return ({ kingdom, court, run }) => {
    const town = kingdom.part('town');
    const has = kingdom.stockBar.amounts();
    const canSpare = (id) => Object.entries(town.priceOf(id)).every(([key, amount]) => has[key] - amount >= (keeps[key] ?? 0) * court.size);
    const next = Object.keys(run('TOWN_BUILDINGS')).filter((id) => town.obstacle(id) === null && canSpare(id)).sort((one, other) => worthOf(town.priceOf(one)) - worthOf(town.priceOf(other)))[0];
    if (!next) return null;
    kingdom.give(Object.fromEntries(Object.entries(town.priceOf(next)).map(([key, amount]) => [key, -amount])));
    town.raise(next);
    return {};
  };
}

module.exports = { SEASON, WORTH, builder, table, worthOf };
if (require.main === module) {
  const [kingdoms = 12, days = 60, players = 'careful,sensible,yes'] = process.argv.slice(2);
  table(openKingdom(1).run('TOWN_BUILDINGS')).forEach(({ id, level, price, brings, worth, days: until }) => {
    console.log(`${id.padEnd(12)} ${level}   ${tell(price).replaceAll('+', '').padEnd(24)} every season ${tell(brings).padEnd(34)} ${String(worth).padStart(5)} more${until < Infinity ? `, paid back after ${until.toFixed(1)} days` : ''}`);
  });
  players.split(',').forEach((player) => {
    [['only yes and no', undefined], ['who builds', builder({ gold: 60, wood: 5, bread: 15 })]].forEach(([name, goesOut]) => {
      console.log(`\n${name}`);
      report(player, Array.from({ length: Number(kingdoms) }, (_, i) => play(player, i + 1, Number(days), goesOut)));
    });
  });
}
