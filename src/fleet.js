// The harbour's business: ships sail out, come back with gold and fill a chest. It goes on all the time, also while
// the king is in the throne room, and for some hours while the game is closed. How it looks is in harbour.js.
// The numbers are small, because the hall brings about 12 gold a minute and the king's throne shows every coin: the first
// boat earns 3 gold a minute, a whole fleet about 60. There is something new to buy every two to four minutes, for an hour.
const TRIP = { shortest: 10, dock: { share: 0.25, least: 2.6, most: 13 }, leg: { share: 0.26, least: 2.6, most: 5.2 } }; // seconds, and shares of a trip
const AWAY = { full: 10 * 60, most: 8 * 60 * 60, lazy: 0.055 }; // seconds while the game is closed: after the full ones the crews take it easy
const MASTER_EVERY = 60; // seconds between two walks to the castle
const WORMS_PER_DAY = 6;
const CHEST_ROOMS = [10, 20, 35, 50, 75];
const UPGRADES = {
  sails: { title: 'Better sails', cost: 65, growth: 1.3, most: 4, effect: 0.94 }, // time of a trip
  hold: { title: 'Bigger holds', cost: 55, growth: 1.35, most: 4, effect: 0.1 }, // more cargo
  chest: { title: 'Bigger chest', cost: 55, growth: 1.3, most: 4 }, // more room
};
const MASTER_COST = 120;
const LIGHT_EFFECT = 0.85; // time of a trip with a lighthouse
const CRANE_EFFECT = 1.5; // cargo with a crane
const FAIR_WIND = 2; // how much faster the ships are in it, see presents.js
const FESTIVAL = { cost: 120, growth: 1.25, people: 15, morePeople: 3 }; // every one costs more, and brings more people
const inFives = (amount) => Math.round(amount / 5) * 5; // for prices

class Fleet {
  constructor(facts) {
    this.facts = facts; // a function that returns what has happened in the stories
    this.ships = [{ kind: SHIP_KINDS[0], time: 0 }];
    this.levels = { sails: 0, hold: 0, chest: 0 };
    this.hasMaster = false;
    this.gold = 0; // in the chest
    this.carried = 0; // in the harbour master's sack
    this.worms = WORMS_PER_DAY;
    this.wormDay = 0;
    this.isHookOut = false; // one worm is in the water, and only the end of the throw uses it up
    this.caught = {}; // how often everything of catches.js was pulled out
    this.letters = 0; // how many bottles were opened
    this.hasGoldenRod = false; // for the king who has found everything
    this.festivals = 0; // how many there were
    this.brought = 0; // all the gold that the ships have ever brought
    this.guests = 0; // people who came to a festival and are not in the town yet
    this.wind = 0; // seconds of a fair wind that are left
    this.masterTime = 0;
    this.onHome = null; // (ship, amount) when a ship is back
    this.onMaster = null; // when it is time to carry the gold to the castle
    this.onGuests = null; // while guests wait for the way to the town
  }

  get isOpen() {
    return this.facts().has('harbour-open');
  }

  get hasCrane() {
    return this.facts().has('harbour-crane');
  }

  get hasLight() {
    return this.facts().has('harbour-light');
  }

  get room() {
    return CHEST_ROOMS[this.levels.chest];
  }

  get isFull() {
    return this.gold >= this.room;
  }

  get nextShip() {
    return SHIP_KINDS[this.ships.length];
  }

  tripOf(kind) {
    return Math.max(TRIP.shortest, kind.seconds * UPGRADES.sails.effect ** this.levels.sails * (this.hasLight ? LIGHT_EFFECT : 1));
  }

  // When the parts of a trip begin and how long they take: at the quay, on the way out, far away, on the way home.
  partsOf(kind) {
    const trip = this.tripOf(kind);
    const [dock, leg] = [TRIP.dock, TRIP.leg].map(({ share, least, most }) => clamp(trip * share, least, most));
    return { dock: [0, dock], out: [dock, leg], far: [dock + leg, trip - dock - leg * 2], home: [trip - leg, leg] };
  }

  // Where a ship is now: { part, since, share } of that part, and in how many seconds it is back.
  whereIs({ kind, time }) {
    const [part, [start, length]] = Object.entries(this.partsOf(kind)).findLast(([, [from]]) => time >= from);
    return { part, since: time - start, length, share: clamp((time - start) / length, 0, 1), left: this.tripOf(kind) - time };
  }

  // Not always whole coins, see unload().
  cargoOf(kind) {
    return bonuses.amount('ships', kind.cargo * (1 + UPGRADES.hold.effect * this.levels.hold) * (this.hasCrane ? CRANE_EFFECT : 1));
  }

  // Whole coins from some trips; what is left of a coin comes with the next ones.
  unload(ship, trips = 1) {
    const cargo = this.cargoOf(ship.kind) * trips + (ship.rest || 0);
    const amount = Math.floor(cargo + 1e-6);
    ship.rest = cargo - amount;
    return amount;
  }

  get goldPerMinute() {
    const perMinute = this.wind > 0 ? 60 * FAIR_WIND : 60;
    return this.ships.reduce((sum, { kind }) => sum + (this.cargoOf(kind) / this.tripOf(kind)) * perMinute, 0);
  }

  // The same with one more step of an upgrade.
  paceWith(upgrade) {
    this.levels[upgrade] += 1;
    const pace = this.goldPerMinute;
    this.levels[upgrade] -= 1;
    return pace;
  }

  costOf(upgrade) {
    const { cost, growth } = UPGRADES[upgrade];
    return inFives(cost * growth ** this.levels[upgrade]);
  }

  isAtBest(upgrade) {
    return this.levels[upgrade] >= UPGRADES[upgrade].most;
  }

  buyShip() {
    const kind = this.nextShip;
    this.ships.push({ kind, time: this.partsOf(kind).home[0], isNew: true }); // it comes in from the sea
    return kind;
  }

  get festivalCost() {
    return inFives(FESTIVAL.cost * FESTIVAL.growth ** this.festivals);
  }

  get festivalPeople() {
    return FESTIVAL.people + FESTIVAL.morePeople * this.festivals;
  }

  holdFestival() {
    this.guests += this.festivalPeople;
    this.festivals += 1;
  }

  // With better sails the trips are shorter, but every ship stays where it is.
  improve(upgrade) {
    const places = this.ships.map((ship) => this.whereIs(ship));
    this.levels[upgrade] += 1;
    this.ships.forEach((ship, i) => {
      const [start, length] = this.partsOf(ship.kind)[places[i].part];
      ship.time = start + length * places[i].share;
    });
  }

  put(amount) {
    const before = this.gold;
    this.gold = Math.max(before, Math.min(this.room, before + amount));
    this.brought += this.gold - before;
    return this.gold - before;
  }

  empty() {
    const { gold } = this;
    this.gold = 0;
    return gold;
  }

  update(delta) {
    if (!this.isOpen) return;
    const sailed = delta * (this.wind > 0 ? FAIR_WIND : 1);
    this.wind = Math.max(0, this.wind - delta);
    this.ships.forEach((ship) => {
      ship.time += sailed;
      const trip = this.tripOf(ship.kind);
      if (ship.time < trip) return;
      ship.time %= trip;
      const amount = ship.isNew ? 0 : this.put(this.unload(ship));
      this.onHome?.(ship, amount);
      ship.isNew = false;
    });
    if (this.guests > 0) this.onGuests?.();
    if (!this.hasMaster) return;
    this.masterTime += delta;
    if (this.masterTime < MASTER_EVERY || this.gold === 0) return;
    this.masterTime = 0;
    this.onMaster?.();
  }

  // New worms every morning. Those that the king has saved up do not run away.
  startDay(day) {
    if (this.wormDay === day) return;
    this.wormDay = day;
    const dug = WORMS_PER_DAY + (this.hasGoldenRod ? GOLDEN_ROD.worms : 0) + (this.facts().has('ship-in-bottle') ? 1 : 0); // the crew in the bottle pays with a worm
    this.worms = Math.max(this.worms, bonuses.amount('worms', dug));
  }

  // ---- what was fished out. Returns whether it is something new.
  keepCatch({ id }, { worms, letter }) {
    const isNew = !this.caught[id];
    this.caught[id] = (this.caught[id] || 0) + 1;
    this.worms += worms;
    if (letter) this.letters += 1;
    return isNew;
  }

  get found() {
    return CATCHES.filter(({ id }) => this.caught[id]).length;
  }

  get hasFoundAll() {
    return this.found === CATCHES.length;
  }

  // What came in while the game was closed: { chest, castle }. Only the harbour master carries gold to the castle, and as
  // always only a full chest on each of his walks.
  catchUp(seconds) {
    if (!this.isOpen) return { chest: 0, castle: 0 };
    const away = clamp(seconds, 0, AWAY.full) + clamp(seconds - AWAY.full, 0, AWAY.most - AWAY.full) * AWAY.lazy;
    const brought = this.ships.reduce((sum, ship) => {
      const time = ship.time + away;
      const trip = this.tripOf(ship.kind);
      const rounds = Math.floor(time / trip) - (ship.isNew ? 1 : 0); // a new ship comes in empty
      ship.time = time % trip;
      ship.isNew = ship.isNew && rounds < 0;
      return sum + this.unload(ship, Math.max(0, rounds));
    }, 0);
    const carried = this.hasMaster ? Math.min(brought, this.room * Math.floor(away / MASTER_EVERY)) : 0;
    this.brought += carried;
    return { chest: this.put(brought - carried), castle: carried };
  }

  pack() {
    const { levels, hasMaster, wormDay, festivals, guests, brought, caught, letters, hasGoldenRod, wind } = this;
    const worms = this.worms + (this.isHookOut ? 1 : 0);
    const [ships, isNew] = [this.ships.map(({ time }) => time), this.ships.map((ship) => Boolean(ship.isNew))];
    return { ships, isNew, levels, hasMaster, gold: this.gold + this.carried, worms, wormDay, festivals, guests, brought, caught, letters, hasGoldenRod, wind };
  }

  // Older saves know nothing about new ships, festivals and catches, and had more levels.
  unpack({ ships, isNew = [], levels, ...saved }) {
    Object.assign(this, saved);
    Object.keys(UPGRADES).forEach((name) => { this.levels[name] = Math.min(levels[name] ?? 0, UPGRADES[name].most); });
    this.ships = ships.slice(0, SHIP_KINDS.length).map((time, i) => ({ kind: SHIP_KINDS[i], time, isNew: isNew[i] }));
  }
}
