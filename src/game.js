// Puts everything together: seven people ask the king each day, then comes the summary, the night and a new morning.
const REACTION_SECONDS = 1.7;
const DECISIONS_PER_DAY = 7;
const EVENING_SECONDS = 1.6; // the last person walks away before the summary opens
const DUSK_DARKNESS = 0.45;
const DARKENING_SPEED = 1.4; // per second
// How many dots of the canvas one square takes. The king is 15% bigger than the rest, without uneven squares.
const ROOM_SCALE = 13;
const KING_SCALE = 15;
const CARPET_BOTTOM = 85 + FORWARD;
const STEP_OUTLINE = KING_SCALE / ROOM_SCALE;
const KING_PLACE = { x: 47, y: CARPET_BOTTOM - STEP_OUTLINE }; // his lowest step ends in one line with the carpet
const NIGHT_COLOR = '29, 18, 48';
const PEOPLE_NEEDED_FOR_GUARD = 50; // a small kingdom has no guard yet

class Game {
  constructor(canvas, bubble, stock, summary, dayView) {
    canvas.width = VIEW.width * ROOM_SCALE;
    canvas.height = (VIEW.height + CEILING_HEIGHT) * ROOM_SCALE;
    this.output = canvas.getContext('2d');
    this.output.imageSmoothingEnabled = false;
    this.ceiling = buildCeilingLayer();
    this.people = new PixelLayer(VIEW.width, VIEW.height);
    this.kingCorner = new PixelLayer(96, VIEW.height);
    this.bubble = bubble;
    this.stock = stock;
    this.summary = summary;
    this.dayView = dayView;
    this.king = new King(THRONE.x, THRONE.y - 3);
    this.seat = royalSteps;
    this.guard = new Guard(10, 106);
    this.queue = new Queue(REQUESTS);
    this.queue.onFirstReady = () => this.greetFirst();
    this.state = 'arriving'; // arriving | asking | reacting | evening | summary | night | morning
    this.reactionLeft = 0;
    this.eveningLeft = 0;
    this.darkness = 0;
    this.day = 0;
    this.startDay();
    this.queue.stepForward();
  }

  // The room only changes in the morning, so nothing jumps while people are talking.
  startDay() {
    this.day += 1;
    this.decisions = 0;
    this.morningStock = this.stock.amounts();
    this.levels = this.readLevels();
    this.backdrop = buildBackdropFor(this.levels);
    this.placeSeat();
    this.treasure = buildTreasureLayer(this.levels.gold);
    this.frontRope = buildFrontRopeFor(this.levels);
    this.hasGuard = this.morningStock.people >= PEOPLE_NEEDED_FOR_GUARD;
    this.showDay();
  }

  // Changes what the king sits on. It can happen at any time, not only in the morning.
  chooseSeat(id) {
    this.seat = seatById(id);
    this.placeSeat();
  }

  placeSeat() {
    this.seatLayers = buildSeatLayers(this.seat, this.levels.gold);
    this.king.y = this.seatLayers.kingY;
  }

  readLevels() {
    const levels = {};
    Object.entries(this.morningStock).forEach(([key, amount]) => {
      levels[key] = levelOf(key, amount);
    });
    return levels;
  }

  showDay() {
    this.dayView.show(this.day, this.decisions);
  }

  greetFirst() {
    if (this.state === 'arriving') this.startAsking();
  }

  startAsking() {
    this.state = 'asking';
    this.bubble.ask(this.queue.first);
  }

  answer(accepted) {
    if (this.state !== 'asking') return;
    const visitor = this.queue.first;
    const { request } = visitor;
    this.state = 'reacting';
    this.decisions += 1;
    this.showDay();
    this.reactionLeft = REACTION_SECONDS;
    visitor.react(accepted ? 'happy' : 'sad');
    this.bubble.reply(accepted ? request.thanks : request.sorry);
    if (accepted) {
      this.king.nod();
      this.stock.apply(request.change);
    } else {
      this.king.shakeHead();
    }
  }

  finishReaction() {
    const isDayOver = this.decisions >= DECISIONS_PER_DAY;
    this.state = isDayOver ? 'evening' : 'arriving';
    this.eveningLeft = EVENING_SECONDS;
    this.bubble.close();
    this.queue.sendFirstAway();
  }

  openSummary() {
    this.state = 'summary';
    const results = STOCK_ITEMS.map(({ key, label }) => {
      const amount = this.stock.amountOf(key);
      const difference = amount - this.morningStock[key];
      return { key, label, amount, difference };
    });
    this.summary.open(this.day, results);
  }

  goToSleep() {
    if (this.state !== 'summary') return;
    this.state = 'night';
    this.summary.close();
  }

  update(delta) {
    this.king.update(delta);
    this.guard.update(delta);
    this.queue.update(delta);
    this.bubble.update(delta);
    this.updateDarkness(delta);
    if (this.state === 'reacting') this.updateReaction(delta);
    if (this.state === 'evening') this.updateEvening(delta);
    if (this.state === 'night' && this.darkness === 1) this.wakeUp();
    if (this.state === 'morning' && this.darkness === 0) this.startAsking();
  }

  updateReaction(delta) {
    this.reactionLeft -= delta;
    if (this.reactionLeft <= 0) this.finishReaction();
  }

  updateEvening(delta) {
    this.eveningLeft -= delta;
    if (this.eveningLeft <= 0) this.openSummary();
  }

  wakeUp() {
    this.state = 'morning';
    this.startDay();
  }

  targetDarkness() {
    if (this.state === 'night') return 1;
    if (this.state === 'summary') return DUSK_DARKNESS;
    return 0;
  }

  updateDarkness(delta) {
    const target = this.targetDarkness();
    const step = delta * DARKENING_SPEED;
    const difference = target - this.darkness;
    this.darkness += clamp(difference, -step, step);
  }

  draw() {
    this.drawKingCorner();
    this.drawPeople();
    this.place(this.ceiling, 0, 0, ROOM_SCALE);
    this.place(this.backdrop, 0, CEILING_HEIGHT, ROOM_SCALE);
    this.placeKingCorner();
    this.place(this.people, 0, CEILING_HEIGHT, ROOM_SCALE);
    this.output.fillStyle = `rgba(${NIGHT_COLOR}, ${this.darkness})`;
    this.output.fillRect(0, 0, this.output.canvas.width, this.output.canvas.height);
  }

  drawKingCorner() {
    this.kingCorner.clear();
    this.kingCorner.stamp(this.seatLayers.behind);
    this.king.draw(this.kingCorner, this.levels);
    this.kingCorner.stamp(this.seatLayers.front);
  }

  drawPeople() {
    const frontRope = { y: ROPE.frontY, draw: (layer) => layer.stamp(this.frontRope) };
    const treasure = { y: TREASURE_Y, draw: (layer) => layer.stamp(this.treasure) };
    const standing = [...this.queue.everyone(), frontRope, treasure];
    if (this.hasGuard) standing.push(this.guard);
    const fromBackToFront = standing.sort((a, b) => a.y - b.y);
    this.people.clear();
    fromBackToFront.forEach((thing) => thing.draw(this.people, this.levels));
  }

  // The king's corner grows from the middle of its lowest step, so it stays on the floor.
  placeKingCorner() {
    const growth = KING_SCALE / ROOM_SCALE;
    const left = KING_PLACE.x - THRONE.x * growth;
    const top = KING_PLACE.y - SEAT_FLOOR * growth;
    this.place(this.kingCorner, left, top + CEILING_HEIGHT, KING_SCALE);
  }

  // Draws a layer at a place given in room squares.
  place(layer, x, y, scale) {
    const left = Math.round(x * ROOM_SCALE);
    const top = Math.round(y * ROOM_SCALE);
    this.output.drawImage(layer.canvas, left, top, layer.width * scale, layer.height * scale);
  }
}
