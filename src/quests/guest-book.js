// Knows every guest, plans the days and remembers what each guest was told.
const TODAYS_PEOPLE = REQUESTS.map(({ name, rank, look, givesItem, words, thanks, sorry, change }) => {
  const quest = { words, thanks, sorry, change };
  return { id: idOf(name), name, group: 'today', rank, look, givesItem, quest };
});

const ROLE_WITHOUT_ENTRY = 'trade'; // for people who are not in roles.js

// Whose present still comes every evening in older kingdoms, although his new visits bring something else.
const FORMER_GIVERS = { bread: 'linus-hum' };

// The guests of today have their own words, roles and days, and some of them a new look.
function guestOfToday(character) {
  const { id, rank, look } = character;
  const { name, group, rank: newRank = rank, role, days, visits } = TODAYS_CAST.get(id);
  const isStory = id === WEDDING.guest;
  const isRare = id in QUESTIONS || GUESTS_WITH_PATIENCE.includes(id); // or somebody who knows the answers would be rich too soon
  const kind = isStory ? 'series' : 'varied';
  const todaysLook = TODAYS_LOOKS[id] ?? look;
  return { id, name, group, rank: newRank, look: todaysLook, givesItem: false, kind, days, type: 'odd', chance: 'often', role, size: '', isAnimal: false, isRare, comesToCourt: COMES_TO_COURT.has(id), visits };
}

function guestOf(character) {
  if (TODAYS_CAST.has(character.id)) return guestOfToday(character);
  const { kind, days, type, chance, gift, effect, later } = STORIES[character.id];
  const firstVisit = { ...character.quest, gift, effect };
  const isAnimal = character.group === 'animals';
  const role = GUEST_ROLES[character.id] ?? ROLE_WITHOUT_ENTRY;
  const size = LASTING_SIZES[character.id] ?? '';
  return { ...character, kind, days, type, chance, role, size, isAnimal, comesToCourt: COMES_TO_COURT.has(character.id), visits: [firstVisit, ...later] };
}

// Kingdoms from the time before the roles have the numbers of plain and odd guests.
const isOldMix = (mix) => 'odd' in mix;

class GuestBook {
  constructor() {
    const oldOnes = [...TODAYS_PEOPLE, ...CAST];
    const oldIds = oldOnes.map(({ id }) => id);
    const newOnes = [...TODAYS_CAST.values()].filter(({ id }) => !oldIds.includes(id));
    const everybody = [...oldOnes, ...newOnes];
    const guests = everybody.map(guestOf);
    this.guests = new Map(guests.map((guest) => [guest.id, guest]));
    this.planner = new DayPlanner([...this.guests.keys()], (id) => this.guests.get(id), { ...DAY_MIX });
    this.requests = []; // everybody who comes, in order; the queue reads it
    this.guestCounts = new Map(); // day -> how many guests come
    this.plannedDay = 0;
    this.morningGifts = {}; // how much of a good comes every evening for ever; the name is that of the older saves
    this.planDate = ''; // the last date whose own guests have been given to a day
    this.planNextDay();
  }

  // The first day that is planned on a date gets the guests of this date, if it has any. All the others come by chance.
  planNextDay() {
    this.plannedDay += 1;
    const guestsOfDate = this.guestsOfDate();
    if (guestsOfDate) this.planDate = localDate();
    const ids = guestsOfDate ? this.planner.useDay(this.plannedDay, guestsOfDate) : this.idsByChance(this.plannedDay);
    const requests = ids.map((id) => this.requestOf(id));
    this.guestCounts.set(this.plannedDay, requests.length);
    this.requests.push(...requests);
  }

  idsByChance(day) {
    const isFirstDay = day === 1;
    return isFirstDay ? this.planner.buildFirstDay(day) : this.planner.buildDay(day);
  }

  // The guests of today's date, or null when nobody has planned it or they have been here already.
  // The simulators and the admin page work without day-plan.js.
  // A plan from the time of other guests is not used at all, or the day would have only a few people.
  guestsOfDate() {
    if (typeof dayPlan === 'undefined') return null;
    const date = localDate();
    if (date === this.planDate) return null;
    const planned = dayPlan.guestsOn(date) ?? [];
    const isUsable = planned.length > 0 && planned.every((id) => this.guests.get(id)?.comesToCourt);
    return isUsable ? planned : null;
  }

  isExpectedAfter(day, id) {
    const { lastPlanned } = this.planner.history.get(id);
    return lastPlanned > day;
  }

  // Forgets what was planned for the days after this one, and plans the next one again.
  planAgainAfter(day) {
    this.requests = this.requests.filter(({ id }) => !this.isExpectedAfter(day, id));
    this.planner.forgetAfter(day, this.plannedDay);
    const daysToForget = [...this.guestCounts.keys()].filter((plannedDay) => plannedDay > day);
    daysToForget.forEach((plannedDay) => this.guestCounts.delete(plannedDay));
    this.plannedDay = day;
    this.planNextDay();
  }

  // Plans the rest of a day that has begun: "done" guests have been here, "waiting" are the ids that stay in the queue,
  // and "count" more are needed. Nobody else is expected any more.
  planRestOfDay(day, { done, waiting, count }) {
    const { planner } = this;
    const expected = this.requests.map(({ id }) => id);
    const stays = (id) => waiting.includes(id);
    const goHome = expected.filter((id) => !stays(id));
    [...goHome, ...waiting].forEach((id) => planner.forget(id, day));
    waiting.forEach((id) => planner.markPlanned(id, day));
    const wasHereToday = [...planner.history.keys()].filter((id) => planner.history.get(id).lastPlanned >= day);
    const wholeDay = planner.buildDay(day, wasHereToday);
    const coming = wholeDay.slice(0, count);
    wholeDay.slice(count).forEach((id) => planner.forget(id, day));
    this.requests = coming.map((id) => this.requestOf(id));
    this.plannedDay = day;
    this.guestCounts = new Map([[day, done + waiting.length + coming.length]]);
  }

  // Whoever had to wait since an earlier day does not come any more. Chance can choose him again.
  dropLateGuests() {
    const count = this.guestCountOf(this.plannedDay);
    this.requests = this.requests.slice(-count);
  }

  // Somebody else for a guest who cannot come, because he stands in the hall already.
  replacementFor(guest, away) {
    const awayIds = [...this.guests.values()].filter(({ name }) => away.includes(name)).map(({ id }) => id);
    const expected = this.requests.map(({ id }) => id);
    const id = this.planner.standIn(this.plannedDay, [...awayIds, ...expected]);
    this.requests = this.requests.filter((request) => request !== guest);
    return this.requestOf(id);
  }

  requestOf(id) {
    const { name, rank, givesItem, visits } = this.guests.get(id);
    const visitIndex = this.planner.visitIndexOf(id);
    const visit = visits[visitIndex];
    const handsOver = givesItem && visitIndex === 0; // only the first request is about the thing in the hand
    return { ...visit, id, name, rank, look: this.lookOf(id, visit.carries), givesItem: handsOver };
  }

  // Some guests do not always carry the same, see CARRIES.
  lookOf(id, carries = '') {
    const usualLook = this.guests.get(id)?.look;
    return carries ? TODAYS_LOOKS[`${id} ${carries}`] : usualLook;
  }

  guestCountOf(day) {
    return this.guestCounts.get(day);
  }

  // Tomorrow is planned before today ends, because its first guests are already waiting in the queue.
  record(request, day, accepted, decisionsToday) {
    const { visits } = this.guests.get(request.id);
    const isToldAgain = this.planner.history.get(request.id).visitsDone >= visits.length; // nothing is added twice
    this.planner.record(request.id, day, accepted);
    if (accepted && !isToldAgain) this.applyLastingEffect(request.effect);
    const isTimeToPlan = decisionsToday >= DECISIONS_BEFORE_PLANNING && this.plannedDay === day;
    if (isTimeToPlan) this.planNextDay();
  }

  // What comes every evening for ever, and from whom: [{ id, change }]
  presentsOfEvening() {
    const { morningGifts } = this;
    const everybody = [...this.guests.values()];
    return Object.entries(morningGifts).map(([key, amount]) => {
      const giver = everybody.find(({ visits }) => visits.some(({ effect }) => effect === key));
      const giverId = giver?.id ?? FORMER_GIVERS[key];
      return { id: giverId, change: { [key]: amount } };
    });
  }

  applyLastingEffect(effect) {
    if (MORNING_EFFECTS.includes(effect)) this.morningGifts[effect] = (this.morningGifts[effect] || 0) + 1;
  }
}
