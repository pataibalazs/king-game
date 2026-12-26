// What the player does in the hall: the two answers, the news and the way to the next day, their keys, and a tap that skips waiting.
const ANSWER_KEYS = { a: 'accept', d: 'refuse', f: 'flirt' };
// The buttons need a calm moment before a press: what comes sooner is the rest of a double click, or a tap to go on.
const SECONDS_BETWEEN_PRESSES = 0.4;
const SECONDS_BEFORE_ANSWER = 0.6; // about how long the two buttons need to spring up, see motion.css
const TYPING_PLACES = 'input, textarea, select, [contenteditable]';
const PRESSED_PLACES = 'button, a, dialog, label, input, textarea, select'; // a tap there belongs to them

class HallInput {
  constructor(stage, { game, places, newsCards, summary }) {
    this.stage = stage;
    this.game = game;
    this.places = places;
    this.newsCards = newsCards;
    this.summary = summary;
    this.acceptButton = stage.querySelector('#accept');
    this.refuseButton = stage.querySelector('#refuse');
    this.flirtButton = stage.querySelector('#flirt'); // only there for some guests
    this.nextDayButton = stage.querySelector('#next-day');
    this.nextNewsButton = stage.querySelector('#next-news');
    this.skipNewsButton = stage.querySelector('#skip-news');
    this.hideDealButton = stage.querySelector('#hide-deal');
    this.lastPress = -Infinity;
    this.isTooSoon = false; // the press that is just being handled
    this.listen();
    this.askFirst = () => false; // true when something else has to be settled before the night, see account.js
  }

  listen() {
    this.stage.addEventListener('click', (event) => this.notePress(event), { capture: true }); // before the buttons hear it
    this.acceptButton.addEventListener('click', () => this.answer(true));
    this.refuseButton.addEventListener('click', () => this.answer(false));
    this.flirtButton.addEventListener('click', () => this.flirt());
    this.nextDayButton.addEventListener('click', () => this.goToSleep());
    this.nextNewsButton.addEventListener('click', () => this.readOn());
    this.skipNewsButton.addEventListener('click', () => this.skipNews());
    this.hideDealButton.addEventListener('click', () => this.hideDeal());
    this.stage.addEventListener('click', (event) => this.tap(event));
    document.addEventListener('keydown', (event) => this.pressKey(event));
    const afterWindow = () => this.focusEvening();
    this.stage.addEventListener('close', afterWindow, { capture: true }); // a window closes, "close" does not bubble
  }

  notePress({ target }) {
    const isCounting = target.closest('.pieces') !== null; // plus and minus may be pressed fast, and the answer right after them
    if (isCounting) return;
    const now = performance.now() / 1000;
    const sinceLast = now - this.lastPress;
    this.isTooSoon = sinceLast < SECONDS_BETWEEN_PRESSES;
    this.lastPress = now;
  }

  // Nothing lies over the hall and the king is not on his way.
  get isInHall() {
    const { places } = this;
    const isWindowOpen = document.querySelector('dialog[open]') !== null;
    return !places.isAway && !places.veil.isActive && !isWindowOpen;
  }

  get canAnswer() {
    const isReady = this.game.stateTime >= SECONDS_BEFORE_ANSWER;
    return !this.isTooSoon && isReady;
  }

  answer(accepted) {
    if (this.canAnswer) this.game.answer(accepted);
  }

  flirt() {
    if (this.canAnswer) this.game.flirt();
  }

  goToSleep() {
    const isReady = this.game.stateTime >= this.summary.secondsToButton;
    if (this.isTooSoon || !isReady || this.askFirst()) return;
    this.game.goToSleep();
  }

  // The first card needs a calm moment, too: the tap that comes with it was still for the last guest.
  get canReadOn() {
    const isReady = this.game.stateTime >= SECONDS_BEFORE_ANSWER;
    return !this.isTooSoon && isReady;
  }

  readOn() {
    if (this.canReadOn) this.game.nextNews();
  }

  skipNews() {
    if (this.canReadOn) this.game.skipNews();
  }

  hideDeal() {
    if (!this.canReadOn) return;
    this.game.hideDeal();
    this.focusEvening(); // the button is gone on the next card
  }

  // Somebody who taps again and again goes on too, only the second half of a double click on an answer does not count.
  tap({ target }) {
    const isElsewhere = target.closest(PRESSED_PLACES) !== null;
    const isDoubleClick = this.game.state === 'reacting' && this.game.stateTime < SECONDS_BETWEEN_PRESSES;
    if (isElsewhere || isDoubleClick || !this.isInHall) return;
    if (this.game.state === 'news') this.readOn();
    else this.game.hurry();
  }

  pressKey(event) {
    const { key, target, repeat } = event;
    const isButtonKey = key === ' ' || key === 'Enter';
    const isTyping = target.closest?.(TYPING_PLACES);
    const isShortcut = event.ctrlKey || event.altKey || event.metaKey;
    if (isTyping || isShortcut || !this.isInHall) return;
    if (repeat) {
      if (isButtonKey) event.preventDefault(); // a key that is held down presses a button only once
      return;
    }
    if (isButtonKey) this.pressEveningButton(event);
    else if (key === 'Escape') this.leaveNews();
    else this.pressAnswer(key);
  }

  // The same as a click on the button.
  pressAnswer(key) {
    const name = ANSWER_KEYS[key.toLowerCase()];
    if (!name || this.game.state !== 'asking') return;
    const button = { accept: this.acceptButton, refuse: this.refuseButton, flirt: this.flirtButton }[name];
    if (!button.hidden) button.click();
  }

  // A button with the focus hears the key itself.
  pressEveningButton(event) {
    const isForButton = event.target.closest?.('button, a');
    const button = { news: this.nextNewsButton, summary: this.nextDayButton }[this.game.state];
    if (isForButton || !button) return;
    event.preventDefault();
    button.click();
  }

  leaveNews() {
    if (this.game.state === 'news') this.skipNewsButton.click();
  }

  // When a window was open in the evening, the focus went back to the button that had opened it.
  focusEvening() {
    if (this.game.state === 'news') this.newsCards.takeFocus();
    if (this.game.state === 'summary') this.summary.takeFocus();
  }
}
