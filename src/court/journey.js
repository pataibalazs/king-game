// The king travels. About every twelve days somebody asks him to come and see something for himself. After a yes the next day has no
// hall: he sits in his carriage, the land runs past, and whoever has a question stands at the side of the road. The seven stops of
// such a day hang together. What he answers changes the way, who rides with him and what waits at the end.
//
// The journeys stand in court/journeys/, what the king sees is in journey-road.js. This file knows when he travels, who stands at
// the road and what comes of it, and it does so without any picture, so the simulator travels as well.
const JOURNEY_TIMES = { first: 8, spread: 3, gap: 10, afterNo: 6, back: 4 }; // days: the first one, up to so many more, between two of them, after a no, until somebody comes to the hall
const JOURNEY_STOPS = 7;
const INVITING_PLACES = [2, 1]; // of a day. Later the people of tomorrow stand in the queue already
{
  // ---- the texts, see journeys/kit.js
  const cellsOf = (line) => line.slice(1).split('|').map((cell) => cell.trim());
  const listOf = (cell = '') => cell.split(',').map((part) => part.trim()).filter(Boolean);
  const lineOf = (text) => {
    const [, speaker, act, words] = /^(Hobbs: )?(?:\((\w+)\) )?(.*)$/.exec(text);
    const isAct = TALK_ACTS.includes(act); // "(hop)" is what he does while he says it, as in talk.js
    return { side: 'left', words: act && !isAct ? `(${act}) ${words}` : words, ...(speaker && { name: COACHMAN.name }), ...(isAct && { selfAct: act }) };
  };

  function readJourney(kind, { texts }) {
    const rows = readWeights([texts]);
    const stops = new Map([...rows].map(([name, row]) => [name, { name, row, pages: [], buttons: undefined, effects: { yes: [], no: [] } }]));
    const ends = [];
    let stop = null;
    texts.split('\n').forEach((line) => {
      const cells = cellsOf(line);
      const [first] = cells;
      if (line[0] === '#') stop = stops.get(first);
      else if (line[0] === '@') Object.assign(stop, { slots: listOf(first), conditions: listOf(cells[1]), person: cells[2], prop: cells[3] });
      else if (line[0] === '<') stop.pages = cells.map(lineOf);
      else if (line[0] === '*') stop.buttons = { yes: cells[0], no: cells[1] };
      else if (line[0] === '+') stop.effects[first] = listOf(cells[1]);
      else if (line[0] === '$') ends.push({ name: first, conditions: listOf(cells[1]), change: readChange(cells[2]), line: cells[3], picture: cells[4] });
    });
    const all = [...stops.values()];
    return { stops, ends, invite: `${kind}-invite`, backs: all.filter(({ slots }) => slots.includes('back')) };
  }

  Object.entries(JOURNEYS).forEach(([kind, journey]) => {
    Object.assign(journey, readJourney(kind, journey));
    Object.entries(journey.people).forEach(([name, { look }]) => {
      const { face } = look;
      look.id = `journey-${name}`; // so they are drawn like the cast, with its builds and hats
      if (face) look.face = (brush) => FACES[face](brush, look);
    });
  });
  COACHMAN.look.id = 'journey-hobbs';

  const kindOf = (name) => name.split('-')[0];
  const shortName = (name) => name.split('-')[1];
  const anyOf = (list) => list[Math.floor(Math.random() * list.length)];
  const newDay = (kind, day) => ({ kind, day, stops: [], said: {}, things: [JOURNEYS[kind].cargo].filter(Boolean), guest: '', land: JOURNEYS[kind].land, horses: 2, late: 0, less: 0, end: '' });

  class Journeys {
    constructor() {
      const dayOfTravel = {
        kind: (kind) => Object.hasOwn(JOURNEYS, kind), day: wholeFrom(1), stops: [''], said: listed(false), things: [''], guest: '', land: '', horses: wholeFrom(1, 2), late: wholeFrom(0), less: wholeFrom(0), end: '',
      };
      this.example = {
        now: maybe(dayOfTravel), invitation: maybe({ kind: dayOfTravel.kind, day: wholeFrom(1) }), nextDay: wholeFrom(0), been: [''], returning: [{ name: '', day: wholeFrom(0) }], lastDay: maybe(wholeFrom(1)),
      };
      this.now = undefined; // the day of travel, from the yes on until the next morning
      this.invitation = undefined; // who asks him to come, and on which day
      this.nextDay = JOURNEY_TIMES.first + Math.floor(Math.random() * JOURNEY_TIMES.spread); // no day of travel before it
      this.been = []; // those that do not come again until all of them have been here
      this.returning = []; // people of the road who will come to the hall
      this.lastDay = undefined; // the last day of travel, also when it is over: the day after it has another plan, see audience.js
      this.road = null; // what is seen, see journey-road.js
    }

    isOn(day) {
      return this.now?.day === day;
    }

    isDayOf(day) {
      return this.isOn(day) || this.lastDay === day;
    }

    // A day of travel, or one that may still become one.
    isNear(day) {
      return this.isOn(day) || this.invitation?.day === day - 1;
    }

    // ---- when
    // Who is invited tomorrow joins the queue today, so the day of the invitation is chosen one day before it.
    morning(day) {
      this.road?.goHome();
      if (this.now && day > this.now.day) this.now = undefined;
      if (this.invitation && day > this.invitation.day) { // somebody has taken his place
        this.invitation = undefined;
        this.nextDay = Math.max(this.nextDay, day + 2);
      }
      if (this.isOn(day)) this.keepLateOnes(day);
      if (this.isDueOn(day + 1)) this.invitation = { kind: this.choose(), day: day + 1 };
    }

    // Whether somebody has to invite him on this day.
    isDueOn(day) {
      return !this.now && !this.invitation && day + 1 >= this.nextDay && !isTooEarly('journey', day) && this.canTravelOn(day + 1);
    }

    // Whoever sleeps in the hall, or was asked to come once more, waits a day longer, see pocket.js.
    keepLateOnes(day) {
      kingdom.part('pocket')?.lateOnes(day).forEach((entry) => { entry.day += 1; });
    }

    // A ruler does not come when nobody is at home.
    keepsRulersAway(day) {
      return this.isNear(day);
    }

    canTravelOn(day) {
      const { needs, trial, isPacking } = court;
      const isRulerComing = trial || (needs && Object.values(needs).every(({ isDone }) => isDone));
      const [special, cases, child] = ['special-days', 'cases', 'child'].map((name) => kingdom.part(name));
      const isTaken = [day - 1, day].some((one) => special?.isOn(one) || cases?.isOn(one) || kingdom.part('seasons')?.isFeastOn(one));
      const isHers = child?.seat || child?.hasDay(day - 1); // the girl from the basket needs the place of whoever would invite him
      const isBadTime = isPacking || kingdom.part('hard-times').now || stockBar.amountOf('gold') < 0;
      return !isRulerComing && !isTaken && !isHers && !isBadTime;
    }

    choose() {
      const kinds = Object.keys(JOURNEYS);
      return anyOf(kinds.filter((kind) => !this.been.includes(kind)));
    }

    // ---- who comes, see audience.js
    // The one who invites takes the place of somebody who can come on any other day.
    placeOfInvitation(plan) {
      const canWait = (place) => plan[place] !== GUEST && plan[place] !== 'feast'; // a real feast is over tomorrow
      return INVITING_PLACES.find(canWait) ?? INVITING_PLACES.find((place) => plan[place] === GUEST) ?? INVITING_PLACES[0];
    }

    // The tax collector goes first and moves the others back. Then whoever invites the king changes places with the one before him,
    // or the first one of the day of travel would be chosen before the king has answered.
    inTime(requests) {
      const last = Math.max(...INVITING_PLACES);
      const place = requests.findIndex(({ id }) => id.startsWith(specialId('journey', '')) && id.endsWith('-invite'));
      if (place <= last) return requests;
      const others = requests.filter((_, i) => i !== place);
      return [...others.slice(0, last), requests[place], ...others.slice(last)];
    }

    callerAt(day, place, plan) {
      if (this.isOn(day)) return this.strangerAt(place);
      if (this.invitation?.day === day && place === this.placeOfInvitation(plan)) return specials.requestOf({ id: specialId('journey', JOURNEYS[this.invitation.kind].invite) });
      return null;
    }

    // Who really stands there depends on what the king says before, so it is decided when he gets there.
    strangerAt(place) {
      return {
        id: specialId('journey', `~${place}`), name: `Somebody at the road (${place + 1})`, look: { top: 'brown' }, words: '', thanks: '', sorry: '', change: {}, changeIfRefused: {},
        atThrone: () => specials.requestOf({ id: specialId('journey', this.stopAt(place)) }),
      };
    }

    stopAt(place) {
      const { now } = this;
      now.stops[place] ??= this.findStop(String(place + 1));
      return now.stops[place];
    }

    // Somebody who only stands there because of an earlier answer comes before all others.
    findStop(slot) {
      const { stops } = JOURNEYS[this.now.kind];
      const free = [...stops.values()].filter(({ name, slots, conditions }) => slots.includes(slot) && !this.now.stops.includes(name) && this.isTrue(conditions));
      const special = free.filter(({ conditions }) => conditions.length > 0);
      return anyOf(special.length > 0 ? special : free).name;
    }

    isTrue(conditions) {
      const { said, things, guest, land, late, end } = this.now;
      const checks = {
        yes: (name) => said[name] === true, no: (name) => said[name] === false, thing: (name) => things.includes(name), without: (name) => !things.includes(name),
        guest: () => guest !== '', land: (name) => land === name, late: (count) => late >= Number(count), before: (count) => late < Number(count), end: (name) => end === name,
      };
      return conditions.every((condition) => {
        const [check, name] = condition.split(' ');
        return checks[check](name);
      });
    }

    requestOf(name) {
      if (name.startsWith('~')) return this.now ? this.strangerAt(Number(name.slice(1))) : null;
      const journey = JOURNEYS[kindOf(name)];
      const stop = journey?.stops.get(name);
      if (!stop) return null;
      const { row, pages, buttons, person } = stop;
      const { seat, ...who } = person === 'coachman' ? COACHMAN : journey.people[person];
      const request = { ...who, id: specialId('journey', name), answers: buttons };
      Object.assign(request, courtScales.layerOf(row, request));
      const question = lineOf(request.words);
      return Object.assign(request, { words: question.words, dialogue: [...pages, question] });
    }

    // Who has a seat on the carriage speaks from there: 'box', 'guest' or null.
    seatOf(name) {
      const person = JOURNEYS[kindOf(name)]?.stops.get(name)?.person;
      if (person === 'coachman') return 'box';
      return this.now && person === this.now.guest ? 'guest' : null;
    }

    // ---- what the king says
    answered(request, accepted) {
      if (!isSpecial(request) || specialKind(request) !== 'journey') return;
      const name = request.id.split(':')[2];
      const { slots, effects } = JOURNEYS[kindOf(name)].stops.get(name);
      if (slots.includes('invite')) {
        if (this.invitation && JOURNEYS[this.invitation.kind].invite === name) this.answerInvitation(accepted);
      } else if (this.now && !slots.includes('back')) {
        this.now.said[shortName(name)] = accepted;
        effects[accepted ? 'yes' : 'no'].forEach((effect) => this.change(effect));
      }
    }

    answerInvitation(accepted) {
      const { kind, day } = this.invitation;
      this.invitation = undefined;
      this.nextDay = day + (accepted ? JOURNEY_TIMES.gap + Math.floor(Math.random() * JOURNEY_TIMES.spread) : JOURNEY_TIMES.afterNo);
      if (!accepted) return;
      this.now = newDay(kind, day + 1);
      this.lastDay = day + 1;
      kingdom.part('feast-days')?.leaveDay(day + 1);
      this.been = [...this.been, kind];
      if (Object.keys(JOURNEYS).every((one) => this.been.includes(one))) this.been = [kind];
    }

    change(effect) {
      const { now } = this;
      const [what, name] = effect.split(' ');
      const without = (thing) => now.things.filter((one) => one !== thing);
      if (what === 'guest') now.guest = name;
      else if (what === 'thing') now.things = [...without(name), name];
      else if (what === 'away') now.things = without(name);
      else if (what === 'land') now.land = name;
      else if (what === 'horse') now.horses = 1;
      else if (what === 'late') now.late += 1;
      else if (what === 'less') { // the barrel is empty after the second one
        now.less += 1;
        if (now.less > 1) now.things = without('barrel');
      }
    }

    // ---- the end of the day
    evening(day) {
      if (this.isOn(day) && !this.road?.isShown) this.arrive();
    }

    // How it ends, after everything that he has said on the way.
    findEnd() {
      return JOURNEYS[this.now.kind].ends.find(({ conditions }) => this.isTrue(conditions));
    }

    // It is told and paid only once, also when the page was closed on the way.
    arrive() {
      const { now } = this;
      if (now.end) return;
      const { title, ends, backs } = JOURNEYS[now.kind];
      const { name, change, line } = this.findEnd();
      now.end = name;
      const back = anyOf(backs.filter(({ conditions }) => this.isTrue(conditions)));
      if (back) this.returning.push({ name: back.name, day: now.day + JOURNEY_TIMES.back + Math.floor(Math.random() * JOURNEY_TIMES.spread) });
      evenings.outOn = now.day; // he has seen enough for one evening
      const goods = kingdom.give(court.scaled(change), { x: 120, y: 88 });
      kingdom.game.outcome.ribbon.tell({ text: line, goods, name: title, isGolden: ends[0].name === name });
      kingdom.storybook.news.push(line);
    }

    // Some days later somebody whom he has met stands in the hall.
    next(present, day) {
      const due = this.returning.find((one) => day >= one.day && !present.includes(this.requestOf(one.name)?.name));
      if (!due) return null;
      this.returning = this.returning.filter((one) => one !== due);
      return this.requestOf(due.name);
    }

    // ---- the picture
    start() {
      this.keepOthersAway();
      if (!(kingdom.game.queue instanceof Queue)) return;
      this.road = new JourneyRoad(kingdom.game, this);
      if (this.isOn(kingdom.day) && kingdom.game.state !== 'waiting') this.road.goOn();
    }

    // The doors open, and today nobody is behind them.
    setOff() {
      if (this.isOn(kingdom.day)) this.road.setOff();
    }

    get isOnRoad() {
      return Boolean(this.road?.isShown);
    }

    holds() {
      return this.isOnRoad && !this.road.isAtRest;
    }

    update(delta) {
      if (this.isOnRoad) this.road.update(delta);
    }

    // Two large things on one day are too much, and nobody can dream or have a feast at home while he is away. These parts do not
    // know the journeys, so they are asked here to wait.
    keepOthersAway() {
      const wait = (part, name, isWaiting, answer) => {
        if (!part?.[name]) return;
        const usual = part[name].bind(part);
        part[name] = (...details) => (isWaiting(...details) ? answer : usual(...details));
      };
      const isAway = () => this.isOn(kingdom.day);
      const isPlanned = (day) => this.isNear(day) || this.isDueOn(day); // the others come more often, so they can wait
      wait(kingdom.part('hard-times'), 'canBegin', isPlanned, false);
      wait(kingdom.part('special-days'), 'canBeginOn', isPlanned, false);
      wait(kingdom.part('cases'), 'canBeginOn', isPlanned, false);
      wait(kingdom.part('night-events'), 'evening', isAway);
    }

    // ---- what is saved
    moved(difference) {
      const move = (day) => Math.max(1, day + difference);
      if (this.now) this.now.day = move(this.now.day);
      if (this.invitation) this.invitation.day = move(this.invitation.day);
      if (this.lastDay) this.lastDay = move(this.lastDay);
      this.nextDay = move(this.nextDay);
      this.returning.forEach((one) => { one.day = move(one.day); });
    }

    pack() {
      const { now, invitation, nextDay, been, returning, lastDay } = this;
      return { ...(now && { now }), ...(invitation && { invitation }), ...(lastDay && { lastDay }), nextDay, been, returning };
    }

    unpack(saved) {
      Object.assign(this, structuredClone(saved));
      this.lastDay ??= this.now?.day;
      this.returning = this.returning.filter(({ name }) => JOURNEYS[kindOf(name)]?.stops.has(name));
      this.been = this.been.filter((kind) => Object.hasOwn(JOURNEYS, kind));
    }
  }

  // The kingdom of the day has no court and no roads.
  if (!dailyKingdom) {
    const journeys = kingdom.add('journey', new Journeys());
    SPECIALS.journey = { from: 1, every: 1, isUrgent: true, next: (present, day) => journeys.next(present, day), requestOf: (name) => journeys.requestOf(name) };

    // A day of travel has its seven places on the road. Whoever else was due comes a day later, see isSpecialDay() in audience.js.
    const { next, planOf, countOf, inviteLate } = Audience.prototype;
    Object.assign(Audience.prototype, {
      planOf(day) {
        return journeys.isOn(day) ? Array(JOURNEY_STOPS).fill('journey') : planOf.call(this, day);
      },
      countOf(day) {
        return journeys.isOn(day) ? JOURNEY_STOPS : countOf.call(this, day);
      },
      next(present) {
        if (this.returning.length === 0 && this.place >= this.countOf(this.day)) {
          this.place = 0;
          this.nextDay();
        }
        const caller = this.returning.length === 0 && journeys.callerAt(this.day, this.placeInPlan, this.planOf(this.day));
        if (!caller) return next.call(this, present);
        this.place += 1;
        return caller;
      },
      inviteLate(requests, day) {
        return journeys.isOn(day) ? requests : inviteLate.call(this, requests, day);
      },
    });
  }
}
