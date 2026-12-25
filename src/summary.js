// The night window at the end of a day: what the kingdom has now, how much it changed since the morning, what the town makes of
// it tonight, the best moment of the day, and the stories that go on.
const SUMMARY_TIMES = { firstRow: 0.4, rowGap: 0.16, counting: 0.6, newsGap: 0.35 }; // seconds
const LEAST_SECONDS_TO_BUTTON = 0.6;
const TWINKLING_STARS = 9;
const LONGEST_AMOUNT = 99999; // more than that is written short, or a rich kingdom does not fit on a phone

function eveningAmount(amount) {
  const isShort = amount > LONGEST_AMOUNT || amount < 0; // shortAmount() also writes the right minus
  return isShort ? shortAmount(amount) : String(amount);
}
const STORIES_SHOWN = 3;

function changeKind(difference) {
  if (difference > 0) return 'is-more';
  if (difference < 0) return 'is-less';
  return 'is-same';
}

function changeText(difference) {
  const size = eveningAmount(Math.abs(difference));
  if (difference > 0) return `+${size}`;
  if (difference < 0) return `\u2212${size}`;
  return '0';
}

class DaySummary {
  constructor(root) {
    this.root = root;
    this.title = root.querySelector('h2');
    this.list = root.querySelector('.summary-list');
    this.announcer = document.getElementById('announcer');
    this.newsList = root.querySelector('.news');
    this.guestRow = root.querySelector('.summary-guests');
    this.button = root.querySelector('#next-day');
    this.secondsToButton = 0; // from opening the window until the button is there
    this.lookBack = document.createElement('div');
    this.moment = document.createElement('p');
    this.running = document.createElement('p');
    this.verdict = document.createElement('p');
    this.verdict.className = 'verdict';
    this.lookBack.className = 'look-back';
    this.lookBack.append(this.moment);
    this.moment.className = 'moment';
    this.running.className = 'running';
    this.newsList.before(this.verdict, this.lookBack);
    this.newsList.after(this.running);
    this.counters = [];
    this.time = 0;
    this.addTwinkles();
    this.moon = document.createElement('i');
    this.moon.className = 'moon';
    root.prepend(this.moon);
    this.showSky();
  }

  showSky(sky = nightSkyAddress(), moon = moonAddress()) {
    this.sky = { sky, moon };
    this.root.style.backgroundImage = `url(${sky})`;
    this.moon.style.backgroundImage = `url(${moon})`;
  }

  // A few of the bright stars in drawStars() go out for a moment now and then.
  addTwinkles() {
    const stars = Array.from({ length: STAR_COUNT }, (_, i) => ({
      x: Math.floor(noiseAt(i, 1) * SKY_SIZE.width), y: Math.floor(noiseAt(i, 2) * 44), isBright: noiseAt(i, 3) > 0.6,
    }));
    const isBehindText = ({ x, y }) => x > TEXT_AREA.left && x < TEXT_AREA.right && y > TEXT_AREA.top;
    const chosen = stars.filter((star) => star.isBright && !isBehindText(star)).slice(0, TWINKLING_STARS);
    this.root.prepend(...chosen.map(({ x, y }, i) => {
      const twinkle = document.createElement('i');
      twinkle.className = 'twinkle';
      twinkle.style.left = `${(x / SKY_SIZE.width) * 100}%`;
      twinkle.style.top = `${(y / SKY_SIZE.height) * 100}%`;
      twinkle.style.animationDelay = `${-(i * 1.3)}s`;
      return twinkle;
    }));
  }

  // Each result is { key, label, amount, difference }, each guest { name, look, accepted, isForced }, news are short sentences.
  // For the rest see evening() in outcome.js.
  open(day, results, guests, news = [], { moment = null, verdict = null, tales = [], tellers = new Map() } = {}) {
    const { firstRow, rowGap, counting, newsGap } = SUMMARY_TIMES;
    const newsStart = firstRow + results.length * rowGap + counting;
    const parts = [verdict && this.verdict, moment && this.moment, ...news, tales.length > 0 && this.running].filter(Boolean);
    const startOf = (part) => newsStart + parts.indexOf(part) * newsGap;
    this.time = 0;
    this.counters = [];
    const title = `Day ${day} is over`;
    const items = results.map((result, i) => this.createItem(result, firstRow + i * rowGap));
    const spokenResults = results.map(({ label, amount }) => `${label}: ${shortAmount(amount)}`);
    this.title.textContent = title;
    this.list.replaceChildren(...items);
    this.newsList.replaceChildren(...news.map((text) => this.createNews(text, startOf(text), tellers.get(text))));
    this.showVerdict(verdict, startOf(this.verdict));
    this.showMoment(moment, startOf(this.moment));
    this.lookBack.hidden = !moment;
    this.showRunning(tales, startOf(this.running));
    const lastStart = newsStart + parts.length * newsGap;
    this.root.style.setProperty('--last', lastStart);
    this.secondsToButton = wantsLessMotion.matches ? LEAST_SECONDS_TO_BUTTON : lastStart;
    showEveningGuests(this.guestRow, answersOfDay.complete(guests));
    this.guestRow.setAttribute('aria-label', eveningGuestsText(guests));
    this.announcer.textContent = `${title}. ${spokenResults.join(', ')}. ${verdict?.text ?? ''} ${news.map((text) => (tellers.has(text) ? `${tellers.get(text)}: ${text}` : text)).join(' ')}`;
    sound.summary(results.length);
    if (parts.length > 0) sound.play('news', { volume: 0.4, delay: newsStart });
    this.root.classList.add('is-open');
    this.takeFocus();
  }

  // So the space bar and Enter go on to the next day.
  takeFocus() {
    this.button.focus({ preventScroll: true });
  }

  // How the town feels, and what comes of it in this night.
  showVerdict(verdict, start) {
    this.verdict.hidden = !verdict;
    if (!verdict) return;
    const { kind, text, goods } = verdict;
    this.verdict.className = `verdict is-${kind}`;
    this.verdict.innerHTML = `<span></span>${goodsList(goods)}`;
    this.verdict.firstElementChild.textContent = text;
    this.verdict.style.setProperty('--start', start);
  }

  // Who it was, with a picture, and what the town tells about it.
  showMoment(moment, start) {
    const element = this.moment;
    element.hidden = !moment;
    if (!moment) return;
    const { name, text, look } = moment;
    element.innerHTML = `${look ? pictureOf(drawGiver(look)) : ''}<span class="look-back-top"><b></b></span><span class="look-back-text"></span>`;
    element.querySelector('b').textContent = `Best moment: ${name}`;
    element.querySelector('.look-back-text').textContent = text;
    element.style.setProperty('--start', start);
  }

  showRunning(tales, start) {
    const more = tales.length - STORIES_SHOWN;
    this.running.hidden = tales.length === 0;
    writeInto(this.running, tales.slice(0, STORIES_SHOWN).map((tale) => `<span>${tale.title}${chapterSquares(tale)}</span>`).join('') + (more > 0 ? `<span>and ${more} more</span>` : ''));
    this.running.style.setProperty('--start', start);
  }

  // "who" is the guest that the line is about.
  createNews(text, start, who) {
    const item = document.createElement('li');
    const name = document.createElement('b');
    name.textContent = `${who}: `;
    item.append(...(who ? [name] : []), text);
    item.style.setProperty('--start', start);
    return item;
  }

  // The amounts count from the morning's number to the present one.
  update(delta) {
    if (this.counters.length === 0) return;
    this.time += delta;
    this.counters.forEach(({ total, from, to, start }) => {
      const share = wantsLessMotion.matches ? 1 : slowDown(shareOf(this.time, start, SUMMARY_TIMES.counting));
      const shown = Math.round(from + (to - from) * share);
      this.writeAmount(total, shown);
    });
    const end = this.counters[this.counters.length - 1].start + SUMMARY_TIMES.counting;
    if (this.time > end) this.counters = [];
  }

  // Debts are red here, too.
  writeAmount(element, amount) {
    element.textContent = eveningAmount(amount);
    element.classList.toggle('is-below', amount < 0);
  }

  createItem({ key, label, amount, difference }, start) {
    const item = document.createElement('li');
    const name = document.createElement('span');
    const total = document.createElement('b');
    const change = document.createElement('span');
    item.innerHTML = iconPicture(key);
    name.className = 'what';
    name.textContent = label;
    const before = amount - difference;
    const longest = Math.max(eveningAmount(before).length, eveningAmount(amount).length);
    this.writeAmount(total, before);
    total.style.minWidth = `${longest}ch`; // the columns stay in place
    this.counters.push({ total, from: before, to: amount, start });
    item.style.setProperty('--start', start);
    change.className = `change ${changeKind(difference)}`;
    change.textContent = changeText(difference);
    item.append(name, total, change);
    return item;
  }

  close() {
    this.root.classList.remove('is-open');
  }
}
