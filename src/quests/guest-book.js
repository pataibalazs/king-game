// Knows every guest, plans the days and remembers what each guest was told.
const TODAYS_PEOPLE = REQUESTS.map(({ name, rank, look, givesItem, words, thanks, sorry, change }) => {
  const quest = { words, thanks, sorry, change };
  return { id: idOf(name), name, group: 'today', rank, look, givesItem, quest };
});

function guestOf(character) {
  const { kind, days, type, chance, gift, effect, later } = STORIES[character.id];
  const firstVisit = { ...character.quest, gift, effect };
  const isAnimal = character.group === 'animals';
  return { ...character, kind, days, type, chance, isAnimal, visits: [firstVisit, ...later] };
}

class GuestBook {
  constructor() {
    const everybody = [...TODAYS_PEOPLE, ...CAST];
    const guests = everybody.map(guestOf);
    this.guests = new Map(guests.map((guest) => [guest.id, guest]));
    this.planner = new DayPlanner([...this.guests.keys()], (id) => this.guests.get(id), { ...GUESTS_A_DAY });
    this.requests = []; // everybody who comes, in order; the queue reads it
    this.guestCounts = new Map(); // day -> how many guests come
    this.plannedDay = 0;
    this.morningGifts = {};
    this.planNextDay();
  }

  planNextDay() {
    this.plannedDay += 1;
    const ids = this.planner.buildDay(this.plannedDay);
    const requests = ids.map((id) => this.requestOf(id));
    this.guestCounts.set(this.plannedDay, requests.length);
    this.requests.push(...requests);
  }

  requestOf(id) {
    const { name, rank, look, givesItem, visits } = this.guests.get(id);
    const visitIndex = this.planner.visitIndexOf(id);
    const visit = visits[visitIndex];
    const handsOver = givesItem && visitIndex === 0; // only the first request is about the thing in the hand
    return { ...visit, id, name, rank, look, givesItem: handsOver };
  }

  guestCountOf(day) {
    return this.guestCounts.get(day);
  }

  // Tomorrow is planned before today ends, because its first guests are already waiting in the queue.
  record(request, day, accepted, decisionsToday) {
    this.planner.record(request.id, day, accepted);
    if (accepted) this.applyLastingEffect(request.effect);
    const isTimeToPlan = decisionsToday >= DECISIONS_BEFORE_PLANNING && this.plannedDay === day;
    if (isTimeToPlan) this.planNextDay();
  }

  applyLastingEffect(effect) {
    const { mix } = this.planner;
    if (MORNING_EFFECTS.includes(effect)) this.morningGifts[effect] = (this.morningGifts[effect] || 0) + 1;
    if (effect === 'guest') mix.odd += 1;
    if (effect === 'animals') this.planner.animalsPerDay += 1;
    if (effect === 'odd' && mix.plain > 1) {
      mix.plain -= 1;
      mix.odd += 1;
    }
  }
}
