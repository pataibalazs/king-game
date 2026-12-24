// The page draws and plans with the game's own scripts. Which ones, it reads from index.html, so a new file with guests
// works here too without another change. The game itself is not started.
// The scripts of this page are modules, so their names never get in the way of the game's names.
const GAME_PAGE = 'index.html';
const LAST_GAME_SCRIPT = 'src/audience.js'; // everybody is known after this one
const NOT_NEEDED = ['src/day-plan.js']; // only the game asks for the plan of today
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
  const loaded = new Promise((resolve, reject) => {
    script.addEventListener('load', resolve);
    script.addEventListener('error', () => reject(new Error(address)));
  });
  document.body.append(script);
  return loaded;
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

try {
  const addresses = await gameScripts();
  const loading = addresses.map(addScript);
  await Promise.all(loading);
  await import('./admin-main.js');
} catch (error) {
  console.error(error);
  sayThatItFailed();
}
