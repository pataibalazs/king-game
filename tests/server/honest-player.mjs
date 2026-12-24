// Plays real kingdoms without a page: the game's own guests, amounts, ships and way of saving, and a clock that is moved by
// hand. The player is as greedy as the game allows. The ranking must believe every save of it.
import { createRequire } from 'node:module';
import vm from 'node:vm';

const require = createRequire(import.meta.url);
const { loadGame } = require('../../tools/balance/load-game.js');

const STEP = 0.5; // seconds
const SECOND = 1000;

export function openGame(seed) {
  const game = loadGame();
  game.useSeed(seed);
  Object.assign(game, vm.runInContext('({ packAudience, PLACES, SAVE_VERSION })', game.sandbox));
  return game;
}

export class HonestPlayer {
  // luck: the share of the best result in fishing, at the inn and with the answers; pause: seconds before every answer
  constructor(game, { now, luck = 1, pause = 3, says = () => true }) {
    Object.assign(this, { game, now, luck, pause, says });
    this.stock = new game.StockBar(game.silent);
    this.audience = new game.Audience();
    this.fleet = new game.Fleet(() => this.audience.storybook.facts);
    this.fleet.onGuests = () => this.welcomeGuests();
    this.fleet.onMaster = () => this.stock.apply({ gold: this.fleet.empty() });
    this.queue = game.QUEUE_PLACES.map(() => null);
    this.queue.forEach((_, i) => { this.queue[i] = this.audience.next(this.namesBefore(i)); });
    this.day = 1;
    this.decisions = 0;
    this.morning = this.stock.amounts();
  }

  namesBefore(count) {
    const present = this.queue.slice(0, count);
    return present.map(({ name }) => name);
  }

  isOpen(place) {
    const { fact } = this.game.PLACES[place];
    return this.audience.storybook.facts.has(fact);
  }

  // The game stands open.
  pass(seconds) {
    for (let time = 0; time < seconds; time += STEP) this.fleet.update(STEP);
    this.now += seconds * SECOND;
  }

  // The game is closed, and the ships go on a little.
  stayAway(seconds) {
    this.now += seconds * SECOND;
    const { castle } = this.fleet.catchUp(seconds);
    this.stock.apply({ gold: castle });
  }

  welcomeGuests() {
    const people = this.fleet.guests;
    this.fleet.guests = 0;
    this.stock.apply({ people });
  }

  answerOne() {
    this.pass(this.pause);
    const [request, ...others] = this.queue;
    const accepted = this.says(request, this.game.random);
    this.stock.apply(accepted ? request.change : request.changeIfRefused);
    this.decisions += 1;
    this.audience.record(request, this.day, accepted, this.decisions);
    const present = this.queue.map(({ name }) => name);
    this.queue = [...others, this.audience.next(present)];
  }

  // Buys whatever can be bought, the cheapest things first.
  goShopping() {
    const { fleet, stock, game } = this;
    stock.apply({ gold: fleet.empty() });
    const goods = [];
    if (fleet.nextShip) goods.push({ cost: fleet.nextShip.cost, buy: () => fleet.buyShip() });
    else goods.push({ cost: fleet.festivalCost, buy: () => fleet.holdFestival() });
    Object.keys(game.UPGRADES).forEach((name) => {
      if (!fleet.isAtBest(name)) goods.push({ cost: fleet.costOf(name), buy: () => fleet.improve(name) });
    });
    if (!fleet.hasMaster) goods.push({ cost: game.MASTER_COST, buy: () => { fleet.hasMaster = true; } });
    goods.sort((one, other) => one.cost - other.cost);
    const [cheapest] = goods;
    if (stock.amountOf('gold') < cheapest.cost) return;
    stock.apply({ gold: -cheapest.cost });
    cheapest.buy();
    this.pass(STEP);
    this.goShopping();
  }

  visitPlaces({ buys = true } = {}) {
    const { game, stock, luck } = this;
    if (this.isOpen('inn')) {
      const rewards = game.INN_REWARDS.map(({ people }) => people);
      stock.apply({ people: Math.ceil(Math.max(...rewards) * luck) });
    }
    if (!this.isOpen('harbour')) return;
    const purses = game.CATCHES.map(({ change }) => change?.gold ?? 0);
    stock.apply({ gold: Math.floor(game.WORMS_PER_DAY * luck) * Math.max(...purses) });
    if (buys) this.goShopping();
  }

  playDay(options) {
    const wanted = this.audience.countOf(this.day);
    while (this.decisions < wanted) this.answerOne();
    this.visitPlaces(options);
    this.audience.storybook.takeNews();
    this.day += 1;
    this.decisions = 0;
    this.morning = this.stock.amounts();
    this.stock.apply(this.audience.morningGifts);
  }

  // Exactly what the browser would send, also through JSON.
  save() {
    const { game, day, decisions, morning, stock, audience, queue, fleet } = this;
    const paid = { kitchen: 0, forest: 0, inn: 0 };
    const kingdom = {
      version: game.SAVE_VERSION, savedAt: this.now, day, decisions, morning, stock: stock.amounts(), ...game.packAudience(audience, queue), fleet: fleet.pack(), paid, known: [], shown: [],
    };
    const text = JSON.stringify(kingdom);
    return JSON.parse(text);
  }
}
