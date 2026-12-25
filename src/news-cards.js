// The news of the evening: after the last guest one card for every bigger decision of the day, one after the other. On it are
// the guest, what the town says, and what the decision has changed. The results of the day come after them, see summary.js.
const CARD_TIMES = { counting: 0.6, firstNumber: 0.3, numberGap: 0.12 }; // seconds; nobody has to wait for them

class NewsCards {
  constructor(root) {
    this.root = root;
    this.title = root.querySelector('h2');
    this.guest = root.querySelector('.news-guest');
    this.words = root.querySelector('.news-words');
    this.changes = root.querySelector('.news-changes');
    this.dots = root.querySelector('.news-dots');
    this.nextButton = root.querySelector('#next-news');
    this.skipButton = root.querySelector('#skip-news');
    this.announcer = document.getElementById('announcer');
    this.moon = document.createElement('i');
    this.moon.className = 'moon';
    root.prepend(this.moon);
    this.cards = [];
    this.index = 0;
    this.counters = [];
    this.time = 0;
  }

  get current() {
    return this.cards[this.index];
  }

  get isLast() {
    return this.index === this.cards.length - 1;
  }

  // cards: [{ name, look, accepted, words, changes: [{ key, label, difference }] }], at least one. The sky is that of the results.
  open(day, cards, { sky, moon }) {
    this.cards = cards;
    this.index = 0;
    this.title.textContent = `Day ${day} is over`;
    this.root.style.backgroundImage = `url(${sky})`;
    this.moon.style.backgroundImage = `url(${moon})`;
    this.root.classList.remove('is-leaving');
    this.root.classList.add('is-open');
    this.showCard();
    this.takeFocus();
  }

  showNext() {
    this.index += 1;
    this.showCard();
  }

  // Everything on a card is made anew, so it also moves in anew.
  showCard() {
    const { name, words, changes } = this.current;
    const isFirst = this.index === 0;
    const items = changes.map((change, i) => this.createChange(change, i));
    const spokenChanges = changes.map(({ label, difference }) => `${label} ${changeText(difference)}`);
    const spokenTitle = isFirst ? `${this.title.textContent}. ` : '';
    this.showGuest(this.current);
    this.showWords(words);
    this.changes.replaceChildren(...items);
    this.showDots();
    this.skipButton.classList.toggle('is-gone', this.isLast); // there is nothing left to skip
    this.time = 0;
    this.countUp();
    this.announcer.textContent = `${spokenTitle}${name}. ${words} ${spokenChanges.join(', ')}`;
    sound.play('news', { volume: 0.4 });
  }

  // How large one square may be is decided in news-cards.css.
  showGuest(card) {
    const figure = eveningFigure(card);
    this.guest.style.setProperty('--row-width', figure.width);
    this.guest.style.setProperty('--row-height', figure.height);
    this.guest.replaceChildren(figure);
  }

  showWords(words) {
    const line = document.createElement('span');
    line.textContent = words;
    this.words.replaceChildren(line);
  }

  createChange({ key, label, difference }, index) {
    const item = document.createElement('li');
    const number = document.createElement('b');
    const start = CARD_TIMES.firstNumber + index * CARD_TIMES.numberGap;
    const longest = changeText(difference).length;
    item.innerHTML = iconPicture(key);
    item.title = label;
    item.style.setProperty('--start', start);
    number.className = `change ${changeKind(difference)}`;
    number.style.minWidth = `${longest}ch`; // the others stay in place
    item.append(number);
    if (index === 0) this.counters = [];
    this.counters.push({ number, difference, start });
    return item;
  }

  // One dot for every card. A single card needs none.
  showDots() {
    const dots = this.cards.map((card, i) => {
      const dot = document.createElement('i');
      dot.className = i <= this.index ? 'is-done' : '';
      return dot;
    });
    this.dots.replaceChildren(...dots);
    this.dots.hidden = this.cards.length === 1;
  }

  // The numbers grow from nothing to what they are.
  countUp() {
    this.counters.forEach(({ number, difference, start }) => {
      const share = wantsLessMotion.matches ? 1 : slowDown(shareOf(this.time, start, CARD_TIMES.counting));
      const shown = Math.round(difference * share);
      number.textContent = changeText(shown);
    });
  }

  update(delta) {
    const isOpen = this.root.classList.contains('is-open');
    if (!isOpen) return;
    this.time += delta;
    this.countUp();
  }

  // So the space bar and Enter go on.
  takeFocus() {
    this.nextButton.focus({ preventScroll: true });
  }

  // The results open in the same place, so the card stays behind them until they are there.
  close() {
    this.root.classList.remove('is-open');
    this.root.classList.add('is-leaving');
  }
}
