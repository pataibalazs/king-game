// From time to time a hard time comes over the whole kingdom: a frost, the rats, a comet. It begins with somebody who brings the news as
// the first guest of a day, it goes on for four to six days, and it ends with a last question. Every morning takes something, and one or
// two guests of every day come because of it. How well the town gets through is a number that nobody sees: each of these guests moves it.
// The words are in court/words/hard-times.js, the people in court/hard-times-people.js, and what one sees in court/hard-times-view.js.
//
// It leaves a king alone who has debts, whose town packs its things, or who waits for a ruler with a question, and it never comes together
// with a trouble of life/troubles.js. Each hard time comes once before one comes again, and some answers make one of them more likely.
const HARD_RULES = {
  first: { from: 10, to: 13 }, // the day of the first one
  rest: { from: 9, to: 14 }, // calm days between two
  days: { from: 4, to: 6 },
  guests: [2, 1], // so many of them come on a day, in turn. The last day only has the last question
  strength: { worst: -5, best: 6 }, // how the answers add up, from the hardest mornings to the mildest
  ends: { well: 5, dear: -2 }, // so much is needed for each, together with the last answer; everything below is bad
  lean: 1.5, // how much more likely an answer makes one
  leansKept: 4,
  bad: { people: 0.12, gold: 0.22, bread: 0.25, wood: 0.25, mood: -12 }, // what a bad end takes
  spared: { people: 12 }, // a kingdom that has no more loses nobody
  trace: 1, // mornings after which nothing of it is seen any more
};

const hardTimes = (() => {
  const hardId = (name) => specialId('hard', name);
  const isHard = (request) => isSpecial(request) && specialKind(request) === 'hard';
  const nameOfHard = ({ id }) => id.split(':')[2];
  const anyBetween = ({ from, to }) => from + Math.floor(Math.random() * (to - from + 1));
  const between = (from, to, share) => from + (to - from) * share;

  const people = new Map(Object.entries(HARD_PEOPLE).flatMap(([kind, list]) => list.map((person) => [person.id, { ...person, kind }])));

  // The lines "% 2 | -1" of the rows: how much a yes and a no help. name -> { yes, no }
  const helps = new Map();
  Object.values(HARD_TEXTS).forEach((text) => {
    let name = '';
    text.split('\n').forEach((line) => {
      if (line[0] === '#') [, name] = /^# special:hard:(\S+)/.exec(line);
      if (line[0] !== '%') return;
      const [yes, no] = line.slice(1).split('|').map(Number);
      helps.set(name, { yes, no });
    });
  });

  const LEANS = new Map(Object.entries(HARD_TIMES).flatMap(([kind, { leans }]) => leans.map((answer) => [answer, kind])));

  function requestOf(name) {
    const person = people.get(name);
    if (!person) return null;
    const { kind, first, last, after, isLate, look, ...rest } = person;
    return { ...rest, id: hardId(name), look: { ...look, id: `hard-${name}` } };
  }

  class HardTimes {
    constructor() {
      const known = (id) => id === '' || Object.hasOwn(HARD_TIMES, id);
      this.example = {
        now: maybe({ kind: known, first: wholeFrom(1), last: wholeFrom(1), strength: Number.isInteger, met: [''], said: listed(false), isKnown: false }),
        nextDay: wholeFrom(1), been: [known], leans: listed(wholeFrom(0)), over: maybe({ kind: known, end: '', day: wholeFrom(1) }), ends: [{ kind: known, end: '', day: wholeFrom(1) }],
      };
      this.now = undefined; // { kind, first and last day, strength, met: who has come, said: name -> yes or no, isKnown: the king has heard of it }
      this.nextDay = anyBetween(HARD_RULES.first); // no hard time begins before it
      this.been = []; // those that do not come again until all of them have been here
      this.leans = {}; // kind -> how many answers have called for it
      this.over = undefined; // the one that has just ended: { kind, end, day }
      this.ends = []; // of all of them
      this.endTime = 0; // seconds since the last answer
      this.time = 0;
    }

    // ---- when
    isOn(day) {
      return Boolean(this.now) && day >= this.now.first && day <= this.now.last;
    }

    // A ruler does not travel to somebody who has just heard bad news, or who has the last question before him. See rank.js
    keepsRulersAway(day) {
      return Boolean(this.now) && (day === this.now.first || day === this.now.last);
    }

    get isBearable() {
      const { gold } = stockBar.amounts();
      return gold >= 0 && !court.isPacking;
    }

    // A fire or a flood is on its way, or the king still hears about it.
    get isTroubled() {
      const troubles = kingdom.part('troubles');
      return Boolean(troubles.pending || troubles.report.kind || kingdom.game.openRequests.some((request) => isSpecial(request) && specialKind(request) === 'trouble'));
    }

    // Whether one can begin tomorrow. The people of tomorrow come into the queue in the course of today, so it is known in the morning.
    canBegin(day) {
      const isRulerNear = court.trial || (court.needs && Object.values(court.needs).every(({ isDone }) => isDone));
      const isFeast = kingdom.part('seasons')?.isFeastOn(day);
      return this.isBearable && !this.isTroubled && !isRulerNear && !isFeast && !kingdom.part('founders')?.isTooEarly('hard', day);
    }

    choose() {
      const kinds = Object.keys(HARD_TIMES);
      const free = kinds.filter((kind) => !this.been.includes(kind));
      const others = free.filter((kind) => kind !== this.ends.at(-1)?.kind); // the last of one round is not the first of the next one
      const list = others.length > 0 ? others : free;
      const weightOf = (kind) => 1 + HARD_RULES.lean * (this.leans[kind] ?? 0);
      let luck = Math.random() * list.reduce((sum, kind) => sum + weightOf(kind), 0);
      return list.find((kind) => { luck -= weightOf(kind); return luck < 0; }) ?? list.at(-1);
    }

    begin(kind, first, days = anyBetween(HARD_RULES.days)) {
      this.now = { kind, first, last: first + days - 1, strength: 0, met: [], said: {}, isKnown: false };
      this.over = undefined;
    }

    morning(day) {
      if (this.over && day > this.over.day + HARD_RULES.trace) this.over = undefined;
      if (!this.now && day + 1 >= this.nextDay && this.canBegin(day + 1)) this.begin(this.choose(), day + 1);
    }

    // The king has got into debt since the morning, or a ruler comes: then nobody brings bad news tomorrow.
    evening(day) {
      const { now } = this;
      if (!now) return;
      const isTomorrow = now.first === day + 1;
      const isLost = now.first === day && !now.isKnown; // somebody else has taken the place of the one with the news
      if ((isTomorrow && (!this.isBearable || court.trial)) || isLost) this.callOff(day);
      else if (now.last <= day) this.finish(false); // the last question was never asked
    }

    callOff(day) {
      this.now = undefined;
      this.nextDay = day + 3;
      const { queue } = kingdom.game;
      const requests = queue.visitors.map(({ request }) => request);
      if (!requests.some(isHard)) return;
      const names = requests.map(({ name }) => name);
      queue.replaceRequests(requests.map((request) => (isHard(request) ? kingdom.storybook.next(names) : request)));
    }

    // ---- who comes. Some of the places that belong to the regulars and the special visitors are theirs, see planOf() in audience.js
    placesIn(day, plan) {
      if (!this.isOn(day)) return plan;
      const { first, last } = this.now;
      const count = day === last ? 0 : HARD_RULES.guests[(day - first) % HARD_RULES.guests.length] - (day === first ? 1 : 0);
      const places = [...plan];
      const takeAway = () => { // those who tell a long story keep their place
        const isSpare = places.filter((kind) => kind === 'special').length > 1; // the last one is for the girl or for the queen
        const at = [...(isSpare ? ['special'] : []), GUEST, 'regular', 'story'].map((kind) => places.lastIndexOf(kind)).find((place) => place >= 0);
        places.splice(at, 1);
        return at;
      };
      for (let i = 0; i < count; i += 1) places.splice(takeAway(), 0, 'hard');
      if (day === first) { takeAway(); places.unshift('hard:first'); }
      if (day === last) { takeAway(); places.push('hard:last'); }
      return places;
    }

    next(present, day, place) {
      if (!this.isOn(day)) return null;
      const { now } = this;
      const isFree = ({ id, name, first, last, after }) => {
        if (now.met.includes(id) || present.includes(name)) return false;
        if (place) return Boolean({ first, last }[place]);
        const [answer, other] = after?.split(' ') ?? [];
        return !first && !last && (!after || now.said[other] === (answer === 'yes'));
      };
      const list = HARD_PEOPLE[now.kind].filter(isFree);
      const isNearEnd = day >= now.last - 1;
      const canPay = ({ id }) => courtScales.missingFor(courtScales.weigh(requestOf(id))).length === 0;
      const best = [
        list.filter((person) => (person.isLate && isNearEnd) || person.after), list.filter((person) => !person.isLate && canPay(person)), list.filter(({ isLate }) => !isLate),
      ].find((some) => some.length > 0);
      if (!best) return null;
      const { id } = best[Math.floor(Math.random() * best.length)];
      now.met.push(id);
      return courtScales.weigh(requestOf(id));
    }

    // ---- what the king says
    answered(request, accepted) {
      const leaning = LEANS.get(`${accepted ? 'yes' : 'no'} ${request.court?.id ?? request.id}`);
      if (leaning) this.leans[leaning] = Math.min(HARD_RULES.leansKept, (this.leans[leaning] ?? 0) + 1);
      const name = isHard(request) ? nameOfHard(request) : '';
      const person = people.get(name);
      if (!person || !this.now || person.kind !== this.now.kind) return;
      const { now } = this;
      const { yes, no } = helps.get(name);
      now.said[name] = accepted;
      now.strength += accepted ? yes : no;
      if (person.first) now.isKnown = true;
      if (person.last) this.finish(accepted === (yes > no));
    }

    // How much more a yes helps than a no. Only the simulators ask, a king has to feel it.
    helpOf(request) {
      const { yes = 0, no = 0 } = isHard(request) ? helps.get(nameOfHard(request)) : {};
      return yes - no;
    }

    // How well the town gets through, from 0 to 1.
    get share() {
      const { worst, best } = HARD_RULES.strength;
      return this.now ? clamp((this.now.strength - worst) / (best - worst), 0, 1) : 0;
    }

    // ---- what a morning takes. It is a part of the report of the court, so it is saved with it and stands among the news.
    night(day) {
      const { now } = this;
      if (!now?.isKnown || !this.isOn(day + 1) || !court.report || court.fallen !== undefined) return;
      const change = this.priceOfNight();
      const { calm, hard } = HARD_TIMES[now.kind];
      const lines = this.share >= 0.5 ? calm : hard;
      const { id } = HARD_PEOPLE[now.kind].find(({ first }) => first);
      court.report.news.unshift({ id: hardId(id), name: HARD_TIMES[now.kind].title, look: {}, text: lines[(day - now.first) % lines.length], change });
      Object.entries(change).forEach(([key, amount]) => { court.report.change[key] = (court.report.change[key] ?? 0) + amount; });
    }

    priceOfNight() {
      if (!this.isBearable) return court.scaled({ mood: -1 }); // somebody who has nothing left is only cold
      const { share } = this;
      const amounts = stockBar.amounts();
      const { mood = { best: 0, worst: 0 }, ...goods } = HARD_TIMES[this.now.kind].takes;
      const taken = Object.fromEntries(Object.entries(goods).map(([key, { best, worst, least }]) => {
        const wanted = Math.max(amounts[key] * between(worst, best, share), least * court.size * between(1, 0.5, share));
        return [key, -Math.max(0, Math.min(amounts[key], Math.round(wanted)))];
      }).filter(([, amount]) => amount !== 0));
      return { ...taken, ...court.scaled({ mood: -Math.round(between(mood.worst, mood.best, share)) }) };
    }

    // ---- the end
    finish(isRight) {
      const { kind, strength } = this.now;
      const { well, dear } = HARD_RULES.ends;
      const end = isRight && strength >= well ? 'well' : strength >= dear ? 'dear' : 'bad';
      const { change, line } = HARD_TIMES[kind].ends[end];
      const moved = end === 'bad' ? this.blow() : court.scaled(readChange(change));
      const { day } = kingdom;
      this.now = undefined;
      this.over = { kind, end, day };
      this.ends = [...this.ends, { kind, end, day }].slice(-20);
      this.been = [...this.been, kind];
      if (Object.keys(HARD_TIMES).every((one) => this.been.includes(one))) this.been = [];
      this.leans[kind] = 0;
      this.nextDay = day + 1 + anyBetween(HARD_RULES.rest);
      this.endTime = 0;
      const goods = kingdom.give(moved, { x: 120, y: 88 });
      kingdom.game.outcome.ribbon.tell({ text: line, goods, name: HARD_TIMES[kind].title, isGolden: end === 'well' });
      kingdom.storybook.news.push(line);
      if (end === 'well') this.leaveThing(kind, day);
      hardTimesView.soundOfEnd(kind, end);
    }

    blow() {
      const { mood, people: leaving, ...shares } = HARD_RULES.bad;
      const amounts = stockBar.amounts();
      const change = Object.fromEntries(Object.entries(shares).map(([key, share]) => [key, -Math.max(0, Math.round(amounts[key] * share))]));
      const gone = amounts.people > HARD_RULES.spared.people ? Math.max(1, Math.round(amounts.people * leaving)) : 0;
      return { ...change, people: -gone, ...court.scaled({ mood }) };
    }

    // A good end leaves a thing in the hall that brings something every morning, and sometimes somebody who watches at night.
    leaveThing(kind, day) {
      const { keepsake, guard } = HARD_TIMES[kind];
      kingdom.learn(keepsake.fact);
      if (!guard) return;
      const { id, name } = HARD_PEOPLE[kind].find(({ last }) => last);
      const nights = kingdom.part('night-events');
      const key = `hard:${id}`;
      nights.answers = [...nights.answers.filter((answer) => answer.key !== key), { key, id: hardId(id), day, yes: true, name }];
    }

    // ---- the time that goes by
    moved(difference) {
      const move = (day) => Math.max(1, day + difference);
      this.nextDay = move(this.nextDay);
      if (this.now) Object.assign(this.now, { first: move(this.now.first), last: move(this.now.last) });
      if (this.over) this.over.day = move(this.over.day);
      if (this.now && kingdom.day > this.now.last) this.now = undefined;
    }

    start() {
      hardTimesView.start();
    }

    update(delta) {
      this.time += delta;
      this.endTime += delta;
      hardTimesView.update(delta, this.show);
    }

    // What the pictures need to know, or null in calm times: { kind, day: 0 is the first one, stage: from 0 to 1, share, t, end, since }
    get show() {
      const { now, over, time, endTime } = this;
      const { day } = kingdom;
      const isStill = wantsLessMotion.matches;
      const t = isStill ? 2.4 : time;
      if (now && day >= now.first) return { kind: now.kind, day: day - now.first, stage: clamp((day - now.first + 1) / (now.last - now.first + 1), 0, 1), share: this.share, t, end: '', since: 0, isStill, isKnown: now.isKnown };
      if (over) return { kind: over.kind, day: 0, stage: 1, share: 0, t, end: over.end, since: day > over.day ? 60 : isStill ? 3 : endTime, isStill, isKnown: false, isMorningAfter: day > over.day };
      return null;
    }

    pack() {
      const { now, nextDay, been, leans, over, ends } = this;
      return { ...(now && { now }), nextDay, been, leans, ...(over && { over }), ends };
    }

    unpack(saved) {
      Object.assign(this, { now: undefined, over: undefined, ...structuredClone(saved) });
      this.endTime = 60; // the end has been seen
    }
  }

  // Everything that can be seen, layer by layer.
  HARD_LAYERS.forEach((layer) => {
    HardTimes.prototype[layer] = function drawLayer(painter, darkness) {
      const { show } = this;
      hardTimesView[layer](painter, show, darkness);
    };
  });
  Object.defineProperty(HardTimes.prototype, 'standing', { get() { return hardTimesView.standing(this.show); } });

  const part = kingdom.add('hard-times', new HardTimes());
  Object.assign(part, { people, helps, requestOf });
  return part;
})();

SPECIALS.hard = { from: 1, every: 1, next: () => null, requestOf: hardTimes.requestOf }; // they have places of their own in the day

// Two bad things at once are too much: a fire or a flood waits until it is over.
{
  const { trouble } = SPECIALS;
  const { next } = trouble;
  trouble.next = (present, day) => (hardTimes.isOn(day) ? null : next(present, day));
}

// Whoever has stayed keeps one of the bad nights away.
Object.entries(HARD_TIMES).filter(([, { guard }]) => guard).forEach(([kind, { guard: { night, text } }]) => {
  const { id } = HARD_PEOPLE[kind].find(({ last }) => last);
  kingdom.part('night-events').addHelper(night, { yes: true, key: `hard:${id}`, text });
});
