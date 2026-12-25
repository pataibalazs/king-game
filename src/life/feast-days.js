// The hall knows what day it is where the player lives. On a real feast something stands there that was not there yesterday, and
// somebody comes with a question that belongs to this day. The seasons of the kingdom (seasons.js) go on as they are.
//
// FEASTS says when. "from" and "to" are the first and the last date, "guests" come in this order, one on each day of the kingdom.
// Whoever is a present ("isPresent") waits under the tree from the morning on, and comes as the first one of the day.
// Each of them comes once in a year. What they say and move stands in court/words/feast-days.js, how it looks in feast-hall.js.
//
// A guest gets a place of his own in the day (see planOf() in audience.js), so nobody else has to wait for the next year.
const FEAST_LOOKS = {}; // name of a visit -> the look, from feast-hall.js
const FEAST_PARTNERS = {}; // name of a visit -> who stands next to him: { name, look }

const CALENDAR = {
  // The date where the player is, like "2026-12-25". The simulator has no date and so no feast; the tests set one. A page can
  // get another date with "feastDate" before it is loaded: the browser tests have an empty one, so they go the same on any day.
  today: () => window.feastDate ?? (typeof localDate === 'function' ? localDate() : ''),
};

// The Sunday of Easter, by the rule of Gauss as it is written down by Butcher.
function easterOf(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const e = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - d - (c % 4)) % 7;
  const f = d + e - 7 * Math.floor((a + 11 * d + 22 * e) / 451) + 114;
  return dateAfter(`${year}-${String(Math.floor(f / 31)).padStart(2, '0')}-${String((f % 31) + 1).padStart(2, '0')}`, 0);
}

// So many days later. At noon no change of the clock can move the date.
function dateAfter(date, days) {
  const moment = new Date(`${date}T12:00:00Z`);
  moment.setUTCDate(moment.getUTCDate() + days);
  return moment.toISOString().slice(0, 10);
}

const FEASTS = {
  newyear: { from: '12-31', to: '01-01', guests: ['promise'] }, // before Christmas: its guest comes first
  christmas: { from: '12-20', to: '01-06', guests: ['sack', 'socks', 'buyer', 'stable', 'whistle', 'goose', 'dish', 'puppy', 'stars', 'singer'], hasSnow: true },
  valentine: { from: '02-14', to: '02-14', guests: ['poet'] },
  april: { from: '04-01', to: '04-01', guests: ['liar'] },
  easter: { guests: ['eggs'], isOn: (date) => { const sunday = easterOf(Number(date.slice(0, 4))); return date >= dateAfter(sunday, -1) && date <= dateAfter(sunday, 1); } },
  pumpkins: { from: '10-31', to: '10-31', guests: ['sheet'] },
  summer: { from: '06-21', to: '06-21', guests: ['summer'] },
};

// Which feasts a date has: [{ id, key }]. The key has the year in which the feast began, so everybody comes again next year.
function feastsOn(date) {
  if (!/^\d{4}-\d\d-\d\d$/.test(date)) return [];
  const year = Number(date.slice(0, 4));
  const day = date.slice(5);
  return Object.entries(FEASTS).flatMap(([id, { from, to, isOn }]) => {
    const isOverNewYear = from > to;
    const isNow = isOn ? isOn(date) : isOverNewYear ? day >= from || day <= to : day >= from && day <= to;
    return isNow ? [{ id, key: `${id}-${isOverNewYear && day <= to ? year - 1 : year}` }] : [];
  });
}

{
  const FIRST_DAY = 2; // on the first one the advisor explains everything
  const PRESENTS = ['socks', 'whistle', 'puppy', 'coal'];
  const COAL = 'coal'; // only for a king who has said no all day
  const NOES_FOR_COAL = 4;
  const USUAL_PLACE = 2; // in the day; a present comes first
  const LIGHTS_ON = ['12-24', '12-25'];
  const LIGHTS = 'feast-lights'; // the evening in court/words/feast-days.js
  const KEPT_FEASTS = 9; // so many are remembered
  const DAYS_AWAY = { star: 2 }; // so long the three cousins have it
  const VISITS = {
    sack: { name: 'Jasper Frostbeard', voice: 'ambrose', tone: -2, rank: 'noble', mark: 'bell', next: () => 'sack+2', answers: { yes: 'Good', no: 'Not good' } },
    'sack+2': { name: 'Jasper Frostbeard', voice: 'ambrose', tone: -2, rank: 'noble', answers: { yes: 'Good', no: 'Not good' } },
    buyer: { name: 'Lord Tinsel', voice: 'basil', tone: 1, rank: 'noble', mark: 'pouch', answers: { yes: 'Sell it', no: 'It stays' } },
    stable: { name: 'Rosa Longway', voice: 'hazel', tone: 1 },
    goose: { name: 'Augusta the Goose', voice: 'goose', tone: 2, mark: 'gull' },
    dish: { name: 'Mabel, the cook', voice: 'henny', tone: 0, rank: 'court', mark: 'plates' },
    stars: { name: 'Three Wise Cousins', voice: 'gus', tone: 2 },
    singer: { name: 'Hubert Highnote', voice: 'basil', tone: 5, mark: 'lute', answers: { yes: 'Sing!', no: 'Not here' } },
    socks: { name: 'Fips the Page', voice: 'child', tone: 1, rank: 'court', answers: { yes: 'Open it', no: 'Give away' } },
    whistle: { name: 'Fips the Page', voice: 'child', tone: 1, rank: 'court', answers: { yes: 'Open it', no: 'Give away' } },
    puppy: { name: 'Fips the Page', voice: 'child', tone: 1, rank: 'court', answers: { yes: 'Open it', no: 'Give away' } },
    coal: { name: 'Fips the Page', voice: 'child', tone: 1, rank: 'court', answers: { yes: 'Open it', no: 'Give away' } },
    promise: { name: 'Ottoline Quill', voice: 'quill', tone: 2.6, rank: 'court', next: (accepted) => (accepted ? null : 'promise+2'), answers: { yes: 'I promise', no: 'Next one' } },
    'promise+2': { name: 'Ottoline Quill', voice: 'quill', tone: 2.6, rank: 'court', next: (accepted) => (accepted ? null : 'promise+3'), answers: { yes: 'I promise', no: 'Next one' } },
    'promise+3': { name: 'Ottoline Quill', voice: 'quill', tone: 2.6, rank: 'court', answers: { yes: 'I promise', no: 'No promise' } },
    poet: { name: 'Quentin the Quiet', voice: 'gus', tone: 3, answers: { yes: 'Read it', no: 'You do it' } },
    liar: { name: 'Truly Fibb', voice: 'hazel', tone: 3, isLie: true, answers: { yes: 'Open it', no: 'Leave it' } },
    eggs: { name: 'Benno Basket', voice: 'gus', tone: 1 },
    sheet: { name: 'A Small Ghost', voice: 'child', tone: 2 },
    summer: { name: 'Marigold May', voice: 'hazel', tone: 1, mark: 'lute', answers: { yes: 'Dance!', no: 'To bed' } },
  };

  // The promises of New Year. Each lasts for five days after the day on which it was made. isBroken is asked after every answer and
  // in every evening. What comes of it is told the next morning.
  const PROMISE_DAYS = 5;
  const PROMISES = {
    promise: {
      isBroken: ({ answer }) => Boolean(answer) && !answer.accepted && !answer.isPoor && isChild(answer.request),
      kept: { change: { gold: 60, mood: 6 }, news: 'You said yes to every child for five days. They painted you on the school wall. Your crown is very big.' },
      broken: { change: { mood: -5 }, news: 'You promised to say yes to every child. Then you said no. The children have crossed out your name.' },
    },
    'promise+2': {
      isBroken: () => court.amountOf('gold') < 0,
      kept: { change: { gold: 80, mood: 4 }, news: 'You promised to make no debts, and you made none. The traders trust you. They paid for a new lock.' },
      broken: { change: { gold: -30, mood: -3 }, news: 'You promised to make no debts. Now you have some. The baker wants his money before he bakes.' },
    },
    'promise+3': {
      isBroken: ({ evening }) => Boolean(evening) && evening.length > 0 && evening.every(({ accepted }) => accepted),
      kept: { change: { gold: 70, mood: 4 }, news: 'You promised to say no to somebody every day. You did it five times. Now people think first and ask later.' },
      broken: { change: { gold: -40, mood: -2 }, news: 'You promised to say no every day. Yesterday you said yes to everybody. There is a very long queue at the gate.' },
    },
  };
  const isChild = ({ look, voice }) => look?.build === 'child' || voice === 'child';
  const nameOfVisit = (request) => String(request.id).split(':')[2];
  const isFeastGuest = (request) => isSpecial(request) && specialKind(request) === 'feast';

  class FeastDays {
    constructor() {
      this.example = {
        done: listed(['']), things: listed(wholeFrom(0)), thingsOf: '', lit: '',
        visits: maybe([{ name: '', day: wholeFrom(1), at: wholeFrom(0) }]),
        promise: maybe({ name: '', day: wholeFrom(1), kept: wholeFrom(0) }),
      };
      this.done = {}; // key of a feast -> the names of those who have got their answer
      this.things = {}; // what the feast has left in the hall, with the day: sold, star, goose, puppy, socks, whistle, coal, and noes: a day on which everybody was sent away
      this.thingsOf = ''; // the feast to which they belong
      this.lit = ''; // the last date with the lights in the yard
      this.visits = []; // who is invited for today and for tomorrow: { name, day, at: his place in this day }
      this.promise = undefined; // { name, day, kept: how many days }
      this.feasts = []; // of today, looked up when the game is opened and every morning
    }

    // ---- which feast it is
    look() {
      this.feasts = feastsOn(CALENDAR.today());
      const [{ key = '' } = {}] = this.feasts.filter(({ id }) => id !== 'newyear'); // it is a guest in the hall of Christmas
      if (key === this.thingsOf) return;
      this.thingsOf = key;
      this.things = {}; // the hall is clean again
    }

    isOn(id) {
      return this.feasts.some((feast) => feast.id === id);
    }

    // For the view out of the windows, see syncTown() in seasons.js.
    get viewSeason() {
      return this.feasts.some(({ id }) => FEASTS[id].hasSnow) ? 'winter' : null;
    }

    has(thing) {
      return thing in this.things;
    }

    // ---- what the tree looks like: an ornament for everybody who was helped today, and a candle less for every no
    get tree() {
      if (!this.isOn('christmas')) return null;
      const { day, today } = kingdom.game;
      const { sold, star } = this.things;
      if (sold === day) return null; // the children have not heard of it yet
      const free = today.filter(({ isForced }) => !isForced);
      return {
        isSmall: sold !== undefined, hasStar: star === undefined || day >= star + DAYS_AWAY.star, isStarBack: star !== undefined,
        ornaments: free.filter(({ accepted }) => accepted).length, out: free.filter(({ accepted }) => !accepted).length,
      };
    }

    // The present that lies there until somebody has got it.
    get present() {
      const visit = this.visitOn(kingdom.day);
      return visit && PRESENTS.includes(visit.name) && !this.isDone(visit.name) ? visit.name : null;
    }

    // ---- who comes
    isDone(name) {
      return this.feasts.some(({ key }) => this.done[key]?.includes(name));
    }

    get nextGuest() {
      if (this.isOwedCoal) return COAL;
      const open = this.feasts.flatMap(({ id, key }) => FEASTS[id].guests.filter((name) => !this.done[key]?.includes(name)));
      return open[0] ?? null;
    }

    // Everybody was sent away on one day: then there is coal, once in a year.
    get isOwedCoal() {
      return this.isOn('christmas') && this.has('noes') && !this.isDone(COAL);
    }

    visitOn(day) {
      return this.visits.find((visit) => visit.day === day);
    }

    // The place that he gets on a day, or -1. planOf() in audience.js makes room for him there. It stays his until the day is over,
    // because the length of a day must not change any more.
    placeOn(day) {
      return this.visitOn(day)?.at ?? -1;
    }

    // Whether somebody will come today or later.
    isInvitedFrom(day) {
      return this.visits.some((visit) => visit.day >= day);
    }

    // Invites somebody for a day. Those who stand in the queue already keep their places, so he comes after them. A day of its own
    // (special-days.js) belongs to its own people: then he comes a day later.
    invite(name, wantedDay) {
      const day = isSpecialDay(wantedDay) ? wantedDay + 1 : wantedDay;
      const { audience } = kingdom;
      const wanted = PRESENTS.includes(name) ? 0 : USUAL_PLACE;
      const isBegun = audience.day === day; // some people of that day are in the queue already
      const visit = { name, day, at: isBegun ? Math.max(audience.placeInPlan, wanted) : wanted };
      this.visits = [...this.visits.filter((other) => other.day !== day), visit];
    }

    // Tomorrow has become a day of its own.
    leaveDay(day) {
      const visit = this.visitOn(day);
      if (!visit) return;
      this.visits = this.visits.filter((other) => other !== visit);
      this.invite(visit.name, day);
    }

    // The one for whom audience.js has made room. Nobody stands there twice: then he comes one place later.
    next(present) {
      const visit = this.visitOn(kingdom.audience.day);
      const request = courtScales.weigh(this.requestOf(visit.name));
      if (!present.includes(request.name)) return request;
      visit.at += 1;
      return null;
    }

    // Whether he has been sent in already. Then he may finish, also when the feast is over.
    isInQueue({ day, at }) {
      const { audience } = kingdom;
      return audience.day > day || (audience.day === day && audience.placeInPlan > at);
    }

    // The feast is over, and somebody who is still outside would come too late.
    sendHomeLate() {
      const isWanted = ({ name }) => this.feasts.some(({ id }) => FEASTS[id].guests.includes(name)) || (name === COAL && this.isOwedCoal);
      this.visits = this.visits.filter((visit) => this.isInQueue(visit) || isWanted(visit));
    }

    requestOf(name) {
      if (!Object.hasOwn(VISITS, name)) return null;
      const { next, ...person } = VISITS[name];
      const look = FEAST_LOOKS[name.split('+')[0]] ?? {};
      const request = { ...person, id: specialId('feast', name), look: { ...look, id: `feast-${name.split('+')[0]}` }, ...(name in FEAST_PARTNERS && { partner: FEAST_PARTNERS[name] }) };
      if (next) {
        request.follow = (accepted) => {
          const other = next(accepted);
          return other ? { ...courtScales.weigh(this.requestOf(other)), isStep: true } : null;
        };
      }
      return request;
    }

    // ---- the days
    start() {
      this.look();
      this.countLights();
      kingdom.part('seasons')?.syncTown?.();
      this.sendHomeLate();
      this.inviteAtOnce();
    }

    // The player opens the game on a feast, and the queue is from yesterday. Then the guest of the feast comes in as the second one.
    inviteAtOnce() {
      const { game, audience, day } = kingdom;
      const name = this.nextGuest;
      if (!name || day < FIRST_DAY || isSpecialDay(day) || this.isInvitedFrom(day) || game.isDayOver || !['arriving', 'waiting'].includes(game.state) || !(game.queue instanceof Queue)) return;
      const { queue } = game;
      const request = courtScales.weigh(this.requestOf(name));
      if (queue.visitors.some((visitor) => visitor.request.name === request.name)) return;
      this.visits = [{ name, day, at: game.decisions + 1 }];
      audience.returning.unshift(queue.visitors.pop().request); // the last one goes out again, so the queue is as long as before
      queue.visitors.splice(1, 0, new Visitor(request, QUEUE_ENTRANCE.x, QUEUE_ENTRANCE.y));
      if (audience.day === day) audience.place += 1;
      game.decisionsWanted = audience.countOf(day);
      game.showDay();
      if (game.state === 'waiting') return; // the doors open later, see openDoors()
      queue.guestsLeft += 1;
      const places = [...queue.places(), QUEUE_ENTRANCE];
      queue.visitors.forEach((visitor, i) => visitor.placeAt(places[i + 1].x, QUEUE_Y));
      queue.stepForward();
    }

    morning(day) {
      this.look();
      kingdom.part('seasons')?.syncTown?.();
      const { game } = kingdom;
      this.visits = this.visits.filter((visit) => visit.day >= day);
      this.sendHomeLate();
      if (day >= FIRST_DAY && !this.isInvitedFrom(day) && this.nextGuest) this.invite(this.nextGuest, day);
      if (!(game.queue instanceof Queue)) return; // a kingdom without a picture counts by itself
      game.decisionsWanted = kingdom.audience.countOf(day);
      game.showDay();
    }

    evening(day) {
      const { today } = kingdom.game;
      this.watchPromise({ evening: today });
      this.countPromiseDay(day);
      if (!this.isOn('christmas') || today.length < NOES_FOR_COAL || today.some(({ accepted }) => accepted)) return;
      this.things.noes ??= day;
      const tomorrow = this.visitOn(day + 1);
      if (this.isOwedCoal && !(tomorrow && this.isInQueue(tomorrow))) this.invite(COAL, day + 1);
    }

    // ---- what the king has said
    answered(request, accepted) {
      this.watchPromise({ answer: { request, accepted, isPoor: !accepted && courtScales.missingFor(request).length > 0 } });
      if (!isFeastGuest(request)) return;
      const name = nameOfVisit(request);
      this.noteDone(name);
      this.follow(name, accepted);
      const { day } = kingdom;
      if (this.nextGuest && !this.isInvitedFrom(day + 1)) this.invite(this.nextGuest, day + 1);
    }

    wentOn(request, accepted) {
      this.watchPromise({});
      if (isFeastGuest(request)) this.follow(nameOfVisit(request), accepted);
    }

    noteDone(name) {
      const { key } = this.feasts.find(({ id }) => FEASTS[id].guests.includes(name) || (name === COAL && id === 'christmas')) ?? {};
      if (!key) return; // the feast ended while he stood in the queue
      this.done[key] = [...this.done[key] ?? [], name];
      this.done = Object.fromEntries(Object.entries(this.done).slice(-KEPT_FEASTS));
    }

    // What stays in the hall, or is gone.
    follow(name, accepted) {
      const { day } = kingdom;
      if (name in PROMISES && accepted) this.promise = { name, day, kept: 0 };
      if (!this.isOn('christmas') || !accepted) return;
      const thing = { buyer: 'sold', stars: 'star', goose: 'goose', puppy: 'puppy', socks: 'socks', whistle: 'whistle', coal: 'coal' }[name];
      if (thing) this.things[thing] = day;
    }

    // ---- the promise of New Year
    watchPromise(moment) {
      const { promise } = this;
      if (!promise || kingdom.day <= promise.day || !PROMISES[promise.name].isBroken(moment)) return;
      this.endPromise('broken');
    }

    countPromiseDay(day) {
      if (!this.promise || day <= this.promise.day) return;
      this.promise.kept += 1;
      if (this.promise.kept >= PROMISE_DAYS) this.endPromise('kept');
    }

    endPromise(how) {
      const { change, news } = PROMISES[this.promise.name][how];
      const { name } = VISITS.promise;
      this.promise = undefined;
      court.later.push({ day: kingdom.day + 1, change, news, id: specialId('feast', 'promise'), name, look: {} });
      kingdom.game.outcome.ribbon.tell({ text: how === 'kept' ? 'Five days, and the promise was kept. Ottoline closes the book.' : 'That was the promise. Ottoline crosses out a line in her book.', name: 'New Year' });
    }

    // ---- the evening of the lights, see evening() in court/nights.js
    nightFor() {
      const date = CALENDAR.today();
      if (!this.isOn('christmas') || !LIGHTS_ON.includes(date.slice(5)) || this.lit === date) return null;
      this.lit = date;
      this.countLights();
      return LIGHTS;
    }

    // There is one light for every yes in this kingdom, so the king can count them. One stands there from the beginning.
    get lights() {
      return Math.max(1, court.yeses);
    }

    countLights() {
      const event = kingdom.part('night-events')?.events.get(LIGHTS);
      if (!event) return;
      const { yeses } = court;
      event.luck = [yeses === 0 ? 'You have not said yes to anybody yet. One candle stands down there. It is for the first one.' : `You have said yes ${yeses === 1 ? 'once' : `${yeses} times`}. So many candles stand down there. You can count them.`];
    }

    // The last ones whom the king has helped, for the first row of the picture.
    get helpedGuests() {
      const { guestBook } = kingdom.audience;
      return [...guestBook.planner.history].filter(([id, { visitsDone }]) => visitsDone > 0 && guestBook.guests.has(id)).sort(([, one], [, other]) => other.lastPlanned - one.lastPlanned).map(([id]) => guestBook.guests.get(id));
    }

    // ---- what is saved
    moved(difference) {
      const later = (event) => event && { ...event, day: Math.max(1, event.day + difference) };
      this.things = movedDays(this.things, difference);
      this.visits = []; // the days are planned anew
      this.promise = later(this.promise);
    }

    pack() {
      const { done, things, thingsOf, lit, visits, promise } = this;
      return { done, things, thingsOf, lit, visits, ...(promise && { promise }) };
    }

    unpack({ done, things, thingsOf, lit, visits = [], promise }) {
      Object.assign(this, { done: { ...done }, things: { ...things }, thingsOf, lit, visits: visits.filter(({ name }) => Object.hasOwn(VISITS, name)), promise: promise && Object.hasOwn(PROMISES, promise.name) ? promise : undefined });
    }
  }

  const feastDays = kingdom.add('feast-days', new FeastDays());
  Object.assign(feastDays, { people: VISITS, promises: PROMISES }); // for the tests and the pictures
  // They never come between the others: audience.js makes room for them.
  SPECIALS.feast = { from: Infinity, every: 1, next: () => null, requestOf: (name) => feastDays.requestOf(name) };
}
