// The news of the evening: after the last guest one card for every bigger decision of the day, one after the other. On it are
// the guest, what the town says, and what the decision has changed. The last card has everything that guests have brought this
// evening, see quests/effects.js. After it every deal has a card with a picture, which the king can switch off, see
// deals/pictures.js. The results of the day come after them, see summary.js.
const CARD_TIMES = { counting: 0.6, firstNumber: 0.3, numberGap: 0.12 }; // seconds; nobody has to wait for them
const ARRIVALS_TITLE = 'What came in this evening';
const MOST_ARRIVALS = 5; // rows; the others share the last one

// How long somebody goes on with it. Nothing for the last time.
function eveningsText(evenings) {
  if (evenings === undefined) return 'every day';
  if (evenings === 0) return '';
  return evenings === 1 ? '1 more day' : `${evenings} more days`;
}

// The title of a deal on the edge of its picture, and how long it still runs. Nothing about that when it happens only once.
function dealTitle({ title, evenings, isOnce }) {
  const line = document.createElement('p');
  const name = document.createElement('b');
  const until = document.createElement('small');
  line.className = 'deal-title';
  name.textContent = title;
  const howLong = evenings === 0 ? 'the last time' : eveningsText(evenings);
  until.textContent = isOnce ? '' : howLong;
  line.append(name, until);
  return line;
}

// Everybody who has no row of his own, as one: { name, changes }
function sharedArrival(others) {
  const all = others.flatMap(({ changes }) => changes);
  const items = STOCK_ITEMS.filter(({ key }) => all.some((change) => change.key === key));
  const changes = items.map(({ key, label }) => {
    const ofKey = all.filter((change) => change.key === key);
    const difference = ofKey.reduce((sum, change) => sum + change.difference, 0);
    return { key, label, difference };
  });
  return { name: `${others.length} others`, changes, evenings: 0 };
}

function arrivalRows(arrivals) {
  if (arrivals.length <= MOST_ARRIVALS) return arrivals;
  const shown = arrivals.slice(0, MOST_ARRIVALS - 1);
  const others = arrivals.slice(MOST_ARRIVALS - 1);
  return [...shown, sharedArrival(others)];
}

class NewsCards {
  constructor(root) {
    this.root = root;
    this.title = root.querySelector('h2');
    this.guest = root.querySelector('.news-guest');
    this.words = root.querySelector('.news-words');
    this.changes = root.querySelector('.news-changes');
    this.arrivals = root.querySelector('.news-arrivals');
    this.dots = root.querySelector('.news-dots');
    this.nextButton = root.querySelector('#next-news');
    this.skipButton = root.querySelector('#skip-news');
    this.hideButton = root.querySelector('#hide-deal');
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

  // cards: [{ name, look, accepted, words, changes: [{ key, label, difference }] }], at least one. One of them can have
  // "arrivals" instead of a guest, see cardOfArrivals() in game.js, and some have a "deal", see cardsOfDeals(). The sky is that of the results.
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
    const { name, words, changes, arrivals, deal } = this.current;
    const isFirst = this.index === 0;
    const items = changes.map((change, i) => this.createChange(change, i));
    const spokenChanges = changes.map(({ label, difference }) => `${label} ${changeText(difference)}`);
    const spokenTitle = isFirst ? `${this.title.textContent}. ` : '';
    this.root.classList.toggle('has-arrivals', Boolean(arrivals));
    const canHide = Boolean(deal) && !deal.isOnce;
    this.root.classList.toggle('has-deal', Boolean(deal));
    this.root.classList.toggle('can-hide', canHide);
    this.hideButton.hidden = !canHide;
    this.guest.hidden = Boolean(arrivals);
    this.changes.hidden = Boolean(arrivals);
    this.arrivals.hidden = !arrivals;
    if (items.length === 0) this.counters = [];
    if (arrivals) this.showArrivals(arrivals);
    else if (deal) this.showDeal(deal);
    else this.showGuest(this.current);
    this.showWords(words);
    this.changes.replaceChildren(...items);
    this.showDots();
    this.skipButton.classList.toggle('is-gone', this.isLast); // there is nothing left to skip
    this.time = 0;
    this.countUp();
    const speaker = deal ? `${deal.title}, ${name}` : name;
    const spokenName = speaker ? `${speaker}. ` : '';
    const spokenArrivals = arrivals ? this.arrivals.innerText : '';
    this.announcer.textContent = `${spokenTitle}${spokenName}${words} ${spokenChanges.join(', ')}${spokenArrivals}`;
    sound.play('news', { volume: 0.4 });
  }

  // How large one square may be is decided in news-cards.css.
  showGuest(card) {
    const figure = eveningFigure(card);
    this.guest.style.setProperty('--row-width', figure.width);
    this.guest.style.setProperty('--row-height', figure.height);
    this.guest.replaceChildren(figure);
  }

  showDeal(deal) {
    const picture = dealPicture(deal);
    this.guest.style.setProperty('--row-width', picture.width);
    this.guest.style.setProperty('--row-height', picture.height);
    this.guest.replaceChildren(picture, dealTitle(deal));
  }

  showArrivals(arrivals) {
    const rows = arrivalRows(arrivals);
    const items = rows.map((arrival, i) => this.createArrival(arrival, i));
    this.arrivals.replaceChildren(...items);
  }

  createArrival(arrival, index) {
    const { name, look, changes, evenings } = arrival;
    const item = document.createElement('li');
    const who = document.createElement('span');
    const what = document.createElement('span');
    const until = document.createElement('small');
    const face = document.createElement('span');
    face.className = 'arrival-guest';
    if (look) face.append(eveningFigure(arrival));
    who.className = 'arrival-name';
    who.textContent = name;
    what.className = 'arrival-goods';
    changes.forEach((change) => what.append(this.createArrivalNumber(change)));
    until.textContent = eveningsText(evenings);
    item.style.setProperty('--start', index * CARD_TIMES.numberGap);
    item.append(face, who, what, until);
    return item;
  }

  createArrivalNumber({ key, label, difference }) {
    const good = document.createElement('span');
    const number = document.createElement('b');
    good.innerHTML = iconPicture(key);
    good.title = label;
    number.className = `change ${changeKind(difference)}`;
    number.textContent = changeText(difference);
    good.append(number);
    return good;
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
