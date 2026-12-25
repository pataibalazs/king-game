// What the king sees of his way to the seventh chair: the plate under the day, the window that tells him what he is here for,
// and the one of a morning with everything that came of his answers.
const PLATE_TIMES = { check: 0.4, praise: 3.2 }; // seconds: how often the numbers are looked at, and how long after an answer a liar is spoken of

const courtPlate = {
  root: null,
  untilCheck: 0,
  praiseLeft: 0,
  shown: '',

  start() {
    this.root = document.createElement('button');
    this.root.type = 'button';
    this.root.id = 'court-plate';
    this.root.className = 'court-plate';
    this.root.setAttribute('aria-haspopup', 'dialog');
    this.root.innerHTML = '<b class="plate-title"></b><span class="plate-bar"><i></i></span><span class="plate-need"></span>';
    this.root.addEventListener('click', () => roundTable.open());
    document.getElementById('day').after(this.root);
    this.show();
  },

  show() {
    if (!this.root) return;
    const { title, share, need, isPacking } = this.read();
    const text = `${title}|${share}|${need}|${isPacking}`;
    if (text === this.shown) return;
    const isNewTitle = this.shown !== '' && !this.shown.startsWith(`${title}|`);
    this.shown = text;
    this.root.querySelector('.plate-title').textContent = title;
    this.root.querySelector('.plate-need').textContent = need;
    this.root.querySelector('i').style.width = `${Math.round(share * 100)}%`;
    this.root.classList.toggle('is-packing', isPacking);
    this.root.classList.toggle('is-ready', share >= 1);
    this.root.title = 'The way to the Round Table';
    this.root.setAttribute('aria-label', `${title}. ${need}. Open the Round Table`);
    if (isNewTitle && !wantsLessMotion.matches) this.root.animate([{ transform: 'scale(1.25)' }, { transform: 'scale(1)' }], { duration: 500, easing: SPRING });
  },

  // One line for what counts most at the moment.
  read() {
    const { title, needs, isPacking, graceLeft, isSeated, trial } = court;
    if (isPacking) return { title, share: Math.min(1, court.mood / MOOD.saved), need: graceLeft === 1 ? 'Last day!' : `${graceLeft} days left!`, isPacking };
    if (isSeated) return { title: 'Seventh chair', share: 1, need: `King ${romanOf(court.kings)}`, isPacking };
    if (!needs) return { title, share: Math.min(1, court.hands / HANDS_NEEDED), need: `${court.hands} of ${HANDS_NEEDED} hands`, isPacking };
    if (trial) return { title, share: 1, need: 'A ruler comes', isPacking };
    const { people, mood, gold } = needs;
    if (people.isDone && !mood.isDone) return { title, share: mood.now / mood.goal, need: `${shortAmount(mood.now)}/${mood.goal} happy`, isPacking };
    if (people.isDone && !gold.isDone) return { title, share: Math.max(0, gold.now / gold.goal), need: `${shortAmount(gold.now)}/${gold.goal} gold`, isPacking };
    return { title, share: Math.min(1, people.now / people.goal), need: people.isDone ? 'Wait for tonight' : `${shortAmount(people.now)}/${people.goal} people`, isPacking };
  },

  // Somebody has lied, and the king has seen it.
  praise(count) {
    this.praiseLeft = PLATE_TIMES.praise;
    this.praised = count;
  },

  update(delta) {
    this.untilCheck -= delta;
    if (this.untilCheck <= 0) {
      this.untilCheck = PLATE_TIMES.check;
      this.show();
    }
    if (this.praiseLeft <= 0) return;
    this.praiseLeft -= delta;
    if (this.praiseLeft > 0) return;
    sound.play('liar', { volume: 0.5 });
    kingdom.places.announce(this.praised === 1 ? 'That was a lie, and you saw it!' : `That was a lie! Your ${ordinalOf(this.praised)} one.`);
  },
};

const ordinalOf = (number) => {
  const ending = number % 100 > 10 && number % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][number % 10] ?? 'th';
  return `${number}${ending}`;
};
const ROMAN = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
const romanOf = (number) => ROMAN.reduce(([left, text], [value, letters]) => {
  const count = Math.floor(left / value);
  return [left - count * value, text + letters.repeat(count)];
}, [number, ''])[1];

const courtWindows = {
  // Once in every kingdom: what the king is here for.
  begin() {
    const sheet = new KingdomWindow({ id: 'court-begin', title: 'The seventh chair', close: 'I want that chair!', className: 'court-window court-begin' });
    const people = court.amountOf('people');
    const isNew = people <= COURT_RANKS[0].people;
    const home = isNew ? `First your commune must become a village. That takes ${COURT_RANKS[0].people} people, most of them happy, and ${COURT_RANKS[0].gold} gold for a gate.`
      : `Your kingdom has ${people} people already, but at the table it still counts as a commune. Show them what you can do!`;
    sheet.mustChoose = true;
    sheet.body.innerHTML = `<div class="begin-table">${TABLE_RULERS.map(({ id }, i) => `${i === 3 ? '<span class="empty-chair"></span>' : ''}${pictureOf(roundTable.drawRuler(id, { mood: 'calm' }))}`).join('')}</div>
      <p>Six rulers sit at the Round Table. The seventh chair is empty. <b>You want to sit there.</b></p><p class="begin-home"></p>
      <p>Then come a town, a city and a capital, and the six rulers vote. The sign under the day always shows what is missing.</p>
      <p>And listen well: <b>not everybody tells you the truth.</b></p>`;
    sheet.body.querySelector('.empty-chair').innerHTML = pictureOf(drawEmptyChair());
    sheet.body.querySelector('.begin-home').textContent = home;
    sheet.body.append(this.button('I want that chair!', () => sheet.close()));
    sheet.onClose = () => {
      court.hasBegun = true;
      sheet.dialog.remove();
    };
    sheet.open();
    return sheet;
  },

  button(label, action) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer accept court-onwards';
    button.innerHTML = '<span class="face"></span>';
    button.firstElementChild.textContent = label;
    button.addEventListener('click', action);
    return button;
  },

  // Who the king has answered some days ago, and what became of it.
  tellNews({ news }) {
    const sheet = new KingdomWindow({ id: 'court-news', title: 'What became of it', close: 'Onwards', className: 'court-window court-news' });
    const list = document.createElement('ul');
    news.forEach(({ id, name, look, text, change }, i) => {
      const item = document.createElement('li');
      const known = kingdom.game.outcome.lookOf({ id, look }) ?? (isSpecial({ id }) ? specials.requestOf({ id })?.look : null);
      const goods = Object.entries(change).filter(([, difference]) => difference !== 0).map(([key, difference]) => ({ key, difference }));
      item.innerHTML = `<span class="news-face">${known ? pictureOf(drawGiver(known)) : ''}</span><div><b></b><p></p></div><p class="goods-list">${goodsList(goods)}</p>`;
      item.querySelector('b').textContent = name;
      item.querySelector('div p').textContent = text;
      item.style.setProperty('--turn', i);
      list.append(item);
    });
    sheet.body.append(list, this.button('Onwards', () => sheet.close()));
    sheet.onClose = () => sheet.dialog.remove();
    sheet.open();
    sound.play('scroll', { volume: 0.3 });
    sound.play('fate', { volume: 0.4, delay: 0.1 });
    return sheet;
  },
};

// The chair that nobody sits on, for the first window.
function drawEmptyChair() {
  const layer = new PixelLayer(26, 26);
  const { gold, red } = PALETTE;
  layer.outlined((part) => {
    part.rect(6, 3, 14, 17, gold[2]);
    part.rect(6, 3, 14, 1, gold[4]);
    part.rect(8, 5, 10, 11, red[2]);
    part.rect(8, 5, 10, 1, red[3]);
    part.rect(12, 1, 2, 3, gold[4]);
    part.rect(4, 14, 3, 7, gold[3]);
    part.rect(19, 14, 3, 7, gold[1]);
    part.rect(6, 17, 14, 4, red[3]);
    part.rect(6, 21, 2, 4, gold[1]);
    part.rect(18, 21, 2, 4, gold[1]);
  });
  return layer;
}
