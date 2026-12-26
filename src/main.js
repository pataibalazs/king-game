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
const daySummary = new DaySummary(summaryElement);
const goods = new GoodsFlight(document.getElementById('goods'), stockBar);
const audience = new Audience();
const saved = kingdomSave.read();
if (saved) {
  stockBar.set(saved.stock);
  unpackAudience(audience, saved);
}
const game = new Game(roomCanvas, { bubble: speechBubble, stock: stockBar, goods, newsCards, summary: daySummary, dayView, audience, saved });
sound.speakers = () => game.queue.visitors.map(({ request }) => request);

const wardrobe = new Wardrobe(document.getElementById('wardrobe'), game);
game.chooseSeat(wardrobe.savedSeat());
const gearButton = document.getElementById('gear');
gearButton.innerHTML = gearPicture();
gearButton.addEventListener('click', () => wardrobe.open());
const moodWindow = new MoodWindow(document.getElementById('mood'), stockBar);
const missionWindow = new MissionWindow(document.getElementById('missions'), document.getElementById('missions-button'), game);
const soundButton = new SoundButton(document.getElementById('sound'));

const oldPlaces = new OldPlaces(saved);
const restOfHarbour = oldPlaces.takeRest();
stockBar.apply(restOfHarbour);
const places = new Places(document.querySelector('.stage'), { game, stockBar, goods });
const startOver = new StartOver(document.getElementById('start-over'), document.getElementById('start-over-hint'), wardrobe.dialog);
const hallInput = new HallInput(document.querySelector('.stage'), { game, places, newsCards, summary: daySummary });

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

// ---- Who has left in the night.
game.onMorningNews = (text) => places.announce(text);

// ---- Everything is saved now and then, and when the page is hidden or closed.
let untilSave = 0;
let lastMoment = Date.now();
function packKingdom() {
  return {
    savedAt: lastMoment, ...game.pack(), ...packAudience(audience, game.openRequests), ...oldPlaces.pack(),
  };
}
function saveKingdom() {
  untilSave = SAVE_EVERY;
  const kingdom = packKingdom();
  kingdomSave.write(kingdom);
}

// When somebody has played on in another window, this one begins again with what was saved there.
function lookForNewerKingdom() {
  if (!kingdomSave.isOutdated) return;
  kingdomSave.isOff = true;
  location.reload();
}

const magicView = new MagicView(document.getElementById('magic'), roomCanvas);
let previousTime = performance.now();
function nextFrame(time) {
  const delta = clamp((time - previousTime) / 1000, 0, 0.1); // no big jump after the tab was in the background
  previousTime = time;
  lastMoment = Date.now();
  places.update(delta);
  sound.update(delta);
  places.draw();
  magicView.update(delta, magicNow(places));
  missionWindow.showCount();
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
