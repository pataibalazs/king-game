// Days of their own: about every sixth or seventh day the hall is another one. All fools say the opposite of what is true, or the
// king is in bed, or nobody comes and the things begin to talk. Such a day has a name, a look and one plain rule, which the king
// hears in the morning, and the rule helps him with nearly every answer. In the evening the town tells how he has done.
//
// A day is one record in SPECIAL_DAYS. Its words are in court/words/special-days.js, its people and its hall in special-days-looks.js:
//
// SPECIAL_DAYS.fools = {
//   name, short, morning, rule       what the king hears; "short" stands on the small sign under the number of the day
//   guests                           [{ name, right, person, yes, no }], "right" is the answer that follows the rule
//   isAlways(guest)                  these come whenever the day comes, the others take turns (optional)
//   asks(guest)                      what the request of a guest has besides his words (optional)
//   marks                            so many right answers are { well, fair }
//   ends                             { well, fair, badly }: what the evening moves, in a hamlet, as in weights.js
//   and everything of SPECIAL_DAY_LOOKS
// }
//
// Such a day has as many guests as every other one, but all seven are its own. Whoever else was due comes a day later: the guest book
// plans nobody for it, the tax collector is asked again on the next evening, and a trial waits for a day.
const SPECIAL_DAY_GUESTS = 7;
const SPECIAL_DAY_TIMES = { first: 8, gap: 6, spread: 2, rest: 40 }; // days: when the first one can come, how far they are apart (and up to spread - 1 more), and until the same one comes again
const INK_FOR = 3; // yeses
const SPECIAL_DAY_ENDS = { well: 'g25 m6', fair: 'g5 m1', badly: 'g-40 m-4' };
const SPECIAL_DAY_MARKS = { well: 6, fair: 4 };
const SPECIAL_DAYS = {};
{
  // "@ no | Brann Wetboot | Send them | Keep them here" under a row "# fools-bridge | ..."
  function readSpecialGuests(texts) {
    const guests = [];
    texts.flatMap((text) => text.split('\n')).forEach((line) => {
      const [first, ...cells] = line.slice(1).split('|').map((cell) => cell.trim());
      if (line.startsWith('#')) guests.push({ name: first });
      if (!line.startsWith('@')) return;
      const [person, yes, no] = cells;
      Object.assign(guests.at(-1), { right: first, person, yes, no });
    });
    return guests;
  }
  const everybody = readSpecialGuests(SPECIAL_DAY_TEXTS);
  // Whoever says the opposite of what is true is glad when he is understood, whatever he says about it. And whoever only wanted to
  // hear what is right is glad when it was right.
  const gladWhenRight = ({ right }) => ({ moods: right === 'yes' ? { yes: 'happy', no: 'sad' } : { yes: 'sad', no: 'happy' } });
  const THE_OTHER_KING = { name: 'The Other King', voice: 'basil', rank: 'noble', x: THRONE.x };

  const addSpecialDay = (kind, more = {}) => {
    const guests = everybody.filter(({ name }) => name.startsWith(`${kind}-`));
    SPECIAL_DAYS[kind] = { ...SPECIAL_DAY_WORDS[kind], ...SPECIAL_DAY_LOOKS[kind], marks: SPECIAL_DAY_MARKS, ...more, guests, ends: { ...SPECIAL_DAY_ENDS, ...more.ends } };
  };
  addSpecialDay('fools', { asks: gladWhenRight });
  addSpecialDay('ink', {
    marks: { well: INK_FOR, fair: INK_FOR - 1 },
    counts: ({ right }, accepted) => right === 'yes' && accepted, // only what was written for those who needed it
    isAlways: ({ right }) => right === 'yes',
    asks: () => ({ whyNoYes: () => (specialDays.inkLeft > 0 ? '' : 'The ink is gone. You cannot write another yes.') }),
  });
  addSpecialDay('children', { ends: { badly: 'g-20 m-7' } });
  addSpecialDay('bed');
  addSpecialDay('night', { ends: { fair: 'w-2 m1', badly: 'g-30 b-6 m-2' } });
  addSpecialDay('double', { asks: (guest) => ({ ...gladWhenRight(guest), judge: THE_OTHER_KING }) });
  addSpecialDay('things', { ends: { badly: 'g-20 b-5 m-3' } });
  addSpecialDay('bees', { ends: { well: 'b11 m6', fair: 'b3 m1', badly: 'g-20 m-7' } });
  addSpecialDay('voice');

  class SpecialDays {
    constructor() {
      this.example = {
        now: maybe({ kind: '', day: wholeFrom(1), guests: [''], answers: listed(false), isKnown: false }), nextDay: wholeFrom(1), been: listed(wholeFrom(0)),
      };
      this.now = null; // the day that is today or tomorrow, and later the last one
      this.nextDay = SPECIAL_DAY_TIMES.first + Math.floor(Math.random() * (SPECIAL_DAY_TIMES.spread + 1));
      this.been = {}; // kind -> on which day it was here last
      this.king = new King(0, 0); // who stands in the queue on the day of the double
      this.time = 0;
    }

    isOn(day) {
      return this.now?.day === day;
    }

    // The record of today, or null.
    get today() {
      return kingdom.isReady && this.isOn(kingdom.day) ? SPECIAL_DAYS[this.now.kind] : null;
    }

    // A ruler does not come to a king who is in bed.
    keepsRulersAway(day) {
      return this.isOn(day);
    }

    get inkLeft() {
      return Math.max(0, INK_FOR - Object.values(this.now?.answers ?? {}).filter(Boolean).length);
    }

    // ---- when
    // The people of tomorrow join the queue while the king still speaks to those of today, so this is decided a day before.
    morning(day) {
      const tomorrow = day + 1;
      if (tomorrow >= this.nextDay && this.canBeginOn(tomorrow)) this.begin(this.choose(tomorrow), tomorrow);
      this.changeSeat();
      if (this.today) this.tellRule('morning');
      this.updateSign();
    }

    canBeginOn(day) {
      const { needs, trial } = court;
      const isRulerComing = trial || (needs && Object.values(needs).every(({ isDone }) => isDone));
      const seasons = kingdom.part('seasons'); // the first day of a season has a window of its own already
      return !dailyKingdom && !kingdom.part('founders')?.isTooEarly('day', day) && !isRulerComing && !court.isPacking && !seasons?.isFeastOn(day) && !seasons?.isNewOn(day) && !kingdom.part('hard-times')?.now && !kingdom.part('child')?.seat;
    }

    choose(day) {
      const kinds = Object.keys(SPECIAL_DAYS).filter((kind) => !(kind in this.been) || day - this.been[kind] >= SPECIAL_DAY_TIMES.rest);
      return kinds[Math.floor(Math.random() * kinds.length)];
    }

    begin(kind, day) {
      if (!kind) return;
      const { guests, isAlways = () => false } = SPECIAL_DAYS[kind];
      const inAnyOrder = (list) => list.map((guest) => ({ guest, turn: Math.random() })).sort((a, b) => a.turn - b.turn).map(({ guest }) => guest);
      const first = guests.filter(isAlways);
      const others = inAnyOrder(guests.filter((guest) => !isAlways(guest)));
      const coming = inAnyOrder([...first, ...others].slice(0, SPECIAL_DAY_GUESTS));
      this.now = { kind, day, guests: coming.map(({ name }) => name), answers: {}, isKnown: false };
      this.been[kind] = day;
      kingdom.part('feast-days')?.leaveDay(day);
      this.nextDay = day + SPECIAL_DAY_TIMES.gap + Math.floor(Math.random() * SPECIAL_DAY_TIMES.spread);
    }

    // ---- who comes, see audience.js
    guestAt(place) {
      return specials.requestOf({ id: specialId('day', this.now.guests[place]) });
    }

    requestOf(name) {
      const day = SPECIAL_DAYS[name.split('-')[0]];
      const guest = day?.guests.find((one) => one.name === name);
      if (!guest) return null;
      const { person, yes, no } = guest;
      return { id: specialId('day', name), name: person, look: SPECIAL_DAY_PEOPLE[name], answers: { yes, no }, change: {}, changeIfRefused: {}, ...day.asks?.(guest) };
    }

    answered(request, accepted) {
      if (!this.today || !isSpecial(request) || specialKind(request) !== 'day') return;
      this.now.answers[request.id.split(':')[2]] = accepted;
      if (!request.judge) return;
      kingdom.game.king.gesture = null; // the one on the throne sits still, and the real one nods
      if (accepted) this.king.nod();
      else this.king.shakeHead();
    }

    // ---- what came of it
    // 'well', 'fair' or 'badly'
    get grade() {
      const { guests, marks, counts = ({ right }, accepted) => accepted === (right === 'yes') } = SPECIAL_DAYS[this.now.kind];
      const hits = guests.filter((guest) => guest.name in this.now.answers && counts(guest, this.now.answers[guest.name])).length;
      return hits >= marks.well ? 'well' : hits >= marks.fair ? 'fair' : 'badly';
    }

    evening() {
      const { today } = this;
      if (!today) return;
      const { grade } = this;
      const { [grade]: text, name, ends } = today;
      const goods = kingdom.give(court.scaled(readChange(ends[grade])));
      kingdom.game.outcome.ribbon.tell({ text, name, goods });
      kingdom.storybook.news.push(text);
    }

    // ---- what the king sees
    start() {
      this.window = new KingdomWindow({ id: 'special-day', title: '', close: 'I see', className: 'special-day' });
      this.window.onClose = () => { this.now.isKnown = true; };
      this.sign = document.createElement('button');
      this.sign.type = 'button';
      this.sign.className = 'season-pill special-day-sign';
      this.sign.addEventListener('click', () => this.showRule());
      (document.querySelector('.season-pill') ?? document.getElementById('day')).after(this.sign);
      this.updateSign();
      this.changeSeat();
      if (!this.today) return;
      if (!this.now.isKnown) this.tellRule('calm');
    }

    tellRule(moment) {
      windowQueue.add(moment, () => (this.today ? this.showRule() : null));
    }

    showRule() {
      const { name, morning, rule, emblem } = this.today;
      this.window.title.textContent = name;
      writeInto(this.window.body, `<img src="${emblem}" alt=""><p>${morning}</p><p class="special-day-rule">${rule}</p>`);
      this.window.open();
      return this.window;
    }

    updateSign() {
      const { today, sign } = this;
      sign.hidden = !today;
      if (!today) return;
      writeInto(sign, `<img src="${today.emblem}" alt=""><span>${today.short}</span>`);
      sign.setAttribute('aria-label', `${today.name}. ${today.rule}`);
    }

    update(delta) {
      this.time += delta;
      this.king.update(delta);
    }

    // The bed is carried in and out while the hall is dark, and it stands there again after a reload.
    changeSeat() {
      const { game } = kingdom;
      if (SPECIAL_DAYS[this.now?.kind]?.seat) game.chooseSeat?.(game.seat.id);
    }

    // The seat of today, or the one that the king has chosen, see Game.buildRoom().
    seatInsteadOf(seat) {
      return this.today?.seat ?? seat;
    }

    get view() {
      const { time, inkLeft, king } = this;
      const hasLight = ({ request }) => SPECIAL_DAY_LIGHTS.has(request.id.split(':')[2]);
      return { time, inkLeft, king, lights: kingdom.game.queue.visitors.filter(hasLight).map(({ hands }) => hands) };
    }

    drawInNightSky(painter) {
      this.today?.inSky?.(painter);
    }

    drawOnWall(painter) {
      this.today?.onWall?.(painter, this.view);
    }

    drawBehindPeople(painter) {
      this.today?.behindPeople?.(painter, this.view);
    }

    drawInFront(painter) {
      this.today?.inFront?.(painter, this.view);
    }

    get standing() {
      return (this.today?.standing ?? []).map(({ y, draw }) => ({ y, draw: (painter) => draw(painter, this.view) }));
    }

    // ---- what is saved
    moved(difference) {
      if (this.now) this.now.day = Math.max(1, this.now.day + difference);
      this.nextDay = Math.max(1, this.nextDay + difference);
      this.been = movedDays(this.been, difference);
      this.updateSign();
    }

    pack() {
      const { now, nextDay, been } = this;
      return { ...(now && { now }), nextDay, been };
    }

    unpack({ now, nextDay, been }) {
      const isWhole = now && now.kind in SPECIAL_DAYS && now.guests.length === SPECIAL_DAY_GUESTS && now.guests.every((name) => SPECIAL_DAYS[now.kind].guests.some((guest) => guest.name === name));
      Object.assign(this, { now: isWhole ? now : null, nextDay, been });
    }
  }
  kingdom.add('special-days', new SpecialDays());
  SPECIALS.day = { from: Infinity, every: 1, next: () => null, requestOf: (name) => specialDays.requestOf(name) };

  const crownBefore = KING_CROWN.change;
  KING_CROWN.change = (sprite) => specialDays.today?.dress?.(sprite) ?? crownBefore(sprite);
}
const specialDays = kingdom.part('special-days');
