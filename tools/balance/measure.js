// Plays many kingdoms of one kind and adds up what happened. A task: { player, places, option, seeds, days, kingdoms }.
const { GOODS } = require('./requests.js');
const { Kingdom, VALUES } = require('./kingdom.js');
const { PLAYERS } = require('./players.js');
const { OPTIONS } = require('./options.js');

const CHARACTER_DAYS = 30;
const PLACE_FACTS = ['harbour-open', 'harbour-crane', 'harbour-light', 'kitchen-open', 'forest-open', 'inn-open'];
const CHOICES = ['free', 'small', 'dilemma', 'cannot'];

const emptyGoods = () => ({ gold: 0, bread: 0, wood: 0, people: 0 });
const emptyChoices = () => ({ free: 0, small: 0, dilemma: 0, cannot: 0 });

function addTo(sum, change) {
  GOODS.forEach((key) => { sum[key] += change[key]; });
}

class Measure {
  constructor(task) {
    this.task = task;
    this.evenings = Array.from({ length: task.days }, () => ({ gold: [], bread: [], wood: [], people: [] }));
    this.choices = Array.from({ length: task.days }, emptyChoices);
    this.characters = {};
    this.roles = {}; // role -> { visits, choices, goods }: how many come, how hard they are and what a yes changes
    this.openings = Object.fromEntries(PLACE_FACTS.map((fact) => [fact, []])); // the day when a place opened, null when it never did
    this.lasting = { small: 0, big: 0 }; // things that were added to the game for good
    this.firstZero = { gold: [], bread: [], wood: [], people: [] }; // one day for every kingdom, null when it never happened
    this.firstTop = { gold: [], bread: [], wood: [], people: [] }; // the day when the picture can not get richer any more
    this.wantedCost = emptyGoods();
    this.paidCost = emptyGoods();
    this.accepted = 0;
  }

  characterOf(id, name) {
    if (!this.characters[id]) this.characters[id] = { name, times: 0, yes: emptyGoods(), no: emptyGoods(), real: emptyGoods(), gifts: emptyGoods(), accepted: 0 };
    return this.characters[id];
  }

  addRole({ id, role, request, accepted, change, kindOfChoice }, sizes = {}) {
    if (!this.roles[role]) this.roles[role] = { visits: 0, choices: emptyChoices(), goods: emptyGoods() };
    const entry = this.roles[role];
    entry.visits += 1;
    entry.choices[kindOfChoice] += 1;
    addTo(entry.goods, change);
    const size = sizes[id];
    if (accepted && size && request.effect) this.lasting[size] += 1;
  }

  addDecision(decision) {
    const { day, id, request, change, refusal, accepted, differences, kindOfChoice } = decision;
    this.choices[day - 1][kindOfChoice] += 1;
    if (accepted) this.addPayment(change, differences);
    if (day > CHARACTER_DAYS) return;
    const isVillager = request.id === 'villager';
    const name = isVillager ? `Villager: ${request.name.split(' the ')[1]}` : request.name;
    const character = this.characterOf(id, name);
    character.times += 1;
    if (accepted) character.accepted += 1;
    addTo(character.yes, change);
    addTo(character.no, refusal);
    differences.forEach(({ key, difference }) => { character.real[key] += difference; });
  }

  addPayment(change, differences) {
    this.accepted += 1;
    GOODS.forEach((key) => {
      const wanted = change[key];
      if (wanted >= 0) return;
      const paid = differences.find((entry) => entry.key === key);
      this.wantedCost[key] -= wanted;
      this.paidCost[key] -= paid ? paid.difference : 0;
    });
  }

  addGift({ day, id, key }) {
    if (day <= CHARACTER_DAYS) this.characterOf(id, id).gifts[key] += 1;
  }

  playKingdom(game, seed) {
    const { player, places, option, days } = this.task;
    game.useSeed(seed);
    const kingdom = new Kingdom(game, { player: PLAYERS[player], places, rules: OPTIONS[option] });
    const zero = { gold: null, bread: null, wood: null, people: null };
    const top = { gold: null, bread: null, wood: null, people: null };
    const opened = Object.fromEntries(PLACE_FACTS.map((fact) => [fact, null]));
    kingdom.onDecision = (decision) => {
      this.addDecision(decision);
      this.addRole(decision, game.LASTING_SIZES);
      const amounts = kingdom.stock.amounts();
      GOODS.forEach((key) => {
        if (amounts[key] === 0) zero[key] ??= decision.day;
      });
    };
    kingdom.onGift = (gift) => this.addGift(gift);
    for (let day = 1; day <= days; day += 1) {
      if (day > 1) kingdom.startNextDay();
      kingdom.playDay();
      const { facts } = kingdom.audience.storybook;
      PLACE_FACTS.forEach((fact) => {
        if (facts.has(fact)) opened[fact] ??= day;
      });
      const amounts = kingdom.stock.amounts();
      GOODS.forEach((key) => {
        this.evenings[day - 1][key].push(amounts[key]);
        if (amounts[key] === 0) zero[key] ??= day;
        const starts = game.LEVEL_STARTS[key];
        const topStart = starts[starts.length - 1];
        if (amounts[key] >= topStart) top[key] ??= day;
      });
    }
    PLACE_FACTS.forEach((fact) => this.openings[fact].push(opened[fact]));
    GOODS.forEach((key) => {
      this.firstZero[key].push(zero[key]);
      this.firstTop[key].push(top[key]);
    });
  }

  pack() {
    const { evenings, choices, characters, roles, openings, lasting, firstZero, firstTop, wantedCost, paidCost, accepted } = this;
    return { evenings, choices, characters, roles, openings, lasting, firstZero, firstTop, wantedCost, paidCost, accepted };
  }
}

function measure(game, task) {
  const result = new Measure(task);
  for (let i = 0; i < task.kingdoms; i += 1) result.playKingdom(game, task.firstSeed + i);
  return result.pack();
}

module.exports = { measure, GOODS, VALUES, CHOICES, CHARACTER_DAYS };
