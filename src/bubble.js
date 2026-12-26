// The speech bubble: name ribbon, words that appear letter by letter, two answers.
const LETTERS_PER_SECOND = 42; // without a voice; with one the words take as long as the babble
const SLOWEST_LETTERS = 32;
const FASTEST_LETTERS = 75;
const VOICE_DELAY = 0.2; // seconds after the bubble starts to open
const MARK_SECONDS = 0.45; // a hen, a lute or a bell is heard before the voice
const RESIZE = { duration: 240, easing: 'cubic-bezier(.2, .8, .3, 1)' };
const LONGEST_REASON_LINE = 48; // letters; a longer reason takes two lines
const RANK_EMBLEMS = { noble: 'crown', church: 'faith', court: 'note' };

// When a yes brings what it brings, see promiseOf() in quests/effects.js.
function promiseText({ evenings, isUnsure = false }) {
  if (isUnsure) return 'this evening we will know';
  if (evenings === null) return 'every day';
  return evenings === 1 ? 'this evening' : `for ${evenings} days`;
}

class SpeechBubble {
  constructor(root) {
    this.root = root;
    this.name = root.querySelector('.name-text');
    this.emblem = root.querySelector('.emblem');
    this.wordsElement = root.querySelector('.words');
    this.answers = root.querySelector('.answers');
    this.acceptButton = root.querySelector('.accept');
    this.refuseButton = root.querySelector('.refuse');
    this.flirtButton = root.querySelector('.flirt');
    this.whyNot = root.querySelector('.why-not');
    this.comesLater = root.querySelector('.comes-later');
    this.counter = new PieceCounter(root.querySelector('.pieces'), (accepted) => (accepted ? this.acceptButton : this.refuseButton).click());
    this.announcer = document.getElementById('announcer');
    this.visitor = null;
    this.letters = []; // one element for each letter
    this.letterCount = 0;
    this.lettersPerSecond = LETTERS_PER_SECOND;
    this.waitLeft = 0; // seconds until somebody starts to talk
    this.whatIsNext = null; // what happens when the wait is over
  }

  ask(visitor) {
    const { request } = visitor;
    const hasMark = sound.isMarkHeard(request.mark);
    const delay = VOICE_DELAY + (hasMark ? MARK_SECONDS : 0);
    this.visitor = visitor;
    this.name.textContent = request.name;
    this.showRank(request.rank);
    this.answers.hidden = false;
    this.flirtButton.hidden = !request.flirt;
    this.comesLater.hidden = true;
    this.counter.close();
    this.answers.classList.remove('is-given');
    this.answers.querySelectorAll('.is-chosen').forEach((button) => button.classList.remove('is-chosen'));
    sound.play('panel', { volume: 0.4 });
    if (hasMark) sound.play(request.mark, { volume: 0.4, delay: 0.1 });
    this.say(request.words, 'ask', delay);
    this.root.classList.add('is-open');
  }

  // The next question of somebody who has several.
  askNext(words) {
    this.resized(() => this.say(words, 'ask', VOICE_DELAY));
  }

  // After the yes to a seller: a field for the number, and the same two buttons.
  askHowMany(sells, most) {
    this.resized(() => {
      this.say(sells.ask, 'ask', 0);
      this.counter.open(sells, most);
    });
    this.counter.takeFocus();
  }

  get isCounting() {
    return this.counter.isOpen;
  }

  // A whole number from 1 on, or null while there is none in the field.
  get count() {
    return this.counter.count;
  }

  pointAtCount() {
    sound.play('refuse', { volume: 0.2 });
    this.counter.takeFocus();
  }

  // What the king can answer, and one line that says why something is not possible, or ''.
  showChoice({ canAccept, canRefuse, whyNot }) {
    this.acceptButton.setAttribute('aria-disabled', String(!canAccept));
    this.refuseButton.setAttribute('aria-disabled', String(!canRefuse));
    this.whyNot.textContent = whyNot;
    this.whyNot.hidden = whyNot === '';
    this.whyNot.classList.toggle('has-two-lines', whyNot.length > LONGEST_REASON_LINE); // see motion.css
    if (whyNot) this.announcer.textContent += ` ${whyNot}`;
  }

  // Somebody has pressed a button that does nothing now: the reason shakes its head.
  pointAtReason() {
    sound.play('refuse', { volume: 0.2 });
    if (wantsLessMotion.matches) return;
    this.whyNot.animate({ translate: ['0', '-1.5%', '1.5%', '-1%', '0'] }, 300);
  }

  showRank(rank = 'common') {
    const emblemName = RANK_EMBLEMS[rank];
    this.root.dataset.rank = rank;
    this.emblem.innerHTML = emblemName ? pixelSvg(emblemName) : '';
  }

  // The chosen button stays down while the king nods, then come the last words, and a small line when something comes later.
  reply(accepted, delay, promise = null, pressed = accepted) {
    const { request } = this.visitor;
    const answerButton = pressed ? this.acceptButton : this.refuseButton;
    const chosen = request.isFlirt ? this.flirtButton : answerButton;
    const mood = accepted || request.isFlirt ? 'happy' : 'sad';
    this.visitor.isTalking = false;
    this.answers.classList.add('is-given');
    chosen.classList.add('is-chosen');
    this.waitLeft = delay;
    this.whatIsNext = () => this.resized(() => {
      this.answers.hidden = true;
      this.counter.close();
      this.whyNot.hidden = true;
      this.say(accepted ? request.thanks : request.sorry, mood, 0);
      if (promise) this.showPromise(promise);
    });
  }

  // One more thought after the thanks.
  sayMore(words) {
    this.resized(() => {
      this.comesLater.hidden = true;
      this.say(words, 'happy', 0);
    });
  }

  // Which goods, as small pictures, and when. Never how many.
  showPromise(promise) {
    const { keys } = promise;
    const when = document.createElement('span');
    when.textContent = promiseText(promise);
    const icons = keys.map(iconPicture);
    this.comesLater.innerHTML = icons.join('');
    this.comesLater.append(when);
    this.comesLater.hidden = false;
    this.announcer.textContent += ` ${keys.join(', ')} ${when.textContent}.`;
  }

  // Changes what is inside, and lets the bubble grow or shrink softly.
  resized(change) {
    const before = this.root.offsetHeight;
    change();
    const after = this.root.offsetHeight;
    if (wantsLessMotion.matches || before === after) return;
    this.root.animate([{ height: `${before}px` }, { height: `${after}px` }], RESIZE);
  }

  // mood: ask | happy | sad
  say(words, mood, delay) {
    const { name, voice, tone, volume } = this.visitor.request;
    const seconds = sound.say(voice, mood, delay, tone, volume);
    const wantedSpeed = seconds ? words.replaceAll(' ', '').length / seconds : LETTERS_PER_SECOND;
    this.lettersPerSecond = clamp(wantedSpeed, SLOWEST_LETTERS, FASTEST_LETTERS);
    this.letterCount = 0;
    this.placeLetters(words);
    this.announcer.textContent = `${name}: ${words}`;
    this.waitLeft = delay;
    this.whatIsNext = () => { this.visitor.isTalking = true; };
  }

  // All letters are there from the start but invisible, so the bubble keeps its size while the words appear.
  placeLetters(words) {
    const wordElements = words.split(' ').map((word) => {
      const element = document.createElement('span');
      element.className = 'word';
      element.append(...[...word].map((letter) => {
        const letterElement = document.createElement('span');
        letterElement.className = 'letter';
        letterElement.textContent = letter;
        return letterElement;
      }));
      return element;
    });
    this.letters = wordElements.flatMap((element) => [...element.children]);
    this.wordsElement.replaceChildren(...wordElements.flatMap((element) => [element, ' ']));
  }

  close() {
    this.root.classList.remove('is-open');
    this.visitor.isTalking = false;
    this.visitor = null;
    this.whatIsNext = null;
  }

  update(delta) {
    if (!this.visitor) return;
    this.waitLeft -= delta;
    if (this.waitLeft > 0) return;
    if (this.whatIsNext) {
      const next = this.whatIsNext;
      this.whatIsNext = null;
      next();
      return;
    }
    this.showLetters(delta);
  }

  showLetters(delta) {
    if (this.letterCount >= this.letters.length) return;
    const before = Math.floor(this.letterCount);
    this.letterCount = Math.min(this.letters.length, this.letterCount + delta * this.lettersPerSecond);
    this.letters.slice(before, Math.floor(this.letterCount)).forEach((letter) => letter.classList.add('is-said'));
    if (this.letterCount === this.letters.length) this.visitor.isTalking = false;
  }
}
