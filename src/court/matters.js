// The matter of the evening. When the king comes to the kitchen, to the forest or to the inn after his day, somebody there has
// a question. He answers it with the two buttons of the hall, and his answer makes the round that follows another one: more
// rolls that burn, a tree that counts three times, a game for money. What comes of it later is told in the morning like for
// everybody in the hall. The questions and the rounds stand in court/words/evenings.js.
//
// Nobody asks anything in the daily kingdom, by day, or when the evening has paid already: then it is the round as always.
const HOSTS = { kitchen: 'basil', forest: 'hazel', inn: 'rosa' }; // who is always there; everybody else comes for the question
const MATTER_TIMES = { page: 0.25, wordsAMinute: 42 * 60, reply: REACTION_DELAY }; // seconds until a tap turns the page, letters, seconds until the reply

// ---- reading the rows
const ROUND_NUMBERS = ['fast', 'seconds', 'burnt', 'golden', 'butter', 'black', 'swings', 'green', 'quick', 'hard', 'first', 'drift', 'goal', 'pairs', 'peek', 'turns', 'fingers'];
const ROUND_GOODS = ['gold', 'bread', 'wood', 'people', 'mood'];

// "fast 1.7, pays 3 gold" -> { fast: 1.7, pays: { times: 3, good: 'gold' } }
function readRound(text = '') {
  const entries = text.split(',').map((part) => part.trim()).filter(Boolean).map((part) => {
    const [name, number, good] = part.split(/\s+/);
    const isKnown = Number(number) >= 0 && (good === undefined || ROUND_GOODS.includes(good));
    if (isKnown && ROUND_NUMBERS.includes(name) && !good) return [name, Number(number)];
    if (isKnown && name === 'pays') return [name, { times: Number(number), good }];
    if (isKnown && name === 'wins' && good) return [name, { amount: Number(number), good }];
    throw new Error(`Not a rule of a round: "${part}"`);
  });
  return Object.fromEntries(entries);
}

function readNeed(text = '') {
  const [kind, what] = text.split(' ');
  if (!text) return {};
  if (kind === 'rank') return { rank: Number(what) };
  if (kind === 'fact') return { fact: what };
  throw new Error(`Not a need: "${text}"`);
}

// Returns a map: id -> { id, place, who, answers: { yes, no }, rank, fact, pages: [''], yes: { words, round }, no: { words, round } }
function readMatters(texts) {
  const matters = new Map();
  let matter = null;
  texts.flatMap((text) => text.split('\n')).map((line) => line.trim()).forEach((line) => {
    const sign = line[0];
    const cells = line.slice(1).split('|').map((cell) => cell.trim());
    if (sign === '#') {
      const [id] = cells;
      matter = { id, place: /^place:([a-z]+)-/.exec(id)[1] };
      matters.set(id, matter);
    } else if (sign === '@') {
      const [who, yes, no, need] = cells;
      Object.assign(matter, { who, answers: { yes, no } }, readNeed(need));
    } else if (sign === '"') matter.pages = cells;
    else if (sign === '+' || sign === '-') matter[sign === '+' ? 'yes' : 'no'] = { words: cells[0], round: readRound(cells[1]) };
  });
  return matters;
}

// ---- what a round is like tonight, in words
const isMore = (number) => number > 1;
const ROUND_WORDS = {
  fast: (n) => (isMore(n) ? 'the rolls come faster' : 'the rolls take their time'),
  seconds: (n) => `${wordFor(n)} seconds`,
  burnt: (n) => (n === 0 ? 'nothing burns' : isMore(n) ? 'more rolls burn' : 'few rolls burn'),
  golden: () => 'more golden ones',
  black: (n) => `a burnt one counts ${wordFor(n)}`,
  butter: () => 'the floor is slippery',
  swings: (n) => `${wordFor(n)} swings`,
  green: (n) => (isMore(n) ? 'the green part is wide' : 'the green part is narrow'),
  quick: () => 'the marker is quick',
  hard: (n) => (n > TREE_STRENGTH ? 'thick trees' : 'thin trees'),
  first: (n) => `the first tree counts ${n === 3 ? 'three times' : `${n} times`}`,
  drift: () => 'the wind moves the green part',
  goal: (n) => `${n} logs, or nothing`,
  pairs: (n) => `${wordFor(n)} pairs`,
  peek: (n) => (isMore(n) ? 'a long look at the faces' : 'a short look at the faces'),
  turns: (n) => `${wordFor(n)} turns, or nothing`,
  fingers: () => 'now and then two cards change places',
  pays: ({ times, good }) => (good ? { gold: 'it is paid in gold', mood: 'it is paid in smiles' }[good] : isMore(times) ? 'more of it is yours' : 'less of it is yours'),
};

function wordsOfRound(round, prize) {
  const words = Object.entries(round).filter(([name]) => name in ROUND_WORDS).map(([name, value]) => ROUND_WORDS[name](value));
  if (prize) words.push(`the winner gets ${prize}`);
  return words.length > 0 ? `Tonight: ${words.join(', ')}.` : '';
}

// ---- the questions of this kingdom
class PlaceMatters {
  constructor() {
    this.all = readMatters(EVENING_TEXTS);
    this.example = { seen: [''], tonight: maybe({ day: wholeFrom(1), id: '', yes: maybe(true), hasBegun: maybe(true) }) };
    this.seen = []; // ids, the last one at the end. A question comes again when all the others of its place have been there
    this.tonight = undefined; // { day, id, yes: his answer, hasBegun: whether the round has }
  }

  // Asked by every place that the king enters. Returns whether somebody has something to say there.
  tell(room) {
    const matter = this.matterIn(room);
    if (!matter) return false;
    room.matter ??= new MatterNote(room, this);
    room.matter.tell(matter, this.tonight.yes);
    return true;
  }

  get isEvening() {
    return kingdom.isReady && !dailyKingdom && kingdom.game.state === 'summary' && evenings.wasOut;
  }

  // The one of tonight, so nobody gets another question by closing the page.
  matterIn({ name, pay }) {
    if (!(name in HOSTS) || !this.isEvening || pay === 0) return null;
    const { day } = kingdom;
    if (this.tonight?.day !== day) {
      const { id } = this.draw(name);
      this.tonight = { day, id };
      this.seen = [...this.seen.filter((other) => other !== id), id];
      this.save();
    }
    const matter = this.all.get(this.tonight.id);
    return matter.place === name && !this.tonight.hasBegun ? matter : null;
  }

  // The place where a round still waits: he has heard the question there, and then he went home or closed the page.
  get waitsIn() {
    const { tonight } = this;
    return tonight?.day === kingdom.day && !tonight.hasBegun && this.isEvening ? this.all.get(tonight.id).place : null;
  }

  // Nobody stands in two places, so whoever waits in the hall does not come here.
  isPossible({ place, who, rank = 0, fact }) {
    const isInHall = who !== HOSTS[place] && kingdom.game.queue.everyone().some(({ request }) => request.name === NEW_PEOPLE[who].name);
    return rank <= court.rank && (!fact || kingdom.has(fact)) && !isInHall;
  }

  draw(place) {
    const possible = [...this.all.values()].filter((matter) => matter.place === place && this.isPossible(matter));
    const fresh = possible.filter(({ id }) => !this.seen.includes(id));
    if (fresh.length > 0) return oneOf(fresh);
    const last = this.seen.findLast((id) => this.all.get(id).place === place);
    this.seen = this.seen.filter((id) => this.all.get(id).place !== place || id === last);
    const others = possible.filter(({ id }) => id !== last);
    return oneOf(others.length > 0 ? others : possible);
  }

  // The same kind of request as in the hall, so its scales, its news and everybody who listens to answers know what to do with it.
  requestOf(id) {
    const matter = this.all.get(id);
    if (!matter) return undefined;
    const { name, look, voice, tone } = NEW_PEOPLE[matter.who];
    return courtScales.weigh({ id, name, look, voice, tone, words: matter.pages.at(-1), answers: matter.answers }, id);
  }

  // The answer counts from now on. Everything is saved at once, with the price that he has just paid.
  answer(request, accepted, spot) {
    const { game, audience } = kingdom;
    this.tonight.yes = accepted;
    kingdom.give(courtScales.scaledFor(request, accepted ? request.change : request.changeIfRefused), spot);
    audience.record(request, kingdom.day, accepted, game.decisions);
    court.answered(request, accepted);
    ['night-events', 'sold-things'].forEach((name) => kingdom.part(name)?.answered(request, accepted));
    this.save();
  }

  // From now on it is a round like any other: whoever leaves it does not get a second one.
  begin() {
    if (this.tonight.hasBegun) return;
    this.tonight.hasBegun = true;
    this.save();
  }

  // What the winner of a bet gets. Whoever asks for more because the chest is full also pays more.
  prizeOf({ amount, good }, request) {
    return -courtScales.scaledFor(request, { [good]: -amount })[good];
  }

  save() {
    kingdom.places.rooms.harbour?.saveSoon?.();
  }

  moved(difference) {
    if (this.tonight) this.tonight.day = Math.max(1, this.tonight.day + difference);
  }

  pack() {
    const { seen, tonight } = this;
    return { seen, ...(tonight && { tonight }) };
  }

  // A question that is not asked any more is forgotten.
  unpack({ seen, tonight }) {
    this.seen = seen.filter((id) => this.all.has(id));
    this.tonight = tonight && this.all.has(tonight.id) ? tonight : undefined;
  }
}

const placeMatters = kingdom.add('place-matters', new PlaceMatters());

// ---- the note of a place, while somebody speaks there
// told: he says one bubble after the other; asked: the two buttons are there; given: the king has answered; ready: the round can begin
class MatterNote {
  constructor(room, matters) {
    Object.assign(this, { room, matters, state: 'ready' });
    const { note, noteWords, startButton } = room;
    this.name = note.querySelector('.name-text');
    this.next = document.createElement('span');
    this.next.className = 'dialogue-next';
    this.next.setAttribute('aria-hidden', 'true');
    this.whyNot = document.createElement('p');
    this.whyNot.className = 'why-not';
    this.round = document.createElement('p');
    this.round.className = 'note-round';
    this.answers = document.createElement('div');
    this.answers.className = 'answers';
    this.buttons = [['accept', 'A'], ['refuse', 'D']].map(([kind, key]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `answer ${kind}`;
      button.setAttribute('aria-keyshortcuts', key);
      button.innerHTML = `<span class="face"></span><kbd class="answer-key" aria-hidden="true">${key}</kbd>`;
      button.addEventListener('click', (event) => {
        event.stopPropagation();
        this.answer(kind === 'accept');
      });
      return button;
    });
    this.answers.append(...this.buttons);
    noteWords.after(this.round, this.next, this.whyNot, this.answers);
    this.startButton = startButton;
  }

  // While somebody speaks the round cannot begin.
  get isOpen() {
    return this.state !== 'ready';
  }

  // "answer" is what the king has said already, before he went home or closed the page.
  tell(matter, answer) {
    const { room } = this;
    const { name, look } = NEW_PEOPLE[matter.who];
    this.matter = matter;
    this.request = this.matters.requestOf(matter.id);
    this.isActive = true;
    this.speaker = matter.who === HOSTS[room.name] ? room.host : room.callIn(look);
    this.name.textContent = name;
    this.page = 0;
    if (answer === undefined) this.showPage();
    else this.showReply(answer);
    room.openNote();
  }

  // The place has its note back: the rules, or how the round went.
  close() {
    if (!this.isActive) return;
    this.isActive = false;
    this.state = 'ready';
    this.name.textContent = PLACES[this.room.name].title;
    this.show({});
  }

  show({ round = '', next = false, answers = false, start = true }) {
    this.round.textContent = round;
    this.round.hidden = round === '';
    this.next.hidden = !next;
    this.answers.hidden = !answers;
    this.whyNot.hidden = !answers || this.whyNot.textContent === '';
    this.startButton.hidden = !start;
  }

  say(words) {
    const { noteWords } = this.room;
    const said = courtScales.sized(words, this.request);
    noteWords.textContent = said;
    this.since = 0;
    this.talkLeft = (said.length * 60) / MATTER_TIMES.wordsAMinute;
    if (!wantsLessMotion.matches) noteWords.animate([{ opacity: 0, translate: '0 .25em' }, { opacity: 1, translate: '0' }], { duration: 180, easing: 'ease-out' });
  }

  showPage() {
    const { pages, answers } = this.matter;
    const isLast = this.page === pages.length - 1;
    this.state = isLast ? 'asked' : 'told';
    this.say(pages[this.page]);
    if (isLast) {
      this.answers.classList.remove('is-given');
      this.buttons.forEach((button, i) => {
        button.classList.remove('is-chosen');
        button.querySelector('.face').textContent = [answers.yes, answers.no][i];
      });
      showStakes(this.answers, this.request);
      this.missing = null;
      this.showChoice();
    }
    this.show({ next: !isLast, answers: isLast, start: false });
    if (isLast) this.fitButtons();
  }

  // The note is narrower than the bubble in the hall, and prices grow with the kingdom.
  fitButtons() {
    this.buttons.forEach((button) => {
      const face = button.querySelector('.face');
      if (face.scrollWidth > face.clientWidth) button.classList.add('is-tight');
    });
  }

  // As in the hall: what cannot be paid cannot be promised, and one line says why.
  showChoice() {
    const [missing = ''] = courtScales.missingFor(this.request);
    if (missing === this.missing) return;
    this.missing = missing;
    this.buttons[0].setAttribute('aria-disabled', String(missing !== ''));
    this.whyNot.textContent = missing && REALM_WORDS.blocked[missing];
    this.whyNot.hidden = missing === '';
  }

  // A tap somewhere, the space bar or Enter. Returns whether it was meant for whoever is speaking.
  goOn() {
    if (!this.isOpen) return false;
    if (this.state === 'given') this.untilReply = 0;
    if (this.state !== 'told' || this.since < MATTER_TIMES.page) return true;
    this.page += 1;
    sound.play('button', { volume: 0.25 });
    this.resized(() => this.showPage());
    return true;
  }

  // The keys of the hall. Returns whether the key was meant for the question.
  pressKey(event) {
    const { key, repeat } = event;
    if (!this.isActive || event.ctrlKey || event.altKey || event.metaKey) return false;
    const isOnwards = [' ', 'Enter', 'ArrowRight'].includes(key);
    if (!this.isOpen) {
      if (key === 'Enter' && !repeat) this.room.press(' ');
      return key === 'Enter';
    }
    const answer = ANSWER_KEYS[key.toLowerCase()];
    if (isOnwards) {
      event.preventDefault();
      if (!repeat) this.goOn();
    } else if (answer && !repeat && this.state === 'asked') this.buttons[answer === 'accept' ? 0 : 1].click();
    return isOnwards || Boolean(answer);
  }

  answer(accepted) {
    if (this.state !== 'asked' || this.since < SECONDS_BEFORE_ANSWER) return;
    if (accepted && this.missing) {
      sound.play('refuse', { volume: 0.2 });
      if (!wantsLessMotion.matches) this.whyNot.animate({ translate: ['0', '-1.5%', '1.5%', '-1%', '0'] }, 300);
      return;
    }
    this.state = 'given';
    this.accepted = accepted;
    this.untilReply = MATTER_TIMES.reply;
    this.answers.classList.add('is-given');
    this.buttons[accepted ? 0 : 1].classList.add('is-chosen');
    sound.answer(accepted);
    this.matters.answer(this.request, accepted, this.room.rewardSpot);
  }

  // The last words, and what the round is like now. Whoever has never played here hears the usual rules as well.
  showReply(accepted) {
    const { room, matter } = this;
    const { words, round } = accepted ? matter.yes : matter.no;
    const prize = round.wins && this.matters.prizeOf(round.wins, this.request);
    room.setRound({ ...round, ...(prize && { wins: { ...round.wins, amount: prize } }) });
    this.state = 'ready';
    this.say(words);
    const rules = room.paidOn === 0 ? `${room.rules} ` : '';
    this.show({ round: `${rules}${wordsOfRound(round, prize && `${prize} ${round.wins.good}`)}`.trim() });
    this.startButton.firstElementChild.textContent = room.startLabel;
    room.noteTime = room.time;
  }

  begin() {
    if (!this.isActive) return;
    this.matters.begin();
    this.talkLeft = 0;
    this.room.sendCallerAway();
  }

  // Lets the note grow or shrink softly, as the bubble in the hall does.
  resized(change) {
    const { note } = this.room;
    const before = note.offsetHeight;
    change();
    const after = note.offsetHeight;
    if (!wantsLessMotion.matches && before !== after) note.animate([{ height: `${before}px` }, { height: `${after}px` }], RESIZE);
  }

  update(delta) {
    if (!this.isActive) return;
    this.since += delta;
    this.talkLeft -= delta;
    this.speaker.isTalking = this.talkLeft > 0;
    if (this.state === 'asked') this.showChoice();
    if (this.state !== 'given') return;
    this.untilReply -= delta;
    if (this.untilReply <= 0) this.resized(() => this.showReply(this.accepted));
  }
}
