fillPixelDrawings(document);

const bubbleElement = document.getElementById('bubble');
const stockElement = document.getElementById('stock');
const summaryElement = document.getElementById('summary');
const dayElement = document.getElementById('day');
const roomCanvas = document.getElementById('room');
const acceptButton = document.getElementById('accept');
const refuseButton = document.getElementById('refuse');
const nextDayButton = document.getElementById('next-day');

const speechBubble = new SpeechBubble(bubbleElement);
const stockBar = new StockBar(stockElement);
const dayView = new DayView(dayElement);
const daySummary = dailyKingdom?.summary ?? new DaySummary(summaryElement);
const goods = new GoodsFlight(document.getElementById('goods'), stockBar);
const audience = dailyKingdom ?? new Audience();
courtScales.weighBook(audience.storybook);
const saved = dailyKingdom ? null : kingdomSave.read();
if (saved) {
  stockBar.set(saved.stock);
  kingdom.unpack(saved.parts);
  unpackAudience(audience, saved);
}
const fleet = new Fleet(() => audience.storybook.facts);
if (saved) fleet.unpack(saved.fleet);
const game = new Game(roomCanvas, { bubble: speechBubble, stock: stockBar, goods, summary: daySummary, dayView, audience, saved: dailyKingdom?.resume(stockBar) ?? saved });
if (saved?.outcome) game.outcome.unpack(saved.outcome);
const { errands } = audience;
errands.numbers = () => ({
  ...stockBar.amounts(), ships: fleet.ships.length, shipGold: fleet.brought, festivals: fleet.festivals,
  answers: audience.storybook.answers, day: game.day, seat: SEATS.indexOf(game.seat),
});
sound.speakers = () => game.queue.visitors.map(({ request }) => request);

const wardrobe = new Wardrobe(document.getElementById('wardrobe'), game);
game.chooseSeat(wardrobe.savedSeat());
const gearButton = document.getElementById('gear');
gearButton.innerHTML = gearPicture();
gearButton.addEventListener('click', () => wardrobe.open());
const soundButton = new SoundButton(document.getElementById('sound'));

acceptButton.addEventListener('click', () => game.answer(true));
refuseButton.addEventListener('click', () => game.answer(false));
nextDayButton.addEventListener('click', () => game.goToSleep());

const places = new Places(document.querySelector('.stage'), { game, stockBar, goods, fleet, errands });
places.learn();
if (saved) {
  places.unpack(saved.paid);
  places.known = new Set(saved.known);
  places.shown = new Set(saved.shown);
}
kingdom.connect({ game, audience, stockBar, goods, fleet, places, errands });

// ---- Everything is saved now and then, and when the page is hidden or closed.
let untilSave = 0;
let lastMoment = saved ? saved.savedAt : Date.now(); // of the game, for the next save
function saveKingdom() {
  untilSave = SAVE_EVERY;
  if (dailyKingdom) return;
  kingdomSave.write({
    savedAt: lastMoment, parts: kingdom.pack(), ...game.pack(), ...packAudience(audience, game.openRequests), outcome: game.outcome.pack(), fleet: fleet.pack(), paid: places.pack(), known: [...places.known], shown: [...places.shown],
  });
}
places.rooms.harbour.saveSoon = () => { untilSave = 0; };

// When somebody has played on in another window, this one begins again with what was saved there.
function lookForNewerKingdom() {
  if (!kingdomSave.isOutdated) return;
  kingdomSave.isOff = true;
  location.reload();
}

let previousTime = performance.now();
function nextFrame(time) {
  const delta = clamp((time - previousTime) / 1000, 0, 0.1); // no big jump after the tab was in the background
  previousTime = time;
  lastMoment = Date.now();
  places.update(delta);
  sound.update(delta);
  places.draw();
  untilSave -= delta;
  if (untilSave <= 0) saveKingdom();
  requestAnimationFrame(nextFrame);
}

// A page in the background has no frames. With the first one it can be seen, and it is the one that saves from now on.
function start(time) {
  lookForNewerKingdom();
  window.addEventListener('focus', lookForNewerKingdom);
  window.addEventListener('pagehide', saveKingdom);
  document.addEventListener('visibilitychange', () => (document.hidden ? saveKingdom() : lookForNewerKingdom()));
  nextFrame(time);
}
requestAnimationFrame(start);
