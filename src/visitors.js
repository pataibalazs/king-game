// People in the hall: they walk, wait quietly, talk, and react to the king's answer.
const WALK_SPEED = 30;
const STEP_LENGTH = 3.5;
const NOD_TIMES = [[0.2, 0.5], [0.8, 1.1]]; // two slow thankful nods, in seconds after the answer
// The hall is calm: people stand still, blink rarely, and only one of them looks around now and then.
const BLINK_EVERY = 16; // seconds
const BLINK_LENGTH = 0.13;
const LOOK_AROUND_LENGTH = 1.4;
const LOOK_AROUND_EVERY = [14, 24]; // seconds, for the whole queue together

function randomBetween(low, high) {
  return low + Math.random() * (high - low);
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
    this.onArrive = null;
    this.walkedDistance = 0;
    this.time = randomBetween(0, BLINK_EVERY); // so they do not blink together
    this.lookAroundLeft = 0;
    this.isTalking = false;
    this.reaction = null; // 'happy' | 'sad'
    this.reactionTime = 0;
    this.gaveItem = false;
  }

  walk(path, options = {}) {
    this.path = [...path];
    this.delay = options.delay || 0;
    this.speed = options.speed || WALK_SPEED;
    this.onArrive = options.onArrive || null;
  }

  react(reaction) {
    this.reaction = reaction;
    this.reactionTime = 0;
    this.isTalking = false;
    this.gaveItem = reaction === 'happy' && Boolean(this.request.givesItem);
  }

  get isWalking() {
    return this.path.length > 0 && this.delay <= 0;
  }

  update(delta) {
    this.time += delta;
    this.reactionTime += delta;
    this.lookAroundLeft -= delta;
    if (this.path.length === 0) return;
    if (this.delay > 0) {
      this.delay -= delta;
      return;
    }
    this.stepForward(delta);
  }

  stepForward(delta) {
    const target = this.path[0];
    const distanceX = target.x - this.x;
    const distanceY = target.y - this.y;
    const distance = Math.hypot(distanceX, distanceY);
    const step = this.speed * delta;
    if (Math.abs(distanceX) > 0.5) this.flipped = distanceX < 0;
    if (distance > step) {
      this.x += (distanceX / distance) * step;
      this.y += (distanceY / distance) * step;
      this.walkedDistance += step;
      return;
    }
    this.x = target.x;
    this.y = target.y;
    this.path.shift();
    const hasArrived = this.path.length === 0;
    if (hasArrived && this.onArrive) this.onArrive();
  }

  lookAround() {
    this.lookAroundLeft = LOOK_AROUND_LENGTH;
  }

  get isLookingAround() {
    const isFree = !this.isWalking && !this.isTalking && !this.reaction;
    return isFree && this.lookAroundLeft > 0;
  }

  legs() {
    if (!this.isWalking) return 'stand';
    const isStep = Math.floor(this.walkedDistance / STEP_LENGTH) % 2 === 0;
    return isStep ? 'stride' : 'pass';
  }

  pose() {
    const isSad = this.reaction === 'sad';
    const isHappy = this.reaction === 'happy';
    const isThanking = isHappy && NOD_TIMES.some(([from, to]) => this.reactionTime > from && this.reactionTime < to);
    const isBlinking = this.time % BLINK_EVERY < BLINK_LENGTH;
    return {
      ...STANDING,
      legs: this.legs(),
      eyesClosed: isBlinking || (isSad && !this.isWalking),
      mouthOpen: this.isTalking && Math.floor(this.time / 0.16) % 2 === 0,
      headDown: isSad || isThanking,
      headTurned: this.isLookingAround,
      smiling: isHappy,
      itemHidden: this.gaveItem && this.isWalking,
    };
  }

  draw(layer, levels) {
    const pose = this.pose();
    const sprite = personSprite(this.look, pose, this.flipped, levels.bread);
    drawShadow(layer, this.x, this.y, 7);
    layer.stamp(sprite, this.x - SPRITE.footX, this.y - SPRITE.footY);
  }
}

// The guard watches the queue and sometimes looks around.
class Guard {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.time = 0;
  }

  update(delta) {
    this.time += delta;
  }

  draw(layer, levels) {
    const look = guardLookFor(levels.gold);
    const moment = this.time % 40;
    const pose = {
      ...STANDING,
      eyesClosed: this.time % 11 < BLINK_LENGTH,
      headTurned: moment > 30 && moment < 30 + LOOK_AROUND_LENGTH,
    };
    const sprite = personSprite(look, pose, false, levels.bread);
    drawShadow(layer, this.x, this.y, 7);
    layer.stamp(sprite, this.x - SPRITE.footX, this.y - SPRITE.footY);
  }
}

// Places from the first person to the last one. The first one stops at a respectful distance from the king.
const QUEUE_Y = 83 + FORWARD;
const EXIT_Y = 110; // people leave in front of everybody
const QUEUE_PLACES = [
  { x: 125, y: QUEUE_Y }, // the one who speaks; the others keep a bigger distance from him
  { x: 160, y: QUEUE_Y }, { x: 184, y: QUEUE_Y }, { x: 208, y: QUEUE_Y }, { x: 232, y: QUEUE_Y }, { x: 256, y: QUEUE_Y },
];
const QUEUE_ENTRANCE = { x: 275, y: QUEUE_Y };
const EXIT_PATH = [{ x: 127, y: 101 }, { x: 135, y: EXIT_Y }, { x: 222, y: EXIT_Y }]; // everybody turns around and goes back
const EXIT_SPEED = 38;

class Queue {
  constructor(requests) {
    this.requests = requests;
    this.nextRequestIndex = 0;
    this.visitors = [];
    this.leaving = [];
    this.onFirstReady = null;
    this.untilLookAround = randomBetween(...LOOK_AROUND_EVERY);
    // Everybody starts one place behind, so the game opens with the queue stepping forward.
    QUEUE_PLACES.forEach((_, i) => {
      const start = QUEUE_PLACES[i + 1] || QUEUE_ENTRANCE;
      this.addVisitor(start);
    });
  }

  get first() {
    return this.visitors[0];
  }

  addVisitor(start) {
    const request = this.requests[this.nextRequestIndex % this.requests.length];
    this.nextRequestIndex += 1;
    const visitor = new Visitor(request, start.x, start.y);
    this.visitors.push(visitor);
  }

  stepForward() {
    this.visitors.forEach((visitor, i) => {
      const place = QUEUE_PLACES[i];
      const onArrive = i === 0 ? this.onFirstReady : null;
      visitor.walk([place], { delay: 0.15 + i * 0.16, onArrive });
    });
  }

  sendFirstAway() {
    const visitor = this.visitors.shift();
    visitor.walk(EXIT_PATH, { speed: EXIT_SPEED, onArrive: () => this.removeLeaving(visitor) });
    this.leaving.push(visitor);
    this.addVisitor(QUEUE_ENTRANCE);
    this.stepForward();
  }

  removeLeaving(visitor) {
    this.leaving = this.leaving.filter((other) => other !== visitor);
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
