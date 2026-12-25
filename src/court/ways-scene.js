// What burns, dreams and waits while one of the people of ways.js stands before the king: the fuse along his bubble, the cloud over
// a sleeping head, a foot that taps, the next one in the queue who hopes to win, and the king's own patience.
// All clocks rest while a window is open, while the king is somewhere else, and while the words still appear.
{
  const P = PALETTE;
  const SLOWER = 2; // so much more time for whoever wants less motion
  const SPARKS = 7;
  const LAST_SECONDS = 3; // then the fuse sizzles
  const MARGIN = 4; // squares around the bubble, where the sparks fly
  const ROPE = [P.wood[4], P.wood[3], P.wood[2], P.wood[3]];
  const FIRE = ['#ffffff', P.gold[4], P.gold[3], P.orange[3], P.red[3]];
  const ASH = [P.black[2], P.black[3]];
  const PUFF_SECONDS = 0.35; // between two dreams the cloud is empty
  const CLOUD = {
    rows: ['.......wWWWWw.........', '....wWWWWWWWWWWw......', '..wWWWWWWWWWWWWWWWw...', '.wWWWWWWWWWWWWWWWWWw..', '.WWWWWWWWWWWWWWWWWWWw.', 'wWWWWWWWWWWWWWWWWWWWW.', 'WWWWWWWWWWWWWWWWWWWWWw', 'WWWWWWWWWWWWWWWWWWWWWW', 'WWWWWWWWWWWWWWWWWWWWWW', 'WWWWWWWWWWWWWWWWWWWWWw', 'wWWWWWWWWWWWWWWWWWWWW.', '.WWWWWWWWWWWWWWWWWWWw.', '.vWWWWWWWWWWWWWWWWWv..', '..vvWWWWWWWWWWWWWvv...', '....vvvWWWWWvvvv......'],
    left: -40, top: -52, dream: { x: 5, y: 3 }, dots: [{ x: -21, y: -35, size: 3 }, { x: -16, y: -30, size: 2 }], // seen from his feet
  };
  const NERVOUS = { slow: 3.4, quick: 1.3 }; // seconds between two times of tapping
  const RUNNING = 2.2; // so many times faster
  const DREAMING = Object.freeze({ ...CALM, eyesClosed: true, headDrop: 1.4 });

  // ---- a rope of squares that burns from the lower right corner over the top to the lower left one, where he stands
  class Fuse {
    constructor(bubble) {
      this.canvas = document.createElement('canvas');
      this.canvas.className = 'way-fuse';
      this.canvas.setAttribute('aria-hidden', 'true');
      this.canvas.hidden = true;
      this.bubble = bubble;
      bubble.querySelector('.frame').after(this.canvas); // so the name lies over it
      this.context = this.canvas.getContext('2d');
    }

    // The canvas has one dot for each square of the room.
    fit() {
      const square = roomCanvas.getBoundingClientRect().width / VIEW.width;
      const width = Math.round(this.bubble.offsetWidth / square) + 2 * MARGIN;
      const height = Math.round(this.bubble.offsetHeight / square) + 2 * MARGIN;
      if (this.canvas.width === width && this.canvas.height === height) return;
      Object.assign(this.canvas, { width, height });
      const [bubble, name] = [this.bubble, this.bubble.querySelector('.name')].map((element) => element.getBoundingClientRect());
      const squaresTo = (x) => (x - bubble.left) / square + MARGIN;
      const isBehindName = ({ x, isUpright }) => !isUpright && x > squaresTo(name.left) - 2 && x < squaresTo(name.right) + 1;
      this.way = Fuse.wayAround(width, height).filter((place) => !isBehindName(place)); // the fire is always to be seen
    }

    static wayAround(width, height) {
      const [left, top, right, bottom] = [MARGIN, MARGIN, width - MARGIN - 1, height - MARGIN - 1];
      const way = [];
      for (let y = bottom - 2; y > top + 1; y -= 1) way.push({ x: right, y, isUpright: true });
      for (let x = right - 1; x > left; x -= 1) way.push({ x, y: top });
      for (let y = top + 2; y < bottom - 1; y += 1) way.push({ x: left, y, isUpright: true });
      return way;
    }

    draw(share, time) {
      this.canvas.hidden = false;
      this.fit();
      const { context, way } = this;
      const dot = (x, y, color) => { context.fillStyle = color; context.fillRect(x, y, 1, 1); };
      const at = Math.min(way.length - 1, Math.floor(share * way.length));
      context.clearRect(0, 0, this.canvas.width, this.canvas.height);
      way.forEach(({ x, y, isUpright }, i) => {
        if (i < at) {
          if (noiseAt(i, 3) > 0.45) dot(x, y, ASH[i % 2]);
          return;
        }
        dot(x, y, ROPE[i % 4]);
        if (isUpright) dot(x + (x < this.canvas.width / 2 ? -1 : 1), y, ROPE[(i + 1) % 4]);
        else dot(x, y - 1, ROPE[(i + 1) % 4]);
      });
      this.drawFire(way[at], wantsLessMotion.matches ? 0 : Math.floor(time * 14), dot);
    }

    drawFire({ x, y }, beat, dot) {
      const reach = beat % 2 === 0 ? 2 : 1;
      for (let i = -reach; i <= reach; i += 1) {
        dot(x + i, y, FIRE[Math.abs(i) + 1]);
        dot(x, y + i, FIRE[Math.abs(i) + 1]);
      }
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([dx, dy]) => dot(x + dx, y + dy, FIRE[3]));
      dot(x, y, FIRE[0]);
      if (beat === 0) return;
      for (let i = 0; i < SPARKS; i += 1) {
        const dx = Math.round((noiseAt(beat, i, 1) - 0.5) * 2 * MARGIN);
        const dy = Math.round((noiseAt(beat, i, 2) - 0.6) * 2 * MARGIN);
        if (noiseAt(beat, i, 3) > 0.4) dot(x + dx, y + dy, FIRE[1 + (i % 4)]);
      }
    }

    hide() {
      Object.assign(this.canvas, { hidden: true, width: 0 }); // the next one has another name
    }
  }

  class WayScene {
    constructor() {
      this.request = null; // whose clocks are running
      this.asker = null;
      this.time = 0; // seconds in which the king could have answered
      this.beat = 0; // seconds for everything that moves
      this.untilTap = 0;
      this.thing = null; // the dream that is seen
      this.puffLeft = 0;
      this.isHissing = false;
      this.hasNodded = false;
    }

    // Everything has been said, and nothing lies between the king and his answer.
    get isWaiting() {
      const { game, places } = kingdom;
      return game.bubble.waitsForAnswer && !places.isAway && !places.veil.isActive && !document.querySelector('dialog[open]');
    }

    update(delta) {
      if (!kingdom.isReady) return;
      const { game } = kingdom;
      this.beat += delta;
      const asker = game.state === 'asking' ? game.queue.first : null;
      if ((asker?.request ?? null) !== this.request) this.change(asker);
      this.hurryRunners();
      if (!asker) return;
      const { fuse, patience, dreams, nerves } = this.request;
      const isWaiting = this.isWaiting;
      if (isWaiting) this.time += delta;
      if (nerves && isWaiting) this.tapFoot(delta, nerves);
      if (dreams) this.dream(delta);
      if (patience) this.waitFor(patience);
      if (fuse) this.burn(fuse, isWaiting);
    }

    // Another one asks, or the same one asks something else, or nobody does.
    change(asker) {
      if (this.asker && this.asker.feeling === DREAMING) this.asker.feeling = CALM;
      if (this.request?.bidder) kingdom.game.queue.visitors.forEach((visitor) => visitor.turnTo(true));
      this.fuse?.hide();
      Object.assign(this, { asker, request: asker?.request ?? null, time: 0, untilTap: 0, thing: null, puffLeft: 0, isHissing: false, hasNodded: false });
      if (!asker) return;
      const { bidder, rattles, dreams } = this.request;
      if (bidder) this.moveBidder(bidder);
      if (rattles) sound.play('boxrattle', { volume: 0.4, delay: 0.5 });
      if (dreams) {
        this.dreamOf(dreams[0].thing);
        sound.play('snore', { volume: 0.3, delay: 0.6 });
      }
    }

    moveBidder(mood) {
      const [, other] = kingdom.game.queue.visitors;
      if (!other || other.x > VIEW.width) return;
      other.doEmote('hop', 0.7);
      if (mood === 'leaves') other.turnTo(false);
    }

    tapFoot(delta, nerves) {
      this.untilTap -= delta;
      if (this.untilTap > 0) return;
      this.asker.doEmote('cross', 1.1);
      this.untilTap = NERVOUS.slow + (NERVOUS.quick - NERVOUS.slow) * nerves;
    }

    // ---- patience. In the middle he takes a breath, so one can see that there is more.
    waitFor({ seconds, next }) {
      if (!this.hasNodded && this.time > seconds / 2) {
        this.hasNodded = true;
        this.asker.doEmote('nod');
      }
      if (this.time < seconds) return;
      this.asker.request = next();
      kingdom.game.startAsking();
    }

    // ---- the fuse
    burn({ seconds, isYes, words }, isWaiting) {
      const whole = seconds * (wantsLessMotion.matches ? SLOWER : 1);
      const { bubble } = kingdom.game;
      this.fuse ??= new Fuse(bubble.root);
      if (bubble.waitsForAnswer) this.fuse.draw(this.time / whole, this.beat);
      if (isWaiting && !this.isHissing && this.time > whole - LAST_SECONDS) {
        this.isHissing = true;
        sound.play('fuse', { volume: 0.35 });
      }
      if (this.time < whole) return;
      const { game } = kingdom;
      const accepted = isYes && game.choice.canAccept;
      if (accepted === isYes) this.request[accepted ? 'thanks' : 'sorry'] = words; // when he cannot be paid he only hears a no
      game.answer(accepted);
    }

    // ---- the dream
    dream(delta) {
      const { dreams } = this.request;
      const slower = wantsLessMotion.matches ? SLOWER : 1;
      const round = dreams.reduce((sum, { seconds }) => sum + seconds, 0) * slower;
      let left = this.time % round;
      const { thing } = dreams.find(({ seconds }) => { left -= seconds * slower; return left < 0; }) ?? dreams[0];
      this.puffLeft -= delta;
      if (this.asker.feeling === CALM && kingdom.game.bubble.isInDialogue === false) this.asker.feeling = DREAMING;
      if (thing !== this.thing) this.dreamOf(thing);
    }

    dreamOf(thing) {
      if (this.thing) sound.play('bubble', { volume: 0.2 });
      this.thing = thing;
      this.puffLeft = PUFF_SECONDS;
      this.request.dreamOf(thing); // a yes gives him what is seen now
    }

    drawInFront(painter) {
      if (!this.thing || !this.asker || this.asker.feeling !== DREAMING) return;
      const { x, y } = this.asker;
      const { left, top, dream, dots } = CLOUD;
      const float = wantsLessMotion.matches ? 0 : Math.round(Math.sin(this.beat * 1.6));
      this.cloud ??= blankCloud();
      painter.stamp(this.cloud, x + left - 1, y + top - 1 + float);
      dots.forEach((dot) => {
        painter.rect(x + dot.x - 1, y + dot.y - 1, dot.size + 2, dot.size + 2, OUTLINE);
        painter.rect(x + dot.x, y + dot.y, dot.size, dot.size, '#ffffff');
      });
      if (this.puffLeft <= 0) painter.stamp(WAY_DREAMS[this.thing], x + left + dream.x, y + top + dream.y + float);
    }

    hurryRunners() {
      kingdom.game.queue.leaving.filter(({ request, isRunning }) => request.runs && !isRunning).forEach((visitor) => {
        const isFound = visitor.reaction !== 'happy';
        Object.assign(visitor, { isRunning: true, ...(isFound && { speed: visitor.speed * RUNNING }) });
      });
    }

    // Whoever does not take it as others do, or does not look the same any more.
    answered(request, accepted) {
      const { first: visitor } = kingdom.game.queue;
      const answer = accepted ? 'yes' : 'no';
      if (request.moods?.[answer]) visitor.reaction = request.moods[answer];
      if (request.lookAfter?.[answer]) {
        visitor.look = request.lookAfter[answer];
        sound.play('faceoff', { volume: 0.4, delay: 0.1 });
        sound.play('gasp', { volume: 0.4, delay: 0.5 });
      }
    }

    wentOn(request, accepted) {
      this.answered(request, accepted);
    }
  }

  function blankCloud() {
    const { rows } = CLOUD;
    const cloud = new PixelLayer(rows[0].length + 2, rows.length + 2);
    cloud.outlined((layer) => layer.map(rows, { W: '#ffffff', w: P.white[3], v: P.white[2] }, 1, 1));
    return cloud;
  }

  kingdom.add('way-scene', new WayScene());
}
