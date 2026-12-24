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

class DaySummary {
  constructor(root) {
    this.root = root;
    this.title = root.querySelector('h2');
    this.list = root.querySelector('.summary-list');
    this.announcer = document.getElementById('announcer');
    const sky = nightSkyAddress();
    root.style.backgroundImage = `url(${sky})`;
    this.newsList = root.querySelector('.news');
    this.mood = root.querySelector('.summary-mood');
    this.guestRow = root.querySelector('.summary-guests');
    this.button = root.querySelector('#next-day');
    this.secondsToButton = 0; // from opening the window until the button is there
    this.moment = document.createElement('p');
    this.running = document.createElement('p');
    this.verdict = document.createElement('p');
    this.verdict.className = 'verdict';
    this.moment.className = 'moment';
    this.running.className = 'running';
    this.newsList.before(this.verdict, this.moment);
    this.newsList.after(this.running);
    this.counters = [];
    this.time = 0;
    this.addTwinkles();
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

  // Each result is { key, label, amount, difference }, each guest { name, look, accepted }, news are short sentences.
  // For the rest see evening() in outcome.js.
  open(day, results, guests, news, { moment, supper, isTrouble, tales = [], verdict, moodLine } = {}) {
    const { firstRow, rowGap, counting, newsGap } = SUMMARY_TIMES;
    const newsStart = firstRow + results.length * rowGap + counting;
    const others = news.filter((text) => text !== moodLine);
    const usualNews = supper && (isTrouble || !moment) ? [supper] : moment ? [] : others.slice(-1);
    const lastNews = moodLine ? [moodLine, ...usualNews] : usualNews;
    const parts = [verdict && this.verdict, moment && this.moment, ...lastNews, tales.length > 0 && this.running].filter(Boolean);
    const startOf = (part) => newsStart + parts.indexOf(part) * newsGap;
    this.time = 0;
    this.counters = [];
    const title = `Day ${day} is over`;
    const items = results.map((result, i) => this.createItem(result, firstRow + i * rowGap));
    const spokenResults = results.map(({ label, amount }) => `${label}: ${shortAmount(amount)}`);
    this.title.textContent = title;
    this.list.replaceChildren(...items);
    this.newsList.replaceChildren(...lastNews.map((text) => this.createNews(text, startOf(text))));
    this.showVerdict(verdict, startOf(this.verdict));
    this.showMoment(moment, startOf(this.moment));
    this.showRunning(tales, startOf(this.running));
    const lastStart = newsStart + parts.length * newsGap;
    const mood = eveningMood(guests);
    this.root.style.setProperty('--last', lastStart);
    this.secondsToButton = wantsLessMotion.matches ? LEAST_SECONDS_TO_BUTTON : lastStart;
    this.mood.textContent = mood;
    showEveningGuests(this.guestRow, guests);
    this.guestRow.setAttribute('aria-label', eveningGuestsText(guests));
    this.announcer.textContent = `${title}. ${mood} ${spokenResults.join(', ')}. ${verdict?.text ?? ''} ${news.join(' ')}`;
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
    this.moment.hidden = !moment;
    if (!moment) return;
    const { name, text, look } = moment;
    this.moment.innerHTML = `${look ? pictureOf(drawGiver(look)) : ''}<b></b><span></span>`;
    this.moment.querySelector('b').textContent = `Today's best moment: ${name}`;
    this.moment.querySelector('span').textContent = text;
    this.moment.style.setProperty('--start', start);
  }

  showRunning(tales, start) {
    const more = tales.length - STORIES_SHOWN;
    this.running.hidden = tales.length === 0;
    writeInto(this.running, tales.slice(0, STORIES_SHOWN).map((tale) => `<span>${tale.title}${chapterSquares(tale)}</span>`).join('') + (more > 0 ? `<span>and ${more} more</span>` : ''));
    this.running.style.setProperty('--start', start);
  }

  createNews(text, start) {
    const item = document.createElement('li');
    item.textContent = text;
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
    change.className = `change ${this.changeKind(difference)}`;
    change.textContent = this.changeText(difference);
    item.append(name, total, change);
    return item;
  }

  changeKind(difference) {
    if (difference > 0) return 'is-more';
    if (difference < 0) return 'is-less';
    return 'is-same';
  }

  changeText(difference) {
    const size = eveningAmount(Math.abs(difference));
    if (difference > 0) return `+${size}`;
    if (difference < 0) return `\u2212${size}`;
    return '0';
  }

  close() {
    this.root.classList.remove('is-open');
  }
}
