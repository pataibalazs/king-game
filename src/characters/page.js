// Shows everybody who comes to the king today, what they may say, and what a yes and a no change. All of it is read and
// calculated with the game's own rules, so it is always true. Nothing can be changed here.
const CHARACTER_GROUPS = { village: 'Villagers', court: 'Court', animals: 'Animals', special: 'Curious' };
const TROUBLE_TITLE = 'When things go wrong';
const SOON_TITLE = 'Coming soon';
const ANY_DAY = 1;
// Some prices and all of the happiness depend on the kingdom. These numbers are for one in the middle.
const EXAMPLE_KINGDOM = { gold: 200, bread: 40, wood: 20, people: 20, happiness: 50 };
const RICH_KINGDOM = { ...EXAMPLE_KINGDOM, gold: 900 };
const POOR_KINGDOM = { ...EXAMPLE_KINGDOM, gold: 0 };
const KINGDOM_IN_DEBT = { ...EXAMPLE_KINGDOM, gold: STOCK_LIMITS.gold };
const GOOD_NAMES = { gold: 'gold', bread: 'bread', wood: 'wood', people: 'people', happiness: 'happiness' };
const MAGIC_WORDS = { funky: 'the picture turns wavy and colourful until the evening', quake: 'the hall shakes until the evening' };

const TIMING_WORDS = { now: 'Works at once', evening: 'Works at the end of the day', daily: 'Works at the end of every day', magic: 'Magic, works at once' };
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

// Everything that somebody can bring, each with a picture of its own. Most guests always look the same.
function looksOf(guestBook, { id }) {
  const things = [...new Set(CARRIES[id] ?? [''])];
  return things.map((thing) => ({ id: `${id} ${thing}`, look: guestBook.lookOf(id, thing) }));
}

function guestsOfToday() {
  const guestBook = new GuestBook();
  const { guests } = guestBook;
  const ofToday = [...guests.values()].filter(({ comesToCourt }) => comesToCourt);
  return ofToday.map((guest) => {
    const { id, name, group, role } = guest;
    return { id, name, looks: looksOf(guestBook, guest), group, role, requests: requestsOfGuest(guest) };
  });
}

// Who is not ready yet: only the picture and what kind of person it is.
function guestsOfSoon() {
  const guestBook = new GuestBook();
  const guests = [...COMING_SOON].map((id) => guestBook.guests.get(id));
  return guests.map((guest) => ({ id: guest.id, name: guest.name, looks: looksOf(guestBook, guest), isSoon: true }));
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
    return { id, name, looks: [{ id, look: REALM_LOOKS[id] }], role: '', requests: requestsOfTheRealm(id) };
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

const missionTime = ({ evenings, isOpen }) => (isOpen ? 'every evening until the king ends it' : `on each of ${evenings} evenings`);

function eveningChips({ everyEvening, nights }) {
  if (!nights) return chipsOf(everyEvening);
  const { share, good, bad } = nights;
  const percent = Math.round(share * 100);
  return [`${percent}% of them bring`, ...chipsOf(good), 'and the others', ...chipsOf(bad)];
}

function journeyChips({ id }) {
  const { share, goldOfFriend, presentEvery } = JOURNEY;
  const percent = Math.round(share * 100);
  return [`for ${MISSIONS[id].evenings} evenings; on ${percent}% of them he makes a friend, and every friend sends`, goodChip('gold', signed(goldOfFriend)), `every evening, and there is a present on every ${presentEvery}th one`];
}

// Everything an answer does, as small pictures with numbers and a few words.
function effectLine(request, accepted, role) {
  const line = document.createElement('p');
  const change = changeOfAnswer(request, accepted, role, EXAMPLE_KINGDOM);
  const { now, later } = partsOfAnswer(request, accepted, change);
  const parts = chipsOf(now);
  if (later) parts.push(whenText(later), ...chipsOf(later.left));
  if (accepted && request.event) parts.push('this evening', ...chipsOf(request.event.change));
  if (accepted && request.isLucky) parts.push('the evening decides the rest');
  if (accepted && request.magic) parts.push(MAGIC_WORDS[request.magic]);
  if (accepted && request.mission) parts.push(missionTime(request.mission), ...eveningChips(request.mission));
  if (accepted && request.isInvention) parts.push('the evening shows what it is');
  if (accepted && request.isJourney) parts.push(...journeyChips(request));
  if (accepted && request.keepsCalm) parts.push(`no angry villagers for ${PEACEMAKER.calmEvenings} days`);
  if (accepted && request.sells) parts.push(`for one piece, and the king says how many: ${request.sells.most} at most`);
  if (!accepted && request.eats?.share > 0) parts.push(`${Math.round(request.eats.share * 100)}% of the people, but at least ${request.eats.least}`);
  if (accepted && request.isIll) parts.push('in the evening 20 to 25% of the people die');
  if (accepted && request.isWedding) parts.push('every evening', ...chipsOf(WEDDING.everyEvening));
  if (parts.length === 0) parts.push('nothing changes');
  line.className = 'effect';
  line.append(...parts);
  return line;
}

function luckyChips({ change, most }, { times, pays } = {}) {
  if (pays) return [goodChip('gold', `×${pays} of the price`)];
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

// The questions after the first one, and which answers are the right ones.
function questionLines({ asks, rightAnswers }) {
  const others = asks.slice(1).map((words) => sayingLine('Then:', words));
  const answers = rightAnswers.map((isYes) => (isYes ? 'yes' : 'no'));
  return [...others, sayingLine('Right answers:', answers.join(', '))];
}

function requestItem(request, role) {
  const { words, thanks, sorry, wisdom, sells, questions, flirt } = request;
  const item = document.createElement('li');
  const asked = document.createElement('p');
  asked.className = 'asked';
  asked.textContent = words;
  item.append(asked);
  if (questions) item.append(...questionLines(questions));
  if (sells) item.append(sayingLine('After the yes:', sells.ask));
  item.append(sayingLine(questions ? 'All right:' : 'Yes:', thanks));
  if (wisdom) item.append(sayingLine('And then:', wisdom));
  item.append(effectLine(request, true, role));
  if (sorry) item.append(sayingLine(questions ? 'One wrong:' : 'No:', sorry), effectLine(request, false, role));
  if (flirt) item.append(sayingLine('Flirt:', flirt.reply), effectLine(withFlirt(request), false, role));
  return item;
}

function luckItem(title, side, rule) {
  const item = document.createElement('li');
  const heading = document.createElement('p');
  const line = document.createElement('p');
  const lines = side.lines.map((text) => sayingLine('', text));
  const chips = luckyChips(side, rule);
  heading.className = 'asked';
  heading.textContent = title;
  line.className = 'effect';
  line.append(...(chips.length > 0 ? chips : ['nothing comes back']));
  item.append(heading, ...lines, line);
  return item;
}

// What an inventor can bring, one entry for each invention.
function inventionItems() {
  const { share, good, bad } = INVENTIONS;
  const percent = Math.round(share * 100);
  const { evenings } = MISSIONS['professor-oops'];
  const itemFor = (kind, part) => ({ title, everyEvening, line }) => {
    const item = luckItem(`${title}, a ${kind} one (${part}% of them are)`, { change: everyEvening, lines: [line] });
    item.lastChild.prepend(`on each of ${evenings} evenings `);
    return item;
  };
  return [...good.map(itemFor('good', percent)), ...bad.map(itemFor('bad', 100 - percent))];
}

function luckItems(id) {
  if (MISSIONS[id]?.isInvention) return inventionItems();
  const luck = LUCK[id];
  if (!luck) return [];
  if (luck.outcomes) return luck.outcomes.map((outcome, index) => luckItem(`In the evening, one of ${luck.outcomes.length} by chance: number ${index + 1}`, outcome));
  const percent = Math.round(luck.share * 100);
  const otherDays = luck.onDays === 'even' ? 'odd' : 'even';
  const goodTitle = luck.onDays ? `In the evening of ${luck.onDays} days` : `In the evening, with luck (${percent}%)`;
  const badTitle = luck.onDays ? `In the evening of ${otherDays} days` : `In the evening, without luck (${100 - percent}%)`;
  const good = luckItem(goodTitle, luck.good, luck);
  const bad = luckItem(badTitle, luck.bad);
  return [good, bad];
}

// When a yes does what it does.
function badgeOf(kind, text) {
  const badge = document.createElement('p');
  badge.className = `timing is-${kind}`;
  badge.textContent = text;
  return badge;
}

// 'now', 'evening', 'daily' or 'magic'. Somebody can have two of them.
function kindsOf({ id }) {
  if (id in MAGIC_OF_GUESTS) return ['magic'];
  const { timing } = timingOf(id);
  if (id in MISSIONS) return ['daily'];
  if (id in ILLNESS) return [timing, 'evening'];
  return id === WEDDING.guest ? [timing, 'daily'] : [timing];
}

function timingBadges(character) {
  return kindsOf(character).map((kind) => {
    const isQueen = character.id === WEDDING.guest && kind === 'daily';
    const text = isQueen ? WEDDING_TIMING : TIMING_WORDS[kind];
    return badgeOf(kind, text);
  });
}

// How many there are at all, and then of each kind, for the top of the page.
function statistics(characters) {
  const list = document.createElement('dl');
  const everybody = { kind: 'all', text: 'characters', count: characters.length };
  const kinds = characters.flatMap(kindsOf);
  const byKind = Object.entries(TIMING_WORDS).map(([kind, text]) => {
    const count = kinds.filter((other) => other === kind).length;
    return { kind, text, count };
  });
  const rows = [everybody, ...byKind].map(({ kind, text, count }) => {
    const row = document.createElement('div');
    const name = document.createElement('dt');
    const number = document.createElement('dd');
    row.className = `is-${kind}`;
    name.textContent = text;
    number.textContent = count;
    row.append(number, name);
    return row;
  });
  list.className = 'statistics';
  list.append(...rows);
  return list;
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
  const { id, name, looks, isSoon } = character;
  const item = document.createElement('li');
  const picture = document.createElement('div');
  const title = document.createElement('h3');
  const about = document.createElement('p');
  const canvases = looks.map((look) => faceCanvas(look, true));
  item.className = 'character';
  if (looks.length > 1) item.classList.add('has-several');
  if (looks.length > 4) item.classList.add('has-many'); // a row of its own
  picture.className = 'picture';
  canvases.forEach((canvas) => canvas.setAttribute('aria-hidden', 'true'));
  picture.append(...canvases);
  title.textContent = name;
  about.textContent = ABOUT_CHARACTERS[id];
  const badges = isSoon ? [badgeOf('soon', SOON_TITLE)] : timingBadges(character);
  item.append(picture, title, ...badges, about);
  if (!isSoon) item.append(allWords(character));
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
  const troubles = troubleMakers();
  const trouble = characterGroup(TROUBLE_TITLE, troubles);
  const soon = characterGroup(SOON_TITLE, guestsOfSoon());
  const everybody = [...guests, ...troubles]; // without those who only come soon
  document.getElementById('characters').append(statistics(everybody), ...groups, trouble, soon);
}

showCharacters();
