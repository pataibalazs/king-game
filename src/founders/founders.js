// The founders: the few people who were there from the beginning. While the kingdom is a hamlet nobody else comes to the hall, so the
// king learns to know them, and they have something with each other: one trouble has several people who can help, each at another
// price, and one answer starts the next visit. When the kingdom grows, all the others come between them, see PLACES.
//
// Everything that they say stands in words-1.js and the files after it, one visit after the other:
//
//   # special:founder:light-1 | ask | w-4 | m-2       the name, the sort, what a yes and a no move, see court/weights.js
//   @ ines | day 1 | It is true / It is not           who, when, and other words on the two buttons (optional)
//   " My name is Ines. | My brother went.             the bubbles before the question, see court/talk.js
//   ! question | thanks | sorry                       and all other rows of court/weights.js
//   & lit | dark                                      what is a fact after a yes and after a no, "-" is nothing (optional)
//
// When, with a comma between the parts, and all of them have to be true:
//   first                      the first one in a new kingdom
//   day 3                      from this day on
//   yes light-1 2              two days after the king said yes to this visit. Also "no" and "after", for any answer. Without a number: one day
//   has lit 3                  three days after something became a fact. Without a number: at once
//   unless rats-done           not any more when this is a fact, or when this visit was here
//   people 24, rank 1          from so many people on, from this rank on
//   low bread 12               only while there is less of it
//   truth cart 1/2             the first of two things that may have happened to the cart. Which one is settled when a kingdom begins,
//                              long before anybody asks, so the king can find it out from what he hears
//   again 8                    comes again after so many days. Everybody else comes once
//
// The others come step by step, so that the king knows everybody before he meets somebody new. In the first days nobody but them, see
// isAlone(). Then only the guests of quests/todays-cast.js between them, who come again and again. With the village come hard times,
// clubs and a rival, with the town the long stories, and with the city everything that brings a whole crowd, see NEWCOMERS.
//
// Whoever goes on with something comes before those who begin something new, and nobody comes twice on one day.
const FOUNDER_TEXTS = [];
// The files words-*.js add theirs with it: the prices and the bubbles go where those of everybody else are.
function foundersSay(...texts) {
  FOUNDER_TEXTS.push(...texts);
  COURT_TEXTS.push(...texts);
  let id = null;
  const bubbles = texts.flatMap((text) => text.split('\n')).flatMap((line) => {
    if (line.startsWith('# ')) [id] = line.slice(2).split(' |');
    return line.startsWith('" ') ? [`${id} > ${line.slice(2)}`] : [];
  });
  TALK_TEXTS.push(bubbles.join('\n'));
}
const FOUNDERS = {}; // a short name -> who it is, see people.js

class Founders {
  constructor() {
    this.example = { isOn: false, seen: listed({ on: wholeFrom(0), yes: false, times: wholeFrom(0) }), facts: listed(wholeFrom(0)), last: listed(wholeFrom(0)), called: listed(wholeFrom(0)), fewerFrom: listed(wholeFrom(1)), counts: listed(wholeFrom(0)), luck: wholeFrom(0), opened: maybe(listed(wholeFrom(1))) };
    this.isOn = false; // kingdoms from before them go on without them
    this.seen = {}; // visit -> the day, the answer, and how often
    this.facts = {}; // fact -> the day
    this.last = {}; // who -> the day of his last visit
    this.called = {}; // visit -> the day for which it was called, until the king has answered
    this.fewerFrom = { 1: ALONE_DAYS + 1 }; // rank -> the first day on which they have fewer places. The people of tomorrow are in the queue already when a rank rises
    this.counts = {}; // day -> how many of them have something to say
    this.opened = {}; // stage -> the first day on which its people come, see STAGES
    this.luck = 0; // mixes the visits that begin something, so that no two kingdoms begin in the same way
  }

  // ---- reading the texts
  get rows() {
    this.known ??= readFounders(FOUNDER_TEXTS);
    return this.known;
  }

  // ---- their places in the day
  // In a hamlet the hall is theirs, only those who want to build something come between them. Later they give more and more places to
  // the others.
  placesIn(day, places) {
    if (!this.isOn) return places;
    if (this.isAlone(day)) return places.map((kind) => (kind === 'town' ? kind : 'founder'));
    const mine = places.map((kind, at) => ({ kind: kind.split(':')[0], at })).filter(({ kind }) => FOUNDER_KINDS.includes(kind));
    const chosen = new Set(this.spread(mine, this.countOn(day)).map(({ at }) => at));
    return places.map((kind, at) => (chosen.has(at) ? 'founder' : kind.startsWith('lesson') ? GUEST : kind));
  }

  // Not more than have something to say, see morning(). All other places are for the guests from outside.
  countOn(day) {
    const { [Math.min(this.levelOn(day), FOUNDER_PLACES.length - 1)]: most } = FOUNDER_PLACES;
    return Math.min(most, this.counts[day] ?? most);
  }

  levelOn(day) {
    return Math.max(0, ...Object.entries(this.fewerFrom).filter(([, from]) => day >= from).map(([rank]) => Number(rank)));
  }

  // So many days nobody else comes, and everything that has a day of its own waits for them.
  get headStart() {
    return this.isOn ? ALONE_DAYS : 0;
  }

  // Whether nobody else comes on this day.
  isAlone(day) {
    return this.isOn && this.levelOn(day) === 0;
  }

  // Whether nobody of this kind comes yet, see NEWCOMERS.
  isTooEarly(kind, day) {
    const { [kind]: [stage, after] = [] } = NEWCOMERS;
    return this.isOn && stage !== undefined && !(day >= this.opened[stage] + after);
  }

  // Which part of the wages the king pays: in a hamlet the guard, the clerk and the cook work for soup.
  get wages() {
    return this.isOn && court.rank === 0 ? FOUNDER_WAGES[this.isAlone(kingdom.day) ? 'alone' : 'hamlet'] : 1;
  }

  // Whether something has not happened yet that others need, for example the first bread.
  waitsFor(fact) {
    return this.isOn && !(fact in this.facts);
  }

  // So many of them, as evenly as possible, and the first place of the day is always among them.
  spread(places, count) {
    if (places.length <= count) return places;
    return Array.from({ length: count }, (_, i) => places[Math.floor((i * places.length) / count)]);
  }

  visitorFor(present, day) {
    const name = this.next(present, day);
    if (!name) return null;
    this.last[this.rows.get(name).who] = day;
    this.called[name] = day;
    return courtScales.weigh(this.requestOf(name));
  }

  // Some of them build something, too, and come for it in the places of the town.
  cameOn(day, name) {
    return Object.entries(this.last).some(([who, on]) => on === day && FOUNDERS[who]?.name === name);
  }

  comes(day, name) {
    const [who] = Object.entries(FOUNDERS).find(([, person]) => person.name === name) ?? [];
    if (this.isOn && who) this.last[who] = day;
  }

  next(present, day) {
    if (!this.isOn) return null;
    const isWaiting = ({ name }) => name in this.called && day < this.called[name] + LOST_AFTER; // in the queue
    const canCome = (row) => !isWaiting(row) && !present.includes(FOUNDERS[row.who].name) && (this.last[row.who] ?? 0) < day && this.isTime(row, day);
    const [first] = [...this.rows.values()].filter(canCome).sort((one, other) => this.turnOf(other, day) - this.turnOf(one, day) || one.at - other.at);
    return first?.name ?? null;
  }

  // Who goes on with something comes first, then who has not been here for the longest time. Whoever says the same thing again waits
  // until nobody has anything new.
  turnOf({ name, when, who, at }, day) {
    const isFirst = when.some(({ kind }) => kind === 'first');
    const goesOn = when.some(({ kind }) => ['yes', 'no', 'after', 'has'].includes(kind));
    const waited = Math.min(6, day - (this.last[who] ?? 0));
    return (isFirst ? 1000 : 0) + (goesOn ? 20 : 0) + (name in this.seen ? -40 : 0) + waited * 2 + noiseAt(at, this.luck, 7) * 9;
  }

  isTime({ name, when }, day) {
    const since = (then, days) => then !== undefined && day >= then + days;
    const seen = this.seen[name];
    const again = when.find(({ kind }) => kind === 'again');
    if (seen && !(again && since(seen.on, again.days))) return false;
    const answers = { yes: true, no: false };
    return when.every(({ kind, what, days, amount, of }) => {
      if (kind === 'day') return day >= amount;
      if (kind in answers) return this.seen[what]?.yes === answers[kind] && since(this.seen[what].on, days);
      if (kind === 'after') return since(this.seen[what]?.on, days);
      if (kind === 'has') return since(this.facts[what], days);
      if (kind === 'unless') return !(what in this.facts) && !(what in this.seen);
      if (kind === 'people') return court.amountOf('people') >= amount;
      if (kind === 'rank') return court.rank >= amount;
      if (kind === 'low') return court.amountOf(what) < amount;
      if (kind === 'truth') return this.truthOf(what, of) === amount;
      return true;
    });
  }

  // Which of so many things is true in this kingdom. The same one every time.
  truthOf(what, of) {
    const letters = [...what].reduce((sum, letter) => sum + letter.charCodeAt(0), 0);
    return 1 + Math.floor(noiseAt(letters, this.luck, 3) * of);
  }

  requestOf(name) {
    const row = this.rows.get(name);
    if (!row) return null;
    return { ...this.personOf(row.who), id: specialId('founder', name), words: '', thanks: '', sorry: '', change: {}, ...(row.answers && { answers: row.answers }) };
  }

  // Some of them are people of court/regulars.js and look like there, "like" is one of their visits.
  personOf(who) {
    const { like, look, ...person } = FOUNDERS[who];
    if (!like) return { ...person, look };
    const { name, voice, tone, rank, mark, look: known } = specials.requestOf({ id: specialId('regular', like) });
    return { name, voice, tone, ...(rank && { rank }), ...(mark && { mark }), look: known };
  }

  // ---- what comes of it
  answered({ id }, accepted) {
    const [, name] = /^special:founder:(.+)$/.exec(id) ?? [];
    const row = this.rows.get(name);
    if (!row) return;
    const { day } = kingdom;
    delete this.called[name];
    this.seen[name] = { on: day, yes: accepted, times: (this.seen[name]?.times ?? 0) + 1 };
    const { [accepted ? 'yes' : 'no']: facts } = row.facts;
    facts.forEach((fact) => { this.facts[fact] ??= day; });
  }

  // Whether somebody of court/regulars.js belongs to them: then he does not come with his old visits.
  has(who) {
    return this.isOn && who in FOUNDERS_AMONG_REGULARS;
  }

  // How often the king said yes to one of them.
  yesesOf(who) {
    return Object.entries(this.seen).filter(([name, { yes }]) => yes && this.rows.get(name)?.who === who).length;
  }

  // ---- the days
  // A new kingdom is theirs. Nobody else who was planned for the first day comes. The page calls it before anybody stands in the
  // queue, see main.js.
  begin(stockBar, audience) {
    if (this.isOn) return;
    this.isOn = true;
    this.luck = Math.floor(Math.random() * 1000);
    stockBar.set(FOUNDER_GOODS);
    audience.sendSpareGuestsHome();
  }

  // Somebody has only looked at the game before there were founders. Such a kingdom begins anew, with them.
  static isUntouched(saved) {
    if (!saved || saved.day > 1 || saved.decisions > 0 || saved.parts?.founders?.isOn) return false;
    return STOCK_ITEMS.every(({ key, amount }) => saved.stock[key] === amount);
  }

  // For the kingdoms of the tests and of the simulator, which have no page. The page has asked before the queue stood.
  start() {
    const { game, stockBar, audience } = kingdom;
    const isNew = game.day === 1 && game.decisions === 0 && STOCK_ITEMS.every(({ key, amount }) => stockBar.amountOf(key) === amount);
    if (isNew && !dailyKingdom) this.begin(stockBar, audience);
  }

  // The first people of tomorrow come into the queue in the course of today, so their number is known from the morning on.
  morning(day) {
    if (!this.isOn) return;
    const waiting = new Set([...this.rows.values()].filter((row) => !(row.name in this.seen) && !(row.name in this.called) && this.isTime(row, day + 1)).map(({ who }) => who));
    const { [day]: ofToday = FOUNDER_PLACES[0] } = this.counts;
    this.counts = { [day]: ofToday, [day + 1]: waiting.size };
  }

  evening(day) {
    if (!this.isOn) return;
    const next = day + 2; // the first people of tomorrow are in the queue already
    for (let rank = 1; rank <= court.rank; rank += 1) this.fewerFrom[rank] = Math.min(this.fewerFrom[rank] ?? Infinity, next);
    STAGES.filter(({ rank, latest }) => court.rank >= rank || next >= latest).forEach(({ rank, from }) => { this.opened[rank] = Math.min(this.opened[rank] ?? Infinity, Math.max(from, next)); });
  }

  moved(difference) {
    this.facts = movedDays(this.facts, difference);
    this.last = movedDays(this.last, difference);
    this.called = movedDays(this.called, difference);
    this.counts = movedDays(this.counts, difference);
    const moved = (days) => Object.fromEntries(Object.entries(days).map(([rank, from]) => [rank, Math.max(1, from + difference)]));
    Object.assign(this, { fewerFrom: moved(this.fewerFrom), opened: moved(this.opened) });
    Object.values(this.seen).forEach((one) => Object.assign(one, movedDays({ on: one.on }, difference)));
  }

  // ---- saving
  pack() {
    const { isOn, seen, facts, last, called, fewerFrom, counts, luck, opened } = this;
    return { isOn, seen: Object.fromEntries(Object.entries(seen).map(([name, one]) => [name, { ...one }])), facts: { ...facts }, last: { ...last }, called: { ...called }, fewerFrom: { ...fewerFrom }, counts: { ...counts }, luck, opened: { ...opened } };
  }

  unpack({ isOn, seen, facts, last, called, fewerFrom, counts, luck, opened }) {
    Object.assign(this, { isOn, seen: Object.fromEntries(Object.entries(seen).map(([name, one]) => [name, { ...one }])), facts: { ...facts }, last: { ...last }, called: { ...called }, fewerFrom: { ...fewerFrom }, counts: { ...counts }, luck, opened: { ...opened } });
  }
}

// The kinds of places that they take, and how many of them in a hamlet, in a village, in a town, in a city and in a capital.
const FOUNDER_KINDS = ['guest', 'story', 'regular', 'special', 'lesson'];
const FOUNDER_PLACES = [7, 5, 4, 2, 2];
const FOUNDER_GOODS = { gold: 60, bread: 60, wood: 16, people: 10, happiness: 55 }; // what ten people have: coins from a glass case, and a cellar full of potatoes
const FOUNDER_WAGES = { alone: 0.3, hamlet: 0.65 };
const ALONE_DAYS = 8; // the first guests come on the day after, also when the hamlet is not a village yet
// When the next group of others comes: with this rank, but not before the day "from", and at the latest on the day "latest".
const STAGES = [{ rank: 1, from: 14, latest: 20 }, { rank: 2, from: 22, latest: 40 }, { rank: 3, from: 40, latest: 60 }];
// kind of people -> the stage in which they come, and so many days after its beginning, or half a town would stand there on one morning.
// The kinds are those of audience.js and of specials.js. Whoever is not here comes at once.
const NEWCOMERS = {
  hard: [1, 0], mender: [1, 0], club: [1, 3], rival: [1, 6], bet: [1, 9], way: [1, 12],
  story: [2, 0], regular: [2, 4], child: [2, 8], queen: [2, 12], joke: [2, 14], secret: [2, 17], cells: [2, 20], stool: [2, 23],
  trouble: [2, 9], quarrel: [2, 9], question: [2, 9], crook: [2, 9], captain: [2, 9], builder: [2, 12],
  journey: [3, 0], case: [3, 5], day: [3, 10], rumour: [3, 14], scribe: [3, 18], // each of them brings a whole crowd
};
const LOST_AFTER = 3; // days, for somebody who was called and never came before the king

function readFounders(texts) {
  const rows = new Map();
  let row = null;
  texts.flatMap((text) => text.split('\n')).forEach((line) => {
    const cells = line.slice(1).split('|').map((cell) => cell.trim());
    if (line.startsWith('# ')) {
      const [, name] = /^special:founder:(\S+)$/.exec(cells[0]) ?? [];
      if (!name || rows.has(name)) throw new Error(`Not a visit of a founder, or there are two of them: "${line}"`);
      row = { name, at: rows.size, who: null, when: [], facts: { yes: [], no: [] } };
      rows.set(name, row);
    } else if (line.startsWith('@ ')) {
      const [who, when = '', buttons] = cells;
      if (!(who in FOUNDERS)) throw new Error(`Nobody: "${line}"`);
      const [yes, no] = buttons?.split(' / ') ?? [];
      Object.assign(row, { who, when: when.split(',').map((part) => part.trim()).filter(Boolean).map(readFounderTime) }, buttons && { answers: { yes, no } });
    } else if (line.startsWith('& ')) {
      const [yes, no = '-'] = cells.map((cell) => cell.split(',').map((part) => part.trim()).filter((part) => part && part !== '-'));
      row.facts = { yes, no: no === '-' ? [] : no };
    }
  });
  return rows;
}

const FOUNDER_TIMES = {
  first: /^first$/, day: /^day (?<amount>\d+)$/, people: /^people (?<amount>\d+)$/, rank: /^rank (?<amount>\d+)$/, again: /^again (?<days>\d+)$/, low: /^low (?<what>\w+) (?<amount>\d+)$/,
  truth: /^truth (?<what>\w+) (?<amount>\d+)\/(?<of>\d+)$/,
  yes: /^yes (?<what>\S+)(?: (?<days>\d+))?$/, no: /^no (?<what>\S+)(?: (?<days>\d+))?$/, after: /^after (?<what>\S+)(?: (?<days>\d+))?$/, has: /^has (?<what>\S+)(?: (?<days>\d+))?$/, unless: /^unless (?<what>\S+)$/,
};
function readFounderTime(text) {
  const [kind] = text.split(' ');
  const { groups = {} } = FOUNDER_TIMES[kind]?.exec(text) ?? {};
  if (!FOUNDER_TIMES[kind]?.test(text)) throw new Error(`When is that? "${text}"`);
  const usual = kind === 'has' ? 0 : 1;
  return { kind, what: groups.what, days: Number(groups.days ?? usual), amount: Number(groups.amount ?? 0), ...(groups.of && { of: Number(groups.of) }) };
}

const founders = kingdom.add('founders', new Founders());
SPECIALS.founder = { from: Infinity, every: 1, next: () => null, requestOf: (name) => founders.requestOf(name) }; // their places in the day come from placesIn()
