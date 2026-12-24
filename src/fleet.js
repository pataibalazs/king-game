// The harbour's business. The ships sail out and come back all the time, but only to be looked at: they bring a little gold
// with the first light of a day, one coin for every ship and a bit more for bigger holds and a crane. The big money comes
// from the captains, who make their offers in the throne room; good sails and a lighthouse bring better ones, see "luck".
// How it all looks is in harbour.js.
//
// For the morning: "nextMorning" says what the ships are going to bring, morningGold() counts it, once a day. The best place
// for the call is the morning(day) of a part of the kingdom, because that is told exactly once for every day, even when the
// page was closed in the night:   kingdom.give({ gold: kingdom.fleet.morningGold() });
const TRIP = { shortest: 10, dock: { share: 0.25, least: 2.6, most: 13 }, leg: { share: 0.26, least: 2.6, most: 5.2 } }; // seconds, and shares of a trip
const MORNING = { ship: 1, hold: 1, crane: 1, most: 8 }; // gold in a morning, and never more than the most of it
const WORMS_PER_DAY = 6;
const FISHING_PAYS = 12; // the worth of the catches in one evening, then the fish go home again; a chest full of treasure still counts
const SHIP_COSTS = [0, 25, 35, 45, 60]; // in the order of SHIP_KINDS
const UPGRADES = {
  sails: { title: 'Better sails', cost: 30, growth: 1.5, most: 2, effect: 0.88 }, // time of a trip, and better captains
  hold: { title: 'Bigger holds', cost: 30, growth: 1.5, most: 2 }, // more gold in the morning
};
const MASTER = { cost: 40, people: 5 }; // he invites more guests to every festival
const MOST_LUCK = 3; // of the captains
const LIGHT_EFFECT = 0.85; // time of a trip with a lighthouse
const FAIR_WIND = { seconds: 60, gain: 2 }; // it is saved in seconds, and one morning takes so many of them; so many times the usual gold
const FESTIVAL = { cost: 60, growth: 1.2, people: 15, morePeople: 3 }; // every one costs more, and brings more people
const inFives = (amount) => Math.round(amount / 5) * 5; // for prices

class Fleet {
  constructor(facts) {
    this.facts = facts; // a function that returns what has happened in the stories
    this.ships = [{ kind: SHIP_KINDS[0], time: 0 }];
    this.levels = { sails: 0, hold: 0, chest: 0 }; // the chest is not made bigger any more, but older kingdoms have a fine one
    this.hasMaster = false;
    this.gold = 0; // what was in the chest of an older kingdom, it comes along with the next mornings
    this.worms = WORMS_PER_DAY;
    this.wormDay = 0;
    this.isHookOut = false; // one worm is in the water, and only the end of the throw uses it up
    this.caught = {}; // how often everything of catches.js was pulled out
    this.letters = 0; // how many bottles were opened
    this.hasGoldenRod = false; // for the king who has found everything
    this.festivals = 0; // how many there were
    this.festivalDay = 0; // when the last one was
    this.landed = { day: 0, worth: 0 }; // what was fished out this evening
    this.brought = 0; // all the gold that the ships have ever brought
    this.guests = 0; // people who came to a festival and are not in the town yet
    this.wind = 0; // seconds of a fair wind that are left
    this.onHome = null; // (ship) when a ship is back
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

  get nextShip() {
    return SHIP_KINDS[this.ships.length];
  }

  get shipCost() {
    return SHIP_COSTS[this.ships.length];
  }

  // From 0 to 3: how good the offers are that the captains bring to the throne room.
  get luck() {
    return Math.min(MOST_LUCK, this.levels.sails + Number(this.hasLight));
  }

  // ---- the gold of a morning
  get usualGold() {
    const { ship, hold, crane } = MORNING;
    return ship * this.ships.length + hold * this.levels.hold + (this.hasCrane ? crane : 0);
  }

  // What the ships bring with the next light.
  get goldEachMorning() {
    if (!this.isOpen) return 0;
    const amount = bonuses.amount('ships', this.usualGold * (this.wind > 0 ? FAIR_WIND.gain : 1));
    return Math.min(MORNING.most, Math.round(amount));
  }

  // The same, with some of the gold from the old chest while there is any.
  get nextMorning() {
    return this.isOpen ? Math.min(MORNING.most, this.goldEachMorning + this.gold) : 0;
  }

  morningGold() {
    const amount = this.nextMorning;
    this.gold = Math.max(0, this.gold - (amount - this.goldEachMorning));
    this.wind = Math.max(0, this.wind - FAIR_WIND.seconds);
    this.brought += amount;
    return amount;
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
    return FESTIVAL.people + FESTIVAL.morePeople * this.festivals + (this.hasMaster ? MASTER.people : 0);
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

  // The ships go round and round, in a fair wind faster.
  update(delta) {
    if (!this.isOpen) return;
    const sailed = delta * (this.wind > 0 ? FAIR_WIND.gain : 1);
    this.ships.forEach((ship) => {
      ship.time += sailed;
      const trip = this.tripOf(ship.kind);
      if (ship.time < trip) return;
      ship.time %= trip;
      this.onHome?.(ship);
      ship.isNew = false;
    });
    if (this.guests > 0) this.onGuests?.();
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

  pack() {
    const { levels, hasMaster, gold, wormDay, festivals, festivalDay, landed, guests, brought, caught, letters, hasGoldenRod, wind } = this;
    const worms = this.worms + (this.isHookOut ? 1 : 0);
    const [ships, isNew] = [this.ships.map(({ time }) => time), this.ships.map((ship) => Boolean(ship.isNew))];
    return { ships, isNew, levels, hasMaster, gold, worms, wormDay, festivals, festivalDay, landed, guests, brought, caught, letters, hasGoldenRod, wind };
  }

  // Older saves know nothing about new ships, festivals and catches, and had more levels.
  unpack({ ships, isNew = [], levels, landed, ...saved }) {
    Object.assign(this, saved);
    if (fits(landed, { day: wholeFrom(0), worth: wholeFrom(0) })) this.landed = landed;
    this.levels.chest = levels.chest ?? 0;
    Object.keys(UPGRADES).forEach((name) => { this.levels[name] = Math.min(levels[name] ?? 0, UPGRADES[name].most); });
    this.ships = ships.slice(0, SHIP_KINDS.length).map((time, i) => ({ kind: SHIP_KINDS[i], time, isNew: isNew[i] }));
  }
}
