// Everybody who comes before the king, in one queue: the guests of the guest book with their quests, and between them
// the people of stories.js, whose answers lead to news and next chapters.
const STORY_SLOTS = [2, 5]; // places in a day for the people of stories.js; the others belong to the guest book
Object.assign(GUESTS_A_DAY, { plain: 2, odd: 3 }); // so a day still begins with seven decisions
TODAYS_PEOPLE.forEach(({ id }) => { STORIES[id].chance = 'often'; }); // stories begin with their first answers
const NEVER = 99999; // a day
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
};

class Audience {
  constructor() {
    this.guestBook = new GuestBook();
    this.storybook = createStorybook();
    this.day = 1; // of the next one who joins the queue
    this.place = 0;
    this.returning = []; // those who stood in the queue when the game was closed
  }

  get morningGifts() {
    return this.guestBook.morningGifts;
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
    const away = PIER_PEOPLE.some((name) => present.includes(name)) ? [...present, ...PIER_PEOPLE] : present;
    const { requests } = this.guestBook;
    const guest = requests.find(({ name }) => !away.includes(name));
    const isLate = requests.length > this.guestPlacesLeft; // a guest had to wait, because he stood in the hall already
    const isStory = !guest || (STORY_SLOTS.includes(this.place) && !isLate);
    this.place += 1;
    if (isStory) {
      const expected = requests.map(({ name }) => name); // some guests also play a part in a story, but first they come as guests
      return this.storybook.next([...away, ...expected]);
    }
    requests.splice(requests.indexOf(guest), 1);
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
    const storyPeople = goingHome.filter(({ id }) => !guestBook.guests.has(id));
    this.returning = this.returning.slice(0, stillToCome);
    storybook.waiting.unshift(...storyPeople);
    guestBook.planAgainAfter(lastDay);
    if (this.day <= lastDay) return; // nobody of the new day was in the queue yet
    Object.assign(this, { day: lastDay + 1, place: 0 });
    guestBook.dropLateGuests();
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
    this.storybook.record(request, accepted);
  }

  recordGuest(request, day, accepted, decisionsToday) {
    const { mix } = this.guestBook.planner;
    this.guestBook.record(request, day, accepted, decisionsToday);
    mix.plain = GUESTS_A_DAY.plain; // an odd guest more is no plain one less, or new plain faces would never have a place
    const { [request.effect]: news } = EFFECT_NEWS;
    if (accepted && news) this.storybook.news.push(news);
    if (accepted && request.effect === 'pier') this.storybook.openHarbour();
    const goesOnElsewhere = !accepted && request.then?.no; // the story of a no is told in stories.js
    if (goesOnElsewhere) this.guestBook.planner.history.get(request.id).lastPlanned = NEVER; // so he is never free again
  }
}
