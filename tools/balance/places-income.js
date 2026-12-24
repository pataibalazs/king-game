// What the harbour, the kitchen, the forest and the inn bring, for a king who never leaves the hall (off), who looks in
// now and then (casual) or who plays everything every day (keen). Prices, ships and rewards are the game's own; how well
// somebody plays and how long a day takes are the assumptions below.
const DAY_SECONDS = { perDecision: 13, nightAndMorning: 12 }; // see validate.js for what the game itself needs
const PLACE_SECONDS = { kitchen: 40, forest: 45, inn: 60, harbour: 45 };
const HABITS = {
  off: null,
  casual: { visitChance: 0.4, rollsCaught: 0.6, burntCaught: 0.3, blowGood: 0.7, blowPerfect: 0.2, cardMemory: 0.4, fishQuick: 0.4, wormsUsed: 2, keepsGold: 20, buysMaster: false, holdsFestivals: false },
  keen: { visitChance: 1, rollsCaught: 0.92, burntCaught: 0.05, blowGood: 0.95, blowPerfect: 0.55, cardMemory: 0.85, fishQuick: 0.9, wormsUsed: 6, keepsGold: 0, buysMaster: true, holdsFestivals: true },
};
const PLACE_FACTS = { kitchen: 'kitchen-open', forest: 'forest-open', inn: 'inn-open' };
const PAIRS = 6;
const OLD_SHARE = 1 / 3; // of the points of kitchen and forest, in games without a constant for it

class PlacesIncome {
  constructor(game, habitName, storybook) {
    this.game = game;
    this.habit = HABITS[habitName];
    this.storybook = storybook;
    this.fleet = new game.Fleet(() => storybook.facts);
  }

  isOpen(place) {
    const fact = PLACE_FACTS[place];
    return this.storybook.facts.has(fact);
  }

  // One day away from the hall. "apply" changes the stock and "goldNow" tells how much gold there is.
  playDay(day, decisions, stock) {
    if (!this.habit) return;
    const { game, habit } = this;
    this.fleet.startDay(day); // new worms and rested crews, as in places.js
    let secondsAway = 0;
    ['kitchen', 'forest', 'inn'].forEach((place) => {
      const goesThere = this.isOpen(place) && game.random() < habit.visitChance;
      if (!goesThere) return;
      const reward = this.rewardOf(place);
      stock.apply(reward);
      secondsAway += PLACE_SECONDS[place];
    });
    const goesToHarbour = this.fleet.isOpen && game.random() < habit.visitChance;
    if (goesToHarbour) secondsAway += PLACE_SECONDS.harbour;
    const hallSeconds = decisions * DAY_SECONDS.perDecision + DAY_SECONDS.nightAndMorning;
    this.sail(hallSeconds + secondsAway, stock);
    if (goesToHarbour) this.visitHarbour(stock);
  }

  rewardOf(place) {
    if (place === 'kitchen') return { bread: this.bakeRolls() };
    if (place === 'forest') return { wood: this.chopWood() };
    return { people: this.playCards() };
  }

  // The oven throws its own rolls; only the catching is left to chance.
  bakeRolls() {
    const { game, habit } = this;
    const oven = Object.create(game.KitchenPlace.prototype);
    Object.assign(oven, { left: game.KITCHEN_ROUND, untilGolden: 4, untilRoll: 0.5, lastTarget: game.OVEN.x, rolls: [], scatter() {} });
    while (oven.left > 0.9) {
      oven.left -= oven.untilRoll;
      if (oven.left > 0.9) oven.throwRoll();
    }
    let points = 0;
    oven.rolls.forEach(({ kind }) => {
      const chance = kind === 'burnt' ? habit.burntCaught : habit.rollsCaught;
      const isCaught = game.random() < chance;
      const worth = game.ROLL_KINDS[kind].points;
      if (isCaught) points = Math.max(0, points + worth);
    });
    return Math.ceil(points * (game.KITCHEN_SHARE ?? OLD_SHARE));
  }

  chopWood() {
    const { game, habit } = this;
    let points = 0;
    for (let swing = 0; swing < game.FOREST_SWINGS; swing += 1) {
      const isGood = game.random() < habit.blowGood;
      const isPerfect = isGood && game.random() < habit.blowPerfect;
      if (isGood) points += game.WOOD_FOR_BLOW;
      if (isPerfect) points += game.WOOD_FOR_BLOW;
    }
    return Math.ceil(points * (game.FOREST_SHARE ?? OLD_SHARE));
  }

  // A turn finds a pair when the player remembers it, or by luck.
  playCards() {
    const { game, habit } = this;
    let left = PAIRS;
    let turns = 0;
    while (left > 0) {
      const luck = 1 / (left * 2 - 1);
      const chance = Math.max(luck, habit.cardMemory);
      turns += 1;
      if (game.random() < chance) left -= 1;
    }
    const reward = game.INN_REWARDS.find((entry) => turns <= entry.turns);
    return reward.people;
  }

  // The ships of the real fleet. The harbour master brings the chest to the castle.
  sail(seconds, stock) {
    const { fleet } = this;
    fleet.onMaster = () => stock.apply({ gold: fleet.empty() });
    fleet.onGuests = () => {
      stock.apply({ people: fleet.guests });
      fleet.guests = 0;
    };
    const step = 1;
    for (let time = 0; time < seconds; time += step) fleet.update(step);
  }

  visitHarbour(stock) {
    const { fleet } = this;
    stock.apply({ gold: fleet.empty() });
    this.goFishing(stock);
    this.goShopping(stock);
  }

  goFishing(stock) {
    const { game, habit, fleet } = this;
    const worms = Math.min(habit.wormsUsed, fleet.worms);
    for (let i = 0; i < worms; i += 1) {
      fleet.worms -= 1;
      const isQuick = game.random() < habit.fishQuick;
      const lowest = isQuick ? game.CATCHES[0].chance : 0;
      let luck = lowest + game.random() * (1 - lowest);
      const prize = game.CATCHES.find(({ chance }) => {
        luck -= chance;
        return luck < 0;
      }) || game.CATCHES[1];
      if (prize.change) stock.apply(prize.change);
    }
  }

  // Ships first, then the cheapest upgrade, the master and the festivals, as long as there is gold.
  goShopping(stock) {
    const { habit, game } = this;
    const keptByShop = game.KEPT_FOR_KING ?? 0; // the shop refuses to take the last coins
    const reserve = Math.max(habit.keepsGold, keptByShop);
    for (let i = 0; i < 20; i += 1) {
      const deal = this.nextDeal();
      if (!deal) return;
      const goldLeft = stock.amountOf('gold') - deal.cost;
      if (goldLeft < reserve) return;
      stock.apply({ gold: -deal.cost });
      deal.buy();
    }
  }

  nextDeal() {
    const { game, habit, fleet } = this;
    if (fleet.nextShip) return { cost: fleet.nextShip.cost, buy: () => fleet.buyShip() };
    const open = Object.keys(game.UPGRADES).filter((name) => !fleet.isAtBest(name));
    open.sort((one, other) => fleet.costOf(one) - fleet.costOf(other));
    if (open.length > 0) {
      const [cheapest] = open;
      return { cost: fleet.costOf(cheapest), buy: () => fleet.improve(cheapest) };
    }
    if (habit.buysMaster && !fleet.hasMaster) return { cost: game.MASTER_COST, buy: () => { fleet.hasMaster = true; } };
    if (habit.holdsFestivals && fleet.guests === 0) return { cost: fleet.festivalCost, buy: () => fleet.holdFestival() };
    return null;
  }
}

module.exports = { PlacesIncome, HABITS, DAY_SECONDS };
