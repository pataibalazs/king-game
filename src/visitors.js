// People in the hall: they walk, wait quietly, talk, and react to the king's answer.
const WALK_SPEED = 30;
const STEP_LENGTH = 7; // squares from one footstep to the next
const STEP_DRAWINGS = ['pass', 'push', 'stride', 'reach']; // counted back from the end of the way, so that people stop with their feet together
const WALK_SINK = 1; // in the middle of a step the body is one square lower
const SOFT_START = 5; // squares until somebody walks at full speed
const SOFT_STOP = 8;
const REACTION_DELAY = 0.5; // seconds between the king's seal and the visitor's reaction
const HOPS = [{ start: 0, length: 0.34, height: 3.2 }, { start: 0.42, length: 0.28, height: 1.8 }]; // two hops of joy
const HOP_CROUCH = 0.09; // seconds
const THANKFUL_NOD = { start: 0.85, length: 0.5, depth: 1.6 };
const ARROW = { every: 0.7, count: 2, start: { x: 24, y: 27 }, distance: 95, rise: 34, fall: 22 }; // seconds and squares
const BOW_SECONDS = 0.45; // how slowly a sad head goes down
// The hall is calm: people stand still, blink rarely, and only one of them looks around now and then.
const BLINK_EVERY = 16; // seconds
const BLINK_LENGTH = 0.13;
const TURN_BLINK = 0.09; // people blink when they turn their head, so the turn looks soft
const LOOK_AROUND_LENGTH = 1.4;
const LOOK_AROUND_EVERY = [14, 24]; // seconds, for the whole queue together

function randomBetween(low, high) {
  return low + Math.random() * (high - low);
}

// The drawing of the legs, and how much lower the body is, for the distance that is still ahead.
function walkingLegs(distanceLeft) {
  const drawing = Math.floor((distanceLeft / STEP_LENGTH) * STEP_DRAWINGS.length + 0.5) % STEP_DRAWINGS.length;
  return STEP_DRAWINGS[drawing];
}
function walkingSink(distanceLeft) {
  return WALK_SINK * (0.5 - 0.5 * Math.cos((distanceLeft / STEP_LENGTH) * 2 * Math.PI));
}

class Visitor {
  constructor(request, x, y) {
    this.request = request;
    this.look = request.look;
    this.x = x;
    this.y = y;
    this.flipped = true; // the king sits on the left
    this.path = [];
    this.delay = 0;
    this.speed = WALK_SPEED;
    this.isHurrying = false;
    this.onArrive = null;
    this.walkedDistance = 0;
    this.time = randomBetween(0, BLINK_EVERY); // so they do not blink together
    this.lookAroundLeft = 0;
    this.turnBlinkLeft = 0;
    this.isTalking = false;
    this.talkingShare = 0; // 0 is silent, 1 is in the middle of talking
    this.reaction = null; // 'happy' | 'sad'
    this.reactionTime = 0;
    this.gaveItem = false;
    this.shootingTime = 0;
  }

  walk(path, options = {}) {
    this.path = [...path];
    this.delay = options.delay || 0;
    this.speed = options.speed || WALK_SPEED;
    this.isHurrying = false;
    this.onArrive = options.onArrive || null;
    this.walkedDistance = 0;
  }

  react(reaction) {
    this.reaction = reaction;
    this.reactionTime = -REACTION_DELAY;
    this.isTalking = false;
    this.gaveItem = reaction === 'happy' && Boolean(this.request.givesItem);
  }

  get isWalking() {
    return this.path.length > 0 && this.delay <= 0;
  }

  // Where goods fly to and from: the hands, or the mouth of an animal.
  get hands() {
    const isWide = this.look.animal || this.look.members;
    const reach = isWide ? figureOf(this.look).front - 4 : 7;
    return { x: this.x + (this.flipped ? -reach : reach), y: this.y - 10 };
  }

  get distanceLeft() {
    let distance = 0;
    let from = this;
    this.path.forEach((place) => {
      distance += Math.hypot(place.x - from.x, place.y - from.y);
      from = place;
    });
    return distance;
  }

  update(delta) {
    this.time += delta;
    this.reactionTime += delta;
    this.lookAroundLeft -= delta;
    this.turnBlinkLeft -= delta;
    this.talkingShare = clamp(this.talkingShare + (this.isTalking ? delta : -delta) * 6, 0, 1);
    if (this.isShootingBack) this.shootingTime += delta;
    if (this.path.length === 0) return;
    if (this.delay > 0) {
      this.delay -= delta;
      return;
    }
    this.stepForward(delta);
  }

  // Slower at both ends of the way.
  paceNow() {
    const starting = 0.35 + this.walkedDistance / SOFT_START;
    const stopping = 0.3 + this.distanceLeft / SOFT_STOP;
    return Math.min(1, starting, stopping);
  }

  stepForward(delta) {
    const target = this.path[0];
    const distanceX = target.x - this.x;
    const distanceY = target.y - this.y;
    const distance = Math.hypot(distanceX, distanceY);
    const step = this.speed * this.paceNow() * delta;
    if (Math.abs(distanceX) > 0.5) this.turnTo(distanceX < 0);
    if (distance > step) {
      const before = this.distanceLeft;
      this.x += (distanceX / distance) * step;
      this.y += (distanceY / distance) * step;
      this.walkedDistance += step;
      this.listenToSteps(before, this.distanceLeft);
      return;
    }
    this.x = target.x;
    this.y = target.y;
    this.path.shift();
    const hasArrived = this.path.length === 0;
    if (hasArrived && this.onArrive) this.onArrive();
  }

  turnTo(flipped) {
    if (this.flipped === flipped) return;
    this.flipped = flipped;
    this.turnBlinkLeft = TURN_BLINK;
  }

  // A foot comes down at the beginning of every stride.
  listenToSteps(before, after) {
    const isStep = walkingLegs(before) !== 'stride' && walkingLegs(after) === 'stride';
    const isNearKing = this.reaction || this.x < QUEUE_PLACES[1].x; // the rest of the queue moves quietly
    if (isStep && isNearKing) sound.step();
  }

  lookAround() {
    this.lookAroundLeft = LOOK_AROUND_LENGTH;
  }

  get isLookingAround() {
    const isFree = !this.isWalking && !this.isTalking && !this.reaction;
    return isFree && this.lookAroundLeft > 0;
  }

  get isTurningHead() {
    const sinceLook = LOOK_AROUND_LENGTH - this.lookAroundLeft;
    const isLookEdge = this.isLookingAround && (sinceLook < TURN_BLINK || this.lookAroundLeft < TURN_BLINK);
    return isLookEdge || this.turnBlinkLeft > 0;
  }

  // What is drawn: the feet, the face and the thing in the hand.
  pose() {
    const hasReacted = this.reaction && this.reactionTime > 0;
    const isSad = hasReacted && this.reaction === 'sad';
    const isHappy = hasReacted && this.reaction === 'happy';
    const isBlinking = this.time % BLINK_EVERY < BLINK_LENGTH || this.isTurningHead;
    const pose = {
      ...STANDING,
      legs: this.isWalking ? walkingLegs(this.distanceLeft) : restingLegs(this.look, this.time),
      eyesClosed: isBlinking || (isSad && !this.isWalking),
      mouthOpen: this.isTalking && Math.floor(this.time / 0.13) % 2 === 0,
      headTurned: this.isLookingAround,
      smiling: isHappy,
      itemHidden: this.gaveItem && this.isWalking,
    };
    return this.isShootingBack ? { ...pose, isShooting: true } : pose;
  }

  // An archer who got a no turns around on his way out, see look.shootsBack.
  get isShootingBack() {
    const isLeaving = this.isWalking && !this.flipped;
    return Boolean(this.look.shootsBack) && this.reaction === 'sad' && isLeaving;
  }

  // Two arrows, one after the other, fly back into the hall. Only at the beginning, and above the heads: the next guest is
  // already on the way.
  drawArrow(painter) {
    const flown = this.shootingTime / ARROW.every;
    if (flown >= ARROW.count) return;
    const share = flown % 1;
    const x = this.x - ARROW.start.x - ARROW.distance * share;
    const y = this.y - ARROW.start.y - ARROW.rise * share + ARROW.fall * share ** 2;
    painter.rect(x, y, 9, 1, PALETTE.wood[4]);
    painter.rect(x - 2, y, 2, 1, PALETTE.stone[4]);
    painter.rect(x + 7, y - 1, 2, 3, PALETTE.red[3]);
  }

  // Where the parts are compared with standing still, in squares: { lift, sink, headDrop }, see stampPerson.
  motion() {
    const motion = { lift: 0, sink: this.isWalking ? walkingSink(this.distanceLeft) : 0, headDrop: 0 };
    if (this.reaction === 'sad') motion.headDrop = smooth(shareOf(this.reactionTime, 0, BOW_SECONDS));
    if (wantsLessMotion.matches) return motion;
    motion.lift += hoverOf(this.look, this.time);
    if (this.reaction === 'happy') this.addJoy(motion);
    motion.headDrop += this.talkingShare * 0.45 * Math.sin(this.time * 11) ** 2;
    return motion;
  }

  // Knees bend before and after a hop, then comes a thankful nod.
  addJoy(motion) {
    const time = this.reactionTime;
    HOPS.forEach(({ start, length, height }) => {
      motion.lift += height * arch(shareOf(time, start, length));
      motion.sink += arch(shareOf(time, start - HOP_CROUCH, HOP_CROUCH)) + arch(shareOf(time, start + length, HOP_CROUCH * 1.4));
    });
    motion.headDrop += THANKFUL_NOD.depth * smooth(arch(shareOf(time, THANKFUL_NOD.start, THANKFUL_NOD.length)));
  }

  draw(painter, levels, light) {
    const sprite = personSprite(this.look, this.pose(), this.flipped, levels.bread);
    const motion = this.motion();
    const { shadow } = figureOf(this.look);
    drawShadow(painter, this.x + (this.flipped ? -shadow.x : shadow.x), this.y, shadow.radius - motion.lift * 0.5);
    stampPerson(painter, sprite, this.x, this.y, motion, light);
    if (this.isShootingBack && !wantsLessMotion.matches) this.drawArrow(painter);
  }
}

// The guard watches the queue and sometimes looks around. He marches in on the first morning when he is needed.
const GUARD_DOOR_X = -16;
const GUARD_SPEED = 20;

class Guard {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.time = 0;
    this.distanceLeft = 0;
    this.hasSocks = false; // see lasting/socks.js
  }

  enter() {
    if (wantsLessMotion.matches) return;
    this.distanceLeft = this.x - GUARD_DOOR_X;
    sound.play('armour', { volume: 0.3 });
  }

  update(delta) {
    this.time += delta;
    const before = this.distanceLeft;
    const pace = Math.min(1, 0.3 + this.distanceLeft / SOFT_STOP);
    this.distanceLeft = Math.max(0, this.distanceLeft - GUARD_SPEED * pace * delta);
    const isStep = before > 0 && walkingLegs(before) !== 'stride' && walkingLegs(this.distanceLeft) === 'stride';
    if (isStep) sound.play('armour', { volume: 0.22, tone: randomBetween(-1, 1) });
  }

  draw(painter, levels, light) {
    const look = { ...guardLookFor(levels.gold), socks: this.hasSocks };
    const moment = this.time % 40;
    const isWalking = this.distanceLeft > 0;
    const pose = {
      ...STANDING,
      legs: isWalking ? walkingLegs(this.distanceLeft) : 'stand',
      eyesClosed: this.time % 11 < BLINK_LENGTH || Math.abs(moment - 30) < TURN_BLINK,
      headTurned: moment > 30 && moment < 30 + LOOK_AROUND_LENGTH,
    };
    const sprite = personSprite(look, pose, false, levels.bread);
    const x = this.x - this.distanceLeft;
    drawShadow(painter, x, this.y, 7);
    stampPerson(painter, sprite, x, this.y, { sink: isWalking ? walkingSink(this.distanceLeft) : 0 }, light);
  }
}

// Places from the first person to the last one. The first one stops at a respectful distance from the king.
const QUEUE_Y = 83 + FORWARD;
const EXIT_Y = 110; // people leave in front of everybody
const QUEUE_PLACES = [
  { x: 125, y: QUEUE_Y }, // the one who speaks; the others keep a bigger distance from him
  { x: 166, y: QUEUE_Y }, { x: 191, y: QUEUE_Y }, // two more can be seen, both of them whole
  { x: 222, y: QUEUE_Y }, { x: 246, y: QUEUE_Y }, { x: 270, y: QUEUE_Y }, // the others wait behind the edge of the picture
];
const SEEN_IN_QUEUE = 3;
const QUEUE_ENTRANCE = { x: 289, y: QUEUE_Y };
const EXIT_PATH = [{ x: 127, y: 101 }, { x: 135, y: EXIT_Y }]; // everybody turns around and goes back
const EXIT_X = 222;
const EXIT_SPEED = 38;
const SAD_EXIT_SPEED = 29;

class Queue {
  // "guestsLeft" is how many people still come today. Those of tomorrow are chosen already, but nobody sees them yet.
  constructor(audience, guestsLeft) {
    this.audience = audience;
    this.guestsLeft = guestsLeft;
    this.visitors = [];
    this.leaving = [];
    this.onFirstReady = null;
    this.untilLookAround = randomBetween(...LOOK_AROUND_EVERY);
    QUEUE_PLACES.forEach(() => this.addVisitor());
    // Everybody starts one place behind, so the game opens with the queue stepping forward.
    const places = [...this.places(), QUEUE_ENTRANCE];
    this.visitors.forEach((visitor, i) => { visitor.x = places[i + 1].x; });
  }

  get first() {
    return this.visitors[0];
  }

  addVisitor() {
    const present = this.everyone().map(({ request }) => request.name);
    const request = this.audience.next(present);
    const visitor = new Visitor(request, QUEUE_ENTRANCE.x, QUEUE_ENTRANCE.y);
    this.visitors.push(visitor);
  }

  // Where everybody should stand. A cow needs more room than a person, then the others stand a bit further back.
  // Nobody is cut in half by the edge of the picture: who does not fit in any more waits behind it, and so do the
  // people of tomorrow.
  places() {
    let edge = 0; // where the last one ends
    let isFull = false;
    return this.visitors.map(({ look }, i) => {
      const { front, back } = figureOf(look);
      const wanted = Math.max(QUEUE_PLACES[i].x, edge + front);
      const isCut = wanted + back >= VIEW.width;
      const isForTomorrow = i >= this.guestsLeft;
      isFull = isFull || isForTomorrow || i >= SEEN_IN_QUEUE || (i > 0 && isCut);
      const x = isFull ? Math.max(wanted, VIEW.width + front + 1) : wanted;
      edge = x + back + 1;
      return { x, y: QUEUE_Y };
    });
  }

  stepForward() {
    const places = this.places();
    this.visitors.forEach((visitor, i) => {
      const place = places[i];
      const onArrive = i === 0 ? this.onFirstReady : null;
      visitor.walk([place], { delay: 0.15 + i * 0.16, onArrive });
    });
  }

  // Others come instead of some of tomorrow's people. All of them still wait where nobody sees them.
  replaceRequests(requests) {
    const before = this.visitors;
    const places = before.map(({ x, y }) => ({ x, y }));
    this.visitors = requests.map((request, i) => {
      const { x, y } = places[i];
      const known = before.find((visitor) => visitor.request === request);
      const visitor = known ?? new Visitor(request, x, y);
      return Object.assign(visitor, { x, y });
    });
  }

  // The people of a new day walk in.
  beginDay(guestCount) {
    this.guestsLeft = guestCount;
    this.stepForward();
  }

  sendFirstAway() {
    const visitor = this.visitors.shift();
    this.guestsLeft -= 1;
    const speed = visitor.reaction === 'sad' ? SAD_EXIT_SPEED : EXIT_SPEED;
    const end = { x: Math.max(EXIT_X, VIEW.width + figureOf(visitor.look).back + 1), y: EXIT_Y };
    visitor.walk([...EXIT_PATH, end], { speed, onArrive: () => this.removeLeaving(visitor) });
    this.leaving.push(visitor);
    this.addVisitor();
    this.stepForward();
  }

  // Everybody walks faster on the way that is still ahead, and nobody waits before the first step.
  hurry(times) {
    const isStill = ({ path }) => path.length === 0;
    const hurrying = this.everyone().filter((visitor) => !isStill(visitor) && !visitor.isHurrying);
    hurrying.forEach((visitor) => {
      visitor.isHurrying = true;
      visitor.delay = 0;
      visitor.speed *= times;
    });
  }

  removeLeaving(visitor) {
    this.leaving = this.leaving.filter((other) => other !== visitor);
    forgetDrawings(visitor.look);
  }

  everyone() {
    return [...this.visitors, ...this.leaving];
  }

  update(delta) {
    this.everyone().forEach((visitor) => visitor.update(delta));
    this.untilLookAround -= delta;
    if (this.untilLookAround > 0) return;
    const chosenIndex = Math.floor(randomBetween(1, this.visitors.length)); // never the one who is talking
    this.visitors[chosenIndex].lookAround();
    this.untilLookAround = randomBetween(...LOOK_AROUND_EVERY);
  }
}
