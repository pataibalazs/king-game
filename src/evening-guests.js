// Everybody who was before the king today, small at the foot of the night window: bright after a yes, in the shade after a no.
// Under each of them stands what his answer has moved, and an hourglass when something may still come of it.
const EVENING_GAP = 3; // squares between two guests
const MOVES_SHOWN = 2; // the others are less important

// A whole figure that stands still. Whoever has got a yes smiles.
function eveningFigure({ look, accepted }) {
  const pose = { ...STANDING, smiling: accepted };
  const { legs, body, head } = personSprite(look, pose, false, 1);
  const whole = blankSprite();
  [legs, body, head].forEach((part) => whole.stamp(part));
  forgetDrawings(look);
  const canvas = trimmedToFloor(whole);
  canvas.className = accepted ? '' : 'is-refused';
  canvas.style.setProperty('--wide', canvas.width);
  return canvas;
}

const HOURGLASS = ['wwwwwww', '.y...y.', '.yssgy.', '..ysy..', '...s...', '..y.y..', '.y.s.y.', '.ysssy.', 'wwwwwww'];
let hourglassPicture = null;
function drawHourglass() {
  if (!hourglassPicture) {
    const { wood, white, gold } = PALETTE;
    const layer = new PixelLayer(9, 11);
    layer.outlined((part) => part.map(HOURGLASS, { w: wood[4], y: white[3], s: gold[3], g: gold[4] }, 1, 1));
    hourglassPicture = pictureOf(layer);
  }
  return hourglassPicture;
}

// The figure, and what stands under it.
function eveningGuest(guest) {
  const place = document.createElement('span');
  const standing = document.createElement('span');
  const moves = document.createElement('span');
  const { moved = {}, isOpen = false } = guest;
  place.className = 'evening-guest';
  moves.className = 'evening-moves';
  moves.innerHTML = goodsList(strongestMoves(moved).slice(0, MOVES_SHOWN));
  standing.className = 'evening-figure';
  const figure = eveningFigure(guest);
  standing.append(figure);
  place.style.setProperty('--wide', figure.width);
  if (isOpen) standing.insertAdjacentHTML('beforeend', `<span class="evening-open">${drawHourglass()}</span>`);
  place.append(standing, moves);
  return place;
}

// How large one square may be so that everybody fits, is decided in outcome.css.
function showEveningGuests(row, guests) {
  const places = guests.map(eveningGuest);
  const figures = places.map((place) => place.querySelector('canvas'));
  const wholeWidth = figures.reduce((sum, { width }) => sum + width, EVENING_GAP * Math.max(0, guests.length - 1));
  row.style.setProperty('--gap', EVENING_GAP);
  row.style.setProperty('--count', Math.max(1, guests.length));
  row.style.setProperty('--row-width', wholeWidth);
  row.style.setProperty('--widest', Math.max(1, ...figures.map(({ width }) => width)));
  row.style.setProperty('--row-height', Math.max(1, ...figures.map(({ height }) => height)));
  row.replaceChildren(...places);
  row.hidden = guests.length === 0;
}

const namesOf = (guests) => guests.map(({ name }) => name).join(', ');

// Whoever took what the king could not refuse has not got an answer. The news tell about it.
const hadAnAnswer = ({ isForced }) => !isForced;

// For those who cannot see the row.
function eveningGuestsText(guests) {
  const answered = guests.filter(hadAnAnswer);
  const forced = guests.filter(({ isForced }) => isForced);
  const happy = answered.filter(({ accepted }) => accepted);
  const others = answered.filter(({ accepted }) => !accepted);
  const parts = [];
  if (happy.length > 0) parts.push(`They got a yes: ${namesOf(happy)}.`);
  if (others.length > 0) parts.push(`They got a no: ${namesOf(others)}.`);
  if (forced.length > 0) parts.push(`The king had no choice: ${namesOf(forced)}.`);
  return parts.join(' ');
}

// ---- what an answer was worth, in gold of a hamlet. In a few people one smile is as much as three of a hundred.
const MOVE_PRICES = { gold: 1, bread: 4, wood: 4, people: 8 };
const SMILE_PRICE = 5;
const MOST_POINTS_OF_A_SMILE = 3;

function weightOfMove(key, difference) {
  if (key === 'happiness') return difference * Math.min(MOST_POINTS_OF_A_SMILE, 100 / Math.max(1, court.amountOf('people'))) * SMILE_PRICE;
  return (difference * (MOVE_PRICES[key] ?? 0)) / court.size;
}

const weightOfMoves = (moved) => Object.entries(moved).reduce((sum, [key, difference]) => sum + weightOfMove(key, difference), 0);

// [{ key, difference }], the most important one first.
function strongestMoves(moved) {
  const weightOf = ({ key, difference }) => Math.abs(weightOfMove(key, difference));
  return Object.entries(moved).filter(([, difference]) => difference !== 0).map(([key, difference]) => ({ key, difference })).sort((one, other) => weightOf(other) - weightOf(one));
}

// Remembers what every answer of the day has moved.
class AnswersOfDay {
  constructor() {
    const isMoves = (value) => isObject(value) && Object.values(value).every(Number.isInteger);
    this.example = { day: wholeFrom(0), list: [{ id: '', moved: isMoves, isOpen: false }] };
    this.day = 0;
    this.list = []; // of today, in the same order as game.today: { id, moved: { gold: -40 }, isOpen: something may still come of it }
  }

  begin(day) {
    if (this.day === day) return;
    Object.assign(this, { day, list: [] });
  }

  answered(request, accepted, differences) {
    const { id } = request;
    const later = request.court?.later[accepted ? 'yes' : 'no'] ?? [];
    const isStory = Boolean(kingdom.game.outcome?.tales.read(request, accepted)?.isGoingOn);
    const isOpen = later.length > 0 || isStory || Boolean(accepted && request.errand);
    this.begin(kingdom.day);
    this.list.push({ id, moved: Object.fromEntries(differences.map(({ key, difference }) => [key, difference])), isOpen });
  }

  // Whether the list tells of the same answers as the game. In a day that an older version has begun it does not.
  get isWhole() {
    const { today, day } = kingdom.game;
    return this.day === day && today.length === this.list.length && today.every(({ id }, i) => this.list[i].id === id);
  }

  // The guests of the evening, with what they have moved.
  complete(guests) {
    if (!kingdom.isReady || !this.isWhole || guests.length !== this.list.length) return guests;
    return guests.map((guest, i) => ({ ...this.list[i], ...guest }));
  }

  // The day was set by hand, see moveDays() in kingdom.js.
  moved(difference) {
    this.day = Math.max(0, this.day + difference);
  }

  pack() {
    const { day, list } = this;
    return { day, list };
  }

  unpack({ day, list }) {
    Object.assign(this, { day, list });
  }
}
const answersOfDay = kingdom.add('answers-of-day', new AnswersOfDay());
