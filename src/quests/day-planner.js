// Decides who comes on which day: two plain people and five odd ones, returning guests first, animals rarely.
const CHANCE_WEIGHTS = { often: 6, sometimes: 3, rarely: 1, veryRarely: 0.3 };
const RETURNING_LIMIT = { plain: 1, odd: 2 }; // the rest of the day belongs to new faces
const ANIMALS_PER_DAY = 1;
const DAYS_AFTER_NO = 8;
const DECISIONS_BEFORE_PLANNING = 2;

class DayPlanner {
  // members: ids; settingsOf(id) gives { kind, days, chance, type, visits, isAnimal }; mix: { plain, odd } guests a day
  // random: like Math.random; the admin page has one that can be repeated
  constructor(members, settingsOf, mix, random = Math.random) {
    this.random = random;
    this.members = members;
    this.settingsOf = settingsOf;
    this.mix = mix;
    this.animalsPerDay = ANIMALS_PER_DAY;
    this.history = new Map(members.map((id) => [id, { visitsDone: 0, nextDay: 1, lastPlanned: -9, isFinished: false, ending: 1 }]));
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

  // Somebody else has chosen the guests of a day. Whoever never comes back by chance (see audience.js) stays like that.
  useDay(day, ids) {
    ids.forEach((id) => {
      const past = this.history.get(id);
      past.lastPlanned = Math.max(past.lastPlanned, day);
    });
    return [...ids];
  }

  // Forgets who was planned after a day, because these days are planned again.
  forgetAfter(day, plannedDay) {
    this.history.forEach((past) => {
      const isForgotten = past.lastPlanned > day && past.lastPlanned <= plannedDay;
      if (isForgotten) past.lastPlanned = day - 1;
    });
  }

  // "away" are people who cannot come on this day.
  buildDay(day, away = []) {
    const guests = [];
    const isFree = (id) => !guests.includes(id) && !away.includes(id) && this.history.get(id).lastPlanned < day - 1;
    const hasRoomFor = (id) => {
      const animals = guests.filter((guest) => this.settingsOf(guest).isAnimal);
      return !this.settingsOf(id).isAnimal || animals.length < this.animalsPerDay;
    };
    Object.entries(this.mix).forEach(([type, wanted]) => {
      const ofType = this.members.filter((id) => this.settingsOf(id).type === type);
      const due = ofType.filter((id) => this.isDue(id, day) && isFree(id));
      due.sort((a, b) => this.history.get(a).nextDay - this.history.get(b).nextDay);
      const returningLimit = this.returningLimitOf(type, day);
      let returningCount = 0;
      due.forEach((id) => {
        const isFull = returningCount >= returningLimit;
        if (isFull || !hasRoomFor(id)) return;
        guests.push(id);
        returningCount += 1;
      });
      for (let count = returningCount; count < wanted; count += 1) {
        const isAllowed = (id) => isFree(id) && hasRoomFor(id);
        const isNew = (id) => this.history.get(id).visitsDone === 0 && this.history.get(id).nextDay <= day;
        const fresh = ofType.filter((id) => isAllowed(id) && isNew(id));
        const anybody = ofType.filter(isAllowed); // everybody has been here already
        const chosen = this.pick(fresh.length ? fresh : anybody);
        if (chosen) guests.push(chosen);
      }
    });
    guests.forEach((id) => { this.history.get(id).lastPlanned = day; });
    return this.shuffle(guests);
  }

  returningLimitOf(type) {
    return RETURNING_LIMIT[type];
  }

  isDue(id, day) {
    const past = this.history.get(id);
    return past.visitsDone > 0 && !past.isFinished && past.nextDay <= day;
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

  shuffle(ids) {
    const keyed = ids.map((id) => ({ id, key: this.random() }));
    keyed.sort((a, b) => a.key - b.key);
    return keyed.map(({ id }) => id);
  }
}
