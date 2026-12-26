// The trophy room: the king walks along the gallery and looks closely at what stands there. There is nothing to win here.
Object.assign(BACKGROUND, { trophies: { 'music-night': 0.2, hall: 0.12 } }); // what can be heard there, see sound.js

const isPhoneUpright = window.matchMedia('(max-aspect-ratio: 1/1)');
const TROPHY_PAGE = { wide: 6, upright: 4 }; // columns that can be seen at once
const TROPHY_WORDS = {
  missing: 'This place is still empty.',
  nothing: 'Empty shelves. How very tidy!',
};
const TROPHY_WORDS_SECONDS = 2.6;
const TROPHY_DUST = { count: 7, seconds: 26, top: 14, fall: 66 }; // for one window

class TrophyPlace extends Place {
  constructor(tools) {
    super('trophies', tools);
    this.gifts = trophyPlaces();
    this.seals = sealPlaces();
    this.camera = 0; // how far the king has walked, in room squares
    this.square = 0; // the size of a room square on the screen
    this.wordsLeft = 0;
    this.buildView();
    this.buildBar();
    this.buildCard();
  }

  // ---- the parts of the page. The browser itself scrolls an empty strip over the picture, and the picture follows it.
  buildView() {
    this.view = this.add('div', 'trophy-view');
    this.track = document.createElement('div');
    this.track.className = 'trophy-track';
    const stops = Array.from({ length: TROPHY_ROOM.columns }, (_, column) => this.stopAt(column));
    const spots = [...this.gifts, ...this.seals];
    spots.forEach((spot) => { spot.button = this.spotButton(spot); });
    this.track.append(...stops, ...spots.map(({ button }) => button));
    this.view.append(this.track);
    this.view.addEventListener('keydown', (event) => {
      const isArrow = event.key === 'ArrowLeft' || event.key === 'ArrowRight';
      if (isArrow) event.preventDefault(); // see hold()
    });
  }

  // Scrolling always comes to rest at a whole column.
  stopAt(column) {
    const stop = document.createElement('i');
    const x = trophyColumnX(column);
    stop.className = 'trophy-stop';
    stop.style.setProperty('--x', x);
    return stop;
  }

  spotButton(spot) {
    const button = document.createElement('button');
    const x = trophyColumnX(spot.column);
    const top = spot.gift ? spot.y - 23 : spot.y;
    button.type = 'button';
    button.className = spot.gift ? 'trophy-spot' : 'trophy-spot is-seal';
    button.style.setProperty('--x', x);
    button.style.setProperty('--y', top + CEILING_HEIGHT);
    button.addEventListener('click', () => this.lookAt(spot));
    return button;
  }

  buildBar() {
    const bar = this.add('div', 'trophy-bar');
    this.backButton = this.walkButton('Back', -1);
    this.startButton = this.walkButton('Further', 1);
    this.plate = document.createElement('p');
    this.plate.className = 'trophy-plate';
    this.plate.setAttribute('aria-live', 'polite');
    bar.append(this.backButton, this.plate, this.startButton);
  }

  walkButton(label, direction) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer trophy-walk';
    button.setAttribute('aria-label', label);
    button.innerHTML = `<span class="face">${pixelSvg(direction < 0 ? 'arrowLeft' : 'arrowRight')}</span>`;
    button.addEventListener('click', () => this.walk(direction));
    return button;
  }

  buildCard() {
    this.card = this.add('dialog', 'wardrobe trophy-card');
    this.card.innerHTML = `<canvas class="trophy-picture" aria-hidden="true"></canvas>
      <h2 id="trophy-title"></h2><p class="trophy-words"></p><p class="trophy-giver"></p>
      <button class="answer accept" type="button"><span class="face">Put it back</span></button>`;
    this.card.setAttribute('aria-labelledby', 'trophy-title');
    this.card.querySelector('button').addEventListener('click', () => this.card.close());
    this.card.addEventListener('close', () => sound.play('button'));
    this.card.addEventListener('click', (event) => {
      if (event.target === this.card) this.card.close(); // a tap on the dark area around it
    });
  }

  // ---- coming and going
  enter() {
    const { history } = this.game.audience.guestBook.planner;
    this.gifts.forEach((spot) => { spot.isFound = isTrophyFound(spot.gift, history); });
    this.seals.forEach((spot) => { spot.isFound = album.sealOf(spot.seal.id) !== null; });
    [...this.gifts, ...this.seals].forEach((spot) => this.nameSpot(spot));
    this.picture = furnishTower(this.gifts, this.seals);
    this.square = 0; // the strip was hidden, so its place has to be set again
    this.camera = 0;
    this.wordsLeft = 0;
    const hasNothing = this.gifts.every(({ isFound }) => !isFound);
    if (hasNothing) this.say(TROPHY_WORDS.nothing);
    this.followView();
  }

  leave() {
    if (this.card.open) this.card.close();
  }

  nameSpot({ button, gift, seal, isFound }) {
    const { title } = gift ?? seal;
    button.classList.toggle('is-found', isFound);
    button.setAttribute('aria-label', isFound ? title : 'An empty place');
  }

  // ---- walking along the gallery
  get isUpright() {
    return isPhoneUpright.matches;
  }

  get pageColumns() {
    return this.isUpright ? TROPHY_PAGE.upright : TROPHY_PAGE.wide;
  }

  get lastColumn() {
    return TROPHY_ROOM.columns - this.pageColumns;
  }

  walk(direction) {
    const { columnWidth } = TROPHY_ROOM;
    const here = Math.round(this.camera / columnWidth);
    const wanted = here + direction * this.pageColumns;
    const column = clamp(wanted, 0, this.lastColumn);
    const left = column * columnWidth * this.square;
    this.view.scrollTo({ left, behavior: wantsLessMotion.matches ? 'auto' : 'smooth' });
    sound.play('button-in', { volume: 0.6 });
  }

  hold(key, isPressed) {
    if (!isPressed) return;
    if (key === 'ArrowLeft') this.walk(-1);
    if (key === 'ArrowRight') this.walk(1);
  }

  // The picture stands where the strip has been scrolled to. When the window gets another size, the king stays in place.
  followView() {
    const square = this.root.clientWidth / VIEW.width;
    if (square === 0) return;
    const hasNewSize = square !== this.square;
    this.square = square;
    if (hasNewSize) this.view.scrollLeft = this.camera * square;
    else this.camera = this.view.scrollLeft / square;
  }

  // ---- the plate under the picture
  say(words) {
    this.plate.textContent = words;
    this.wordsLeft = TROPHY_WORDS_SECONDS;
  }

  showCount() {
    const middleColumn = this.camera / TROPHY_ROOM.columnWidth + this.pageColumns / 2;
    const isAtSeals = middleColumn > TROPHY_ROOM.sealColumn;
    const spots = isAtSeals ? this.seals : this.gifts;
    const found = spots.filter(({ isFound }) => isFound);
    const name = isAtSeals ? 'Royal seals' : 'Gifts';
    const text = `${name}: ${found.length} of ${spots.length}`;
    if (this.plate.textContent !== text) this.plate.textContent = text;
  }

  // ---- looking closely
  lookAt(spot) {
    if (!spot.isFound) {
      this.say(TROPHY_WORDS.missing);
      sound.play('button-in', { volume: 0.4 });
      return;
    }
    const { title, words } = spot.gift ?? spot.seal;
    this.card.querySelector('h2').textContent = title;
    this.card.querySelector('.trophy-words').textContent = words;
    this.card.querySelector('.trophy-giver').textContent = this.giverText(spot);
    this.drawCard(spot);
    this.card.showModal();
    sound.play('panel', { volume: 0.6 });
  }

  giverText({ gift }) {
    if (!gift) return 'A royal seal';
    const { name } = this.game.audience.guestBook.guests.get(gift.guest);
    return `Brought by ${name}`;
  }

  drawCard({ gift, seal, row }) {
    const canvas = this.card.querySelector('canvas');
    const picture = new PixelLayer(40, 34);
    const { plaster, wood, purple } = PALETTE;
    picture.rect(0, 0, 40, 34, gift ? plaster[2] : purple[1]);
    if (gift) {
      const cushion = drawTrophyCushion(SHELF_CUSHIONS[row]);
      picture.rect(0, 28, 40, 6, wood[3]);
      picture.rect(0, 28, 40, 1, wood[4]);
      picture.stamp(cushion, 8, 22);
      const thing = trophyLayer(gift, true);
      picture.stamp(thing, 9, 6);
    } else {
      const drawing = sealLayer(seal, true);
      picture.stamp(drawing, 6, 1);
    }
    canvas.width = picture.width;
    canvas.height = picture.height;
    canvas.getContext('2d').drawImage(picture.canvas, 0, 0);
  }

  // ---- every frame
  update(delta) {
    super.update(delta);
    this.followView();
    this.wordsLeft -= delta;
    if (this.wordsLeft <= 0) this.showCount();
    const column = Math.round(this.camera / TROPHY_ROOM.columnWidth);
    this.backButton.disabled = column <= 0;
    this.startButton.disabled = column >= this.lastColumn;
  }

  draw() {
    const { painter, camera } = this;
    painter.stamp(this.picture, -camera, -CEILING_HEIGHT);
    TROPHY_WINDOWS.forEach(({ x }, i) => {
      const middle = x - camera;
      const isSeen = middle > -80 && middle < VIEW.width + 40;
      if (!isSeen) return;
      this.drawSunlight(middle);
      this.drawDust(middle, i);
    });
  }

  // The light falls a little to the right, in stepped rows, and ends before the next piece of furniture.
  drawSunlight(middle) {
    const { painter } = this;
    painter.faded(0.1, () => {
      for (let step = 0; step < 21; step += 1) {
        const y = 14 + step * 4;
        const left = middle - 13 + Math.floor(step / 2);
        painter.rect(left, y, 26, 4, PALETTE.gold[4]);
      }
    });
  }

  // Very little dust that sinks through the light.
  drawDust(middle, window) {
    const { painter } = this;
    const { count, seconds, top, fall } = TROPHY_DUST;
    const time = wantsLessMotion.matches ? 0 : this.time;
    for (let i = 0; i < count; i += 1) {
      const start = noiseAt(i, window, 5);
      const way = (start + time / seconds) % 1;
      const sway = 2 * Math.sin(time * 0.4 + i * 2);
      const across = noiseAt(i, window, 6) * 20 - 10;
      const x = middle + across + way * 9 + sway;
      const y = top + way * fall;
      painter.faded(0.6 * arch(way), () => painter.rect(x, y, 1, 1, PALETTE.gold[4]));
    }
  }
}
