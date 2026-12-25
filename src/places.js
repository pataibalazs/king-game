// The way out of the throne room: a map with the places that the stories have opened. He chooses one of them in the evening,
// see court/evenings.js. While the king is away, the hall waits exactly as he left it; only the ships go on (see fleet.js).
// spot: the middle of the foot of its building on the map (see map.js), light: where the picture opens when he arrives,
// gift: what the first round of an evening brings, page: the side of the map it is on. A place without a page is not on the map.
// alsoOn: its spot on another side. isAlwaysFree: there is nothing to win, so he may look in at any time of the day.
// On the side of the castle a spot is as large as its room. The throne room is on every side, see SPOTS_OF_THE_HALL.
const PLACES = {
  hall: { title: 'Throne room', page: 'kingdom', spot: { x: 69, y: 35 }, light: { x: 47, y: 48 }, about: 'Back to the throne. The cushion is still warm.' },
  trophies: { title: 'Trophy room', page: 'kingdom', isAlwaysFree: true, spot: { x: 44, y: 34, width: 22, height: 28 }, alsoOn: { castle: { x: 51, y: 28, width: 26, height: 26 } }, light: { x: 100, y: 50 }, about: 'Everything that your guests have left behind.' },
  harbour: { title: 'Harbour', page: 'kingdom', fact: 'harbour-open', spot: { x: 157, y: 45 }, about: 'Your ships bring gold, even while you rule. And the fish are awake!', hint: 'There is only sand here. A shipwright could change that.' },
  kitchen: { title: 'Kitchen', page: 'kingdom', fact: 'kitchen-open', gift: 'bread', spot: { x: 28, y: 69 }, about: 'Catch the rolls! The first round of an evening fills the pantry.', hint: 'The old kitchen is locked. A cook is looking for the key.' },
  forest: { title: 'Forest', page: 'kingdom', fact: 'forest-open', gift: 'wood', spot: { x: 17, y: 35 }, about: 'Swing the axe! The first round of an evening brings the wood.', hint: 'The path is lost under the ferns. A forester could clear it.' },
  inn: { title: 'Inn', page: 'kingdom', fact: 'inn-open', gift: 'people', spot: { x: 109, y: 70 }, about: 'Play cards with the guests! The first round of an evening brings people.', hint: 'An empty house. Somebody with a big pot of soup should live here.' },
};
// Which class makes a place. Those in rooms/ add themselves, to PLACES as well.
const ROOMS = { harbour: HarbourPlace, kitchen: KitchenPlace, forest: ForestPlace, inn: InnPlace, trophies: TrophyPlace };
const PLAYED_PLACES = Object.keys(PLACES).filter((name) => PLACES[name].gift);
const PLACE_LIGHT = { x: 95, y: 54 }; // for those without a light of their own
const TOAST_SECONDS = { last: 5, more: 2.8, gap: 0.35 }; // shorter when more news is waiting
const MAP_SIDES = { kingdom: 'The kingdom', castle: 'The castle', neighbours: 'The neighbours' };
const SPOTS_OF_THE_HALL = { kingdom: PLACES.hall.spot, castle: { x: 94, y: 44, width: 52, height: 30 } };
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
    this.isUpright = matchMedia('(max-aspect-ratio: 1/1)');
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
    const room = new ROOMS[name]({ game, stockBar, goods, painter: game.painter }, fleet);
    if (name in this.paid) room.paidOn = this.paid[name];
    room.did = (deed, amount) => {
      this.errands.did(deed, amount);
      kingdom.tell('did', deed, amount ?? 1);
    };
    this.stage.querySelector('#places').append(room.root);
    this.rooms[name] = room;
  }

  paidOn(name) {
    return this.rooms[name]?.paidOn ?? this.paid[name];
  }

  // The map and the list, from which he can go somewhere.
  get windows() {
    return [this.map, this.promises.dialog, ...kingdomWindows.map(({ dialog }) => dialog)];
  }

  get isAway() {
    return this.now !== 'hall';
  }

  isOpen(name) {
    const { fact } = PLACES[name];
    return !fact || this.game.storybook.facts.has(fact);
  }

  get openPlaces() {
    return Object.keys(PLACES).filter((name) => PLACES[name].page && this.isOpen(name));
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
    this.sides = {}; // name -> { picture, board, spots }, see map.js; each one is made when somebody looks at it
    this.side = 'kingdom';
    this.countryCard = new CountryCard({ onChoose: (id) => this.showCountry(id), onVisit: (id) => this.visitNeighbour(id) });
    this.map.querySelector('.map-foot').prepend(this.countryCard.root);
    this.tabs = document.createElement('nav');
    this.tabs.className = 'book-tabs map-tabs';
    this.map.querySelector('h2').textContent = 'The map';
    this.map.querySelector('h2').after(this.tabs);
    this.tabs.addEventListener('keydown', (event) => this.walkTabs(event));
    this.buildStartOver();
  }

  // The neighbours are only on the map when somebody has told the king about them.
  get shownSides() {
    return Object.keys(MAP_SIDES).filter((side) => side !== 'neighbours' || kingdom.part('neighbours')?.isKnown);
  }

  buildSide(side) {
    const picture = new { kingdom: KingdomSide, castle: CastleSide, neighbours: CountrySide }[side]();
    const board = document.createElement('div');
    board.className = 'map-side';
    board.dataset.side = side;
    const spotOf = ({ page, spot, alsoOn }) => (page === side ? spot : alsoOn?.[side]);
    const isAbroad = side === 'neighbours';
    const placesOfSide = Object.keys(PLACES).filter((name) => spotOf(PLACES[name]) && name !== 'hall').map((name) => [name, spotOf(PLACES[name])]);
    const spots = (isAbroad ? Object.entries(picture.spots) : [['hall', SPOTS_OF_THE_HALL[side]], ...placesOfSide]).map(([name, spot]) => this.createSpot(name, spot, isAbroad));
    if (isAbroad) this.listenToCountries(picture);
    picture.onStand = (name) => this.celebrateOpening(name);
    board.append(picture.canvas, ...spots.map(({ button }) => button));
    this.map.querySelector('.map-board').append(board);
    this.sides[side] = { picture, board, spots };
  }

  // A tap on the building works as well as one on its name.
  createSpot(name, { x, y, width = MAP_SPOT.width, height = MAP_SPOT.height }, isCountry) {
    const button = document.createElement('button');
    const label = document.createElement('span');
    button.type = 'button';
    button.className = 'spot';
    button.dataset.spot = name;
    Object.entries({ left: (x - width / 2) / MAP_SIZE.width, top: (y - height) / MAP_SIZE.height, width: width / MAP_SIZE.width, height: height / MAP_SIZE.height })
      .forEach(([key, share]) => { button.style[key] = `${share * 100}%`; });
    label.className = 'spot-name';
    button.append(label);
    button.addEventListener('click', () => (isCountry ? this.countryCard.choose(name) : this.choose(name)));
    button.addEventListener('pointerenter', () => this.describe(name));
    button.addEventListener('pointerleave', () => this.describe(null));
    button.addEventListener('focus', () => { if (button.matches(':focus-visible')) this.describe(name); });
    return { name, button, label, isCountry };
  }

  // A tap anywhere in a country chooses it. The buttons on the castles do the same for the keyboard.
  listenToCountries(picture) {
    const countryUnder = ({ clientX, clientY }) => {
      const box = picture.canvas.getBoundingClientRect();
      return countryAt(picture.realm, Math.floor(((clientX - box.left) / box.width) * MAP_SIZE.width), Math.floor(((clientY - box.top) / box.height) * MAP_SIZE.height));
    };
    picture.canvas.addEventListener('pointermove', (event) => picture.canvas.classList.toggle('is-land', countryUnder(event) !== null));
    picture.canvas.addEventListener('click', (event) => {
      const id = countryUnder(event);
      if (id) this.countryCard.choose(id);
    });
  }

  showCountry(id) {
    this.sides.neighbours.picture.touch(id);
    this.markCountry(id);
    sound.play('button', { volume: 0.5 });
  }

  markCountry(id) {
    const { picture, spots } = this.sides.neighbours;
    Object.assign(picture, { chosen: id, drawing: null });
    spots.forEach(({ name, button }) => button.setAttribute('aria-pressed', String(name === id)));
  }

  get spots() {
    return this.sides[this.side].spots;
  }

  describe(name) {
    this.sides[this.side].picture.touch(name);
    if (!name) this.mapHint.textContent = evenings.hint(this.side);
    else if (this.side === 'neighbours') this.mapHint.textContent = evenings.hint(this.side);
    else this.mapHint.textContent = this.isOpen(name) ? PLACES[name].about : PLACES[name].hint;
  }

  // What waits in a place this evening, as the name of its icon.
  giftOf(name) {
    if (name === 'hall' || !this.isOpen(name) || (evenings.wasOut && name !== evenings.wayBack)) return null;
    if (name === 'harbour') return this.fleet.worms > 0 ? 'worm' : null;
    if (PLACES[name].giftNow) return PLACES[name].giftNow(); // the name of an icon or null
    return this.paidOn(name) === this.game.day ? null : PLACES[name].gift;
  }

  nameSpot({ name, button, label, isCountry }) {
    if (isCountry) {
      const { name: title, state } = this.countryCard.labelOf(name);
      label.textContent = title;
      if (!state) label.insertAdjacentHTML('afterbegin', pixelSvg('crown'));
      else {
        const word = document.createElement('i');
        word.className = 'spot-state';
        word.textContent = state.word;
        word.style.setProperty('--state', state.color);
        label.append(word);
      }
      return;
    }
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

  // Open places that the king has not seen on the map yet. With them the map begins on their side.
  get newPlaces() {
    return this.openPlaces.filter((name) => PLACES[name].fact && !this.shown.has(name));
  }

  sideOf(name) {
    return PLACES[name].page;
  }

  openMap(side = null) {
    if (this.map.open || this.veil.isClosing) return;
    const [first] = this.newPlaces;
    const here = this.isAway && this.sideOf(this.now);
    this.map.classList.remove('is-leaving');
    this.turnTo(side ?? (first ? this.sideOf(first) : here || this.side));
    this.map.showModal();
    this.spots.find(({ name }) => name === this.now)?.button.focus();
    sound.play('mapopen', { volume: 0.5 });
  }

  // Shows one side. What is new there opens in front of the king's eyes.
  turnTo(side) {
    if (!this.sides[side]) this.buildSide(side);
    const news = this.newPlaces.filter((name) => this.sideOf(name) === side);
    news.forEach((name) => this.shown.add(name));
    if (side === 'neighbours') this.shown.add(side);
    this.side = side;
    Object.entries(this.sides).forEach(([other, { board }]) => { board.hidden = other !== side; });
    this.map.dataset.side = side;
    this.sides[side].picture.show(this.openPlaces, news);
    if (side === 'neighbours') {
      this.markCountry(this.countryCard.current);
      this.countryCard.render();
    }
    this.spots.forEach((spot) => {
      this.nameSpot(spot);
      spot.button.classList.toggle('is-coming', news.includes(spot.name) && !wantsLessMotion.matches);
    });
    this.describe(null);
    this.messages = this.messages.filter(({ place }) => !this.shown.has(place)); // the king sees it with his own eyes now
    this.showTabs();
  }

  showTabs() {
    const isNew = (side) => (side === 'neighbours' ? !this.shown.has(side) : this.newPlaces.some((name) => this.sideOf(name) === side));
    this.tabs.replaceChildren(...this.shownSides.map((side) => {
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = 'book-tab';
      tab.textContent = MAP_SIDES[side];
      tab.setAttribute('aria-pressed', String(side === this.side));
      tab.classList.toggle('has-news', isNew(side));
      tab.addEventListener('click', () => this.chooseSide(side));
      return tab;
    }));
  }

  chooseSide(side) {
    this.resetStartOver();
    if (side !== this.side) sound.play('scroll', { volume: 0.3 });
    this.turnTo(side);
    this.tabs.querySelector('[aria-pressed="true"]').focus();
  }

  walkTabs({ key }) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[key];
    if (!step) return;
    const sides = this.shownSides;
    this.chooseSide(sides[(sides.indexOf(this.side) + step + sides.length) % sides.length]);
  }

  // The window of a neighbour opens where the map was.
  visitNeighbour(id) {
    if (!evenings.canGoOut) return; // the card shows no button then
    evenings.visitWindow();
    this.map.close();
    kingdom.part('neighbours')?.open(id);
  }

  // A new place stands on the map: its name jumps up from the ground.
  celebrateOpening(name) {
    if (!this.map.open) return;
    this.spots.find((spot) => spot.name === name)?.button.classList.remove('is-coming');
    sound.play('build', { volume: 0.4 });
  }

  closeMap() {
    this.resetStartOver();
    if (!this.map.classList.contains('is-leaving')) sound.play('button');
  }

  choose(name) {
    if (!this.isOpen(name)) this.stayHere(name, PLACES[name].hint);
    else if (name === this.now) this.map.close();
    else if (name === 'hall' || PLACES[name].isAlwaysFree) this.go(name);
    else if (evenings.canGoOut || name === evenings.wayBack) {
      evenings.goOut();
      this.go(name);
    } else this.stayHere(name);
  }

  // The name shakes its head, and the hint says why.
  stayHere(name, words = evenings.hint()) {
    const { button } = this.spots.find((spot) => spot.name === name);
    this.mapHint.textContent = words;
    if (!wantsLessMotion.matches) button.firstElementChild.animate({ translate: ['0', '-8%', '6%', '-3%', '0'] }, 300);
    sound.play('refuse', { volume: 0.2 });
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
        this.mapHint.textContent = 'Really? The castle and the ships will be gone. Only your book of faces stays.';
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
    this.windows.filter(({ open }) => open).forEach((dialog) => dialog.close());
    this.goods.finish();
    if (this.isAway) this.room.leave();
    else this.game.finishTalk(); // so the whole sentence stands there when he comes back
    this.now = name;
    if (this.isAway && !this.room) this.build(name);
    if (this.isAway) {
      this.errands.visit(name, this.game.day);
      kingdom.tell('visited', name, this.game.day);
    }
    this.stage.dataset.place = name;
    Object.entries(this.rooms).forEach(([other, { root }]) => root.classList.toggle('is-here', other === name));
    document.body.classList.toggle('is-away', this.isAway);
    this.homeButton.hidden = !this.isAway;
    this.gearButton.disabled = this.isAway; // his seat is not here
    this.canvas.setAttribute('aria-label', this.isAway ? PLACES[name].title : this.hallLabel);
    sound.time = this.isAway ? name : 'day';
    this.room?.enter();
    document.activeElement?.blur(); // so the space bar belongs to the place, not to the map button
    this.focusNext = this.isAway ? this.room.startButton : this.mapButton;
    evenings.arrived();
  }

  // For the keyboard: when the picture is open again, the button that comes next is ready.
  giveFocus() {
    if (!this.focusNext || this.veil.isActive) return;
    if (document.activeElement === document.body && !this.room?.isPlaying) this.focusNext.focus();
    this.focusNext = null;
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
    const hasNewNeighbours = Boolean(kingdom.part('neighbours')?.isKnown) && !this.shown.has('neighbours');
    const hasNewPlaces = this.newPlaces.some((name) => this.known.has(PLACES[name].fact));
    this.mapButton.classList.toggle('has-news', (hasNewPlaces || hasNewNeighbours) && evenings.canGoOut); // by day it would call for nothing
  }

  // One after the other, and never while the king is busy with something else.
  updateToast(delta) {
    const isShown = this.toast.classList.contains('is-open');
    if (this.veil.isActive || this.windows.some(({ open }) => open)) return;
    if (this.isUpright.matches && !this.room && document.querySelector('.ribbon.is-open')) return; // the ribbon has the same place on a phone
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
      if (isListening() && !event.target.closest('button, .shop') && !this.room.matter?.goOn()) this.room.tap(...placeOf(event));
    });
    const isForButton = ({ key, target }) => (key === ' ' || key === 'Enter') && target.closest?.('button');
    document.addEventListener('keydown', (event) => {
      if (!isListening() || isForButton(event) || this.room.matter?.pressKey(event)) return;
      this.room.hold?.(event.key, true);
      if (event.key === 'Escape') {
        if (this.room.escape) this.room.escape();
        else this.go('hall');
      }
      if (event.key !== ' ') return;
      event.preventDefault();
      if (!event.repeat) this.room.press(' ');
    });
    document.addEventListener('keyup', (event) => this.room?.hold?.(event.key, false));
    ['pointerup', 'pointercancel', 'blur'].forEach((end) => window.addEventListener(end, () => this.room?.release?.()));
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
    if (this.map.open) this.sides[this.side].picture.update(delta);
    kingdom.update(delta);
    if (this.isCalm && !this.isAway && !this.veil.isActive) windowQueue.holds('calm');
    if ((this.isCalm || this.isAway) && !document.querySelector('dialog[open]')) this.errands.watch();
    this.lookForNews();
    this.updateToast(delta);
    this.veil.update(delta);
    this.giveFocus();
    this.mapButton.disabled = !this.isAway && (game.isInLongVisit || (NIGHT_STATES.includes(game.state) && !evenings.canGoOut && !evenings.wayBack));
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
