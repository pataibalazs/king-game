// People in the hall: they walk, wait quietly, talk, quarrel in pairs, and react to the king's answer.
const WALK_SPEED = 38;
const STEP_LENGTH = 7; // squares from one footstep to the next
const STEP_DRAWINGS = ['pass', 'push', 'stride', 'reach']; // counted back from the end of the way, so that people stop with their feet together
const WALK_SINK = 1; // in the middle of a step the body is one square lower
const SOFT_START = 5; // squares until somebody walks at full speed
const SOFT_STOP = 8;
const REACTION_DELAY = 0.5; // seconds between the king's seal and the visitor's reaction
const HOPS = [{ start: 0, length: 0.34, height: 3.2 }, { start: 0.42, length: 0.28, height: 1.8 }]; // two hops of joy
const ANGRY_HOPS = [{ start: 0.06, length: 0.24, height: 2.6 }, { start: 0.36, length: 0.2, height: 1.5 }];
const HOP_CROUCH = 0.09; // seconds
const THANKFUL_NOD = { start: 0.85, length: 0.5, depth: 1.6 };
const BOW_SECONDS = 0.45; // how slowly a sad head goes down
// The hall is calm: people stand still, blink rarely, and only one of them looks around now and then.
const BLINK_EVERY = 16; // seconds
const BLINK_LENGTH = 0.13;
const TURN_BLINK = 0.09; // people blink when they turn their head, so the turn looks soft
const LOOK_AROUND_LENGTH = 1.4;
const LOOK_AROUND_EVERY = [14, 24]; // seconds, for the whole queue together
const PAIR_FRONT_X = 114; // leaves room for both quarrellers inside the phone view (x = 24..148)
const PAIR_GAP = 4; // squares of breathing room between two people standing together
const PHONE_RIGHT_EDGE = 146; // keep the right quarreller fully inside the phone screen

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
  constructor(request, x, y, isPartner = false) {
    this.request = request;
    this.look = request.look;
    this.x = x;
    this.y = y;
    this.isPartner = isPartner;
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
    this.reaction = null; // 'happy' | 'sad' | 'furious'
    this.feeling = CALM; // what a happening does to them, see motion.js
    this.reactionTime = 0;
    this.gaveItem = false;
    this.emote = null; // 'hop' | 'shake' | 'cross' | 'glare' | 'nod'
    this.emoteTime = 0;
    this.emoteLength = 0;
    this.exitStyle = null; // 'strut' | 'stomp' | 'argue'
    this.arguePauseLeft = 0;
    this.didArguePause = false;
    this.voicePrepared = false;
    this.partner = !isPartner && request.partner ? new Visitor(request.partner, x, y, true) : null;
    if (this.partner) this.partner.x = x + this.pairSpacing();
  }

  // Distance in room squares from this visitor's centre to their partner's centre.
  pairSpacing() {
    if (!this.partner) return 0;
    const needed = figureOf(this.look).back + figureOf(this.partner.look).front + PAIR_GAP;
    return clamp(Math.round(needed), 16, 25);
  }

  // How much room the visitor (or the pair together) takes in the queue.
  footprint() {
    const mine = figureOf(this.look);
    if (!this.partner) return mine;
    const theirs = figureOf(this.partner.look);
    return {
      front: mine.front,
      back: this.pairSpacing() + theirs.back,
      height: Math.max(mine.height, theirs.height),
    };
  }

  placeAt(x, y = this.y) {
    this.x = x;
    this.y = y;
    if (this.partner) {
      this.partner.x = x + this.pairSpacing();
      this.partner.y = y;
    }
  }

  walk(path, options = {}) {
    const isPaired = Boolean(this.partner) && !options.solo;
    const arrive = options.onArrive || null;
    const finishBoth = isPaired && arrive
      ? () => { if (this.path.length === 0 && this.partner.path.length === 0) arrive(); }
      : arrive;
    this.path = [...path];
    this.delay = options.delay || 0;
    this.speed = options.speed || WALK_SPEED;
    this.isHurrying = false;
    this.onArrive = finishBoth;
    this.walkedDistance = 0;
    if (!isPaired) return;
    const spacing = this.pairSpacing();
    const partnerPath = path.map((spot) => ({ x: spot.x + spacing, y: spot.y }));
    this.partner.walk(partnerPath, {
      solo: true,
      delay: this.delay + 0.08,
      speed: this.speed * 0.98,
      onArrive: finishBoth,
    });
  }

  doEmote(kind, duration = 1.05) {
    this.emote = kind;
    this.emoteTime = 0;
    this.emoteLength = duration;
    if (kind === 'hop' && !wantsLessMotion.matches) {
      sound.play('hop', { volume: 0.16, tone: 2.5, delay: HOP_CROUCH });
    }
  }

  clearEmote() {
    this.emote = null;
    this.emoteTime = 0;
    this.emoteLength = 0;
  }

  react(reaction) {
    this.clearEmote();
    this.isTalking = false;
    if (!this.partner) {
      this.reaction = reaction;
      this.reactionTime = -REACTION_DELAY;
      this.gaveItem = reaction === 'happy' && Boolean(this.request.givesItem);
      return;
    }
    this.partner.clearEmote();
    this.partner.isTalking = false;
    if (!this.request.isQuarrel) {
      // A reunited pair reacts together, slightly staggered so they feel alive.
      this.reaction = reaction;
      this.reactionTime = -REACTION_DELAY;
      this.turnTo(true);
      this.partner.reaction = reaction;
      this.partner.reactionTime = -REACTION_DELAY - 0.12;
      this.partner.turnTo(true);
      return;
    }
    const loserMood = this.request.loserMood || 'furious';
    const leftWon = reaction === 'happy';
    this.reaction = leftWon ? 'happy' : loserMood;
    this.reactionTime = -REACTION_DELAY - (leftWon ? 0 : 0.08);
    this.partner.reaction = leftWon ? loserMood : 'happy';
    this.partner.reactionTime = -REACTION_DELAY - (leftWon ? 0.08 : 0);
    this.turnTo(leftWon);
    this.partner.turnTo(true);
    if (loserMood === 'furious' && !wantsLessMotion.matches) {
      sound.play('hop', { volume: 0.16, tone: -1.5, delay: REACTION_DELAY + 0.12 });
    }
  }

  get isWalking() {
    return this.path.length > 0 && this.delay <= 0;
  }

  // Where goods fly to and from: the hands, or the mouth of an animal (or the winner of a quarrel).
  get hands() {
    if (this.partner && this.request.isQuarrel && this.partner.reaction === 'happy') return this.partner.hands;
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
    if (this.emote) {
      this.emoteTime += delta;
      if (this.emoteTime >= this.emoteLength) this.clearEmote();
    }
    this.talkingShare = clamp(this.talkingShare + (this.isTalking ? delta : -delta) * 6, 0, 1);
    if (this.partner) {
      if (!this.voicePrepared && typeof sound === 'object' && sound.isReady && !sound.isMuted) {
        sound.prepareVoice(this.partner.request);
        this.voicePrepared = true;
      }
      this.partner.update(delta);
    }
    if (this.path.length === 0) return;
    if (this.delay > 0) {
      this.delay -= delta;
      return;
    }
    if (this.arguePauseLeft > 0) {
      this.arguePauseLeft -= delta;
      if (this.arguePauseLeft <= 0) this.turnTo(false);
      return;
    }
    if (this.exitStyle === 'argue' && !this.didArguePause && this.y >= EXIT_Y - 1 && this.x > 158) {
      this.didArguePause = true;
      if (!wantsLessMotion.matches) {
        this.arguePauseLeft = 0.42;
        this.turnTo(!this.isPartner); // glance back at each other mid-exit
        this.doEmote(this.reaction === 'happy' ? 'nod' : 'hop', 0.42);
        return;
      }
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
    const isFree = !this.isWalking && !this.isTalking && !this.reaction && !this.emote;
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
    const isFurious = hasReacted && this.reaction === 'furious';
    const isShaking = !wantsLessMotion.matches && (this.emote === 'shake' || (isFurious && this.reactionTime > 0.55 && this.reactionTime < 1.35));
    const shakeFlip = isShaking && Math.floor((this.emote === 'shake' ? this.emoteTime : this.reactionTime) / 0.2) % 2 === 1;
    const isCrossed = this.emote === 'cross' || (isFurious && !this.isWalking && this.reactionTime > 0.45);
    const footTap = isCrossed && !this.isWalking && !wantsLessMotion.matches && Math.floor(this.time / 0.26) % 2 === 1;
    const huffBlink = isCrossed && !this.isWalking && this.emote === 'cross' && this.emoteTime > 0.15 && this.emoteTime < 0.45;
    const isBlinking = this.time % BLINK_EVERY < BLINK_LENGTH || this.isTurningHead || huffBlink;
    const { feeling } = this;
    return {
      ...STANDING,
      legs: this.isWalking ? walkingLegs(this.distanceLeft) : (footTap ? 'push' : restingLegs(this.look, this.time)),
      eyesClosed: isBlinking || (isSad && !this.isWalking) || feeling.eyesClosed,
      mouthOpen: (this.isTalking && Math.floor(this.time / 0.13) % 2 === 0) || feeling.mouthOpen,
      headTurned: this.isLookingAround || shakeFlip || feeling.headTurned,
      smiling: isHappy || feeling.smiling,
      itemHidden: this.gaveItem && this.isWalking,
    };
  }

  // Where the parts are compared with standing still, in squares: { lift, sink, headDrop, headShift, bodyShift }.
  motion() {
    const motion = { lift: 0, sink: this.isWalking ? walkingSink(this.distanceLeft) : 0, headDrop: 0, headShift: 0, bodyShift: 0 };
    if (this.reaction === 'sad') motion.headDrop = smooth(shareOf(this.reactionTime, 0, BOW_SECONDS));
    if (wantsLessMotion.matches) return motion;
    ['lift', 'sink', 'headDrop'].forEach((part) => { motion[part] += this.feeling[part]; });
    motion.headX = this.feeling.headX;
    motion.headDrop += kingdom.part('music')?.nodOf(this) ?? 0; // the tune of the hall, see rooms/music.js
    motion.lift += hoverOf(this.look, this.time);
    if (this.reaction === 'happy') this.addJoy(motion);
    if (this.reaction === 'furious') this.addFury(motion);
    if (this.emote) this.addEmoteMotion(motion);
    if (this.isWalking && this.exitStyle === 'strut') {
      motion.lift += 1.1 * Math.abs(Math.sin(this.walkedDistance * 0.45));
    }
    if (this.isWalking && this.exitStyle === 'stomp') {
      motion.sink += 0.9 * Math.abs(Math.sin(this.walkedDistance * 0.55));
      motion.headDrop += 0.5;
    }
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

  // A furious loser hops sharply and shakes the head in disbelief.
  addFury(motion) {
    const time = this.reactionTime;
    if (time < 0) return;
    ANGRY_HOPS.forEach(({ start, length, height }) => {
      motion.lift += height * arch(shareOf(time, start, length));
      motion.sink += 0.9 * arch(shareOf(time, start - HOP_CROUCH, HOP_CROUCH)) + 0.9 * arch(shareOf(time, start + length, HOP_CROUCH));
    });
    const shake = shareOf(time, 0.55, 0.85);
    if (shake > 0 && shake < 1) motion.headShift += Math.sin(shake * Math.PI * 4) * 1.2 * (1 - shake);
  }

  addEmoteMotion(motion) {
    const t = this.emoteTime;
    const len = Math.max(0.2, this.emoteLength);
    if (this.emote === 'hop') {
      const h = ANGRY_HOPS[0];
      motion.lift += h.height * arch(shareOf(t, h.start, h.length));
      motion.sink += arch(shareOf(t, 0, HOP_CROUCH)) + arch(shareOf(t, h.start + h.length, HOP_CROUCH));
      const h2 = ANGRY_HOPS[1];
      motion.lift += h2.height * arch(shareOf(t, h2.start, h2.length));
    } else if (this.emote === 'shake') {
      const share = shareOf(t, 0, len);
      motion.headShift += Math.sin(share * Math.PI * 5) * 1.25 * Math.sin(share * Math.PI);
    } else if (this.emote === 'cross') {
      const puff = arch(shareOf(t, 0, 0.28));
      motion.sink += 0.7 * puff;
      motion.headDrop -= 0.45 * smooth(shareOf(t, 0.1, 0.25));
      motion.bodyShift += (this.flipped ? 0.6 : -0.6) * smooth(shareOf(t, 0.08, 0.25));
    } else if (this.emote === 'glare') {
      const lean = smooth(arch(shareOf(t, 0, len)));
      motion.bodyShift += (this.flipped ? -0.9 : 0.9) * lean;
      motion.headShift += (this.flipped ? -0.7 : 0.7) * lean;
    } else if (this.emote === 'nod') {
      motion.headDrop += 1.4 * arch(shareOf(t, 0, 0.34)) + 1.1 * arch(shareOf(t, 0.36, 0.32));
    }
  }

  // Draws crossed sleeves over the chest for a humanoid visitor who is huffing with arms folded.
  drawCrossedArms(painter, motion, light) {
    if (this.look.animal || this.isWalking) return;
    const isFuriousCross = this.reaction === 'furious' && this.reactionTime > 0.45;
    if (this.emote !== 'cross' && !isFuriousCross) return;
    const cloth = PALETTE[this.look.top || 'stone'];
    const isChild = this.look.build === 'child';
    const x = this.x + motion.bodyShift;
    const top = this.y - (isChild ? 10 : 12) - motion.lift + motion.sink;
    painter.rect(x - 4, top, 8, 2, cloth[2]);
    painter.rect(x - 3, top, 6, 1, cloth[3]);
    painter.rect(x - 4, top + 2, 8, 1, OUTLINE);
    if (light.dim > 0) painter.faded(light.dim * 0.6, () => painter.rect(x - 4, top, 8, 2, 'rgb(24, 14, 46)'));
    if (light.lit > 0) painter.faded(light.lit * 0.22, () => painter.rect(x - 3, top, 6, 1, '#fff0b8'));
  }

  drawSelf(painter, levels, light) {
    const sprite = personSprite(this.look, this.pose(), this.flipped, levels.bread);
    const motion = this.motion();
    const { shadow } = figureOf(this.look);
    drawShadow(painter, this.x + (this.flipped ? -shadow.x : shadow.x), this.y, shadow.radius - motion.lift * 0.5);
    if (motion.headShift === 0 && motion.bodyShift === 0) {
      stampPerson(painter, sprite, this.x, this.y, motion, light);
    } else {
      const left = this.x - SPRITE.footX;
      const top = this.y - SPRITE.footY - motion.lift;
      const stampParts = (parts) => {
        painter.stamp(parts.legs, left, top);
        painter.stamp(parts.body, left + motion.bodyShift + motion.headX * 0.5, top + motion.sink);
        painter.stamp(parts.head, left + motion.bodyShift + motion.headShift + motion.headX, top + motion.sink + motion.headDrop);
      };
      stampParts(sprite);
      if (light.dim > 0) painter.faded(light.dim, () => stampParts(shadedParts(sprite)));
      if (light.lit > 0) painter.faded(light.lit, () => stampParts(litParts(sprite, PERSON_BEAM)));
    }
    this.drawCrossedArms(painter, motion, light);
  }

  draw(painter, levels, light) {
    if (!this.partner) {
      this.drawSelf(painter, levels, light);
      return;
    }
    // Both stand in the light when speaking before the king; the active speaker shines slightly brighter.
    const leftLight = light.lit > 0 && this.partner.isTalking ? { lit: light.lit * 0.84 } : light;
    const rightLight = light.lit > 0 && this.isTalking ? { lit: light.lit * 0.84 } : light;
    if (this.partner.y < this.y) {
      this.partner.drawSelf(painter, levels, rightLight);
      this.drawSelf(painter, levels, leftLight);
    } else {
      this.drawSelf(painter, levels, leftLight);
      this.partner.drawSelf(painter, levels, rightLight);
    }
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
    this.feeling = CALM;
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
    const { feeling } = this;
    if (feeling.isAway) return;
    const look = { ...guardLookFor(levels.gold), socks: this.hasSocks };
    const moment = this.time % 40;
    const isWalking = this.distanceLeft > 0;
    const pose = {
      ...STANDING,
      legs: isWalking ? walkingLegs(this.distanceLeft) : 'stand',
      eyesClosed: this.time % 11 < BLINK_LENGTH || Math.abs(moment - 30) < TURN_BLINK || feeling.eyesClosed,
      headTurned: (moment > 30 && moment < 30 + LOOK_AROUND_LENGTH) || feeling.headTurned,
    };
    const sprite = personSprite(look, pose, false, levels.bread);
    const x = this.x - this.distanceLeft;
    drawShadow(painter, x, this.y, 7);
    const sink = (isWalking ? walkingSink(this.distanceLeft) : 0) + feeling.sink;
    stampPerson(painter, sprite, x, this.y, { ...feeling, sink }, light);
  }
}

// Places from the first person to the last one. The first one stops at a respectful distance from the king.
const QUEUE_Y = 83 + FORWARD;
const EXIT_Y = 110; // people leave in front of everybody
const QUEUE_PLACES = [
  { x: 125, y: QUEUE_Y }, // the one who speaks; the others keep a bigger distance from him
  { x: 166, y: QUEUE_Y }, { x: 191, y: QUEUE_Y }, // two more can be seen, both of them whole
  { x: 222, y: QUEUE_Y }, // one more waits behind the edge of the picture. Not more, or the people of tomorrow were chosen before today is over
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
    this.visitors.forEach((visitor, i) => { visitor.placeAt(places[i + 1].x, QUEUE_Y); });
  }

  get first() {
    return this.visitors[0];
  }

  addVisitor() {
    const present = this.everyone().flatMap(({ request }) => (request.partner ? [request.name, request.partner.name] : [request.name]));
    const request = this.audience.next(present);
    const visitor = new Visitor(request, QUEUE_ENTRANCE.x, QUEUE_ENTRANCE.y);
    this.visitors.push(visitor);
  }

  // Where everybody should stand. A cow or a quarrelling pair needs more room, so the others stand further back.
  // Nobody is cut in half by the edge of the picture: who does not fit in any more waits behind it, and so do the
  // people of tomorrow.
  places() {
    let edge = 0; // where the last one ends
    let isFull = false;
    return this.visitors.map((visitor, i) => {
      const { front, back } = visitor.footprint();
      const own = i === 0 && visitor.partner ? Math.min(PAIR_FRONT_X, PHONE_RIGHT_EDGE - back) : QUEUE_PLACES[i].x;
      const wanted = Math.max(own, edge + front);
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
    if (!visitor.partner) {
      const speed = visitor.reaction === 'sad' ? SAD_EXIT_SPEED : EXIT_SPEED;
      const end = { x: Math.max(EXIT_X, VIEW.width + figureOf(visitor.look).back + 1), y: EXIT_Y };
      if (visitor.reaction === 'furious') visitor.exitStyle = 'stomp';
      visitor.walk([...EXIT_PATH, end], { speed, onArrive: () => this.removeLeaving(visitor) });
    } else {
      this.sendPairAway(visitor);
    }
    this.leaving.push(visitor);
    this.addVisitor();
    this.stepForward();
  }

  // Everybody walks faster on the way that is still ahead, and nobody waits before the first step.
  hurry(times) {
    const isStill = ({ path }) => path.length === 0;
    const everybody = this.everyone().flatMap((visitor) => (visitor.partner ? [visitor, visitor.partner] : [visitor]));
    const hurrying = everybody.filter((visitor) => !isStill(visitor) && !visitor.isHurrying);
    hurrying.forEach((visitor) => {
      visitor.isHurrying = true;
      visitor.delay = 0;
      visitor.speed *= times;
    });
  }

  // Winner and loser leave in clearly different ways; reunited friends walk out side by side.
  sendPairAway(visitor) {
    const { partner, request } = visitor;
    const endX = Math.max(EXIT_X, VIEW.width + Math.max(figureOf(visitor.look).back, figureOf(partner.look).back) + 2);
    const pathOf = (who) => [{ x: Math.max(122, who.x + 2), y: 101 }, { x: Math.max(134, who.x + 12), y: EXIT_Y }, { x: endX, y: EXIT_Y }];
    const checkDone = () => {
      if (visitor.path.length === 0 && partner.path.length === 0) this.removeLeaving(visitor);
    };
    if (!request.isQuarrel) {
      const speed = visitor.reaction === 'sad' ? SAD_EXIT_SPEED : EXIT_SPEED;
      visitor.exitStyle = visitor.reaction === 'happy' ? 'strut' : null;
      partner.exitStyle = visitor.exitStyle;
      visitor.walk(pathOf(visitor), { solo: true, speed, delay: 0, onArrive: checkDone });
      partner.walk(pathOf(partner), { solo: true, speed: speed * 0.98, delay: 0.14, onArrive: checkDone });
      return;
    }
    const winner = visitor.reaction === 'happy' ? visitor : partner;
    const loser = winner === visitor ? partner : visitor;
    const style = request.leaveStyle || 'winner-first';
    if (style === 'loser-storms') {
      loser.exitStyle = 'stomp';
      winner.exitStyle = 'strut';
      loser.walk(pathOf(loser), { solo: true, speed: EXIT_SPEED * 1.18, delay: 0, onArrive: checkDone });
      winner.walk(pathOf(winner), { solo: true, speed: EXIT_SPEED * 0.96, delay: 0.45, onArrive: checkDone });
    } else if (style === 'arguing') {
      visitor.exitStyle = 'argue';
      partner.exitStyle = 'argue';
      visitor.walk(pathOf(visitor), { solo: true, speed: EXIT_SPEED * 0.92, delay: 0, onArrive: checkDone });
      partner.walk(pathOf(partner), { solo: true, speed: EXIT_SPEED * 0.92, delay: 0.22, onArrive: checkDone });
    } else {
      winner.exitStyle = 'strut';
      loser.exitStyle = loser.reaction === 'furious' ? 'stomp' : null;
      loser.doEmote(loser.reaction === 'furious' ? 'shake' : 'cross', 0.52);
      winner.walk(pathOf(winner), { solo: true, speed: EXIT_SPEED * 1.08, delay: 0, onArrive: checkDone });
      loser.walk(pathOf(loser), { solo: true, speed: SAD_EXIT_SPEED * 0.9, delay: 0.55, onArrive: checkDone });
    }
  }

  removeLeaving(visitor) {
    this.leaving = this.leaving.filter((other) => other !== visitor);
    forgetDrawings(visitor.look);
    if (visitor.partner) forgetDrawings(visitor.partner.look);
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
