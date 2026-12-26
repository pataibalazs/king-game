// Remembers the kingdom in this browser: the stock, the day, the queue, the stories and everything in the harbour.
const SAVE_KEY = 'king-game-kingdom';
const SAVE_VERSION = 2; // goes up when older saves cannot be used any more; they are left out then
const SAVE_EVERY = 5; // seconds

// An example of a save. Whatever is damaged does not fit it, and the kingdom begins again instead of breaking.
// A function in it decides itself what is right.
const wholeFrom = (least, most = Number.MAX_SAFE_INTEGER) => (value) => Number.isInteger(value) && value >= least && value <= most;
const maybe = (example) => (value) => value === undefined || fits(value, example);
const listed = (example) => (value) => isObject(value) && Object.values(value).every((entry) => fits(entry, example));
const STOCK_EXAMPLE = { gold: 0, bread: 0, wood: 0, people: 0 };
// Debts are allowed as far as realm-rules.js says. Older kingdoms do not know happiness, or measure it
// in another way, see withHappiness().
const isAmountOf = (key) => (value) => typeof value === 'number' && value >= STOCK_LIMITS[key] && value <= Number.MAX_SAFE_INTEGER;
const LEAST_OLD_HAPPINESS = -20;
const isHappiness = (value) => typeof value === 'number' && value >= LEAST_OLD_HAPPINESS && value <= Number.MAX_SAFE_INTEGER;
const AMOUNTS_EXAMPLE = {
  gold: isAmountOf('gold'), bread: isAmountOf('bread'), wood: isAmountOf('wood'), people: isAmountOf('people'), happiness: maybe(isHappiness),
};
const VILLAGER_EXAMPLE = { name: '', words: '', thanks: '', sorry: '', voice: '', tone: wholeFrom(-9, 9), look: {}, change: {} };
const isWaiting = (request) => fits(request, { id: '' }) && (!isVillager(request) || fits(request, VILLAGER_EXAMPLE));
const isGift = (gifts) => fits({ ...STOCK_EXAMPLE, ...gifts }, STOCK_EXAMPLE) && Object.keys(gifts).every((key) => key in STOCK_EXAMPLE);
// What a decision has changed, for the evening news.
const isDifference = (change) => isObject(change) && Object.entries(change).every(([key, value]) => key in AMOUNTS_EXAMPLE && Number.isInteger(value));
// What guests still bring, see quests/effects.js.
const isGain = (change) => isDifference(change) && Object.values(change).every((amount) => amount > 0);
const EFFECTS_EXAMPLE = {
  running: [{ id: '', left: isGain, evenings: wholeFrom(1, 999), line: maybe(''), cost: maybe(isDifference), isMission: maybe(false), isStopping: maybe(false), isQuiet: maybe(false), illShare: maybe(0), isOpen: maybe(false), lived: maybe(wholeFrom(0)), title: maybe(''), isSecret: maybe(false), nights: maybe(''), goodNight: maybe(isDifference), badNight: maybe(isDifference), diary: maybe([{ change: isDifference, line: '', friends: 0 }]), friends: maybe(0), keepsCalm: maybe(false), atOnce: maybe(isDifference), soFar: maybe(isDifference) }], paidOn: wholeFrom(0), arrived: [{ id: '', change: isDifference, evenings: maybe(wholeFrom(0, 999)), line: maybe(''), isDeal: maybe(false), isBad: maybe(false), title: maybe(''), isQuiet: maybe(false) }],
};
const countOfGuests = wholeFrom(0, 999);
const isMix = (mix) => fits(mix, { villager: countOfGuests, funny: countOfGuests, trade: countOfGuests, lasting: countOfGuests }) || fits(mix, { plain: countOfGuests, odd: countOfGuests }); // the second one is older
const SAVE_EXAMPLE = {
  savedAt: 0, day: wholeFrom(1), decisions: 0, today: maybe([{ id: '', accepted: false, isForced: maybe(false), carries: maybe(''), news: maybe(''), change: maybe(isDifference) }]), stock: AMOUNTS_EXAMPLE, morning: AMOUNTS_EXAMPLE, queue: [isWaiting], known: [''], shown: [''],
  stories: {
    nextIndex: 0, sinceVillager: 0, wasChapter: false, answers: 0, regulars: [''], waiting: [''], later: [{ id: '', at: 0 }], jobs: [''], facts: [''], news: [''],
    toldAt: listed(0), refusals: listed(wholeFrom(1)),
  },
  guests: {
    day: wholeFrom(1), place: wholeFrom(0), plannedDay: wholeFrom(1), mix: isMix, bigDays: maybe([wholeFrom(1)]), coming: [''], planDate: maybe(''),
    history: listed({ visitsDone: wholeFrom(0), nextDay: wholeFrom(0), lastPlanned: wholeFrom(-9), lastBefore: maybe(wholeFrom(-9)), isFinished: false, ending: wholeFrom(1, 2) }),
    counts: listed(wholeFrom(0, 999)), morningGifts: isGift,
  },
  fleet: {
    ships: [0], isNew: maybe([false]), levels: { sails: wholeFrom(0), hold: wholeFrom(0), chest: wholeFrom(0) }, hasMaster: false, gold: 0, worked: maybe(0), workedAway: maybe(0), worms: 0, wormDay: 0, festivals: maybe(wholeFrom(0)), guests: maybe(wholeFrom(0)),
  },
  paid: { kitchen: 0, forest: 0, inn: 0 },
  effects: maybe(EFFECTS_EXAMPLE), // older kingdoms have none
  magic: maybe({ effect: '' }), // only while the picture is strange
  happinessScale: maybe(wholeFrom(1)), // where the scale of the happiness ends; older kingdoms have none, see withHappiness()
  leastTown: maybe(wholeFrom(0)), // older kingdoms have none, see withTown()
  panelChanges: maybe(wholeFrom(1)), // only in a kingdom that the admin panel has changed, see src/panel; a ranking leaves it out
};

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function fits(value, example) {
  if (typeof example === 'function') return example(value);
  if (typeof example === 'number') return value >= 0 && value <= Number.MAX_SAFE_INTEGER && typeof value === 'number';
  if (typeof example !== 'object') return typeof value === typeof example;
  if (Array.isArray(example)) return Array.isArray(value) && value.every((entry) => fits(entry, example[0]));
  return isObject(value) && Object.keys(example).every((key) => fits(value[key], example[key]));
}

// Without the number of guests a day would never end.
function isKingdom(saved) {
  if (!fits(saved, SAVE_EXAMPLE) || saved.version !== SAVE_VERSION) return false;
  const { day, plannedDay, counts } = saved.guests;
  return [saved.day, day, plannedDay].every((number) => number in counts);
}

const happinessFromSave = ({ happiness = HAPPINESS_RULES.average }) => happinessOnScale(happiness);

// Everybody in a kingdom from before the happiness is content, and an older happiness is converted once.
function withHappiness(saved) {
  const isConverted = saved.happinessScale === HAPPINESS_RULES.most;
  const happinessOf = isConverted ? happinessFromSave : happinessFromOldScale;
  const complete = (amounts) => ({ ...amounts, happiness: happinessOf(amounts) });
  const stock = complete(saved.stock);
  const morning = complete(saved.morning);
  return { ...saved, stock, morning };
}

// The town once needed fewer people. A kingdom from then keeps every house, also when it has fewer people one day.
function withTown(saved) {
  if (saved.leastTown !== undefined) return saved;
  const mostPeople = Math.max(saved.stock.people, saved.morning.people);
  const leastTown = townPeopleFromOldScale(mostPeople);
  return { ...saved, leastTown };
}

const kingdomSave = {
  isOff: false, // no saving, for example while a demo plays
  text: null, // what this window has read or written last
  panelChanges: 0, // how often the admin panel has changed this kingdom

  read() {
    try {
      this.text = localStorage.getItem(SAVE_KEY);
      const saved = JSON.parse(this.text);
      album.open(saved); // also when the kingdom itself cannot be used any more
      if (!isKingdom(saved)) return null;
      this.panelChanges = saved.panelChanges ?? 0;
      const converted = withHappiness(saved);
      return withTown(converted);
    } catch {
      return null;
    }
  },

  // The game can be open twice. When another window has saved since, this one must not write over it.
  get isOutdated() {
    try {
      return !this.isOff && localStorage.getItem(SAVE_KEY) !== this.text;
    } catch {
      return false;
    }
  },

  textOf(kingdom) {
    const mark = this.panelChanges > 0 ? { panelChanges: this.panelChanges } : {};
    return JSON.stringify({ version: SAVE_VERSION, happinessScale: HAPPINESS_RULES.most, ...kingdom, ...mark, album: album.pack() });
  },

  write(kingdom) {
    if (this.isOff || this.isOutdated) return;
    const text = this.textOf(kingdom);
    try {
      localStorage.setItem(SAVE_KEY, text);
      this.text = text;
    } catch {
      // without storage the kingdom lasts until the page is closed
    }
  },

  // Forgets the kingdom and begins again with the first day. The book of faces is kept as it is now, see start-over.js: without a kingdom around it
  // the save fits nothing, so read() opens the book and the game begins anew.
  startOver() {
    this.isOff = true;
    const text = JSON.stringify({ version: SAVE_VERSION, album: album.pack() });
    try {
      localStorage.setItem(SAVE_KEY, text);
    } catch {
      // there was nothing to forget
    }
    location.reload();
  },
};

// ---- everybody who comes. Requests are saved by their names; only villagers are saved whole, because they are made by chance.
const isVillager = ({ id }) => id === 'villager';
const nameOf = ({ id }) => id;

function packWaiting(request) {
  if (isVillager(request)) return request;
  const { id, isForced } = request;
  return isOfTheRealm(request) ? { id, isForced } : { id };
}

function packAudience({ guestBook, storybook, effects, magic, day, place }, queue) {
  const { planner, requests, guestCounts, plannedDay, morningGifts } = guestBook;
  return {
    queue: queue.map(packWaiting),
    stories: packStories(storybook),
    effects: effects.pack(),
    ...(magic && { magic }),
    guests: {
      day, place, plannedDay, morningGifts, mix: planner.mix, bigDays: planner.bigDays, coming: requests.map(nameOf), planDate: guestBook.planDate,
      history: Object.fromEntries(planner.history), counts: Object.fromEntries([...guestCounts].slice(-3)),
    },
  };
}

function packStories(book) {
  return {
    nextIndex: book.nextIndex, sinceVillager: book.sinceVillager, wasChapter: book.wasChapter, answers: book.answers,
    regulars: book.regulars.map(nameOf),
    waiting: book.waiting.map(nameOf),
    later: book.later.map(({ chapter, at }) => ({ id: chapter.id, at })),
    jobs: book.jobs.map(({ job }) => job),
    facts: [...book.facts],
    news: book.news,
    toldAt: Object.fromEntries([...book.toldAt].filter(([{ id }]) => book.chapters.has(id)).map(([{ id }, at]) => [id, at])),
    refusals: Object.fromEntries([...book.chapters].filter(([, { refusals }]) => refusals).map(([id, { refusals }]) => [id, refusals])),
  };
}

// Older kingdoms can have somebody in the queue who comes about a deal that is none any more. Then the guest himself stands there.
const VISITS_ABOUT_DEALS = /^(stop|revenge|plea)-/;
const guestOfOldVisit = ({ id = '' }) => id.replace(VISITS_ABOUT_DEALS, '');
const isAboutOldDeal = ({ id = '' }) => VISITS_ABOUT_DEALS.test(id) && !isKnownDeal({ id: guestOfOldVisit({ id }) });

function unpackAudience(audience, { queue, stories, guests, effects, magic = null, day, decisions }) {
  const { guestBook, storybook } = audience;
  const known = unpackStories(storybook, stories);
  unpackGuests(audience, guests);
  audience.effects.unpack(effects);
  audience.magic = magic;
  const requestOf = (request) => {
    if (isVillager(request)) return request;
    if (isOfTheRealm(request) && !isAboutOldDeal(request)) return realmRequest(request);
    const guestId = guestOfOldVisit(request);
    return guestBook.guests.has(guestId) ? audience.introduce(guestBook.requestOf(guestId)) : known.get(request.id);
  };
  audience.returning = queue.map(requestOf).filter(Boolean); // they come first, in the same order
  const isFromBeforeTheRoles = isOldMix(guests.mix);
  if (isFromBeforeTheRoles || audience.isExpectingOthers) audience.leaveOthersOut(day, decisions);
  audience.beginDate(day, decisions);
}

function unpackGuests(audience, { day, place, plannedDay, morningGifts, bigDays, coming, history, counts, planDate = '' }) {
  const { guestBook } = audience;
  const { planner } = guestBook;
  Object.assign(audience, { day, place });
  planner.history.forEach((past, id) => {
    Object.assign(past, history[id]);
    past.isFinished = planner.isStoryTold(id, past.visitsDone); // he may have got new words since then
  });
  planner.bigDays = bigDays ?? planner.bigDaysFromHistory();
  Object.assign(guestBook, {
    plannedDay, morningGifts, planDate,
    guestCounts: new Map(Object.entries(counts).map(([number, count]) => [Number(number), count])),
    requests: coming.filter((id) => guestBook.guests.has(id)).map((id) => guestBook.requestOf(id)),
  });
}

// Returns all requests by their names.
function unpackStories(book, { refusals, ...stories }) {
  const known = new Map([...book.regulars.map((request) => [request.id, request]), ...book.chapters]);
  const requestsOf = (ids) => ids.map((id) => known.get(id)).filter(Boolean);
  const isLeft = new Set(stories.regulars);
  const turnOf = ({ job }) => stories.jobs.indexOf(job);
  Object.assign(book, stories, {
    regulars: book.regulars.filter(({ once, id }) => !once || isLeft.has(id)),
    waiting: requestsOf(stories.waiting),
    later: stories.later.map(({ id, at }) => ({ chapter: known.get(id), at })).filter(({ chapter }) => chapter),
    jobs: book.jobs.sort((one, other) => turnOf(one) - turnOf(other)),
    facts: new Set(stories.facts),
    toldAt: new Map(Object.entries(stories.toldAt).filter(([id]) => known.has(id)).map(([id, at]) => [known.get(id), at])),
  });
  // Whoever was refused has other words the next time, see record() in stories.js.
  const refused = Object.entries(refusals).filter(([id]) => book.chapters.get(id)?.comesBack);
  refused.forEach(([id, times]) => {
    const chapter = book.chapters.get(id);
    Object.assign(chapter, { words: chapter.comesBack, refusals: times });
  });
  return known;
}
