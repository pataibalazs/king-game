// Decides who comes on which day. Every day has places by role, see quests/roles.js: everyday people, funny ones, real
// decisions and one guest who adds something to the game that stays.
const CHANCE_WEIGHTS = { often: 6, sometimes: 3, rarely: 1, veryRarely: 0.3 };
const RETURNING_A_ROLE = 1; // a day; the other places belong to new faces, as long as there are any
const ANIMALS_PER_DAY = 1;
const ANIMAL_DAYS = 7; // in so many days in a row ...
const ANIMALS_TIMES = 2; // ... there are at most so many times the animals of one day
const BIG_REST = 7; // days at least between two guests who add something big
const BIG_LATEST = 10; // days; then the next one comes, as long as any is left
const FIRST_BIG_COUNTS_FROM = -3; // so the first big one comes on one of the days 4 to 7
const DAYS_AFTER_NO = 8;
const REST_AFTER_STORY = 14; // days; whoever has told everything lets the others come first
const DECISIONS_BEFORE_PLANNING = 2;
const NEVER_SEEN = -9; // a day

// Lasting effects that open a place, and those of them that need the harbour.
const OPENING_EFFECTS = ['pier', 'kitchen', 'forest', 'inn', 'crane', 'lighthouse'];
const HARBOUR_EFFECTS = ['crane', 'lighthouse'];

class DayPlanner {
  // members: ids; settingsOf(id) gives { kind, days, chance, role, size, visits, isAnimal }
  // mix: how many guests of each role come on a day; random: like Math.random; the admin page has one that can be repeated
  constructor(members, settingsOf, mix, random = Math.random) {
    this.random = random;
    this.members = members;
    this.settingsOf = settingsOf;
    this.mix = mix;
    this.animalsPerDay = ANIMALS_PER_DAY;
    this.isPlaceOpen = () => false; // the kingdom can know more about its places, see audience.js
    this.history = new Map(members.map((id) => [id, DayPlanner.newHistory()]));
  }

  // "lastBefore" is the last planned day before the last one, for a day that is planned again.
  static newHistory() {
    return { visitsDone: 0, nextDay: 1, lastPlanned: NEVER_SEEN, lastBefore: NEVER_SEEN, isFinished: false, ending: 1 };
  }

  visitIndexOf(id) {
    const { visitsDone, ending } = this.history.get(id);
    const { kind, visits } = this.settingsOf(id);
    if (kind === 'gamble' && visitsDone > 0) return Math.min(ending, visits.length - 1);
    if (kind === 'same') return Math.min(visitsDone, visits.length - 1);
    if (visitsDone < visits.length) return visitsDone;
    const laterVisits = visits.length - 1;
    return laterVisits > 0 ? 1 + ((visitsDone - 1) % laterVisits) : 0;
  }

  record(id, day, accepted) {
    const past = this.history.get(id);
    const { kind, days, visits } = this.settingsOf(id);
    if (!accepted) {
      past.nextDay = day + DAYS_AFTER_NO;
      return;
    }
    past.visitsDone += 1;
    past.nextDay = day + days;
    past.ending = this.random() < 0.5 ? 1 : 2; // a gamble ends well or badly
    const comesForever = COMES_FOREVER.includes(kind);
    const lastVisit = kind === 'gamble' ? Math.min(2, visits.length) : visits.length;
    past.isFinished = !comesForever && past.visitsDone >= lastVisit;
  }

  // ---- planning a day
  // "away" are people who cannot come on this day.
  buildDay(day, away = []) {
    const { villager, funny, trade, lasting } = this.mix;
    const guests = [];
    for (let count = 0; count < lasting; count += 1) {
      const guest = this.chooseLasting(day, [...away, ...guests]);
      if (guest) guests.push(guest);
    }
    const lastingMissing = lasting - guests.length; // a real decision takes their place
    const wanted = { villager, funny, trade: trade + lastingMissing };
    const roles = this.shuffle(Object.keys(wanted)); // or the animals of the first role would leave no room for the others
    roles.forEach((role) => {
      const chosen = this.chooseRole(role, wanted[role], day, away, guests);
      guests.push(...chosen);
    });
    guests.forEach((id) => this.markPlanned(id, day));
    return this.mixOrder(guests);
  }

  chooseRole(role, count, day, away, others) {
    const chosen = [];
    let returningCount = 0;
    while (chosen.length < count) {
      const taken = [...others, ...chosen];
      const free = this.freeOnes(role, day, [...away, ...taken], taken);
      const [longestWaiting] = this.returningOf(free, day);
      const newFace = this.pick(this.newFacesOf(free));
      const isReturning = longestWaiting && (returningCount < RETURNING_A_ROLE || !newFace);
      const guest = isReturning ? longestWaiting : newFace ?? this.pick(this.bestRested(free, day));
      if (!guest) break;
      if (isReturning) returningCount += 1;
      chosen.push(guest);
    }
    return chosen;
  }

  // New faces and those who come back have the same chance, so no story waits for all the others.
  chooseLasting(day, away) {
    const taken = away;
    const ready = this.freeOnes('lasting', day, away, taken).filter((id) => this.history.get(id).nextDay <= day);
    const sizeOf = (id) => this.settingsOf(id).size;
    const big = ready.filter((id) => sizeOf(id) === 'big');
    const small = ready.filter((id) => sizeOf(id) !== 'big');
    const isBig = big.length > 0 && this.isBigDay(day);
    const candidates = isBig ? big : small;
    const newFace = this.pick(this.newFacesOf(candidates));
    const [longestWaiting] = this.returningOf(candidates, day);
    if (!newFace || !longestWaiting) return newFace ?? longestWaiting;
    return this.random() < 0.5 ? newFace : longestWaiting;
  }

  // Any day between the shortest and the longest distance is as likely as the others.
  isBigDay(day) {
    const bigOnes = this.members.filter((id) => this.settingsOf(id).size === 'big');
    const bigDays = bigOnes.map((id) => this.history.get(id).lastPlanned);
    const lastBig = Math.max(FIRST_BIG_COUNTS_FROM, ...bigDays);
    const distance = day - lastBig;
    if (distance < BIG_REST) return false;
    const daysLeft = BIG_LATEST - distance + 1;
    return daysLeft <= 1 || this.random() * daysLeft < 1;
  }

  // Everybody of a role who can come on a day. "guests" have a place on it already.
  freeOnes(role, day, away, guests) {
    const hasRoomForAnimal = this.hasRoomForAnimal(day, guests);
    return this.members.filter((id) => {
      const { role: ownRole, isAnimal } = this.settingsOf(id);
      if (ownRole !== role || away.includes(id)) return false;
      const { lastPlanned } = this.history.get(id);
      const restDays = isAnimal ? ANIMAL_DAYS - 1 : 1; // so an animal is never there twice in the days that are counted
      const isRested = lastPlanned < day - restDays;
      const hasRoom = !isAnimal || hasRoomForAnimal;
      return isRested && hasRoom && !this.isOver(id) && this.canBeOffered(id);
    });
  }

  hasRoomForAnimal(day, guests) {
    const isAnimal = (id) => this.settingsOf(id).isAnimal;
    const today = guests.filter(isAnimal).length;
    const lately = this.members.filter((id) => isAnimal(id) && this.wasThereLately(id, day)).length;
    const mostLately = this.animalsPerDay * ANIMALS_TIMES;
    return today < this.animalsPerDay && today + lately < mostLately;
  }

  wasThereLately(id, day) {
    const { lastPlanned } = this.history.get(id);
    return lastPlanned > day - ANIMAL_DAYS && lastPlanned < day;
  }

  // ---- what guests add to the game
  hasPlace(effect) {
    if (this.isPlaceOpen(effect)) return true;
    return this.members.some((id) => {
      const { visits } = this.settingsOf(id);
      const index = visits.findIndex((visit) => visit.effect === effect);
      return index >= 0 && this.history.get(id).visitsDone > index;
    });
  }

  // Nobody offers a crane without a harbour.
  canBeOffered(id) {
    const { visits } = this.settingsOf(id);
    const { effect } = visits[this.visitIndexOf(id)];
    return !HARBOUR_EFFECTS.includes(effect) || this.hasPlace('pier');
  }

  // A lasting guest is there for what he adds. When all of it is there, he does not come again by chance.
  // Without an effect in his visits he comes until he has told everything.
  isOver(id) {
    const { role, visits } = this.settingsOf(id);
    if (role !== 'lasting') return false;
    const { visitsDone } = this.history.get(id);
    const hasEffects = visits.some(({ effect }) => effect);
    if (!hasEffects) return visitsDone >= visits.length;
    return visits.every(({ effect }, i) => {
      const isDone = visitsDone > i;
      const isPlaceThere = OPENING_EFFECTS.includes(effect) && this.hasPlace(effect);
      return !effect || isDone || isPlaceThere;
    });
  }

  // ---- who comes first
  hasBeenHere(id) {
    const { visitsDone, lastPlanned } = this.history.get(id);
    return visitsDone > 0 || lastPlanned > NEVER_SEEN;
  }

  newFacesOf(ids) {
    return ids.filter((id) => !this.hasBeenHere(id));
  }

  // Those who have something to tell again, whoever was seen longest ago first; otherwise those with the shortest breaks
  // would always be the first. After a no they ask again.
  returningOf(ids, day) {
    const due = ids.filter((id) => this.hasBeenHere(id) && this.isDue(id, day));
    return due.sort((one, other) => this.history.get(one).lastPlanned - this.history.get(other).lastPlanned);
  }

  isDue(id, day) {
    const { isFinished, nextDay, visitsDone } = this.history.get(id);
    const hasToldAll = visitsDone >= this.settingsOf(id).visits.length; // some come for ever and tell it again
    const rest = hasToldAll ? REST_AFTER_STORY : 0;
    return !isFinished && nextDay + rest <= day;
  }

  // For days when nobody is new and nobody is due.
  bestRested(ids, day) {
    const isRestedFor = (days) => (id) => this.history.get(id).nextDay + days <= day;
    const longRested = ids.filter(isRestedFor(REST_AFTER_STORY));
    const rested = ids.filter(isRestedFor(0));
    return [longRested, rested, ids].find((group) => group.length > 0) ?? [];
  }

  pick(ids) {
    const weights = ids.map((id) => CHANCE_WEIGHTS[this.settingsOf(id).chance]);
    const total = weights.reduce((sum, weight) => sum + weight, 0);
    let left = this.random() * total;
    const index = weights.findIndex((weight) => {
      left -= weight;
      return left <= 0;
    });
    return ids[index];
  }

  // Any order, only the lasting guest never comes first.
  mixOrder(ids) {
    const order = this.shuffle(ids);
    const isLasting = (id) => this.settingsOf(id).role === 'lasting';
    const others = order.filter((id) => !isLasting(id));
    if (!isLasting(order[0]) || others.length === 0) return order;
    const [first] = others;
    const rest = order.filter((id) => id !== first);
    const mixedRest = this.shuffle(rest);
    return [first, ...mixedRest];
  }

  shuffle(ids) {
    const keyed = ids.map((id) => ({ id, key: this.random() }));
    keyed.sort((a, b) => a.key - b.key);
    return keyed.map(({ id }) => id);
  }

  // ---- days that somebody else has chosen, and days that are planned again
  markPlanned(id, day) {
    const past = this.history.get(id);
    if (past.lastPlanned >= day) return;
    past.lastBefore = past.lastPlanned;
    past.lastPlanned = day;
  }

  // Who cannot be offered in this kingdom gives his place to a real decision.
  useDay(day, ids) {
    ids.forEach((id) => this.markPlanned(id, day));
    const guests = [];
    ids.forEach((id) => {
      const guest = this.canBeOffered(id) ? id : this.standIn(day, [...ids, ...guests]);
      if (guest) guests.push(guest);
    });
    return guests;
  }

  standIn(day, away) {
    const candidates = ['trade', 'villager', 'funny'].flatMap((role) => this.chooseRole(role, 1, day, away, away));
    const [guest] = candidates;
    if (guest) this.markPlanned(guest, day);
    return guest;
  }

  // Forgets who was planned after a day, because these days are planned again.
  forgetAfter(day, plannedDay) {
    this.history.forEach((past, id) => {
      const isForgotten = past.lastPlanned > day && past.lastPlanned <= plannedDay;
      if (isForgotten) this.forget(id, day + 1);
    });
  }

  // Nobody stays away for ever any more, see goesOnElsewhere in audience.js.
  comeBackAll(day) {
    this.history.forEach((past) => {
      const isAwayForEver = past.lastPlanned > day + 1;
      if (isAwayForEver) past.lastPlanned = day - 1;
    });
  }

  // This guest does not come on this day after all.
  forget(id, day) {
    const past = this.history.get(id);
    past.lastPlanned = Math.min(past.lastBefore, day - 1);
  }
}
