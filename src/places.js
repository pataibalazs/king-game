// The way out of the throne room: a map with the places that the stories have opened. While the king is away, the
// queue waits exactly as he left it; only the ships go on (see fleet.js).
// spot: the middle of the foot of its building on the map (see map.js), light: where the picture opens when he arrives,
// gift: what the first round of a day brings.
const PLACES = {
  hall: { title: 'Throne room', spot: { x: 69, y: 35 }, light: { x: 47, y: 48 }, about: 'Back to the queue. Everybody waited very nicely.' },
  harbour: { title: 'Harbour', fact: 'harbour-open', spot: { x: 125, y: 45 }, about: 'Your ships bring gold, even while you rule.', hint: 'There is only sand here. A shipwright could change that.' },
  kitchen: { title: 'Kitchen', fact: 'kitchen-open', gift: 'bread', spot: { x: 37, y: 65 }, about: 'Catch the rolls! The first round of a day fills the pantry.', hint: 'The old kitchen is locked. A cook is looking for the key.' },
  forest: { title: 'Forest', fact: 'forest-open', gift: 'wood', spot: { x: 21, y: 35 }, about: 'Swing the axe! The first round of a day brings the most wood.', hint: 'The path is lost under the ferns. A forester could clear it.' },
  inn: { title: 'Inn', fact: 'inn-open', gift: 'people', spot: { x: 92, y: 65 }, about: 'Play cards with the guests! The first round of a day brings people.', hint: 'An empty house. Somebody with a big pot of soup should live here.' },
};
const PLAYED_PLACES = Object.keys(PLACES).filter((name) => PLACES[name].gift);
const PLACE_LIGHT = { x: 95, y: 54 }; // for those without a light of their own
const TOAST_SECONDS = { last: 5, more: 2.8, gap: 0.35 }; // shorter when more news is waiting
const START_OVER = { from: 0.6, to: 5 }; // seconds in which the second tap counts, so a double tap forgets nothing

const MAP_ICON = ['llllmmmmllll', 'lgglmmmmlbbl', 'lglllrmmbbbl', 'lllgmmrmlbbl', 'lgglmrmmllbl', 'lglllmrmlgll', 'llggmmmmlggl', 'llllmmmmllll'];
ICONS.map = {
  size: [16, 14],
  draw: (layer) => layer.outlined((part) => part.map(MAP_ICON, { l: PALETTE.plaster[4], m: PALETTE.plaster[2], g: PALETTE.grass[2], b: PALETTE.blue[3], r: PALETTE.red[3] }, 2, 3)),
};

class Places {
  constructor(stage, { game, stockBar, goods, fleet, errands }) {
    this.stage = stage;
    this.canvas = stage.querySelector('#room');
    this.hallLabel = this.canvas.getAttribute('aria-label');
    this.game = game;
    this.stockBar = stockBar;
    this.goods = goods;
    this.fleet = fleet;
    this.errands = errands; // the king's promises, see errands.js
    this.now = 'hall';
    this.toast = stage.querySelector('#toast');
    this.toastLeft = 0;
    this.messages = []; // news that waits for its turn: { text, place, isKept }
    this.known = new Set(); // facts that have been announced
    this.shown = new Set(); // places that the king has seen open on the map
    this.paid = Object.fromEntries(PLAYED_PLACES.map((name) => [name, 0])); // the last day with a gift, for rooms that are not built yet
    this.rooms = {};
    this.build('harbour'); // the only one that is needed while the king is in the hall
    this.veil = new Veil(stage.querySelector('#veil'));
    this.gearButton = stage.querySelector('#gear');
    this.homeButton = stage.querySelector('#home');
    this.homeButton.addEventListener('click', () => this.go('hall'));
    this.buildMap();
    this.promises = new ErrandList({ button: stage.querySelector('#errands-button'), dialog: document.getElementById('errands'), line: stage.querySelector('#errand-line') }, { book: errands, places: this });
    this.listen();
    stage.dataset.place = 'hall';
  }

  get room() {
    return this.rooms[this.now];
  }

  // The others are built when the king goes there for the first time. It is dark then, so nobody sees the short stop.
  build(name) {
    const { game, stockBar, goods, fleet } = this;
    const Room = { harbour: HarbourPlace, kitchen: KitchenPlace, forest: ForestPlace, inn: InnPlace }[name];
    const room = new Room({ game, stockBar, goods, painter: game.painter }, fleet);
    if (name in this.paid) room.paidOn = this.paid[name];
    room.did = (deed, amount) => this.errands.did(deed, amount);
    this.stage.querySelector('#places').append(room.root);
    this.rooms[name] = room;
  }

  paidOn(name) {
    return this.rooms[name]?.paidOn ?? this.paid[name];
  }

  // The map and the list, from which he can go somewhere.
  get windows() {
    return [this.map, this.promises.dialog];
  }

  get isAway() {
    return this.now !== 'hall';
  }

  isOpen(name) {
    const { fact } = PLACES[name];
    return !fact || this.game.storybook.facts.has(fact);
  }

  get openPlaces() {
    return Object.keys(PLACES).filter((name) => this.isOpen(name));
  }

  // ---- the map
  buildMap() {
    this.mapButton = this.stage.querySelector('#map-button');
    this.mapButton.innerHTML = pictureOf(drawIcon('map'));
    this.mapButton.addEventListener('click', () => this.openMap());
    this.map = document.getElementById('map');
    this.mapHint = this.map.querySelector('.map-hint');
    this.map.querySelector('#map-close').addEventListener('click', () => this.map.close());
    this.map.addEventListener('close', () => this.closeMap());
    this.map.addEventListener('click', (event) => {
      if (event.target === this.map) this.map.close(); // a tap on the dark area around the window
    });
    this.kingdom = new KingdomMap();
    this.kingdom.onStand = (name) => this.celebrateOpening(name);
    this.kingdom.canvas.setAttribute('aria-hidden', 'true');
    this.spots = Object.keys(PLACES).map((name) => this.createSpot(name));
    this.map.querySelector('.map-board').append(this.kingdom.canvas, ...this.spots.map(({ button }) => button));
    this.buildStartOver();
  }

  // A tap on the building works as well as one on its name.
  createSpot(name) {
    const { spot } = PLACES[name];
    const button = document.createElement('button');
    const label = document.createElement('span');
    button.type = 'button';
    button.className = 'spot';
    button.style.left = `${((spot.x - MAP_SPOT.width / 2) / MAP_SIZE.width) * 100}%`;
    button.style.top = `${((spot.y - MAP_SPOT.height) / MAP_SIZE.height) * 100}%`;
    label.className = 'spot-name';
    button.append(label);
    button.addEventListener('click', () => this.choose(name));
    button.addEventListener('pointerenter', () => this.describe(name));
    button.addEventListener('pointerleave', () => this.describe(null));
    button.addEventListener('focus', () => { if (button.matches(':focus-visible')) this.describe(name); });
    return { name, button, label };
  }

  describe(name) {
    this.kingdom.touch(name);
    if (!name) this.mapHint.textContent = 'Where would Your Majesty like to go?';
    else this.mapHint.textContent = this.isOpen(name) ? PLACES[name].about : PLACES[name].hint;
  }

  // What waits in a place today, as the name of its icon.
  giftOf(name) {
    if (name === 'hall' || !this.isOpen(name)) return null;
    if (name === 'harbour') return this.fleet.isFull ? 'gold' : null;
    return this.paidOn(name) === this.game.day ? null : PLACES[name].gift;
  }

  nameSpot({ name, button, label }) {
    const isOpen = this.isOpen(name);
    const { title } = PLACES[name];
    const gift = this.giftOf(name);
    button.classList.toggle('is-closed', !isOpen);
    button.classList.toggle('is-here', name === this.now);
    button.setAttribute('aria-label', isOpen ? title : `${title}, not open yet`);
    label.textContent = isOpen ? title : '?';
    if (name === this.now) label.insertAdjacentHTML('afterbegin', pixelSvg('crown'));
    if (gift) label.insertAdjacentHTML('beforeend', iconPicture(gift));
  }

  openMap() {
    if (this.map.open || this.veil.isClosing) return;
    const news = this.openPlaces.filter((name) => !this.shown.has(name));
    news.forEach((name) => this.shown.add(name));
    this.kingdom.show(this.openPlaces, news);
    this.spots.forEach((spot) => {
      this.nameSpot(spot);
      spot.button.classList.toggle('is-coming', news.includes(spot.name) && !wantsLessMotion.matches);
    });
    this.describe(null);
    this.messages = this.messages.filter(({ place }) => !place); // the king sees it with his own eyes now
    this.map.classList.remove('is-leaving');
    this.map.showModal();
    this.spots.find(({ name }) => name === this.now).button.focus();
    sound.play('mapopen', { volume: 0.5 });
  }

  // A new place stands on the map: its name jumps up from the ground.
  celebrateOpening(name) {
    if (!this.map.open) return;
    this.spots.find((spot) => spot.name === name).button.classList.remove('is-coming');
    sound.play('build', { volume: 0.4 });
  }

  closeMap() {
    this.resetStartOver();
    if (!this.map.classList.contains('is-leaving')) sound.play('button');
  }

  choose(name) {
    const { button } = this.spots.find((spot) => spot.name === name);
    if (!this.isOpen(name)) {
      this.describe(name);
      if (!wantsLessMotion.matches) button.firstElementChild.animate({ translate: ['0', '-8%', '6%', '-3%', '0'] }, 300);
      sound.play('refuse', { volume: 0.2 });
      return;
    }
    if (name === this.now) this.map.close();
    else this.go(name);
  }

  // ---- forgetting everything takes two taps
  buildStartOver() {
    const button = this.map.querySelector('#start-over');
    const label = button.firstElementChild;
    const words = label.textContent;
    let timer = null;
    this.resetStartOver = () => {
      clearTimeout(timer);
      button.classList.remove('is-sure');
      label.textContent = words;
      this.askedAt = null;
    };
    this.resetStartOver();
    button.addEventListener('click', () => {
      const now = performance.now() / 1000;
      if (this.askedAt === null) {
        this.askedAt = now;
        button.classList.add('is-sure');
        label.textContent = 'Yes, forget everything';
        this.mapHint.textContent = 'Really? The castle, the ships and all the people will be gone!';
        sound.play('refuse', { volume: 0.2 });
        timer = setTimeout(() => {
          this.resetStartOver();
          this.describe(null);
        }, START_OVER.to * 1000);
      } else if (now - this.askedAt > START_OVER.from) kingdomSave.startOver();
    });
  }

  // ---- going there
  go(name) {
    if (name === this.now || this.veil.isClosing) return;
    const lightOf = (place) => PLACES[place].light || PLACE_LIGHT;
    this.windows.forEach((dialog) => dialog.classList.add('is-leaving')); // they fade while the picture closes behind them
    this.veil.start(lightOf(this.now), lightOf(name), () => this.arrive(name));
    sound.play('button-in');
    sound.play('iris', { volume: 0.25 });
  }

  // It is completely dark now.
  arrive(name) {
    this.windows.forEach((dialog) => dialog.close());
    this.goods.finish();
    if (this.isAway) this.room.leave();
    else this.finishTalk();
    this.now = name;
    if (this.isAway && !this.room) this.build(name);
    if (this.isAway) this.errands.visit(name, this.game.day);
    this.stage.dataset.place = name;
    document.body.classList.toggle('is-away', this.isAway);
    this.homeButton.hidden = !this.isAway;
    this.gearButton.disabled = this.isAway; // his seat is not here
    this.canvas.setAttribute('aria-label', this.isAway ? PLACES[name].title : this.hallLabel);
    sound.time = this.isAway ? name : 'day';
    this.room?.enter();
    document.activeElement?.blur(); // so the space bar belongs to the place, not to the map button
    this.focusNext = this.isAway ? this.room.startButton : this.mapButton;
  }

  // For the keyboard: when the picture is open again, the button that comes next is ready.
  giveFocus() {
    if (!this.focusNext || this.veil.isActive) return;
    if (document.activeElement === document.body && !this.room?.isPlaying) this.focusNext.focus();
    this.focusNext = null;
  }

  // The voice in the hall does not stop when the king walks out, so the whole sentence stands there when he comes back.
  finishTalk() {
    const { state, bubble } = this.game;
    const longEnough = 60;
    if (state === 'asking' && bubble.whatIsNext) bubble.update(longEnough);
    if (!bubble.whatIsNext) bubble.update(longEnough);
  }

  // ---- news about the places
  // "place" is new on the map; "isKept" is for a promise, it comes down like a stamp.
  announce(text, { place = null, isKept = false } = {}) {
    this.messages.push({ text, place, isKept });
  }

  // Facts that were known before the page was opened are no news.
  learn() {
    this.game.storybook.facts.forEach((fact) => this.known.add(fact));
    this.shown = new Set(this.openPlaces);
  }

  // Nobody is just getting an answer, and it is not night.
  get isCalm() {
    return this.game.state === 'arriving' || this.game.state === 'asking';
  }

  lookForNews() {
    if (this.isCalm) {
      Object.entries(PLACES).forEach(([name, { fact, title }]) => {
        if (!fact || this.known.has(fact) || !this.game.storybook.facts.has(fact)) return;
        this.known.add(fact);
        this.announce(`New on the map: ${title}`, { place: name });
      });
    }
    const isNews = (name) => this.known.has(PLACES[name].fact) && !this.shown.has(name);
    this.mapButton.classList.toggle('has-news', this.openPlaces.some(isNews));
    this.mapButton.classList.toggle('is-full', this.fleet.isOpen && this.fleet.isFull && this.now !== 'harbour');
  }

  // One after the other, and never while the king is busy with something else.
  updateToast(delta) {
    const isShown = this.toast.classList.contains('is-open');
    if (this.veil.isActive || this.windows.some(({ open }) => open)) return;
    if (this.room?.isPlaying) this.toastLeft = 0;
    this.toastLeft -= delta;
    if (this.toastLeft > 0) return;
    if (isShown) {
      this.toast.classList.remove('is-open');
      this.toastLeft = TOAST_SECONDS.gap;
    } else if (this.messages.length > 0 && !this.room?.isPlaying) this.showToast(this.messages.shift());
  }

  showToast({ text, place, isKept }) {
    this.toast.textContent = text;
    this.toast.classList.toggle('is-kept', isKept);
    this.toast.classList.add('is-open');
    this.toastLeft = this.messages.length > 0 ? TOAST_SECONDS.more : TOAST_SECONDS.last;
    if (place) sound.play('fanfare', { volume: 0.35 });
    if (!isKept) return;
    sound.play('stamp', { volume: 0.55, delay: wantsLessMotion.matches ? 0 : 0.12 });
    sound.play('pair', { volume: 0.35, delay: 0.2 });
  }

  // ---- taps and keys, in room squares. A finger may also be next to the picture, on a phone there is more room for it.
  listen() {
    const placeOf = ({ clientX, clientY }) => {
      const box = this.canvas.getBoundingClientRect();
      return [((clientX - box.left) / box.width) * VIEW.width, ((clientY - box.top) / box.height) * PLACE_HEIGHT - CEILING_HEIGHT];
    };
    const isListening = () => this.room && !this.veil.isClosing && !document.querySelector('dialog[open]');
    document.addEventListener('pointermove', (event) => { if (isListening()) this.room.point(...placeOf(event)); });
    document.addEventListener('pointerdown', (event) => {
      if (isListening() && !event.target.closest('button, .shop')) this.room.tap(...placeOf(event));
    });
    const isForButton = ({ key, target }) => (key === ' ' || key === 'Enter') && target.closest?.('button');
    document.addEventListener('keydown', (event) => {
      if (!isListening() || isForButton(event)) return;
      this.room.hold?.(event.key, true);
      if (event.key === 'Escape') this.go('hall');
      if (event.key !== ' ') return;
      event.preventDefault();
      if (!event.repeat) this.room.press(' ');
    });
    document.addEventListener('keyup', (event) => this.room?.hold?.(event.key, false));
  }

  // ---- every frame. In the hall the game itself goes on, elsewhere the place does.
  update(delta) {
    const { game } = this;
    const isWaiting = game.state === 'evening' && this.windows.some(({ open }) => open); // the day is not over while the king looks at the map
    this.fleet.startDay(game.day);
    this.fleet.update(delta);
    if (this.isAway) {
      this.room.update(delta);
      this.goods.update(delta);
    } else if (!isWaiting) game.update(delta);
    if (this.map.open) this.kingdom.update(delta);
    if (this.isCalm && !document.querySelector('dialog[open]')) this.errands.watch();
    this.lookForNews();
    this.updateToast(delta);
    this.veil.update(delta);
    this.giveFocus();
    this.mapButton.disabled = !this.isAway && NIGHT_STATES.includes(game.state);
    this.promises.update();
  }

  draw() {
    if (this.isAway) this.room.draw();
    else this.game.draw();
  }

  pack() {
    return Object.fromEntries(PLAYED_PLACES.map((name) => [name, this.paidOn(name)]));
  }

  // Before any of these rooms is built.
  unpack(paid) {
    PLAYED_PLACES.forEach((name) => { this.paid[name] = paid[name]; });
  }
}
