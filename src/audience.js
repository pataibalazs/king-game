// Everybody who comes before the king, in one queue: the guests of the guest book with their quests, and between them
// the people of stories.js, whose answers lead to news and next chapters.
const STORY_SLOTS = [2, 5, 7]; // places in a day for the people of stories.js; the others belong to the guest book
Object.assign(GUESTS_A_DAY, { plain: 2, odd: 3 }); // so a day begins with eight decisions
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
const SPECIALS_TAKE_PLACES = [4, 14]; // from each of these days on one guest less comes, because of the special visitors
class PatientGuestBook extends GuestBook {
  planNextDay() {
    const { planner } = this;
    const { mix } = planner;
    const taken = Math.min(mix.odd - 1, SPECIALS_TAKE_PLACES.filter((day) => this.plannedDay + 1 >= day).length);
    mix.odd -= taken;
    const canCome = (id) => !(id in GUEST_NEEDS) || this.hasHappened?.(GUEST_NEEDS[id]); // on the first day nothing has
    // When there are no new faces the planner can pick anybody. Do not repeat a finished series or a guest waiting to offer a promise.
    const waiting = new Set(this.requests.map(({ id }) => id));
    planner.members = [...this.guests.keys()].filter((id) => canCome(id) && (this.guests.get(id).chance !== 'soon' || (!waiting.has(id) && !planner.history.get(id).isFinished)));
    Object.entries(RETURNING_USUALLY).forEach(([type, usual]) => {
      const late = planner.members.filter((id) => this.guests.get(id).type === type && planner.isDue(id, this.plannedDay + 1 - LATE_AFTER));
      RETURNING_LIMIT[type] = usual + (late.length > usual ? 1 : 0);
    });
    super.planNextDay();
    mix.odd += taken;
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

  countOf(day) {
    return this.guestBook.guestCountOf(day) + STORY_SLOTS.length + specials.countOf(day) + court.extraPlaces(day);
  }

  // "present" are the names in the hall, so nobody stands there twice.
  next(present) {
    if (this.returning.length > 0) {
      const request = this.returning.shift();
      if (request.errand) this.storybook.called.add(request);
      return request;
    }
    if (this.place >= this.countOf(this.day)) {
      this.day += 1;
      this.place = 0;
      if (this.guestBook.plannedDay < this.day) this.guestBook.planNextDay();
    }
    const ruler = court.callerAt(this.day, this.place, this.countOf(this.day)); // on the day of a trial
    if (ruler) {
      this.place += 1;
      return ruler;
    }
    const away = PIER_PEOPLE.some((name) => present.includes(name)) ? [...present, ...PIER_PEOPLE] : present;
    if (specials.isPlace(this.day, this.place)) {
      this.place += 1;
      return specials.next(away, this.day) ?? this.storybook.next(away);
    }
    const { requests } = this.guestBook;
    const ready = this.errands.isFull ? requests.filter((guest) => !this.leadOf(guest)?.errand) : requests;
    const guest = ready.find(({ name }) => !away.includes(name));
    // A guest had to wait, because he stood in the hall already, or because somebody came with thanks. Then he gets the next place.
    const isLate = ready.length > this.guestPlacesLeft;
    const isStory = !guest || this.storybook.isThanksDue(away) || (STORY_SLOTS.includes(this.ordinaryPlace) && !isLate);
    this.place += 1;
    if (isStory) return this.storybook.next(away);
    requests.splice(requests.indexOf(guest), 1);
    const request = this.introduce(guest);
    if (request.errand) this.storybook.called.add(request);
    return request;
  }

  // Counted without the special visitors.
  get ordinaryPlace() {
    return this.place - specials.before(this.day, this.place);
  }

  // How many places the planned days still have for guests.
  get guestPlacesLeft() {
    const { guestBook, day, ordinaryPlace: place } = this;
    const today = guestBook.guestCountOf(day) - place + STORY_SLOTS.filter((slot) => slot < place).length;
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
