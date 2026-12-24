// The harbour's business: ships sail out, come back with gold and fill a chest. It goes on all the time, also while
// the king is in the throne room, and for some hours while the game is closed. How it looks is in harbour.js.
// The decisions in the hall stay the main source of gold. They bring far more gold (tools/balance): the first boat
// earns 30 an hour of play, which is less than one trade guest, and a whole fleet with everything 240. There is something to buy for many days.
const HOUR = 60 * 60; // seconds
const TRIP = { shortest: 20, dock: { share: 0.25, least: 2.6, most: 26 }, leg: { share: 0.26, least: 2.6, most: 5.2 } }; // seconds, and shares of a trip
// Seconds while the game is closed: after the full ones, which there are once in a day of the king, the crews take it easy. A
// whole night is worth 13 minutes of sailing, which is about 50 gold for a whole fleet: one trade guest in the hall.
const AWAY = { full: 3 * 60, most: 8 * HOUR, lazy: 0.02 };
// Seconds of sailing until the crews rest and wait for a new day of the king. So slow days, long games in the forest or a
// page that stays open all night never bring more than the hall does.
const WORK_A_DAY = 4 * 60;
const RESTS_AT = { from: 0.6, to: 0.75 }; // of the time at the quay: a ship is empty then, and has not begun to turn round
const MASTER_EVERY = 120; // seconds between two walks to the castle
const WORMS_PER_DAY = 3;
const FISHING_PAYS = 6; // the worth of the catches in one evening, then the fish go home again; a chest full of treasure still counts
const CHEST_ROOMS = [15, 25, 35, 45, 60];
// "perHour" is the gold that one step adds, for the whole fleet. It is always a whole number, so no step is lost.
const UPGRADES = {
  sails: { title: 'Better sails', cost: 25, growth: 1.25, most: 4, perHour: 5, trip: 0.94 }, // "trip": the time of a trip
  hold: { title: 'Bigger holds', cost: 25, growth: 1.35, most: 4, perHour: 5 },
  chest: { title: 'Bigger chest', cost: 30, growth: 1.4, most: 4, perHour: 0 }, // more room
};
const MASTER_COST = 250;
const KEPT_FOR_KING = 100; // gold; the harbour never takes his last coins, because the visitors in the hall need them
const LIGHTHOUSE_HELP = { perHour: 10, trip: 0.85 };
const CRANE_HELP = { perHour: 20 };
const MOST_LUCK = 3; // of the captains in the throne room: good sails and a lighthouse bring better offers
const FAIR_WIND = 2; // so many times the usual pace; it is saved in seconds, see "wind"
const FESTIVAL = { cost: 400, growth: 1.25, people: 20, morePeople: 5 }; // every one costs more, and brings more people
const FIRST_REST = 0.8; // of a coin, so the first gold of a new harbour does not take long

// What lasting things add, see kingdom.js. The tests load this file alone.
const withBonuses = (what, amount) => (typeof bonuses === 'undefined' ? amount : bonuses.amount(what, amount));

class Fleet {
  constructor(facts) {
    this.facts = facts; // a function that returns what has happened in the stories
    this.ships = [{ kind: SHIP_KINDS[0], time: 0 }];
    this.levels = { sails: 0, hold: 0, chest: 0 };
    this.hasMaster = false;
    this.gold = 0; // in the chest
    this.rest = FIRST_REST; // the part of a coin that has been earned already
    this.worked = 0; // seconds of sailing since this day began, until the crews rest
    this.workedAway = 0; // the same while the game was closed, until the crews take it easy
    this.carried = 0; // in the harbour master's sack
    this.worms = WORMS_PER_DAY;
    this.wormDay = 0;
    this.isHookOut = false; // one worm is in the water, and only the end of the throw uses it up
    this.caught = {}; // how often everything of catches.js was pulled out
    this.letters = 0; // how many bottles were opened
    this.hasGoldenRod = false; // for the king who has found everything
    this.landed = { day: 0, worth: 0 }; // what was fished out this evening
    this.brought = 0; // all the gold that the ships have ever brought
    this.wind = 0; // seconds of a fair wind that are left
    this.festivals = 0; // how many there were
    this.festivalDay = 0; // when the last one was
    this.guests = 0; // people who came to a festival and are not in the town yet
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

  // From 0 to 3: how good the offers are that the captains bring to the throne room.
  get luck() {
    return Math.min(MOST_LUCK, this.levels.sails + Number(this.hasLight));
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
    const sailsHelp = UPGRADES.sails.trip ** this.levels.sails;
    const lightHelp = this.hasLight ? LIGHTHOUSE_HELP.trip : 1;
    const seconds = kind.seconds * sailsHelp * lightHelp;
    return Math.max(TRIP.shortest, seconds);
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

  // What the ships earn without any help.
  get shipsPerHour() {
    return this.ships.reduce((sum, { kind }) => sum + kind.perHour, 0);
  }

  // Everything together, always a whole number.
  get goldPerHour() {
    const sails = UPGRADES.sails.perHour * this.levels.sails;
    const holds = UPGRADES.hold.perHour * this.levels.hold;
    const crane = this.hasCrane ? CRANE_HELP.perHour : 0;
    const light = this.hasLight ? LIGHTHOUSE_HELP.perHour : 0;
    return this.shipsPerHour + sails + holds + crane + light;
  }

  // What a ship brings from one trip, mostly a part of a coin. Every ship has its share of what the upgrades add.
  cargoOf(kind) {
    const share = kind.perHour / this.shipsPerHour;
    const perHour = this.goldPerHour * share;
    return (perHour * this.tripOf(kind)) / HOUR;
  }

  // Whole coins from some trips, or from a part of one; what is left of a coin waits for the next ship.
  unload(ship, trips = 1) {
    const cargo = withBonuses('ships', this.cargoOf(ship.kind) * trips) + this.rest;
    const amount = Math.floor(cargo + 1e-6);
    this.rest = Math.max(0, cargo - amount);
    this.brought += amount;
    return amount;
  }

  // How much more gold fits into the next chest.
  get moreRoom() {
    const nextRoom = CHEST_ROOMS[this.levels.chest + 1];
    return nextRoom - this.room;
  }

  costOf(upgrade) {
    const { cost, growth } = UPGRADES[upgrade];
    const exactCost = cost * growth ** this.levels[upgrade];
    const fives = Math.round(exactCost / 5);
    return fives * 5; // a round number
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
    const exactCost = FESTIVAL.cost * FESTIVAL.growth ** this.festivals;
    const tens = Math.round(exactCost / 10);
    return tens * 10; // a round number
  }

  get festivalPeople() {
    return FESTIVAL.people + FESTIVAL.morePeople * this.festivals;
  }

  // One festival in an evening. The lanterns need a rest, too.
  get hadFestival() {
    return this.festivals > 0 && this.festivalDay === this.wormDay;
  }

  holdFestival() {
    this.guests += this.festivalPeople;
    this.festivals += 1;
    this.festivalDay = this.wormDay;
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
    return this.gold - before;
  }

  empty() {
    const { gold } = this;
    this.gold = 0;
    return gold;
  }

  // The crews have done enough for one day. The ships come home and stay at the quay until the king has slept.
  get isResting() {
    return this.worked >= WORK_A_DAY;
  }

  isReadyToRest(ship) {
    const { part, share } = this.whereIs(ship);
    return part === 'dock' && share >= RESTS_AT.from && share <= RESTS_AT.to;
  }

  // In a fair wind the ships are faster, and the day of the crews is as long as always.
  update(delta) {
    if (!this.isOpen) return;
    this.worked = Math.min(WORK_A_DAY, this.worked + delta);
    const sailed = delta * (this.wind > 0 ? FAIR_WIND : 1);
    if (!this.isResting) this.wind = Math.max(0, this.wind - delta);
    this.ships.forEach((ship) => {
      if (this.isResting && this.isReadyToRest(ship)) return;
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

  // New worms and rested crews every morning. Worms that the king has got as a present do not run away.
  startDay(day) {
    if (this.wormDay === day) return;
    this.wormDay = day;
    this.worked = 0;
    this.workedAway = 0;
    const dug = WORMS_PER_DAY + (this.hasGoldenRod ? GOLDEN_ROD.worms : 0) + (this.facts().has('ship-in-bottle') ? 1 : 0); // the crew in the bottle pays with a worm
    this.worms = Math.max(this.worms, withBonuses('worms', dug));
  }

  // ---- what was fished out. Returns whether it is something new.
  keepCatch({ id }, { worms, letter }) {
    const isNew = !this.caught[id];
    this.caught[id] = (this.caught[id] || 0) + 1;
    this.worms += worms;
    if (letter) this.letters += 1;
    return isNew;
  }

  // Whether the king may keep what he has just caught. After a good evening it swims home, only wonders always stay.
  takesHome({ isOnce }, change) {
    if (this.landed.day !== this.wormDay) this.landed = { day: this.wormDay, worth: 0 };
    if (this.isFishedOut && !isOnce) return false;
    if (!isOnce) this.landed.worth += Object.entries(change).reduce((sum, [key, amount]) => sum + amount * (key === 'people' ? 2 : 1), 0);
    return true;
  }

  get isFishedOut() {
    return this.landed.day === this.wormDay && this.landed.worth >= FISHING_PAYS;
  }

  get found() {
    return CATCHES.filter(({ id }) => this.caught[id]).length;
  }

  get hasFoundAll() {
    return this.found === CATCHES.length;
  }

  // What came in while the game was closed: { chest, castle }. Only the harbour master carries gold to the castle, and as
  // always only a full chest on each of his walks. The ships stay where they were seen last and only earn for the time: if they
  // were moved, resting ships would leave the quay and make a whole trip more whenever the page is opened.
  catchUp(seconds) {
    if (!this.isOpen) return { chest: 0, castle: 0 };
    const fullSecondsLeft = Math.max(0, AWAY.full - this.workedAway);
    const fullSeconds = clamp(seconds, 0, fullSecondsLeft);
    const lazySeconds = clamp(seconds - fullSeconds, 0, AWAY.most - AWAY.full);
    this.workedAway += fullSeconds;
    const away = fullSeconds + lazySeconds * AWAY.lazy;
    const brought = this.ships.reduce((sum, ship) => {
      const trips = away / this.tripOf(ship.kind);
      return sum + this.unload(ship, trips);
    }, 0);
    const walks = this.hasMaster ? Math.floor(away / MASTER_EVERY) : 0;
    const carried = Math.min(brought, this.room * walks);
    return { chest: this.put(brought - carried), castle: carried };
  }

  pack() {
    const { levels, hasMaster, worked, workedAway, wormDay, festivals, festivalDay, landed, guests, brought, caught, letters, hasGoldenRod, wind } = this;
    const worms = this.worms + (this.isHookOut ? 1 : 0);
    const [ships, isNew] = [this.ships.map(({ time }) => time), this.ships.map((ship) => Boolean(ship.isNew))];
    const gold = this.gold + this.carried + this.rest; // account.js knows that gold changes by itself, so the rest is in it
    return { ships, isNew, levels, hasMaster, gold, worked, workedAway, worms, wormDay, festivals, festivalDay, landed, guests, brought, caught, letters, hasGoldenRod, wind };
  }

  // Older saves know nothing about new ships, festivals, catches and how long the crews have worked, had more levels, and can
  // have more gold than fits into the chest now. It stays there until somebody collects it.
  unpack({ ships, isNew = [], levels, gold, landed, ...saved }) {
    Object.assign(this, saved);
    if (fits(landed, { day: wholeFrom(0), worth: wholeFrom(0) })) this.landed = landed;
    this.gold = Math.floor(gold);
    this.rest = gold - this.gold;
    Object.keys(UPGRADES).forEach((name) => { this.levels[name] = Math.min(levels[name] ?? 0, UPGRADES[name].most); });
    this.ships = ships.slice(0, SHIP_KINDS.length).map((time, i) => ({ kind: SHIP_KINDS[i], time, isNew: isNew[i] }));
  }
}
