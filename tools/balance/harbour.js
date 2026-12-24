// node tools/balance/harbour.js [kingdoms] [option]
// Compares the gold of the harbour with the gold of the hall, and counts how often a kingdom has no gold left.
// GAME_FOLDER=<other copy of the game> measures that copy instead, for example the game before a change.
const { loadGame } = require('./load-game.js');
const { Kingdom } = require('./kingdom.js');
const { PLAYERS } = require('./players.js');
const { OPTIONS } = require('./options.js');
const { PlacesIncome, HABITS, DAY_SECONDS } = require('./places-income.js');

const DAYS = 60;
const PARTS = [[1, 30], [31, 60]];
const DAYS_A_SITTING = 10; // then the player goes to sleep, and the ships sail on without him
const NIGHT = 8 * 60 * 60; // seconds
const SHOWN_PLAYERS = ['yes', 'random', 'careful'];
const DAY_LENGTH = 7 * DAY_SECONDS.perDecision + DAY_SECONDS.nightAndMorning; // seconds

const goldOf = (stock) => stock.amountOf('gold');

// Notes where the gold came from. "harbour" is what the ships and the purses brought, "shop" what was paid there.
class MeasuredPlaces extends PlacesIncome {
  constructor(...parts) {
    super(...parts);
    this.gold = { harbour: 0, shop: 0 };
  }

  measure(stock, name, run) {
    const before = goldOf(stock);
    run();
    const difference = goldOf(stock) - before;
    this.gold[name] += difference;
  }

  sail(seconds, stock) {
    this.measure(stock, 'harbour', () => super.sail(seconds, stock));
  }

  visitHarbour(stock) {
    const inChest = this.fleet.gold;
    super.visitHarbour(stock);
    this.gold.harbour += inChest;
  }

  goFishing(stock) {
    this.measure(stock, 'harbour', () => super.goFishing(stock));
  }

  goShopping(stock) {
    this.measure(stock, 'shop', () => super.goShopping(stock));
  }

  sleep(stock) {
    const { castle } = this.fleet.catchUp(NIGHT);
    stock.apply({ gold: castle });
    this.gold.harbour += castle;
  }
}

const emptyPart = () => ({ hall: 0, harbour: 0, shop: 0, paid: 0, poorEvenings: 0, wasPoor: 0, unpaid: 0, evening: 0 });

function playKingdom(game, setting, seed, parts) {
  game.useSeed(seed);
  const kingdom = new Kingdom(game, { player: PLAYERS[setting.player], rules: OPTIONS[setting.option] });
  const places = new MeasuredPlaces(game, setting.places, kingdom.audience.storybook);
  kingdom.places = places;
  let hall = 0;
  let paid = 0;
  let unpaid = 0;
  kingdom.onDecision = ({ differences, accepted, kindOfChoice }) => {
    const gold = differences.find(({ key }) => key === 'gold');
    const difference = gold ? gold.difference : 0;
    if (difference > 0) hall += difference;
    else paid -= difference;
    if (accepted && kindOfChoice === 'cannot') unpaid += 1;
  };
  kingdom.onGift = ({ key }) => {
    if (key === 'gold') hall += 1;
  };
  PARTS.forEach(([firstDay, lastDay], i) => {
    const part = parts[i];
    let poorEvenings = 0;
    for (let day = firstDay; day <= lastDay; day += 1) {
      if (day > 1) kingdom.startNextDay();
      kingdom.playDay();
      if (setting.places !== 'off' && day % DAYS_A_SITTING === 0) places.sleep(kingdom.stock);
      if (goldOf(kingdom.stock) === 0) poorEvenings += 1;
    }
    part.hall += hall;
    part.paid += paid;
    part.unpaid += unpaid;
    part.harbour += places.gold.harbour;
    part.shop -= places.gold.shop;
    part.poorEvenings += poorEvenings;
    part.wasPoor += poorEvenings > 0 ? 1 : 0;
    part.evening += goldOf(kingdom.stock);
    hall = 0;
    paid = 0;
    unpaid = 0;
    places.gold = { harbour: 0, shop: 0 };
  });
  return places.fleet;
}

function measureSetting(game, setting, kingdoms) {
  const parts = PARTS.map(emptyPart);
  let ships = 0;
  let levels = 0;
  for (let seed = 1; seed <= kingdoms; seed += 1) {
    const fleet = playKingdom(game, setting, seed, parts);
    ships += fleet.isOpen ? fleet.ships.length : 0;
    levels += Object.values(fleet.levels).reduce((sum, level) => sum + level, 0);
  }
  return parts.map((part, i) => {
    const [firstDay, lastDay] = PARTS[i];
    const days = (lastDay - firstDay + 1) * kingdoms;
    const aDay = (amount) => (amount / days).toFixed(1);
    const percent = (share) => `${Math.round(share * 100)}%`;
    const isLast = i === PARTS.length - 1;
    return {
      player: setting.player, places: setting.places, days: `${firstDay}-${lastDay}`,
      'hall gold/day': aDay(part.hall), 'harbour gold/day': aDay(part.harbour), 'paid in hall/day': aDay(part.paid), 'spent in shop/day': aDay(part.shop),
      'hall gold/hour': Math.round((part.hall / days / DAY_LENGTH) * 3600),
      'no gold at all once': percent(part.wasPoor / kingdoms), 'evenings without gold': `${((part.poorEvenings / days) * 100).toFixed(1)}%`,
      'cannot pay/day': (part.unpaid / days).toFixed(2), 'gold at the end': Math.round(part.evening / kingdoms),
      'ships, levels': isLast ? `${(ships / kingdoms).toFixed(1)}, ${(levels / kingdoms).toFixed(1)}` : '',
    };
  });
}

function main() {
  const [, , kingdomsText = '500', option = 'now'] = process.argv;
  const game = loadGame();
  const rows = SHOWN_PLAYERS.flatMap((player) => Object.keys(HABITS).flatMap((places) => {
    const setting = { player, places, option };
    return measureSetting(game, setting, Number(kingdomsText));
  }));
  console.table(rows);
}

main();
