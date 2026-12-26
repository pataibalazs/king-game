// The rooms of the castle that the king can go to: the throne room, the trophy room behind a button at the top, and the room of
// the deals behind the one at the foot. While he is away, the queue waits exactly as he left it. The news at the top of the picture are here as well.
// light: where the picture opens when he arrives.
const PLACES = {
  hall: { title: 'Throne room', light: { x: 47, y: 48 } },
  trophies: { title: 'Trophy room', light: { x: 100, y: 50 } },
  deals: { title: 'Deals', light: { x: 100, y: 60 } },
};
const TOAST_SECONDS = { last: 5, more: 2.8, gap: 0.35 }; // shorter when more news is waiting

// A medal on its ribbon
const TROPHIES_ICON = ['rrR..Rbb', 'rrR..Rbb', '.rrRRbb.', '..rrbb..', '..gGGd..', '.gGwGGd.', '.GwGGGd.', '.GGGGGd.', '.gGGGdd.', '..gddd..'];
ICONS.trophies = {
  size: [16, 14],
  draw(layer) {
    const { red, blue, gold, white } = PALETTE;
    const colors = { r: red[3], R: red[2], b: blue[3], g: gold[3], G: gold[4], d: gold[2], w: white[4] };
    layer.outlined((part) => part.map(TROPHIES_ICON, colors, 4, 2));
  },
};

class Places {
  constructor(stage, { game, stockBar, goods }) {
    this.stage = stage;
    this.canvas = stage.querySelector('#room');
    this.hallLabel = this.canvas.getAttribute('aria-label');
    this.game = game;
    this.stockBar = stockBar;
    this.goods = goods;
    this.now = 'hall';
    this.toast = stage.querySelector('#toast');
    this.toastLeft = 0;
    this.messages = []; // news that waits for its turn
    this.rooms = {};
    this.veil = new Veil(stage.querySelector('#veil'));
    this.gearButton = stage.querySelector('#gear');
    this.dealsButton = stage.querySelector('#deals-button');
    this.homeButton = stage.querySelector('#home');
    this.homeButton.addEventListener('click', () => this.go('hall'));
    this.trophiesButton = stage.querySelector('#trophies-button');
    this.trophiesButton.innerHTML = pictureOf(drawIcon('trophies'));
    this.trophiesButton.addEventListener('click', () => this.go('trophies'));
    this.listen();
    stage.dataset.place = 'hall';
  }

  get room() {
    return this.rooms[this.now];
  }

  // A room is built when the king goes there for the first time. It is dark then, so nobody sees the short stop.
  build(name) {
    const { game, stockBar, goods } = this;
    const Room = { trophies: TrophyPlace, deals: DealsPlace }[name];
    const room = new Room({ game, stockBar, goods, painter: game.painter });
    this.stage.querySelector('#places').append(room.root);
    this.rooms[name] = room;
  }

  get isAway() {
    return this.now !== 'hall';
  }

  // ---- going there
  go(name) {
    if (name === this.now || this.veil.isClosing) return;
    const { light: lightHere } = PLACES[this.now];
    const { light: lightThere } = PLACES[name];
    this.veil.start(lightHere, lightThere, () => this.arrive(name));
    sound.play('button-in');
    sound.play('iris', { volume: 0.25 });
  }

  // It is completely dark now.
  arrive(name) {
    this.goods.finish();
    const buttonOfRoom = this.now === 'deals' ? this.dealsButton : this.trophiesButton; // he comes back to it
    if (this.isAway) this.room.leave();
    else this.game.finishTalk(); // so the whole sentence stands there when he comes back
    this.now = name;
    if (this.isAway && !this.room) this.build(name);
    this.stage.dataset.place = name;
    document.body.classList.toggle('is-away', this.isAway);
    this.homeButton.hidden = !this.isAway;
    this.gearButton.disabled = this.isAway; // his seat is not here
    this.dealsButton.hidden = this.isAway;
    this.trophiesButton.disabled = this.isAway; // he is there already
    this.canvas.setAttribute('aria-label', this.isAway ? PLACES[name].title : this.hallLabel);
    sound.time = this.isAway ? name : 'day';
    this.room?.enter();
    document.activeElement?.blur(); // so the space bar belongs to the place, not to the button at the top
    this.focusNext = this.isAway ? this.room.startButton : buttonOfRoom;
  }

  // For the keyboard: when the picture is open again, the button that comes next is ready.
  giveFocus() {
    if (!this.focusNext || this.veil.isActive) return;
    if (document.activeElement === document.body) this.focusNext.focus();
    this.focusNext = null;
  }

  // ---- news
  announce(text) {
    this.messages.push(text);
  }

  // One after the other, and never while the king is busy with something else.
  updateToast(delta) {
    const isShown = this.toast.classList.contains('is-open');
    if (this.veil.isActive) return;
    this.toastLeft -= delta;
    if (this.toastLeft > 0) return;
    if (isShown) {
      this.toast.classList.remove('is-open');
      this.toastLeft = TOAST_SECONDS.gap;
    } else if (this.messages.length > 0) this.showToast(this.messages.shift());
  }

  showToast(text) {
    this.toast.textContent = text;
    this.toast.classList.add('is-open');
    this.toastLeft = this.messages.length > 0 ? TOAST_SECONDS.more : TOAST_SECONDS.last;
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
      if (isListening() && !event.target.closest('button')) this.room.tap(...placeOf(event));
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
    if (this.isAway) {
      this.room.update(delta);
      this.goods.update(delta);
    } else game.update(delta);
    this.updateToast(delta);
    this.veil.update(delta);
    this.giveFocus();
    const isNight = NIGHT_STATES.includes(game.state);
    this.trophiesButton.disabled = this.isAway || isNight;
    this.dealsButton.disabled = isNight;
  }

  draw() {
    if (this.isAway) this.room.draw();
    else this.game.draw();
  }
}
