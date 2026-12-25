// node tools/balance/validate.js <empty work folder> [days] [seed,seed,seed]
// Plays the same days in the real page (headless Chrome) and in the simulator, with the same chance and the same answers,
// and compares every visitor, every amount after every answer and every morning.
const { execFile } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { loadGame, GAME_FOLDER } = require('./load-game.js');
const { Kingdom } = require('./kingdom.js');

const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const SEEDED_AUDIENCE = fs.readFileSync(path.join(__dirname, 'seeded-audience.js'), 'utf8');
const isYes = (answerIndex, seed) => (answerIndex * 7 + seed) % 5 !== 0; // four of five answers are a yes

function playInSimulator(seed, days) {
  const game = loadGame();
  vm.runInContext(`const VALIDATION_SEED = ${seed};\n${SEEDED_AUDIENCE}`, game.sandbox);
  game.Audience = vm.runInContext('Audience', game.sandbox);
  if (game.realmVisitorsAfter) game.realmVisitorsAfter = vm.runInContext('realmVisitorsAfter', game.sandbox);
  let answers = 0;
  const player = { answer: () => isYes(answers, seed) }; // the kingdom turns it round when it is not possible
  const kingdom = new Kingdom(game, { player });
  const lines = [];
  kingdom.onDecision = ({ day, request, accepted }) => {
    answers += 1;
    lines.push([day, request.id, request.name, accepted, kingdom.stock.amounts()]);
  };
  for (let day = 1; day <= days; day += 1) {
    if (day > 1) {
      kingdom.startNextDay();
      lines.push([day, 'morning', kingdom.stock.amounts()]);
    }
    kingdom.playDay();
  }
  return lines;
}

// Runs in the page. The clock is moved by hand, so a day takes no time.
function playInPage(seed, days, isYesHere) {
  const lines = [];
  const FRAME = 1 / 30;
  const seconds = { waiting: 0, night: 0 };
  let answers = 0;
  const waitFor = (state, kind) => {
    for (let i = 0; i < 30 * 60 && game.state !== state; i += 1) {
      if (game.state === 'news') game.skipNews(); // the cards wait for the player
      places.update(FRAME);
      seconds[kind] += FRAME;
    }
    if (game.state !== state) throw new Error(`waited for ${state}, but it is ${game.state}`);
  };
  for (let day = 1; day <= days; day += 1) {
    if (day > 1) {
      waitFor('asking', 'night');
      lines.push([game.day, 'morning', stockBar.amounts()]);
    }
    while (!game.isDayOver) {
      waitFor('asking', 'waiting');
      const { request } = game.queue.first;
      const { canAccept = true, canRefuse = true } = game.choice ?? {};
      const wanted = isYesHere(answers, seed);
      const accepted = canRefuse ? wanted && canAccept : true;
      game.answer(accepted); // not a click, because the buttons do not take two of them within one moment
      if (game.state !== 'reacting') throw new Error('the answer did not count');
      answers += 1;
      lines.push([game.day, request.id, request.name, accepted, stockBar.amounts()]);
    }
    waitFor('summary', 'waiting');
    game.goToSleep();
  }
  return { lines, perDecision: seconds.waiting / answers, perNight: seconds.night / (days - 1) };
}

function writePage(folder, seed, days) {
  const page = fs.readFileSync(path.join(GAME_FOLDER, 'index.html'), 'utf8');
  const head = `<head><base href="file://${GAME_FOLDER}/"><script>window.pageErrors = []; addEventListener('error', (event) => pageErrors.push(String(event.message)), true); localStorage.clear();</script>`;
  const audienceTag = page.match(/<script src="src\/audience\.js[^>]*><\/script>/)[0];
  const seeded = `${audienceTag}<script>const VALIDATION_SEED = ${seed};\n${SEEDED_AUDIENCE}</script>`;
  const test = `<script>setTimeout(() => {
    let result;
    try { result = (${playInPage})(${seed}, ${days}, ${isYes}); } catch (error) { result = { failure: error.message }; }
    const element = document.createElement('pre');
    element.id = 'validation-result';
    element.textContent = encodeURIComponent(JSON.stringify({ ...result, errors: pageErrors }));
    document.body.append(element);
  }, 800);</script></body>`;
  const withHead = page.replace('<head>', head);
  const withSeed = withHead.replace(audienceTag, () => seeded);
  const withTest = withSeed.replace('</body>', () => test);
  const pagePath = path.join(folder, `validate-${seed}.html`);
  fs.writeFileSync(pagePath, withTest);
  return pagePath;
}

function playInChrome(folder, seed, days) {
  const pagePath = writePage(folder, seed, days);
  const profile = path.join(folder, `chrome-${seed}`);
  const flags = ['--headless=new', '--disable-gpu', '--mute-audio', '--allow-file-access-from-files', '--window-size=1280,800', '--virtual-time-budget=6000', `--user-data-dir=${profile}`, '--dump-dom'];
  return new Promise((resolve, reject) => {
    execFile(CHROME, [...flags, `file://${pagePath}`], { maxBuffer: 1 << 28, timeout: 120000 }, (error, output) => {
      const found = output.match(/<pre id="validation-result"[^>]*>([^<]*)<\/pre>/);
      if (!found) {
        reject(error || new Error(`seed ${seed}: the page gave no result`));
        return;
      }
      const text = decodeURIComponent(found[1]);
      resolve(JSON.parse(text));
    });
  });
}

async function validate(folder, seed, days) {
  const simulated = playInSimulator(seed, days);
  const real = await playInChrome(folder, seed, days);
  if (real.failure) throw new Error(`seed ${seed}: ${real.failure} ${real.errors}`);
  const firstDifference = real.lines.findIndex((line, i) => JSON.stringify(line) !== JSON.stringify(simulated[i]));
  const isSame = firstDifference < 0 && real.lines.length === simulated.length;
  const last = real.lines[real.lines.length - 1];
  console.log(`seed ${seed}: ${isSame ? 'SAME' : 'DIFFERENT'}, ${real.lines.length} lines, ${days} days, last ${JSON.stringify(last)}`);
  console.log(`  the game itself takes ${real.perDecision.toFixed(1)} s for a decision and ${real.perNight.toFixed(1)} s for a night, page errors: ${real.errors.length}`);
  if (!isSame) {
    console.log('  real     ', JSON.stringify(real.lines[firstDifference]));
    console.log('  simulator', JSON.stringify(simulated[firstDifference]));
    process.exitCode = 1;
  }
}

async function main() {
  const [, , folder, daysText = '15', seedsText = '1,2,3'] = process.argv;
  fs.mkdirSync(folder, { recursive: true });
  const seeds = seedsText.split(',').map(Number);
  const runs = seeds.slice(0, 3).map((seed) => validate(folder, seed, Number(daysText))); // at most three at the same time
  await Promise.all(runs);
}

main();
