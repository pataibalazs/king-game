// Everybody who comes before the king, in one queue: the guests of the guest book with their quests, and between them
// the people of stories.js, whose answers lead to news and next chapters.
const STORY_SLOTS = []; // places in a day for the people of stories.js, for example [2, 5]; now none of them comes
const HAS_STORY_PEOPLE = STORY_SLOTS.length > 0;
if (HAS_STORY_PEOPLE) TODAYS_PEOPLE.forEach(({ id }) => { STORIES[id].chance = 'often'; }); // stories begin with their first answers
const NEVER = 99999; // a day
const MAGIC_GUESTS = 3; // so many guests come while the picture is strange
const QUEUE_LENGTH = 6; // as many as QUEUE_PLACES in visitors.js
// What a yes can open, and the chapter of stories-more.js that has the fact and the news for it.
const PLACE_CHAPTERS = {
  pier: 'harbour-plans', kitchen: 'kitchen-door', forest: 'forest-path', inn: 'inn-sign', crane: 'harbour-crane', lighthouse: 'harbour-light',
};
// The places open by themselves, one after the other: on the morning of this day at the latest.
const PLACE_DAYS = { pier: 4, kitchen: 8, forest: 13, inn: 18, crane: 23, lighthouse: 28 };
const goneFact = (id) => `gone-${id}`; // among the facts of the stories, because they are saved
const EFFECT_NEWS = {
  gold: 'From now on, a gold coin comes in every evening.',
  bread: 'From now on, there is one more loaf every evening.',
  wood: 'From now on, a fresh log lies at the gate every evening.',
  people: 'From now on, somebody moves in every evening.',
  guest: 'The horn was heard far away. Sillier people come now.',
  animals: 'The animals told their friends about the king.',
  odd: 'Stranger and stranger guests are on their way.',
  tower: 'A new tower stands by the castle. It leans a little.',
  garden: 'A maze grows around the potato. I mean, the lion.',
  night: 'The night watch has a lantern now. He found the door.',
};

class Audience {
  constructor() {
    this.guestBook = new GuestBook();
    this.storybook = createStorybook();
    this.effects = new RunningEffects(); // what guests still bring
    this.day = 1; // of the next one who joins the queue
    this.place = 0;
    this.returning = []; // those who stood in the queue when the game was closed
    this.magic = null; // { effect, left }: for how many more guests the picture is strange
    this.guestBook.planner.isPlaceOpen = (effect) => this.isPlaceOpen(effect);
    this.guestBook.planner.isGone = (id) => this.storybook.facts.has(goneFact(id)) || this.effects.missionOf(id) !== undefined; // nobody sells a second one while the first one runs
  }

  // The day is over: what earlier answers and those of today bring now. Returns the new amounts; the second time they stay as they are.
  endDay(day, amounts) {
    const presents = [...this.guestBook.presentsOfEvening(), ...this.presentsOfQueen()];
    return this.effects.endDay(day, amounts, presents);
  }

  get isMarried() {
    return this.storybook.facts.has(goneFact(WEDDING.guest));
  }

  presentsOfQueen() {
    const { guest, everyEvening } = WEDDING;
    return this.isMarried ? [{ id: guest, change: everyEvening }] : [];
  }

  openPlacesOf(day) {
    const due = Object.keys(PLACE_DAYS).filter((effect) => PLACE_DAYS[effect] <= day);
    due.forEach((effect) => this.storybook.settle(PLACE_CHAPTERS[effect]));
  }

  // What a yes starts besides its change: luck, a mission, an illness and the wedding.
  begin(request, day) {
    if (request.mission) this.effects.begin(request.id, { ...effectOfMission(request.mission), atOnce: request.change });
    if (request.isInvention) this.effects.begin(request.id, { ...inventionOf(request.id), atOnce: request.change });
    if (request.isIll) this.effects.begin(request.id, illnessOf(request.id));
    const luck = drawLuck(request, day);
    if (luck) this.effects.begin(request.id, { left: luck.change, evenings: 1, line: luck.line });
    const leavesForEver = luck?.isLast || request.isWedding;
    if (leavesForEver) this.storybook.facts.add(goneFact(request.id));
  }

  // Somebody from the village who wants an open mission to end, a few days after it has begun and then again and again.
  visitorsAboutMissions() {
    const open = this.effects.missions.filter(({ isOpen, isStopping }) => isOpen && !isStopping);
    const due = open.filter(({ id, lived = 0 }) => lived > 0 && lived % MISSIONS[id].asksEvery === 0);
    return due.map(({ id }) => ({ id: `${PLEA_VISIT}${id}`, isForced: false }));
  }

  // What somebody says who stands before the king now. The one whom he complains about can be gone already.
  readyRequest(request, day, amounts) {
    const isTooLate = isPlea(request) && this.effects.missionOf(missionGuestOf(request)) === undefined;
    return readyRequest({ ...request, ...(isTooLate && { isTooLate }) }, day, amounts);
  }

  // Counts the guests who see the magic. A new one takes the place of the old one.
  countMagic(request, accepted) {
    if (this.magic) {
      const left = this.magic.left - 1;
      this.magic = left > 0 ? { ...this.magic, left } : null;
    }
    if (accepted && request.magic) this.magic = { effect: request.magic, left: MAGIC_GUESTS };
  }

  isPlaceOpen(effect) {
    const { storybook } = this;
    const { [effect]: chapterId } = PLACE_CHAPTERS;
    const chapter = storybook.chapters.get(chapterId);
    if (!chapter) return false; // it opens nothing on the map
    return storybook.facts.has(chapter.fact.yes);
  }

  // Name and look of anybody who can stand before the king, or undefined.
  // carries: what the guest had with him on that visit, when it is not always the same
  personOf(id, carries) {
    const visitor = realmVisitorsById.get(id);
    if (visitor) return { ...visitor, look: REALM_LOOKS[id] };
    const guest = this.guestBook.guests.get(id);
    return guest && { ...guest, look: this.guestBook.lookOf(id, carries) };
  }

  roleOf(id) {
    return this.guestBook.guests.get(id)?.role;
  }

  // Lets the visitors of realm-visitors.js take places among the first requests of a day. Returns the new requests.
  makeRoomFor(visitors, requests, day) {
    const { planner, guests } = this.guestBook;
    const isExpected = ({ id }) => requests.some((request) => request.id === id); // the admin panel can move somebody to the next day
    const newVisitors = visitors.filter((visitor) => !isExpected(visitor));
    const { requests: coming, leaving } = withRealmVisitors(requests, newVisitors, (id) => this.roleOf(id));
    const guestsWhoLeave = leaving.filter(({ id }) => guests.has(id));
    guestsWhoLeave.forEach(({ id }) => planner.forget(id, day));
    return coming;
  }

  countOf(day) {
    return this.guestBook.guestCountOf(day) + STORY_SLOTS.length;
  }

  // "present" are the names in the hall, so nobody stands there twice.
  next(present) {
    if (this.returning.length > 0) return this.returning.shift();
    if (this.place >= this.countOf(this.day)) {
      this.day += 1;
      this.place = 0;
      if (this.guestBook.plannedDay < this.day) this.guestBook.planNextDay();
    }
    const away = present;
    const { requests } = this.guestBook;
    const free = requests.find(({ name }) => !away.includes(name));
    const guest = free || HAS_STORY_PEOPLE ? free : this.guestBook.replacementFor(requests[0], away);
    const isLate = requests.length > this.guestPlacesLeft; // a guest had to wait, because he stood in the hall already
    const isStory = !guest || (STORY_SLOTS.includes(this.place) && !isLate);
    this.place += 1;
    if (isStory) {
      const expected = requests.map(({ name }) => name); // some guests also play a part in a story, but first they come as guests
      return this.storybook.next([...away, ...expected]);
    }
    this.guestBook.requests = this.guestBook.requests.filter((request) => request !== guest);
    if (isOfTheRealm(guest)) return guest;
    const latestRequest = this.guestBook.requestOf(guest.id); // he may have been here since he was planned
    return this.introduce(latestRequest);
  }

  // A saved kingdom is opened again. When today's date has guests of its own, they come on the first day that has not
  // begun yet. This happens before anybody can be seen; the others of that day go home and the stories wait.
  beginDate(day, decisions) {
    const { guestBook, storybook } = this;
    const hasBegun = decisions > 0;
    const lastDay = hasBegun ? day : day - 1; // the last one that stays as it is
    const isPlanned = guestBook.plannedDay > lastDay;
    if (!isPlanned || !guestBook.guestsOfDate()) return;
    const stillToCome = hasBegun ? Math.max(0, this.countOf(day) - decisions) : 0;
    const goingHome = this.returning.slice(stillToCome);
    const realmVisitors = goingHome.filter(isOfTheRealm);
    const storyPeople = goingHome.filter((request) => !guestBook.guests.has(request.id) && !isOfTheRealm(request));
    this.returning = this.returning.slice(0, stillToCome);
    storybook.waiting.unshift(...storyPeople);
    guestBook.planAgainAfter(lastDay);
    if (this.day <= lastDay) return; // nobody of the new day was in the queue yet
    Object.assign(this, { day: lastDay + 1, place: 0 });
    guestBook.dropLateGuests();
    this.expectAgain(realmVisitors, this.day);
  }

  // Whether the guests of today's date are still on their way from the server, and nobody has seen them yet.
  get isExpectingPlan() {
    if (typeof dayPlan === 'undefined') return false;
    const date = localDate();
    const hadItsGuests = this.guestBook.planDate === date;
    return !hadItsGuests && dayPlan.isExpecting(date);
  }

  // Before the doors open for a new day. "requests" are those who wait outside, chosen by chance while nobody knew the
  // guests of the date. When these are known now, they come instead. Returns who waits outside from now on.
  inviteLate(requests, day) {
    if (!this.guestBook.guestsOfDate()) return requests;
    this.returning = [...requests];
    this.beginDate(day, 0);
    const coming = [];
    requests.forEach(() => {
      const present = coming.map(({ name }) => name);
      const request = this.next(present);
      coming.push(request);
    });
    return coming;
  }

  // The tax collector and the angry villagers come whatever the date is. They get their places before the queue is filled.
  expectAgain(realmVisitors, day) {
    const { guestBook } = this;
    const first = guestBook.requests.slice(0, QUEUE_LENGTH);
    const others = guestBook.requests.slice(QUEUE_LENGTH);
    const coming = this.makeRoomFor(realmVisitors, first, day);
    guestBook.requests = [...coming, ...others];
  }

  // Whether somebody is on the way who does not belong to the guests of today.
  get isExpectingOthers() {
    const { guests, requests } = this.guestBook;
    const isOther = (request) => !isOfTheRealm(request) && !guests.get(request.id)?.comesToCourt;
    return this.returning.some(isOther) || requests.some(isOther);
  }

  // A kingdom from the time of other guests, who do not come any more. Whoever belongs to today and stood in the queue stays
  // there, and new guests take the other places of this day. All later days are planned anew.
  leaveOthersOut(day, decisions) {
    const { guestBook } = this;
    const placesLeft = Math.max(1, guestBook.planner.dayLength - decisions);
    guestBook.planner.comeBackAll(day);
    guestBook.requests = [];
    const known = this.returning.filter((request) => isOfTheRealm(request) || guestBook.guests.get(request.id)?.comesToCourt);
    const staying = known.slice(0, placesLeft);
    const fromTheRealm = staying.filter(isOfTheRealm);
    const waiting = staying.filter((request) => !isOfTheRealm(request)).map(({ id }) => id);
    guestBook.planRestOfDay(day, { done: decisions + fromTheRealm.length, waiting, count: placesLeft - staying.length });
    Object.assign(this, { returning: staying, day, place: decisions + staying.length });
  }

  // How many places the planned days still have for guests.
  get guestPlacesLeft() {
    const { guestBook, day, place } = this;
    const today = guestBook.guestCountOf(day) - place + STORY_SLOTS.filter((slot) => slot < place).length;
    return guestBook.plannedDay > day ? today + guestBook.guestCountOf(guestBook.plannedDay) : today;
  }

  // Gives a guest a voice, and the first eight what their first answer leads to.
  introduce(guest) {
    const firstTime = REQUESTS.find(({ words }) => words === guest.words);
    return { ...guest, ...CAST_VOICES[guest.id], ...(firstTime && STORY_STARTS[firstTime.voice]) };
  }

  record(request, day, accepted, decisionsToday) {
    if (this.guestBook.guests.has(request.id)) this.recordGuest(request, day, accepted, decisionsToday);
    if (isAboutMission(request)) this.settleMission(request, accepted);
    this.storybook.record(request, accepted);
  }

  // The answer to somebody who was stopped, or who only heard of it.
  settleMission(request, accepted) {
    if (isRevenge(request)) return;
    const guestId = missionGuestOf(request);
    if (accepted) this.effects.stop(guestId);
    else this.effects.goOnWith(guestId);
  }

  recordGuest(request, day, accepted, decisionsToday) {
    this.guestBook.record(request, day, accepted, decisionsToday);
    const { [request.effect]: news } = EFFECT_NEWS;
    const { [request.effect]: chapterId } = PLACE_CHAPTERS;
    if (accepted && news) this.storybook.news.push(news);
    if (accepted && chapterId) this.storybook.settle(chapterId);
    const goesOnElsewhere = HAS_STORY_PEOPLE && !accepted && request.then?.no; // the story of a no is told in stories.js
    if (goesOnElsewhere) this.guestBook.planner.history.get(request.id).lastPlanned = NEVER; // so he is never free again
  }
}
