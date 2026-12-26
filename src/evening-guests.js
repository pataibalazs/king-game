// Everybody who was before the king today, small at the foot of the night window: bright after a yes, in the shade after a no.
const EVENING_GAP = 3; // squares between two guests
const EVENING_HAIR = 1; // so many squares of the tallest one may stand over the row, there is room below the button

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

// How large one square may be so that everybody fits, is decided in style.css.
function showEveningGuests(row, guests) {
  const figures = guests.map(eveningFigure);
  const widths = figures.map(({ width }) => width);
  const heights = figures.map(({ height }) => height);
  const gaps = EVENING_GAP * Math.max(0, guests.length - 1);
  const wholeWidth = widths.reduce((sum, width) => sum + width, gaps);
  const tallest = Math.max(1, ...heights) - EVENING_HAIR;
  row.style.setProperty('--gap', EVENING_GAP);
  row.style.setProperty('--row-width', wholeWidth);
  row.style.setProperty('--row-height', tallest);
  row.replaceChildren(...figures);
  row.hidden = guests.length === 0;
}

const namesOf = (guests) => guests.map(({ name }) => name).join(', ');

// Whoever took what the king could not refuse is neither happy nor unhappy. The news tell about it.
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

function eveningMood(guests) {
  const answered = guests.filter(hadAnAnswer);
  const happy = answered.filter(({ accepted }) => accepted).length;
  const others = answered.length - happy;
  if (answered.length === 0) return '';
  if (others === 0) return 'Everybody went home happy.';
  if (happy === 0) return 'Nobody went home happy.';
  return `${happy} went home happy, ${others} did not.`;
}
