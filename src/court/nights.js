// What happens in the dark. On about two of five evenings the hall gets dark, and a small picture of the town opens before the
// day is added up: a thief on the roofs, a fire, a caravan with lanterns. Half of it comes from what the king has said to
// somebody some days before. A bad night asks nothing and explains nothing, for it is too late then: it shows what is gone. Only
// somebody whom the king has let stay can still stop it. A trouble that nobody has stopped may come back, and before that
// somebody comes to the hall who offers to drive it away, see menders.js.
// The words, the causes and the changes are in court/words/nights.js. What the pictures show is in the second half of this file, and
// more of them are in nights-more.js, which paints with the same things.
const NIGHT_KIT = {};
{
  // ================================================================ the numbers
  const NIGHTS = {
    from: 3, // the first day
    chance: 0.37, // of an evening
    quiet: 4, // after so many calm evenings something happens for sure
    bad: 0.68, // of the events, when the evening before was not bad
    caused: 0.72, // so often one of those that the king has led to, when there is one
    helped: 0.85, // so often somebody stops it, when there is somebody
    again: 12, // days until the same one can come again
    causeFrom: 1, causeTo: 16, helpTo: 45, // days after the answer
    kept: 90, // so many answers are remembered
    leastMood: 18, leastPeople: 12, // below that, and with debts, nothing bad happens
    risk: 0.6, peopleRisk: 0.25, // the part of a good that a bad evening may take, except for the shares. A family of four does not leave a commune of twelve
  };
  // When a trouble that nobody has stopped comes back: how likely, and after how many days. With somebody who waits for it, it
  // always comes, so the king sees what he has paid for. The second time it is nearly through with this town.
  const RETURNS = { expected: { chance: 1, from: 2, to: 4 }, open: { chance: 0.6, from: 4, to: 7 }, again: { chance: 0.25, from: 4, to: 7 }, late: 3 }; // late: so many days it waits for a good moment
  const SHARES = { // what "gold:1", "bread:1" and "wood:1" take of the whole
    gold: { from: 0.15, to: 0.3, least: 20, most: 400, round: 10 },
    bread: { from: 0.2, to: 0.35, least: 3, most: 40, round: 1 },
    wood: { from: 0.2, to: 0.35, least: 3, most: 40, round: 1 },
  };

  // Whose trouble it was, when the king has won a quiet night, see keepsOut() in tasks.js.
  const TROUBLE_FROM = {
    thief: 'a thief', fire: 'one candle', rats: 'the rats', bridge: 'the old bridge', storm: 'the wind', wolves: 'four wolves', boars: 'five boars', flood: 'the river', ship: 'a rock', hole: 'a hole',
    pots: 'half the town', tired: 'the full moon', mill: 'the mill', geese: 'the geese', cold: 'the cold', leaving: 'an empty house', bell: 'the great bell',
    troll: 'a troll', chimneys: 'two angry families', bull: 'a bull', ghostship: 'a ghost ship', mould: 'green mould', leaves: 'false gold', moths: 'a thousand moths', lovewell: 'a love drink', nightmarket: 'the night market',
    thirteen: 'the thirteenth hour', polite: 'five polite robbers',
  };

  // ================================================================ the words
  const readNightChange = (text) => {
    const parts = text.split(/\s+/).filter(Boolean);
    const shares = Object.fromEntries(parts.filter((part) => part.includes(':')).map((part) => [part.split(':')[0], Number(part.split(':')[1])]));
    return { fixed: readChange(parts.filter((part) => !part.includes(':')).join(' ')), shares };
  };

  function readNights(texts) {
    const events = new Map();
    let event = null;
    texts.flatMap((text) => text.split('\n')).forEach((line) => {
      const sign = line[0];
      if (!sign || !'#!&.~-+*/=%'.includes(sign)) return;
      const cells = line.slice(1).split('|').map((cell) => cell.trim());
      const answerOf = (cell) => ({ yes: cell.startsWith('yes '), key: cell.replace(/^(yes|no) /, '') });
      if (sign === '#') {
        const [id, kind, needs] = cells;
        event = { id, isBad: kind === 'bad', needs, ends: [], luck: [], causes: [], helpers: [], spoilers: [], results: [], helpChange: readNightChange('') };
        events.set(id, event);
      } else if (sign === '!') [event.words] = cells;
      else if (sign === '&') [event.wordsAgain] = cells;
      else if (sign === '.') event.ends.push({ change: readNightChange(cells[0]), text: cells[1] });
      else if (sign === '~') event.luck.push(cells[0]);
      else if (sign === '-') event.causes.push(...(event.isBad ? cells.map(answerOf) : [{ ...answerOf(cells[0]), text: cells[1] }]));
      else if (sign === '+') event.helpers.push({ ...answerOf(cells[0]), text: cells[1], ...(cells[2] && { change: readNightChange(cells[2]) }) });
      else if (sign === '%') event.spoilers.push({ ...answerOf(cells[0]), text: cells[1], change: readNightChange(cells[2]) });
      else if (sign === '*') event.helpChange = readNightChange(cells[0]);
      else if (sign === '/') event.choice = { yes: cells[0], no: cells[1] };
      else {
        const [answer, chance] = cells[0].split(' ');
        event.results.push({ yes: answer === 'yes', chance: Number(chance), change: readNightChange(cells[1]), text: cells[2] });
      }
    });
    return events;
  }
  const EVENTS = readNights(NIGHT_TEXTS);
  const nameOfAnswer = ({ yes, key }) => `${yes ? 'yes' : 'no'} ${key}`;
  const KEYS = new Set([...EVENTS.values()].flatMap(({ causes, helpers, spoilers }) => [...causes, ...helpers, ...spoilers]).map(({ key }) => key));
  const keyOf = (request) => String(request.court?.id ?? request.id).replace(/^special:/, '');

  // ================================================================ the part of the kingdom
  const anyOf = (list) => list[Math.floor(Math.random() * list.length)];
  function drawn(list, weightOf) {
    let luck = Math.random() * list.reduce((sum, one) => sum + weightOf(one), 0);
    return list.find((one) => {
      luck -= weightOf(one);
      return luck < 0;
    }) ?? list.at(-1);
  }

  class NightEvents {
    constructor() {
      const answer = { key: '', id: '', day: wholeFrom(1), yes: false, name: '', look: maybe({}) };
      this.example = {
        answers: [answer], last: listed(wholeFrom(0)), lastDay: wholeFrom(0), wasBad: false,
        tonight: maybe({ id: '', day: wholeFrom(1), luck: wholeFrom(0), cause: maybe(answer), helper: maybe(answer), spoiler: maybe(answer), isBack: maybe(false), isDone: false }),
        trouble: maybe({ id: '', day: wholeFrom(1), isBack: false, isTaken: maybe(false) }), back: maybe([{ id: '', day: wholeFrom(1) }]),
      };
      this.answers = []; // that can lead to something: { key, id, day, yes, name, look }, the look only of those whom nobody else knows
      this.last = {}; // id of an event -> day
      this.lastDay = 0; // when something happened, and whether it was bad
      this.wasBad = false;
      this.tonight = undefined; // { id, day, luck: which of the words, cause, helper, spoiler: who makes it worse, isBack, isDone: the kingdom has felt it }
      this.trouble = undefined; // the last one that nobody has stopped: { id, day, isBack: it had been here shortly before, isTaken: somebody comes because of it }
      this.back = []; // those that come back: { id, day }
      this.view = null;
    }

    get events() {
      return EVENTS;
    }

    // A helper who comes from another file. Without his key his answer would be lost when the page is opened again.
    addHelper(event, helper) {
      EVENTS.get(event).helpers.push(helper);
      KEYS.add(helper.key);
    }

    // For the test sheets.
    get pictures() {
      return SCENES;
    }

    // For other windows with a picture, see court/cells-view.js.
    get Painter() {
      return NightPainter;
    }

    answered(request, accepted) {
      const key = keyOf(request);
      if (!KEYS.has(key)) return;
      const { id, name = '', look } = request;
      const isUnknown = isVillager(request) && look;
      this.answers = [...this.answers.filter((other) => other.key !== key), { key, id, day: kingdom.day, yes: accepted, name, ...(isUnknown && { look }) }].slice(-NIGHTS.kept);
    }

    // The last visitor has gone. What happens tonight is saved, so nobody gets rid of it by closing the page.
    evening(day) {
      if (this.tonight?.day === day) return;
      this.tonight = undefined;
      const feast = kingdom.part('feast-days')?.nightFor(); // the evening before Christmas belongs to nobody else
      if (feast) {
        this.choose(feast, day);
        return;
      }
      if (day < NIGHTS.from || this.returned(day)) return;
      const calmDays = day - Math.max(this.lastDay, NIGHTS.from - 1) - 1;
      if (Math.random() >= NIGHTS.chance && calmDays < NIGHTS.quiet) return;
      this.plan(day);
    }

    plan(day) {
      const isBadPossible = this.isSafe && !(this.wasBad && this.lastDay === day - 1);
      const isBad = isBadPossible && Math.random() < NIGHTS.bad;
      const possible = [...EVENTS.values()].filter((event) => event.isBad === isBad && (!event.needs || kingdom.has(event.needs)) && this.canHappen(event, day)).map((event) => ({ event, causes: this.causesOf(event, day) }));
      const caused = possible.filter(({ causes }) => causes.length > 0);
      const isCaused = caused.length > 0 && Math.random() < NIGHTS.caused;
      const list = isCaused ? caused : possible;
      if (list.length === 0) return;
      const { event, causes } = drawn(list, ({ causes: all }) => (isCaused ? 1 + Math.min(2, all.length) : 1));
      const helpers = this.helpersOf(event, day);
      const helper = helpers.length > 0 && Math.random() < NIGHTS.helped ? anyOf(helpers) : undefined;
      if (event.isBad && !helper && this.isKeptOut(event, day)) return;
      this.choose(event.id, day, { cause: isCaused ? anyOf(causes) : undefined, helper });
    }

    helpersOf(event, day) {
      const isSold = ({ key }) => kingdom.part('sold-things')?.hasTaken(key.split('#')[0]); // a dog that was sold does not bark here
      return this.answersFor(event.helpers, day, NIGHTS.helpTo).filter((answer) => !isSold(answer));
    }

    // The king has won a quiet night in a royal task, or somebody has turned round at the wall of the town.
    isKeptOut(event, day) {
      if (!kingdom.part('royal-tasks')?.keepsOut(TROUBLE_FROM[event.id]) && !kingdom.part('town')?.keepsOut(event.id)) return false;
      this.last[event.id] = day;
      this.lastDay = day;
      this.wasBad = false;
      return true;
    }

    // ---- a trouble that nobody has stopped
    // The king has said yes or no to somebody who knows how to stop it. Then it comes back, or it does not.
    willReturn(id, day, isExpected) {
      const { chance, from, to } = isExpected ? RETURNS.expected : this.trouble?.id === id && this.trouble.isBack ? RETURNS.again : RETURNS.open;
      if (this.trouble?.id === id) this.trouble = undefined;
      const others = this.back.filter((one) => one.id !== id);
      this.back = Math.random() < chance ? [...others, { id, day: day + from + Math.floor(Math.random() * (to - from + 1)) }] : others;
    }

    // Whether this evening belongs to one of them. Where somebody waits for it, it comes even in the worst times. Otherwise it leaves
    // the weakest alone, and it does not come on the day after another one. With somebody whose help was a very bad idea it is worse.
    returned(day) {
      this.back = this.back.filter((one) => day <= one.day + RETURNS.late);
      const possible = this.back.filter((one) => day >= one.day && (!EVENTS.get(one.id).needs || kingdom.has(EVENTS.get(one.id).needs)));
      const isOpen = this.isSafe && !(this.wasBad && this.lastDay === day - 1);
      const found = possible.map(({ id }) => ({ event: EVENTS.get(id), helper: anyOf(this.helpersOf(EVENTS.get(id), day)) })).find(({ event, helper }) => helper || (isOpen && this.canBear(event)));
      if (!found) return false;
      const { event, helper } = found;
      this.back = this.back.filter(({ id }) => id !== event.id);
      if (!helper && this.isKeptOut(event, day)) return true;
      const spoiler = helper ? undefined : anyOf(this.answersFor(event.spoilers, day, NIGHTS.causeTo));
      this.choose(event.id, day, { helper, spoiler, isBack: true });
      if (spoiler) this.answers = this.answers.filter(({ key }) => key !== spoiler.key); // nobody lets him try it twice
      return true;
    }

    choose(id, day, { cause, helper, spoiler, isBack = false } = {}) {
      const event = EVENTS.get(id);
      this.tonight = { id, day, luck: Math.floor(Math.random() * event.luck.length), ...(cause && { cause }), ...(helper && { helper }), ...(spoiler && { spoiler }), ...(isBack && { isBack }), isDone: false };
      this.last[id] = day;
      this.lastDay = day;
      this.wasBad = event.isBad; // until somebody has helped, see settle()
      if (cause) this.answers = this.answers.filter(({ key }) => key !== cause.key); // everybody pays only once
    }

    // Nobody is pushed who already stands at the edge.
    get isSafe() {
      return court.amountOf('gold') >= 0 && !court.isPacking && court.mood >= NIGHTS.leastMood && court.amountOf('people') >= NIGHTS.leastPeople;
    }

    canHappen(event, day) {
      const { id, isBad } = event;
      return !(id in this.last && day - this.last[id] < NIGHTS.again) && (!isBad || this.canBear(event));
    }

    canBear({ ends }) {
      return ends.every(({ change: { fixed, shares } }) => {
        const loss = court.scaled(fixed);
        const isEnough = Object.keys(shares).every((key) => court.amountOf(key) * SHARES[key].from >= SHARES[key].least);
        return isEnough && Object.entries(loss).every(([key, amount]) => amount >= 0 || -amount <= Math.max(0, court.amountOf(key)) * (key === 'people' ? NIGHTS.peopleRisk : NIGHTS.risk));
      });
    }

    answersFor(list, day, most) {
      const wanted = new Set(list.map(nameOfAnswer));
      return this.answers.filter((answer) => wanted.has(nameOfAnswer(answer)) && day - answer.day >= NIGHTS.causeFrom && day - answer.day <= most);
    }

    causesOf(event, day) {
      return this.answersFor(event.causes, day, NIGHTS.causeTo);
    }

    // ---- what it moves
    sizeOf({ fixed, shares }) {
      const change = court.scaled(fixed);
      Object.entries(shares).forEach(([key, part]) => {
        const { from, to, least, most, round } = SHARES[key];
        const whole = clamp(court.amountOf(key) * (from + Math.random() * (to - from)), least, most * court.size);
        change[key] = (change[key] ?? 0) - Math.round((whole * part) / round) * round;
      });
      Object.entries(change).forEach(([key, amount]) => { // nobody can lose what he has not got
        if (amount < 0) change[key] = -Math.min(-amount, Math.max(0, court.amountOf(key)));
        if (!change[key]) delete change[key];
      });
      return change;
    }

    // The end of the evening, once: { text, differences, isGood, isHelped }. "answer" is what the king has decided, for only a good
    // evening asks him something.
    settle(answer = null) {
      const { tonight } = this;
      const event = EVENTS.get(tonight.id);
      const helper = tonight.helper && this.rowOf(event.helpers, tonight.helper);
      const isHelped = Boolean(helper);
      const spoiler = tonight.spoiler && this.rowOf(event.spoilers, tonight.spoiler);
      const answers = event.results.filter(({ yes }) => yes === answer);
      const result = event.choice ? drawn(answers, ({ chance }) => chance) : spoiler ?? anyOf(event.ends);
      const differences = kingdom.stockBar.apply(this.sizeOf(isHelped ? helper.change ?? event.helpChange : result.change));
      differences.forEach(({ key, difference }) => kingdom.stockBar.move(key, difference)); // nothing flies through the dark
      tonight.isDone = true;
      this.wasBad = event.isBad && !isHelped;
      this.trouble = this.wasBad ? { id: event.id, day: tonight.day, isBack: Boolean(tonight.isBack) } : this.trouble?.id === event.id ? undefined : this.trouble;
      const told = isHelped ? this.wordsOf(event.helpers, tonight.helper) : spoiler ? this.wordsOf(event.spoilers, tonight.spoiler) : courtScales.sized(result.text, { change: result.change.fixed });
      const harm = this.wasBad ? kingdom.part('town')?.sufferFrom(event.id) : '';
      const text = harm ? `${told} ${harm}` : told;
      return { text, differences, isHelped, isTold: isHelped || Boolean(spoiler), isGood: isHelped || (event.choice ? answers[0] === result : !event.isBad) };
    }

    rowOf(list, answer) {
      return list.find((one) => nameOfAnswer(one) === nameOfAnswer(answer));
    }

    wordsOf(list, answer) {
      const found = this.rowOf(list, answer);
      const isYesterday = kingdom.day - answer.day === 1;
      return courtScales.sized(found?.text ?? '', {}).replace(/on day \{d\}/g, isYesterday ? 'yesterday' : `on day ${answer.day}`).replace(/\{d\}/g, answer.day).replace(/That was yesterday/, 'That was only yesterday').replace(/^yesterday/, 'Yesterday');
    }

    // The day may have taken the last gold of the king after this evening was planned. Then nothing bad comes on top of it.
    spares() {
      const { tonight } = this;
      if (!EVENTS.get(tonight.id).isBad || tonight.helper || this.isSafe) return false;
      tonight.isDone = true;
      this.wasBad = false;
      return true;
    }

    // Asked in every frame after the last visitor: is something to see before the day is added up?
    holds() {
      if (this.view?.isOpen) return true;
      if (!this.tonight || this.tonight.isDone || this.tonight.day !== kingdom.day || !EVENTS.has(this.tonight.id)) return false;
      const isBusy = document.querySelector('dialog[open]') !== null || kingdom.places.isAway || kingdom.places.veil?.isActive;
      if (isBusy) return true;
      if (this.spares()) return false;
      this.view ??= new NightWindow(this);
      this.view.show(this.tonight);
      return this.view.isOpen;
    }

    // The same without a picture, for tools/balance/court.js and the tests. Returns what has happened, or null.
    happen(answer = Math.random() < 0.5) {
      const { tonight } = this;
      if (!tonight || tonight.isDone || !EVENTS.has(tonight.id) || this.spares()) return null;
      const { choice } = EVENTS.get(tonight.id);
      return { ...tonight, ...this.settle(choice ? answer : null) };
    }

    update(delta) {
      if (this.view?.isOpen) this.view.update(delta);
    }

    // The admin panel has set another day.
    moved(difference) {
      const later = (answer) => answer && { ...answer, day: Math.max(1, answer.day + difference) };
      this.answers = this.answers.map(later);
      this.last = movedDays(this.last, difference);
      this.lastDay = Math.max(0, this.lastDay + difference);
      this.trouble &&= later(this.trouble);
      this.back = this.back.map(later);
      if (!this.tonight) return;
      const { cause, helper, spoiler } = this.tonight;
      this.tonight = { ...later(this.tonight), ...(cause && { cause: later(cause) }), ...(helper && { helper: later(helper) }), ...(spoiler && { spoiler: later(spoiler) }) };
    }

    lookOf({ id, look }) {
      return look ?? kingdom.audience.personOf(id)?.look ?? null;
    }

    pack() {
      const { answers, last, lastDay, wasBad, tonight, trouble, back } = this;
      return { answers, last, lastDay, wasBad, ...(tonight && { tonight }), ...(trouble && { trouble }), back };
    }

    unpack({ answers, last, lastDay, wasBad, tonight, trouble, back = [] }) {
      const isKnown = ({ id }) => EVENTS.has(id);
      Object.assign(this, { answers: answers.filter(({ key }) => KEYS.has(key)), last, lastDay, wasBad, tonight, trouble: trouble && isKnown(trouble) ? trouble : undefined, back: back.filter(isKnown) });
    }
  }

  // ================================================================ the window
  const TIMES = { words: 0.35, why: 1.3, end: 2.9, choice: 2.1, afterAnswer: 0.35, movesAfterAnswer: 1.5 }; // seconds
  const BAD_TIMES = { ...TIMES, why: 2.1, end: 3.4 }; // the harm, or whoever stops it, is seen first and told afterwards
  const PRESS_GAP = 0.4; // seconds; what comes sooner is the rest of a double click
  const SIZE = { width: 168, height: 104 };
  const SCALE = 5; // dots of the canvas for one square

  class NightWindow {
    constructor(owner) {
      this.owner = owner;
      this.window = new KingdomWindow({ id: 'night-event', title: '', className: 'night-window' });
      this.window.mustChoose = true;
      const { body, foot, dialog } = this.window;
      writeInto(body, `<canvas class="night-picture" width="${SIZE.width * SCALE}" height="${SIZE.height * SCALE}" aria-hidden="true"></canvas><div class="night-said" aria-live="polite"><p class="night-words"></p><div class="night-why"><span class="night-face"></span><p></p></div><p class="night-end"></p><p class="night-moves"></p></div>`);
      writeInto(foot, '<button class="answer accept night-yes" type="button"><span class="face"></span></button><button class="answer refuse night-no" type="button"><span class="face"></span></button><button class="answer accept night-on" type="button"><span class="face">Onwards</span></button>');
      const part = (name, root = body) => root.querySelector(`.night-${name}`);
      Object.assign(this, { words: part('words'), why: part('why'), face: part('face'), end: part('end'), moves: part('moves'), yes: part('yes', foot), no: part('no', foot), on: part('on', foot) });
      const context = part('picture').getContext('2d');
      context.imageSmoothingEnabled = false;
      this.painter = new NightPainter(context);
      this.yes.addEventListener('click', () => this.decide(true));
      this.no.addEventListener('click', () => this.decide(false));
      this.on.addEventListener('click', () => this.goOn());
      dialog.addEventListener('click', ({ target }) => { if (!target.closest('button')) this.hurry(); });
      dialog.addEventListener('keydown', (event) => this.pressKey(event));
      dialog.addEventListener('cancel', () => { if (this.isEnding) this.goOn(); });
      this.stage = 'closed'; // closed | showing | asking | ending
    }

    get isOpen() {
      return this.window.isOpen;
    }

    get times() {
      return this.event.isBad ? BAD_TIMES : TIMES;
    }

    get isEnding() {
      return this.stage === 'ending' && !this.on.hidden;
    }

    show(tonight) {
      const event = EVENTS.get(tonight.id);
      const { cause, helper, spoiler } = tonight;
      const look = cause && this.owner.lookOf(cause);
      Object.assign(this, { event, stage: 'showing', time: 0, answeredAt: null, result: null, sincePress: 0, heard: 0 });
      this.scene = {
        ...SCENES[event.id], id: event.id, isHelped: Boolean(helper), answer: null, since: 0, isGood: false,
        who: look, whoId: cause?.id, helper: helper ? this.owner.lookOf(helper) : null, spoiler: spoiler ? this.owner.lookOf(spoiler) : null,
      };
      this.window.title.textContent = `Day ${tonight.day}, after dark`;
      this.words.textContent = (tonight.isBack && event.wordsAgain) || event.words;
      const words = helper ? this.owner.wordsOf(event.helpers, helper) : spoiler ? this.owner.wordsOf(event.spoilers, spoiler) : event.isBad ? '' : (cause && this.owner.wordsOf(event.causes, cause)) || (event.luck[tonight.luck] ?? event.luck[0] ?? '');
      this.fillWhy(helper ?? spoiler ?? cause, words);
      this.end.textContent = '';
      this.moves.innerHTML = '';
      const { yes = '', no = '' } = event.choice ?? {};
      this.yes.firstElementChild.textContent = yes;
      this.no.firstElementChild.textContent = no;
      [this.yes, this.no, this.on].forEach((button) => { button.hidden = true; });
      this.words.hidden = false; // the last answer has hidden it
      this.why.hidden = words === ''; // after a bad evening nobody tells the king whose fault it was, and an evening of the calendar needs no reason
      [this.words, this.why, this.end, this.moves].forEach((line) => line.classList.remove('is-there'));
      this.window.open();
      sound.play('hush', { volume: 0.35 });
      this.update(0);
    }

    // The face of the one who has helped or brought the luck, and what the king had said to him.
    fillWhy(told, words) {
      this.why.querySelector('p').textContent = words;
      this.face.replaceChildren();
      const look = told && this.owner.lookOf(told);
      this.why.classList.toggle('has-face', Boolean(look));
      if (!look) return;
      const said = document.createElement('b');
      said.className = told.yes ? 'is-yes' : 'is-no';
      said.textContent = `Day ${told.day}: ${told.yes ? 'yes' : 'no'}`;
      const figure = eveningFigure({ look, accepted: told.yes });
      figure.className = '';
      figure.setAttribute('role', 'img');
      figure.setAttribute('aria-label', told.name);
      figure.style.setProperty('--high', figure.height);
      this.face.append(figure, said);
    }

    update(delta) {
      this.time += delta;
      this.sincePress += delta;
      const { time, event, scene } = this;
      if (this.answeredAt !== null) scene.since = time - this.answeredAt;
      const appear = (line, isNow) => { if (isNow) line.classList.add('is-there'); };
      appear(this.words, time >= TIMES.words);
      appear(this.why, time >= this.times.why);
      if (this.stage === 'showing' && time >= (event.choice ? TIMES.choice : this.times.end)) {
        if (event.choice) this.ask();
        else this.finish(this.owner.settle());
      }
      if (this.stage === 'ending' && this.answeredAt !== null) {
        appear(this.end, scene.since >= TIMES.afterAnswer);
        if (scene.since >= TIMES.movesAfterAnswer) this.showMoves();
      }
      this.play();
      this.draw();
    }

    ask() {
      this.stage = 'asking';
      this.yes.hidden = false;
      this.no.hidden = false;
      this.sincePress = 0;
      this.window.dialog.focus();
    }

    decide(answer) {
      if (this.stage !== 'asking' || this.sincePress < PRESS_GAP) return;
      sound.answer(answer);
      const result = this.owner.settle(answer);
      Object.assign(this.scene, { answer, since: 0, isGood: result.isGood });
      this.answeredAt = this.time;
      [this.yes, this.no, this.why, this.words].forEach((part) => { part.hidden = true; });
      this.finish(result);
    }

    finish(result) {
      this.stage = 'ending';
      this.result = result;
      this.sincePress = 0;
      this.end.textContent = result.isTold ? '' : result.text; // the helper stands there with his words already
      if (this.answeredAt !== null) return;
      this.end.classList.add('is-there');
      this.showMoves();
    }

    showMoves() {
      if (!this.on.hidden) return;
      const isDamage = this.event.isBad && !this.result.isHelped; // then it is a list, with the name of everything that is gone
      const nameOf = (key) => (isDamage ? `<i>${STOCK_ITEMS.find((item) => item.key === key).label}</i>` : '');
      this.moves.innerHTML = this.result.differences.map(({ key, difference }) => `<span class="${difference > 0 ? 'is-gain' : 'is-loss'}">${iconPicture(key)}${nameOf(key)}<b>${signed(difference)}</b></span>`).join('');
      this.moves.classList.add('is-there');
      this.moves.classList.toggle('is-damage', isDamage);
      this.moves.scrollIntoView({ block: 'nearest' }); // on a very low screen the words can be longer than the window
      this.on.hidden = false;
      this.on.focus({ focusVisible: false });
      this.sincePress = 0;
      this.result.differences.forEach(({ key, difference }, i) => sound.goods(key, i, this.result.differences.length, difference > 0, i * 0.12));
    }

    // A press beside the buttons: everything stands there at once.
    hurry() {
      if (this.sincePress < PRESS_GAP || this.stage === 'asking') return;
      this.sincePress = 0;
      if (this.isEnding) this.goOn();
      else if (this.stage === 'showing') this.time = Math.max(this.time, this.event.choice ? TIMES.choice : this.times.end);
      else if (this.stage === 'ending') this.answeredAt = Math.min(this.answeredAt, this.time - TIMES.movesAfterAnswer);
    }

    goOn() {
      if (!this.isEnding || this.sincePress < PRESS_GAP) return;
      this.stage = 'closed';
      this.words.hidden = false;
      this.why.hidden = false;
      this.window.close();
      backdrops.clear();
    }

    pressKey(event) {
      const { key, target, repeat } = event;
      const isOnward = key === ' ' || key === 'Enter';
      if (event.ctrlKey || event.altKey || event.metaKey) return;
      if (repeat) {
        if (isOnward) event.preventDefault();
        return;
      }
      const answer = { a: true, d: false }[key.toLowerCase()];
      if (this.stage === 'asking' && answer !== undefined) this.decide(answer);
      if (!isOnward || target.closest('button')) return;
      event.preventDefault();
      this.hurry();
    }

    play() {
      const isAfter = this.answeredAt !== null;
      const clock = isAfter ? this.scene.since : this.time;
      const { scene } = this;
      const sounds = (isAfter ? scene.soundsAfter?.(scene) : typeof scene.sounds === 'function' ? scene.sounds(scene) : scene.sounds) ?? [];
      if (isAfter && !this.isAfterHeard) this.heard = 0;
      this.isAfterHeard = isAfter;
      while (this.heard < sounds.length && sounds[this.heard][0] <= clock) {
        const [, name, volume = 0.4, tone = 0] = sounds[this.heard];
        sound.play(name, { volume, tone });
        this.heard += 1;
      }
    }

    draw() {
      const isStill = wantsLessMotion.matches;
      const { scene } = this;
      const time = isStill ? scene.still ?? 2.6 : this.time;
      const seen = isStill && scene.answer !== null ? { ...scene, since: 2.4 } : scene;
      scene.draw(this.painter, time, seen);
    }
  }

  // ================================================================ how the pictures are painted
  // The same names as RoomPainter in motion.js, so that everybody from the hall can walk through a picture.
  class NightPainter {
    constructor(context) {
      this.context = context;
    }

    stamp(layer, x = 0, y = 0) {
      this.context.drawImage(layer.canvas, Math.round(x * SCALE), Math.round(y * SCALE), layer.width * SCALE, layer.height * SCALE);
    }

    rect(x, y, width, height, color) {
      this.context.fillStyle = color;
      this.context.fillRect(Math.round(x * SCALE), Math.round(y * SCALE), Math.round(width * SCALE), Math.round(height * SCALE));
    }

    within(x, y, width, height, paint) {
      this.context.save();
      this.context.beginPath();
      this.context.rect(x * SCALE, y * SCALE, width * SCALE, height * SCALE);
      this.context.clip();
      paint();
      this.context.restore();
    }

    faded(opacity, paint) {
      const before = this.context.globalAlpha;
      this.context.globalAlpha = before * clamp(opacity, 0, 1);
      paint();
      this.context.globalAlpha = before;
    }

    // A drawing that leans or rolls. x and y are its middle.
    turned(layer, x, y, turn) {
      this.context.save();
      this.context.translate(Math.round(x * SCALE), Math.round(y * SCALE));
      this.context.rotate(turn);
      this.context.drawImage(layer.canvas, (-layer.width / 2) * SCALE, (-layer.height / 2) * SCALE, layer.width * SCALE, layer.height * SCALE);
      this.context.restore();
    }

    // Light around a lamp or a fire, in rings of squares.
    glow(x, y, radius, strength = 0.3, color = '255, 190, 90') {
      for (let ring = 3; ring > 0; ring -= 1) {
        const size = Math.round((radius * ring) / 3);
        for (let row = -size; row <= size; row += 1) {
          const half = Math.round(Math.sqrt(size * size - row * row));
          this.rect(Math.round(x) - half, Math.round(y) + row, half * 2, 1, `rgba(${color}, ${strength / 3})`);
        }
      }
    }
  }

  const { gold, red, blue, wood, stone, grass, white, brown, orange, plaster, grey, black, roof, dirt, leaf, purple, warm, pink, green } = PALETTE;
  const GROUND = 94; // where the people stand

  // Letters for the small drawings below.
  const INKS = {
    k: OUTLINE, w: '#ffffff', W: white[2], v: white[1], g: grey[2], G: grey[1], h: grey[3], H: grey[0], b: brown[2], B: brown[1], n: brown[3], N: brown[4],
    y: gold[3], Y: gold[4], o: gold[2], O: gold[1], r: red[2], R: red[1], q: red[3], t: wood[3], T: wood[2], u: wood[4], U: wood[1], s: stone[3], S: stone[2], z: stone[1], Z: stone[4],
    p: pink[3], P: pink[2], l: blue[3], L: blue[2], m: blue[4], d: plaster[2], D: plaster[1], c: plaster[3], C: plaster[4], a: purple[2], A: purple[1], e: leaf[2], E: leaf[3], f: leaf[1], x: black[2], X: black[1],
  };
  const inkDrawing = (rows) => {
    const layer = new PixelLayer(Math.max(...rows.map((row) => row.length)) + 2, rows.length + 2);
    layer.outlined((part) => part.map(rows, INKS, 1, 1));
    return layer;
  };
  const mirrored = (layer) => {
    const other = new PixelLayer(layer.width, layer.height);
    other.context.translate(layer.width, 0);
    other.context.scale(-1, 1);
    other.context.drawImage(layer.canvas, 0, 0);
    return other;
  };

  // The animals that run here look to the right. The last rows are the legs, once together and once apart.
  const WOLF = ['..............h.h....', '.............hgGg....', '.............hggggg..', 'h...........hggYkggGk', 'hg..........hgggggww.', 'hggghhhhhhhhhggggw...', '.hggggggggggggggww...', '..Ggggggggggggggw....', '...GgggggggggggG.....', '...GggGGGGGGgggG.....'];
  const BOAR = ['....HHHHH...........', '...HbbbbbHHH........', '..BbbbbbbbbbbbB.B...', '.BbbbbbbbbbbbbbbBb..', 'BBbbbbbbbbbbbbbbkbb.', '.BbbbbbbbbbbbbbbbbbP', '.BBbbbbbbbbbbbbbbbwP', '..BBbbbbbbbbbbbBBw..', '...BBBBBBBBBBBBB....'];
  const BEAR = ['.................T.T...', '.................TTTT..', '......TTTTTT....TTTTTT.', '...TTTTTTTTTTTTTTTkTTuu', '..TTttttTTTTTTTTTTTTuuk', '.UTttTTTTTTTTTTTTTTTuu.', '.UTTTTTTTTTTTTTTTTTTrr.', '.UTTTTTTTTTTTTTTTTT....', '.UUTTTTTTTTTTTTTTTU....', '..UUTTTTTTTTTTTTTU.....', '..UUUUTTTTTTTTTUUU.....'];
  const CAMEL = ['.......................ddd...', '......................dddkdd.', '......................ddddddd', '..........dd..........dddDDD.', '.........dddd.....d...ddd....', '....dd..dddddd...ddd..ddd....', '...dddddddddddd.dddd.dddd....', '..ddddrrrrrrrrddddddddddd....', '..dddrryrryrryrrdddddddd.....', '.Ddddrrrrrrrrrrrddddddd......', '.D.ddrryrryrryrrddddDD.......', '.D.dddddddddddddddddD........', '.D.DdddddddddddddddD.........', '....DDDDDDDDDDDDDDD..........'];
  const LEGS = {
    wolf: [['...gg..........gg....', '...g............g....', '...g............g....'], ['....gg........gg.....', '...g..g......g..g....', '..g....g....g....g...']],
    boar: [['...BB......BB.......', '...BB......BB.......'], ['..BB.BB...BB.BB.....', '..B...B...B...B.....']],
    bear: [['..UUU......UUU.........', '..UUU......UUU.........', '..UUUU.....UUUU........'], ['.UUU.UUU.UUU..UUU......', 'UUU...UUUUU....UUU.....', 'UU.....UUU......UUU....']],
camel: [['....ddD........ddD...........', '....ddD........ddD...........', '....dD.........dD............', '....dD.........dD............', '....dD.........dD............', '....dD.........dD............', '....BBB........BBB...........'], ['....dd.D......dd.D...........', '...dd..DD....dd..DD..........', '...d....D....d....D..........', '..dd....D...dd....D..........', '..d.....D...d.....D..........', '..d.....D...d.....D..........', '..BB....BB..BB....BB.........']],
  };
  const BODIES = { wolf: WOLF, boar: BOAR, bear: BEAR, camel: CAMEL };

  // Every small thing of the pictures. Drawn once, when it is needed for the first time.
  const THINGS = {
    rat: ['.........gg.', '....gggggpg.', 'p..gggggggkgp', '.pgggggggggg.', '...g.g..g.g..'],
    ratRun: ['.........gg.', 'p...gggggpg.', '.pgggggggggkgp', '...gggggggg..', '..g..g.g..g..'],
    cheese: ['..........yyyy..', '......yyyyyyyyy.', '..yyyyyyoyyyyyyy', 'YYYYYYYYYYYYYYYY', 'yyoyyyyyyyyooyyy', 'yyyyyyoyyyyooyyy', 'oooooooooooooooo'],
    cabbage: ['.EEE.', 'EEEeE', 'EeEEe', 'eEeef', '.eff.'],
    sack: ['...tt....', '...TT....', '..dddd...', '.cddddd..', 'cdddyddD.', 'cddddddD.', 'dddddddDD', '.dddddDD.'],
    sackThin: ['..tt..', '..TT..', '.cddD.', '.cddD.', '.cdDD.'],
    boat: ['..........T.........', '..........Tcc.......', '..........Tcccc.....', '..........Tccccc....', '..........T.........', 'tt.................t', 'uttttttttttttttttttt', '.TTTTTTTTTTTTTTTTTT.', '..UUUUUUUUUUUUUUUU..'],
    barrel: ['...uuuuuu...', '..ttttttTT..', '.zzzzzzzzzz.', '.tuttttttTT.', 'tuttttttttTT', 'tuttkkttttTT', 'tuttkkttttTT', 'tuttttttttTT', '.tuttttttTT.', '.zzzzzzzzzz.', '..ttttttTT..', '...TTTTTT...'],
    bell: ['......oo......', '.....y..y.....', '......oo......', '....yyyyoo....', '...yYYyyyoo...', '...yYyyyyoo...', '..yYYyyyyyoo..', '..yYyyyyyyoo..', '..yYyyyyyyoo..', '.OOOOOOOOOOOO.', '.yYyyyyyyyyoo.', 'yYYyyyyyyyyyoo', 'yyyyyyyyyyoooo', '.....kOOk.....', '......OO......'],
    wheel: ['..TTT..', '.Tu.uT.', 'Tu.t.uT', 'T.ttt.T', 'Tu.t.uT', '.Tu.uT.', '..TTT..'],
    cart: ['tt....................', 'uttttttttttttttttttttt', 'tTTTTTTTTTTTTTTTTTTTTt', 'uttttttttttttttttttttt', 'tTTTTTTTTTTTTTTTTTTTTt', '.UUUUUUUUUUUUUUUUUUUU.'],
    clock: ['...tttt...', '..tuuuut..', '.tuwwwwut.', '.uwwkwwwt.', '.uwwkkwwt.', '.uwwwwwwt.', '.tuwwwwut.', '..tttttt..', '..tTyyTt..', '..tTyyTt..', '..tTTTTt..', '.tttttttt.'],
    lantern: ['..z..', '.zzz.', '.zYz.', 'zYwYz', 'zYYYz', '.zzz.'],
    pot: ['.zzzzzz..', 'ZssssssSz', '.ssssssS.', '.sSSSSSS.', '..SSSSS..'],
    bench: ['tuuuuuuuuuuuuuuuuuuuut', 'tTTTTTTTTTTTTTTTTTTTTt', '.U..................U.', 'tuuuuuuuuuuuuuuuuuuuut', 'tttttttttttttttttttttt', '.TT................TT.', '.TT................TT.'],
    bucket: ['.zzzzz.', 'smmmmmS', 'sllllLS', '.sssSS.', '.sssSS.'],
    starFall: ['....Y....', '....Y....', '...YYY...', 'YYYwwwYYY', '.YYwwwyy.', '..YwwYy..', '..YYyYy..', '.YY...yy.', '.y.....y.'],
    chestBox: ['.tttttttttt.', 'tuttttttttTT', 'tyyyyyyyyyyT', 'tuttykyttttT', 'tuttyyyttttT', 'tTTTTTTTTTTT'],
    note: ['...ww', '..www', '.wwww', 'wwwCw', 'wCCww', '.www.'],
    spoon: ['.uu.', 'uttT', 'utTT', '.tT.', '.t..', '.t..', '.t..', '.t..', '.t..', '.t..', '.t..', '.t..', '.t..', '.t..'],
    fish: ['.....ll....', 'l..lllmll..', 'lllllllmkl.', 'lLlllllllll', 'L..LLLLLL..', '.....LL....'],
    grain: ['.uu', 'uyu', 'uu.'],
    bread: ['..uuuuuuuu..', '.uNuuNuuNuut', 'uuuuuuuuuuut', '.tttttttttT.'],
    crocodile: ['.........wk.........', '........eeEe........', 'EeEeEeEeEEEEEEEEEEE.', 'eeeeeeeeeeeewewewewe', '.ffffffffffff.......'],
  };
  const drawings = new Map();
  const cached = (key, draw) => {
    if (!drawings.has(key)) drawings.set(key, draw());
    return drawings.get(key);
  };
  const thing = (name, isFlipped = false) => cached(`${name}${isFlipped}`, () => (isFlipped ? mirrored(thing(name)) : inkDrawing(THINGS[name])));
  // Stands with its lowest row on y, its middle at x.
  const put = (p, layer, x, y) => p.stamp(layer, x - layer.width / 2, y - layer.height + 1);
  const putThing = (p, name, x, y, isFlipped) => put(p, thing(name, isFlipped), x, y);

  // ---- who runs and walks
  function beast(p, name, x, y, { flipped = false, lift = 0, isStill = false, stride = 9 } = {}) {
    const step = isStill ? 0 : Math.floor(Math.abs(x) / (stride / 2)) % 2;
    const layer = cached(`${name}${step}${flipped}`, () => {
      const drawing = inkDrawing([...BODIES[name], ...LEGS[name][step]]);
      return flipped ? mirrored(drawing) : drawing;
    });
    drawShadow(p, x, y, layer.width * 0.4, 0.3);
    put(p, layer, x, y - lift - (step ? 1 : 0));
  }

  // The legs belong to the place on the way, so nobody slides.
  const legsAt = (x, flipped) => STEP_DRAWINGS[Math.floor((((flipped ? x : -x) / STEP_LENGTH) * 4) % 4 + 4) % 4];
  function person(p, look, x, y, { walks = false, flipped = false, lift = 0, sink = 0, headDrop = 0, shadow = true, ...pose } = {}) {
    if (!look) return;
    const legs = walks ? legsAt(x, flipped) : pose.legs ?? 'stand';
    if (shadow) drawShadow(p, x, y, 7, 0.3);
    stampPerson(p, personSprite(look, { ...STANDING, ...pose, legs }, flipped, 1), x, y, { lift, sink: sink + (walks && legs !== 'stride' ? 1 : 0), headDrop });
  }

  HATS.nightMask = (brush) => { // a tight cap, and a black band with holes for the eyes
    brush(1, -1, 10, 4, black[1]);
    brush(2, -1, 6, 1, black[3]);
    brush(0, 2, 3, 6, black[1]);
    brush(3, 5, 8, 2, black[0]);
    [[5, '#ffffff'], [8, '#ffffff']].forEach(([x, color]) => brush(x, 5, 1, 1, color));
  };
  const THIEF = { hair: 'black', top: 'black', legs: 'black', hat: 'nightMask' };
  const FOLK = [
    { hair: 'brown', top: 'red', legs: 'brown', hat: 'straw', beard: 'brown' },
    { hair: 'orange', top: 'green', legs: 'brown', hat: 'scarf', scarf: 'gold', skirt: true, apron: true },
    { hair: 'gold', top: 'blue', legs: 'black', hat: 'bandana', capColor: 'orange' },
    { hair: 'grey', top: 'purple', legs: 'black', hat: 'scarf', scarf: 'white', skirt: true },
    { hair: 'black', top: 'orange', legs: 'blue', skin: 'umber', hat: 'straw' },
    { hair: 'brown', top: 'gold', legs: 'green', skin: 'tan', hat: 'scarf', scarf: 'red', skirt: true },
    { hair: 'red', top: 'white', legs: 'brown', hat: 'baker', apron: true },
    { hair: 'black', top: 'green', legs: 'black', skin: 'ebony', hat: 'bandana', capColor: 'gold' },
  ];
  const BAKER = FOLK[6];
  const MERCHANT = { hair: 'black', top: 'purple', legs: 'gold', skin: 'tan', hat: 'turban', capColor: 'teal', beard: 'black' };
  const guardLook = () => guardLookFor(clamp(kingdom.game?.levels?.gold ?? 2, 1, 6));
  const castLook = (id) => CAST.find((one) => one.id === id || one.look?.id === id)?.look ?? null;
  const helperOf = (s) => s.helper ?? guardLook();

  function king(p, x, y, { eyesClosed = false, headDrop = 0 } = {}) {
    const { body, head } = kingSprite(eyesClosed, clamp(kingdom.game?.levels?.gold ?? 2, 1, 6));
    p.stamp(body, x - 12, y - 38);
    p.stamp(head, x - 12, y - 38 + headDrop);
  }

  // ---- fire, smoke, water, light
  function flame(p, x, y, width, height, t, seed = 0) {
    const frame = Math.floor(t * 11);
    [[orange[2], 1], [gold[2], 0.72], [gold[4], 0.4]].forEach(([color, share]) => {
      for (let i = 0; i < width; i += 1) {
        const middle = 1 - Math.abs((i + 0.5) / width - 0.5) * 2;
        const high = Math.round(height * share * (0.35 + 0.65 * middle) * (0.6 + 0.55 * noiseAt(i + seed * 9, frame)));
        if (middle + share > 0.95 - (1 - share) * 0.3) p.rect(x - width / 2 + i, y - high, 1, high, color);
      }
    });
  }
  function smoke(p, x, y, t, { count = 7, height = 34, drift = 12, seed = 0, color = '90, 80, 112' } = {}) {
    for (let i = 0; i < count; i += 1) {
      const age = (t * 0.45 + i / count) % 1;
      const size = 2 + age * 6;
      p.rect(x + drift * age * age + (noiseAt(i, seed) - 0.5) * 6 - size / 2, y - age * height - size / 2, size, size, `rgba(${color}, ${0.7 * (1 - age)})`);
    }
  }
  function notes(p, x, y, t, count = 4) {
    for (let i = 0; i < count; i += 1) {
      const age = (t * 0.4 + i / count) % 1;
      const left = x + Math.sin(age * 6 + i * 2) * 5 + (i - count / 2) * 5;
      const top = y - age * 26;
      p.faded(1 - age, () => {
        p.rect(left, top + 3, 2, 2, gold[4]);
        p.rect(left + 1, top, 1, 4, gold[4]);
        p.rect(left + 1, top, 3, 1, gold[4]);
      });
    }
  }
  function sparks(p, x, y, t, spread = 12, count = 7, color = gold[4]) {
    for (let i = 0; i < count; i += 1) {
      const beat = (t * 1.6 + noiseAt(i, 4)) % 1;
      if (beat > 0.55) continue;
      const left = x + (noiseAt(i, 1) - 0.5) * spread * 2;
      const top = y + (noiseAt(i, 2) - 0.5) * spread * 2;
      p.rect(left, top, 1, 1, '#ffffff');
      if (beat > 0.15 && beat < 0.4) [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([dx, dy]) => p.rect(left + dx, top + dy, 1, 1, color));
    }
  }
  function flakes(p, t, count, color = '#ffffff', { fall = 14, drift = 6, size = 1 } = {}) {
    for (let i = 0; i < count; i += 1) {
      const x = (noiseAt(i, 1) * 180 + t * drift * (0.5 + noiseAt(i, 3)) + 400) % 180 - 6;
      const y = (noiseAt(i, 2) * 110 + t * fall * (0.6 + noiseAt(i, 4))) % 110 - 4;
      p.rect(x, y, size, noiseAt(i, 5) > 0.7 ? size + 1 : size, color);
    }
  }
  function rain(p, t, count = 60) {
    for (let i = 0; i < count; i += 1) {
      const y = (noiseAt(i, 2) * 120 + t * 150) % 120 - 8;
      p.rect((noiseAt(i, 1) * 190 - y * 0.25 + 190) % 190, y, 0.6, 5, 'rgba(147, 216, 246, .5)');
    }
  }
  const lantern = (p, x, y, t, size = 13) => {
    p.glow(x, y, size + Math.sin(t * 7 + x) * 0.8, 0.42);
    put(p, thing('lantern'), x, y + 4);
  };
  const coin = (p, x, y) => {
    p.rect(x - 1, y - 1, 3, 3, OUTLINE);
    p.rect(x - 0.6, y - 0.6, 2.2, 2.2, gold[3]);
    p.rect(x - 0.6, y - 0.6, 1, 1, gold[4]);
  };
  const mix = (from, to, share) => from + (to - from) * share;

  // ---- the places. Each is one drawing in the colours of the day, then the night is laid over it, then come the sky and the lit windows.
  const NIGHT_SHADE = 'rgba(22, 16, 74, .56)';
  function backdrop(draw, { sky = true, moon = [140, 14], shade = NIGHT_SHADE } = {}) {
    const layer = new PixelLayer(SIZE.width, SIZE.height);
    const windows = [];
    draw(layer, windows);
    const { context } = layer;
    context.globalCompositeOperation = 'source-atop';
    layer.rect(0, 0, SIZE.width, SIZE.height, shade);
    if (sky) {
      const heaven = new PixelLayer(SIZE.width, SIZE.height);
      for (let y = 0; y < SIZE.height; y += 1) for (let x = 0; x < SIZE.width; x += 1) heaven.dot(x, y, toneAt(SKY_COLORS, y / 92, x, y));
      for (let i = 0; i < 90; i += 1) heaven.dot(Math.floor(noiseAt(i, 1) * SIZE.width), Math.floor(noiseAt(i, 2) * 56), noiseAt(i, 3) > 0.6 ? '#ffffff' : '#b7a4e6');
      if (moon) {
        heaven.blob(moon[0], moon[1], 7, 7, MOON_COLORS, 0.2);
        heaven.rect(moon[0] - 3, moon[1] - 3, 2, 2, MOON_COLORS[0]);
        heaven.rect(moon[0] + 1, moon[1] + 1, 3, 2, MOON_COLORS[0]);
      }
      context.globalCompositeOperation = 'destination-over';
      context.drawImage(heaven.canvas, 0, 0);
    }
    context.globalCompositeOperation = 'source-over';
    return { layer, windows };
  }
  const HOUSE_WALLS = [plaster, warm, plaster, wood];
  const HOUSE_ROOFS = [roof, blue, orange, purple, green];

  function house(layer, windows, { x, width, ridge, eaves, base = 82, roofOf = roof, wallOf = plaster, door = 0.25, isOpen = false }) {
    layer.outlined((part) => {
      for (let row = eaves; row < base; row += 1) for (let i = 0; i < width; i += 1) part.dot(x + i, row, toneAt(wallOf, 0.95 - (i / width) * 0.35 - (row === eaves ? 0.4 : 0), x + i, row, 0.4));
      [0, Math.round(width / 2), width - 1].forEach((i) => part.rect(x + i, eaves, 1, base - eaves, wood[1]));
      part.rect(x, Math.round((eaves + base) / 2) - 1, width, 1, wood[1]);
      if (isOpen) return; // the wind has got the roof
      for (let row = ridge; row <= eaves; row += 1) {
        const inset = Math.round(((eaves - row) / (eaves - ridge)) * 6);
        for (let i = -3 + inset; i < width + 3 - inset; i += 1) {
          const isEdge = (row - ridge) % 3 === 2 || (i + 40 + Math.floor((row - ridge) / 3) * 2) % 5 === 0;
          part.dot(x + i, row, roofOf[clamp((isEdge ? 1 : 2) + (i < width * 0.3 && !isEdge ? 1 : 0), 0, 4)]);
        }
      }
      part.rect(x + width - 8, ridge - 4, 4, 7, stone[2]);
      part.rect(x + width - 9, ridge - 5, 6, 2, stone[3]);
    });
    const doorX = Math.round(x + width * door);
    layer.rect(doorX - 1, base - 15, 9, 15, OUTLINE);
    layer.rect(doorX, base - 14, 7, 14, wood[2]);
    layer.rect(doorX + 1, base - 14, 1, 14, wood[3]);
    layer.dot(doorX + 5, base - 7, gold[3]);
    const places = [[x + 4, eaves + 4], [x + width - 10, eaves + 4], [x + width - 10, base - 12]];
    places.forEach(([left, top]) => {
      layer.rect(left - 1, top - 1, 8, 8, wood[1]);
      layer.rect(left, top, 6, 6, blue[1]);
      layer.rect(left + 3, top, 1, 6, wood[1]);
      windows.push([left, top]);
    });
  }
  function lightWindow(p, [x, y, width = 6, height = 6], strength = 1) {
    if (strength <= 0) return;
    p.faded(strength, () => {
      p.glow(x + width / 2, y + height / 2, width + 2, 0.24);
      p.rect(x, y, width, height, gold[3]);
      p.rect(x, y, width, Math.round(height / 3), gold[4]);
      p.rect(x + width / 2, y, 1, height, wood[1]);
      p.rect(x, y + height / 2, width, width > 6 ? 1 : 0.6, wood[2]);
    });
  }
  function cobbles(layer, top) {
    layer.rect(0, top, SIZE.width, SIZE.height - top, stone[2]);
    for (let y = top; y < SIZE.height; y += 3) {
      for (let x = -4; x < SIZE.width; x += 6) {
        const left = x + (((y - top) / 3) % 2) * 3;
        layer.rect(left, y, 5, 2, stone[noiseAt(left, y) > 0.55 ? 3 : 2]);
        layer.rect(left, y + 2, 6, 1, stone[1]);
        layer.rect(left + 5, y, 1, 3, stone[1]);
      }
    }
    layer.rect(0, top, SIZE.width, 1, OUTLINE);
  }
  function meadow(layer, topAt, ramp = grass, from = 0, to = SIZE.width) {
    for (let x = from; x < to; x += 1) {
      const top = Math.round(topAt(x));
      for (let y = top; y < SIZE.height; y += 1) layer.dot(x, y, toneAt(ramp, y === top ? 0.75 : 0.5 - (y - top) / 160, x, y, 0.5));
      if (noiseAt(x, 7) > 0.8) layer.dot(x, top - 1, ramp[3]);
    }
  }
  function tree(layer, x, base, size = 1, ramp = leaf) {
    layer.outlined((part) => {
      part.rect(x - 2, base - 12 * size, 4, 12 * size, wood[1]);
      part.rect(x - 2, base - 12 * size, 1, 12 * size, wood[2]);
      part.blob(x - 5 * size, base - 15 * size, 6 * size, 5 * size, ramp);
      part.blob(x + 5 * size, base - 14 * size, 6 * size, 5 * size, ramp);
      part.blob(x, base - 21 * size, 8 * size, 7 * size, ramp, 0.06);
    });
  }
  function wall(layer, x, y, width, height, ramp = stone) {
    for (let row = 0; row < height; row += 1) {
      for (let i = 0; i < width; i += 1) {
        const line = Math.floor(row / 5);
        const isGap = row % 5 === 4 || (i + (line % 2) * 5) % 10 === 9;
        layer.dot(x + i, y + row, ramp[isGap ? 1 : noiseAt(Math.floor((i + (line % 2) * 5) / 10) + x, line) > 0.6 ? 3 : 2]);
      }
    }
  }
  const HOUSE_ROW = [
    { x: -8, width: 30, ridge: 38, eaves: 52, roofOf: roof, wallOf: plaster, door: 0.45 }, { x: 30, width: 26, ridge: 34, eaves: 50, roofOf: blue, wallOf: warm },
    { x: 64, width: 32, ridge: 40, eaves: 54, roofOf: orange, wallOf: plaster, door: 0.4 }, { x: 104, width: 27, ridge: 35, eaves: 50, roofOf: purple, wallOf: plaster }, { x: 139, width: 32, ridge: 39, eaves: 53, roofOf: roof, wallOf: warm },
  ];

  const castleUnder = (moon) => () => backdrop((layer, windows) => {
    for (let x = 0; x < SIZE.width; x += 1) layer.rect(x, 48 + Math.sin(x / 24) * 6, 1, 56, green[1]);
    meadow(layer, (x) => 82 - Math.max(0, 50 - x) * 0.45, grass);
    for (let x = 0; x < 110; x += 1) layer.rect(x, 90 - Math.max(0, 50 - x) * 0.45, 1, 9, dirt[noiseAt(x, 3) > 0.5 ? 3 : 4]);
    layer.outlined((part) => {
      wall(part, 98, 46, 70, 42);
      for (let x = 98; x < 168; x += 10) part.rect(x, 41, 6, 6, stone[3]);
      wall(part, 134, 18, 30, 70);
      for (let x = 132; x < 166; x += 9) part.rect(x, 12, 6, 7, stone[3]);
    });
    layer.rect(103, 60, 24, 28, OUTLINE);
    layer.rect(105, 57, 20, 4, OUTLINE);
    layer.rect(105, 60, 20, 28, wood[2]);
    for (let x = 105; x < 125; x += 5) layer.rect(x, 59, 1, 29, wood[1]);
    layer.rect(105, 66, 20, 2, stone[1]);
    layer.rect(105, 79, 20, 2, stone[1]);
    layer.rect(139, 26, 20, 25, OUTLINE);
    layer.rect(141, 28, 16, 21, blue[1]);
    windows.push([141, 28, 16, 21]);
    layer.rect(137, 50, 24, 3, stone[4]);
  }, { moon });

  const PLACES = {
    street: () => backdrop((layer, windows) => {
      layer.rect(0, 70, SIZE.width, 14, OUTLINE);
      cobbles(layer, 82);
      HOUSE_ROW.forEach((one) => house(layer, windows, one));
    }),
    streetInWind: () => backdrop((layer, windows) => {
      layer.rect(0, 70, SIZE.width, 14, OUTLINE);
      cobbles(layer, 82);
      HOUSE_ROW.forEach((one, i) => house(layer, windows, { ...one, isOpen: i === 2 }));
    }),
    square: () => backdrop((layer, windows) => {
      layer.rect(0, 66, SIZE.width, 8, OUTLINE);
      cobbles(layer, 72);
      HOUSE_ROW.forEach((one) => house(layer, windows, { ...one, ridge: one.ridge - 14, eaves: one.eaves - 12, base: 72 }));
    }, { moon: null }),
    store: () => backdrop((layer) => {
      layer.rect(0, 0, SIZE.width, 78, wood[2]);
      for (let x = 0; x < SIZE.width; x += 12) {
        layer.rect(x, 0, 1, 78, wood[1]);
        layer.rect(x + 1, 0, 1, 78, wood[3]);
      }
      layer.rect(0, 78, SIZE.width, 26, dirt[3]);
      for (let y = 78; y < 104; y += 6) layer.rect(0, y, SIZE.width, 1, dirt[1]);
      [26, 48].forEach((y, line) => {
        layer.outlined((part) => part.rect(8, y, 96, 3, wood[3]));
        for (let i = 0; i < 9; i += 1) {
          const ramp = [red, green, blue, orange, purple][(i * 2 + line) % 5];
          const x = 12 + i * 10;
          layer.outlined((part) => {
            part.rect(x, y - 8, 6, 8, ramp[2]);
            part.rect(x, y - 8, 2, 8, ramp[3]);
            part.rect(x, y - 10, 6, 2, plaster[2]);
          });
        }
      });
      layer.outlined((part) => part.rect(134, 12, 20, 18, wood[1]));
      layer.context.clearRect(136, 14, 16, 14);
      layer.rect(143, 14, 2, 14, wood[1]);
      [[132, 78], [150, 80]].forEach(([x, y]) => layer.stamp(cached('bigBarrel', () => drawBigBarrel()), x - 10, y - 24));
      layer.outlined((part) => part.blob(118, 76, 9, 8, plaster));
      layer.outlined((part) => part.blob(107, 79, 7, 6, plaster));
    }, { moon: [146, 20], shade: 'rgba(22, 16, 74, .5)' }),
    river: () => backdrop((layer) => {
      for (let x = 0; x < SIZE.width; x += 1) layer.rect(x, 54 + Math.sin(x / 17) * 5, 1, 50, green[1]);
      layer.rect(44, 84, 80, 20, blue[1]);
      meadow(layer, () => 68, grass, 0, 47);
      meadow(layer, () => 68, grass, 120, SIZE.width);
      for (let y = 69; y < 104; y += 1) {
        layer.rect(43 + Math.floor((y - 68) / 8), y, 5, 1, dirt[noiseAt(1, y) > 0.5 ? 2 : 1]);
        layer.rect(120 - Math.floor((y - 68) / 8), y, 5, 1, dirt[noiseAt(2, y) > 0.5 ? 2 : 1]);
      }
      layer.rect(0, 68, 47, 3, dirt[3]);
      layer.rect(121, 68, 47, 3, dirt[3]);
      tree(layer, 12, 68, 1);
      tree(layer, 156, 68, 1.1);
    }),
    field: () => backdrop((layer) => {
      for (let x = 0; x < SIZE.width; x += 1) layer.rect(x, 56 + Math.sin(x / 21 + 1) * 5, 1, 48, green[1]);
      tree(layer, 10, 66, 1.2);
      tree(layer, 158, 64, 1);
      meadow(layer, () => 68, grass);
    }),
    turnips: () => backdrop((layer) => {
      for (let x = 0; x < SIZE.width; x += 1) layer.rect(x, 52 + Math.sin(x / 21 + 1) * 5, 1, 52, green[1]);
      meadow(layer, () => 62, grass);
      layer.rect(0, 68, SIZE.width, 36, dirt[2]);
      for (let y = 70; y < 104; y += 9) {
        layer.rect(0, y, SIZE.width, 2, dirt[3]);
        layer.rect(0, y + 5, SIZE.width, 2, dirt[1]);
      }
      layer.outlined((part) => {
        for (let x = 2; x < 168; x += 14) if (x < 60 || x > 98) part.rect(x, 54, 3, 14, wood[3]);
        part.rect(0, 57, 60, 2, wood[4]);
        part.rect(0, 63, 60, 2, wood[4]);
        part.rect(98, 57, 70, 2, wood[4]);
        part.rect(98, 63, 70, 2, wood[4]);
      });
    }),
    sea: () => backdrop((layer) => {
      for (let y = 58; y < SIZE.height; y += 1) for (let x = 0; x < SIZE.width; x += 1) layer.dot(x, y, toneAt(blue, 0.42 - (y - 58) / 200 + (noiseAt(Math.floor(x / 5), y) > 0.86 ? 0.2 : 0), x, y, 0.4));
    }, { moon: [34, 16], shade: 'rgba(22, 16, 74, .4)' }),
    castle: castleUnder([76, 14]),
    castleNoMoon: castleUnder(null), // the moon is not at home
    kitchen: () => backdrop((layer) => {
      wall(layer, 0, 0, SIZE.width, 80, warm);
      layer.rect(0, 80, SIZE.width, 24, dirt[3]);
      for (let y = 80; y < 104; y += 6) for (let x = 0; x < SIZE.width; x += 14) layer.rect(x + (y % 12 ? 0 : 7), y, 13, 5, dirt[noiseAt(x, y) > 0.5 ? 3 : 2]);
      layer.outlined((part) => {
        wall(part, 54, 26, 60, 60);
        part.rect(50, 24, 68, 5, wood[3]);
        part.rect(50, 24, 68, 1, wood[4]);
      });
      layer.rect(62, 38, 44, 48, OUTLINE);
      layer.outlined((part) => {
        part.rect(126, 62, 40, 4, wood[3]);
        part.rect(130, 66, 4, 22, wood[2]);
        part.rect(158, 66, 4, 22, wood[2]);
      });
      [[10, red], [20, stone], [31, orange]].forEach(([x, ramp], i) => layer.outlined((part) => {
        part.rect(x + 3, 20, 1, 9, wood[1]);
        part.blob(x + 4, 33 + i, 4, 5, ramp);
      }));
      layer.outlined((part) => part.rect(4, 18, 40, 3, wood[3]));
    }, { sky: false, shade: 'rgba(22, 16, 74, .48)' }),
    hall: () => backdrop((layer) => {
      wall(layer, 0, 0, SIZE.width, 78, warm);
      layer.rect(0, 78, SIZE.width, 26, stone[3]);
      for (let y = 78; y < 104; y += 7) for (let x = 0; x < SIZE.width; x += 16) layer.rect(x + (y % 2 ? 0 : 8), y, 15, 6, stone[noiseAt(x, y) > 0.5 ? 3 : 2]);
      layer.rect(0, 86, SIZE.width, 12, red[2]);
      layer.rect(0, 86, SIZE.width, 1, gold[3]);
      layer.rect(0, 97, SIZE.width, 1, gold[3]);
      [16, 146].forEach((x) => layer.outlined((part) => {
        part.shape([[x - 6, 6], [x + 6, 6], [x + 6, 78], [x - 6, 78]], stone);
        part.rect(x - 8, 2, 16, 5, stone[3]);
        part.rect(x - 8, 76, 16, 5, stone[3]);
      }));
      layer.outlined((part) => part.rect(60, 12, 48, 50, stone[3]));
      layer.context.clearRect(64, 16, 40, 42);
      layer.rect(58, 60, 52, 4, stone[4]);
      layer.rect(58, 63, 52, 1, stone[1]);
      [34, 124].forEach((x) => layer.outlined((part) => {
        part.rect(x, 14, 12, 34, purple[2]);
        part.rect(x, 14, 12, 2, gold[3]);
        part.rect(x + 4, 26, 4, 5, gold[3]);
        part.rect(x, 48, 5, 4, purple[2]);
        part.rect(x + 7, 48, 5, 4, purple[2]);
      }));
    }, { moon: [94, 26], shade: 'rgba(22, 16, 74, .5)' }),
    mill: () => backdrop((layer) => {
      for (let x = 0; x < SIZE.width; x += 1) layer.rect(x, 62 + Math.sin(x / 19) * 5, 1, 42, green[1]);
      meadow(layer, (x) => 80 - 12 * Math.exp(-(((x - 58) / 34) ** 2)), grass);
      layer.outlined((part) => {
        part.shape([[47, 34], [69, 34], [75, 76], [41, 76]], plaster);
        part.shape([[58, 18], [59, 18], [73, 35], [43, 35]], roof, 0.1);
      });
      layer.rect(53, 62, 9, 14, wood[1]);
      layer.rect(54, 63, 7, 13, wood[3]);
      layer.rect(55, 46, 6, 6, blue[1]);
      layer.outlined((part) => part.blob(138, 94, 24, 7, [blue[1], blue[2], blue[2], blue[3]]));
      tree(layer, 116, 80, 0.9);
    }),
  };
  function drawBigBarrel() {
    const layer = new PixelLayer(20, 26);
    layer.outlined((part) => {
      part.shape([[4, 1], [16, 1], [18, 8], [18, 17], [16, 25], [4, 25], [2, 17], [2, 8]], wood, 0.12);
      [4, 19].forEach((y) => part.rect(2, y, 16, 2, stone[2]));
    });
    return layer;
  }
  function drawBigShip() {
    const layer = new PixelLayer(62, 56);
    layer.outlined((part) => {
      part.rect(20, 6, 2, 36, wood[2]);
      part.rect(38, 2, 2, 40, wood[2]);
      part.shape([[11, 10], [31, 10], [33, 30], [9, 30]], white);
      part.shape([[30, 5], [49, 5], [51, 32], [28, 32]], white);
      part.rect(12, 18, 19, 3, red[2]);
      part.rect(29, 16, 21, 3, red[2]);
      part.map(['rrrr', 'rrrrrr', 'rrrr'], { r: red[3] }, 40, 1);
      part.shape([[2, 36], [60, 36], [52, 53], [10, 53]], wood, 0.05);
      part.rect(1, 35, 60, 2, wood[4]);
      part.rect(6, 43, 50, 1, wood[1]);
      part.rect(1, 29, 11, 7, wood[3]);
    });
    [18, 28, 38, 46].forEach((x) => layer.rect(x, 39, 3, 3, gold[3]));
    layer.rect(4, 31, 3, 3, gold[3]);
    return layer;
  }
  const backdrops = new Map();
  function place(p, name, isLit = () => false) {
    if (!backdrops.has(name)) backdrops.set(name, PLACES[name]());
    const { layer, windows } = backdrops.get(name);
    p.stamp(layer);
    windows.forEach((at, i) => lightWindow(p, at, Number(isLit(i))));
  }
  // The gate of the castle goes up, and behind it there is light.
  function openGate(p, share) {
    if (share <= 0) return;
    const top = 88 - 28 * share;
    p.rect(105, top, 20, 28 * share, wood[1]);
    [[1, orange[1]], [3, orange[2]], [5, orange[3]]].forEach(([inset, color]) => p.rect(105 + inset, Math.min(88, top + inset), 20 - inset * 2, Math.max(0, 28 * share - inset), color));
    p.rect(105, top - 1, 20, 1.6, OUTLINE);
    for (let x = 106; x < 125; x += 4) p.rect(x, top, 1.4, 2.4, stone[1]);
    p.glow(115, 74, 22 * share, 0.3);
  }
  const someLit = (i) => [1, 6, 11].includes(i);

  // Who helps comes in from the side and stands there. Returns the place.
  function helperComes(p, s, t, { from = -14, to = 40, at = 1.2, y = GROUND, seconds = 1 } = {}) {
    const share = shareOf(t, at, seconds);
    if (share <= 0) return from;
    const x = mix(from, to, slowDown(share));
    person(p, helperOf(s), x, y, { walks: share < 1, flipped: from > to, lift: share === 1 ? Math.abs(Math.sin((t - at) * 5)) * 1.5 : 0, smiling: true });
    return x;
  }

  // ================================================================ the pictures: (painter, seconds since the beginning, what is known)
  // In a good evening with a question "since" are the seconds since the king has decided, and "answer" is null until then. In a bad
  // one everything runs by itself: at TURN either somebody comes who stops it, or it takes its course.
  const TURN = 2;
  const ROOF_WAY = [[-14, 40], [4, 38], [16, 38], [34, 34], [50, 34], [70, 40], [90, 40], [108, 35], [126, 35], [145, 39], [160, 39], [184, 42]];
  const roofAt = (x) => {
    const i = Math.max(1, ROOF_WAY.findIndex(([left]) => left > x));
    const [[x0, y0], [x1, y1]] = [ROOF_WAY[i - 1], ROOF_WAY[i] ?? ROOF_WAY.at(-1)];
    const share = clamp((x - x0) / Math.max(1, x1 - x0), 0, 1);
    return { y: mix(y0, y1, share), lift: i % 2 === 1 ? arch(share) * 9 : 0 }; // over the gaps he jumps
  };
  function thiefWithSack(p, x, y, { flipped = false, lift = 0, walks = true, isFull = true, ...more } = {}) {
    const side = flipped ? 1 : -1;
    putThing(p, isFull ? 'sack' : 'sackThin', x + side * 7, y - 6 - lift - (walks ? Math.abs(Math.sin(x / 3)) : 0));
    person(p, THIEF, x, y, { walks, flipped, lift, shadow: false, ...more });
  }

  const SCENES = {
    thief: {
      sounds: (s) => [[0.3, 'tiptoe', 0.5], [1.1, 'whoosh', 0.2], [1.6, 'tiptoe', 0.45, 2], ...(s.isHelped ? [[2, 'whoosh', 0.35], [2.5, 'gasp', 0.4], [3, 'pouch', 0.5]] : [[2, 'coin2', 0.18], [2.4, 'tiptoe', 0.5], [3.1, 'tiptoe', 0.3, -2]])],
      still: 1.6,
      draw(p, t, s) {
        place(p, 'street', someLit);
        const since = t - TURN;
        const x = -14 + Math.min(t, TURN) * 46 + (s.isHelped ? 0 : Math.max(0, since - 0.5) * 44);
        const { y, lift } = roofAt(x);
        if (s.isHelped && since > 0) {
          thiefWithSack(p, x + shareOf(since, 0.9, 1.4) * 90, y, { walks: since > 0.9, lift: arch(shareOf(since, 0.3, 0.5)) * 8, isFull: false, mouthOpen: true });
          if (since > 0.5) putThing(p, 'sack', x - 8, mix(y, GROUND, shareOf(since, 0.5, 0.5) ** 2));
          helperComes(p, s, since, { from: -14, to: x - 26, at: 0, seconds: 0.8 });
          return;
        }
        const isListening = since > 0 && since < 0.5; // was that a step?
        thiefWithSack(p, x, y, { lift: isListening ? 0 : lift, walks: !isListening, headTurned: isListening });
        if (!s.isHelped) person(p, guardLook(), 20, GROUND, { headDrop: 1 + Math.sin(t * 2) * 0.6, eyesClosed: true });
      },
    },
    fire: {
      sounds: [[0.2, 'flame', 0.5], [0.6, 'gasp', 0.4], [1.1, 'splash', 0.4], [1.7, 'splash', 0.4, 2], [2.1, 'hiss', 0.4], [2.6, 'splash', 0.35, -2]],
      draw(p, t, s) {
        place(p, 'street', (i) => i >= 6 && i < 9);
        const power = s.isHelped ? 1 - 0.85 * shareOf(t, 1.6, 1.4) : 1 - 0.25 * shareOf(t, 2, 3);
        p.glow(80, 40, 34 * power + Math.sin(t * 9), 0.34);
        smoke(p, 84, 30, t, { count: 10, height: 34, drift: 26 });
        flame(p, 72, 42, 13, 20 * power, t, 1);
        flame(p, 88, 43, 14, 25 * power, t, 2);
        flame(p, 80, 41, 10, 30 * power, t, 3);
        flame(p, 71, 64, 6, 10 * power, t, 4);
        const row = [12, 30, 48, 66];
        row.forEach((x, i) => person(p, i === 3 && s.isHelped ? helperOf(s) : FOLK[i], x, GROUND, { lift: Math.max(0, Math.sin(t * 6 - i)) * 1.5, mouthOpen: i === 1 }));
        for (let i = 0; i < 3; i += 1) {
          const way = (t * 0.55 + i / 3) % 1;
          putThing(p, 'bucket', 8 + way * 62, GROUND - 8 - Math.abs(Math.sin(way * 10)) * 4);
        }
        const water = (t * 1.1) % 1;
        for (let i = 0; i < 7; i += 1) p.rect(mix(70, 78 + i, water), 78 - arch(water * 0.8) * 34 - i, 1.4, 1.4, blue[4]);
        const away = shareOf(t, 0.4, 2.2);
        person(p, FOLK[5], 110 + away * 26, GROUND + 3, { walks: away < 1, sink: 0, mouthOpen: true });
        person(p, FOLK[7], 124 + away * 26, GROUND + 3, { walks: away < 1 });
      },
    },
    rats: {
      sounds: [[0.2, 'tiptoe', 0.45, 6], [0.7, 'crunch', 0.35, 4], [1.2, 'tiptoe', 0.45, 7], [1.7, 'crunch', 0.35, 6], [2.2, 'giggle', 0.25, 9], [2.8, 'crunch', 0.3, 3]],
      draw(p, t, s) {
        place(p, 'store');
        const isStopped = s.isHelped && t > 1.7;
        const x = isStopped ? mix(70, 58, shareOf(t, 1.7, 0.3)) : mix(-20, 150, t / 5.2);
        const run = Math.floor(t * 9) % 2 ? 'rat' : 'ratRun';
        if (!isStopped) {
          putThing(p, 'cheese', x, GROUND - 5 + (Math.floor(t * 9) % 2 ? 0 : 0.6));
          [-6, 5].forEach((dx, i) => putThing(p, (Math.floor(t * 9) + i) % 2 ? 'rat' : 'ratRun', x + dx, GROUND));
        } else putThing(p, 'cheese', x, GROUND);
        [0, 1, 2, 3].forEach((i) => {
          const start = -46 - i * 19;
          const left = isStopped ? start + 1.7 * 33 - (t - 1.7) * 90 : start + t * 33;
          putThing(p, run, left, GROUND + 4 + (i % 2) * 4, isStopped);
          if (!isStopped && i % 2 === 0) p.rect(left - 3, GROUND - 5 + (i % 2) * 4, 4, 3, gold[3]);
        });
        [[22, 26], [60, 48], [90, 26]].forEach(([left, y], i) => {
          const dance = Math.floor(t * 5 + i) % 2;
          put(p, thing(dance ? 'rat' : 'ratRun', i === 1), left + Math.sin(t * 2 + i) * 6, y);
        });
        notes(p, 64, 44, t, 3);
        if (s.isHelped) helperComes(p, s, t, { from: 184, to: 92, at: 1.1, seconds: 0.8 });
      },
    },
    bridge: {
      sounds: [[0.2, 'gallop', 0.25, -3], [1.2, 'log1', 0.5, -4], [1.7, 'treefall', 0.5], [2.1, 'splash', 0.6], [2.5, 'splash', 0.4, 3], [2.9, 'bubble', 0.4]],
      draw(p, t, s) {
        place(p, 'river');
        const fall = s.isHelped ? 0 : shareOf(t, 1.6, 0.6) ** 2;
        for (let i = 0; i < 9; i += 1) p.rect(48 + ((i * 17 + t * 9) % 70), 88 + (i * 5) % 14, 6, 0.7, 'rgba(147, 216, 246, .55)');
        const isCreaking = t > 1 && fall === 0 && !s.isHelped;
        const planks = 11;
        for (let i = 0; i < planks; i += 1) {
          const middle = 1 - Math.abs(i - 5) / 5.5;
          const drop = fall * (14 + middle * 18) + (isCreaking || s.isHelped ? middle * 2.4 : middle);
          const x = 44 + i * 7.4 + fall * (i - 5) * 0.8;
          p.rect(x - 0.6, 67.4 + drop, 8, 4.6, OUTLINE);
          p.rect(x, 68 + drop, 6.8, 3.4, i % 2 ? wood[3] : wood[4]);
          if (i % 2 === 0) {
            p.rect(x + 2, 58 + drop, 2.6, 10, OUTLINE);
            p.rect(x + 2.5, 58.6 + drop, 1.6, 9, wood[3]);
          }
          if (fall === 0) p.rect(x, 60 + drop, 7.4, 1.4, wood[2]);
        }
        [58, 104].forEach((x) => { p.rect(x, 72 + fall * 3, 4, 22, OUTLINE); p.rect(x + 0.8, 72 + fall * 3, 2.4, 22, wood[2]); });
        const x = s.isHelped ? mix(-20, 140, t / 4) : mix(-20, 82, slowDown(shareOf(t, 0, 1.5)));
        const y = 69 + (x > 46 && x < 122 ? 2 : 0) + fall * 27;
        for (let i = 0; i < 9; i += 1) {
          const isLoose = fall > 0;
          const fly = isLoose ? t - 1.6 : 0;
          const left = isLoose ? clamp(x - 9 + (i % 5) * 4.6 + fly * (i - 4) * 9, 53 + i, 109 + i) : x - 9 + (i % 5) * 4.6;
          const top = y - 11 - Math.floor(i / 5) * 4 - (isLoose ? fly * 34 - fly * fly * 42 : 0);
          putThing(p, 'cabbage', left, isLoose ? Math.min(top, 93 + Math.sin(t * 3 + i) * 1.2) : top);
        }
        p.turned(thing('cart'), x, y - 9, fall * 0.5);
        [-7, 7].forEach((dx) => p.turned(thing('wheel'), x + dx + fall * dx, y - 3.5, x / 3.5));
        if (!s.isHelped) person(p, FOLK[0], x + 24 + fall * 14, fall > 0 ? 69 : y, { walks: t < 1.5, mouthOpen: t > 1.2, headTurned: t > 1.5, lift: fall > 0 && fall < 1 ? 5 : 0, shadow: false });
        else {
          person(p, FOLK[0], x + 23, y, { walks: true, shadow: false });
          person(p, helperOf(s), 34, 72, { lift: Math.max(0, Math.sin(t * 7)) * 1.4, smiling: true });
        }
        if (fall > 0.6) sparks(p, x, 92, t, 14, 9, blue[4]);
      },
    },
    storm: {
      sounds: [[0.1, 'whoosh', 0.6, -5], [0.9, 'whoosh', 0.5, -2], [1.2, 'treefall', 0.35, 2], [1.9, 'whoosh', 0.6, -4], [2.6, 'log2', 0.4], [3, 'whoosh', 0.4, -6]],
      draw(p, t, s) {
        const gone = s.isHelped ? 0 : shareOf(t, 1, 3);
        place(p, gone > 0 ? 'streetInWind' : 'street', (i) => i === 6 || i === 10);
        const flying = cached('looseRoof', () => {
          const layer = new PixelLayer(42, 18);
          layer.outlined((part) => {
            for (let row = 0; row < 14; row += 1) for (let i = 2 + (13 - row) * 0.6; i < 40 - (13 - row) * 0.6; i += 1) part.dot(Math.round(i), 2 + row, orange[(row % 3 === 2 || (Math.round(i) + row) % 5 === 0) ? 1 : 2]);
          });
          return layer;
        });
        if (gone > 0) {
          p.rect(64, 51, 32, 3, OUTLINE);
          for (let i = 0; i < 5; i += 1) p.rect(66 + i * 6.6, 42 + Math.abs(i - 2) * 3, 1.6, 12 - Math.abs(i - 2) * 3, wood[2]);
          p.within(60, 20, 40, 32, () => person(p, FOLK[3], 80, 68, { shadow: false, mouthOpen: true }));
        }
        const shake = s.isHelped ? Math.sin(t * 22) * 0.7 * (1 - shareOf(t, 2, 0.6)) : t > 0.6 ? Math.sin(t * 24) * 0.8 : 0;
        if (gone > 0 || s.isHelped || shake) p.turned(flying, 80 + gone * 66 + shake, 46 - arch(gone * 0.9) * 34, gone * 7.5 * 0.4 + Math.sin(t * 5) * 0.12 * (gone > 0 ? 1 : 0));
        for (let i = 0; i < 12; i += 1) {
          const x = ((noiseAt(i, 1) * 200 + t * (120 + i * 6)) % 220) - 26;
          p.rect(x, 8 + i * 8, 14 + (i % 3) * 7, 0.7, 'rgba(222, 222, 236, .4)');
          if (i % 3 === 0) p.rect(x + 4, 12 + i * 8 + Math.sin(t * 6 + i) * 4, 2, 2, leaf[3]);
        }
        const lean = Math.sin(t * 6) * 0.6;
        person(p, FOLK[2], 28 + lean, GROUND + 2, { flipped: true, mouthOpen: true, legs: 'stride', headDrop: 1 });
        if (s.isHelped) helperComes(p, s, t, { from: -14, to: 64 });
        else person(p, FOLK[1], 128 + Math.max(0, t - 1.4) * 9, GROUND, { walks: t > 1.4, mouthOpen: true });
      },
    },
    wolves: {
      sounds: (s) => [[0.2, 'tiptoe', 0.3, -5], [1, 'sheep', 0.4], [1.7, 'sheep', 0.35, 3], ...(s.isHelped ? [[2.4, 'grumble', 0.35, 5], [3, 'cheer', 0.3]] : [[2.3, 'whoosh', 0.25], [2.8, 'crunch', 0.45], [3.2, 'crunch', 0.45, 2], [3.7, 'crunch', 0.4, -2]])],
      draw(p, t, s) {
        place(p, 'field');
        const since = t - TURN;
        const runs = s.isHelped ? Math.max(0, since - 0.4) * 95 : 0;
        const isEating = !s.isHelped && since > 0;
        const sheep = castLook('woolly-winnie');
        [108, 128, 148, 120, 140].forEach((x, i) => {
          const flees = isEating ? Math.max(0, since - 0.1 * i) * 46 : 0;
          person(p, sheep, x + flees + Math.sin(t + i) * 0.6, 84 + i * 3.4, { walks: flees > 0, flipped: flees === 0 && i % 2 === 0, mouthOpen: isEating, lift: t < 2.4 ? Math.max(0, Math.sin(t * 3 - i * 1.3)) * 2 : 0, headDrop: Math.sin(t * 2 + i) > 0.4 ? 1 : 0 });
        });
        drawFence(p, 92);
        [16, 40, 28, 58].forEach((x, i) => {
          const arrive = slowDown(shareOf(t, i * 0.15, 1.3));
          const jump = isEating ? shareOf(since, 0.1 + i * 0.12, 0.6) : 0;
          const left = mix(x - 70, x + 8, arrive) - runs + jump * (62 - i * 4);
          const bites = jump === 1 ? Math.abs(Math.sin(t * 9 + i)) * 1.5 : 0;
          beast(p, 'wolf', left, 84 + i * 5, { flipped: runs > 0, isStill: arrive === 1 && runs === 0 && (jump === 0 || jump === 1), lift: arch(jump) * 16 + bites });
          if (jump === 1) for (let k = 0; k < 3; k += 1) p.rect(left + 13 + k * 3, 82 + i * 5 - ((t * 2 + k * 0.4 + i * 0.3) % 1) * 9, 1.6, 1.6, '#ffffff'); // wool
        });
        if (s.isHelped && since > 0) helperComes(p, s, since, { from: 184, to: 84, at: 0, y: 100, seconds: 1.1 });
      },
    },
    boars: {
      sounds: [[0.2, 'grumble', 0.35, 4], [0.7, 'dig', 0.45], [1.2, 'crunch', 0.4], [1.7, 'dig', 0.45, 2], [2.2, 'grumble', 0.3, 7], [2.7, 'crunch', 0.4, -2]],
      draw(p, t, s) {
        place(p, 'turnips');
        const flee = s.isHelped ? Math.max(0, t - 2) * 90 : 0;
        for (let row = 0; row < 3; row += 1) {
          for (let i = 0; i < 12; i += 1) {
            const x = 8 + i * 14 + row * 5;
            const isEaten = (s.isHelped ? Math.min(t, 1.6) : t) * 34 - 20 > x + row * 14;
            const y = 78 + row * 10;
            if (isEaten) p.rect(x - 3, y - 1, 6, 2, dirt[0]);
            else {
              p.rect(x - 1.5, y - 3, 4, 3, pink[2]);
              p.rect(x - 1.5, y - 3, 1.5, 3, pink[3]);
              p.rect(x - 2, y - 6, 1.4, 3, leaf[3]);
              p.rect(x + 1, y - 7, 1.4, 4, leaf[2]);
            }
          }
        }
        [0, 1, 2, 3, 4].forEach((i) => {
          const row = i % 3;
          const x = -26 + Math.min(s.isHelped ? 1.6 : 9, t) * 34 - (row * 14) - (i > 2 ? 34 : 0) - flee;
          const digs = Math.abs(Math.sin(t * 7 + i));
          beast(p, 'boar', x, 82 + row * 10, { lift: digs * 1.6, flipped: flee > 0 });
          if (!flee) for (let k = 0; k < 3; k += 1) p.rect(x + 13 + k * 3, 78 + row * 10 - ((t * 3 + k * 0.4) % 1) * 7, 1.4, 1.4, dirt[4]);
        });
        if (s.isHelped) helperComes(p, s, t, { from: 184, to: 96, at: 1.1, y: 98, seconds: 0.9 });
      },
    },
    flood: {
      sounds: [[0.2, 'wave', 0.5], [0.9, 'bubble', 0.4], [1.4, 'splash', 0.35], [2, 'wave', 0.5, 2], [2.7, 'bubble', 0.4, 3]],
      draw(p, t, s) {
        place(p, 'street', (i) => i === 4 || i === 7);
        const high = s.isHelped ? 12 * smooth(shareOf(t, 0, 1.4)) * (1 - 0.8 * smooth(shareOf(t, 1.9, 1.3))) : 27 * smooth(shareOf(t, 0, 2.6)) + Math.sin(t * 2);
        const top = 104 - high;
        p.rect(34, 48, 18, 18, OUTLINE);
        p.rect(35, 49, 16, 15, gold[2]);
        p.within(35, 44, 16, 20, () => person(p, BAKER, 43, 74, { shadow: false, mouthOpen: true, lift: Math.max(0, Math.sin(t * 5)) }));
        p.rect(33, 64, 20, 2, wood[3]);
        person(p, castLook('papa-waddle'), mix(-20, 150, t / 5), top + 4 + Math.sin(t * 3), { shadow: false });
        for (let x = 0; x < SIZE.width; x += 4) p.rect(x, top + Math.sin(x / 9 + t * 3) * 1.2, 4, 40, '#2a5aa8');
        for (let x = 0; x < SIZE.width; x += 4) p.rect(x, top + Math.sin(x / 9 + t * 3) * 1.2, 4, 1.2, blue[4]);
        for (let i = 0; i < 9; i += 1) p.rect((i * 23 + t * 14) % 176 - 6, top + 6 + (i * 7) % 18, 8, 0.8, 'rgba(147, 216, 246, .5)');
        for (let i = 0; i < 5; i += 1) if (high > 8) putThing(p, 'bread', ((i * 38 + t * 16) % 196) - 12, top + 3 + Math.sin(t * 3 + i * 2) * 1.4 + (i % 2) * 6);
        if (high > 14) putThing(p, 'bench', mix(-60, 74, t / 5), top + 5 + Math.sin(t * 2.4) * 1.5);
        if (s.isHelped) helperComes(p, s, t, { from: 184, to: 112, at: 1, y: 98 });
      },
    },
    ship: {
      sounds: (s) => [[0.2, 'wave', 0.5], [0.8, 'log1', 0.5, -6], [1.2, 'shipbell', 0.4], [1.9, 'wave', 0.45, 2], ...(s.isHelped ? [[2.4, 'shipbell', 0.4, 3], [2.9, 'splash', 0.4], [3.3, 'cheer', 0.35]] : [[2.4, 'wave', 0.6], [3, 'treefall', 0.45], [3.5, 'splash', 0.45]])],
      draw(p, t, s) {
        place(p, 'sea');
        for (let i = 0; i < 6; i += 1) p.rect(26 + i * 3 - 6 + Math.sin(t * 2 + i) * 2, 62 + i * 5, 14 - i, 1, 'rgba(255, 241, 196, .5)');
        const rock = cached('rock', () => {
          const layer = new PixelLayer(56, 30);
          layer.outlined((part) => part.shape([[8, 28], [16, 10], [24, 4], [34, 9], [44, 14], [54, 28]], stone));
          return layer;
        });
        const since = Math.max(0, t - TURN);
        const isLost = !s.isHelped && since > 0;
        const lifts = isLost ? smooth(shareOf(since, 0.2, 1.2)) : 0;
        const shipX = 108 - shareOf(t, 0, 0.8) * 10 + (isLost ? shareOf(since, 0.8, 1.4) * 30 : 0);
        const shipY = 66 - lifts * 3 + (isLost ? shareOf(since, 1, 1.6) * 30 : 0) + Math.sin(t * 3) * (lifts ? 1 : 0.4);
        p.turned(cached('bigShip', drawBigShip), shipX, shipY - 14, 0.24 + (isLost ? shareOf(since, 0.8, 1.6) * 0.5 : 0));
        put(p, rock, 126, 84);
        if (!isLost) lantern(p, shipX - 18, shipY - 18, t, 10);
        for (let x = 0; x < SIZE.width; x += 4) p.rect(x, 76 + Math.sin(x / 11 + t * 2.4) * 1.4 - lifts * 4, 4, 30, 'rgba(42, 60, 136, .82)');
        for (let i = 0; i < 12; i += 1) p.rect(((i * 31 + t * 12) % 180) - 8, 78 + (i * 7) % 25 - lifts * 3, 10, 0.8, 'rgba(147, 216, 246, .55)');
        // With help the boats go out, and without it only one of them comes back.
        [0, 1, 2, 3].slice(0, s.isHelped ? 4 : isLost ? 1 : 0).forEach((i) => {
          const share = s.isHelped ? shareOf(since, i * 0.1, 1.4) : 1 - shareOf(since, 0.6, 2.2);
          const x = s.isHelped ? mix(-30 - i * 24, 74 - i * 21, slowDown(share)) : mix(50, 84, share);
          const y = 90 + (i % 2) * 8 + Math.sin(t * 3 + i);
          person(p, i === 0 && s.isHelped ? helperOf(s) : FOLK[(i * 2 + 1) % 8], x - 3, y - 3, { shadow: false, flipped: !s.isHelped, headDrop: s.isHelped ? 0 : 1 });
          putThing(p, 'boat', x, y);
        });
        p.rect(0, 97, 42, 5, OUTLINE);
        for (let i = 0; i < 6; i += 1) p.rect(i * 7, 97.6, 6.4, 3.4, i % 2 ? wood[2] : wood[3]);
        [6, 34].forEach((x) => { p.rect(x - 0.6, 101, 4.2, 4, OUTLINE); p.rect(x, 101, 3, 4, wood[2]); });
        person(p, MERCHANT, 20, 98, { shadow: false, mouthOpen: Math.sin(t * 6) > 0, lift: Math.max(0, Math.sin(t * 5)) * 2 });
      },
    },
    hole: {
      sounds: [[0.2, 'rumble', 0.6], [0.9, 'rumble', 0.6, -3], [1.3, 'pickaxe', 0.4], [1.8, 'slide', 0.5], [2.4, 'gasp', 0.45], [2.8, 'dig', 0.3]],
      draw(p, t, s) {
        const shake = t < 1.9 ? Math.sin(t * 40) * 0.6 * shareOf(t, 0.1, 0.4) : 0;
        p.context.save();
        p.context.translate(Math.round(shake * SCALE), 0);
        place(p, 'street', someLit);
        for (let i = 0; i < 8; i += 1) p.rect(54 + i * 8 + noiseAt(i, 2) * 5, 90 + noiseAt(i, 5) * 12 + (t > 0.8 ? -Math.abs(Math.sin(t * 9 + i)) * 2 * (1 - shareOf(t, 2, 1)) : 0), 2, 2, stone[3]);
        const most = s.isHelped ? 0.5 : 1;
        const open = Math.min(most, smooth(shareOf(t, 0.7, 1)));
        for (let row = -8; row <= 8; row += 1) {
          const half = Math.round(30 * open * Math.sqrt(1 - (row / 8.6) ** 2));
          if (half > 0) p.rect(84 - half - 1, 94 + row, half * 2 + 2, 1, stone[3]);
        }
        for (let row = -7; row <= 7; row += 1) {
          const half = Math.round(29 * open * Math.sqrt(1 - (row / 7.6) ** 2));
          p.rect(84 - half, 94 + row, half * 2, 1, row < -4 ? dirt[2] : row < -2 ? dirt[0] : '#0d0720');
        }
        const fall = shareOf(t, 1.4, 0.7) ** 2;
        const mayor = FOLK[0];
        const isSafe = s.isHelped;
        p.within(0, 0, SIZE.width, isSafe ? 104 : 98, () => {
          const y = isSafe ? 92 : 93 + fall * 40;
          putThing(p, 'bench', 84 + (isSafe ? 40 * smooth(shareOf(t, 1.2, 0.8)) : 0), y);
          person(p, mayor, 84 + (isSafe ? 40 * smooth(shareOf(t, 1.2, 0.8)) : 0), y - 2, { shadow: false, mouthOpen: t > 1.2, lift: fall > 0 && !isSafe ? 3 : 0 });
        });
        if (!isSafe && t > 2.2) p.within(0, 0, SIZE.width, 98, () => person(p, mayor, 84, 118 - 11 * slowDown(shareOf(t, 2.3, 0.5)), { shadow: false, headTurned: Math.sin(t * 3) > 0 }));
        [[28, 1], [136, 5]].forEach(([x, i]) => person(p, FOLK[i], x, 97, { flipped: x > 84, mouthOpen: t > 1.4, lift: t > 1.3 && t < 1.6 ? 4 : 0, headDrop: t > 2 ? 1 : 0 }));
        if (isSafe) helperComes(p, s, t, { from: -14, to: 48, y: 101, at: 0.9 });
        p.context.restore();
      },
    },
    pots: {
      sounds: (s) => [[0.2, 'bang', 0.35], [0.5, 'plates', 0.35], [0.8, 'bang', 0.35, 3], [1.1, 'grumble', 0.4], [1.4, 'bang', 0.35, -2], [1.7, 'plates', 0.35, 3], [2, 'bang', 0.35, 1], ...(s.isHelped ? [[2.5, 'hush', 0.4], [3, 'lute', 0.4], [3.6, 'laughter', 0.4]] : [[2.2, 'scroll', 0.4], [2.6, 'plates', 0.35, 2], [2.9, 'bang', 0.35, 3], [3.3, 'plates', 0.35, -2], [3.7, 'bang', 0.35]])],
      draw(p, t, s) {
        place(p, 'castle');
        const since = t - TURN;
        p.glow(149, 38, 15, 0.3);
        p.rect(141, 28, 16, 21, gold[3]);
        p.within(141, 28, 16, 21, () => king(p, 149, 62, { headDrop: Math.max(0, Math.sin(t * 5)) }));
        if (!s.isHelped && since > 0.2) {
          const shut = shareOf(since, 0.2, 0.4);
          [141, 157 - 8 * shut].forEach((x) => {
            p.rect(x, 28, 8 * shut, 21, purple[2]);
            for (let i = 1; i < 8 * shut; i += 3) p.rect(x + i, 28, 1, 21, purple[3]);
          });
        }
        const isCalm = s.isHelped && since > 0.9;
        const crowd = [[10, 0], [28, 1], [46, 2], [64, 5], [82, 3], [19, 7], [38, 4], [58, 6], [76, 2]];
        crowd.forEach(([x, i], n) => {
          const beat = Math.floor(t * 5 + n * 0.7) % 2;
          const y = 90 + Math.floor(n / 5) * 9;
          person(p, FOLK[i], x, y, { lift: isCalm ? 0 : beat * 2, mouthOpen: !isCalm && beat === 1, smiling: isCalm });
          putThing(p, 'pot', x + 8, y - 8 - (isCalm ? 0 : beat * 2));
          if (!isCalm && beat && n % 2 === 0) sparks(p, x + 9, y - 16, t, 4, 3);
        });
        if (s.isHelped && since > 0) helperComes(p, s, since, { from: 184, to: 104, at: 0, y: 99, seconds: 1 });
      },
    },
    tired: {
      sounds: [[0.2, 'grumble', 0.25, 6], [0.7, 'button', 0.35], [1, 'button', 0.35, 2], [1.3, 'button', 0.35, 4], [1.7, 'grumble', 0.3], [2.4, 'sneeze', 0.35], [2.9, 'grumble', 0.25, 3]],
      draw(p, t, s) {
        const off = s.isHelped ? shareOf(t, 1.6, 1.6) : 0;
        place(p, 'street', (i) => t > 0.2 + ((i * 7) % 15) * 0.11 && (!off || ((i * 4) % 15) / 15 > off));
        const walkers = [[0, 0], [1, 34], [3, 74], [7, 118], [5, 152]];
        walkers.forEach(([i, x], n) => {
          const way = x + Math.sin(t * 0.8 + n * 2) * 9;
          const isLeft = Math.cos(t * 0.8 + n * 2) < 0;
          person(p, FOLK[i], way, GROUND + (n % 2) * 5, { walks: off < 0.6, flipped: isLeft, eyesClosed: Math.sin(t * 2.4 + n) > 0, headDrop: Math.sin(t * 2.4 + n) > 0 ? 2 : 0, mouthOpen: Math.sin(t * 1.7 + n * 2) > 0.8 });
        });
        person(p, castLook('marmalade'), 66 + t * 6, roofAt(66 + t * 6).y, { walks: true, shadow: false });
        if (s.isHelped) {
          const x = helperComes(p, s, t, { from: -14, to: 96, y: 102, at: 1 });
          notes(p, x + 8, 76, t, 3);
        }
      },
    },
    mill: {
      sounds: [[0.1, 'mill', 0.5], [0.8, 'mill', 0.55, 5], [1.4, 'mill', 0.6, 9], [1.8, 'log1', 0.6], [2, 'whoosh', 0.5], [2.9, 'splash', 0.55], [3.2, 'cluck', 0.35, -4]],
      draw(p, t, s) {
        place(p, 'mill');
        const isLoose = !s.isHelped && t > 1.8;
        const speed = s.isHelped ? 0 : 1;
        const turn = speed ? (t < 1.8 ? 1.2 * t + 2.2 * t * t : 9.3 + (t - 1.8) * 5) : 1.2 * Math.min(t, 1.8) + 2 * Math.min(t, 1.8) ** 2 + slowDown(shareOf(t, 1.8, 1.6)) * 2;
        const sail = cached('sail', () => {
          const layer = new PixelLayer(12, 34);
          layer.outlined((part) => {
            part.rect(5, 1, 2, 32, wood[2]);
            part.rect(7, 2, 4, 24, plaster[3]);
            for (let y = 2; y < 27; y += 4) part.rect(5, y, 6, 1, wood[3]);
          });
          return layer;
        });
        [0, 1, 2, 3].forEach((i) => {
          if (isLoose && i === 0) return;
          const angle = turn + (i * Math.PI) / 2;
          p.turned(sail, 58 + Math.sin(angle) * 17, 34 - Math.cos(angle) * 17, angle);
        });
        p.rect(55, 31, 6, 6, OUTLINE);
        p.rect(56, 32, 4, 4, gold[2]);
        if (isLoose) {
          const fly = shareOf(t, 1.8, 1.1);
          if (fly < 1) p.turned(sail, mix(70, 138, fly), 24 - arch(fly) * 16 + fly * fly * 68, fly * 11);
          else {
            p.turned(sail, 138, 88 + Math.sin(t * 2), 1.4 + Math.sin(t * 2) * 0.05);
            if (t < 3.6) sparks(p, 138, 82, t, 16, 9, blue[4]);
          }
        }
        [[126, 97], [146, 95], [156, 98]].forEach(([x, y], i) => {
          const isStartled = isLoose && t > 2.6 && t < 3.4;
          p.within(100, 0, 68, y, () => person(p, castLook('papa-waddle'), x - 6 + (isLoose && t > 2.8 ? (i - 1) * 4 : 0), y + 2 + Math.sin(t * 2 + i), { shadow: false, flipped: i === 1, lift: isStartled ? 5 : 0 }));
        });
        person(p, FOLK[4], 34, 84, { mouthOpen: t > 1, lift: t > 1.8 && t < 2.1 ? 4 : 0, headTurned: false });
        if (s.isHelped) helperComes(p, s, t, { from: -14, to: 84, y: 92 });
      },
    },
    geese: {
      sounds: [[0.2, 'cluck', 0.35, -7], [0.6, 'tiptoe', 0.35], [1, 'cluck', 0.35, -9], [1.5, 'tiptoe', 0.35, 1], [2, 'cluck', 0.35, -5], [2.7, 'cluck', 0.3, -8]],
      draw(p, t, s) {
        place(p, 'kitchen');
        p.rect(63, 39, 42, 47, '#1b1030');
        flame(p, 84, 85, 22, 7, t);
        p.glow(84, 82, 26, 0.3);
        const goose = castLook('gregory-honk');
        const stop = s.isHelped ? 1.9 : 99;
        const share = Math.min(t, stop);
        [0, 1, 2, 3, 4].forEach((i) => {
          const x = -20 - i * 25 + share * 38 - (s.isHelped && t > stop ? (t - stop) * 70 : 0);
          const isBack = s.isHelped && t > stop;
          person(p, goose, x, 99, { walks: true, flipped: isBack, lift: Math.abs(Math.sin(x / 4)) * 1.4 });
          if (isBack) return;
          putThing(p, 'bread', x - 5, 84 - Math.abs(Math.sin(x / 4)) * 1.4);
          if (i === 0) { // the one with the hat
            const nod = Math.abs(Math.sin(x / 4)) * 1.4;
            p.rect(x + 4, 73.4 - nod, 10, 2, OUTLINE);
            p.rect(x + 5, 69 - nod, 7.4, 5, OUTLINE);
            p.rect(x + 5.8, 69.8 - nod, 5.8, 3.6, red[2]);
            p.rect(x + 5.8, 72.4 - nod, 5.8, 1, gold[3]);
          }
        });
        putThing(p, 'bread', 146, 61);
        if (s.isHelped) helperComes(p, s, t, { from: 184, to: 112, y: 99, at: 1 });
      },
    },
    cold: {
      sounds: [[0.2, 'whoosh', 0.35, -4], [0.8, 'shimmer', 0.35], [1.3, 'sneeze', 0.45], [1.9, 'whoosh', 0.3, -6], [2.4, 'flame', 0.3], [2.9, 'sneeze', 0.35, 4]],
      draw(p, t, s) {
        place(p, 'square', (i) => i % 3 !== 1);
        for (let x = 0; x < SIZE.width; x += 2) {
          const deep = 2 + noiseAt(Math.floor(x / 7), 9) * 3 + shareOf(t, 0, 5) * 2;
          p.rect(x, 72, 2, deep, '#dfe8fb');
        }
        [[7, 24], [43, 20], [80, 26], [117, 21], [155, 25]].forEach(([x, y]) => { for (let i = 0; i < 5; i += 1) p.rect(x - 12 + i * 5, y - 1 + (i % 2), 6, 2, '#dfe8fb'); });
        [15, 52, 90, 126].forEach((x, i) => smoke(p, x, 20, t + i, { count: 5, height: 24, drift: 8, seed: i }));
        const fountain = cached('fountain', () => {
          const layer = new PixelLayer(60, 48);
          layer.outlined((part) => {
            part.shape([[4, 34], [56, 34], [52, 46], [8, 46]], stone, 0.1);
            part.rect(2, 32, 56, 4, stone[3]);
            part.shape([[26, 16], [34, 16], [35, 33], [25, 33]], stone);
          });
          layer.outlined((part) => { // the splash that has stopped
            [[30, 2, 12], [24, 5, 9], [36, 5, 9], [18, 10, 6], [42, 10, 6], [13, 17, 5], [47, 17, 5], [10, 24, 7], [50, 24, 7]].forEach(([x, y, high]) => {
              part.rect(x - 1, y, 3, high, blue[4]);
              part.rect(x - 1, y, 1, high, '#ffffff');
            });
          });
          return layer;
        });
        put(p, fountain, 84, 100);
        if (Math.sin(t * 3) > 0.6) sparks(p, 84, 68, t, 20, 6, blue[4]);
        const shiver = Math.sin(t * 38) * 0.5;
        person(p, guardLook(), 34 + shiver, 98, { eyesClosed: Math.sin(t) > 0.8 });
        person(p, FOLK[1], 134 - shiver, 99, { flipped: true, mouthOpen: t > 1.2 && t < 1.7, headDrop: t > 1.2 && t < 1.5 ? 2 : 0 });
        if (s.isHelped) {
          helperComes(p, s, t, { from: 184, to: 112, y: 103 });
          if (t > 1.8) {
            flame(p, 58, 101, 10, 12, t);
            p.glow(58, 95, 18, 0.35);
          }
        }
        flakes(p, t, 70);
      },
    },
    leaving: {
      sounds: (s) => [[0.2, 'tiptoe', 0.4], [0.7, 'chair', 0.3, 5], [1.2, 'tiptoe', 0.4, 1], [1.7, 'chair', 0.3, 7], ...(s.isHelped ? [[2, 'step1', 0.4], [2.4, 'step1', 0.4, 2], [3, 'cheer', 0.4]] : [[2.2, 'tiptoe', 0.4, -1], [2.9, 'chair', 0.25, 4], [3.5, 'whistle', 0.2, -4]])],
      draw(p, t, s) {
        place(p, 'street', (i) => i === 3);
        const since = t - TURN;
        const isStaying = s.isHelped && since > 0;
        const x = 6 + (isStaying ? TURN : t) * 28;
        person(p, FOLK[4], x + 27, 97, { walks: !isStaying, headTurned: isStaying, smiling: isStaying });
        person(p, FOLK[5], x + 41, 97, { walks: !isStaying, headTurned: isStaying, smiling: isStaying });
        const bump = isStaying ? 0 : Math.abs(Math.sin(x / 4)) * 0.8;
        putThing(p, 'clock', x - 8, 86 - bump);
        person(p, FOLK[3], x + 6, 90 - bump, { shadow: false, eyesClosed: true, headDrop: 1 + Math.sin(t * 2) * 0.7 });
        p.stamp(thing('cart'), x - 13, 84 - bump);
        [-7, 8].forEach((dx) => p.turned(thing('wheel'), x + dx, 95, x / 3.5));
        p.rect(x + 10, 88 - bump, 14, 1.4, wood[3]);
        lantern(p, x + 34, 82, t, 12);
        if (isStaying) helperComes(p, s, since, { from: -14, to: x - 26, at: 0, y: 99, seconds: 1 });
        if (isStaying && since > 1) sparks(p, x + 10, 62, t, 20, 6);
      },
    },
    bell: {
      sounds: [[0.3, 'bell', 0.45], [0.9, 'log2', 0.5, -4], [1.2, 'bang', 0.45, -2], [1.6, 'bell', 0.5, -3], [2, 'rumble', 0.5], [2.3, 'bell', 0.6, -7], [2.9, 'gasp', 0.4]],
      draw(p, t, s) {
        place(p, 'square', (i) => i === 4 || i === 9);
        const tower = cached('tower', () => {
          const layer = new PixelLayer(48, 82);
          layer.outlined((part) => {
            wall(part, 6, 34, 34, 46);
            part.rect(6, 20, 6, 14, stone[3]);
            part.rect(34, 20, 6, 14, stone[2]);
            part.shape([[22, 2], [24, 2], [43, 20], [3, 20]], roof, 0.1);
            part.rect(4, 33, 38, 3, stone[4]);
          });
          for (let i = 0; i < 5; i += 1) { // the stairs outside
            layer.outlined((part) => part.rect(38, 40 + i * 8, 6, 3, stone[4]));
          }
          return layer;
        });
        const x0 = 26;
        put(p, tower, x0, 76);
        const steps = [[26, 24], [46, 40], [58, 56], [72, 72], [92, 88]];
        const isHeld = s.isHelped;
        const time = isHeld ? Math.min(t, 1) : t;
        const at = clamp((time - 0.7) / 0.36, 0, 4);
        const i = Math.min(3, Math.floor(at));
        const share = at - i;
        const bellX = mix(steps[i][0], steps[i + 1][0], share);
        const bellY = mix(steps[i][1], steps[i + 1][1], share) - arch(share) * 7 * (at > 0 && at < 4 ? 1 : 0);
        const swing = at === 0 ? Math.sin(t * 9) * 0.3 : at < 4 ? Math.sin(t * 14) * 0.4 : 0.12;
        const deep = at >= 4 ? 4 : 0;
        p.within(0, 0, SIZE.width, at >= 4 ? 95 : 104, () => p.turned(thing('bell'), bellX, bellY + deep, isHeld && t > 1 ? Math.sin(t * 5) * 0.1 : swing));
        if (at >= 4) {
          for (let k = 0; k < 9; k += 1) p.rect(80 + k * 3.2, 94 + (k % 2), 3, 2, stone[k % 3 + 1]);
          if (t < 3) smoke(p, 92, 92, t, { count: 6, height: 14, drift: 0 });
        }
        [[124, 0], [142, 3], [158, 2]].forEach(([x, k]) => person(p, FOLK[k], x, 97, { flipped: true, mouthOpen: t > 1.4, lift: t > 2.1 && t < 2.4 ? 5 : 0 }));
        if (isHeld) {
          p.rect(48, 24, 0.8, 58, plaster[1]);
          helperComes(p, s, t, { from: 80, to: 54, y: 97, at: 0.5, seconds: 0.6 });
        }
      },
    },
    bear: {
      sounds: [[0.1, 'gallop', 0.45], [0.7, 'grumble', 0.45, -7], [1.1, 'gasp', 0.4], [1.6, 'pouch', 0.55], [1.9, 'coin1', 0.4], [2.2, 'gallop', 0.4, 2], [2.9, 'giggle', 0.3]],
      still: 1.3,
      draw(p, t) {
        place(p, 'street', someLit);
        const x = -10 + t * 52;
        const dropX = 78;
        const hasSack = x < dropX;
        if (hasSack) thiefWithSack(p, x, GROUND, { mouthOpen: true });
        else {
          person(p, THIEF, x + (x - dropX) * 0.3, GROUND, { walks: true, mouthOpen: true, lift: Math.abs(Math.sin(t * 12)) * 2 });
          putThing(p, 'sack', dropX, GROUND);
          for (let i = 0; i < 6; i += 1) {
            const fly = clamp((x - dropX) / 34, 0, 1);
            coin(p, dropX + (i - 2) * 6 * fly, GROUND - 4 - arch(fly) * (8 + i * 2) + fly * 5);
          }
        }
        beast(p, 'bear', Math.min(x - 40, 210), GROUND + 1, { stride: 14, lift: Math.abs(Math.sin(x / 7)) * 3 });
        if (t > 2.4) person(p, guardLook(), mix(-14, 50, slowDown(shareOf(t, 2.4, 1))), GROUND, { walks: t < 3.4 });
      },
    },
    caravan: {
      sounds: [[0.2, 'bell', 0.2, 8], [0.7, 'step1', 0.35], [1.1, 'bell', 0.2, 10], [1.6, 'step1', 0.35, 1], [2, 'bell', 0.2, 7]],
      soundsAfter: (s) => (s.answer ? [[0.1, 'chest', 0.4], [0.7, 'lute', 0.4], [1.2, s.isGood ? 'coin1' : 'laughter', 0.4]] : [[0.3, 'grumble', 0.3], [0.9, s.isGood ? 'coin2' : 'step1', 0.3]]),
      draw(p, t, s) {
        place(p, 'castle', () => true);
        const isOpen = s.answer === true;
        if (isOpen) {
          const open = shareOf(s.since, 0, 0.5);
          openGate(p, open);
        }
        const groundAt = (x) => 97 - Math.max(0, 50 - x) * 0.45;
        const go = 74 * smooth(shareOf(t, 0, 2.2)) + (isOpen ? Math.max(0, s.since - 0.4) * 30 : 0) - (s.answer === false && !s.isGood ? Math.max(0, s.since - 0.4) * 34 : 0);
        const isBack = s.answer === false && !s.isGood && s.since > 0.4;
        [['camel', 0], ['man', 26], ['camel', 54], ['man', 80], ['camel', 108]].forEach(([kind, behind], i) => {
          const x = go - behind + 14;
          if (x > 112) return;
          const isWalking = (s.answer === null && t < 2.2) || isBack || (isOpen && s.since > 0.4);
          if (kind === 'camel') beast(p, 'camel', x, groundAt(x), { isStill: !isWalking, flipped: isBack });
          else person(p, i === 1 ? MERCHANT : FOLK[4], x, groundAt(x), { walks: isWalking, flipped: isBack });
          lantern(p, x + (kind === 'camel' ? 14 : 9), groundAt(x) - (kind === 'camel' ? 25 : 13) + Math.sin(t * 4 + i), t, 10);
        });
        if (s.answer === false && s.isGood && s.since > 0.6) {
          flame(p, 98, 99, 9, 11, t);
          p.glow(98, 93, 20, 0.35);
        }
        person(p, guardLook(), 131, 97, { flipped: true, lift: isOpen ? Math.max(0, Math.sin(t * 6)) * 1.5 : 0 });
      },
    },
    families: {
      sounds: [[0.3, 'hammer', 0.3, -4], [0.6, 'hammer', 0.3, -4], [1.2, 'step1', 0.35], [1.8, 'chest', 0.4], [2.3, 'cheer', 0.4], [2.9, 'giggle', 0.3]],
      draw(p, t) {
        place(p, 'castle', () => true);
        const open = shareOf(t, 1.7, 0.5);
        openGate(p, open);
        const go = 44 * smooth(shareOf(t, 0, 1.4)) + Math.max(0, t - 2.2) * 17;
        const isWalking = t < 1.4 || t > 2.2;
        const row = [[0, 54], [1, 38], [4, 20], [5, 2], [7, -32], [3, -48]];
        const groundAt = (x) => 97 - Math.max(0, 50 - x) * 0.45;
        row.forEach(([i, start], n) => {
          const x = start + go;
          if (x < 114) person(p, FOLK[i], x, groundAt(x) + (n % 2) * 3, { walks: isWalking, lift: n === 0 && t < 1.7 && t > 1.3 ? 2 : 0, smiling: true });
        });
        const cartX = -16 + go;
        putThing(p, 'clock', cartX, groundAt(cartX) - 11);
        put(p, thing('cart'), cartX, groundAt(cartX) - 5);
        [-7, 7].forEach((dx) => p.turned(thing('wheel'), cartX + dx, groundAt(cartX) - 2.5, cartX / 3.5));
        person(p, castLook('petunia-trotter'), 12 + go * 0.9, 101, { walks: isWalking });
        [0, 1, 4].forEach((n) => { const x = row[n][1] + go + 8; if (x < 114) lantern(p, x, groundAt(x) - 12, t, 9); });
        person(p, guardLook(), 131, 97, { flipped: true, headDrop: t < 1.6 ? 2 : 0, eyesClosed: t < 1.4 });
      },
    },
    star: {
      sounds: [[0.4, 'shimmer', 0.45], [0.9, 'whoosh', 0.25, 5], [1.5, 'plates', 0.25, 9], [1.7, 'shimmer', 0.35, 4]],
      soundsAfter: (s) => (s.answer ? [[0.1, 'chest', 0.4], [0.8, 'shimmer', 0.35, 2]] : [[0.1, 'giggle', 0.4], [0.6, 'cheer', 0.35], [1, 'shimmer', 0.35, 5]]),
      draw(p, t, s) {
        place(p, 'field');
        const fall = shareOf(t, 0.4, 1.1);
        const [x, y] = [mix(30, 84, fall), mix(4, 88, fall * fall)];
        const beat = Math.sin(t * 4);
        const isTaken = s.answer !== null;
        const isKept = s.answer === true;
        const up = !isTaken ? 0 : isKept ? arch(shareOf(s.since, 0.3, 0.9)) : smooth(shareOf(s.since, 0.4, 0.6));
        const isInside = isKept && s.since > 1.2;
        if (t > 0.4) {
          if (fall < 1) for (let i = 1; i < 9; i += 1) p.rect(x - i * 2.6, y - i * 4.2, 3 - i * 0.25, 3 - i * 0.25, `rgba(255, 241, 142, ${0.8 - i * 0.09})`);
          else p.rect(76, 87, 17, 3, dirt[1]);
          const dims = s.answer === true && !s.isGood ? 1 - 0.8 * shareOf(s.since, 1.2, 0.8) : 1;
          p.glow(x, y - 4 - up * 16, (fall < 1 ? 12 : 24) + beat * 2, 0.45 * dims, '255, 241, 142');
          if (!isInside) putThing(p, 'starFall', x, y + 1 - up * 16);
        }
        const near = shareOf(t, 1.5, 0.9);
        const children = s.answer === false;
        const isJumping = children && s.since > 0.6;
        [[1, 24, 58], [2, 6, 40], [7, 158, 112], [5, 176, 132]].forEach(([i, from, to], n) => person(p, FOLK[i], mix(from, to, slowDown(near)), 96 + (n % 2) * 3, { walks: near > 0 && near < 1, flipped: from > to, lift: isJumping ? Math.abs(Math.sin(t * 7 + n)) * 5 : 0, mouthOpen: near > 0.5 && !isJumping, smiling: isJumping }));
        if (s.answer === true) putThing(p, 'chestBox', 84, 101);
        if (fall === 1 && !(isInside && !s.isGood)) sparks(p, 84, isInside ? 88 : 72, t, 22, 7);
      },
    },
    dig: {
      sounds: [[0.2, 'dig', 0.45], [0.6, 'dig', 0.45, 2], [1, 'dig', 0.45, 1], [1.4, 'dig', 0.45, 3], [1.9, 'hammer', 0.35, 4], [2.3, 'chest', 0.5], [2.7, 'coin1', 0.4]],
      draw(p, t) {
        place(p, 'castle', () => true);
        const deep = shareOf(t, 0.2, 1.8);
        const isFound = t > 1.9;
        for (let row = 0; row < 7; row += 1) p.rect(56 - 13 * deep + row, 92 + row, (26 * deep - row * 2) > 0 ? 26 * deep - row * 2 : 0, 1, row < 1 ? dirt[1] : dirt[0]);
        for (let row = 0; row < 10 * deep; row += 1) p.rect(26 - row * 1.2, 96 - 10 * deep + row, 8 + row * 2.4, 1, row < 2 ? dirt[4] : dirt[3]);
        if (!isFound) {
          person(p, castLook('spotless-fred'), 58 + Math.sin(t * 16) * 0.7, 94 + deep * 6, { flipped: true, shadow: false, lift: Math.abs(Math.sin(t * 11)) * 2 });
          for (let i = 0; i < 9; i += 1) {
            const fly = (t * 2.1 + i / 9) % 1;
            p.rect(50 - fly * (16 + i), 92 - arch(fly) * (12 + (i % 4) * 4), 2, 2, dirt[i % 2 ? 4 : 3]);
          }
        } else {
          const up = slowDown(shareOf(t, 1.9, 0.6));
          p.within(0, 0, SIZE.width, 97, () => putThing(p, 'chestBox', 56, 106 - up * 9));
          p.glow(56, 86, 17, 0.4);
          sparks(p, 56, 82, t, 13, 7);
          person(p, castLook('spotless-fred'), 84 + Math.max(0, t - 3.4) * 24, 98, { flipped: t < 3.4, walks: t > 3.4, lift: Math.abs(Math.sin(t * 8)) * 3 });
        }
        person(p, guardLook(), 131, 97, { flipped: true, mouthOpen: isFound, lift: t > 2.3 && t < 2.6 ? 4 : 0 });
      },
    },
    ghost: {
      sounds: [[0.2, 'flame', 0.25], [0.6, 'bubble', 0.4], [1.2, 'scales', 0.25, -4], [1.7, 'bubble', 0.4, 3], [2.2, 'shimmer', 0.25, -5], [2.8, 'bubble', 0.4, -2]],
      draw(p, t) {
        place(p, 'kitchen');
        p.rect(63, 39, 42, 47, '#1b1030');
        flame(p, 84, 87, 26, 10, t);
        p.glow(84, 78, 34 + Math.sin(t * 8), 0.36);
        const turn = t * 2.6;
        const spoonX = 84 + Math.cos(turn) * 9;
        const cauldron = cached('cauldron', () => {
          const layer = new PixelLayer(38, 26);
          layer.outlined((part) => {
            part.blob(19, 12, 16, 12, black, 0.05);
            part.rect(2, 2, 34, 3, stone[2]);
            part.rect(2, 2, 34, 1, stone[3]);
            part.rect(7, 22, 3, 3, stone[1]);
            part.rect(28, 22, 3, 3, stone[1]);
          });
          return layer;
        });
        const pale = shareOf(t, 0.9, 1.4) * (0.72 + Math.sin(t * 2) * 0.1);
        const drift = Math.sin(t * 1.3) * 1.5;
        p.faded(pale, () => {
          const ghost = cached('ghostKing', () => {
            const { body, head } = kingSprite(false, 3);
            const layer = new PixelLayer(24, 40);
            [body, head].forEach((part) => layer.stamp(part));
            layer.context.globalCompositeOperation = 'source-atop';
            layer.rect(0, 0, 24, 40, 'rgba(163, 227, 236, .5)');
            layer.context.globalCompositeOperation = 'destination-out';
            for (let x = 0; x < 24; x += 1) layer.rect(x, 33 + (x % 4 < 2 ? 0 : 3), 1, 8, '#000000');
            return layer;
          });
          p.stamp(ghost, 106 + drift, 38 + Math.sin(t * 2) * 2);
        });
        put(p, thing('spoon'), spoonX, 68 + Math.sin(turn) * 2);
        put(p, cauldron, 84, 88);
        for (let i = 0; i < 5; i += 1) {
          const age = (t * 0.9 + i / 5) % 1;
          p.rect(72 + i * 6, 65 - age * 9, 2, 2, `rgba(163, 227, 205, ${1 - age})`);
        }
        const loaves = Math.min(4, Math.floor(Math.max(0, t - 1) / 0.45));
        for (let i = 0; i < loaves; i += 1) putThing(p, 'bread', 136 + (i % 3) * 11 + Math.floor(i / 3) * 6, 61 - Math.floor(i / 3) * 4);
        person(p, castLook('midnight-mittens'), 34, 98, { headTurned: false, lift: t > 1.4 && t < 1.7 ? 5 : 0 });
      },
    },
    mice: {
      sounds: [[0.2, 'tiptoe', 0.3, 8], [0.8, 'tiptoe', 0.3, 9], [1.3, 'housepop', 0.2, 9], [1.8, 'tiptoe', 0.3, 8], [2.3, 'housepop', 0.2, 11], [2.9, 'giggle', 0.2, 10]],
      draw(p, t) {
        place(p, 'hall');
        const heap = shareOf(t, 0, 4.5);
        for (let row = 0; row < 14; row += 1) {
          const half = row * 1.5 * (0.35 + heap * 0.75);
          const top = 98 - 14 * (0.35 + heap * 0.65) + row * (0.35 + heap * 0.65);
          p.rect(138 - half, top, half * 2 + 1, 1.2, row % 3 === 0 ? gold[4] : row % 3 === 1 ? wood[4] : gold[2]);
        }
        for (let i = 0; i < 13; i += 1) {
          const x = -10 - i * 13 + t * 34;
          if (x > 126) continue;
          const isOdd = Math.floor(x / 4) % 2;
          putThing(p, isOdd ? 'rat' : 'ratRun', x, 95);
          put(p, thing('grain'), x + 2, 90 - (isOdd ? 0.6 : 0));
        }
        for (let i = 0; i < 4; i += 1) {
          const x = 150 - ((t * 40 + i * 44) % 200);
          putThing(p, Math.floor(x / 4) % 2 ? 'rat' : 'ratRun', x, 103, true);
        }
        person(p, guardLook(), 116, 84, { headDrop: 2 + Math.sin(t * 2) * 0.6, eyesClosed: true });
      },
    },
    dance: {
      sounds: [[0.1, 'lute', 0.55], [0.8, 'hop', 0.3], [1.2, 'hop', 0.3, 2], [1.6, 'lute', 0.5, 4], [2.1, 'laughter', 0.4], [2.7, 'applause', 0.35], [3.2, 'lute', 0.45, 2]],
      draw(p, t) {
        place(p, 'square', () => true);
        for (let x = 0; x <= SIZE.width; x += 2) p.rect(x, 40 + Math.sin(((x % 42) / 42) * Math.PI) * 9, 2, 0.8, plaster[1]);
        for (let i = 0; i < 8; i += 1) lantern(p, 10 + i * 21, 52 + Math.sin(((((i * 21 + 10) % 42) / 42)) * Math.PI) * 4 - 4, t + i, 9);
        const pairs = [[0, 1, 28, 92], [4, 5, 74, 96], [7, 3, 122, 92]];
        pairs.forEach(([a, b, x, y], n) => {
          const turn = t * 3.2 + n * 2;
          const wide = Math.cos(turn) * 9;
          const isFront = Math.sin(turn) > 0;
          const lift = Math.abs(Math.sin(t * 6.4 + n)) * 4;
          const two = [[a, x + wide, isFront ? 2 : -1, wide > 0], [b, x - wide, isFront ? -1 : 2, wide <= 0]].sort((one, other) => one[2] - other[2]);
          two.forEach(([i, left, dy, flipped]) => person(p, FOLK[i], left, y + dy, { lift, flipped, smiling: true, legs: lift > 2 ? 'stride' : 'stand' }));
        });
        person(p, castLook('gregory-honk'), 98 + Math.sin(t * 3) * 5, 102, { lift: Math.abs(Math.sin(t * 6)) * 3, flipped: Math.cos(t * 3) < 0 });
        person(p, BAKER, 152, 100, { lift: Math.abs(Math.sin(t * 6)) * 2, flipped: true, smiling: true });
        notes(p, 150, 74, t, 4);
        notes(p, 50, 62, t + 0.4, 3);
      },
    },
    fish: {
      sounds: [[0.1, 'whoosh', 0.25, -6], [0.5, 'splash', 0.4], [0.9, 'splash', 0.35, 4], [1.3, 'hop', 0.35, -3], [1.7, 'splash', 0.4, 2], [2.1, 'laughter', 0.35], [2.6, 'splash', 0.35, -2], [3, 'hop', 0.3]],
      draw(p, t) {
        place(p, 'castle', () => true);
        rain(p, t, 50);
        const cook = 60 + Math.sin(t * 2.4) * 34;
        const isLeft = Math.cos(t * 2.4) < 0;
        for (let i = 0; i < 12; i += 1) {
          const start = noiseAt(i, 8) * 1.3 + 0.3;
          const age = t - start;
          if (age < 0) continue;
          const loop = age % 2.6;
          const x = 6 + ((i * 41 + Math.floor(age / 2.6) * 29) % 118);
          const fall = Math.min(1, loop / 0.7);
          const floor = 92 + (i % 3) * 5;
          p.turned(thing('fish', i % 2 === 0), x, fall < 1 ? mix(-10, floor, fall * fall) : floor - Math.abs(Math.sin(loop * 9)) * 4 * (2.6 - loop) * 0.6, fall < 1 ? 1.3 : Math.sin(loop * 14) * 0.4);
        }
        person(p, BAKER, cook, 99, { walks: true, flipped: isLeft, mouthOpen: true });
        const tub = cached('tub', () => inkDrawing(['uuuuuuuuuuuuuuuu', '.tllmlllmllllT..', '.tttttttttttTT..', '.zzzzzzzzzzzzz..', '..tttttttttTT...']));
        put(p, tub, cook + (isLeft ? -6 : 6), 72);
        person(p, castLook('marmalade'), 138, 99, { flipped: true, lift: Math.abs(Math.sin(t * 5)) * 3 });
      },
    },
    child: {
      sounds: [[0.3, 'step1', 0.3, 5], [0.8, 'step1', 0.3, 6], [1.3, 'step1', 0.3, 5], [1.8, 'gasp', 0.35, 3], [2.3, 'cheer', 0.4], [2.8, 'giggle', 0.35, 4]],
      draw(p, t) {
        place(p, 'street', (i) => t > 1.8 && i > 5);
        const x = mix(-10, 84, smooth(shareOf(t, 0, 2.2)));
        const hasMet = t > 2.2;
        const small = { hair: 'orange', top: 'red', legs: 'brown', skirt: true };
        person(p, castLook('marmalade'), x - 24, 97, { walks: !hasMet });
        // a child is a person that stands a bit deeper: the picture is drawn at three quarters
        p.context.save();
        p.context.translate(x * SCALE, 97 * SCALE);
        p.context.scale(0.75, 0.75);
        p.context.translate(-x * SCALE, -97 * SCALE);
        person(p, small, x, 97, { walks: !hasMet, smiling: hasMet, lift: hasMet ? Math.abs(Math.sin(t * 7)) * 3 : 0 });
        p.context.restore();
        lantern(p, x + 9, 86, t, 17);
        const run = slowDown(shareOf(t, 1.4, 0.9));
        if (t > 1.4) {
          person(p, FOLK[5], mix(184, 104, run), 97, { walks: run < 1, flipped: true, mouthOpen: run < 1, smiling: run === 1 });
          person(p, FOLK[0], mix(204, 121, run), 99, { walks: run < 1, flipped: true, smiling: run === 1 });
          person(p, guardLook(), mix(224, 140, run), 97, { walks: run < 1, flipped: true });
        }
        if (t > 2.5) sparks(p, 94, 62, t, 16, 6);
      },
    },
    sorry: {
      sounds: [[0.3, 'tiptoe', 0.4], [0.9, 'hop', 0.3], [1.4, 'pouch', 0.5], [2, 'tiptoe', 0.35, 2], [2.6, 'hop', 0.3, 3], [3, 'shimmer', 0.25]],
      still: 1.9,
      draw(p, t) {
        place(p, 'hall');
        const down = shareOf(t, 0.3, 0.9);
        const back = shareOf(t, 2.3, 0.8);
        const x = 84 + 22 * smooth(shareOf(t, 1.2, 0.4)) - 22 * smooth(shareOf(t, 1.9, 0.4));
        const y = back > 0 ? mix(92, 58, back) : mix(58, 92, down) - arch(down) * 6;
        const hasSack = t < 1.5;
        const isIn = back === 1 ? 0 : 1;
        p.rect(82.6, 16, 1.6, isIn ? 74 : 44, plaster[1]);
        if (!hasSack) {
          putThing(p, 'sack', 116, 95);
          p.rect(112, 84, 7, 5, '#ffffff');
          p.rect(113, 85.4, 5, 0.7, grey[2]);
          p.rect(113, 87, 4, 0.7, grey[2]);
          p.glow(116, 88, 13, 0.26);
          if (t > 2) sparks(p, 116, 84, t, 10, 5);
        }
        if (isIn) {
          if (hasSack) thiefWithSack(p, x, y, { walks: down === 1 && t > 1.2 });
          else person(p, THIEF, x, y, { walks: t > 1.9 && t < 2.3, flipped: t > 1.9, shadow: back === 0, headDrop: t > 1.5 && t < 1.9 ? 2 : 0 });
        } else p.within(64, 16, 40, 42, () => person(p, THIEF, 84, 74 + (t - 3.1) * 14, { shadow: false, headTurned: true }));
        king(p, 36, 100, { eyesClosed: t < 2.6, headDrop: 1 + Math.sin(t * 2) * 0.8 });
      },
    },
    barrel: {
      sounds: [[0.1, 'roll', 0.5], [0.8, 'roll', 0.5, 2], [1.5, 'log1', 0.55], [1.7, 'coin2', 0.3], [2, 'sneeze', 0.3, 5]],
      soundsAfter: (s) => (s.answer ? [[0.1, 'roll', 0.45], [0.8, 'chest', 0.4], [1.2, s.isGood ? 'coin1' : 'grumble', 0.4]] : [[0.1, 'roll', 0.45, -3], [0.9, s.isGood ? 'cheer' : 'coin1', 0.35]]),
      draw(p, t, s) {
        const isIn = s.answer === true;
        const open = isIn ? shareOf(s.since, 0, 0.4) : 0;
        place(p, 'castle', () => true);
        openGate(p, open);
        const down = shareOf(t, 0, 1.5);
        let x = mix(-10, 90, down * down * 0.4 + down * 0.6);
        if (isIn) x += Math.max(0, s.since - 0.3) * 24;
        if (s.answer === false) x -= Math.max(0, s.since - 0.1) * 50;
        const y = 97 - Math.max(0, 50 - x) * 0.45;
        const hop = down < 1 ? Math.abs(Math.sin(t * 7)) * 5 : Math.max(0, Math.sin(t * 5)) * (s.answer === null ? 1.5 : 0);
        if (x < 114) {
          drawShadow(p, x, y, 6, 0.3);
          p.turned(thing('barrel'), x, y - 6.5 - hop, down < 1 || s.answer !== null ? x / 6.5 : Math.sin(t * 9) * 0.12);
          if (down === 1 && s.answer === null) sparks(p, x, y - 17, t, 8, 5);
        }
        const pushes = s.answer !== null;
        person(p, guardLook(), pushes ? (isIn ? Math.min(x - 14, 100) : Math.max(x + 14, 30)) : 131, pushes ? y : 97, { flipped: !isIn, walks: pushes, headDrop: down === 1 && !pushes ? 1 : 0 });
        if (isIn && s.isGood && s.since > 1.3) sparks(p, 115, 74, t, 13, 8);
      },
    },
    trees: {
      sounds: [[0.2, 'log1', 0.4, -7], [0.8, 'treefall', 0.3, -4], [1.3, 'log2', 0.4, -8], [1.9, 'log1', 0.4, -6], [2.5, 'chop', 0.4], [3, 'log2', 0.4, -7]],
      draw(p, t, s) {
        place(p, 'castle', (i) => i === 0);
        const walker = cached('walkingTree', () => {
          const layer = new PixelLayer(34, 44);
          layer.outlined((part) => {
            part.rect(14, 24, 7, 14, wood[2]);
            part.rect(14, 24, 2, 14, wood[3]);
            part.blob(9, 18, 8, 7, leaf);
            part.blob(25, 19, 8, 7, leaf);
            part.blob(17, 10, 11, 9, leaf, -0.06);
          });
          [[15, 27], [19, 27]].forEach(([x, y]) => { layer.rect(x - 1, y, 2, 2, '#ffffff'); layer.dot(x, y + 1, OUTLINE); });
          layer.rect(16, 32, 4, 1, OUTLINE);
          return layer;
        });
        [0, 1, 2, 3].forEach((i) => {
          const x = -12 - i * 27 + t * 22;
          const y = 97 - Math.max(0, 50 - x) * 0.45 + (i % 2) * 4;
          const step = Math.sin(x / 4 + i);
          drawShadow(p, x, y, 9, 0.3);
          [[-4, step], [3, -step]].forEach(([dx, high]) => {
            p.rect(x + dx - 1, y - 7 - Math.max(0, high) * 3, 4, 7, OUTLINE);
            p.rect(x + dx - 0.2, y - 7 - Math.max(0, high) * 3, 2.4, 6, wood[2]);
          });
          p.turned(walker, x, y - 21, step * 0.07);
        });
        for (let i = 0; i < 6; i += 1) p.rect((i * 31 + t * 9) % 150, 60 + ((t * 12 + i * 13) % 40), 1.6, 1.2, leaf[3]);
        p.within(141, 28, 16, 21, () => king(p, 149, 62, { headDrop: Math.sin(t * 2) }));
        person(p, guardLook(), 131, 97, { flipped: true, mouthOpen: t > 1.4, lift: t > 1.4 && t < 1.7 ? 4 : 0 });
      },
    },
    dough: {
      sounds: [[0.2, 'bubble', 0.45, -5], [0.8, 'bubble', 0.45, -3], [1.3, 'pillow', 0.45], [1.8, 'gasp', 0.35], [2.3, 'bubble', 0.45, -6], [2.9, 'laughter', 0.35]],
      draw(p, t) {
        place(p, 'street', (i) => i > 8 || i === 3);
        const x = -26 + t * 26;
        const wobble = Math.sin(t * 5);
        const dough = cached('dough', () => {
          const layer = new PixelLayer(70, 48);
          layer.outlined((part) => {
            part.blob(18, 32, 16, 13, plaster, 0.06);
            part.blob(52, 33, 16, 12, plaster, 0.02);
            part.blob(35, 24, 24, 21, plaster, 0.08);
            part.rect(8, 43, 54, 3, plaster[1]);
          });
          [[27, 20], [42, 20]].forEach(([left, top]) => { layer.rect(left, top, 3, 4, OUTLINE); layer.dot(left, top, '#ffffff'); });
          layer.rect(32, 28, 8, 2, orange[1]);
          return layer;
        });
        drawShadow(p, x, 98, 30, 0.3);
        const [wide, high] = [70 + wobble * 3, 48 - wobble * 3];
        p.context.drawImage(dough.canvas, Math.round((x - wide / 2) * SCALE), Math.round((99 - high) * SCALE), Math.round(wide * SCALE), Math.round(high * SCALE));
        person(p, BAKER, x - 46, 98, { walks: true, mouthOpen: true });
        [[1, 0], [4, 16]].forEach(([i, dx]) => person(p, FOLK[i], x + 48 + dx + Math.max(0, t - 1) * 5, 97 + dx / 5, { walks: true, mouthOpen: true, headTurned: true }));
      },
    },
  };

  // A fence that runs from the back to the front.
  function drawFence(p, x) {
    const posts = [0, 1, 2].map((i) => [x + 6 - i * 6, 75 + i * 14]);
    [9, 4].forEach((high) => {
      for (let step = 0; step < 30; step += 1) {
        const [left, y] = [x + 7.5 - step * 0.4, 74 + step];
        p.rect(left - 0.6, y - high - 0.6, 2.2, 3.4, OUTLINE);
      }
      for (let step = 0; step < 30; step += 1) p.rect(x + 7.5 - step * 0.4, 74 + step - high, 1.2, 2.2, wood[4]);
    });
    posts.forEach(([left, y]) => {
      p.rect(left - 0.8, y - 13, 5.6, 14, OUTLINE);
      p.rect(left, y - 12.2, 4, 12.4, wood[3]);
      p.rect(left, y - 12.2, 1.4, 12.4, wood[4]);
    });
  }

  Object.assign(NIGHT_KIT, {
    SCENES, PLACES, THINGS, BODIES, LEGS, FOLK, BAKER, SIZE, SCALE, GROUND, TURN, cached, inkDrawing, mirrored, thing, put, putThing, beast, person, king, castLook,
    guardLook, helperOf, helperComes, flame, smoke, notes, sparks, lantern, coin, mix, backdrop, house, cobbles, wall, place, openGate, someLit, HOUSE_ROW,
  });
  kingdom.add('night-events', new NightEvents());
}
