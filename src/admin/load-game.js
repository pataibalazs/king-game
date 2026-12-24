// The page draws and plans with the game's own scripts. Which ones, it reads from index.html, so a new file with guests
// works here too without another change. The game itself is not started.
const GAME_PAGE = 'index.html';
const LAST_GAME_SCRIPT = 'src/audience.js'; // everybody is known after this one
const NOT_NEEDED = ['src/day-plan.js']; // only the game asks for the plan of today
const ADMIN_SCRIPTS = [
  'plan-dates', 'plan-generator', 'plan-board', 'plan-service', 'plan-summary', 'elements', 'guests', 'guest-pictures',
  'calendar-view', 'guest-picker', 'summary-view', 'admin-main',
].map((name) => `src/admin/${name}.js`);

async function gameScripts() {
  const response = await fetch(GAME_PAGE);
  if (!response.ok) throw new Error(`${GAME_PAGE}: ${response.status}`);
  const text = await response.text();
  const page = new DOMParser().parseFromString(text, 'text/html');
  const tags = [...page.querySelectorAll('script[src]')];
  const addresses = tags.map((tag) => tag.getAttribute('src'));
  const end = addresses.indexOf(LAST_GAME_SCRIPT) + 1;
  if (end === 0) throw new Error(`${LAST_GAME_SCRIPT} is not in ${GAME_PAGE}`);
  return addresses.slice(0, end).filter((address) => !NOT_NEEDED.includes(address));
}

// They are fetched all at once and run in their order.
function addScript(address) {
  const script = document.createElement('script');
  script.src = address;
  script.async = false;
  script.addEventListener('error', sayThatItFailed);
  document.body.append(script);
}

function sayThatItFailed() {
  const isFile = location.protocol === 'file:';
  const reason = isFile ? 'Ez az oldal csak webcímről működik, fájlként megnyitva nem.' : 'Frissítsd az oldalt, vagy próbáld meg egy kicsit később.';
  const title = document.createElement('h2');
  const words = document.createElement('p');
  title.textContent = 'Az oldal nem tudott betöltődni';
  words.textContent = reason;
  document.getElementById('gate').replaceChildren(title, words);
}

gameScripts()
  .then((addresses) => [...addresses, ...ADMIN_SCRIPTS].forEach(addScript))
  .catch(sayThatItFailed);
