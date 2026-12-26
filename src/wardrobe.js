// The window behind the gear button: all the seats, one tap changes the king's. Everything is free for now.
const SEAT_STORAGE_KEY = 'king-game-seat';
const SEAT_PICTURE = { width: 96, height: 94, top: 8 }; // the part of the seat layer that is shown

class Wardrobe {
  constructor(dialog, game) {
    this.dialog = dialog;
    this.game = game;
    this.list = dialog.querySelector('.seat-list');
    this.cards = SEATS.map((seat) => this.buildCard(seat));
    const closeButton = dialog.querySelector('#wardrobe-close');
    closeButton.addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => this.showInHall());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close(); // a tap on the dark area around the window
    });
  }

  buildCard(seat) {
    const button = document.createElement('button');
    const canvas = document.createElement('canvas');
    const title = document.createElement('span');
    button.type = 'button';
    button.className = 'seat-card';
    canvas.width = SEAT_PICTURE.width;
    canvas.height = SEAT_PICTURE.height;
    title.textContent = seat.title;
    button.append(canvas, title);
    button.addEventListener('click', () => this.choose(seat));
    this.list.append(button);
    return { seat, button, canvas };
  }

  open() {
    this.seatBefore = this.game.seat;
    this.drawPictures();
    this.showChosen();
    this.dialog.showModal();
    sound.play('panel');
    const chosen = this.cards.find(({ seat }) => seat === this.game.seat);
    chosen.button.focus({ focusVisible: false });
  }

  showInHall() {
    sound.play('button');
    if (this.game.seat !== this.seatBefore) this.game.presentSeat();
  }

  // The pictures show the seats at the kingdom's present wealth.
  drawPictures() {
    const { gold } = this.game.levels;
    this.cards.forEach(({ seat, canvas }) => {
      const { behind, front, kingY } = buildSeatLayers(seat, gold);
      const king = kingSprite(false, gold);
      const context = canvas.getContext('2d');
      behind.stamp(king.body, THRONE.x - 12, kingY - 38);
      behind.stamp(king.head, THRONE.x - 12, kingY - 38);
      behind.stamp(front);
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(behind.canvas, 0, -SEAT_PICTURE.top);
    });
  }

  choose(seat) {
    this.game.chooseSeat(seat.id);
    this.showChosen();
    sound.play('button-in');
    try {
      localStorage.setItem(SEAT_STORAGE_KEY, seat.id);
    } catch {
      // without storage the choice lasts until the page is closed
    }
  }

  showChosen() {
    this.cards.forEach(({ seat, button }) => {
      const isChosen = seat === this.game.seat;
      button.setAttribute('aria-pressed', String(isChosen));
    });
  }

  forgetSeat() {
    try {
      localStorage.removeItem(SEAT_STORAGE_KEY);
    } catch {
      // nothing was remembered
    }
  }

  savedSeat() {
    try {
      return localStorage.getItem(SEAT_STORAGE_KEY);
    } catch {
      return null;
    }
  }
}
