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
//   again 8                    comes again after so many days. Everybody else comes once
//
// The others come step by step. In the first days nobody but them, see isAlone(). Then some guests between them. In the first two weeks
// nothing big begins: no clubs, no cases, no hard times and no days of their own, and in a hamlet that takes even longer, see isQuiet().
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
    this.example = { isOn: false, seen: listed({ on: wholeFrom(0), yes: false, times: wholeFrom(0) }), facts: listed(wholeFrom(0)), last: listed(wholeFrom(0)), called: listed(wholeFrom(0)), fewerFrom: listed(wholeFrom(1)), counts: listed(wholeFrom(0)), luck: wholeFrom(0) };
    this.isOn = false; // kingdoms from before them go on without them
    this.seen = {}; // visit -> the day, the answer, and how often
    this.facts = {}; // fact -> the day
    this.last = {}; // who -> the day of his last visit
    this.called = {}; // visit -> the day for which it was called, until the king has answered
    this.fewerFrom = { 1: ALONE_DAYS + 1 }; // rank -> the first day on which they have fewer places. The people of tomorrow are in the queue already when a rank rises
    this.counts = {}; // day -> how many of them have something to say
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

  // Whether it is too early for everything that brings many new people at once.
  isQuiet(day) {
    return this.isOn && day < (court.rank > 0 ? QUIET_DAYS.village : QUIET_DAYS.hamlet);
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
    return when.every(({ kind, what, days, amount }) => {
      if (kind === 'day') return day >= amount;
      if (kind in answers) return this.seen[what]?.yes === answers[kind] && since(this.seen[what].on, days);
      if (kind === 'after') return since(this.seen[what]?.on, days);
      if (kind === 'has') return since(this.facts[what], days);
      if (kind === 'unless') return !(what in this.facts) && !(what in this.seen);
      if (kind === 'people') return court.amountOf('people') >= amount;
      if (kind === 'rank') return court.rank >= amount;
      if (kind === 'low') return court.amountOf(what) < amount;
      return true;
    });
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
    for (let rank = 1; rank <= court.rank; rank += 1) this.fewerFrom[rank] = Math.min(this.fewerFrom[rank] ?? Infinity, day + 2);
  }

  moved(difference) {
    this.facts = movedDays(this.facts, difference);
    this.last = movedDays(this.last, difference);
    this.called = movedDays(this.called, difference);
    this.counts = movedDays(this.counts, difference);
    this.fewerFrom = Object.fromEntries(Object.entries(this.fewerFrom).map(([rank, from]) => [rank, Math.max(1, from + difference)]));
    Object.values(this.seen).forEach((one) => Object.assign(one, movedDays({ on: one.on }, difference)));
  }

  // ---- saving
  pack() {
    const { isOn, seen, facts, last, called, fewerFrom, counts, luck } = this;
    return { isOn, seen: Object.fromEntries(Object.entries(seen).map(([name, one]) => [name, { ...one }])), facts: { ...facts }, last: { ...last }, called: { ...called }, fewerFrom: { ...fewerFrom }, counts: { ...counts }, luck };
  }

  unpack({ isOn, seen, facts, last, called, fewerFrom, counts, luck }) {
    Object.assign(this, { isOn, seen: Object.fromEntries(Object.entries(seen).map(([name, one]) => [name, { ...one }])), facts: { ...facts }, last: { ...last }, called: { ...called }, fewerFrom: { ...fewerFrom }, counts: { ...counts }, luck });
  }
}

// The kinds of places that they take, and how many of them in a hamlet, in a village, in a town, in a city and in a capital.
const FOUNDER_KINDS = ['guest', 'story', 'regular', 'special', 'lesson'];
const FOUNDER_PLACES = [7, 5, 4, 2, 2];
const FOUNDER_GOODS = { gold: 60, bread: 60, wood: 16, people: 10, happiness: 55 }; // what ten people have: coins from a glass case, and a cellar full of potatoes
const FOUNDER_WAGES = { alone: 0.3, hamlet: 0.65 };
const ALONE_DAYS = 8; // the first guests come on the day after, also when the hamlet is not a village yet
const QUIET_DAYS = { village: 14, hamlet: 20 }; // the day on which the big things may begin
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
  yes: /^yes (?<what>\S+)(?: (?<days>\d+))?$/, no: /^no (?<what>\S+)(?: (?<days>\d+))?$/, after: /^after (?<what>\S+)(?: (?<days>\d+))?$/, has: /^has (?<what>\S+)(?: (?<days>\d+))?$/, unless: /^unless (?<what>\S+)$/,
};
function readFounderTime(text) {
  const [kind] = text.split(' ');
  const { groups = {} } = FOUNDER_TIMES[kind]?.exec(text) ?? {};
  if (!FOUNDER_TIMES[kind]?.test(text)) throw new Error(`When is that? "${text}"`);
  const usual = kind === 'has' ? 0 : 1;
  return { kind, what: groups.what, days: Number(groups.days ?? usual), amount: Number(groups.amount ?? 0) };
}

const founders = kingdom.add('founders', new Founders());
SPECIALS.founder = { from: Infinity, every: 1, next: () => null, requestOf: (name) => founders.requestOf(name) }; // their places in the day come from placesIn()
