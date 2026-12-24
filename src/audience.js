// Everybody who comes before the king, in one queue: the guests of the guest book with their quests, and between them
// the people of stories.js, whose answers lead to news and next chapters.
// A day is short: five or six decisions, then it is evening and the king sees what came of them. Who has which place:
//   guest    the guest book          story    the people of stories.js
//   regular  court/regulars.js       special  everybody else of specials.js          lesson  the advisor on the first two days
const FIRST_DAYS = ['lesson:hello guest story guest lesson:chair', 'lesson:price guest story special guest', 'guest regular story guest special'];
const DAYS = ['guest story regular guest special story', 'regular guest special guest regular story', 'guest regular story guest story special', 'guest regular special guest story regular'];
const GUESTS_IN_A_DAY = { plain: 1, odd: 1, most: 3 };
const GUESTS_AT_FIRST = GUESTS_A_DAY.odd; // what the stories make of it lasts: "one more guest will come every day"
TODAYS_PEOPLE.forEach(({ id }) => { STORIES[id].chance = 'often'; }); // stories begin with their first answers
const NEVER = 99999; // a day
const REST_OF_REGULARS = 20; // days
const PIER_PEOPLE = ['Marnie the Fishwife', NEW_PEOPLE.nell.name]; // each of them can open the harbour, so they never meet
const EFFECT_NEWS = {
  gold: 'From now on, a gold coin comes in every morning.',
  bread: 'From now on, there is one more loaf every morning.',
  wood: 'From now on, a fresh log lies at the gate every morning.',
  people: 'From now on, somebody moves in every morning.',
  guest: 'Word gets around: one more guest will come every day.',
  animals: 'The animals told their friends about the king.',
  odd: 'Stranger and stranger guests are on their way.',
  tower: 'A new tower stands by the castle. It leans a little.',
  garden: 'A maze grows around the potato. I mean, the lion.',
  night: 'The night watch has a lantern now. He found the door.',
  rethink: 'The king may change his mind now. He is not sure yet.',
  tomorrow: 'A telescope looks into tomorrow. It is cloudy there.',
};

// Some guests only come when something has happened, see GUEST_NEEDS in guests/kit.js. And there are so many guests with
// long stories that new faces wait a little when too many old ones are late.
const RETURNING_USUALLY = { ...RETURNING_LIMIT };
const LATE_AFTER = 4; // days
class PatientGuestBook extends GuestBook {
  planNextDay() {
    const { planner } = this;
    const usualMix = planner.mix;
    const { plain, most } = GUESTS_IN_A_DAY;
    planner.mix = { plain, odd: clamp(GUESTS_IN_A_DAY.odd + usualMix.odd - GUESTS_AT_FIRST, 1, most - plain) };
    const canCome = (id) => !(id in GUEST_NEEDS) || this.hasHappened?.(GUEST_NEEDS[id]); // on the first day nothing has
    // When there are no new faces the planner can pick anybody. Do not repeat a finished series or a guest waiting to offer a promise.
    const waiting = new Set(this.requests.map(({ id }) => id));
    planner.members = [...this.guests.keys()].filter((id) => canCome(id) && (this.guests.get(id).chance !== 'soon' || (!waiting.has(id) && !planner.history.get(id).isFinished)));
    Object.entries(RETURNING_USUALLY).forEach(([type, usual]) => {
      const late = planner.members.filter((id) => this.guests.get(id).type === type && planner.isDue(id, this.plannedDay + 1 - LATE_AFTER));
      RETURNING_LIMIT[type] = usual + (late.length > usual ? 1 : 0);
    });
    super.planNextDay();
    planner.mix = usualMix;
  }
}

class Audience {
  constructor() {
    this.guestBook = new PatientGuestBook();
    this.storybook = createStorybook();
    this.guestBook.hasHappened = (fact) => this.storybook.facts.has(fact);
    this.errands = new ErrandBook(this.storybook);
    this.day = 1; // of the next one who joins the queue
    this.place = 0;
    this.returning = []; // those who stood in the queue when the game was closed
  }

  get morningGifts() {
    return this.guestBook.morningGifts;
  }

  // Who has which place on a day, for example ['guest', 'story', 'regular', 'guest', 'special', 'story'].
  planOf(day) {
    const plan = (FIRST_DAYS[day - 1] ?? DAYS[day % DAYS.length]).split(' ');
    const guests = this.guestBook.guestCountOf(day);
    const usual = plan.filter((kind) => kind === 'guest').length;
    for (let i = usual; i < guests; i += 1) plan.splice(plan.length - 1, 0, 'guest');
    for (let i = guests; i < usual; i += 1) plan.splice(plan.lastIndexOf('guest'), 1);
    return plan;
  }

  countOf(day) {
    return this.planOf(day).length + court.extraPlaces(day);
  }

  // After loading: the next one who joins comes after those who stand in the queue. It is the same place as before, unless
  // the days had another length when the kingdom was saved.
  settle(day, decisions, waiting) {
    this.day = day;
    this.place = Math.min(decisions, this.countOf(day)) + waiting;
    while (this.place >= this.countOf(this.day)) {
      this.place -= this.countOf(this.day);
      this.nextDay();
    }
  }

  nextDay() {
    this.day += 1;
    if (this.guestBook.plannedDay < this.day) this.guestBook.planNextDay();
  }

  // "present" are the names in the hall, so nobody stands there twice.
  next(present) {
    if (this.returning.length > 0) {
      const request = this.returning.shift();
      if (request.errand) this.storybook.called.add(request);
      return request;
    }
    if (this.place >= this.countOf(this.day)) {
      this.place = 0;
      this.nextDay();
    }
    const ruler = court.callerAt(this.day, this.place, this.countOf(this.day)); // on the day of a trial
    if (ruler) {
      this.place += 1;
      return ruler;
    }
    const away = PIER_PEOPLE.some((name) => present.includes(name)) ? [...present, ...PIER_PEOPLE] : present;
    const [kind, name] = (this.planOf(this.day)[this.place] ?? 'guest').split(':');
    const special = kind === 'lesson' ? specials.lesson(name) : ['regular', 'special'].includes(kind) ? specials.next(away, this.day, kind) : null;
    if (special) {
      this.place += 1;
      return special;
    }
    const { requests } = this.guestBook;
    const ready = this.errands.isFull ? requests.filter((guest) => !this.leadOf(guest)?.errand) : requests;
    const guest = ready.find(({ name }) => !away.includes(name));
    // A guest had to wait, because he stood in the hall already, or because somebody came with thanks. Then he gets the next place.
    const isLate = ready.length > this.guestPlacesLeft;
    const isStory = !guest || this.storybook.isThanksDue(away) || (kind !== 'guest' && !isLate);
    this.place += 1;
    if (isStory) return this.storybook.next(away);
    requests.splice(requests.indexOf(guest), 1);
    const request = this.introduce(guest);
    if (request.errand) this.storybook.called.add(request);
    return request;
  }

  // How many places the planned days still have for guests.
  get guestPlacesLeft() {
    const { guestBook, day, place } = this;
    const today = this.planOf(day).slice(place).filter((kind) => kind === 'guest').length;
    return guestBook.plannedDay > day ? today + guestBook.guestCountOf(guestBook.plannedDay) : today;
  }

  leadOf({ id, words }) {
    return GUEST_LEADS[id]?.[this.guestBook.guests.get(id).visits.findIndex((visit) => visit.words === words)];
  }

  // Gives a guest a voice, the first eight what their first answer leads to, and some what belongs to this visit only.
  introduce(guest) {
    const firstTime = REQUESTS.find(({ words }) => words === guest.words);
    const lead = this.leadOf(guest);
    const request = { ...guest, ...CAST_VOICES[guest.id], ...(firstTime && STORY_STARTS[firstTime.voice]), ...lead, look: lead?.look ? { ...guest.look, ...lead.look } : guest.look };
    const visit = this.guestBook.guests.get(guest.id).visits.findIndex(({ words }) => words === guest.words);
    return courtScales.weigh(request, `${guest.id}#${visit}`);
  }

  record(request, day, accepted, decisionsToday) {
    if (this.guestBook.guests.has(request.id)) this.recordGuest(request, day, accepted, decisionsToday);
    this.storybook.record(request, accepted);
    this.errands.record(request, accepted);
  }

  recordGuest(request, day, accepted, decisionsToday) {
    const { mix } = this.guestBook.planner;
    this.guestBook.record(request, day, accepted, decisionsToday);
    this.letOthersGoFirst(request.id);
    mix.plain = GUESTS_A_DAY.plain; // an odd guest more is no plain one less, or new plain faces would never have a place
    const { [request.effect]: news } = EFFECT_NEWS;
    if (accepted && news) this.storybook.news.push(news);
    if (accepted && request.effect === 'pier') this.storybook.openHarbour();
    const goesOnElsewhere = !accepted && request.then?.no; // the story of a no is told in stories.js
    if (goesOnElsewhere) this.guestBook.planner.history.get(request.id).lastPlanned = NEVER; // so he is never free again
  }

  // Some guests come for ever. When they have told everything they rest, so the others can go on with their stories.
  letOthersGoFirst(id) {
    const { planner, guests } = this.guestBook;
    const past = planner.history.get(id);
    if (!past.isFinished && past.visitsDone >= guests.get(id).visits.length) past.nextDay += REST_OF_REGULARS;
  }
}
