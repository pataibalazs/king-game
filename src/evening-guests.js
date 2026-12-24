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

// ---- what the king may regret
const REGRET = { least: 55, memory: 60 }; // what an answer must have cost at least, and how many answers are remembered until something comes of them
const REGRET_LINES = {
  gold: [
    'The chest sounds different now. More echo.',
    'The coins went out in a row. Not one looked back.',
    'The treasurer wrote the number very small. It did not help.',
    'That gold had just learned its way around the chest.',
    'Somewhere somebody is counting your gold, and humming.',
    'The mouse in the chest has a room of her own now.',
  ],
  bread: [
    'The baker looked at the shelf, and then at you.',
    'Tonight there is soup, and little to dip in it.',
    'The pantry is very tidy now. That is no good sign.',
    'Even the crumbs have left. They had heard something.',
    'The mice held a meeting. They think of moving.',
  ],
  wood: [
    'The stove would like to know what it did wrong.',
    'The wood shed is a nice, large room now.',
    'The carpenter sharpened his saw today. For nothing.',
    'Tonight people warm their hands on each other.',
    'The squirrels would lend you some. They want it back, though.',
  ],
  people: [
    'Some windows stay dark tonight.',
    'They took the good wheelbarrow along, too.',
    'The school has more chairs than children now.',
    'A hat still hangs on their fence. Nobody comes back for it.',
    'The postman walked up to the door, and turned around.',
  ],
  happiness: [
    'People still greet you. They use fewer words.',
    'Nobody whistled at the well this evening.',
    'Somebody drew you on a wall. The ears are very large.',
    'There is a new song about you. It is short.',
    'Even the geese walked past you without a sound.',
    'At supper nobody told the joke about the goat.',
  ],
};

// Remembers what every answer of the day has moved, and which older answer it was that came home in the morning.
class AnswersOfDay {
  constructor() {
    const isMoves = (value) => isObject(value) && Object.values(value).every(Number.isInteger);
    this.example = {
      day: wholeFrom(0), list: [{ id: '', moved: isMoves, isOpen: false, mayHelp: false }],
      open: [{ id: '', day: wholeFrom(1), accepted: false }], late: [{ id: '', name: '', look: {}, moved: isMoves, day: wholeFrom(1), accepted: false }],
    };
    this.day = 0;
    this.list = []; // of today, in the same order as game.today: { id, moved: { gold: -40 }, isOpen, mayHelp }
    this.open = []; // answers of which something may still come: { id, day, accepted }
    this.late = []; // what came of older answers this morning: { id, name, look, moved, day, accepted }
  }

  begin(day) {
    if (this.day === day) return;
    Object.assign(this, { day, list: [], late: [] });
  }

  answered(request, accepted, differences) {
    const { id } = request;
    const later = request.court?.later[accepted ? 'yes' : 'no'] ?? [];
    const isStory = Boolean(kingdom.game.outcome?.tales.read(request, accepted)?.isGoingOn);
    const isOpen = later.length > 0 || isStory || Boolean(accepted && request.errand);
    this.begin(kingdom.day);
    this.list.push({ id, moved: Object.fromEntries(differences.map(({ key, difference }) => [key, difference])), isOpen, mayHelp: later.some(({ change }) => Object.values(change).some((amount) => amount > 0)) });
    if (later.length > 0) this.open = [...this.open, { id, day: kingdom.day, accepted }].slice(-REGRET.memory);
  }

  // The report of this morning, see Court.night() in rank.js.
  morning(day) {
    this.begin(day);
    const { report } = court;
    if (report?.day !== day) return;
    this.late = report.news.flatMap(({ id, name, look, change }) => {
      const answer = this.open.findLast((other) => other.id === id && other.day < day);
      if (!answer) return [];
      this.open = this.open.filter((other) => other !== answer);
      return [{ id, name, look: look ?? {}, moved: { ...change }, day: answer.day, accepted: answer.accepted }];
    });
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

  // The answer that has cost the most, or null when none has really hurt: { name, look, text, goods }. As long as something
  // good may still come of it nobody has to be sorry.
  get regret() {
    const { today, day, audience } = kingdom.game;
    const ofToday = this.isWhole ? this.list.map((entry, i) => ({ ...entry, isForced: today[i].isForced, name: today[i].name, look: today[i].look })) : [];
    const sorry = [...ofToday.filter(({ isForced, mayHelp }) => !isForced && !mayHelp), ...(this.day === day ? this.late : [])];
    const [worst] = sorry.map((entry) => ({ ...entry, cost: -weightOfMoves(entry.moved) })).filter(({ cost }) => cost >= REGRET.least).sort((one, other) => other.cost - one.cost);
    if (!worst) return null;
    const losses = strongestMoves(worst.moved).filter(({ difference }) => difference < 0);
    const lines = REGRET_LINES[losses[0].key];
    const isLate = 'day' in worst;
    const name = worst.name ?? audience.personOf(worst.id)?.name;
    if (!name) return null;
    const when = isLate ? ` You said ${worst.accepted ? 'yes' : 'no'} to it on day ${worst.day}.` : '';
    return { name, look: kingdom.game.outcome.lookOf({ id: worst.id, look: worst.look ?? {} }) ?? audience.personOf(worst.id)?.look ?? null, text: `${lines[(day + losses.length + worst.id.length) % lines.length]}${when}`, goods: losses.slice(0, MOVES_SHOWN) };
  }

  // The day was set by hand, see moveDays() in kingdom.js.
  moved(difference) {
    const later = (answer) => ({ ...answer, day: Math.max(1, answer.day + difference) });
    Object.assign(this, { day: Math.max(0, this.day + difference), open: this.open.map(later), late: this.late.map(later) });
  }

  pack() {
    const { day, list, open, late } = this;
    return { day, list, open, late };
  }

  unpack(saved) {
    Object.assign(this, saved);
  }
}
const answersOfDay = kingdom.add('answers-of-day', new AnswersOfDay());
