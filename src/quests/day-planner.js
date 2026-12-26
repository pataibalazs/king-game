// Decides who comes on which day. Every day has places by role, see quests/roles.js: everyday people, funny ones, real
// decisions and one guest who adds something to the game that stays.
const CHANCE_WEIGHTS = { often: 6, sometimes: 3, rarely: 1, veryRarely: 0.3 };
const RETURNING_A_ROLE = 1; // a day; the other places belong to new faces, as long as there are any
const ANIMALS_PER_DAY = 2; // four of the thirty-three guests are animals, so they come often
const ANIMAL_DAYS = 2; // in so many days in a row ...
const MOST_ANIMALS_LATELY = 3; // ... at most so many animals come ...
const ANIMALS_INVITED = 4; // ... or so many, when somebody has invited them
const BIG_REST = { least: 7, most: 10 }; // days between two guests who add something big
const PLACE_REST = 5; // days; those who open a place come sooner, until all places are open
const FIRST_BIG = { least: 4, most: 6 }; // the day of the first one
// On the first day of a new kingdom somebody early brings so much gold: a player sees at once that a yes can pay as well.
const FIRST_GOLD = { least: 30, most: 100, places: { first: 1, last: 3 } }; // the second to the fourth guest
const DAYS_AFTER_NO = 8;
const REST_AFTER_STORY = 14; // days; whoever has told everything lets the others come first
// Their own rest instead, in days: they have few words, but every kingdom needs what they bring. Without Woody's logs the
// wood runs out around day 11 to 20; without any rest he would come every second day and nobody would need wood any more.
const STEADY_SUPPLIERS = { 'woody-the-woodcutter': 1 }; // together with his own 4 days he comes every fifth day, as before
const DECISIONS_BEFORE_PLANNING = 2;
const NEVER_SEEN = -9; // a day
const BIG_DAYS_KEPT = 5;

// Lasting effects that open a place on the map, those that need the harbour, and those that change who comes.
const MAP_EFFECTS = ['pier', 'kitchen', 'forest', 'inn'];
const HARBOUR_EFFECTS = ['crane', 'lighthouse'];
const OPENING_EFFECTS = [...MAP_EFFECTS, ...HARBOUR_EFFECTS];
const FUNNY_EVERY_DAY = 'guest'; // a funny guest takes the place of a villager
const FUNNY_EVERY_SECOND_DAY = 'odd';
const MORE_ANIMALS = 'animals';

class DayPlanner {
  // members: ids; settingsOf(id) gives { kind, days, chance, role, size, visits, isAnimal, isRare }
  // mix: how many guests of each role come on a day; random: like Math.random; the admin page has one that can be repeated
  constructor(members, settingsOf, mix, random = Math.random) {
    this.random = random;
    this.members = members;
    this.settingsOf = settingsOf;
    this.mix = mix;
    this.bigDays = []; // the days with a guest who adds something big
    this.isPlaceOpen = () => false; // the kingdom can know more about its places, see audience.js
    this.isGone = () => false; // and who has left for ever
    this.history = new Map(members.map((id) => [id, DayPlanner.newHistory()]));
  }

  // "lastBefore" is the last planned day before the last one, for a day that is planned again.
  static newHistory() {
    return { visitsDone: 0, nextDay: 1, lastPlanned: NEVER_SEEN, lastBefore: NEVER_SEEN, isFinished: false, ending: 1 };
  }

  // Whether somebody belongs to the guests of today and has not left for ever.
  mayCome(id) {
    const { comesToCourt = true } = this.settingsOf(id);
    return comesToCourt && !this.isGone(id);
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
    const { days } = this.settingsOf(id);
    if (!accepted) {
      past.nextDay = day + DAYS_AFTER_NO;
      return;
    }
    past.visitsDone += 1;
    past.nextDay = day + days;
    past.ending = this.random() < 0.5 ? 1 : 2; // a gamble ends well or badly
    past.isFinished = this.isStoryTold(id, past.visitsDone);
  }

  isStoryTold(id, visitsDone) {
    const { kind, visits } = this.settingsOf(id);
    const comesForever = COMES_FOREVER.includes(kind);
    const lastVisit = kind === 'gamble' ? Math.min(2, visits.length) : visits.length;
    return !comesForever && visitsDone >= lastVisit;
  }

  // ---- planning a day. Every day has the same number of guests, whatever has been added to the game.
  get dayLength() {
    const { villager, funny, trade, lasting } = this.mix;
    return villager + funny + trade + lasting;
  }

  // How many guests of each role come on a day. At least one villager always stays.
  placesOf(day) {
    const { villager, funny } = this.mix;
    const everyDay = this.hasEffect(FUNNY_EVERY_DAY) ? 1 : 0;
    const everySecondDay = this.hasEffect(FUNNY_EVERY_SECOND_DAY) && day % 2 === 0 ? 1 : 0;
    const moved = Math.min(everyDay + everySecondDay, villager - 1);
    return { ...this.mix, villager: villager - moved, funny: funny + moved };
  }

  // "away" are people who cannot come on this day.
  buildDay(day, away = []) {
    const guests = this.fillDay(day, [], away);
    return this.mixOrder(guests);
  }

  // The first day of a new kingdom.
  buildFirstDay(day) {
    const { first, last } = FIRST_GOLD.places;
    const payer = this.pick(this.members.filter((id) => this.bringsFirstGold(id)));
    if (!payer) return this.buildDay(day);
    const guests = this.fillDay(day, [payer], []);
    const others = this.mixOrder(guests.filter((id) => id !== payer));
    const place = first + Math.floor(this.random() * (last - first + 1));
    return [...others.slice(0, place), payer, ...others.slice(place)];
  }

  bringsFirstGold(id) {
    const { visits } = this.settingsOf(id);
    const [{ change, isIll }] = visits;
    if (isIll) return false; // a new kingdom should not begin with an illness
    const gold = change?.gold ?? 0;
    return this.mayCome(id) && gold >= FIRST_GOLD.least && gold <= FIRST_GOLD.most;
  }

  // Adds to the guests of a day whoever is missing, role by role.
  fillDay(day, present, away) {
    const guests = [...present];
    const places = this.placesOf(day);
    const missingOf = (role) => {
      const there = guests.filter((id) => this.settingsOf(id).role === role).length;
      return Math.max(0, places[role] - there);
    };
    const freePlaces = () => this.dayLength - guests.length;
    const needsLasting = missingOf('lasting') > 0 && freePlaces() > 0;
    const lasting = needsLasting ? this.chooseLasting(day, away, guests) : undefined;
    if (lasting) guests.push(lasting);
    const tradeMore = needsLasting && !lasting ? 1 : 0; // a real decision takes the place
    const wanted = { villager: missingOf('villager'), funny: missingOf('funny'), trade: missingOf('trade') + tradeMore };
    const roles = this.shuffle(Object.keys(wanted)); // or the animals of the first role would leave no room for the others
    roles.forEach((role) => {
      const count = Math.min(wanted[role], freePlaces());
      const chosen = this.chooseRole(role, count, day, away, guests);
      guests.push(...chosen);
    });
    guests.forEach((id) => this.markPlanned(id, day));
    while (freePlaces() > 0) {
      const guest = this.standIn(day, [...away, ...guests]);
      if (!guest) break;
      guests.push(guest);
    }
    return guests;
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

  // First somebody who adds something new, then somebody who has added it already and still has something to tell.
  chooseLasting(day, away, guests) {
    const free = this.freeOnes('lasting', day, [...away, ...guests], guests);
    const ready = free.filter((id) => this.history.get(id).nextDay <= day);
    const adding = ready.filter((id) => !this.isOver(id));
    const big = this.bigOnesFor(day, adding.filter((id) => this.isBig(id)));
    const small = adding.filter((id) => !this.isBig(id));
    const candidates = big.length > 0 ? big : small;
    const telling = ready.filter((id) => this.isOver(id) && this.hasMoreToTell(id));
    const [longestAgo] = this.longestAgoFirst(telling);
    return this.newOrReturning(candidates, day) ?? longestAgo;
  }

  // New faces and those who come back have the same chance, so no story waits for all the others.
  newOrReturning(ids, day) {
    const newFace = this.pick(this.newFacesOf(ids));
    const [returning] = this.returningOf(ids, day);
    if (!newFace || !returning) return newFace ?? returning;
    return this.random() < 0.5 ? newFace : returning;
  }

  // Who of the big ones may come on a day; nobody when it is too early. Those who open a place come first.
  bigOnesFor(day, ids) {
    if (ids.length === 0) return [];
    const lastBig = Math.max(...this.bigDays.filter((bigDay) => bigDay < day)); // without any it is far away
    const isFirst = lastBig === -Infinity;
    const distance = day - lastBig;
    const openers = ids.filter((id) => this.opensPlace(id));
    if (openers.length > 0) {
      const isTime = isFirst ? this.isDayBetween(day, FIRST_BIG) : distance >= PLACE_REST;
      return isTime ? openers : [];
    }
    if (isFirst) return this.isDayBetween(day, FIRST_BIG) ? ids : [];
    const isPlaceMissing = this.members.some((id) => this.opensPlace(id));
    const rest = isPlaceMissing ? { ...BIG_REST, least: BIG_REST.most } : BIG_REST; // the place may be free again soon
    return this.isDayBetween(distance, rest) ? ids : [];
  }

  // Every day between the first and the last one is as likely as the others.
  isDayBetween(day, { least, most }) {
    if (day < least) return false;
    const daysLeft = most - day + 1;
    return daysLeft <= 1 || this.random() * daysLeft < 1;
  }

  // Everybody of a role who can come on a day. "guests" have a place on it already.
  freeOnes(role, day, away, guests) {
    const hasRoomForAnimal = this.hasRoomForAnimal(day, guests);
    return this.members.filter((id) => {
      const { role: ownRole, isAnimal } = this.settingsOf(id);
      if (ownRole !== role || away.includes(id) || !this.mayCome(id)) return false;
      const { lastPlanned } = this.history.get(id);
      const restDays = isAnimal ? ANIMAL_DAYS - 1 : 1; // so an animal is never there twice in the days that are counted
      const isRested = lastPlanned < day - restDays;
      const hasRoom = !isAnimal || hasRoomForAnimal;
      return isRested && hasRoom && this.canBeOffered(id) && this.isBack(id, day);
    });
  }

  // Most guests may come before their time when a day needs somebody, a rare one never does.
  isBack(id, day) {
    const { isRare = false } = this.settingsOf(id);
    return !isRare || this.history.get(id).nextDay <= day;
  }

  get mostAnimalsLately() {
    return this.hasEffect(MORE_ANIMALS) ? ANIMALS_INVITED : MOST_ANIMALS_LATELY;
  }

  hasRoomForAnimal(day, guests) {
    const isAnimal = (id) => this.settingsOf(id).isAnimal;
    const today = guests.filter(isAnimal).length;
    const lately = this.members.filter((id) => isAnimal(id) && this.wasThereLately(id, day)).length;
    return today < ANIMALS_PER_DAY && today + lately < this.mostAnimalsLately;
  }

  wasThereLately(id, day) {
    const { lastPlanned } = this.history.get(id);
    return lastPlanned > day - ANIMAL_DAYS && lastPlanned < day;
  }

  // ---- what guests add to the game
  // The history knows what has had a yes, so nothing else has to be remembered.
  hasEffect(effect) {
    if (this.isPlaceOpen(effect)) return true;
    return this.members.some((id) => {
      const { visits } = this.settingsOf(id);
      const index = visits.findIndex((visit) => visit.effect === effect);
      return index >= 0 && this.history.get(id).visitsDone > index;
    });
  }

  // What the next visit of a guest adds, or nothing.
  nextEffectOf(id) {
    const { visits } = this.settingsOf(id);
    const { effect } = visits[this.visitIndexOf(id)];
    return effect;
  }

  // Nobody offers a crane without a harbour.
  canBeOffered(id) {
    const effect = this.nextEffectOf(id);
    return !HARBOUR_EFFECTS.includes(effect) || this.hasEffect('pier');
  }

  opensPlace(id) {
    const effect = this.nextEffectOf(id);
    return MAP_EFFECTS.includes(effect) && !this.hasEffect(effect);
  }

  // Somebody big who still has something to add.
  isBig(id) {
    return this.settingsOf(id).size === 'big' && !this.isOver(id);
  }

  // Visits that nobody has heard yet, from somebody who has added everything. What is there is not offered again.
  hasMoreToTell(id) {
    const { visitsDone } = this.history.get(id);
    const { visits } = this.settingsOf(id);
    return visitsDone < visits.length && !this.nextEffectOf(id);
  }

  // A lasting guest is there for what he adds, and this says that all of it is there.
  // Without an effect in his visits he comes until he has told everything.
  isOver(id) {
    const { role, visits } = this.settingsOf(id);
    if (role !== 'lasting') return false;
    const { visitsDone } = this.history.get(id);
    const hasEffects = visits.some(({ effect }) => effect);
    if (!hasEffects) return visitsDone >= visits.length;
    return visits.every(({ effect }, i) => {
      const isDone = visitsDone > i;
      const isPlaceThere = OPENING_EFFECTS.includes(effect) && this.hasEffect(effect);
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
    return this.longestAgoFirst(due);
  }

  longestAgoFirst(ids) {
    return [...ids].sort((one, other) => this.history.get(one).lastPlanned - this.history.get(other).lastPlanned);
  }

  isDue(id, day) {
    const { isFinished, nextDay, visitsDone } = this.history.get(id);
    const hasToldAll = visitsDone >= this.settingsOf(id).visits.length; // some come for ever and tell it again
    const restAfterStory = STEADY_SUPPLIERS[id] ?? REST_AFTER_STORY;
    const rest = hasToldAll ? restAfterStory : 0;
    return !isFinished && nextDay + rest <= day;
  }

  // For days when nobody is new and nobody is due. Only the half that was seen longest ago is chosen from: a role can have
  // few people, and those with a high chance would come again and again.
  bestRested(ids, day) {
    const isRestedFor = (days) => (id) => this.history.get(id).nextDay + days <= day;
    const longRested = ids.filter(isRestedFor(REST_AFTER_STORY));
    const rested = ids.filter(isRestedFor(0));
    const best = [longRested, rested, ids].find((group) => group.length > 0) ?? [];
    const half = Math.ceil(best.length / 2);
    return this.longestAgoFirst(best).slice(0, half);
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
    if (ids.length === 0) return [];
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
    if (this.isBig(id)) this.bigDays = [...this.bigDays, day].slice(-BIG_DAYS_KEPT);
    past.lastBefore = past.lastPlanned;
    past.lastPlanned = day;
  }

  // Who cannot be offered in this kingdom gives his place to a real decision, and a day that is too short is filled.
  useDay(day, ids) {
    const planned = ids.slice(0, this.dayLength);
    planned.forEach((id) => this.markPlanned(id, day));
    const guests = [];
    planned.forEach((id) => {
      const guest = this.canBeOffered(id) ? id : this.standIn(day, [...planned, ...guests]);
      if (guest) guests.push(guest);
    });
    return this.fillDay(day, guests, planned);
  }

  standIn(day, away) {
    const candidates = ['trade', 'villager', 'funny'].flatMap((role) => this.chooseRole(role, 1, day, away, away));
    const guest = candidates[0] ?? this.anybodyFor(day, away);
    if (guest) this.markPlanned(guest, day);
    return guest;
  }

  // With so few guests somebody sometimes comes two days in a row, so that no day is too short.
  anybodyFor(day, away) {
    const free = this.members.filter((id) => this.mayCome(id) && !away.includes(id) && this.canBeOffered(id) && this.isBack(id, day));
    if (free.length === 0) return undefined;
    const lastDays = free.map((id) => this.history.get(id).lastPlanned);
    const longestAgo = Math.min(...lastDays);
    const equals = free.filter((id) => this.history.get(id).lastPlanned === longestAgo);
    return this.pick(equals); // by chance, or it would always be the same one
  }

  // Forgets who was planned after a day, because these days are planned again.
  forgetAfter(day, plannedDay) {
    this.history.forEach((past, id) => {
      const isForgotten = past.lastPlanned > day && past.lastPlanned <= plannedDay;
      if (isForgotten) this.forget(id, day + 1);
    });
  }

  // Kingdoms that did not write the big days down yet.
  bigDaysFromHistory() {
    const bigOnes = this.members.filter((id) => this.settingsOf(id).size === 'big');
    const days = bigOnes.map((id) => this.history.get(id).lastPlanned);
    const known = days.filter((day) => day > 0);
    return known.sort((one, other) => one - other);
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
    if (this.isBig(id)) this.bigDays = this.bigDays.filter((bigDay) => bigDay !== past.lastPlanned);
    past.lastPlanned = Math.min(past.lastBefore, day - 1);
  }
}
