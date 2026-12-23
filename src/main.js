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
const daySummary = new DaySummary(summaryElement);
const game = new Game(roomCanvas, speechBubble, stockBar, daySummary, dayView);

const wardrobe = new Wardrobe(document.getElementById('wardrobe'), game);
game.chooseSeat(wardrobe.savedSeat());
const gearButton = document.getElementById('gear');
gearButton.innerHTML = gearPicture();
gearButton.addEventListener('click', () => wardrobe.open());

acceptButton.addEventListener('click', () => game.answer(true));
refuseButton.addEventListener('click', () => game.answer(false));
nextDayButton.addEventListener('click', () => game.goToSleep());

let previousTime = performance.now();
function nextFrame(time) {
  const elapsed = (time - previousTime) / 1000;
  const delta = clamp(elapsed, 0, 0.1); // no big jump after the tab was in the background
  previousTime = time;
  game.update(delta);
  game.draw();
  requestAnimationFrame(nextFrame);
}
requestAnimationFrame(nextFrame);
