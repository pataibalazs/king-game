// The room of the deals, behind the button at the foot of the hall. Every deal that runs has a paper on the board: with whom,
// since when, how often it brings something and how much, and a red button that ends it, see quests/missions.js. The papers
// scroll, the secretary below them always stays in sight.
Object.assign(BACKGROUND, { deals: { 'music-night': 0.2, hall: 0.12 } }); // what can be heard there, see sound.js

const DEAL_BUST = { width: 28, height: 23, headRow: SPRITE.footY - 29, floorRow: SPRITE.footY + 1 };
const HEAD_BELOW = ['doctor-downside']; // he floats head down
const TALLER_BY = { 'professor-oops': 6 }; // squares
const DEAL_SCROLL_STEP = 120; // pixels for one arrow key
const EVERY_EVENING = 'every evening';

const SECRETARY_WORDS = {
  none: 'No deals today, Your Majesty. I have sorted the pins by size.',
  one: 'One deal, Your Majesty. Even we can keep an eye on that.',
  some: (count) => `${count} deals, Your Majesty. I have read the small print. You should not.`,
  many: (count) => `${count} deals, Your Majesty! We need a larger board. Or a smaller yes.`,
  ended: (name) => `${name} knows it already, Your Majesty. I can hear the footsteps.`,
};
const MANY_DEALS = 5;

const signedAmount = (amount) => (amount > 0 ? `+${amount}` : `\u2212${Math.abs(amount)}`);

function secretaryWords(count) {
  if (count === 0) return SECRETARY_WORDS.none;
  if (count === 1) return SECRETARY_WORDS.one;
  if (count < MANY_DEALS) return SECRETARY_WORDS.some(count);
  return SECRETARY_WORDS.many(count);
}

// How many evenings of it are over.
function eveningsBehind({ id, evenings, isOpen, lived = 0 }) {
  return isOpen ? lived : MISSIONS[id].evenings - evenings;
}

function eveningsAhead({ evenings, isOpen }) {
  if (isOpen) return 'until you end it';
  return evenings === 1 ? '1 more evening' : `${evenings} more evenings`;
}

// Head and shoulders of somebody, turned towards the words beside the picture.
function dealBust({ id, look }) {
  const { legs, body, head } = personSprite(look, STANDING, false, 1);
  const whole = blankSprite();
  [legs, body, head].forEach((part) => whole.stamp(part));
  const { headRow, floorRow } = DEAL_BUST;
  const firstRow = HEAD_BELOW.includes(id) ? floorRow - DEAL_BUST.height : headRow - (TALLER_BY[id] ?? 0);
  const firstColumn = SPRITE.footX - DEAL_BUST.width / 2;
  const bust = new PixelLayer(DEAL_BUST.width, DEAL_BUST.height);
  bust.stamp(whole, -firstColumn, -firstRow);
  bust.canvas.className = 'deal-bust';
  bust.canvas.setAttribute('aria-hidden', 'true');
  return bust.canvas;
}

function dealChanges(change) {
  const entries = Object.entries(change).filter(([, amount]) => amount !== 0);
  if (entries.length === 0) return ['nothing'];
  return entries.map(([key, amount]) => {
    const part = document.createElement('span');
    const name = document.createElement('span');
    part.className = amount < 0 ? 'deal-change is-loss' : 'deal-change';
    part.innerHTML = iconPicture(key);
    name.className = 'only-for-readers';
    name.textContent = ` ${key}`;
    part.append(signedAmount(amount), name);
    return part;
  });
}

// What it does on one evening: [label, change] for every kind of evening that it has.
function dealEvenings(deal) {
  const { nights, goodNight, badNight, diary, friends = 0 } = deal;
  if (diary) return [[friends === 1 ? '1 friend sends' : `${friends} friends send`, { gold: friends * JOURNEY.goldOfFriend }]];
  if (nights === undefined) return [['Each time', partOfEvening(deal)]];
  return [['A good one', goodNight], ['A bad one', badNight]];
}

// The lines on a paper: [label, parts].
function dealLines(deal, today) {
  const { atOnce = {}, isSecret, soFar } = deal;
  const since = Math.max(1, today - eveningsBehind(deal));
  const lines = [[`Since day ${since}`, [eveningsAhead(deal)]], ['Result', [EVERY_EVENING]]];
  if (isSecret) lines.push(['Each time', ['we will see tonight']]);
  else dealEvenings(deal).forEach(([label, change]) => lines.push([label, dealChanges(change)]));
  if (!isEmptyChange(atOnce)) lines.push(['At once', dealChanges(atOnce)]);
  if (soFar) lines.push(['So far', dealChanges(sumOfMission(deal))]);
  return lines;
}

class DealsPlace extends Place {
  constructor(tools) {
    super('deals', tools);
    this.board = this.add('div', 'deal-board');
    this.board.tabIndex = 0;
    this.board.setAttribute('role', 'region');
    this.board.setAttribute('aria-label', 'The board with the deals');
    this.list = document.createElement('ul');
    this.list.className = 'deal-list';
    this.empty = document.createElement('p');
    this.empty.className = 'deal-paper deal-empty';
    this.empty.textContent = 'Nothing is running. Some guests start things that go on for days. Then a paper hangs here, with what it brings and what it costs.';
    this.board.append(this.list, this.empty);
    this.words = this.add('p', 'secretary-words');
    this.words.setAttribute('aria-live', 'polite');
    this.pictures = null; // drawn when the king comes for the first time
  }

  get deals() {
    return this.game.audience.effects.missions;
  }

  enter() {
    this.pictures ??= { room: drawDealRoom(), awake: drawSecretary(false), blinking: drawSecretary(true) };
    this.time = 0;
    this.board.scrollTop = 0;
    this.write();
    this.words.textContent = secretaryWords(this.deals.length);
  }

  write() {
    const papers = this.deals.map((deal) => this.paperOf(deal));
    this.list.replaceChildren(...papers);
    this.empty.hidden = papers.length > 0;
  }

  paperOf(deal) {
    const { id, isSecret, isStopping } = deal;
    const { name, look } = this.game.audience.personOf(id);
    const { title } = deal.title && !isSecret ? deal : MISSIONS[id];
    const paper = document.createElement('li');
    const head = document.createElement('header');
    const heading = document.createElement('h3');
    const owner = document.createElement('p');
    const names = document.createElement('div');
    const table = document.createElement('dl');
    paper.className = isStopping ? 'deal-paper is-ended' : 'deal-paper';
    heading.textContent = title;
    owner.textContent = `with ${name}`;
    names.append(heading, owner);
    head.append(dealBust({ id, look }), names);
    dealLines(deal, this.game.day).forEach(([label, parts]) => {
      const term = document.createElement('dt');
      const value = document.createElement('dd');
      term.textContent = label;
      value.append(...parts);
      table.append(term, value);
    });
    paper.append(head, table, this.endButton(deal, title));
    return paper;
  }

  endButton({ id, isStopping }, title) {
    const button = document.createElement('button');
    const face = document.createElement('span');
    button.type = 'button';
    button.className = 'answer refuse deal-end';
    button.disabled = isStopping === true;
    button.setAttribute('aria-label', isStopping ? `${title} is over` : `End the deal: ${title}`);
    face.className = 'face';
    face.textContent = isStopping ? 'Over. An angry visit is coming' : 'End the deal';
    button.append(face);
    button.addEventListener('click', () => this.end(id));
    return button;
  }

  end(id) {
    const { name } = this.game.audience.personOf(id);
    this.game.stopMission(id);
    sound.play('refuse', { volume: 0.3 });
    this.write();
    this.words.textContent = SECRETARY_WORDS.ended(name);
    this.board.focus({ preventScroll: true });
  }

  hold(key, isPressed) {
    if (!isPressed || document.activeElement === this.board) return; // then the browser scrolls by itself
    if (key === 'ArrowDown') this.board.scrollBy({ top: DEAL_SCROLL_STEP });
    if (key === 'ArrowUp') this.board.scrollBy({ top: -DEAL_SCROLL_STEP });
  }

  draw() {
    const { room, awake, blinking } = this.pictures;
    const isBlinking = this.time % SECRETARY.blinkEvery > SECRETARY.blinkEvery - SECRETARY.blinkSeconds;
    this.painter.stamp(room, 0, -CEILING_HEIGHT);
    this.painter.stamp(isBlinking ? blinking : awake, 0, -CEILING_HEIGHT);
  }
}

// The button at the foot of the hall, with the number of deals that run.
class DealsButton {
  constructor(button, places) {
    Object.assign(this, { button, places });
    this.shownCount = null;
    this.button.innerHTML = `${pictureOf(drawIcon('deals'))}<span>Deals</span>`;
    this.button.addEventListener('click', () => places.go('deals'));
  }

  showCount() {
    const count = this.places.game.audience.effects.missions.length;
    if (count === this.shownCount) return;
    this.shownCount = count;
    this.button.dataset.count = count > 0 ? count : '';
    this.button.setAttribute('aria-label', count > 0 ? `Deals, ${count} running` : 'Deals');
  }
}
