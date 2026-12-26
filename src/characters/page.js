// Shows everybody who comes to the king today, read from the guest book of the game itself. Nothing can be changed here.
const CHARACTER_GROUPS = { village: 'Villagers', court: 'Court', animals: 'Animals', special: 'Curious ones' };
const TROUBLE_TITLE = 'When things go wrong';
const EXAMPLE_KINGDOM = { gold: 200, bread: 40, wood: 20, people: 20, happiness: 20 }; // for those whose price depends on it

function guestsOfToday() {
  const { guests } = new GuestBook();
  const ofToday = [...guests.values()].filter(({ comesToCourt }) => comesToCourt);
  return ofToday.map(({ id, name, look, group, visits }) => ({ id, name, look, group, words: visits[0].words }));
}

// The tax collector and the angry villagers.
function troubleMakers() {
  return [TAX_COLLECTOR, ANGRY_VILLAGERS].map((id) => {
    const request = realmRequest({ id });
    const { name, look, words } = readyRequest(request, 1, EXAMPLE_KINGDOM);
    return { id, name, look, words };
  });
}

function characterItem({ id, name, look, words }) {
  const item = document.createElement('li');
  const picture = document.createElement('div');
  const title = document.createElement('h3');
  const quote = document.createElement('p');
  const canvas = faceCanvas({ id, look }, true);
  picture.className = 'picture';
  canvas.setAttribute('aria-hidden', 'true');
  picture.append(canvas);
  title.textContent = name;
  quote.textContent = words;
  item.append(picture, title, quote);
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
