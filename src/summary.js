// The night window at the end of a day: what the kingdom has now, how much it changed since the morning, the best moment of
// the day, and the stories that go on.
const SUMMARY_TIMES = { firstRow: 0.4, rowGap: 0.16, counting: 0.6, newsGap: 0.35 }; // seconds
const TWINKLING_STARS = 9;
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
    this.moment = document.createElement('p');
    this.running = document.createElement('p');
    this.moment.className = 'moment';
    this.running.className = 'running';
    this.newsList.before(this.moment);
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

  // Each result is { key, label, amount, difference }, news are short sentences. For the rest see evening() in outcome.js.
  open(day, results, news, { moment, supper, tales }) {
    const { firstRow, rowGap, counting, newsGap } = SUMMARY_TIMES;
    const newsStart = firstRow + results.length * rowGap + counting;
    const lastNews = supper ? [supper] : moment ? [] : news.slice(-2);
    const parts = [moment && this.moment, ...lastNews, tales.length > 0 && this.running].filter(Boolean);
    const startOf = (part) => newsStart + parts.indexOf(part) * newsGap;
    this.time = 0;
    this.counters = [];
    const title = `Day ${day} is over`;
    const items = results.map((result, i) => this.createItem(result, firstRow + i * rowGap));
    const spokenResults = results.map(({ label, amount }) => `${label}: ${amount}`);
    this.title.textContent = title;
    this.list.replaceChildren(...items);
    this.newsList.replaceChildren(...lastNews.map((text) => this.createNews(text, startOf(text))));
    this.showMoment(moment, startOf(this.moment));
    this.showRunning(tales, startOf(this.running));
    this.root.style.setProperty('--last', newsStart + parts.length * newsGap);
    this.announcer.textContent = `${title}. ${spokenResults.join(', ')}. ${news.join(' ')}`;
    sound.summary(results.length);
    if (parts.length > 0) sound.play('news', { volume: 0.4, delay: newsStart });
    this.root.classList.add('is-open');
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
    this.running.innerHTML = tales.slice(0, STORIES_SHOWN).map((tale) => `<span>${tale.title}${chapterSquares(tale)}</span>`).join('') + (more > 0 ? `<span>and ${more} more</span>` : '');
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
      total.textContent = Math.round(from + (to - from) * share);
    });
    const end = this.counters[this.counters.length - 1].start + SUMMARY_TIMES.counting;
    if (this.time > end) this.counters = [];
  }

  createItem({ key, label, amount, difference }, start) {
    const item = document.createElement('li');
    const name = document.createElement('span');
    const total = document.createElement('b');
    const change = document.createElement('span');
    item.innerHTML = iconPicture(key);
    name.className = 'what';
    name.textContent = label;
    total.textContent = amount - difference;
    total.style.minWidth = `${Math.max(String(amount).length, String(amount - difference).length)}ch`; // the columns stay in place
    this.counters.push({ total, from: amount - difference, to: amount, start });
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
    return difference === 0 ? '0' : signed(difference);
  }

  close() {
    this.root.classList.remove('is-open');
  }
}
