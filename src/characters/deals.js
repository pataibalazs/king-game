// The second page: every deal with its numbers, the picture that it shows in the evening, and what happens when the king ends
// it. Everything is read from the game's own rules, see quests/missions.js and deals/pictures.js.
const OR = 'or';

const isSameChange = (one, other) => JSON.stringify(one) === JSON.stringify(other);

// A deal can be another one on every visit. Each different change once, with "or" between them.
function changesWithOr(changes) {
  const different = changes.filter((change, index) => changes.findIndex((other) => isSameChange(change, other)) === index);
  const filled = different.filter((change) => !isEmptyChange(change));
  if (filled.length === 0) return ['nothing'];
  return filled.flatMap((change, index) => {
    const choice = document.createElement('span');
    choice.className = 'choice';
    choice.append(...chipsOf(change));
    return index === 0 ? [choice] : [OR, choice];
  });
}

function atOnceOfDeal({ requests, role }) {
  const signings = requests.filter(({ mission, isInvention, isJourney }) => mission || isInvention || isJourney);
  return signings.map((request) => {
    const change = changeOfAnswer(request, true, role, EXAMPLE_KINGDOM);
    return partsOfAnswer(request, true, change).now;
  });
}

// What it brings on one evening: [label, parts] for every kind of evening that it has.
function eveningRows({ nights, everyEvening, isInvention, isJourney }) {
  if (isInvention) return [['Each time', [`one of these ${INVENTIONS.good.length + INVENTIONS.bad.length} inventions`]]];
  if (isJourney) {
    const { share, goldOfFriend, presentEvery } = JOURNEY;
    const percent = Math.round(share * 100);
    return [['Each time', [goodChip('gold', signed(goldOfFriend)), 'from every friend']], ['A new friend', [`on ${percent}% of the evenings`]], ['A present', [`on every ${presentEvery}th evening`]]];
  }
  if (!nights) return [['Each time', changesWithOr(everyEvening)]];
  const { share, good, bad } = NIGHTS[nights];
  const percent = Math.round(share * 100);
  return [[`A good one (${percent}%)`, chipsOf(good)], [`A bad one (${100 - percent}%)`, chipsOf(bad)]];
}

function dealRows(guest) {
  const deal = MISSIONS[guest.id];
  const { evenings, isOpen, penalty } = deal;
  const { goesOn, stopped } = MISSION_MOODS;
  const revenge = penalty > 0 ? ['then the guest takes', goodChip('gold', signed(-penalty))] : [];
  return [
    ['How long', [isOpen ? 'until the king ends it' : `${evenings} evenings`]],
    ['Result', ['every evening']],
    ...eveningRows(deal),
    ['At once', changesWithOr(atOnceOfDeal(guest))],
    ['Ended by the king', ['the guest comes angrily and wants to sign again']],
    ['Signed again', ['it goes on', ...chipsOf(goesOn)]],
    ['Ended for good', [...chipsOf(stopped), ...revenge]],
  ];
}

function rowsAsList(rows) {
  const list = document.createElement('dl');
  rows.forEach(([label, parts]) => {
    const term = document.createElement('dt');
    const value = document.createElement('dd');
    term.textContent = label;
    value.append(...parts);
    list.append(term, value);
  });
  return list;
}

// ---- the pictures of the evening
function eveningFigureOf(deal, { title, words, parts = [] }) {
  const figure = document.createElement('figure');
  const caption = document.createElement('figcaption');
  const name = document.createElement('b');
  const effect = document.createElement('span');
  name.textContent = title;
  effect.className = 'effect';
  effect.append(...parts);
  caption.append(name, words);
  if (parts.length > 0) caption.append(effect);
  figure.append(dealPicture(deal), caption);
  return figure;
}

function eveningPictures({ id, look }) {
  if (MISSIONS[id].isInvention) {
    const inventions = [...INVENTIONS.good, ...INVENTIONS.bad];
    return inventions.map(({ title, everyEvening }) => {
      const { words } = pictureOfDeal(id, title);
      return eveningFigureOf({ id, look, title }, { title, words, parts: chipsOf(everyEvening) });
    });
  }
  const { words, bad } = pictureOfDeal(id);
  if (!bad) return [eveningFigureOf({ id, look }, { title: 'In the evening', words: EVENING_LINES_OF_MISSIONS[id]?.[0] ?? words })];
  const [badWords] = NIGHTS[MISSIONS[id].nights].lines;
  return [
    eveningFigureOf({ id, look }, { title: 'A good evening', words }),
    eveningFigureOf({ id, look, isBad: true }, { title: 'A bad evening', words: badWords }),
  ];
}

function dealItem(guest) {
  const { id, name, looks } = guest;
  const [{ look }] = looks;
  const item = document.createElement('li');
  const pictures = document.createElement('div');
  const head = document.createElement('header');
  const names = document.createElement('div');
  const title = document.createElement('h3');
  const owner = document.createElement('p');
  const figures = eveningPictures({ id, look });
  item.className = figures.length > 1 ? 'deal has-many' : 'deal';
  pictures.className = 'evenings';
  pictures.append(...figures);
  title.textContent = MISSIONS[id].title;
  owner.textContent = `with ${name}`;
  names.append(title, owner);
  head.append(dealBust({ id, look }), names);
  item.append(pictures, head, rowsAsList(dealRows(guest)), sayingLine('When it is ended:', MISSION_WORDS[id].stop.words));
  return item;
}

function countOfDeals(count) {
  const list = document.createElement('dl');
  const row = document.createElement('div');
  const number = document.createElement('dd');
  const name = document.createElement('dt');
  list.className = 'statistics';
  row.className = 'is-all';
  number.textContent = count;
  name.textContent = 'deals';
  row.append(number, name);
  list.append(row);
  return list;
}

function showDeals() {
  const owners = guestsOfToday().filter(({ id }) => id in MISSIONS);
  const list = document.createElement('ul');
  const items = owners.map(dealItem);
  list.className = 'deals';
  list.append(...items);
  document.getElementById('deals-page').append(countOfDeals(owners.length), list);
}

// The address says which of the two pages is open.
function showPageOfAddress() {
  const isDeals = window.location.hash === '#deals';
  document.getElementById('characters').hidden = isDeals;
  document.getElementById('deals-page').hidden = !isDeals;
  document.querySelectorAll('.pages a').forEach((link) => {
    const isOpen = link.hash === (isDeals ? '#deals' : '#characters');
    if (isOpen) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
}

showDeals();
showPageOfAddress();
window.addEventListener('hashchange', showPageOfAddress);
