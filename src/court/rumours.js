// "They say that the king...": one of his answers goes round the town, and in every mouth it gets a little bigger.
//
// A rumour begins with something that this king has really answered on the last two days. On the next days one guest a day says it before
// he comes to his own wish, one step bigger each time. After the second step somebody comes who believes it, and after the last step
// somebody else. Yes plays along. No tells the truth: then the town says the opposite for one more day, and that is the end of it.
// When the king plays along until the end, something of it stays, at most three things in a reign. They stand on the beam over the windows.
//
// Mother Murmur sells rumours at the well. She never lies, but she leaves things out: when she says "That is nearly all", something is
// missing, and when she says "That is all", nothing is.
//
// The rumours and all words are in court/words/rumours.js, the drawings in court/rumour-looks.js.
{
  const FIRST_DAY = 4;
  const REST = { from: 6, to: 9 }; // days from the beginning of one rumour to the next
  const FRESH = 2; // so many days an answer is remembered
  const PATIENCE = 3; // days that somebody may stand in the queue, and that the town waits for him
  const LONGEST = 14; // days: then it is forgotten
  const MOST_LEFT = 3; // things
  const MURMUR = { from: 8, rest: 7, offers: ['ships', 'better', 'vane', 'quiet'] };
  const VISITS = { one: 2, two: 4 }; // who believes it -> after which step
  const LAST_STEP = 4;
  const LONG_TALK = 3; // whoever has so many bubbles of his own says nothing else
  const ANIMAL_TALK = /^\W|^[A-Z][a-z]+[.!]+ \(/; // "Yip! (He needs a home...)"

  const idOf = (visit) => specialId('rumour', visit);
  const anyBetween = ({ from, to }) => from + Math.floor(Math.random() * (to - from + 1));
  const isRumour = (rumour) => Object.hasOwn(RUMOURS, rumour);

  class Rumours {
    constructor() {
      const told = { rumour: '', name: '', step: wholeFrom(0, LAST_STEP), isDenied: false };
      this.example = {
        heard: [{ rumour: '', name: '', day: wholeFrom(0) }], now: maybe({ ...told, since: wholeFrom(0), saidOn: wholeFrom(0), one: '', two: '' }), past: [{ ...told, end: '' }],
        left: [''], nextOn: wholeFrom(0), called: '', calledOn: wholeFrom(0), murmurs: [{ offer: '', yes: false }], murmurOn: wholeFrom(0),
      };
      this.heard = []; // answers from which a rumour could begin
      this.now = undefined; // the one that goes round. step: how many the town has said, saidOn: when it said the last one, one and two: 'yes' or 'no'
      this.past = []; // end: true, denied, quiet or gone
      this.left = []; // the rumours of which something stays
      this.nextOn = FIRST_DAY;
      this.called = ''; // the visit that stands in the queue
      this.calledOn = 0;
      this.murmurs = []; // what Mother Murmur has offered
      this.murmurOn = MURMUR.from; // from this day on she comes with the next offer
    }

    get isHere() {
      return !dailyKingdom && kingdom.isReady;
    }

    // Feasts, trials, cases, journeys and days of their own belong to others.
    isOrdinary(day) {
      const isTrial = court.trial !== '' && court.trialDay === day;
      const isFeast = kingdom.part('seasons')?.isFeastOn(day) || (kingdom.part('feast-days')?.placeOn(day) ?? -1) >= 0;
      return !isTrial && !isFeast && !isSpecialDay(day);
    }

    // ---- how it begins
    hear({ id, rowId = id, name, isForced }, accepted) {
      if (isForced) return;
      const answer = accepted ? 'yes' : 'no';
      Object.entries(RUMOURS).filter(([, { from }]) => from[answer]?.includes(rowId)).forEach(([rumour]) => this.heard.push({ rumour, name, day: kingdom.day }));
    }

    morning(day) {
      if (!this.isHere) return;
      this.heard = this.heard.filter((answer) => answer.day >= day - FRESH);
      const { now } = this;
      if (now && !this.called && this.isForgotten(now, day)) this.finish('gone');
      if (this.now || day < Math.max(FIRST_DAY, this.nextOn)) return;
      const known = new Set(this.past.map(({ rumour }) => rumour));
      const fresh = this.heard.filter(({ rumour }) => !known.has(rumour));
      const chosen = fresh[Math.floor(Math.random() * fresh.length)];
      if (!chosen) return;
      this.now = { rumour: chosen.rumour, name: chosen.name, step: 0, isDenied: false, since: day, saidOn: day - 1, one: '', two: '' };
      this.nextOn = day + anyBetween(REST);
    }

    isForgotten({ since, step, saidOn }, day) {
      return day - since > LONGEST || (step === LAST_STEP && day - saidOn > PATIENCE + 1);
    }

    // true: something of it stays, denied: the king has told the truth, quiet: Mother Murmur, gone: nobody asked him
    finish(end) {
      const { rumour, name, step, isDenied } = this.now;
      this.past.push({ rumour, name, step, isDenied, end });
      this.now = undefined;
    }

    // ---- what the town says
    // The town waits a little for the one who believes the second step.
    isLineDue(day) {
      const { now } = this;
      if (!now || day <= now.saidOn || !this.isOrdinary(day)) return false;
      if (now.isDenied) return true;
      const isWaiting = now.step === VISITS.one && !now.one && day - now.saidOn <= PATIENCE;
      return now.step < LAST_STEP && !isWaiting;
    }

    // Somebody of the town who can speak, and who has not too much to say himself. It is never the one of whom they talk.
    canSayIt(request) {
      const { id, rowId = id, look = {}, words = '', name } = request;
      const isOfTheTown = isVillager(request) || kingdom.audience.guestBook.guests.has(id);
      if (!isOfTheTown || request.isForced || request.dialogue || request.partner || request.judge || look.animal || look.members || ANIMAL_TALK.test(words) || name === this.now?.name) return false;
      return [rowId, `${rowId}~no`, `${id}~no`].every((row) => (talk.rows.get(row) ?? []).every((pages) => pages.length < LONG_TALK));
    }

    // What this guest says before his own words, or null. It is the first one of the day who can, so it is the same after a reload.
    wordsFor(request) {
      if (!this.isHere || !this.isLineDue(kingdom.day) || !this.canSayIt(request)) return null;
      return this.lineOf(this.now, this.now.step);
    }

    lineOf({ rumour, name, isDenied }, step) {
      const { steps, denied } = RUMOURS[rumour];
      return isDenied ? denied : steps[step].replace('{name}', name);
    }

    say() {
      const { now } = this;
      now.saidOn = kingdom.day;
      if (now.isDenied) this.finish('denied');
      else now.step += 1;
    }

    // ---- who comes because of it
    next(present, day) {
      if (!this.isHere || !this.isOrdinary(day) || day < FIRST_DAY || kingdom.part('cells')?.calledOn === day) return null;
      if (this.called && day < this.calledOn + PATIENCE) return null;
      if (!this.called && this.calledOn === day) return null; // one of them a day
      this.called = '';
      const visit = this.visitOn(day);
      if (!visit || present.includes(RumourLooks.people[visit].name)) return null;
      Object.assign(this, { called: visit, calledOn: day });
      return this.requestOf(visit);
    }

    visitOn(day) {
      const { now } = this;
      if (!now || now.isDenied || day <= now.saidOn) return null;
      const offer = now.step > VISITS.one && day >= this.murmurOn && this.offer;
      if (offer) return `murmur-${offer}`;
      const place = Object.keys(VISITS).find((name) => VISITS[name] === now.step && !now[name]);
      return place ? `${now.rumour}-${place}` : null;
    }

    // Whoever has never seen Lord Vane does not want to hear about him.
    get offer() {
      const isKnown = (offer) => offer !== 'vane' || Object.keys(kingdom.part('rival')?.said ?? {}).length > 0;
      return MURMUR.offers.find((offer) => !this.murmurs.some((asked) => asked.offer === offer) && isKnown(offer));
    }

    requestOf(visit) {
      const id = idOf(visit);
      const person = RumourLooks.people[visit];
      if (!person || !courtScales.rows.has(id)) return null;
      const [yes, no] = RUMOUR_WORDS.buttons[visit.startsWith('murmur-') ? 'murmur' : 'visit'];
      return { ...person, id, look: RumourLooks.lookOf(visit), answers: { yes, no } };
    }

    // Mother Murmur remembers what the king has said to her, see court/talk.js.
    lastAnswerTo({ id }) {
      return String(id).startsWith(idOf('murmur-')) ? this.murmurs.at(-1)?.yes ?? null : null;
    }

    // She calls a rumour by its name, wherever she says it, see courtScales.sized().
    named(text) {
      return text.includes('{it}') ? text.replaceAll('{it}', RUMOURS[(this.now ?? this.past.at(-1))?.rumour]?.it ?? 'the crown') : text;
    }

    // ---- the answers
    answered(request, accepted) {
      if (!this.isHere) return;
      const visit = String(request.id).startsWith(idOf('')) ? String(request.id).slice(idOf('').length) : '';
      if (visit) this.answerVisit(visit, accepted, request);
      else if (this.isLineDue(kingdom.day) && this.canSayIt(request)) this.say();
      this.hear(request, accepted);
    }

    answerVisit(visit, accepted, request) {
      this.called = '';
      const [who, name] = visit.split('-');
      if (who === 'murmur') {
        this.murmurs.push({ offer: name, yes: accepted });
        this.murmurOn = kingdom.day + MURMUR.rest;
        if (name === 'quiet' && accepted && this.now) this.finish('quiet');
        return;
      }
      const { now } = this;
      if (now?.rumour !== who || !(name in VISITS)) return;
      now[name] = accepted ? 'yes' : 'no';
      if (!accepted) Object.assign(now, { isDenied: true, saidOn: kingdom.day });
      else if (name === 'two') this.comeTrue(request);
    }

    comeTrue({ id, name, look }) {
      const { rumour } = this.now;
      this.finish('true');
      if (this.left.length >= MOST_LEFT) return;
      this.left.push(rumour);
      court.later.push({ day: kingdom.day + 1, change: {}, news: RUMOURS[rumour].stays[1], id, name, look });
    }

    // ---- in the hall and in the king's book
    drawOnWall(painter) {
      if (this.isHere) this.left.forEach((rumour, place) => RumourLooks.drawLeft(painter, rumour, place));
    }

    // The true answer first, and what the town has made of it beside it. The newest stands on top.
    writeOn(page) {
      const told = [...this.past, ...(this.now ? [this.now] : [])].filter(({ step }) => step > 0).reverse();
      if (told.length === 0) return;
      const make = (tag, style, text) => Object.assign(document.createElement(tag), { className: style, textContent: text });
      const section = make('section', 'rumours-read', '');
      section.append(make('h4', '', RUMOUR_WORDS.title), ...told.map((one) => {
        const row = make('div', 'rumours-row', '');
        const said = make('div', 'rumours-said', '');
        const end = one.end === 'true' && this.left.includes(one.rumour) ? `${RUMOURS[one.rumour].stays[0]}.` : RUMOUR_WORDS.ends[one.end];
        said.append(make('p', '', `"${this.lineOf({ ...one, isDenied: false }, one.step - 1)}"`), ...(end ? [make('p', 'rumours-end', end)] : []));
        row.append(make('p', 'rumours-truth', RUMOURS[one.rumour].truth.replace('{name}', one.name)), said);
        return row;
      }));
      page.append(section);
    }

    // ---- what is saved
    moved(difference) {
      const later = (day) => Math.max(0, day + difference);
      ['nextOn', 'calledOn', 'murmurOn'].forEach((key) => { this[key] = later(this[key]); });
      this.heard.forEach((answer) => { answer.day = later(answer.day); });
      if (this.now) Object.assign(this.now, { since: later(this.now.since), saidOn: later(this.now.saidOn) });
    }

    pack() {
      const { now, ...saved } = Object.fromEntries(Object.keys(this.example).map((key) => [key, this[key]]));
      return { ...saved, ...(now && { now }) };
    }

    // A rumour that is not in this file any more is forgotten.
    unpack(saved) {
      const isKnown = ({ rumour }) => isRumour(rumour);
      const now = saved.now && isKnown(saved.now) ? { ...saved.now } : undefined;
      Object.assign(this, {
        ...saved, now, heard: saved.heard.filter(isKnown).map((answer) => ({ ...answer })), past: saved.past.filter(isKnown), left: saved.left.filter(isRumour).slice(0, MOST_LEFT),
        murmurs: [...saved.murmurs], called: saved.called in RumourLooks.people ? saved.called : '',
      });
    }
  }

  const rumours = kingdom.add('rumours', new Rumours());
  // They take the place of a regular, as whoever is caught by the guard, see court/cells.js.
  SPECIALS.rumour = { from: FIRST_DAY, every: 1, regularPlace: true, next: (present, day) => rumours.next(present, day), requestOf: (visit) => rumours.requestOf(visit) };
}
