// Our soldiers in peace: the castle guard, the squads that have been trained, their mood, and what they cost. Nobody can be bought:
// recruits come to the hall and ask, see army-words.js. What happens to them in a battle is in war.js, and what a squad can do in
// battle/rules.js.
{
  const ARMY = {
    guard: 'spear', // the ten men who are always there
    mood: { usual: 60, least: 0, most: 100, driftEvery: 3 }, // days until it goes one step back to the usual one
    healEvery: 2, // days until one more man of a hurt squad is on his feet
    leastMen: 3, // a squad with fewer comes home and is no squad any more; the others join the next one
    payOn: 4, // of the six days of a season. The harvest of the town is on the first one
    cost: { gold: 5, bread: 5 }, // of a trained squad in a season, for a hamlet
    unpaid: 10, // mood
    asksEvery: 6, // days between two wishes of the soldiers
    recruitsAfter: 7, // days after a no
    again: 48, // days until the same wish comes again
  };
  const SEASON_LENGTH = 6;
  const TRAINING = { // what has to stand in the town before they come
    spear: { barracks: 1 }, archer: { barracks: 1, woodcutter: 1 }, rider: { barracks: 1, stable: 1 }, sword: { barracks: 2, smithy: 2 },
  };
  const WISHES = ['soup', 'shoes', 'strawman', 'dayoff', 'drum', 'young', 'letters', 'song'].map((name) => `army-${name}`);
  const MOOD_WORDS = [{ from: 80, word: 'They sing.' }, { from: 60, word: 'They are in a good mood.' }, { from: 40, word: 'They grumble.' }, { from: 20, word: 'They look at the ground.' }, { from: 0, word: 'They look at the gate.' }];
  const town = () => kingdom.part('town');

  class Army {
    constructor() {
      this.example = {
        guard: wholeFrom(0, UNITS[ARMY.guard].men), squads: [{ unit: (unit) => unit in TRAINING, men: wholeFrom(1, 20) }], mood: wholeFrom(ARMY.mood.least, ARMY.mood.most),
        wishOn: wholeFrom(0), wished: listed(wholeFrom(0)), refusedOn: listed(wholeFrom(0)), paidOn: wholeFrom(0),
      };
      this.guard = UNITS[ARMY.guard].men;
      this.squads = []; // trained: { unit, men }
      this.mood = ARMY.mood.usual;
      this.wishOn = 0; // the day of the last wish or of the last recruits
      this.wished = {}; // name of a wish -> the day when it was asked
      this.refusedOn = {}; // unit -> the day of the last no
      this.paidOn = 0;
    }

    // ---- how many there are
    get room() {
      return this.roomAt(town().levelOf('barracks'));
    }

    roomAt(level) {
      return level === 0 ? 0 : level + 1;
    }

    // Everybody who stands on the wall in any case. "at" says which one of the squads it is, -1 is the guard, see comeHome().
    get all() {
      const guard = this.guard > 0 ? [{ unit: ARMY.guard, men: this.guard, at: -1 }] : [];
      return [...guard, ...this.squads.map((squad, at) => ({ ...squad, at }))];
    }

    get word() {
      return MOOD_WORDS.find(({ from }) => this.mood >= from).word;
    }

    // "Spears, 10 men. Archers, 4 of 7 men." for the card of the barracks
    get list() {
      const lineOf = ({ unit, men }, title = UNITS[unit].title) => `${title}, ${men < UNITS[unit].men ? `${men} of ${UNITS[unit].men}` : men} men`;
      return [lineOf({ unit: ARMY.guard, men: this.guard }, 'The guard of the castle'), ...this.squads.map((squad) => lineOf(squad))];
    }

    cheer(by) {
      this.mood = clamp(this.mood + by, ARMY.mood.least, ARMY.mood.most);
    }

    recruit(unit) {
      if (!(unit in TRAINING)) return;
      this.squads = [...this.squads, { unit, men: UNITS[unit].men }];
      kingdom.learn('has-army');
    }

    // After a battle: men is what is left of each of them, by its "at".
    comeHome(left) {
      const menOf = (at, before) => left.find((squad) => squad.at === at)?.men ?? before;
      this.guard = menOf(-1, this.guard);
      this.squads = this.squads.map((squad, at) => ({ ...squad, men: menOf(at, squad.men) })).filter(({ men }) => men >= ARMY.leastMen);
    }

    // ---- who comes to the hall, in the place of realm/visitors.js. The first recruits before any wish.
    canTrain(unit) {
      return Object.entries(TRAINING[unit]).every(([house, level]) => town().levelOf(house) >= level);
    }

    // Has anybody asked the king yet whether he wants soldiers?
    get wasOffered() {
      return this.squads.length > 0 || kingdom.has('has-army') || Object.keys(this.refusedOn).length > 0;
    }

    recruits(day) {
      if (this.squads.length >= this.room) return [];
      const countOf = (unit) => this.squads.filter((squad) => squad.unit === unit).length;
      const units = Object.keys(TRAINING).filter((unit) => this.canTrain(unit) && day >= (this.refusedOn[unit] ?? -ARMY.recruitsAfter) + ARMY.recruitsAfter);
      return units.sort((one, other) => countOf(one) - countOf(other)).map((unit) => (kingdom.has(`trained-${unit}`) ? `army-${unit}-more` : `army-${unit}`));
    }

    wishes(day) {
      if (countries.enemy || town().levelOf('barracks') === 0) return [];
      const recruits = this.recruits(day);
      const isTurn = this.squads.length > 0 && day >= this.wishOn + ARMY.asksEvery;
      const fresh = isTurn ? WISHES.filter((name) => day >= (this.wished[name] ?? -ARMY.again) + ARMY.again).sort((one, other) => (this.wished[one] ?? 0) - (this.wished[other] ?? 0)) : [];
      return this.squads.length < 2 ? [...recruits, ...fresh] : [...fresh, ...recruits];
    }

    // Asked by war.js after an answer to one of them.
    hear(name, accepted) {
      const [, what] = name.split('-');
      const { day } = kingdom;
      this.wishOn = day;
      if (WISHES.includes(name)) this.wished[name] = day;
      if (!(what in TRAINING)) return;
      if (accepted) kingdom.learn(`trained-${what}`);
      else this.refusedOn[what] = day;
    }

    // ---- the days
    get cost() {
      const share = countries.allyEffect('upkeep') ?? 1;
      const { gold, bread } = ARMY.cost;
      const whole = court.scaled({ gold: gold * this.squads.length, bread: bread * this.squads.length });
      return Object.fromEntries(Object.entries(whole).map(([key, amount]) => [key, Math.round(amount * share)]));
    }

    // On one morning of a season: what the fields bring that a war has won, and what the soldiers cost. One line for both.
    morning(day) {
      if (day % ARMY.mood.driftEvery === 0 && this.mood !== ARMY.mood.usual) this.mood -= Math.sign(this.mood - ARMY.mood.usual);
      if (day % ARMY.healEvery === 0) this.heal();
      if (day <= this.paidOn || (day - ARMY.payOn) % SEASON_LENGTH !== 0) return;
      this.paidOn = day;
      const lines = [];
      const movesOf = (change) => town().movesOf(change);
      const harvest = kingdom.part('war').harvest();
      if (harvest.bread > 0) {
        kingdom.give(harvest);
        lines.push(`The new fields: ${movesOf(harvest)}.`);
      }
      if (this.squads.length > 0) {
        const { cost } = this;
        if (kingdom.pay(cost)) lines.push(`Your soldiers: ${movesOf(Object.fromEntries(Object.entries(cost).map(([key, amount]) => [key, -amount])))}.`);
        else {
          this.cheer(-ARMY.unpaid);
          lines.push('Your soldiers got no pay. They have stopped saluting.');
        }
      }
      if (lines.length > 0) kingdom.places.announce(lines.join(' '));
    }

    heal() {
      const more = (unit, men) => Math.min(UNITS[unit].men, men + 1);
      this.guard = more(ARMY.guard, this.guard);
      this.squads = this.squads.map(({ unit, men }) => ({ unit, men: more(unit, men) }));
    }

    moved(difference) {
      this.wished = movedDays(this.wished, difference);
      this.refusedOn = movedDays(this.refusedOn, difference);
      Object.assign(this, movedDays({ wishOn: this.wishOn, paidOn: this.paidOn }, difference));
    }

    // ---- saving
    pack() {
      const { guard, squads, mood, wishOn, wished, refusedOn, paidOn } = this;
      return { guard, squads: squads.map((squad) => ({ ...squad })), mood, wishOn, wished: { ...wished }, refusedOn: { ...refusedOn }, paidOn };
    }

    unpack({ guard, squads, mood, wishOn, wished, refusedOn, paidOn }) {
      Object.assign(this, { guard, squads: squads.map(({ unit, men }) => ({ unit, men: Math.min(men, UNITS[unit].men) })), mood, wishOn, wished: { ...wished }, refusedOn: { ...refusedOn }, paidOn });
    }
  }

  kingdom.add('army', new Army());
}
