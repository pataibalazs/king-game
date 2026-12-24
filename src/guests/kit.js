// The kit for our own guests. They work like those in cast/ and quests/: addCharacter() draws them, the guest book plans
// their visits. Here everything about one guest stands in one place: the drawing, the first request, the later visits
// and the voice.
const LATER_GUESTS = new Set(); // the ids of everybody in this folder
const GUEST_NEEDS = {}; // id -> the fact that must have happened before somebody comes, like 'harbour-open'
const GUEST_LEADS = {}; // id -> one entry for every visit (or null) with what a line of a story cannot say, see introduce() in audience.js

// Which places of a day somebody can have, see quests/roles.js: whoever adds something lasting, the odd ones with little at
// stake, everyday people with a small wish, and the real decisions.
const LITTLE_AT_STAKE = { odd: 4.4, plain: 4.6 }; // goods on an average visit
function roleOfVisits(type, visits) {
  if (visits.some(({ effect }) => effect)) return 'lasting';
  const amounts = visits.flatMap(({ change }) => Object.values(change ?? {})).map(Math.abs);
  const average = amounts.reduce((sum, amount) => sum + amount, 0) / visits.length;
  if (average >= LITTLE_AT_STAKE[type]) return 'trade';
  return type === 'odd' ? 'funny' : 'villager';
}

// "voice" as in cast-voices.js. "story" has the lines of quests/stories.js, only without the id:
//   type | days until the next visit | plain or odd | chance | gift | lasting effect
//   words | thanks | sorry | change | gift | lasting effect          (one line for every later visit)
// "leads" has more for each visit: another look, an errand, news, a fact, the words on the buttons ("answers").
function addGuest(group, { voice, needs, story, leads, ...character }) {
  addCharacter(group, character);
  const { id } = CAST.at(-1);
  const [head, ...visits] = story.trim().split('\n').map((line) => line.split('|').map((cell) => cell.trim()));
  const [kind, days, type, chance, gift = '', effect = ''] = head;
  const later = visits.map(([words, thanks, sorry, change, laterGift = '', laterEffect = '']) => (
    { words, thanks, sorry, change: parseChange(change), gift: laterGift, effect: laterEffect }));
  STORIES[id] = { kind, days: Number(days), type, chance, gift, effect, later };
  LATER_GUESTS.add(id);
  CAST_VOICES[id] = voice;
  Object.assign(GUEST_ROLES, { [id]: roleOfVisits(type, [{ change: character.change, effect }, ...later]) });
  if (GUEST_ROLES[id] === 'lasting') LASTING_SIZES[id] = 'small';
  if (needs) GUEST_NEEDS[id] = needs;
  if (leads) GUEST_LEADS[id] = leads;
}

// ---- help for drawing. The grid of a person: x 0-11 is the body, y 0 the top of the head, y 23 the floor (18 for a child),
// x grows towards the side the person looks at. The hand is at x 12, y 15 (13 for a child).
const GUEST_HAND = { x: 12, y: 15 };
const GUEST_CHILD_HAND = { x: 12, y: 13 };

// A brush for an item in the same grid that hats, fronts and backs use.
const itemBrush = (layer, handX, handY, side, hand = GUEST_HAND) => (x, y, width, height, color) => {
  const across = x - hand.x;
  layer.rect(side > 0 ? handX + across : handX - across - width, handY + y - hand.y, width, height, color);
};

// Rows of letters through a brush, so they are mirrored with the person. A letter without a colour stays empty.
function brushRows(brush, rows, colors, left, top) {
  rows.forEach((row, y) => [...row].forEach((letter, x) => {
    if (colors[letter]) brush(left + x, top + y, 1, 1, colors[letter]);
  }));
}

// An item that is only rows of letters.
const rowsItem = (left, top, colors, rows, hand) => (layer, x, y, side) => brushRows(itemBrush(layer, x, y, side, hand), rows, colors, left, top);
