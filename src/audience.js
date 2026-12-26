// Everybody who comes before the king, in one queue: the guests of the guest book with their quests, and between them
// the people of stories.js, whose answers lead to news and next chapters.
// A day has seven visitors. In the tests, on the admin page and on a date with guests of its own all of them are guests of
// the guest book. In a kingdom with a court some of the places belong to others:
//   guest    the guest book          story    the people of stories.js
//   regular  court/regulars.js       special  everybody else of specials.js          lesson  the advisor on the first two days
//   hard     whoever comes because of a hard time, see court/hard-times.js                club    court/clubs.js
//   country  somebody from the other countries, or because of them, see realm/visitors.js     town    who asks for a building, see town/town.js
// A story has a place on every day, so its next part comes while the king still knows the last one.
const FIRST_DAYS = [
  'lesson:hello guest story guest lesson:chair guest guest', 'lesson:price guest story guest special guest regular', 'guest regular story guest special guest guest',
];
const DAYS = [
  'guest story regular guest special regular guest', 'guest regular special story guest special regular',
  'regular guest story special regular guest special', 'guest special story regular guest regular guest',
];
const OWN_PLACES = { club: 'clubs', town: 'town', country: 'country-visitors', founder: 'founders' }; // kinds whose part takes the place of a guest when it needs one, in this order
const STORY_SLOTS = []; // the simulators play without a court, and there nobody of stories.js has a place
const GUEST = 'guest';
// how many guests -> of which role, in turn
const COURT_MIXES = {
  2: [{ villager: 1, funny: 0, trade: 1, lasting: 0 }, { villager: 0, funny: 1, trade: 0, lasting: 1 }],
  3: [{ villager: 1, funny: 1, trade: 1, lasting: 0 }, { villager: 1, funny: 0, trade: 1, lasting: 1 }],
  4: [{ villager: 1, funny: 1, trade: 1, lasting: 1 }],
  5: [{ villager: 2, funny: 1, trade: 1, lasting: 1 }],
  6: [{ villager: 2, funny: 2, trade: 1, lasting: 1 }],
};
const hasCourt = () => typeof court !== 'undefined'; // the files of court/ come later, and not every page has them
// In a young kingdom some kinds of people do not come yet, see NEWCOMERS in founders/founders.js. Guests have their places.
const isTooEarly = (kind, day) => hasCourt() && Boolean(kingdom.part('founders')?.isTooEarly(kind.split(':')[0], day));
const placesOf = (day) => FIRST_DAYS[day - 1]?.split(' ') ?? DAYS[day % DAYS.length].split(' ').map((kind) => (isTooEarly(kind, day) ? GUEST : kind));
const isGuestPlace = (kind) => kind === GUEST;
// On a day of its own everybody belongs to one thing, and all others come a day later. Each part has isOn(day) and guestAt(place, names in the hall), see life/special-days.js.
const DAYS_OF_THEIR_OWN = ['special-days', 'cases'];
const keeperOf = (day) => (hasCourt() ? DAYS_OF_THEIR_OWN.map((name) => kingdom.part(name)).find((part) => part?.isOn(day)) : undefined);
const isTravelDay = (day) => hasCourt() && Boolean(kingdom.part('journey')?.isDayOf(day)); // the king is not at home, see court/journey.js
const isSpecialDay = (day) => isTravelDay(day) || Boolean(keeperOf(day));
const NEVER = 99999; // a day
const MAGIC_GUESTS = 3; // so many guests come while the picture is strange
const QUEUE_LENGTH = 4; // as many as QUEUE_PLACES in visitors.js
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
  rethink: 'The king may change his mind now. He is not sure yet.',
  tomorrow: 'A telescope looks into tomorrow. It is cloudy there.',
};

// Some guests only come when something has happened, see GUEST_NEEDS in guests/kit.js, and those who come "soon" are not
// asked again while they are on their way or when they have told everything.
class PatientGuestBook extends GuestBook {
  planNextDay() {
    const { planner } = this;
    if (isSpecialDay(this.plannedDay + 1)) {
      this.plannedDay += 1;
      this.guestCounts.set(this.plannedDay, 0);
      return;
    }
    planner.canBeOffered = (id) => this.canCome(id) && DayPlanner.prototype.canBeOffered.call(planner, id);
    planner.mix = this.mixOf(this.plannedDay + 1);
    super.planNextDay();
  }

  mixOf(day) {
    const isWholeDay = !hasCourt() || this.guestsOfDate();
    if (isWholeDay) return { ...DAY_MIX };
    const mix = { ...inTurn(COURT_MIXES[placesOf(day).filter(isGuestPlace).length], day) };
    return kingdom.part('byname')?.mixFor(mix, day) ?? mix;
  }

  // Queen Judith has a chair beside his already, see court/queen.js.
  get hasOtherQueen() {
    return hasCourt() && kingdom.part('queen')?.end === 'thrones';
  }

  canCome(id) {
    const { [id]: need } = GUEST_NEEDS;
    if (need && !this.hasHappened?.(need)) return false; // on the first day nothing has
    if (id === WEDDING.guest && this.planner.visitIndexOf(id) === WEDDING.visit && this.hasOtherQueen) return false;
    const isExpected = this.requests.some((request) => request.id === id);
    return this.guests.get(id).chance !== 'soon' || (!isExpected && !this.planner.history.get(id).isFinished);
  }
}

class Audience {
  constructor() {
    if (hasCourt()) TODAYS_PEOPLE.forEach(({ id }) => { STORIES[id].chance = 'often'; }); // stories begin with their first answers
    this.guestBook = new PatientGuestBook();
    this.storybook = createStorybook();
    this.guestBook.hasHappened = (fact) => this.storybook.facts.has(fact);
    this.errands = new ErrandBook(this.storybook);
    this.effects = new RunningEffects(); // what guests still bring
    this.day = 1; // of the next one who joins the queue
    this.place = 0;
    this.returning = []; // those who stood in the queue when the game was closed
    this.magic = null; // { effect, left }: for how many more guests the picture is strange
    this.guestBook.planner.isPlaceOpen = (effect) => this.isPlaceOpen(effect);
    this.guestBook.planner.isGone = (id) => this.storybook.facts.has(goneFact(id));
  }

  // The day is over: what earlier answers and those of today bring now. Returns the new amounts; the second time they stay as they are.
  endDay(day, amounts) {
    const ofGuests = this.guestBook.presentsOfEvening();
    const scaled = hasCourt() ? ofGuests.map(({ id, change }) => ({ id, change: court.scaled(change) })) : ofGuests; // more in a larger kingdom
    const presents = [...scaled, ...this.presentsOfQueen()];
    return this.effects.endDay(day, amounts, presents);
  }

  get isMarried() {
    return this.storybook.facts.has(goneFact(WEDDING.guest));
  }

  presentsOfQueen() {
    const { guest, everyEvening } = WEDDING;
    return this.isMarried ? [{ id: guest, change: everyEvening }] : [];
  }

  // Before that somebody of the stories can ask whether he may open one. With the founders everything begins some days later.
  openPlacesOf(day) {
    const headStart = hasCourt() ? kingdom.part('founders')?.headStart ?? 0 : 0;
    const due = Object.keys(PLACE_DAYS).filter((effect) => PLACE_DAYS[effect] + headStart <= day);
    due.forEach((effect) => this.storybook.settle(PLACE_CHAPTERS[effect]));
  }

  // What a yes starts besides its change: luck, magic and the wedding.
  begin(request, day) {
    const luck = drawLuck(request, day);
    if (luck) this.effects.begin(request.id, { left: luck.change, evenings: 1, line: luck.line });
    const leavesForEver = luck?.isLast || request.isWedding;
    if (leavesForEver) this.storybook.facts.add(goneFact(request.id));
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

  // Who has which place on a day, for example ['guest', 'story', 'guest', 'regular', 'guest', 'special', 'guest'].
  planOf(day) {
    const plan = this.usualPlanOf(day);
    const place = hasCourt() ? kingdom.part('feast-days')?.placeOn(day) ?? -1 : -1; // somebody more, on a real feast
    if (place >= 0) plan.splice(Math.min(place, plan.length), 0, 'feast');
    return plan;
  }

  usualPlanOf(day) {
    const guests = this.guestBook.guestCountOf(day);
    const plan = placesOf(day);
    if (isSpecialDay(day)) return Array(SPECIAL_DAY_GUESTS).fill('day');
    if (!hasCourt() || guests >= plan.length) return Array(guests).fill(GUEST);
    if (isSpecialDay(day - 1)) plan[plan.lastIndexOf(GUEST)] = 'regular'; // yesterday none of those with a long story could come
    const usual = plan.filter(isGuestPlace).length;
    for (let i = usual; i < guests; i += 1) plan.splice(plan.length - 1, 0, GUEST);
    for (let i = guests; i < usual; i += 1) plan.splice(plan.lastIndexOf(GUEST), 1);
    const places = longJokes.placesIn(day, hardTimes.placesIn(day, plan));
    return Object.values(OWN_PLACES).reduce((all, part) => kingdom.part(part)?.placesIn(day, all) ?? all, places);
  }

  // Name and look of anybody who can stand before the king, or undefined.
  personOf(id) {
    const visitor = realmVisitorsById.get(id);
    if (visitor) return { ...visitor, look: REALM_LOOKS[id] };
    if (hasCourt() && isSpecial({ id })) return specials.requestOf({ id }) ?? undefined;
    if (hasCourt() && String(id).startsWith('place:')) return placeMatters.requestOf(id); // somebody in the kitchen, in the forest or at the inn
    return this.guestBook.guests.get(id) ?? this.storybook.chapters.get(id) ?? this.storybook.people.get(id);
  }

  roleOf(id) {
    return this.guestBook.guests.get(id)?.role;
  }

  // Lets the visitors of realm-visitors.js take places among the first requests of a day. Returns the new requests.
  makeRoomFor(visitors, requests, day) {
    if (isSpecialDay(day)) return requests; // the tax collector waits a day, too
    const { planner, guests } = this.guestBook;
    const isExpected = ({ id }) => requests.some((request) => request.id === id); // the admin panel can move somebody to the next day
    const newVisitors = visitors.filter((visitor) => !isExpected(visitor));
    const roleInPlan = (id) => this.roleOf(id) ?? 'lasting'; // whoever is not in the guest book goes last
    const { requests: coming, leaving } = withRealmVisitors(requests, newVisitors, roleInPlan);
    const guestsWhoLeave = leaving.filter(({ id }) => guests.has(id));
    const storyPeople = leaving.filter(({ id }) => this.storybook.chapters.has(id));
    guestsWhoLeave.forEach(({ id }) => planner.forget(id, day));
    this.storybook.waiting.unshift(...storyPeople);
    return hasCourt() ? kingdom.part('journey')?.inTime(coming) ?? coming : coming;
  }

  countOf(day) {
    return this.planOf(day).length + (hasCourt() ? court.extraPlaces(day) + (kingdom.part('ways')?.extraPlaces(day) ?? 0) + (kingdom.part('pocket')?.extraPlaces(day) ?? 0) : 0);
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
    if (hasCourt()) this.sendSpareGuestsHome();
  }

  // Whoever comes because of an earlier answer (a club, a name, a hard time) has the place of a guest. This guest does not wait, or he
  // would take the place of a long story on the next day. Chance can choose him again.
  sendSpareGuestsHome() {
    const { guestBook, day } = this;
    if (guestBook.plannedDay !== day) return;
    const places = this.planOf(day).filter(isGuestPlace).length;
    const canGo = (request) => !request.isForced && !request.errand && !isOfTheRealm(request) && !this.leadOf(request);
    while (guestBook.requests.length > places) {
      const spare = guestBook.requests.findLast(canGo);
      if (!spare) return;
      guestBook.requests = guestBook.requests.filter((request) => request !== spare);
      guestBook.planner.forget(spare.id, day);
    }
  }

  // Where the next one stands in the plan of his day. Somebody whom a thing of the king's pocket has sent away gives his place back, but
  // his turn in the plan is over, so that nobody of that day is missing and nobody comes twice.
  get placeInPlan() {
    return this.place + (hasCourt() ? kingdom.part('pocket')?.freedOn(this.day) ?? 0 : 0);
  }

  // The last places of a day: a ruler on the day of a trial, or somebody who was sent to the end of the queue. Behind them stand those
  // whom a thing of the king's pocket brings back.
  lateCaller() {
    const { day, place } = this;
    const count = this.countOf(day);
    const pocket = kingdom.part('pocket');
    const others = count - (pocket?.lateOnes(day).length ?? 0);
    return court.callerAt(day, place, others) || kingdom.part('ways')?.callerAt(day, place, others - court.extraPlaces(day)) || pocket?.callerAt(this, day, place, count);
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
    const caller = hasCourt() && this.lateCaller();
    if (caller) {
      this.place += 1;
      return caller;
    }
    if (isSpecialDay(this.day)) {
      const { placeInPlan } = this;
      this.place += 1;
      return keeperOf(this.day).guestAt(placeInPlan, present);
    }
    if (this.guestBook.requests[0]?.isForced) { // nobody comes before the tax collector, not even the advisor
      this.place += 1;
      return this.guestBook.requests.shift();
    }
    const away = present;
    const [kind, name] = (this.planOf(this.day)[this.placeInPlan] ?? GUEST).split(':');
    const special = kind === 'lesson' ? specials.lesson(name) : kind === 'feast' ? kingdom.part('feast-days').next(away) : kind === 'hard' ? hardTimes.next(away, this.day, name) : kind === 'joke' ? longJokes.next(away, this.day, name === 'late') : ['regular', 'special'].includes(kind) ? specials.next(away, this.day, kind) : null;
    if (special) {
      this.place += 1;
      return special;
    }
    const visitor = kind in OWN_PLACES ? kingdom.part(OWN_PLACES[kind]).visitorFor(away, this.day) : null;
    if (visitor) {
      this.place += 1;
      return visitor;
    }
    const { requests } = this.guestBook;
    const ready = this.errands.isFull ? requests.filter((guest) => !this.leadOf(guest)?.errand) : requests;
    const free = ready.find(({ name }) => !away.includes(name));
    const isEarly = isTooEarly('story', this.day); // then a guest comes instead of somebody with a story
    const guest = free || (hasCourt() && !isEarly) ? free : this.guestBook.replacementFor(requests[0], away);
    // A guest had to wait, because he stood in the hall already, or because somebody came with thanks. Then he gets the next place.
    const isLate = ready.length > this.guestPlacesLeft;
    const expected = requests.map((request) => request.name); // some guests also play a part in a story, but first they come as guests
    const isStory = !guest || (hasCourt() && (this.storybook.isThanksDue([...away, ...expected]) || (!isGuestPlace(kind) && !isLate && !isEarly)));
    this.place += 1;
    if (isStory) return this.storybook.next([...away, ...expected]);
    this.guestBook.requests = this.guestBook.requests.filter((request) => request !== guest);
    if (isOfTheRealm(guest)) return guest;
    const latestRequest = this.guestBook.requestOf(guest.id); // he may have been here since he was planned
    const request = this.introduce(latestRequest);
    if (request.errand) this.storybook.called.add(request);
    return request;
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
    const storyPeople = goingHome.filter(({ id }) => storybook.chapters.has(id));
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

  // A kingdom from the time of other guests. With a court everybody who is on the way still comes, and all later days have the
  // guests of today. Without it whoever belongs to today and stood in the queue stays there, new guests take the other places
  // of this day, and all later days are planned anew.
  leaveOthersOut(day, decisions) {
    const { guestBook } = this;
    if (hasCourt()) return;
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
    const { guestBook, day, placeInPlan } = this;
    const today = this.planOf(day).slice(placeInPlan).filter(isGuestPlace).length;
    return guestBook.plannedDay > day ? today + guestBook.guestCountOf(guestBook.plannedDay) : today;
  }

  leadOf({ id, words }) {
    return GUEST_LEADS[id]?.[this.guestBook.guests.get(id)?.visits.findIndex((visit) => visit.words === words)];
  }

  // Gives a guest a voice, the first eight what their first answer leads to, and some what belongs to this visit only.
  introduce(guest) {
    const firstTime = REQUESTS.find(({ words }) => words === guest.words);
    const lead = this.leadOf(guest);
    const request = { ...guest, ...CAST_VOICES[guest.id], ...(firstTime && STORY_STARTS[firstTime.voice]), ...lead, look: lead?.look ? { ...guest.look, ...lead.look } : guest.look };
    const visit = this.guestBook.guests.get(guest.id).visits.findIndex(({ words }) => words === guest.words);
    return hasCourt() ? courtScales.weigh(request, `${guest.id}#${visit}`) : request;
  }

  record(request, day, accepted, decisionsToday) {
    if (this.guestBook.guests.has(request.id)) this.recordGuest(request, day, accepted, decisionsToday);
    this.storybook.record(request, accepted);
    this.errands.record(request, accepted);
  }

  recordGuest(request, day, accepted, decisionsToday) {
    this.guestBook.record(request, day, accepted, decisionsToday);
    const { [request.effect]: news } = EFFECT_NEWS;
    const { [request.effect]: chapterId } = PLACE_CHAPTERS;
    if (accepted && news) this.storybook.news.push(news);
    if (accepted && chapterId) this.storybook.settle(chapterId);
    const goesOnElsewhere = hasCourt() && !accepted && request.then?.no; // the story of a no is told in stories.js
    if (goesOnElsewhere) this.guestBook.planner.history.get(request.id).lastPlanned = NEVER; // so he is never free again
  }
}
