fillPixelDrawings(document);

const bubbleElement = document.getElementById('bubble');
const stockElement = document.getElementById('stock');
const summaryElement = document.getElementById('summary');
const dayElement = document.getElementById('day');
const roomCanvas = document.getElementById('room');

const speechBubble = new SpeechBubble(bubbleElement);
const stockBar = new StockBar(stockElement);
const dayView = new DayView(dayElement);
const newsCards = new NewsCards(document.getElementById('news-cards'));
const daySummary = dailyKingdom?.summary ?? new DaySummary(summaryElement);
const goods = new GoodsFlight(document.getElementById('goods'), stockBar);
const audience = dailyKingdom ?? new Audience();
kingdom.audience = audience; // a saved guest may be somebody whom only the guest book knows
courtScales.weighBook(audience.storybook);
const lastSaved = dailyKingdom ? null : kingdomSave.read();
const saved = Founders.isUntouched(lastSaved) ? null : lastSaved;
if (saved) {
  stockBar.set(saved.stock);
  kingdom.unpack(saved.parts);
  unpackAudience(audience, saved);
}
if (!saved && !dailyKingdom) kingdom.part('founders').begin(stockBar, audience);
const fleet = new Fleet(() => audience.storybook.facts);
if (saved) fleet.unpack(saved.fleet);
const game = new Game(roomCanvas, { bubble: speechBubble, stock: stockBar, goods, newsCards, summary: daySummary, dayView, audience, saved: dailyKingdom?.resume(stockBar) ?? saved });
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
const moodWindow = new MoodWindow(document.getElementById('mood'), stockBar);
const soundButton = new SoundButton(document.getElementById('sound'));

const places = new Places(document.querySelector('.stage'), { game, stockBar, goods, fleet, errands });
places.learn();
const hallInput = new HallInput(document.querySelector('.stage'), { game, places, newsCards, summary: daySummary });
if (saved) {
  places.unpack(saved.paid);
  places.known = new Set(saved.known);
  places.shown = new Set(saved.shown);
}
kingdom.connect({ game, audience, stockBar, goods, fleet, places, errands });

// ---- The book of faces notes everybody who gets an answer. A new seal is only a line of news.
const albumWindow = new AlbumWindow(document.getElementById('album'), document.getElementById('album-button'), album);
game.onAnswer = (request, accepted) => {
  const isStoryEnd = isStoryOver(request, accepted, audience.guestBook);
  const visit = { id: request.id, day: game.day, accepted, isStoryOver: isStoryEnd };
  const earnedSeals = album.meet(visit);
  earnedSeals.forEach(({ title }) => places.announce(`Royal seal: ${title}`));
  const gift = accepted && trophyBroughtBy(request.id, audience.guestBook.planner.history);
  if (gift) places.announce(`On the shelf: ${gift.title}`);
};

// ---- Somebody may go on with more questions: he begins again from here when the page is closed before he has done.
game.onLongVisit = () => saveKingdom();

// ---- Who has left in the night.
game.onMorningNews = (text) => places.announce(text);

// ---- Everything is saved now and then, and when the page is hidden or closed.
let untilSave = 0;
let lastMoment = saved ? saved.savedAt : Date.now(); // until then the ships have sailed
function packKingdom() {
  return {
    savedAt: lastMoment, parts: kingdom.pack(), ...game.pack(), ...packAudience(audience, game.openRequests), outcome: game.outcome.pack(), fleet: fleet.pack(), paid: places.pack(), known: [...places.known], shown: [...places.shown],
  };
}
function saveKingdom() {
  untilSave = SAVE_EVERY;
  if (dailyKingdom || game.isInLongVisit) return;
  kingdomSave.write(packKingdom());
}
places.rooms.harbour.saveSoon = () => { untilSave = 0; };

// When somebody has played on in another window, this one begins again with what was saved there.
function lookForNewerKingdom() {
  if (!kingdomSave.isOutdated) return;
  kingdomSave.isOff = true;
  location.reload();
}

// The ships did not stop while the game was closed, the page was hidden or the computer slept.
const GREETING_AFTER = 60; // seconds; nobody has to be welcomed after a short look at something else
function welcomeBack(seconds) {
  const { chest, castle } = fleet.catchUp(seconds);
  stockBar.apply({ gold: castle }).forEach(({ key, difference }) => stockBar.move(key, difference));
  const amount = chest + castle;
  if (amount === 0 || seconds < GREETING_AFTER) return;
  const isSeen = castle > 0 || places.now === 'harbour';
  places.announce(isSeen ? `Your ships earned ${shortAmount(amount)} gold` : `${shortAmount(amount)} gold waits in the harbour`);
}

const magicView = new MagicView(document.getElementById('magic'), roomCanvas);
let previousTime = performance.now();
function nextFrame(time) {
  const delta = clamp((time - previousTime) / 1000, 0, 0.1); // no big jump after the tab was in the background
  const secondsAway = (Date.now() - lastMoment) / 1000;
  previousTime = time;
  lastMoment = Date.now();
  if (secondsAway > 1) welcomeBack(secondsAway);
  places.update(delta);
  sound.update(delta);
  places.draw();
  magicView.update(delta, magicNow(places));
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
