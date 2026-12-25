// What the king sees while he travels, see journey.js: the land runs past, somebody stands at the side of the road, the coachman
// brakes, and after the answer the carriage rolls on. The game goes on as always: only the queue is another one, for on the road
// nobody walks to the king. He comes to them.
const ROLL = { speed: 46, start: 1.1, stop: 1.7, squares: 152, first: 118, away: 105, in: 84, hurry: 2.4, hurrying: 5 }; // squares per second; seconds until the full speed and until he stands; the way between two stops, to the first one, from the last one, and at the goal
const ROAD_STAND = { x: 132, y: 91 }; // where somebody waits when the carriage stands
const ROAD_LEFT = -34; // whoever is so far behind is gone
const BOARDING = { speed: 62, hop: 0.34, height: 7 }; // along the horses to the step, then up into the seat
const LAND_BLEND = 1.5; // seconds until another land is there
const STILL_BLEND = 0.8; // the same with less motion, where the picture does not run
const VEIL_SPOTS = { hall: { x: 47, y: 48 }, road: { x: 70, y: 66 } };
const ROAD_THUMB = { x: -19, y: 13 }; // the thumb of the king stands beside his crown, see thumb.js
const ROAD_COLOR = 0.6; // how much of the colour of the hour lies on the road; in the hall it is only behind the windows
const LAMPS_FROM = 0.1; // of the darkness outside
const GALLOP = { every: 1.5, volume: 0.1 };
const NO_MAP = 'The map is at home, sire. But Hobbs knows the way. Almost all of it.';

// How far the carriage is after some seconds. It starts softly, runs, and brakes softly; the way is added up exactly, so it
// always comes to stand on the right square.
class Roll {
  constructor(from, squares, { start = ROLL.start, stop = ROLL.stop } = {}) {
    Object.assign(this, { from, squares, start, stop, time: 0, rate: 1 });
    this.run = Math.max(0, squares / ROLL.speed - (start + stop) / 2);
  }

  get isOver() {
    return this.time >= this.start + this.run + this.stop;
  }

  // From 0 to 1.
  get speed() {
    const { time, start, run, stop } = this;
    if (time < start) return smooth(time / start);
    return 1 - smooth(shareOf(time, start + run, stop));
  }

  get way() {
    const { from, squares, time, start, run, stop } = this;
    if (this.isOver) return from + squares;
    const soft = (share) => share ** 3 - share ** 4 / 2; // smooth() added up
    const seconds = start * (start > 0 ? soft(Math.min(1, time / start)) : 0) + clamp(time - start, 0, run) + (() => {
      const share = shareOf(time, start + run, stop);
      return stop * (share - soft(share));
    })();
    return from + seconds * ROLL.speed;
  }

  // "isHurrying": the king has tapped. The horses get faster, but not from one picture to the next.
  update(delta, isHurrying) {
    const wanted = isHurrying ? ROLL.hurry : 1;
    this.rate += clamp(wanted - this.rate, -delta * ROLL.hurrying, delta * ROLL.hurrying);
    this.time += delta * this.rate;
  }
}

// The people of the road. Everybody but the first one is still unknown, see strangerAt() in journey.js.
class RoadQueue extends Queue {
  static from(queue, road) {
    const roadQueue = Object.assign(Object.create(RoadQueue.prototype), queue, { road, leaving: [] });
    roadQueue.visitors.forEach((visitor) => Object.assign(visitor, { path: [], onArrive: null }));
    return roadQueue;
  }

  // In the hall everybody waits outside again.
  toHall() {
    const { road, ...queue } = this;
    const hallQueue = Object.assign(Object.create(Queue.prototype), queue, { leaving: [] });
    const places = [...hallQueue.places(), QUEUE_ENTRANCE];
    hallQueue.visitors.forEach((visitor, i) => {
      Object.assign(visitor, { path: [], onArrive: null });
      visitor.placeAt(places[i + 1].x, QUEUE_Y);
    });
    return hallQueue;
  }

  // The next one is chosen now, so the king sees him from far away.
  stepForward() {
    if (this.guestsLeft <= 0) return;
    const { first } = this;
    first.request = first.request.atThrone?.() ?? first.request;
    first.look = first.request.look;
    this.road.rollTo(first);
  }

  sendFirstAway() {
    const visitor = this.visitors.shift();
    this.guestsLeft -= 1;
    this.leaving.push(visitor);
    this.addVisitor();
    this.road.leave(visitor, () => {
      if (this.guestsLeft > 0) this.stepForward();
      else this.road.rollAway();
    });
  }

  hurry() {
    this.road.isHurrying = true;
  }
}

class JourneyRoad {
  constructor(game, journeys) {
    this.game = game;
    this.journeys = journeys;
    this.isShown = false;
    this.isAtRest = false; // he has arrived, and has seen what waits there
  }

  // ---- from the hall to the road, and home again
  // The doors are open. The picture closes, and when it opens again the horses are running already.
  setOff() {
    const { places } = kingdom;
    this.prepare();
    places.veil.start(VEIL_SPOTS.hall, VEIL_SPOTS.road, () => this.show());
    sound.play('button-in');
    sound.play('iris', { volume: 0.25 });
    const { title, goal } = JOURNEYS[this.journeys.now.kind];
    this.game.outcome.ribbon.tell({ text: goal, name: title, wait: 0.9 });
  }

  // The page was closed on the way.
  goOn() {
    const { game } = this;
    this.prepare();
    this.show();
    if (game.isDayOver) this.enterGoal();
    else game.queue.stepForward();
  }

  prepare() {
    const { game } = this;
    this.carriage = new RoyalCarriage(game);
    this.carriage.build();
    this.carriage.coachman = COACHMAN.look;
    Object.assign(this, { way: 0, wind: 0, roll: null, still: null, first: null, boarding: null, props: [], goal: null, isAtRest: false, isHurrying: false, isFirstRoll: true, blend: 1, oldLand: null, untilGallop: 0, untilVeil: null });
    this.land = this.buildLand(this.journeys.now.land);
    this.load();
    game.queue = RoadQueue.from(game.queue, this);
  }

  buildLand(id) {
    return new Land(id, kingdom.part('seasons').season);
  }

  show() {
    this.isShown = true;
    kingdom.places.openMap = () => {
      if (kingdom.places.messages.length === 0) kingdom.places.announce(NO_MAP);
    };
  }

  goHome() {
    if (!this.isShown) return;
    const { game } = this;
    this.isShown = false;
    delete kingdom.places.openMap;
    game.queue = game.queue.toHall();
    game.bubble.root.classList.remove('is-from-road', 'is-from-box', 'is-from-seat');
    Object.assign(this, { land: null, oldLand: null, carriage: null, goal: null, props: [], still: null, lightPainter: null });
  }

  // What lies in the carriage, and who sits in it.
  load() {
    const { now } = this.journeys;
    const { people } = JOURNEYS[now.kind];
    this.carriage.horseCount = now.horses;
    this.guest = now.guest ? { look: people[now.guest].look } : null;
    this.carriage.aboard = [...now.things.map((thing) => ({ thing })), ...(this.guest ? [this.guest] : [])];
  }

  // ---- the way
  get stop() {
    return this.first?.stop;
  }

  // The first part of the way has begun behind the closed picture.
  rollTo(visitor) {
    const { request } = visitor;
    const name = request.id.split(':')[2];
    const { prop } = JOURNEYS[this.journeys.now.kind].stops.get(name);
    const squares = this.isFirstRoll ? ROLL.first : ROLL.squares;
    const seat = this.journeys.seatOf(name);
    this.load();
    this.first = { visitor, seat, stop: this.way + squares };
    if (seat) visitor.placeAt(CARRIAGE_SEATS[seat].x, CARRIAGE_SEATS[seat].y);
    if (prop) this.props.push(new StopProp(prop, this.stop));
    this.start(squares, this.isFirstRoll ? { start: 0 } : {}, () => this.arriveAtStop());
    this.changeLand();
    this.isFirstRoll = false;
  }

  // With less motion nothing runs: the picture of the next stop comes softly over the last one.
  start(squares, softness, onStop) {
    this.isHurrying = false;
    this.onStop = onStop;
    if (wantsLessMotion.matches) {
      this.still = { time: 0, picture: this.isShown ? this.copyPicture() : null };
      this.way += squares;
    } else this.roll = new Roll(this.way, squares, softness);
  }

  copyPicture() {
    const { canvas } = this.game.output;
    const copy = document.createElement('canvas');
    Object.assign(copy, { width: canvas.width, height: canvas.height });
    copy.getContext('2d').drawImage(canvas, 0, 0);
    return copy;
  }

  // Another road was chosen. The new land comes out of the old one while the carriage rolls.
  changeLand() {
    const { land } = this.journeys.now;
    if (this.land.id === land) return;
    this.oldLand = wantsLessMotion.matches ? null : this.land;
    this.land = this.buildLand(land);
    this.blend = this.oldLand ? 0 : 1;
  }

  arriveAtStop() {
    const { visitor } = this.first;
    const wheel = this.props.find(({ name, stop }) => name === 'wheel' && stop === this.stop);
    this.carriage.brokenWheel = Boolean(wheel);
    if (wheel) sound.play('smash', { volume: 0.3 });
    const { game } = this;
    if (!this.first.seat) visitor.turnTo(true);
    game.greetFirst();
    if (!this.first.seat) return;
    const height = figureOf(visitor.look).height + QUEUE_Y - visitor.y; // on a seat one is higher than on the floor of the hall
    game.bubble.root.style.setProperty('--raise', Math.max(0, height - UNDER_BUBBLE - 5));
  }

  // The king has answered. Whoever comes along walks to the carriage first.
  leave(visitor, onReady) {
    const { now } = this.journeys;
    const name = visitor.request.id.split(':')[2];
    const { person, effects } = JOURNEYS[now.kind].stops.get(name);
    const done = effects[visitor.reaction === 'happy' ? 'yes' : 'no'];
    const { seat } = this.first;
    visitor.stop = this.stop;
    visitor.isSeated = Boolean(seat);
    this.first = null;
    this.carriage.brokenWheel = false; // Hobbs is quick
    this.props.filter(({ stop }) => stop === visitor.stop).forEach((prop) => prop.answer(done, visitor.reaction === 'happy'));
    if (done.some((effect) => effect.startsWith('thing')) && !seat) visitor.look = this.withoutItem(visitor.look);
    const isBoarding = done.includes(`guest ${person}`);
    if (isBoarding && !wantsLessMotion.matches) this.boarding = { visitor, time: 0, onReady };
    else {
      if (isBoarding) visitor.isSeated = true;
      onReady();
    }
  }

  withoutItem({ item, ...look }) {
    return { ...look, id: `${look.id}-empty` };
  }

  rollAway() {
    this.load();
    this.first = null;
    this.start(ROLL.away, {}, () => {});
    this.untilVeil = wantsLessMotion.matches ? STILL_BLEND : 1.7;
  }

  closeVeil() {
    this.untilVeil = null;
    kingdom.places.veil.start(VEIL_SPOTS.road, VEIL_SPOTS.road, () => this.enterGoal());
  }

  // ---- the end of the day
  // What waits there is decided now, but it is told when the carriage stands.
  enterGoal() {
    const { journeys } = this;
    const { now } = journeys;
    const wasThere = Boolean(now.end);
    this.game.queue.leaving = [];
    this.load();
    Object.assign(this, { oldLand: null, blend: 1, first: null, props: [], wasThere });
    this.goal = new Arrival(JOURNEYS[now.kind].scene, wasThere ? now.end : journeys.findEnd().name, now);
    this.land = this.goal.land;
    this.way = this.goal.stop - (wasThere ? 0 : ROLL.in);
    this.roll = null;
    if (wasThere) this.isAtRest = true;
    else this.start(ROLL.in, { start: 0, stop: 2.4 }, () => this.reachGoal());
  }

  reachGoal() {
    this.journeys.arrive();
    this.goal.celebrate();
    this.isAtRest = true;
  }

  // ---- every frame
  update(delta) {
    const { game, carriage } = this;
    if (game.state === 'evening' && this.untilVeil !== null) {
      this.untilVeil -= delta;
      if (this.untilVeil <= 0) this.closeVeil();
    }
    this.wind += delta;
    this.updateRoll(delta);
    this.updateBoarding(delta);
    this.blend = Math.min(1, this.blend + delta / LAND_BLEND);
    if (this.blend === 1) this.oldLand = null;
    carriage.lamps = smooth(shareOf(game.viewDarkness, LAMPS_FROM, 0.2));
    this.goal?.update(delta);
    this.watchPeople();
    this.showSpeaker();
  }

  updateRoll(delta) {
    const { carriage, roll, still } = this;
    if (still) {
      still.time += delta;
      carriage.roll(0, 0, delta);
      if (still.time < STILL_BLEND) return;
      this.still = null;
      this.onStop();
      return;
    }
    if (!roll) {
      carriage.roll(0, 0, delta);
      return;
    }
    const before = this.way;
    roll.update(delta, this.isHurrying);
    this.way = roll.way;
    carriage.roll(this.way - before, roll.speed, delta);
    this.untilGallop -= delta;
    if (this.untilGallop <= 0 && roll.speed > 0.6) {
      this.untilGallop = GALLOP.every;
      sound.play('gallop', { volume: GALLOP.volume, tone: -2 });
    }
    if (!roll.isOver) return;
    this.roll = null;
    this.onStop();
  }

  updateBoarding(delta) {
    const { boarding } = this;
    if (!boarding) return;
    const { visitor, onReady } = boarding;
    boarding.time += delta;
    if (boarding.time < 0.45) return; // two hops of joy first
    if (!boarding.isWalking) {
      boarding.isWalking = true;
      visitor.reaction = null;
      visitor.walk([{ x: CARRIAGE_SEATS.guest.x + 6, y: ROAD_STAND.y }], { speed: BOARDING.speed, onArrive: () => { boarding.hop = 0; } });
      return;
    }
    if (boarding.hop === undefined) return;
    boarding.hop += delta;
    const share = shareOf(boarding.hop, 0, BOARDING.hop);
    const { x, y } = CARRIAGE_SEATS.guest;
    visitor.x = x + 6 * (1 - share);
    visitor.y = ROAD_STAND.y + (y - ROAD_STAND.y) * share - BOARDING.height * arch(share);
    if (share < 1) return;
    visitor.isSeated = true;
    this.boarding = null;
    sound.play('sit', { volume: 0.5 });
    onReady();
  }

  // Everybody at the side of the road belongs to the land, so he moves with it.
  watchPeople() {
    const { queue } = this.game;
    queue.leaving.forEach((visitor) => {
      if (visitor.isSeated || this.boarding?.visitor === visitor) return;
      visitor.placeAt(this.placeOf(visitor.stop), ROAD_STAND.y);
      if (visitor.x < 58 && !visitor.partner) visitor.turnTo(false); // they look after him
    });
    queue.leaving.filter((visitor) => visitor.stop - this.way < ROAD_LEFT - ROAD_STAND.x).forEach((visitor) => queue.removeLeaving(visitor));
    this.props = this.props.filter((prop) => prop.stop - this.way > prop.last);
    if (this.first && !this.first.seat) this.first.visitor.placeAt(this.placeOf(this.stop), ROAD_STAND.y);
  }

  placeOf(stop) {
    return ROAD_STAND.x + stop - this.way;
  }

  // Who has the word: the coachman on his box, whoever sits opposite the king, or somebody at the road.
  get speaker() {
    const { bubble, state } = this.game;
    if (!this.first || !['asking', 'reacting'].includes(state)) return null;
    if (this.first.seat) return this.first.seat;
    return bubble.name.textContent === COACHMAN.name ? 'box' : null;
  }

  // The bubble stands over the one who speaks, see journey.css.
  showSpeaker() {
    const { speaker, carriage, guest } = this;
    const { root } = this.game.bubble;
    const isTalking = Boolean(speaker && this.first.visitor.isTalking);
    if (this.first) {
      root.classList.toggle('is-from-road', !speaker);
      root.classList.toggle('is-from-box', speaker === 'box');
      root.classList.toggle('is-from-seat', speaker === 'guest');
    }
    carriage.isCoachmanTalking = speaker === 'box' && isTalking;
    carriage.isCoachmanTurned = speaker === 'box';
    if (guest) guest.isTalking = speaker === 'guest' && isTalking;
  }

  // ---- the picture
  draw(painter) {
    const { game, still } = this;
    const darkness = smooth(Math.max(game.viewDarkness, game.darkness));
    this.drawWorld(painter);
    daylight.multiply(painter, mixed([255, 255, 255], daylight.now.outside, ROAD_COLOR));
    if (darkness > 0) painter.rect(0, -CEILING_HEIGHT, VIEW.width, VIEW.height + CEILING_HEIGHT, `rgba(${NIGHT_COLOR}, ${darkness})`);
    const isAsleep = game.state === 'night' || game.state === 'morning';
    if (!isAsleep) {
      if (this.goal) this.drawGoalLights(painter, darkness);
      this.carriage.drawLampLight(painter);
      this.drawThumb(painter);
    }
    if (still?.picture) {
      painter.faded(1 - smooth(shareOf(still.time, 0, STILL_BLEND)), () => painter.context.drawImage(still.picture, 0, 0));
    }
  }

  // The windows shine behind the carriage and the people, so whatever stands in front of them is cut out.
  drawGoalLights(painter, darkness) {
    const { canvas } = this.game.output;
    if (!this.lightPainter) {
      const lights = Object.assign(document.createElement('canvas'), { width: canvas.width, height: canvas.height });
      this.lightPainter = new RoomPainter(lights.getContext('2d'));
      this.lightPainter.context.imageSmoothingEnabled = false;
    }
    const { context } = this.lightPainter;
    context.clearRect(0, 0, canvas.width, canvas.height);
    this.goal.drawLights(this.lightPainter, this.way, darkness);
    context.globalCompositeOperation = 'destination-out';
    this.goal.drawPeople(this.lightPainter, this.way);
    this.carriage.draw(this.lightPainter);
    context.globalCompositeOperation = 'source-over';
    painter.context.drawImage(context.canvas, 0, 0);
  }

  drawWorld(painter) {
    const { way, wind, carriage, land, oldLand, blend, props, goal } = this;
    const share = smooth(blend);
    (oldLand ?? land).drawBehindRoad(painter, way, wind);
    if (oldLand) painter.faded(share, () => land.drawBehindRoad(painter, way, wind));
    goal?.drawBehind(painter, way);
    props.forEach((prop) => prop.draw(painter, way));
    this.drawPeople(painter);
    goal?.drawPeople(painter, way);
    carriage.draw(painter);
    if (oldLand) painter.faded(1 - share, () => oldLand.drawInFront(painter, way, wind));
    painter.faded(oldLand ? share : 1, () => land.drawInFront(painter, way, wind));
  }

  drawPeople(painter) {
    const { game } = this;
    const { levels, queue } = game;
    const light = { dim: 0, lit: 0 };
    queue.leaving.filter(({ isSeated }) => !isSeated).forEach((visitor) => visitor.draw(painter, levels, light));
    if (!this.first || this.first.seat || queue.first !== this.first.visitor) return;
    const { visitor } = this.first;
    const { isTalking } = visitor;
    visitor.isTalking = isTalking && !this.speaker; // Hobbs says it for him
    visitor.draw(painter, levels, light);
    visitor.isTalking = isTalking;
  }

  drawThumb(painter) {
    const { context } = painter;
    context.save();
    context.translate(ROAD_THUMB.x * ROOM_SCALE, ROAD_THUMB.y * ROOM_SCALE);
    kingdom.part('thumb').drawInFront(painter);
    context.restore();
  }
}
