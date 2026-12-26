// Shows everybody who comes to the king today, what they may say, and what a yes and a no change. All of it is read and
// calculated with the game's own rules, so it is always true. Nothing can be changed here.
const CHARACTER_GROUPS = { village: 'Villagers', court: 'Court', animals: 'Animals', special: 'Curious ones' };
const TROUBLE_TITLE = 'When things go wrong';
const ANY_DAY = 1;
// Some prices and all of the happiness depend on the kingdom. These numbers are for one in the middle.
const EXAMPLE_KINGDOM = { gold: 200, bread: 40, wood: 20, people: 20, happiness: 50 };
const RICH_KINGDOM = { ...EXAMPLE_KINGDOM, gold: 900 };
const POOR_KINGDOM = { ...EXAMPLE_KINGDOM, gold: 0 };
const KINGDOM_IN_DEBT = { ...EXAMPLE_KINGDOM, gold: STOCK_LIMITS.gold };
const GOOD_NAMES = { gold: 'gold', bread: 'bread', wood: 'wood', people: 'people', happiness: 'happiness' };
const MAGIC_WORDS = { funky: 'the picture turns wavy and colourful for three guests', quake: 'the hall shakes for three guests' };

const TIMING_WORDS = { now: 'Works at once', evening: 'Works at the end of the day', daily: 'Works at the end of every day' };
const MAGIC_TIMING = 'Magic, works at once';
const WEDDING_TIMING = 'After the wedding: at the end of every day';

const isSameAsBefore = (request, before) => before.some(({ words }) => words === request.words);

// ---- who comes, and all their requests
function requestsOfGuest({ id, name, visits }) {
  const asGuest = (visit, amounts) => readyRequest({ ...visit, id, name }, ANY_DAY, amounts);
  const usual = visits.map((visit) => asGuest(visit, EXAMPLE_KINGDOM));
  if (id !== TAKES_ALL.guest) return usual;
  const toTheRich = asGuest(visits[0], RICH_KINGDOM);
  const toThePoor = asGuest(visits[0], POOR_KINGDOM);
  return [...usual, toTheRich, toThePoor];
}

function guestsOfToday() {
  const { guests } = new GuestBook();
  const ofToday = [...guests.values()].filter(({ comesToCourt }) => comesToCourt);
  return ofToday.map((guest) => {
    const { id, name, look, group, role } = guest;
    return { id, name, look, group, role, requests: requestsOfGuest(guest) };
  });
}

// They choose their words by the day and by what the king has.
function requestsOfTheRealm(id) {
  const { visits, forcedVisits = [] } = realmVisitorsById.get(id);
  const days = [...visits.keys()];
  const forcedDays = [...forcedVisits.keys()];
  const usual = days.map((day) => readyRequest(realmRequest({ id }), day, EXAMPLE_KINGDOM));
  const toThePoor = days.map((day) => readyRequest(realmRequest({ id }), day, POOR_KINGDOM));
  const forced = forcedDays.map((day) => readyRequest(realmRequest({ id, isForced: true }), day, KINGDOM_IN_DEBT));
  const ofAngryOnes = id === ANGRY_VILLAGERS ? toThePoor : [];
  const everything = [...usual, ...ofAngryOnes, ...forced];
  return everything.filter((request, index) => !isSameAsBefore(request, everything.slice(0, index)));
}

function troubleMakers() {
  return [TAX_COLLECTOR, ANGRY_VILLAGERS].map((id) => {
    const { name } = realmVisitorsById.get(id);
    return { id, name, look: REALM_LOOKS[id], role: '', requests: requestsOfTheRealm(id) };
  });
}

// ---- what an answer changes
function goodChip(key, text) {
  const chip = document.createElement('span');
  const name = document.createElement('span');
  chip.className = 'chip';
  chip.innerHTML = iconPicture(key);
  name.className = 'only-for-readers';
  name.textContent = ` ${GOOD_NAMES[key]}`;
  chip.append(text, name);
  return chip;
}

const signed = (amount) => (amount > 0 ? `+${amount}` : `−${Math.abs(amount)}`);

function chipsOf(change) {
  const changed = Object.entries(change).filter(([, amount]) => amount);
  return changed.map(([key, amount]) => goodChip(key, signed(amount)));
}

function whenText({ evenings }) {
  return evenings === 1 ? 'this evening' : `over ${evenings} evenings`;
}

// Everything an answer does, as small pictures with numbers and a few words.
function effectLine(request, accepted, role) {
  const line = document.createElement('p');
  const change = changeOfAnswer(request, accepted, role, EXAMPLE_KINGDOM);
  const { now, later } = partsOfAnswer(request, accepted, change);
  const parts = chipsOf(now);
  if (later) parts.push(whenText(later), ...chipsOf(later.left));
  if (accepted && request.isLucky) parts.push('the evening decides the rest');
  if (accepted && request.magic) parts.push(MAGIC_WORDS[request.magic]);
  if (accepted && request.isWedding) parts.push('every evening', ...chipsOf(WEDDING.everyEvening));
  if (parts.length === 0) parts.push('nothing changes');
  line.className = 'effect';
  line.append(...parts);
  return line;
}

function luckyChips({ change, most }, times) {
  if (times) return [goodChip('gold', `×${times}`)];
  if (most) return [goodChip('gold', `+${change.gold} to +${most}`)];
  return chipsOf(change);
}

// ---- the page
function sayingLine(label, text) {
  const line = document.createElement('p');
  const name = document.createElement('b');
  name.textContent = label;
  line.append(name, ` ${text}`);
  return line;
}

function requestItem(request, role) {
  const { words, thanks, sorry, wisdom } = request;
  const item = document.createElement('li');
  const asked = document.createElement('p');
  asked.className = 'asked';
  asked.textContent = words;
  item.append(asked, sayingLine('Yes:', thanks));
  if (wisdom) item.append(sayingLine('And then:', wisdom));
  item.append(effectLine(request, true, role));
  if (sorry) item.append(sayingLine('No:', sorry), effectLine(request, false, role));
  return item;
}

function luckItem(title, side, times) {
  const item = document.createElement('li');
  const heading = document.createElement('p');
  const line = document.createElement('p');
  const lines = side.lines.map((text) => sayingLine('', text));
  const chips = luckyChips(side, times);
  heading.className = 'asked';
  heading.textContent = title;
  line.className = 'effect';
  line.append(...(chips.length > 0 ? chips : ['nothing comes back']));
  item.append(heading, ...lines, line);
  return item;
}

function luckItems(id) {
  const luck = LUCK[id];
  if (!luck) return [];
  const percent = Math.round(luck.share * 100);
  const good = luckItem(`In the evening, with luck (${percent}%)`, luck.good, luck.times);
  const bad = luckItem(`In the evening, without luck (${100 - percent}%)`, luck.bad);
  return [good, bad];
}

// When a yes does what it does.
function badgeOf(kind, text) {
  const badge = document.createElement('p');
  badge.className = `timing is-${kind}`;
  badge.textContent = text;
  return badge;
}

function timingBadges({ id }) {
  const { timing } = timingOf(id);
  if (id in MAGIC_OF_GUESTS) return [badgeOf('magic', MAGIC_TIMING)];
  const usual = badgeOf(timing, TIMING_WORDS[timing]);
  if (id !== WEDDING.guest) return [usual];
  const asQueen = badgeOf('daily', WEDDING_TIMING);
  return [usual, asQueen];
}

// Everything somebody can say, folded away.
function allWords({ id, role, requests }) {
  const details = document.createElement('details');
  const summary = document.createElement('summary');
  const list = document.createElement('ol');
  const items = requests.map((request) => requestItem(request, role));
  summary.textContent = 'All words and effects';
  list.append(...items, ...luckItems(id));
  details.append(summary, list);
  return details;
}

function characterItem(character) {
  const { id, name, look, requests } = character;
  const item = document.createElement('li');
  const picture = document.createElement('div');
  const title = document.createElement('h3');
  const quote = document.createElement('p');
  const canvas = faceCanvas({ id, look }, true);
  item.className = 'character';
  picture.className = 'picture';
  canvas.setAttribute('aria-hidden', 'true');
  picture.append(canvas);
  title.textContent = name;
  quote.textContent = requests[0].words;
  item.append(picture, title, ...timingBadges(character), quote, allWords(character));
  return item;
}

function characterGroup(title, characters) {
  const section = document.createElement('section');
  const heading = document.createElement('h2');
  const list = document.createElement('ul');
  const items = characters.map(characterItem);
  heading.textContent = title;
  list.append(...items);
  section.append(heading, list);
  return section;
}

function showCharacters() {
  const guests = guestsOfToday();
  const groups = Object.entries(CHARACTER_GROUPS).map(([group, title]) => {
    const members = guests.filter((guest) => guest.group === group);
    return characterGroup(title, members);
  });
  const trouble = characterGroup(TROUBLE_TITLE, troubleMakers());
  document.getElementById('characters').append(...groups, trouble);
}

showCharacters();
