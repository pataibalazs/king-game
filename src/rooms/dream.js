// What the king dreams. He nods on his throne, a thought rises from his head, grows into a cloud and becomes the whole
// picture. Some seconds later a rooster crows, the cloud bursts, and two eyes look around in the dark hall.
// When he dreams and what stays of it is decided in life/dreams.js. The dreams themselves are the scenes at the end of this file.
Object.assign(PLACES, { dream: { title: 'A dream', isDream: true } });
Object.assign(BACKGROUND, { dream: { 'music-night': 0.32, evening: 0.12 } });

// ---- a music box: every catch plays the next note of an old lullaby. Tones are half tones above middle C.
const LULLABIES = {
  twinkle: [0, 0, 7, 7, 9, 9, 7, 5, 5, 4, 4, 2, 2, 0, 7, 7, 5, 5, 4, 4, 2, 7, 7, 5, 5, 4, 4, 2],
  jacques: [0, 2, 4, 0, 0, 2, 4, 0, 4, 5, 7, 4, 5, 7, 7, 9, 7, 5, 4, 0, 7, 9, 7, 5, 4, 0, 0, -5, 0, 0, -5, 0],
  mice: [4, 2, 0, 4, 2, 0, 7, 5, 5, 4, 7, 5, 5, 4, 7, 12, 12, 11, 9, 11, 12, 7, 7],
  lamb: [4, 2, 0, 2, 4, 4, 4, 2, 2, 2, 4, 7, 7, 4, 2, 0, 2, 4, 4, 4, 4, 2, 2, 4, 2, 0],
  buns: [4, 2, 0, 4, 2, 0, 0, 0, 0, 0, 2, 2, 2, 2, 4, 2, 0],
};

function dreamNote(tone, { volume = 0.16, delay = 0, length = 1.1 } = {}) {
  const { context, knob } = sound;
  if (sound.isSilent || !context) return;
  const latency = context.outputLatency || context.baseLatency || 0;
  const start = context.currentTime + Math.max(0, delay + PICTURE_DELAY - latency);
  [[1, 1, 1], [2, 0.32, 0.6], [5.02, 0.09, 0.22]].forEach(([times, share, lasts]) => {
    const string = context.createOscillator();
    const gain = context.createGain();
    string.frequency.value = 523.25 * 2 ** (tone / 12) * times;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(volume * share, start + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length * lasts);
    string.connect(gain).connect(knob);
    string.start(start);
    string.stop(start + length * lasts + 0.05);
  });
}

// The scenes: id -> { how, things, seconds, tune, make(place) }. A scene is made when it is dreamt for the first time.
//   begin(random)          everything as it is at the start. random() gives the same numbers for the same night
//   update(delta), draw()  isPlaying is false while the rooster crows
//   tap(x, y), release(), point(x, y), key(name, isDown)
const DREAM_SCENES = {};

const giantRooster = (() => {
  const { red, gold, orange, white, green } = PALETTE;
  const SIZE = { width: 86, height: 96 };
  const drawBird = (isCrowing) => {
    const layer = new PixelLayer(SIZE.width, SIZE.height);
    const up = isCrowing ? -4 : 0;
    layer.outlined((part) => {
      // the feathers of the neck, row over row, until the lower edge of the picture
      part.shape([[27, 40 + up], [56, 38 + up], [70, 96], [6, 96]], orange, 0.02);
      for (let row = 0; row < 8; row += 1) {
        const y = 45 + up + row * 7;
        const half = 13 + row * 2.6;
        for (let i = 0; i < 6 + Math.floor(row / 2); i += 1) {
          const x = 41 - row * 0.5 - half + (i + (row % 2) / 2) * 6.4;
          if (x > 41 + half - 3) continue;
          const ramp = row % 3 === 2 ? gold : orange;
          const isShaded = i > 3 + row * 0.35;
          part.rect(x, y, 6, 6, ramp[isShaded ? 1 : 2]);
          part.rect(x, y, 5, 6, ramp[isShaded ? 2 : 3]);
          part.rect(x + 1, y + 6, 4, 2, ramp[isShaded ? 1 : 2]);
          part.rect(x + 2, y + 8, 2, 1, ramp[1]);
          if (!isShaded) part.rect(x + 1, y + 1, 1, 4, ramp[4]);
        }
      }
      // the comb
      [[23, 13, 6, 8], [32, 8, 6, 9], [42, 6, 6, 9], [52, 9, 5, 8]].forEach(([x, y, wide, high]) => part.blob(x, y + up, wide, high, red, 0.02));
      part.rect(22, 13 + up, 34, 9, red[2]);
      // the head
      part.blob(41, 29 + up, 19, 16, orange, 0.14);
      part.blob(47, 31 + up, 11, 10, red, 0.16);
    });
    layer.outlined((part) => {
      if (isCrowing) {
        part.shape([[57, 18 + up], [59, 17 + up], [82, 8 + up], [64, 29 + up], [57, 29 + up]], gold, 0.1);
        part.shape([[57, 32 + up], [63, 32 + up], [75, 46 + up], [58, 40 + up]], gold, -0.12);
        part.shape([[57, 26 + up], [66, 24 + up], [66, 36 + up], [57, 36 + up]], red, -0.3);
      } else {
        part.shape([[57, 23 + up], [62, 22 + up], [79, 32 + up], [57, 32 + up]], gold, 0.08);
        part.shape([[57, 33 + up], [75, 33 + up], [66, 38 + up], [57, 38 + up]], gold, -0.16);
      }
    });
    layer.outlined((part) => {
      part.blob(52, 46 + up + (isCrowing ? 4 : 0), 5, 8, red, 0.04);
      part.blob(46, 27 + up, 6.5, 6.5, white, 0.3);
    });
    if (isCrowing) layer.rect(41, 26 + up, 11, 2, OUTLINE);
    else {
      layer.rect(46, 25 + up, 4, 5, OUTLINE);
      layer.rect(46, 25 + up, 2, 2, '#ffffff');
      layer.shape([[38, 19 + up], [40, 18 + up], [54, 23 + up], [54, 24 + up], [38, 21 + up]], green, -0.6);
    }
    return layer;
  };
  let pictures = null;
  return (isCrowing) => (pictures ??= [drawBird(false), drawBird(true)])[Number(isCrowing)];
})();

ROOMS.dream = (() => {
  const SECONDS = { dozes: 2.5, opens: 2.5, wakes: 2.5, bursts: 0.42, looks: 2.6 }; // how long each part of the night is
  const CLOUD = { from: { x: 66, y: 19 }, small: 19, large: 176, waits: 1.55 }; // the thought: where it is first, its sizes, and when it grows
  const LUMPS = 11;
  const PUFFS = [{ x: 55, y: 33, size: 2.4, at: 0.05 }, { x: 58, y: 28.5, size: 3.6, at: 0.3 }]; // before the cloud
  const LETTER = { z: ['zzzz', '..z.', '.z..', 'zzzz'] };
  const HOW_SECONDS = 5; // as long the line with the rule can be seen
  const GUEST_FLIES = { from: 6.5, seconds: 8 };
  const CROW = { rises: 0.55, crows: 0.62, falls: 2.05 };
  const NIGHT = `rgb(${NIGHT_COLOR})`;
  const CALM_DREAM = 0.75; // how fast a dream goes for those who want less motion

  return class DreamPlace extends Place {
    constructor(tools) {
      super('dream', tools);
      this.scenes = {};
      this.phase = null;
      this.how = this.add('p', 'dream-how');
      this.how.setAttribute('role', 'status');
      this.tally = this.add('p', 'tally dream-tally');
      this.wakeButton = this.add('button', 'answer accept dream-wake');
      this.wakeButton.type = 'button';
      this.wakeButton.innerHTML = '<span class="face">Wake up</span>';
      this.wakeButton.addEventListener('click', () => this.wake());
    }

    enter() {
      const { id, seed } = dreams.tonight;
      this.id = id;
      this.root.dataset.dream = id;
      this.about = DREAM_SCENES[id];
      this.scene = null;
      this.seed = seed;
      this.guest = dreams.flyingGuest; // somebody who comes tomorrow
      this.season = dreams.season;
      this.caught = 0;
      this.wave = 0; // how much the picture swims, in squares
      this.crown = 0;
      this.sparks = [];
      this.pops = [];
      this.isPlaying = true; // so no news comes down from the upper edge
      this.root.classList.remove('is-dreaming');
      this.how.classList.remove('is-open');
      this.begin('dozes');
      sound.play('night', { volume: 0.45 });
    }

    leave() {
      this.settle();
      this.isPlaying = false;
      this.phase = null;
      this.game.king.feeling = CALM;
      this.root.classList.remove('is-dreaming');
    }

    begin(phase) {
      this.phase = phase;
      this.at = 0; // seconds of this phase
    }

    // The same numbers for the same night, also after a reload.
    randomOf(seed) {
      let count = 0;
      return () => noiseAt(count += 1, seed, 13);
    }

    makeScene() {
      this.scenes[this.id] ??= this.about.make(this);
      this.scene = this.scenes[this.id];
      this.scene.begin(this.randomOf(this.seed));
      this.left = this.about.seconds;
      this.showTally();
    }

    // ---- for the scenes
    // Something was caught at a place: a note, a number, and it is counted.
    catch(x, y, { text = '', amount = 1 } = {}) {
      const tune = LULLABIES[this.about.tune];
      for (let i = 0; i < amount; i += 1) dreamNote(tune[(this.caught + i) % tune.length], { delay: i * 0.09 });
      this.caught += amount;
      if (text) this.showGain(x, y, text);
      this.showTally(true);
    }

    showTally(isNew = false) {
      this.tally.textContent = countOf(this.caught, this.about.thing);
      if (!isNew || wantsLessMotion.matches) return;
      this.tally.animate([{ transform: 'translateX(-50%) scale(1.14)' }, { transform: 'translateX(-50%)' }], { duration: 260, easing: SPRING });
    }

    // Written words of the dream itself.
    say(x, y, text, kind = 'is-name') {
      this.showGain(x, y, text, kind);
    }

    // ---- what the player does
    get isDreaming() {
      return this.phase === 'plays';
    }

    tap(x, y) {
      if (this.isDreaming) this.scene.tap?.(x, y);
    }

    release() {
      this.scene?.release?.();
    }

    point(x, y) {
      if (this.isDreaming) this.scene.point?.(x, y);
    }

    hold(key, isDown) {
      if (isDown && !this.isDreaming) return;
      this.scene?.key?.(key, isDown);
    }

    escape() {
      this.wake();
    }

    // He wakes up by himself, before the rooster.
    wake() {
      if (this.phase === 'dozes' || this.phase === 'opens' || this.phase === 'plays') this.burst();
    }

    burst() {
      this.settle();
      this.game.darkness = 1;
      this.game.viewDarkness = VIEW_AT_NIGHT;
      this.how.classList.remove('is-open');
      this.root.classList.remove('is-dreaming');
      this.root.querySelectorAll('.gain').forEach((gain) => gain.remove());
      this.begin(this.scene ? 'bursts' : 'looks');
      sound.play('whoosh', { volume: 0.35, tone: 5 });
      sound.play('housepop', { volume: 0.5, tone: 3, delay: this.scene ? SECONDS.bursts - 0.04 : 0 });
    }

    // What the dream brings is given only once, whatever comes next.
    settle() {
      if (this.phase === null || this.phase === 'bursts' || this.phase === 'looks') return;
      const seconds = this.scene ? this.about.seconds - this.left : 0;
      dreams.finish({ caught: this.caught, share: seconds / this.about.seconds });
    }

    // ---- every frame
    update(realDelta) {
      const delta = realDelta * (wantsLessMotion.matches && this.phase === 'plays' ? CALM_DREAM : 1);
      super.update(delta);
      this.at += delta;
      if (this.phase === 'dozes' || this.phase === 'opens') this.game.update(delta);
      this[this.phase](delta);
      this.wave = Math.max(0, this.wave - delta * 3.2);
      this.pops.forEach((pop) => { pop.time += delta; });
      this.pops = this.pops.filter(({ time }) => time < 0.4);
    }

    // His head sinks, he starts up once more, and then he is gone.
    dozes() {
      const { at } = this;
      const first = smooth(shareOf(at, 0.35, 0.55)) - overshoot(shareOf(at, 0.98, 0.2));
      const second = smooth(shareOf(at, 1.45, 0.7));
      const drop = Math.max(0, first) * 2.4 + second * 3;
      const isAwake = at < 0.4 || (at > 1 && at < 1.5);
      this.game.king.feeling = { ...CALM, headDrop: drop - (at > 1 && at < 1.4 ? 0.8 : 0), headX: second * 1, eyesClosed: !isAwake };
      if (at < 1.75) return;
      if (!this.scene) this.makeScene(); // the first drawing takes a moment, he sits still now
      if (at > SECONDS.dozes) this.begin('opens');
    }

    opens(delta) {
      const breath = Math.sin(this.at * 2.4);
      this.game.king.feeling = { ...CALM, headDrop: 3 + breath * 0.4, headX: 1, eyesClosed: true };
      PUFFS.forEach(({ at }, i) => this.once(`puff${i}`, at, () => dreamNote(-5 + i * 5, { volume: 0.12 })));
      this.once('cloud', 0.6, () => dreamNote(4, { volume: 0.14 }));
      this.once('grows', CLOUD.waits, () => {
        sound.play('iris', { volume: 0.4, tone: -4 });
        [0, 4, 7, 12].forEach((tone, i) => dreamNote(tone, { volume: 0.1, delay: i * 0.07, length: 1.6 }));
      });
      this.scene.update(delta * 0.5, false);
      if (this.at < SECONDS.opens) return;
      this.wave = 2.2;
      this.root.classList.add('is-dreaming');
      this.how.textContent = this.about.how;
      this.how.classList.add('is-open');
      this.begin('plays');
    }

    // Something that happens at one moment of a phase.
    once(name, moment, act) {
      if (this.at < moment || this.done?.[`${this.phase}${name}`] === this.seed) return;
      (this.done ??= {})[`${this.phase}${name}`] = this.seed;
      act();
    }

    plays(delta) {
      this.left -= delta;
      if (this.at > HOW_SECONDS) this.how.classList.remove('is-open');
      this.scene.update(delta, true);
      if (this.left <= 0) this.begin('wakes');
    }

    // The rooster comes into every dream.
    wakes(delta) {
      this.scene.update(delta * 0.6, false);
      this.once('stops', 0, () => {
        this.scene.release?.();
        this.how.classList.remove('is-open');
        sound.play('step1', { volume: 0.4, tone: -9 });
      });
      this.once('crows', CROW.crows - SOUND_AHEAD, () => sound.play('rooster', { volume: 0.42, tone: -2, delay: SOUND_AHEAD }));
      this.once('words', CROW.crows + 0.1, () => {
        this.say(88, 27, 'COCK-A-DOODLE-DOO!', 'dream-crow');
        this.wave = wantsLessMotion.matches ? 0 : 4;
      });
      if (this.at > SECONDS.wakes) this.burst();
    }

    bursts() {
      this.game.king.feeling = { ...CALM, isAway: false, eyesClosed: true };
      if (this.at < SECONDS.bursts) return;
      const { x, y } = this.headAt(12, 10);
      for (let i = 0; i < 9; i += 1) this.pops.push({ x, y, angle: (i / 9) * 6.28 + 0.3, time: 0 });
      this.begin('looks');
    }

    // It is night: nothing in the hall moves but his eyes.
    looks(delta) {
      this.once('wide', 0.12, () => sound.play('pair', { volume: 0.3, tone: 5 }));
      this.game.light.kingStrength = 0;
      this.game.king.time += delta;
      if (this.at > SECONDS.looks) dreams.goOn();
    }

    // A square of the king's own drawing in the hall, see drawKingFor() and Game.drawKingCorner().
    headAt(x, y) {
      const { game } = this;
      const { left, top } = game.kingCorner();
      const growth = KING_SCALE / ROOM_SCALE;
      return { x: left + (game.king.x - 12 + x) * growth, y: top + (game.king.y - 38 + y) * growth };
    }

    // ---- drawing
    draw() {
      const { phase } = this;
      if (phase === 'plays' || phase === 'wakes') this.drawDream();
      else if (phase === 'opens') this.drawOpening();
      else if (phase === 'bursts') this.drawBursting();
      else {
        this.game.draw();
        if (phase === 'dozes') this.drawSnore();
        if (phase === 'looks') this.drawEyes();
      }
    }

    drawDream() {
      this.scene.draw();
      this.drawSparks();
      if (this.guest) this.drawGuest();
      if (this.season) this.drawSeason();
      if (this.phase === 'wakes') this.drawRooster();
      if (this.wave > 0 && !wantsLessMotion.matches) this.swim();
    }

    // Somebody who comes tomorrow flies through tonight already, with small wings.
    drawGuest() {
      const { painter, time } = this;
      const age = this.about.seconds - this.left - GUEST_FLIES.from;
      const share = age / GUEST_FLIES.seconds;
      if (share < 0 || share > 1) return;
      const x = VIEW.width + 26 - share * (VIEW.width + 52);
      const y = 58 + Math.sin(time * 1.5) * 7;
      const isUp = Math.floor(time * 6) % 2 === 0;
      const sprite = personSprite(this.guest, { ...STANDING, smiling: true, mouthOpen: share > 0.4 && share < 0.6 }, true, 1);
      const back = Math.min(figureOf(this.guest).back, 9);
      painter.stamp(dreamKit.moonlight(), x - 26, y - 38);
      painter.stamp(dreamKit.wing(isUp), x + back - 6, y - (isUp ? 27 : 19));
      stampPerson(painter, sprite, x, y, { lift: 0 });
    }

    // Snow, leaves, petals or fireflies: the season that begins tomorrow.
    drawSeason() {
      const { painter, time } = this;
      const colors = { winter: ['#ffffff', '#dedeec'], autumn: [PALETTE.red[3], PALETTE.orange[3]], spring: ['#f7b3d0', '#ffe3ef'], summer: [PALETTE.gold[4], PALETTE.gold[3]] }[this.season];
      for (let i = 0; i < 46; i += 1) {
        const fall = (noiseAt(i, 1, 40) + time * (0.09 + noiseAt(i, 2, 40) * 0.07)) % 1;
        const way = this.season === 'summer' ? 1 - fall : fall;
        const x = noiseAt(i, 3, 40) * VIEW.width + Math.sin(time * (1 + noiseAt(i, 4, 40)) + i) * 6;
        const isWide = Math.sin(time * 3 + i) > 0;
        painter.rect(x, way * PLACE_HEIGHT - CEILING_HEIGHT, isWide ? 2 : 1, isWide ? 1 : 2, colors[i % 2]);
      }
    }

    drawRooster() {
      const { at } = this;
      const isCrowing = at > CROW.crows && at < CROW.falls;
      const up = overshoot(shareOf(at, 0, CROW.rises));
      const shake = isCrowing && !wantsLessMotion.matches ? Math.sin(at * 70) * 0.5 : 0;
      this.painter.stamp(giantRooster(isCrowing), 48 + shake, VIEW.height + 2 - up * 74);
    }

    // Every row of squares slides to the side, like a picture under water.
    swim() {
      const { painter: { context }, wave, time } = this;
      const { canvas } = context;
      this.water ??= new OffscreenCanvas(canvas.width, canvas.height);
      const copy = this.water.getContext('2d');
      copy.drawImage(canvas, 0, 0);
      for (let y = 0; y < PLACE_HEIGHT; y += 1) {
        const aside = Math.round(Math.sin(y / 7 + time * 9) * wave) * ROOM_SCALE;
        if (aside !== 0) context.drawImage(this.water, 0, y * ROOM_SCALE, canvas.width, ROOM_SCALE, aside, y * ROOM_SCALE, canvas.width, ROOM_SCALE);
      }
    }

    // For each row of squares the parts [left, right] that are inside of the cloud.
    cloudRows(x, y, size, extra = 0) {
      const circles = [{ x, y, radius: size * 0.86 + extra }];
      for (let i = 0; i < LUMPS; i += 1) {
        const angle = (i / LUMPS) * 2 * Math.PI + this.time * 0.25;
        const breath = wantsLessMotion.matches ? 1 : 1 + 0.07 * Math.sin(this.time * 5 + i * 2.1);
        circles.push({ x: x + Math.cos(angle) * size * 0.78, y: y + Math.sin(angle) * size * 0.66, radius: size * (0.3 + 0.08 * noiseAt(i, 3)) * breath + extra });
      }
      const rows = [];
      for (let row = -CEILING_HEIGHT; row < VIEW.height; row += 1) {
        const parts = [];
        circles.forEach((circle) => {
          const away = row + 0.5 - circle.y;
          if (Math.abs(away) >= circle.radius) return;
          const half = Math.sqrt(circle.radius ** 2 - away ** 2);
          parts.push([Math.max(0, Math.round(circle.x - half)), Math.min(VIEW.width, Math.round(circle.x + half))]);
        });
        parts.sort((a, b) => a[0] - b[0]);
        const joined = [];
        parts.forEach(([left, right]) => {
          const last = joined.at(-1);
          if (last && left <= last[1]) last[1] = Math.max(last[1], right);
          else if (right > left) joined.push([left, right]);
        });
        joined.forEach(([left, right]) => rows.push([row, left, right]));
      }
      return rows;
    }

    // The dream inside of a cloud with a white edge.
    drawCloud(x, y, size) {
      const { painter } = this;
      const { white, purple } = PALETTE;
      [[2.6, OUTLINE], [1.7, white[4]], [0.6, purple[4]]].forEach(([extra, color]) => {
        this.cloudRows(x, y, size, extra).forEach(([row, left, right]) => painter.rect(left, row, right - left, 1, color));
      });
      const { context } = painter;
      context.save();
      context.beginPath();
      this.cloudRows(x, y, size).forEach(([row, left, right]) => context.rect(left * ROOM_SCALE, (row + CEILING_HEIGHT) * ROOM_SCALE, (right - left) * ROOM_SCALE, ROOM_SCALE));
      context.clip();
      this.scene.draw();
      context.restore();
    }

    drawOpening() {
      const { at, painter } = this;
      if (wantsLessMotion.matches) {
        this.drawFading(shareOf(at, 0, SECONDS.opens));
        return;
      }
      this.game.draw();
      this.drawSnore();
      const { from, small, large, waits } = CLOUD;
      PUFFS.forEach((puff) => {
        const size = puff.size * overshoot(shareOf(at, puff.at, 0.3));
        if (size > 0.5 && at < waits + 0.4) this.drawPuff(puff.x, puff.y + Math.sin(this.time * 3 + puff.x) * 0.4, size);
      });
      const born = overshoot(shareOf(at, 0.6, 0.45));
      if (born <= 0) return;
      const grows = shareOf(at, waits, SECONDS.opens - waits);
      const soft = grows ** 2.4;
      const x = from.x + 34 * smooth(grows);
      const y = from.y + 34 * smooth(grows) + Math.sin(this.time * 2) * 0.6 * (1 - grows);
      this.drawCloud(x, y, small * born * (1 - 0.12 * arch(Math.min(1, grows * 4))) + (large - small) * soft);
    }

    drawPuff(x, y, size) {
      const { painter } = this;
      const { white } = PALETTE;
      [[1.2, OUTLINE], [0, white[4]]].forEach(([extra, color]) => {
        const radius = size + extra;
        for (let row = Math.floor(-radius); row <= radius; row += 1) {
          const half = Math.round(Math.sqrt(Math.max(0, radius ** 2 - (row + 0.5) ** 2)));
          if (half > 0) painter.rect(x - half, y + row, half * 2, 1, color);
        }
      });
      painter.rect(x - size * 0.2, y + size * 0.4, size * 0.7, 1, white[2]);
    }

    // For those who want less motion it gets dark, and light again.
    drawFading(share) {
      const { painter } = this;
      if (share < 0.5) this.game.draw();
      else this.scene.draw();
      painter.faded(arch(share), () => painter.rect(0, -CEILING_HEIGHT, VIEW.width, PLACE_HEIGHT, NIGHT));
    }

    drawBursting() {
      const share = this.at / SECONDS.bursts;
      if (wantsLessMotion.matches) {
        this.drawFading(1 - share);
        return;
      }
      this.game.draw();
      const { x, y } = this.headAt(12, 6);
      const left = 1 - smooth(clamp(share, 0, 1));
      if (left > 0.02) this.drawCloud(x + (100 - x) * left, y + (52 - y) * left, CLOUD.large * left ** 1.5);
    }

    drawSnore() {
      const { at, painter } = this;
      const isAsleep = this.phase === 'opens' || at > 1.9;
      if (!isAsleep || (this.phase === 'opens' && at > CLOUD.waits)) return;
      const { x, y } = this.headAt(4, 6);
      [0, 1].forEach((i) => {
        const age = (this.time * 0.5 + i / 2) % 1;
        const size = 1 + Math.floor(age * 1.8);
        painter.faded(arch(age), () => LETTER.z.forEach((row, line) => [...row].forEach((dot, column) => {
          if (dot === 'z') painter.rect(x - 6 - age * 9 + column * size, y - 2 - age * 15 + line * size, size, size, PALETTE.white[4]);
        })));
      });
    }

    // Two eyes in the dark. They look to one side, to the other side, and are tired again.
    drawEyes() {
      const { at, painter } = this;
      const { white } = PALETTE;
      this.pops.forEach(({ x, y, angle, time }) => {
        const far = 3 + slowDown(time / 0.4) * 13;
        const size = time < 0.2 ? 2 : 1;
        painter.rect(x + Math.cos(angle) * far, y + Math.sin(angle) * far * 0.8, size, size, time < 0.12 ? '#ffffff' : PALETTE.gold[4]);
      });
      if (at < 0.12) return;
      const isBlinking = (at > 0.62 && at < 0.72) || (at > 0.82 && at < 0.92) || (at > 1.72 && at < 1.82);
      const tired = shareOf(at, 2.1, 0.32);
      if (isBlinking || tired === 1) return;
      const look = at < 0.95 ? 0 : at < 1.35 ? -1 : at < 1.72 ? 1 : 0;
      const wide = at < 0.62 ? 1 : 0;
      const pop = at < 0.3 ? overshoot(shareOf(at, 0.12, 0.16)) : 1;
      [11.4, 17].forEach((column) => {
        const { x, y } = this.headAt(column, 13.6);
        const half = 2 + wide * 0.5;
        const height = (5 + wide) * pop * (1 - tired * 0.7);
        painter.rect(x - half, y - height / 2, half * 2, height, white[4]);
        painter.rect(x - 1 + look, y - 1 + tired, 2, Math.max(1, 2 * pop), OUTLINE);
      });
    }
  };
})();

// ---- what the scenes share: a sky of the night, stars, and drawings in several poses that are made when they are needed
const dreamKit = (() => {
  const once = (make) => {
    const known = new Map();
    return (...details) => {
      const key = details.join();
      if (!known.has(key)) known.set(key, make(...details));
      return known.get(key);
    };
  };

  // A picture as large as the whole canvas, or wider for a view that goes by. No tint: a dream has its own colours.
  const wide = (width, draw) => {
    const layer = new PixelLayer(width, PLACE_HEIGHT);
    layer.context.translate(0, CEILING_HEIGHT);
    draw(layer);
    return layer;
  };

  const sky = (layer, ramp, { to = VIEW.height, strength = 1 } = {}) => {
    for (let y = -CEILING_HEIGHT; y < to; y += 1) {
      for (let x = 0; x < layer.width; x += 1) layer.dot(x, y, toneAt(ramp, (y + CEILING_HEIGHT) / (to + CEILING_HEIGHT), x, y, strength));
    }
  };

  // Light that gets weaker in rings of squares.
  const glow = (layer, x, y, radius, color, most = 0.5) => {
    for (let row = Math.floor(y - radius); row <= y + radius; row += 1) {
      for (let column = Math.floor(x - radius); column <= x + radius; column += 1) {
        const share = 1 - Math.hypot(column + 0.5 - x, row + 0.5 - y) / radius;
        if (share > 0 && share * most > ditherAt(column, row) + 0.5) layer.dot(column, row, color);
      }
    }
  };

  // A layer that goes by from right to left, again and again.
  const goBy = (painter, layer, way) => {
    const left = -(((way % layer.width) + layer.width) % layer.width);
    for (let x = left; x < VIEW.width; x += layer.width) painter.stamp(layer, x, -CEILING_HEIGHT);
  };

  const { gold } = PALETTE;
  const STAR = ['....l....', '....l....', '...lyy...', 'llllyyyyy', '.lyyyyyo.', '..lyyyo..', '..lyyyo..', '.lyo.oyo.', '.lo...oo.'];
  const star = once((size) => {
    const layer = new PixelLayer(19, 19);
    if (size > 0) glow(layer, 9.5, 9.5, 9, gold[size > 1 ? 4 : 3], 0.62);
    layer.outlined((part) => part.map(STAR, { l: gold[4], y: gold[3], o: gold[2] }, 5, 5), '#4c2270');
    return layer;
  });

  // ---- turned drawings. The squares stay squares, so there are only quarter turns.
  const turned = (layer, turn) => {
    const other = new PixelLayer(layer.width, layer.height);
    other.context.imageSmoothingEnabled = false;
    turn(other.context, layer);
    other.context.drawImage(layer.canvas, 0, 0);
    return other;
  };
  const flipOver = (layer) => turned(layer, (context) => { context.translate(0, layer.height); context.scale(1, -1); });
  const flipSide = (layer) => turned(layer, (context) => { context.translate(layer.width, 0); context.scale(-1, 1); });
  const TUMBLE = 64; // the side of a drawing that can be turned; its middle is the middle of a body, 16 squares above the feet
  const tumbling = (parts, quarter) => {
    const upright = new PixelLayer(TUMBLE, TUMBLE);
    Object.values(parts).forEach((part) => upright.stamp(part, TUMBLE / 2 - SPRITE.footX, TUMBLE / 2 - SPRITE.footY + 16));
    if (quarter === 0) return upright;
    return turned(upright, (context) => {
      context.translate(TUMBLE / 2, TUMBLE / 2);
      context.rotate((quarter * Math.PI) / 2);
      context.translate(-TUMBLE / 2, -TUMBLE / 2);
    });
  };

  // ---- somebody of the night who comes home with him, see life/dreams.js
  // pose: walks | looks | honks
  const { white, orange, red, blue, brown } = PALETTE;
  const crownedGoose = once((pose) => outlinedThing(30, 40, (part) => {
    part.blob(12, 34, 11, 6, white, 0.12);
    part.shape([[15, 16], [20, 16], [21, 36], [13, 36]], white, 0.06);
    part.blob(19, 13, 5, 4.6, white, 0.2);
    if (pose === 'looks') {
      part.rect(17, 14, 5, 4, orange[3]);
      part.rect(17, 16, 5, 1, orange[2]);
      [16, 21].forEach((x) => part.rect(x, 11, 2, 2, OUTLINE));
    } else {
      const isOpen = pose === 'honks';
      part.rect(23, isOpen ? 11 : 12, 5, 2, orange[3]);
      part.rect(23, isOpen ? 15 : 14, 4, 1, orange[2]);
      if (isOpen) part.rect(23, 13, 3, 2, red[0]);
      part.rect(20, 11, 2, 2, OUTLINE);
    }
    part.map(['g..g..g', 'gg.g.gg', 'lgggggG', 'lgRgBgG'], { g: gold[3], l: gold[4], G: gold[2], R: red[3], B: blue[3] }, 15, 4);
    if (pose !== 'looks') [8, 15].forEach((x) => part.rect(x, 38, 4, 1, orange[3]));
  }));

  // For guests who fly: a wing that beats, and some light around them.
  const wing = once((isUp) => outlinedThing(15, 12, (part) => {
    const rows = isUp
      ? ['..........ww.', '.......wwwww.', '....wwwwwwws.', '..wwwwwwwws..', '.wwwwwwwss...', 'wwwwwwss.....', 'wwwss........', '.s...........']
      : ['ww...........', 'wwwww........', 'wwwwwwww.....', '.wwwwwwwwww..', '..sswwwwwwww.', '....sswwwwwww', '......ss.www.', '..........s..'];
    part.map(rows, { w: white[4], s: white[1] }, 1, 1);
  }));
  const moonlight = once(() => {
    const layer = new PixelLayer(52, 52);
    glow(layer, 26, 26, 25, '#c9d4ff', 0.42);
    return layer;
  });

  // A wooden shoe. It can stand on the ceiling, and look to the left.
  const clog = once((isOver, isBack) => {
    const layer = outlinedThing(18, 11, (part) => {
      const rows = ['.yyy.........yY.', 'yDDDyy.....yYYo.', 'yDDDDDyyyyyYYYo.', 'yYYYYYYrYYYYYo..', 'YYYYYYrrrYYYo...', '.YYYYYYrYYYo....', '.ooooooooooo....', '.oo......ooo....'];
      part.map(rows, { y: gold[4], Y: PALETTE.wood[4], D: PALETTE.wood[0], o: PALETTE.wood[2], r: red[3] }, 1, 1, isBack);
    });
    return isOver ? flipOver(layer) : layer;
  });

  // kind: loaf | roll | long | pretzel.   face: awake | asleep | tells
  const talkingLoaf = once((kind, face) => {
    const sizes = { loaf: [22, 16, 9.5, 6.4], roll: [16, 15, 6.6, 6], long: [34, 13, 15.5, 4.8], pretzel: [24, 20, 0, 0] };
    const [width, height, wide_, high] = sizes[kind];
    const middle = width / 2;
    return outlinedThing(width, height, (part) => {
      if (kind === 'pretzel') {
        part.blob(8, 8, 6.6, 6.4, orange, 0.06);
        part.blob(16, 8, 6.6, 6.4, orange, 0.02);
        part.shape([[6, 11], [18, 11], [13, 18], [11, 18]], orange, 0.04);
        [[8, 13, 15, 17], [16, 13, 9, 17], [11, 5, 13, 11]].forEach((line) => part.line(...line, orange[1]));
        [[7, 8], [17, 8]].forEach(([x, y]) => part.blob(x, y, 2.4, 2.4, Array(5).fill('#fff6de')));
        [[4, 4], [12, 13], [19, 4], [9, 14], [15, 13]].forEach(([x, y]) => part.dot(x, y, '#ffffff'));
      } else {
        part.blob(middle, height / 2, wide_, high, orange, 0.16);
        const cuts = { loaf: [5, 11, 16], roll: [8], long: [6, 12, 21, 27] }[kind];
        cuts.forEach((x) => part.rect(x, 2, 1, 3, gold[4]));
      }
      const top = kind === 'pretzel' ? 7 : Math.round(height / 2) - 2;
      const apart = kind === 'pretzel' ? 5 : 3;
      [middle - apart - 1, middle + apart - 1].forEach((x) => (face === 'asleep' ? part.rect(x - 1, top + 1, 3, 1, OUTLINE) : part.rect(x, top, 2, 3, OUTLINE)));
      if (face === 'tells') part.rect(middle - 1, top + 3, 3, 3, red[0]);
      else part.rect(middle - 1, top + 3, 2, 1, brown[0]);
      if (kind !== 'pretzel') [middle - apart - 3, middle + apart + 1].forEach((x) => part.rect(x, top + 3, 2, 1, red[4]));
    });
  });

  return { once, wide, sky, glow, goBy, star, TUMBLE, turned, flipSide, tumbling, wing, moonlight, clog, crownedGoose, talkingLoaf };
})();

// ---- 1. The flying bed: over the roofs of the sleeping town, between clouds that do not like to be woken.
{
  const { once, wide, sky, glow, goBy, star } = dreamKit;
  const SPEED = 37; // squares per second
  const BED = { x: 62, top: 15, low: 72, up: 128, down: 92, fastest: 50 };
  const MOON = { x: 124, y: 31, yawns: 8.4, breath: 1.9, blows: 11 };
  const SHEEP_FROM = 13.6;
  const COUNTING = ['One.', 'Two.', 'Two again.', 'Four.', 'Goat.'];
  const GRUMBLES = ['Oof!', 'I was asleep!', 'Mind the bed!', 'Soft, am I?'];
  const TOWN = 416;
  const INK = '#130d33';
  const { white, purple, red, gold, wood, blue } = PALETTE;
  const CLOUDY = ['#5b4a97', '#8372bd', '#b3a4dd', '#dcd3f4', '#ffffff'];

  const drawSkyPicture = () => wide(VIEW.width, (layer) => {
    sky(layer, ['#120d3a', '#1b1550', '#2a1f6b', '#432c86', '#66429c', '#9159ab', '#c078b4']);
    for (let i = 0; i < 150; i += 1) {
      const x = Math.floor(noiseAt(i, 1, 3) * VIEW.width);
      const y = Math.floor(noiseAt(i, 2, 3) * 82) - CEILING_HEIGHT;
      layer.dot(x, y, noiseAt(i, 3, 3) > 0.7 ? '#ffffff' : noiseAt(i, 4, 3) > 0.5 ? '#9b8be0' : '#6a58b4');
    }
    // the milky way
    for (let i = 0; i < 520; i += 1) {
      const along = noiseAt(i, 5, 3);
      const x = along * 210;
      const y = 66 - along * 58 + (noiseAt(i, 6, 3) + noiseAt(i, 7, 3) - 1) * 17;
      layer.dot(Math.floor(x), Math.floor(y), ['#5a48a6', '#7c69c4', '#4a3994'][i % 3]);
    }
    glow(layer, MOON.x, MOON.y, 38, '#5b479f', 0.5);
    glow(layer, MOON.x, MOON.y, 27, '#8a72c4', 0.6);
  });

  // The moon in a nightcap. mouth: 0 is closed, 3 is a very long day.
  const moon = once((mouth, isAwake) => {
    const layer = new PixelLayer(52, 48);
    const cream = ['#b98fae', '#e3bd9e', '#f7dfae', '#fff3cb', '#fffbe8'];
    layer.outlined((part) => {
      part.blob(24, 28, 17, 17, cream, 0.2);
      [[13, 34, 3], [34, 20, 2], [31, 41, 3], [11, 25, 1]].forEach(([x, y, size]) => part.rect(x, y, size, Math.ceil(size * 0.7), cream[1]));
    }, INK);
    layer.outlined((part) => {
      part.shape([[9, 17], [38, 13], [47, 4], [51, 8], [40, 16], [40, 18], [8, 21]], red, 0.02);
      part.shape([[12, 15], [22, 5], [40, 3], [48, 5], [38, 14]], red, 0.06);
      for (let i = 0; i < 3; i += 1) part.rect(18 + i * 8, 7 + i, 2, 7, gold[3]);
      part.blob(48, 9, 3.4, 3.4, white, 0.2);
      part.rect(7, 16, 34, 4, white[3]);
      part.rect(7, 19, 34, 1, white[1]);
    }, INK);
    const eye = (x) => {
      if (isAwake) {
        layer.rect(x, 26, 4, 4, INK);
        layer.rect(x, 26, 2, 2, '#ffffff');
      } else {
        layer.rect(x, 28, 4, 1, INK);
        layer.dot(x - 1, 27, INK);
        layer.dot(x + 4, 27, INK);
      }
    };
    eye(16);
    eye(28);
    [[13, 32], [32, 32]].forEach(([x, y]) => layer.rect(x, y, 4, 2, '#f2a7a0'));
    if (mouth === 0) {
      layer.rect(21, 36, 5, 1, INK);
      layer.dot(20, 35, INK);
      layer.dot(26, 35, INK);
    } else {
      const [half, high] = [[2, 2], [3.5, 4], [4.5, 6]][mouth - 1];
      layer.blob(24, 35 + high * 0.6, half + 1, high + 1, [INK, INK, INK, INK, INK]);
      layer.blob(24, 35 + high * 0.6, half, high, ['#4a1030', '#6d1838', '#8c2440', '#8c2440', '#8c2440']);
      if (mouth > 1) layer.rect(22, 35 + Math.round(high * 1.1), 4, 2, '#e9727a');
    }
    return layer;
  });

  // ---- the town, twice: small and far, and the roofs right under the bed
  const drawFarTown = () => wide(TOWN, (layer) => {
    const farTop = (x) => Math.round(86 - 5 * Math.sin((x / TOWN) * 6 * Math.PI) - 3 * Math.sin((x / TOWN) * 14 * Math.PI + 1));
    for (let x = 0; x < TOWN; x += 1) {
      const top = farTop(x);
      layer.rect(x, top - 6, 1, 40, '#55388f');
      layer.rect(x, top, 1, 40, '#392a78');
    }
    for (let i = 0; i < 46; i += 1) {
      const x = Math.floor((i / 46) * TOWN + noiseAt(i, 1, 6) * 5);
      const base = farTop(x) + 2 + Math.floor(noiseAt(i, 2, 6) * 7);
      const width = 5 + Math.floor(noiseAt(i, 3, 6) * 3);
      layer.rect(x, base - 5, width, 7, '#2a1f63');
      for (let row = 0; row < 3; row += 1) layer.rect(x - 1 + row, base - 6 - row, width + 2 - row * 2, 1, i % 3 ? '#221950' : '#4b2a6b');
      if (noiseAt(i, 4, 6) > 0.35) layer.rect(x + 1 + (i % 3), base - 3, 1, 2, gold[3]);
    }
    // the castle, with a light in the king's empty bedroom
    [[118, 26, 5], [130, 34, 7], [144, 23, 5], [330, 24, 4]].forEach(([x, high, width]) => {
      const base = 88;
      layer.rect(x - width, base - high, width * 2, high + 4, '#2a1f63');
      layer.rect(x - width, base - high, 1, high, '#6a4fae');
      for (let row = 0; row < width + 4; row += 1) layer.rect(x - width - 1 + row, base - high - 1 - row, Math.max(1, width * 2 + 2 - row * 2), 1, '#52296f');
      layer.rect(x - 1, base - high + 5, 2, 4, gold[x === 130 ? 4 : 2]);
    });
    layer.rect(118, 74, 27, 16, '#241b59');
    for (let x = 118; x < 144; x += 4) layer.rect(x, 72, 2, 2, '#241b59');
  });

  const CHIMNEYS = [];
  const drawRoofs = () => wide(TOWN, (layer) => {
    let x = 0;
    let i = 0;
    const shade = [['#241a55', '#30236a', '#43328a'], ['#2b1a52', '#3c2468', '#573384'], ['#1f2058', '#2a2f74', '#3c4694']];
    while (x < TOWN - 12) {
      const width = Math.min(TOWN - x, 22 + Math.floor(noiseAt(i, 1, 8) * 15));
      const top = 88 + Math.floor(noiseAt(i, 2, 8) * 12);
      const high = Math.round(width * 0.42);
      const [dark, middle, light] = shade[i % 3];
      layer.rect(x, top, width, 30, INK);
      layer.rect(x + 1, top, width - 2, 30, dark);
      layer.rect(x + 1, top, 2, 30, middle);
      const chimney = { x: x + width - 9, y: top - high + 1 };
      if (i % 2 === 0) {
        layer.rect(chimney.x - 1, chimney.y - 5, 7, 14, INK);
        layer.rect(chimney.x, chimney.y - 3, 5, 12, '#7a3a63');
        layer.rect(chimney.x, chimney.y - 3, 2, 12, '#a4557b');
        layer.rect(chimney.x - 1, chimney.y - 4, 7, 2, '#c07a94');
        CHIMNEYS.push({ x: chimney.x + 2.5, y: chimney.y - 6 });
      }
      for (let row = 0; row <= high; row += 1) {
        const half = Math.round(((high - row) / high) * (width / 2 + 2));
        const middleX = x + width / 2;
        layer.rect(middleX - half - 1, top - row, half * 2 + 2, 1, INK);
        if (half > 1) {
          layer.rect(middleX - half, top - row, half * 2, 1, row % 3 === 2 ? middle : light);
          layer.rect(middleX + half * 0.3, top - row, half * 0.7, 1, row % 3 === 2 ? dark : middle);
          layer.rect(middleX - half, top - row, 2, 1, '#8d78d8');
        }
      }
      for (let window = 0; window < Math.floor(width / 11); window += 1) {
        const isLit = noiseAt(i, window, 9) > 0.45;
        const left = x + 5 + window * 10;
        layer.rect(left - 1, top + 5, 6, 8, INK);
        layer.rect(left, top + 6, 4, 6, isLit ? gold[3] : '#17114a');
        if (isLit) {
          layer.rect(left, top + 6, 2, 3, gold[4]);
          glow(layer, left + 2, top + 9, 8, '#7d4a8a', 0.42);
          layer.rect(left - 1, top + 5, 6, 8, INK);
          layer.rect(left, top + 6, 4, 6, gold[3]);
          layer.rect(left, top + 6, 2, 3, gold[4]);
        }
        layer.rect(left + 1.5, top + 6, 1, 6, INK);
      }
      x += width + (noiseAt(i, 5, 8) > 0.6 ? 5 : 0);
      i += 1;
    }
  });

  // ---- the bed. tilt: how many squares its foot is higher than its head. face: calm | glad | yawn
  const QUILT = [red, gold, blue, purple];
  const bed = once((level, tilt, face) => {
    const flat = new PixelLayer(80, 64);
    const hands = face === 'glad' ? [[11, 24], [38, 22]] : face === 'yawn' ? [null, [31, 32]] : [null, [35, 37]];
    const king = drawActingKing(level, { nightcap: true, hands, eyesClosed: face !== 'calm', mouthOpen: face !== 'calm' });
    flat.outlined((part) => {
      part.shape([[8, 20], [10, 17], [13, 17], [14, 20], [14, 56], [8, 56]], wood, 0.06);
      part.rect(9, 24, 4, 1, wood[4]);
      part.rect(9, 40, 53, 9, wood[2]);
      part.rect(9, 40, 53, 1, wood[3]);
      part.rect(9, 48, 53, 1, wood[1]);
      part.rect(16, 36, 48, 5, white[2]);
      part.blob(20, 33, 7, 6, white, 0.12); // the pillow
    });
    [king.body, king.head].forEach((piece) => flat.stamp(piece, 1, -5));
    flat.outlined((part) => {
      for (let x = 24; x < 63; x += 1) {
        const knee = Math.round(3.4 * Math.max(0, 1 - ((x - 43) / 11) ** 2));
        const top = 34 - knee;
        for (let y = top; y < 46; y += 1) {
          const ramp = QUILT[(Math.floor((x - 24) / 6) + Math.floor((y + knee) / 6) * 3) % 4];
          const isSeam = (x - 24) % 6 === 0 || (y + knee) % 6 === 0;
          part.dot(x, y, ramp[isSeam ? 1 : y < top + 2 ? 3 : 2]);
        }
      }
      part.rect(23, 33, 6, 13, white[3]);
      part.rect(27, 34, 2, 12, white[1]);
    });
    flat.outlined((part) => {
      part.shape([[62, 31], [68, 31], [68, 56], [62, 56]], wood, 0.06);
      part.blob(65, 28.5, 3.5, 3.5, gold, 0.1);
      part.rect(63, 36, 4, 1, wood[4]);
    });
    if (tilt === 0) return flat;
    const leaning = new PixelLayer(80, 64);
    for (let x = 0; x < 80; x += 1) leaning.context.drawImage(flat.canvas, x, 0, 1, 64, x, -Math.round(((x - 38) / 60) * tilt * 2), 1, 64);
    return leaning;
  });

  const cloud = once((isAwake) => {
    const layer = new PixelLayer(46, 26);
    layer.outlined((part) => {
      [[11, 16, 9, 7], [22, 12, 11, 10], [34, 16, 10, 7], [23, 18, 17, 6]].forEach(([x, y, wideness, high]) => part.blob(x, y, wideness, high, CLOUDY, 0.12));
    }, INK);
    [17, 26].forEach((x) => {
      if (isAwake) {
        layer.rect(x, 12, 3, 4, INK);
        layer.rect(x, 12, 1, 2, '#ffffff');
      } else layer.rect(x, 14, 4, 1, INK);
    });
    if (isAwake) layer.rect(21, 18, 4, 3, INK);
    else layer.rect(22, 18, 2, 1, INK);
    [[14, 17], [29, 17]].forEach(([x, y]) => layer.rect(x, y, 3, 1, '#eaa6cf'));
    return layer;
  });

  const sheep = once((legs) => {
    const layer = new PixelLayer(34, 26);
    layer.outlined((part) => {
      const feet = legs ? [[7, 20, 4], [12, 20, 3], [20, 20, 3], [24, 19, 4]] : [[4, 18, 3], [8, 20, 3], [23, 20, 3], [27, 18, 3]];
      feet.forEach(([x, y, high]) => part.rect(x, y, 2, high, '#3d2c68'));
      [[9, 13, 6, 6], [16, 11, 7, 7], [21, 13, 6, 6], [15, 16, 11, 5]].forEach(([x, y, wideness, high]) => part.blob(x, y, wideness, high, CLOUDY, 0.16));
      part.blob(28, 11, 4, 4.5, ['#2c2058', '#3d2c68', '#57408a', '#6f57a8', '#8a72c4'], 0);
      part.rect(23, 6, 5, 3, white[3]);
    }, INK);
    layer.rect(28, 11, 3, 1, '#ffffff');
    return layer;
  });

  const goose = once((wing) => {
    const layer = new PixelLayer(34, 24);
    layer.outlined((part) => {
      part.blob(14, 14, 9, 4.5, white, 0.12);
      part.rect(21, 11, 7, 2, white[4]);
      part.rect(21, 13, 6, 1, white[2]);
      part.blob(28, 11, 2.6, 2.6, white, 0.2);
      part.rect(30, 11, 3, 2, PALETTE.orange[3]);
      part.shape([[2, 12], [7, 11], [7, 15]], white, 0);
      if (wing === 0) part.shape([[10, 12], [18, 12], [12, 2], [8, 3]], white, -0.08);
      if (wing === 1) part.shape([[8, 11], [18, 11], [14, 15], [6, 14]], white, -0.12);
      if (wing === 2) part.shape([[10, 14], [18, 14], [12, 22], [8, 21]], white, -0.16);
      part.map(['.bbb.', 'bbbbb', 'wwwww'], { b: blue[3], w: white[4] }, 26, 5);
      part.rect(24, 6, 2, 2, blue[2]);
    }, INK);
    layer.rect(28, 10, 2, 1, OUTLINE);
    return layer;
  });

  class FlyingBed {
    constructor(place) {
      this.place = place;
      this.painter = place.painter;
      this.sky = drawSkyPicture();
      this.far = drawFarTown();
      this.roofs = drawRoofs();
    }

    begin(random) {
      this.time = 0;
      this.way = 0;
      this.y = 44;
      this.speed = 0;
      this.isUp = false;
      this.gladLeft = 0;
      this.honked = false;
      this.stars = [];
      this.clouds = [];
      this.smoke = [];
      this.counted = 0;
      this.random = random;
      let x = VIEW.width - 40;
      let y = 44;
      const isLast = () => x > SPEED * (DREAM_SCENES.bed.seconds + 3) + 60;
      for (let group = 0; !isLast(); group += 1) {
        const bow = (random() < 0.5 ? -1 : 1) * (12 + random() * 14);
        const next = clamp(y + (random() - 0.5) * 62, 20, 68);
        for (let i = 0; i < 6; i += 1) {
          const share = i / 5;
          this.stars.push({ x, y: clamp(y + (next - y) * share + bow * arch(share), 12, 74), turn: random(), speedX: 0, speedY: 0 });
          x += 11.5;
        }
        y = next;
        const cloudY = y > 44 ? 16 + random() * 10 : 60 + random() * 8;
        const atMoon = (x + 10 - MOON.x) / SPEED; // when it is in front of the moon
        const isInTheWay = cloudY < 40 && atMoon > MOON.yawns - 1.2 && atMoon < MOON.blows + 1;
        if (!isInTheWay) this.clouds.push({ x: x + 10, y: cloudY, hit: -1, words: GRUMBLES[group % GRUMBLES.length] });
        x += 40;
      }
    }

    key(name, isDown) {
      if (name === ' ' || name === 'ArrowUp') this.isUp = isDown;
    }

    tap() {
      this.isUp = true;
    }

    release() {
      this.isUp = false;
    }

    update(delta, isPlaying) {
      const { place } = this;
      const before = this.time;
      this.time += delta;
      this.way += SPEED * delta;
      this.gladLeft -= delta;
      const passes = (moment) => before < moment && this.time >= moment;
      this.fly(delta, isPlaying);
      this.stars.forEach((one) => {
        one.x += one.speedX * delta;
        one.y += one.speedY * delta;
        if (one.speedX) one.speedY *= 1 - 1.6 * delta;
      });
      if (isPlaying) this.catchStars();
      this.clouds.forEach((one) => this.touchCloud(one, delta, isPlaying));
      this.puffSmoke(delta);
      if (passes(MOON.yawns)) sound.play('cow-ask', { volume: 0.22, tone: -7 });
      if (passes(MOON.yawns + 1.5)) sound.play('king-no', { volume: 0.3, tone: -5 });
      if (passes(MOON.blows)) this.blowStars();
      if (passes(3.6) || passes(4.1)) sound.play('goose-ask', { volume: 0.2, tone: passes(4.1) ? 3 : 0 });
      const jumping = Math.floor((this.time - SHEEP_FROM - 0.55) / 1.25);
      if (jumping >= this.counted && this.counted < COUNTING.length && this.time > SHEEP_FROM) {
        place.say(BED.x + 4, clamp(this.y - 30, 6, 60), COUNTING[this.counted]);
        sound.play(this.counted === 4 ? 'goat-ask' : 'sheep', { volume: 0.2, tone: this.counted });
        this.counted += 1;
      }
    }

    // Held up he rises, let go he sinks. The roofs and the upper edge are soft.
    fly(delta, isPlaying) {
      const wanted = isPlaying ? (this.isUp ? -BED.up : BED.down) : (44 - this.y) * 6 - this.speed * 3;
      this.speed = clamp(this.speed + wanted * delta, -BED.fastest, BED.fastest);
      this.y += this.speed * delta;
      if (this.y > BED.low) {
        this.y = BED.low;
        if (this.speed > 16) {
          sound.play('hop', { volume: 0.3, tone: -6 });
          dustAt(this.place, BED.x, this.y + 24);
        }
        this.speed = this.speed > 16 ? -this.speed * 0.5 : 0;
      }
      if (this.y < BED.top) {
        this.y = BED.top;
        this.speed = Math.max(0, this.speed);
      }
    }

    xOf(thing, share = 1) {
      return thing.x - this.way * share;
    }

    catchStars() {
      this.stars = this.stars.filter((one) => {
        const x = this.xOf(one);
        if (x < -12) return false;
        const isNear = Math.abs(x - BED.x - 4) < 27 && Math.abs(one.y - this.y + 8) < 17;
        if (!isNear) return true;
        this.gladLeft = 0.35;
        this.place.scatter(x, one.y, gold, 7, 0.9, -20);
        this.place.catch(x, one.y);
        return false;
      });
    }

    touchCloud(one, delta, isPlaying) {
      if (one.hit >= 0) one.hit += delta;
      const x = this.xOf(one);
      const isTouching = Math.abs(x - BED.x) < 42 && Math.abs(one.y - this.y - 6) < 21;
      if (!isPlaying || !isTouching || one.hit >= 0) return;
      one.hit = 0;
      this.speed = one.y > this.y ? -BED.fastest * 0.9 : BED.fastest * 0.75;
      this.place.puff(x - 12, one.y, CLOUDY[3], 7, { spread: 26, rise: 6, size: 3, seconds: 0.6 });
      this.place.say(clamp(x, 40, 138), one.y - 12, one.words);
      sound.play('hop', { volume: 0.4, tone: -3 });
      sound.play('sheep', { volume: 0.12, tone: -8, delay: 0.1 });
    }

    // Warm air: whoever flies through the smoke is lifted a little.
    puffSmoke(delta) {
      const turn = Math.floor(this.time * 3.4);
      if (turn !== this.turn && !wantsLessMotion.matches) {
        this.turn = turn;
        CHIMNEYS.forEach((chimney, i) => {
          const x = (((chimney.x - this.way) % TOWN) + TOWN) % TOWN;
          if (x < VIEW.width + 10 && (turn + i) % 2 === 0) this.smoke.push({ x, y: chimney.y, age: 0, aside: noiseAt(i, turn) * 6 - 3 });
        });
      }
      this.smoke.forEach((puff) => {
        puff.age += delta;
        puff.x -= SPEED * delta * 0.94;
        puff.y -= (13 - puff.age * 3) * delta;
      });
      this.smoke = this.smoke.filter(({ age }) => age < 2.4);
    }

    // After the yawn the moon lets go of everything that it has breathed in.
    blowStars() {
      sound.play('sneeze', { volume: 0.45, tone: -5 });
      sound.play('shimmer', { volume: 0.4, delay: 0.1 });
      for (let i = 0; i < 9; i += 1) {
        this.stars.push({ x: this.way + MOON.x - 4, y: MOON.y + 12, turn: i / 9, speedX: 6 - i * 4.2, speedY: 12 + ((i * 5) % 9) * 5.4 });
      }
    }

    get yawn() {
      return shareOf(this.time, MOON.yawns, MOON.blows - MOON.yawns);
    }

    draw() {
      const { painter, place, time } = this;
      painter.stamp(this.sky, 0, -CEILING_HEIGHT);
      this.drawTwinkles();
      this.drawMoon();
      goBy(painter, this.far, this.way * 0.22);
      this.drawGeese();
      this.smoke.forEach(({ x, y, age, aside }) => {
        const size = Math.round(2 + age * 2.2);
        painter.faded(0.55 * (1 - age / 2.4), () => painter.rect(x + aside * age - size / 2, y - size / 2, size, size, age < 0.8 ? '#b79ad6' : '#8d76bd'));
      });
      goBy(painter, this.roofs, this.way);
      this.clouds.forEach((one) => this.drawCloud(one));
      this.stars.forEach((one) => {
        const x = this.xOf(one);
        if (x > VIEW.width + 12) return;
        const beat = (time * 1.6 + one.turn) % 1;
        painter.stamp(star(beat < 0.5 ? 1 : 2), x - 9.5, one.y - 9.5 + Math.sin(time * 3 + one.turn * 6) * 0.7);
      });
      this.drawBed();
      this.drawSheep();
    }

    drawTwinkles() {
      for (let i = 0; i < 14; i += 1) {
        const age = (this.time * 0.35 + noiseAt(i, 8)) % 1;
        if (age > 0.25) continue;
        const x = Math.floor(noiseAt(i, 1, 21) * VIEW.width);
        const y = Math.floor(noiseAt(i, 2, 21) * 60);
        this.painter.rect(x - 1, y, 3, 1, '#ffffff');
        this.painter.rect(x, y - 1, 1, 3, '#ffffff');
      }
    }

    drawMoon() {
      const { painter, time, yawn } = this;
      const isYawning = yawn > 0 && yawn < 1;
      const wide_ = isYawning ? clamp(Math.floor(arch(Math.min(1, yawn * 1.05)) * 4), 0, 3) : 0;
      const sinceBlow = time - MOON.blows;
      const mouth = sinceBlow > 0 && sinceBlow < 0.45 ? 1 : wide_;
      const isAwake = sinceBlow > 0 && sinceBlow < 1.1;
      const back = isYawning ? -2.4 * arch(yawn) : sinceBlow > 0 && sinceBlow < 0.3 ? 3 * arch(sinceBlow / 0.3) : 0;
      painter.stamp(moon(mouth, isAwake), MOON.x - 24, MOON.y - 28 + Math.sin(time * 0.8) * 0.8 + back);
      if (!isYawning || wantsLessMotion.matches) return;
      // small stars are breathed in
      for (let i = 0; i < 26; i += 1) {
        const age = (time * 0.85 + noiseAt(i, 31)) % 1;
        const angle = noiseAt(i, 32) * 6.28;
        const far = (1 - age * age) * (30 + noiseAt(i, 33) * 40);
        if (far < 5) continue;
        painter.faded(arch(yawn), () => painter.rect(MOON.x + Math.cos(angle + age * 1.4) * far, MOON.y + 10 + Math.sin(angle + age * 1.4) * far * 0.7, age > 0.6 ? 1 : 2, 1, gold[4]));
      }
    }

    // Three geese in nightcaps. They have right of way.
    drawGeese() {
      const age = this.time - 2.9;
      if (age < 0 || age > 5.2) return;
      [[0, 0], [-17, -8], [-15, 9]].forEach(([x, y], i) => {
        const wing = [0, 1, 2, 1][Math.floor(this.time * 7 + i * 1.3) % 4];
        this.painter.stamp(goose(wing), -30 + age * 52 + x, 38 + y - age * 3 + Math.sin(this.time * 5 + i) * 0.8);
      });
    }

    drawCloud(one) {
      const x = this.xOf(one);
      if (x > VIEW.width + 30 || x < -30) return;
      const squeeze = one.hit >= 0 ? Math.sin(one.hit * 22) * Math.exp(-one.hit * 5) * 3 : 0;
      this.painter.stamp(cloud(one.hit >= 0 && one.hit < 1.6), x - 23, one.y - 13 + Math.sin(this.time * 1.3 + one.x) + squeeze);
    }

    get faceNow() {
      if (this.gladLeft > 0) return 'glad';
      return this.time > MOON.yawns + 1.5 && this.time < MOON.yawns + 2.5 ? 'yawn' : 'calm';
    }

    drawBed() {
      const { painter, time } = this;
      const tilt = clamp(Math.round(-this.speed / 16), -3, 3);
      const x = BED.x + Math.sin(time * 1.1) * 1.6;
      const y = this.y + Math.sin(time * 2.6) * 0.6;
      this.drawTail(x - 31, y + 2 + tilt * 0.9);
      painter.stamp(bed(this.place.game.levels.gold, tilt, this.faceNow), x - 38, y - 38);
    }

    // The end of the blanket flutters behind the bed.
    drawTail(x, y) {
      const { painter, time } = this;
      const calm = wantsLessMotion.matches ? 0.3 : 1;
      for (let i = 0; i < 27; i += 1) {
        const wave = Math.sin(time * 11 - i * 0.42) * Math.min(1, i / 9) * 2.6 * calm + i * 0.05 * this.speed * 0.14;
        const top = y - 5 + wave;
        const high = 11 - (i > 23 ? (i - 23) * 1.5 : 0);
        const ramp = QUILT[Math.floor((i + 3) / 6) % 4];
        const isDark = Math.cos(time * 11 - i * 0.42) > 0.2;
        painter.rect(x - i, top - 1, 1.1, high + 2, OUTLINE);
        painter.rect(x - i, top, 1.1, high, ramp[(i + 3) % 6 === 0 ? 1 : isDark ? 2 : 3]);
        painter.rect(x - i, top + Math.floor(high / 2), 1.1, 1, ramp[1]);
      }
      painter.rect(x - 28, y - 4 + Math.sin(time * 11 - 27 * 0.42) * 2.6 * calm + 27 * 0.05 * this.speed * 0.14, 1, 5, OUTLINE);
    }

    // Counting sheep helps.
    drawSheep() {
      COUNTING.forEach((_, i) => {
        const age = this.time - SHEEP_FROM - i * 1.25;
        if (age < 0 || age > 2.2) return;
        const share = age / 2.2;
        const x = -24 + share * 190;
        const y = clamp(this.y, 46, 72) - 12 - 24 * arch(clamp((x - 4) / 116, 0, 1));
        this.painter.stamp(i === 4 ? goat(share > 0.5 ? 1 : 0) : sheep(share > 0.2 && share < 0.7 ? 0 : 1), x - 17, y - 14);
      });
    }
  }

  // The fifth one has horns and does not say why.
  const goat = once((legs) => {
    const layer = new PixelLayer(34, 26);
    layer.stamp(sheep(legs));
    layer.outlined((part) => {
      part.rect(27, 2, 1, 5, gold[3]);
      part.rect(28, 1, 2, 1, gold[4]);
      part.rect(30, 3, 1, 4, gold[3]);
      part.rect(31, 2, 2, 1, gold[4]);
      part.rect(29, 16, 2, 4, white[4]);
    }, INK);
    layer.rect(28, 11, 3, 1, '#ffffff');
    return layer;
  });

  const dustAt = (place, x, y) => place.puff(x, y, '#b79ad6', 6, { spread: 26, rise: 5, size: 3, seconds: 0.5 });

  DREAM_SCENES.bed = { how: 'Hold to rise, let go to sink. Catch the stars!', thing: 'star', seconds: 22, tune: 'twinkle', make: (place) => new FlyingBed(place) };
}

// ---- 2. Everybody is me: a stage, a queue of kings, and one of them is a goose. Who?
{
  const { once, wide, glow, crownedGoose } = dreamKit;
  const { purple, red, gold, wood, white, orange } = PALETTE;
  const STAGE = { middle: 92, y: 91, apart: 23 };
  const CURTAIN = { width: 112, open: 23 };
  const ROUNDS = [{ kings: 3, swaps: 3, seconds: 0.6 }, { kings: 3, swaps: 4, seconds: 0.5 }, { kings: 4, swaps: 5, seconds: 0.42 }, { kings: 5, swaps: 6, seconds: 0.37 }, { kings: 5, swaps: 7, seconds: 0.33 }];
  const LENGTH = { shows: 0.95, dresses: 0.45, waits: 4.2, opens: 1.15 }; // seconds
  const TAIL = { after: 0.9, every: 1.15, length: 0.5 }; // she cannot keep it still
  const FOUND = ['HONK! It is me!', 'HONK! Who told you?', 'HONK! Was it the feet?', 'HONK! I want a lawyer!', 'HONK! Long live me!'];
  const WRONG = ['No, I am the king!', 'That is me. I mean you.', 'Wrong me!', 'Close! I snore like her.'];
  const DARK = '#1a0d35';

  const drawStage = () => wide(VIEW.width, (layer) => {
    const WALL = ['#1f1145', '#2c1759', '#3b1f6e', '#4d2a86', '#6338a0'];
    for (let y = -CEILING_HEIGHT; y < 80; y += 1) {
      for (let x = 0; x < VIEW.width; x += 1) {
        const angle = Math.atan2(y - 44, x - STAGE.middle) + Math.PI;
        const isRay = Math.floor((angle / Math.PI) * 14) % 2 === 0;
        const far = Math.hypot(x - STAGE.middle, (y - 44) * 1.2);
        layer.dot(x, y, toneAt(WALL, 0.92 - far / 130 - (isRay ? 0 : 0.17), x, y, 0.9));
      }
    }
    glow(layer, STAGE.middle, 40, 50, '#8a52bd', 0.42);
    // his crown, as large as he always wanted it. It is only painted on the wall, so it stays darker than the real ones.
    const PAINT = ['#4a2158', '#6b3560', '#8f4f62', '#b06f5e', '#cf9763'];
    const [STONE, SEA] = [['#5a1f4c', '#7c2b55', '#a03c5c', '#bf5263', '#d97a72'], ['#2d2468', '#3f3a8a', '#5560a8', '#7088c2', '#92aed6']];
    layer.outlined((part) => {
      [[62, 30, 74], [80, 18, 104], [110, 30, 122]].forEach(([left, top, right], i) => {
        part.shape([[left - 2, 54], [(left + right) / 2 - 1, top], [(left + right) / 2 + 1, top], [right + 2, 54]], PAINT, i === 1 ? 0.02 : -0.08);
        part.blob((left + right) / 2, top - 2, 3.5, 3.5, STONE, 0.1);
      });
      part.rect(60, 50, 64, 9, PAINT[2]);
      part.rect(60, 50, 64, 2, PAINT[4]);
      part.rect(60, 57, 64, 2, PAINT[1]);
      for (let x = 66; x < 122; x += 11) part.blob(x, 54.5, 2.6, 2.2, (x - 66) % 2 ? STONE : SEA, 0.1);
    }, DARK);
    const BOARDS = ['#3a1a3f', '#4d2348', '#643050', '#7d3f58'];
    for (let y = 80; y < VIEW.height; y += 1) {
      for (let x = 0; x < VIEW.width; x += 1) {
        const slope = (x - STAGE.middle) / (1 + (y - 80) / 34);
        const isSeam = Math.abs(((slope % 9) + 9) % 9) < 0.7;
        const far = Math.abs(x - STAGE.middle) / 110;
        layer.dot(x, y, isSeam ? BOARDS[0] : toneAt(BOARDS, 1.02 - far * 0.8 - (y - 80) / 70, x, y, 0.8));
      }
    }
    layer.rect(0, 79, VIEW.width, 1, DARK);
    for (let x = 0; x < VIEW.width; x += 1) {
      for (let y = 86; y < 97; y += 1) layer.dot(x, y, y === 86 || y === 96 ? gold[2] : y === 87 || y === 95 ? red[1] : toneAt([red[1], red[2], red[3]], 0.62 - Math.abs(x - STAGE.middle) / 200, x, y, 0.6));
    }
  });

  // Two halves of the same cloth, with a golden hem.
  const drawCurtain = () => {
    const layer = new PixelLayer(CURTAIN.width, PLACE_HEIGHT);
    const CLOTH = [purple[0], '#5b1240', '#8c1c4a', '#b92f4e', '#dd5160'];
    for (let x = 0; x < CURTAIN.width; x += 1) {
      const fold = Math.sin(x * 0.72) * 0.5 + Math.sin(x * 0.31 + 1) * 0.22;
      for (let y = 0; y < 98; y += 1) layer.dot(x, y, toneAt(CLOTH, 0.44 + fold * 0.5 - (y < 16 ? 0.12 : 0) - y / 500, x, y, 0.5));
      const hem = 98 + Math.round(Math.sin(x * 0.72 + 1.5) * 1.2);
      layer.rect(x, 94, 1, hem - 94, x % 3 ? gold[3] : gold[2]);
      layer.rect(x, hem, 1, 1, DARK);
    }
    layer.rect(CURTAIN.width - 1, 0, 1, 99, DARK);
    layer.rect(CURTAIN.width - 3, 0, 2, 98, gold[2]);
    return layer;
  };

  // The short cloth along the upper edge, in bows.
  const drawValance = () => wide(VIEW.width, (layer) => {
    const CLOTH = ['#5b1240', '#8c1c4a', '#b92f4e', '#dd5160'];
    for (let x = 0; x < VIEW.width; x += 1) {
      const across = (((x - STAGE.middle + 11.5) % 23) + 23) % 23 / 23;
      const low = 5 + Math.round(6 * Math.sqrt(arch(across)));
      for (let y = -CEILING_HEIGHT; y < low; y += 1) layer.dot(x, y, toneAt(CLOTH, 0.3 + arch(across) * 0.42 - (y + 5) / 60 + (y % 5 === 0 ? -0.16 : 0), x, y, 0.6));
      layer.rect(x, low, 1, 2, x % 2 ? gold[3] : gold[2]);
      layer.rect(x, low + 2, 1, 1, DARK);
    }
  });

  const spotlight = once((color) => wide(64, (layer) => {
    for (let y = -CEILING_HEIGHT; y < 96; y += 1) {
      const half = 7 + ((y + 5) / 100) * 13;
      for (let x = Math.ceil(32 - half); x < 32 + half; x += 1) {
        const edge = 1 - Math.abs(x + 0.5 - 32) / half;
        if (0.1 + edge * 0.26 > ditherAt(x, y) + 0.5) layer.dot(x, y, color);
      }
    }
  }));

  // The people in front are all him as well, of course.
  const head = once((isGlad) => {
    const layer = new PixelLayer(18, 20);
    layer.map(['...g..g..g...', '...gg.g.gg...', '...ggggggg...', '..ddddddddd..', '..ddddddddd..', '..ddddddddd..', '...ddddddd...', '..ddddddddd..', '.ddddddddddd.', 'ddddddddddddd', 'ddddddddddddd', 'ddddddddddddd', 'ddddddddddddd', 'ddddddddddddd'], { d: '#160a2e', g: '#a0623f' }, 2, 5);
    if (isGlad) [1, 14].forEach((x) => layer.rect(x, 3, 3, 13, '#160a2e'));
    return layer;
  });

  const POINTER = ['ooooooooo', 'oyyyyyyyo', '.oyyyyyo.', '..oyyyo..', '...oyo...', '....o....'];
  const pointer = once(() => {
    const layer = new PixelLayer(9, 6);
    layer.map(POINTER, { o: OUTLINE, y: gold[3] }, 0, 0);
    return layer;
  });

  class EverybodyIsMe {
    constructor(place) {
      this.place = place;
      this.painter = place.painter;
      this.stage = drawStage();
      this.curtain = drawCurtain();
      this.mirror = dreamKit.flipSide(this.curtain);
      this.valance = drawValance();
    }

    begin(random) {
      this.time = 0;
      this.random = random;
      this.kings = [];
      this.applause = 0;
      this.chosen = 1;
      this.step = 'waits for the curtain';
      this.startRound(0);
    }

    startRound(round) {
      const { kings: count } = this.rules(round);
      this.round = round;
      while (this.kings.length < count) this.kings.push({ slot: this.kings.length, x: this.kings.length < 3 && round === 0 ? this.xOf(this.kings.length, count) : 214 + this.kings.length * 6, y: 0, hop: -1, turn: this.random(), walk: 0 });
      this.kings.forEach((one) => { one.isGoose = false; one.isDressed = true; });
      this.goose = this.kings[Math.floor(this.random() * this.kings.length)];
      Object.assign(this.goose, { isGoose: true, isDressed: false, hop: 0 });
      this.swapsLeft = this.rules().swaps;
      this.swap = null;
      this.result = null;
      this.go('shows');
    }

    rules(round = this.round) {
      return ROUNDS[Math.min(round, ROUNDS.length - 1)];
    }

    go(step) {
      this.step = step;
      this.at = 0;
    }

    xOf(slot, count = this.kings.length) {
      return STAGE.middle + (slot - (count - 1) / 2) * STAGE.apart;
    }

    // ---- what the player does
    get isAsking() {
      return this.step === 'waits' && this.isPlaying;
    }

    tap(x) {
      const nearest = this.kings.toSorted((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0];
      if (Math.abs(nearest.x - x) > STAGE.apart * 0.7) return;
      this.chosen = nearest.slot;
      this.choose();
    }

    point(x) {
      if (this.isAsking) this.chosen = clamp(Math.round((x - this.xOf(0)) / STAGE.apart), 0, this.kings.length - 1);
    }

    key(name, isDown) {
      if (!isDown) return;
      if (name === ' ') this.choose();
      const way = { ArrowLeft: -1, ArrowRight: 1 }[name];
      if (!way || !this.isAsking) return;
      this.chosen = clamp(this.chosen + way, 0, this.kings.length - 1);
      sound.play('step1', { volume: 0.25, tone: 6 });
    }

    choose() {
      if (!this.isAsking) return;
      const one = this.kings.find(({ slot }) => slot === this.chosen);
      if (one.isGoose) this.find();
      else this.miss(one);
    }

    find() {
      const { place, goose } = this;
      this.result = 'found';
      place.catch(goose.x, 48, { text: '' });
      dreamNote(12, { volume: 0.12, delay: 0.1 });
      dreamNote(16, { volume: 0.12, delay: 0.2 });
      this.undress(FOUND[this.round % FOUND.length]);
      this.applause = 1.1;
      sound.play('cheer', { volume: 0.2, tone: 2, delay: 0.12 });
      place.scatter(goose.x, 66, gold, 18, 1.5);
    }

    miss(one) {
      one.hop = 0;
      this.result = 'missed';
      this.wrong = one;
      this.place.say(clamp(one.x, 52, 132), 40, WRONG[this.round % WRONG.length]);
      sound.play('king-no', { volume: 0.4, tone: 2 });
      this.kings.filter((other) => other !== one && !other.isGoose).forEach((other, i) => { other.hop = -0.12 * (i + 1); });
      this.go('misses');
    }

    // The robe flies off, and there she stands.
    undress(text) {
      const { place, goose } = this;
      Object.assign(goose, { isDressed: false, hop: 0 });
      place.puff(goose.x, 76, '#d9c7ef', 12, { spread: 34, rise: 14, size: 4, seconds: 0.6 });
      place.say(clamp(goose.x, 56, 128), 46, text);
      sound.play('goose-ask', { volume: 0.4, tone: this.round });
      sound.play('housepop', { volume: 0.35, tone: 4 });
      this.go('opens');
    }

    // ---- every frame
    update(delta, isPlaying) {
      this.time += delta;
      this.at += delta;
      this.isPlaying = isPlaying;
      this.applause = Math.max(0, this.applause - delta);
      this.kings.forEach((one) => {
        if (one.hop !== -1) one.hop = one.hop + delta > 0.42 ? -1 : one.hop + delta;
        if (this.swap?.pair.includes(one)) return;
        const way = this.xOf(one.slot) - one.x;
        one.y *= Math.max(0, 1 - delta * 9);
        one.isWalking = Math.abs(way) > 0.6;
        one.x += clamp(way, -78 * delta, 78 * delta);
        one.walk = one.isWalking ? one.walk + delta : 0;
      });
      this.steps[this.step]?.call(this, delta);
    }

    steps = {
      shows() {
        if (!this.isPlaying) {
          this.at = 0;
          return;
        }
        if (this.at < LENGTH.shows) return;
        const { goose, place } = this;
        goose.isDressed = true;
        goose.hop = 0;
        place.puff(goose.x, 76, '#d9c7ef', 10, { spread: 26, rise: 12, size: 4, seconds: 0.5 });
        sound.play('whoosh', { volume: 0.25, tone: 7 });
        this.go('dresses');
      },
      dresses() {
        if (this.at > LENGTH.dresses) this.go('mixes');
      },
      mixes() {
        const { seconds } = this.rules();
        if (!this.swap) this.startSwap();
        const { pair: [front, behind], from, to } = this.swap;
        const share = Math.min(1, this.at / seconds);
        const way = smooth(share);
        front.x = from + (to - from) * way;
        behind.x = to + (from - to) * way;
        front.y = arch(share) * 6;
        behind.y = -arch(share) * 6;
        [front, behind].forEach((one) => { one.isWalking = share < 1; one.walk += 0.02; });
        if (share < 1) return;
        [front.slot, behind.slot] = [behind.slot, front.slot];
        this.swap = null;
        this.at = 0;
        if ((this.swapsLeft -= 1) > 0) return;
        dreamNote(7, { volume: 0.12 });
        this.go('waits');
      },
      waits() {
        if (this.at < LENGTH.waits || !this.isPlaying) return;
        this.result = 'missed';
        this.undress('HONK! I win!');
      },
      misses() {
        if (this.at > 0.75) this.undress('HONK! Over here!');
      },
      opens() {
        if (this.at > LENGTH.opens && this.isPlaying) this.startRound(this.round + 1);
      },
    };

    // She changes her place more often than the others.
    startSwap() {
      const { random, kings, goose } = this;
      const first = random() < 0.62 ? goose : kings[Math.floor(random() * kings.length)];
      const others = kings.filter((one) => one !== first).toSorted((a, b) => Math.abs(a.slot - first.slot) - Math.abs(b.slot - first.slot));
      const second = others[Math.floor(random() ** 1.6 * others.length)];
      const pair = random() < 0.5 ? [first, second] : [second, first];
      this.swap = { pair, from: this.xOf(pair[0].slot), to: this.xOf(pair[1].slot) };
      this.at = 0;
      sound.play('whoosh', { volume: 0.12, tone: 6 + this.round });
      sound.play('step1', { volume: 0.3, tone: this.swapsLeft % 2 ? 3 : 0 });
    }

    // ---- drawing
    draw() {
      const { painter, time, step } = this;
      painter.stamp(this.stage, 0, -CEILING_HEIGHT);
      const isAsking = step === 'waits';
      const target = this.kings.find(({ slot }) => slot === this.chosen);
      const lit = isAsking ? target : step === 'opens' || step === 'shows' ? this.goose : null;
      const swing = wantsLessMotion.matches ? 0 : Math.sin(time * 0.9) * 22;
      painter.faded(0.42, () => {
        painter.stamp(spotlight('#5f6fd8'), STAGE.middle - 64 - swing, -CEILING_HEIGHT);
        painter.stamp(spotlight('#d85fa8'), STAGE.middle + swing, -CEILING_HEIGHT);
      });
      if (lit) painter.faded(0.55, () => painter.stamp(spotlight('#fff18e'), lit.x - 32, -CEILING_HEIGHT));
      this.kings.toSorted((a, b) => a.y - b.y).forEach((one) => this.drawOne(one));
      if (isAsking && target && this.isPlaying) painter.stamp(pointer(), target.x - 4.5, 50 + Math.sin(time * 8) * 1.4);
      this.drawFootlights();
      this.drawCurtains();
    }

    drawOne(one) {
      const { painter, time, step } = this;
      const { x, isGoose, isDressed } = one;
      const y = STAGE.y + one.y;
      const lift = one.hop > 0 ? arch(one.hop / 0.42) * 9 : one.isWalking ? Math.abs(Math.sin(one.walk * 16)) * 2.4 : 0;
      drawShadow(painter, x, y, 9 - lift * 0.3, 0.36);
      if (!isDressed) {
        const isHonking = (step === 'opens' && this.at < 0.7) || (step === 'shows' && this.at > 0.25 && this.at < 0.7);
        painter.stamp(crownedGoose(isHonking ? 'honks' : 'looks'), x - 15, y - 38 - lift);
        return;
      }
      if (isGoose) this.drawTail(x, y - lift);
      const isLoud = one === this.wrong && step === 'misses';
      const isGlad = step === 'opens' && this.result === 'found';
      const hands = isLoud ? [null, [38, 24]] : isGlad ? [[10, 24], [38, 24]] : [null, null];
      const legs = one.isWalking ? ['stride', 'pass', 'push', 'pass'][Math.floor(one.walk * 11) % 4] : 'stand';
      const pose = { legs, hands, mouthOpen: isLoud || isGlad, eyesClosed: (time + one.turn * 5) % 4.3 < BLINK_LENGTH };
      stampLeaning(painter, actingKing(this.place.game.levels.gold, pose), x, y, { lift, sink: 0.4 * (1 - Math.cos(time * 2.4 + one.turn * 6)) * Number(!one.isWalking) });
    }

    // White feathers look out of the robe for a moment, and two orange feet.
    drawTail(x, y) {
      if (this.step !== 'waits') return;
      const age = this.at - TAIL.after;
      const turn = age % TAIL.every;
      if (age < 0 || turn > TAIL.length) return;
      const out = smooth(Math.min(1, arch(turn / TAIL.length) * 1.6)) * 7;
      const { painter } = this;
      const shake = Math.sin(this.time * 38) * 0.9;
      [[0, 0, 8], [2, -3, 7], [2, 3, 7]].forEach(([back, aside, length]) => {
        painter.rect(x - 7 - out + back - 1, y - 10 + aside + shake - 1, length + 2, 4, OUTLINE);
        painter.rect(x - 7 - out + back, y - 10 + aside + shake, length, 2, back ? white[2] : white[4]);
      });
      painter.rect(x - 7, y - 1, 5, 1.5, orange[3]);
      painter.rect(x + 2, y - 1, 5, 1.5, orange[3]);
    }

    drawFootlights() {
      const { painter, time } = this;
      for (let i = 0; i < 9; i += 1) {
        const x = STAGE.middle + (i - 4) * 23;
        const beat = 0.75 + 0.25 * Math.sin(time * 5 + i * 1.7);
        painter.faded(beat * 0.5, () => painter.rect(x - 5, 95, 10, 4, gold[2]));
        painter.rect(x - 4, 99, 8, 3, DARK);
        painter.rect(x - 3, 98, 6, 1, gold[4]);
        painter.rect(x - 3, 100, 6, 1, wood[2]);
      }
      painter.rect(0, 102, VIEW.width, 10, '#331a52');
      for (let i = 0; i < 12; i += 1) {
        const isGlad = this.applause > 0 && noiseAt(i, 3) < 0.7;
        const jump = this.applause > 0 ? Math.abs(Math.sin(time * 9 + i * 1.9)) * 3 : Math.sin(time * 1.1 + i * 2.3) * 0.5;
        painter.stamp(head(isGlad), i * 18 - 6, 95 + noiseAt(i, 4) * 3 - jump);
      }
    }

    drawCurtains() {
      const { painter, time } = this;
      const share = smooth(shareOf(time, 0.5, 1.1)); // it opens while the thought grows
      const out = CURTAIN.width - share * (CURTAIN.width - CURTAIN.open) + Math.sin(time * 1.3) * 0.7;
      painter.stamp(this.curtain, out - CURTAIN.width, -CEILING_HEIGHT);
      painter.stamp(this.mirror, STAGE.middle * 2 - out + 6, -CEILING_HEIGHT);
      if (STAGE.middle * 2 - out + 6 + CURTAIN.width < VIEW.width) painter.stamp(this.mirror, STAGE.middle * 2 - out + 6 + CURTAIN.width - 4, -CEILING_HEIGHT);
      painter.stamp(this.valance, 0, -CEILING_HEIGHT);
    }
  }

  DREAM_SCENES.kings = { how: 'One of them is a goose. Watch her, then point at her!', thing: 'honk', seconds: 24, tune: 'lamb', make: (place) => new EverybodyIsMe(place) };
}

// ---- 3. Supper with a cat: he is as small as a mouse and runs over his own supper table, and the cat wants to play.
{
  const { once, wide, glow, goBy } = dreamKit;
  const { red, gold, white, orange, blue } = PALETTE;
  const SPEED = 40; // squares per second
  const KING_X = 58;
  const TABLE = 95; // where his feet are
  const EDGE = 79; // behind this line the table ends
  const JUMP = { speed: 132, pull: 340, held: 205, late: 0.09 }; // held: how much it pulls while he still holds
  const CAT = { x: 122, y: 47 };
  const PAW = { from: 5.4, every: 5.6, warns: 1.05, up: 0.5, stays: 0.42, leaves: 0.55, x: 84, throws: 172 };
  const PURRS = ['Mrrr?', 'Boop!', 'And again!', 'Prrrrt!'];
  const HOPS = ['Not the cake!', 'I am not a mouse!', 'Good cat! Good cat!'];
  const DARK = '#1c0b22';
  const FUR = ['#3b1626', '#6d2b2c', '#a34d30', '#cf7a3c', '#f0a957'];
  const STRIPE = '#7a3029';

  const drawHallAtNight = () => wide(312, (layer) => {
    const WALL = ['#22102b', '#331531', '#481d36', '#5e283b'];
    for (let y = -CEILING_HEIGHT; y < EDGE + 2; y += 1) {
      for (let x = 0; x < layer.width; x += 1) {
        const isPattern = (Math.floor(x / 13) + Math.floor((y + 5) / 13)) % 2 === 0 && Math.abs((x % 13) - 6) + Math.abs(((y + 5) % 13) - 6) < 4;
        layer.dot(x, y, toneAt(WALL, 0.24 + (y / EDGE) * 0.42 + (isPattern ? 0.16 : 0), x, y, 0.7));
      }
    }
    // chairs for giants, and candles between them
    for (let i = 0; i < 3; i += 1) {
      const x = 20 + i * 104;
      glow(layer, x + 62, 22, 34, '#7d3a37', 0.7);
      glow(layer, x + 62, 22, 20, '#b5631e', 0.55);
      layer.outlined((part) => {
        part.shape([[x, 26], [x + 34, 26], [x + 36, 86], [x - 2, 86]], ['#2b1225', '#43202f', '#5f2f35', '#7a4038'], -0.12);
        part.blob(x + 17, 25, 15, 8, ['#2b1225', '#43202f', '#5f2f35', '#7a4038'], 0);
        part.rect(x + 6, 34, 22, 40, '#5b1c3c');
        part.rect(x + 6, 34, 22, 1, '#8a2c49');
        [[2, 20], [32, 20]].forEach(([aside, y]) => part.blob(x + aside, y + 3, 3.4, 3.4, gold, -0.24));
        part.shape([[x + 59, 26], [x + 65, 26], [x + 65, 50], [x + 59, 50]], ['#9a7a78', '#c9a892', '#ecd3ac', '#fff3cf'], 0);
        part.rect(x + 54, 50, 16, 3, gold[1]);
        part.rect(x + 60, 53, 4, 33, gold[0]);
      }, DARK);
    }
  });

  const TILE = 32;
  const drawTable = () => wide(TILE * 7, (layer) => {
    const CLOTH = ['#8b6f9e', '#b397b5', '#dcc3cf', '#f6e6df'];
    for (let y = EDGE; y < VIEW.height; y += 1) {
      for (let x = 0; x < layer.width; x += 1) {
        if (y < 101) {
          const isRed = (Math.floor(x / 8) + (y < 85 ? 0 : y < 92 ? 1 : 0)) % 2 === 0;
          layer.dot(x, y, isRed ? toneAt(['#7a2742', '#9a3350', '#b8475c'], 0.25 + (y - EDGE) / 40, x, y, 0.6) : toneAt(CLOTH, 0.4 + (y - EDGE) / 50, x, y, 0.6));
        } else {
          const bow = Math.sqrt(arch(((x % 16) + 0.5) / 16)) * 6;
          if (y < 104 + bow) layer.dot(x, y, y > 102 + bow || y === 101 ? '#fff3e6' : (x + y) % 4 === 0 && y > 103 ? CLOTH[0] : CLOTH[x % 16 < 3 ? 1 : 2]);
          else layer.dot(x, y, toneAt(['#1d0d22', '#321526', '#4a1f2b'], 0.7 - (y - 104) / 14, x, y, 0.6));
        }
      }
    }
    layer.rect(0, EDGE - 1, layer.width, 1, DARK);
    layer.rect(0, EDGE, layer.width, 1, '#fff3e6');
  });

  // ---- his supper. top(x): how high the food is at this square, so he can run over it.
  const round = (width, high, low = 0) => (x) => low + (high - low) * Math.sqrt(Math.max(0, 1 - ((x - width / 2) / (width / 2)) ** 2));
  const flat = (width, high, rim = 3) => (x) => (x > rim && x < width - rim ? high : 0);
  const FOOD = {
    cheese: {
      width: 54, height: 34, top: (x) => (x < 4 || x > 50 ? 0 : 3 + (x - 4) * 0.56),
      draw(part) {
        part.shape([[2, 33], [2, 30], [52, 30], [52, 33]], white, -0.1);
        part.shape([[4, 28], [4, 30], [50, 30], [50, 4], [49, 4]], gold, 0.12);
        for (let x = 5; x < 50; x += 1) part.rect(x, 28 - (x - 4) * 0.53, 1, 2, gold[4]);
        [[40, 17, 4], [28, 24, 3], [45, 26, 2.5], [35, 27, 2], [46, 11, 2]].forEach(([x, y, size]) => part.blob(x, y, size, size, [gold[1], gold[1], gold[1], gold[2], gold[2]]));
      },
    },
    loaf: {
      width: 56, height: 26, top: round(56, 23, 0),
      draw(part) {
        part.blob(28, 16, 27, 14, orange, 0.12);
        part.context.clearRect(0, 25, 56, 4);
        [10, 20, 30, 40].forEach((x) => part.shape([[x, 7], [x + 3, 5], [x + 7, 12], [x + 4, 13]], gold, 0.1));
      },
    },
    cake: {
      width: 58, height: 48, top: flat(58, 33, 5), candle: [29, 6],
      draw(part) {
        part.shape([[1, 47], [1, 44], [57, 44], [57, 47]], blue, 0.1);
        part.shape([[5, 16], [53, 16], [53, 44], [5, 44]], ['#6e2f35', '#8d4438', '#ad6040', '#c98250'], 0);
        part.rect(5, 27, 48, 4, '#fff3e6');
        part.rect(5, 30, 48, 1, '#dcc3cf');
        for (let x = 5; x < 53; x += 1) part.rect(x, 14, 1, 6 + Math.round(Math.sqrt(arch((x % 8) / 8)) * 5), x < 26 ? '#ffe3ef' : '#f7b3d0');
        part.rect(5, 14, 48, 2, '#ffffff');
        [9, 19, 37, 47].forEach((x) => part.blob(x + 1, 12.5, 3, 3, red, 0.16));
        part.rect(27, 6, 4, 9, white[4]);
        [7, 10, 13].forEach((y) => part.rect(27, y, 4, 1, red[3]));
      },
    },
    cup: {
      width: 48, height: 32, top: (x) => (x > 6 && x < 36 ? 24 : 0), isTea: true,
      draw(part) {
        part.shape([[1, 31], [1, 29], [46, 29], [44, 31]], white, -0.04);
        part.blob(39, 16, 7, 7, blue, 0.1);
        part.context.clearRect(36, 13, 6, 6);
        part.shape([[4, 5], [38, 5], [32, 29], [11, 29]], blue, 0.06);
        part.rect(4, 5, 34, 2, blue[4]);
        part.rect(6, 7, 30, 2, orange[1]);
        part.map(['g.g.g', 'ggggg', 'ggggg'], { g: gold[3] }, 18, 15);
      },
    },
    jelly: {
      width: 42, height: 26, top: flat(42, 23, 4), isJelly: true,
      draw(part) {
        part.shape([[1, 25], [1, 23], [41, 23], [41, 25]], white, -0.06);
        const GREEN = ['#1d5f52', '#2f8a5a', '#5bb562', '#a3dc7c', '#d9f5b0'];
        for (let i = 0; i < 6; i += 1) part.shape([[10 + i * 3.8, 5], [13.8 + i * 3.8, 5], [10 + i * 5.6 - 1, 23], [4.2 + i * 5.6 - 1, 23]].map(([x, y]) => [Math.round(x), y]), GREEN, 0.06 - i * 0.05);
        part.blob(21, 6.5, 11.5, 4, GREEN, 0.2);
        part.blob(21, 3, 3, 3, red, 0.16);
        [[13, 16], [22, 13], [29, 18]].forEach(([x, y]) => part.blob(x, y, 2, 2, red, 0));
        part.rect(13, 5, 4, 1, '#ffffff');
      },
    },
  };
  const food = once((name) => {
    const layer = new PixelLayer(FOOD[name].width, FOOD[name].height + 1);
    layer.outlined((part) => FOOD[name].draw(part), DARK);
    return layer;
  });

  // Somebody of his size sits on the bread.
  const mouse = once((isAwake) => outlinedThing(17, 16, (part) => {
    part.blob(7, 11, 5, 4.4, white, -0.2);
    part.blob(11, 6.5, 3.6, 3.4, white, -0.14);
    part.blob(8.5, 3.5, 2, 2, ['#c9788f', '#c9788f', '#e79aad', '#e79aad', '#f7b3d0']);
    part.dot(14, 7, '#e79aad');
    part.rect(12, 5, 1, isAwake ? 2 : 1, OUTLINE);
    part.line(2, 13, 0, 9, '#e79aad');
    part.map(['g.g.', 'gggg'], { g: gold[3] }, 9, 1);
  }));

  const crumb = once((isBright) => {
    const layer = new PixelLayer(15, 15);
    glow(layer, 7.5, 7.5, 7, gold[isBright ? 4 : 3], 0.6);
    layer.outlined((part) => part.map(['.ll.', 'lyyo', 'yyoo', '.oo.'], { l: gold[4], y: gold[3], o: gold[2] }, 5, 5), '#4b1d2c');
    return layer;
  });

  // There is only candle light, so the cat does not outshine the crumbs.
  const atNight = (layer) => {
    const { context } = layer;
    context.globalCompositeOperation = 'source-atop';
    context.fillStyle = 'rgba(48, 16, 74, 0.34)';
    context.fillRect(0, 0, layer.width, layer.height);
    context.globalCompositeOperation = 'source-over';
    return layer;
  };

  // ---- the cat. mood: calm | hunts | purrs
  const CAT_SIZE = { width: 128, height: 104 };
  const cat = once((mood) => {
    const layer = new PixelLayer(CAT_SIZE.width, CAT_SIZE.height);
    const ears = mood === 'hunts' ? 7 : 0; // laid back
    const INSIDE = ['#6d2b3c', '#a3485a', '#cf7682', '#e79aad', '#f7b3d0'];
    layer.outlined((part) => part.blob(72, 98, 55, 40, FUR, -0.2), DARK);
    layer.outlined((part) => {
      part.shape([[16 - ears, 4 + ears * 1.4], [20 - ears, 4 + ears * 1.4], [48, 22], [14, 46]], FUR, 0);
      part.shape([[108 + ears, 4 + ears * 1.4], [112 + ears, 4 + ears * 1.4], [114, 46], [80, 22]], FUR, -0.12);
      part.blob(64, 52, 52, 38, FUR, 0.02);
    }, DARK);
    layer.shape([[20 - ears * 0.8, 12 + ears * 1.2], [22 - ears * 0.8, 12 + ears * 1.2], [38, 24], [22, 36]], INSIDE, -0.1);
    layer.shape([[106 + ears * 0.8, 12 + ears * 1.2], [108 + ears * 0.8, 12 + ears * 1.2], [106, 36], [90, 24]], INSIDE, -0.24);
    // stripes on the forehead and on the cheeks
    [[52, 16, 5, 15], [62, 14, 5, 19], [72, 16, 5, 15]].forEach(([x, y, w, h]) => layer.shape([[x, y], [x + w, y], [x + w / 2 + 1, y + h], [x + w / 2 - 1, y + h]], [STRIPE], 0));
    [[13, 52, 15], [14, 62, 13], [100, 52, 15], [101, 62, 13]].forEach(([x, y, w]) => layer.shape(x < 60 ? [[x, y], [x + w, y + 2], [x + w, y + 3], [x, y + 5]] : [[x, y + 2], [x + w, y], [x + w, y + 5], [x, y + 3]], [STRIPE], 0));
    // the mouth
    layer.blob(52, 70, 14, 11, ['#b99c88', '#dcc6a4', '#f3e2c2', '#fff3e6', '#ffffff'], -0.02);
    layer.blob(76, 70, 14, 11, ['#b99c88', '#dcc6a4', '#f3e2c2', '#fff3e6', '#ffffff'], -0.1);
    layer.shape([[57, 58], [71, 58], [65, 66], [63, 66]], INSIDE, 0.06);
    if (mood === 'purrs') {
      layer.shape([[54, 70], [74, 70], [69, 82], [59, 82]], [red[0], red[0], red[1]], 0);
      layer.blob(64, 80, 6, 4, INSIDE, 0);
    }
    layer.line(64, 66, 64, 70, DARK);
    layer.line(64, 70, 56, 74, DARK);
    layer.line(64, 70, 72, 74, DARK);
    [[30, 66, 6, 60], [30, 71, 4, 72], [98, 66, 122, 60], [98, 71, 124, 72]].forEach((line) => layer.line(...line, '#fff3e6'));
    return atNight(layer);
  });

  // One ball of fur after the other makes a leg that can be held anywhere.
  const furBall = once((size, isDark) => {
    const layer = new PixelLayer(size * 2 + 4, size * 2 + 4);
    const middle = size + 2;
    if (isDark) layer.blob(middle, middle, size + 1.4, size + 1.4, [DARK]);
    else layer.blob(middle, middle, size, size, FUR, -0.02);
    return isDark ? layer : atNight(layer);
  });
  const paw = once((isUp) => atNight(outlinedThing(46, 32, (part) => {
    part.blob(22, 15, 20, 13, FUR, 0.12);
    [[8, 20], [18, 23], [28, 23], [37, 19]].forEach(([x, y]) => part.blob(x, y, 6.5, 6, FUR, 0.2));
    if (isUp) {
      part.blob(23, 13, 8, 5.5, ['#a3485a', '#cf7682', '#e79aad', '#f7b3d0', '#ffd9e6'], 0);
      [[9, 20], [18, 23], [28, 23], [36, 19]].forEach(([x, y]) => part.blob(x, y + 1, 3, 2.8, ['#a3485a', '#cf7682', '#e79aad', '#f7b3d0', '#ffd9e6'], 0));
    } else [13, 23, 32].forEach((x) => part.rect(x, 20, 1, 6, FUR[1]));
  })));

  class SupperWithACat {
    constructor(place) {
      this.place = place;
      this.painter = place.painter;
      this.wall = drawHallAtNight();
      this.table = drawTable();
    }

    begin(random) {
      Object.assign(this, { time: 0, way: 0, y: TABLE, speed: 0, isUp: false, isOnFood: true, airTime: 0, tapped: 9, gladLeft: 0, shake: 0, pats: 0, wet: 0 });
      this.supper = [];
      this.crumbs = [];
      const names = ['cheese', 'loaf', 'cake', 'cup', 'jelly'];
      let x = 170;
      let last = '';
      for (let i = 0; x < SPEED * (DREAM_SCENES.cat.seconds + 4) + 220; i += 1) {
        const rest = names.filter((name) => name !== last);
        const name = i < 5 ? names[(i + 1) % 5] : rest[Math.floor(random() * rest.length)];
        const { width, top } = FOOD[name];
        this.supper.push({ name, x, wobble: 9, hasMouse: name === 'loaf', met: false, isOut: false });
        for (let n = 0; n < 3; n += 1) {
          const at = width * (0.28 + n * 0.22);
          this.crumbs.push({ x: x + at, y: TABLE - top(at) - 14 });
        }
        const gap = 34 + random() * 12;
        for (let n = 0; n < 4; n += 1) this.crumbs.push({ x: x + width + (gap * (n + 0.5)) / 4, y: TABLE - 30 - arch((n + 0.5) / 4) * 14 });
        x += width + gap;
        last = name;
      }
    }

    // ---- what the player does
    key(name, isDown) {
      if (name !== ' ' && name !== 'ArrowUp') return;
      if (isDown && !this.isUp) this.tap();
      else if (!isDown) this.release();
    }

    tap() {
      this.isUp = true;
      this.tapped = 0; // he remembers it until he is down again
    }

    release() {
      this.isUp = false;
    }

    jump(speed) {
      this.speed = -speed;
      this.isOnFood = false;
      this.airTime = 1;
      this.tapped = 9;
    }

    // ---- every frame
    update(delta, isPlaying) {
      const { place } = this;
      this.time += delta;
      this.way += SPEED * delta;
      this.gladLeft -= delta;
      this.wet -= delta;
      this.tapped += delta;
      this.shake = Math.max(0, this.shake - delta * 2.6);
      this.supper.forEach((one) => { one.wobble += delta; });
      this.run(delta);
      this.play(isPlaying);
      if (!isPlaying) return;
      const { y } = this;
      this.crumbs = this.crumbs.filter((one) => {
        const x = one.x - this.way;
        if (Math.abs(x - KING_X) > 11 || Math.abs(one.y - (y - 15)) > 19) return true;
        place.catch(x, one.y);
        place.scatter(x, one.y, gold, 5, 0.8);
        this.gladLeft = 0.3;
        return false;
      });
    }

    get under() {
      const x = this.way + KING_X;
      return this.supper.find((one) => x >= one.x && x < one.x + FOOD[one.name].width);
    }

    run(delta) {
      const { place, under } = this;
      const at = under ? this.way + KING_X - under.x : 0;
      const ground = TABLE - (under ? FOOD[under.name].top(at) : 0);
      const wantsJump = this.tapped < 0.13;
      if (this.isOnFood || this.airTime < JUMP.late) {
        if (wantsJump) {
          this.jump(JUMP.speed);
          sound.play('hop', { volume: 0.3, tone: 4 });
        }
      }
      if (this.isOnFood) {
        // up he climbs, down he falls
        if (this.y > ground) this.y = Math.max(ground, this.y - 120 * delta);
        else if (ground - this.y > 5) {
          this.isOnFood = false;
          this.airTime = 0;
        } else this.y = ground;
        return;
      }
      this.airTime += delta;
      this.speed += (this.speed < 0 && this.isUp ? JUMP.held : JUMP.pull) * delta;
      this.y += this.speed * delta;
      if (this.y < 34) {
        this.y = 34;
        this.speed = Math.max(this.speed, 0);
      }
      if (this.speed < 0 || this.y < ground) return;
      this.y = Math.max(ground, this.y - 120 * delta);
      this.land(under);
    }

    land(under) {
      const { place } = this;
      const speed = this.speed;
      this.speed = 0;
      this.isOnFood = true;
      if (!under) {
        if (speed > 90) sound.play('step1', { volume: 0.35, tone: -2 });
        return;
      }
      under.wobble = 0;
      const { isTea, isJelly } = FOOD[under.name];
      if (isJelly) {
        this.jump(150);
        sound.play('hop', { volume: 0.4, tone: -5 });
        sound.play('frog-ask', { volume: 0.14, tone: 6 });
      } else if (isTea) {
        this.jump(116);
        this.wet = 1.2;
        place.scatter(KING_X, this.y - 2, orange, 22, 1.7);
        place.say(KING_X + 6, this.y - 26, 'Hot! Hot!');
        sound.play('fish-ask', { volume: 0.3 });
        sound.play('king-no', { volume: 0.25, tone: 7, delay: 0.06 });
      } else if (speed > 60) sound.play('step1', { volume: 0.35, tone: -5 });
    }

    // Everything the cat does, and what she meets on the table.
    play(isPlaying) {
      const { place, time } = this;
      const pats = Math.floor((time - PAW.from) / PAW.every) + 1;
      const hits = PAW.from + this.pats * PAW.every;
      if (time > hits - PAW.warns && this.warned !== this.pats) {
        this.warned = this.pats;
        if (isPlaying) sound.play('cat-ask', { volume: 0.3, tone: -5 });
      }
      if (pats > this.pats) {
        this.pats = pats;
        this.shake = 1;
        this.supper.forEach((one) => { one.wobble = 0; });
        this.jump(PAW.throws);
        place.puff(PAW.x, TABLE + 2, '#d9b7a5', 14, { spread: 44, rise: 9, size: 4, seconds: 0.6 });
        sound.play('boot', { volume: 0.5, tone: -5 });
        sound.play('king-no', { volume: 0.35, tone: 5, delay: 0.05 });
        if (isPlaying) {
          place.say(KING_X + 34, 30, PURRS[pats % PURRS.length]);
          for (let n = 0; n < 7; n += 1) this.crumbs.push({ x: this.way + KING_X + 8 + n * 6.4, y: 50 - arch((n + 0.6) / 7.2) * 22 });
        }
      }
      if (isPlaying) this.supper.forEach((one) => {
        const x = one.x - this.way;
        if (!one.met && one.hasMouse && x < KING_X + 4) {
          one.met = true;
          place.say(clamp(x + 34, 50, 120), 48, HOPS[Math.floor(noiseAt(one.x) * HOPS.length)]);
          sound.play('mouse-ask', { volume: 0.25 });
        }
        if (one.name === 'cake' && !one.isOut && x + 29 < KING_X) {
          one.isOut = true;
          place.puff(KING_X, TABLE - 47, '#cbb4d8', 6, { spread: 8, rise: 16, size: 2, seconds: 0.9 });
          sound.play('whoosh', { volume: 0.18, tone: 9 });
        }
      });
    }

    // ---- drawing
    get pawAge() {
      return this.time - (PAW.from + Math.max(0, Math.ceil((this.time - PAW.from - PAW.stays - PAW.leaves) / PAW.every)) * PAW.every);
    }

    get mood() {
      const age = this.pawAge;
      if (age > -PAW.warns && age < 0) return 'hunts';
      return age >= 0 && age < 1.4 ? 'purrs' : 'calm';
    }

    draw() {
      const { painter, time, way } = this;
      goBy(painter, this.wall, way * 0.25);
      this.drawCandles();
      this.drawCat();
      goBy(painter, this.table, way);
      const jolt = this.shake > 0 && !wantsLessMotion.matches ? Math.sin(this.shake * 26) * this.shake * 2.4 : 0;
      this.supper.forEach((one) => this.drawFood(one, jolt));
      this.crumbs.forEach((one, i) => {
        const x = one.x - way;
        if (x > -10 && x < VIEW.width + 10) painter.stamp(crumb((time * 2 + i * 0.13) % 1 < 0.5), x - 7.5, one.y - 7.5 + Math.sin(time * 4 + i) * 0.6);
      });
      this.drawKing(jolt);
      this.drawPaw();
    }

    drawCandles() {
      const { painter, time, way } = this;
      for (let i = 0; i < 4; i += 1) {
        const x = 82 + i * 104 - ((way * 0.25) % 312);
        const left = x < -12 ? x + 312 : x;
        if (left > VIEW.width + 12) continue;
        const lean = Math.sin(time * 9 + i) * 0.6;
        painter.rect(left - 2, 18, 4, 8, gold[2]);
        painter.rect(left - 1 + lean, 16, 3, 8, gold[3]);
        painter.rect(left - 0.5 + lean, 19, 2, 5, gold[4]);
      }
    }

    drawCat() {
      const { painter, time, mood } = this;
      const age = this.pawAge;
      const crouch = mood === 'hunts' ? smooth(shareOf(age, -PAW.warns, 0.35)) * 6 : mood === 'purrs' ? (1 - smooth(shareOf(age, 0, 0.5))) * 6 : 0;
      const wiggle = mood === 'hunts' && !wantsLessMotion.matches ? Math.sin(time * 24) * 1.4 : 0;
      const left = CAT.x - 64 + wiggle + Math.sin(time * 0.7) * 2;
      const top = CAT.y - 52 + crouch + Math.sin(time * 1.7) * 1.2;
      painter.stamp(cat(mood), left, top);
      const isBlinking = mood === 'calm' && time % 4.7 < 0.16;
      [42, 87].forEach((column, i) => {
        const x = left + column;
        const y = top + 45;
        if (mood === 'purrs' || isBlinking) {
          painter.rect(x - 9, y, 18, 2, DARK);
          if (mood === 'purrs') [[-10, 2], [8, 2]].forEach(([aside, down]) => painter.rect(x + aside, y + down, 2, 2, DARK));
          return;
        }
        painter.stamp(eyeball(), x - 14, y - 13);
        const wide_ = mood === 'hunts' ? 10 : 4;
        const lookX = clamp((KING_X - x) / 9, -5, 5) + (i ? 0 : 0.6);
        const lookY = clamp((this.y - 16 - y) / 9, -3, 4);
        const high = mood === 'hunts' ? 12 : 13;
        painter.rect(x + lookX - wide_ / 2, y + lookY - high / 2, wide_, high, DARK);
        painter.rect(x + lookX - wide_ / 2 - 1, y + lookY - high / 2 + 2, wide_ + 2, high - 4, DARK);
        painter.rect(x + lookX - wide_ / 2, y + lookY - high / 2 + 1, 3, 3, '#ffffff');
      });
    }

    drawFood(one, jolt) {
      const { painter, way, time } = this;
      const { width, height, candle } = FOOD[one.name];
      const x = one.x - way;
      if (x > VIEW.width || x < -width) return;
      const isJelly = one.name === 'jelly';
      const wobble = Math.sin(one.wobble * (isJelly ? 26 : 34)) * Math.exp(-one.wobble * (isJelly ? 3.4 : 9)) * (isJelly ? 3 : 1.6);
      const y = TABLE + 3 - height + (isJelly ? 0 : wobble) + jolt;
      painter.rect(x + 1, TABLE + 1, width - 1, 3, 'rgba(48, 14, 40, 0.4)');
      if (one.hasMouse) painter.stamp(mouse(true), x + 21, TABLE - 36 + (isJelly ? 0 : wobble) + jolt + (one.met ? -Math.abs(Math.sin(time * 9)) * 2 : 0));
      const layer = food(one.name);
      if (!isJelly || Math.abs(wobble) < 0.2) painter.stamp(layer, x, y);
      else {
        // every row leans a bit more than the one below it
        for (let row = 0; row < layer.height; row += 1) {
          painter.context.drawImage(layer.canvas, 0, row, width, 1, Math.round((x + wobble * ((layer.height - row) / layer.height) ** 1.5) * ROOM_SCALE), Math.round((y + row + CEILING_HEIGHT) * ROOM_SCALE), width * ROOM_SCALE, ROOM_SCALE);
        }
      }
      if (candle && !one.isOut) {
        const lean = Math.sin(time * 11 + one.x) * 0.5;
        painter.faded(0.5, () => painter.stamp(shine(), x + candle[0] - 14, y - 18));
        painter.rect(x + candle[0] - 1.5, y - 1, 3, 6, gold[2]);
        painter.rect(x + candle[0] - 1 + lean, y - 2, 2, 6, gold[4]);
      }
      if (one.name === 'cup') {
        for (let i = 0; i < 4; i += 1) {
          const age = (time * 0.5 + i / 4) % 1;
          painter.faded(0.45 * (1 - age), () => painter.rect(x + 14 + i * 4 + Math.sin(time * 3 + i * 2) * 2, y + 2 - age * 18, 2, 3, '#ffffff'));
        }
      }
    }

    drawKing(jolt) {
      const { painter, time, y } = this;
      const isFlying = !this.isOnFood;
      const x = KING_X;
      const step = Math.floor(time * 11) % 4;
      const under = this.under;
      const ground = TABLE - (under ? Math.max(0, FOOD[under.name].top(this.way + KING_X - under.x)) : 0);
      drawShadow(painter, x, Math.max(y, ground) + 1, clamp(9 - (ground - y) * 0.12, 4, 9), 0.3);
      const pose = isFlying
        ? { legs: 'stride', hands: this.speed < 0 ? [[11, 22], [38, 21]] : [[8, 27], [41, 27]], mouthOpen: this.speed < -60 || this.gladLeft > 0 || this.wet > 0 }
        : { legs: ['stride', 'pass', 'push', 'pass'][step], hands: step < 2 ? [[14, 32], [36, 28]] : [[13, 28], [36, 33]], mouthOpen: this.gladLeft > 0 };
      const bob = isFlying ? 0 : step % 2 ? 1.4 : 0;
      stampLeaning(painter, actingKing(this.place.game.levels.gold, pose), x, y + 1 + (isFlying ? 0 : jolt), { lean: isFlying ? 0.8 : 1.6, lift: bob });
      if (this.wet > 0) [[-6, 0], [2, 3], [7, 1]].forEach(([aside, turn]) => {
        const age = (time * 2.2 + turn * 0.3) % 1;
        painter.rect(x + aside, y - 26 + age * 24, 1, 2, orange[4]);
      });
    }

    // The leg comes up from behind the table, waits, and lands in front of his feet.
    drawPaw() {
      const age = this.pawAge;
      if (age < -PAW.warns || age > PAW.stays + PAW.leaves) return;
      const { painter } = this;
      const rises = overshoot(shareOf(age, -PAW.warns, PAW.up));
      const falls = shareOf(age, -0.13, 0.13) ** 2;
      const leaves = smooth(shareOf(age, PAW.stays, PAW.leaves));
      const high = { x: PAW.x + 22 + (wantsLessMotion.matches ? 0 : Math.sin(this.time * 9) * 1.5), y: 104 - rises * 78 };
      const low = { x: PAW.x, y: TABLE - 3 };
      const x = high.x + (low.x - high.x) * falls + leaves * 34;
      const y = high.y + (low.y - high.y) * falls + leaves * 42;
      const from = { x: CAT.x + 34, y: 112 };
      const bend = { x: Math.max(x, from.x) + 4, y: Math.min(y + 6, 74) };
      const paint = () => {
        const balls = Array.from({ length: 13 }, (_, i) => {
          const share = i / 12;
          const [a, b, c] = [(1 - share) ** 2, 2 * share * (1 - share), share ** 2];
          return [a * from.x + b * bend.x + c * x, a * from.y + b * bend.y + c * y];
        });
        balls.forEach(([ballX, ballY]) => painter.stamp(furBall(11, true), ballX - 13, ballY - 13));
        balls.forEach(([ballX, ballY], i) => {
          painter.stamp(furBall(11, false), ballX - 13, ballY - 13);
          if (i % 3 === 1 && i < 11) painter.rect(ballX - 9, ballY - 1, 15, 3, STRIPE);
        });
        painter.stamp(paw(falls < 0.5 && leaves === 0), x - 23, y - 20);
      };
      if (falls === 0 || leaves > 0) painter.within(0, -CEILING_HEIGHT, VIEW.width, leaves > 0 ? PLACE_HEIGHT : EDGE + CEILING_HEIGHT, paint);
      else paint();
    }
  }

  const eyeball = once(() => {
    const layer = new PixelLayer(28, 26);
    glow(layer, 14, 13, 13, '#8fae3a', 0.6);
    layer.outlined((part) => part.blob(14, 13, 9, 8, ['#8fae3a', '#b9d644', '#dcee6a', '#f6ffa6', '#fdffd9'], 0), DARK);
    return layer;
  });
  const shine = once(() => {
    const layer = new PixelLayer(28, 28);
    glow(layer, 14, 14, 13, gold[3], 0.6);
    return layer;
  });

  DREAM_SCENES.cat = { how: 'Tap to jump, hold to jump higher. Mind the paw!', thing: 'crumb', seconds: 23, tune: 'mice', make: (place) => new SupperWithACat(place) };
}

// ---- 4. The hall turns over: with every tap up is down. The queue falls along and keeps its order, and the clogs go for a walk.
{
  const { once, wide, sky, glow, turned, tumbling, clog, TUMBLE } = dreamKit;
  const { gold, wood, white, green } = PALETTE;
  const FLOOR = 106;
  const TOP = 1; // the ceiling, when it is the floor
  const PULL = 300;
  const KING = { speed: 31, left: 36, right: 137, half: 16, reach: 13 };
  const CLOGS = { every: 0.82, lasts: 6.2, speed: 6, seconds: 0.36 };
  const FLYING = [5.2, 11.6, 17.4]; // seconds when a clog with wings comes through the middle
  const QUEUE = [{ name: 'Odo Bigpumpkin', x: 58 }, { name: 'Granny Purl', x: 80 }, { name: 'Bertha Sudds', x: 102 }, { name: 'Toby Tadpole', x: 123 }, { name: 'Norbert Nodd', x: 146 }, { name: 'Finn Highwind', x: 170 }, { name: 'Mother Taleweaver', x: 194 }];
  const LANE = 13; // so much further back the queue stands
  const WORDS = ['Is this still the queue?', 'I was behind you!', 'Who turned the room?', 'My soup is up there!', 'Nice ceiling!', 'Not again!', 'Mind my hat!', 'I can see my house!'];
  const HOW_LONG = 5.3; // seconds until the rule is gone, it is where they speak
  const YELPS = ['pig-ask', 'henny-ask', 'goat-ask', 'duck-ask'];
  const THINGS = [{ name: 'barrel', x: 40 }, { name: 'stool', x: 69 }, { name: 'cabbage', x: 91 }, { name: 'bowl', x: 112 }, { name: 'barrel', x: 158 }, { name: 'stool', x: 182 }];

  // The hall as it is today, in the colours of a dream. The town hangs from the sky.
  const drawHall = (room, ceiling) => wide(VIEW.width, (layer) => {
    const outside = new PixelLayer(VIEW.width, VIEW.height);
    sky(outside, ['#174a63', '#1c3f6e', '#2b2f74', '#3d2a78', '#5a3590', '#8a4aa6']);
    for (let i = 0; i < 90; i += 1) outside.dot(Math.floor(noiseAt(i, 1, 5) * VIEW.width), 34 + Math.floor(noiseAt(i, 2, 5) * 40), i % 4 ? '#c9d4ff' : '#ffffff');
    for (let i = 0; i < 26; i += 1) {
      const x = i * 8.4 - 2;
      const high = 24 + Math.floor(noiseAt(i, 3, 5) * 8);
      outside.rect(x, 10, 8, high - 10, i % 2 ? '#241a52' : '#2d2160');
      outside.shape([[x - 1, high], [x + 9, high], [x + 4.5, high + 6], [x + 3.5, high + 6]], ['#4a2a6b', '#5e3580', '#7a4696'], 0);
      if (i % 3) outside.rect(x + 3, high - 6, 2, 3, gold[3]);
    }
    outside.blob(129, 52, 6, 6, gold, 0.3);
    // only the walls get darker, so the sky keeps its light
    const walls = new PixelLayer(VIEW.width, PLACE_HEIGHT);
    const shape = new PixelLayer(VIEW.width, PLACE_HEIGHT);
    shape.stamp(ceiling);
    shape.stamp(room.hall, 0, CEILING_HEIGHT);
    walls.stamp(shape);
    walls.context.globalCompositeOperation = 'multiply';
    walls.rect(0, 0, VIEW.width, PLACE_HEIGHT, '#7a86dc');
    walls.context.globalCompositeOperation = 'destination-in';
    walls.stamp(shape);
    layer.stamp(outside);
    layer.stamp(walls, 0, -CEILING_HEIGHT);
    [30, 74, 107, 140, 173].forEach((x) => {
      glow(layer, x, 104, 22, '#3fa7b8', 0.34);
      glow(layer, x, -4, 22, '#3fa7b8', 0.34);
    });
  });

  const thingOf = {
    barrel(part) {
      part.shape([[24, 33], [40, 33], [43, 40], [40, 48], [24, 48], [21, 40]], wood, 0.04);
      [36, 43].forEach((y) => part.rect(21 + Math.abs(y - 40) / 2, y, 22 - Math.abs(y - 40), 1, PALETTE.stone[2]));
    },
    stool(part) {
      part.rect(23, 37, 18, 3, wood[3]);
      part.rect(23, 37, 18, 1, wood[4]);
      [25, 37].forEach((x) => part.rect(x, 40, 2, 8, wood[2]));
      part.rect(26, 44, 12, 1, wood[1]);
    },
    cabbage(part) {
      part.blob(32, 41.5, 7.5, 6.5, green, 0.12);
      part.shape([[27, 37], [32, 34], [36, 39], [30, 44]], green, 0.24);
      part.line(28, 46, 33, 38, green[1]);
    },
    bowl(part) {
      part.shape([[23, 40], [41, 40], [37, 48], [27, 48]], PALETTE.blue, 0.08);
      part.rect(24, 39, 16, 1, PALETTE.orange[3]);
      part.line(37, 38, 42, 32, wood[3]);
    },
  };
  // Every drawing lies on the same large square, so it can be turned around its middle.
  const thing = once((name, quarter) => {
    const upright = outlinedThing(TUMBLE, TUMBLE, thingOf[name]);
    return quarter === 0 ? upright : turned(upright, (context) => {
      context.translate(TUMBLE / 2, TUMBLE / 2);
      context.rotate((quarter * Math.PI) / 2);
      context.translate(-TUMBLE / 2, -TUMBLE / 2);
    });
  });

  // Even his throne falls, with all its steps.
  const throneOf = ({ seatLayers: { behind, front } }) => {
    const whole = new PixelLayer(behind.width, behind.height);
    [behind, front].forEach((layer) => whole.stamp(layer));
    const { left, right, top } = boundsOf(whole);
    let bottom = whole.height;
    while (boundsOf(whole, bottom - 1).right <= boundsOf(whole, bottom - 1).left) bottom -= 1;
    const [width, height] = [right - left, bottom - top];
    const side = Math.max(width, height);
    const upright = new PixelLayer(side, side);
    upright.stamp(whole, Math.round((side - width) / 2) - left, Math.round((side - height) / 2) - top);
    const turn = once((quarter) => (quarter === 0 ? upright : turned(upright, (context) => {
      context.translate(side / 2, side / 2);
      context.rotate((quarter * Math.PI) / 2);
      context.translate(-side / 2, -side / 2);
    })));
    return { side, width, height, turn };
  };

  // Somebody or something that falls to where down is now. quarter: 0 stands on the floor, 2 on the ceiling.
  class Faller {
    constructor({ x, lane = 0, half = 16, wait = 0, spin = 1, bounce = 0.24 }) {
      Object.assign(this, { x, lane, half, wait, spin, bounce, side: 1, quarter: 0, speed: 0, isFalling: false, time: 0, landed: 9 });
      this.y = this.restAt(1);
      this.start = { y: this.y, quarter: 0 };
    }

    restAt(side) {
      return side === 1 ? FLOOR - this.lane - this.half : TOP + this.lane + this.half;
    }

    turnTo(side) {
      this.next = side;
      this.left = this.wait;
    }

    // Returns true at the moment when it lands.
    update(delta) {
      this.landed += delta;
      if (this.next && (this.left -= delta) <= 0) {
        this.side = this.next;
        this.next = null;
        this.isFalling = true;
        this.start = { y: this.y, quarter: this.quarter };
      }
      if (!this.isFalling) return false;
      const goal = this.restAt(this.side);
      this.speed += PULL * this.side * delta;
      this.y += this.speed * delta;
      const whole = Math.abs(goal - this.start.y) || 1;
      const share = clamp(Math.abs(this.y - this.start.y) / whole, 0, 1);
      const target = this.side === 1 ? 0 : 2;
      const turns = (target - this.start.quarter + 4 * (this.spin > 0 ? 1 : -1)) % 4;
      this.quarter = (((this.start.quarter + Math.round(turns * smooth(clamp(share * 1.15, 0, 1)))) % 4) + 4) % 4;
      if ((goal - this.y) * this.side > 0) return false;
      this.y = goal;
      this.quarter = target;
      if (Math.abs(this.speed) > 70 && this.bounce) {
        const hard = Math.abs(this.speed);
        this.speed *= -this.bounce;
        this.start = { y: goal, quarter: target };
        this.landed = 0;
        return hard > 100;
      }
      this.speed = 0;
      this.isFalling = false;
      return false;
    }
  }

  class HallTurnsOver {
    constructor(place) {
      this.place = place;
      this.painter = place.painter;
      this.drawPerson = once((name, legs, isFlipped, quarter, isLoud, level) => {
        const { look } = CAST.find((one) => one.name === name);
        return tumbling(personSprite(look, { ...STANDING, legs, mouthOpen: isLoud, eyesClosed: false }, isFlipped, level), quarter);
      });
      this.drawKing = once((legs, isFlipped, quarter, isFalling, level) => tumbling(actingKing(level, { legs, mouthOpen: isFalling, hands: isFalling ? [[9, 22], [40, 22]] : [null, null] }, isFlipped), quarter));
    }

    begin(random) {
      const { game } = this.place;
      if (this.room !== game.room) {
        this.hall = drawHall(game.room, game.ceiling);
        this.throne = throneOf(game.room);
      }
      Object.assign(this, { room: game.room, time: 0, down: 1, way: 1, taps: 0, words: 0, said: -9, dustSpeed: 9, dustWay: 0 });
      this.king = new Faller({ x: 46, half: KING.half });
      this.people = QUEUE.filter(({ name }) => CAST.some((one) => one.name === name)).map(({ name, x }, i) => Object.assign(new Faller({ x, lane: LANE, wait: 0.05 + i * 0.06, spin: i % 2 ? 1 : -1 }), { name }));
      this.things = THINGS.map(({ name, x }, i) => Object.assign(new Faller({ x, lane: LANE + 4, wait: 0.06 + random() * 0.2, spin: random() < 0.5 ? 1 : -1, bounce: 0.4 }), { name }));
      this.seat = new Faller({ x: 47, lane: 12, half: (this.throne.height * KING_SCALE) / ROOM_SCALE / 2, wait: 0.12, spin: -1, bounce: 0.16 });
      this.clogs = [];
      let x = 80;
      let side = -1;
      for (let i = 0; i * CLOGS.every < DREAM_SCENES.hall.seconds; i += 1) {
        if (i % 3 !== 1) side = -side;
        x = 38 + ((x - 38 + 30 + random() * 44) % 98);
        this.clogs.push({ x, side: i === 0 ? 1 : side, comes: 0.4 + i * CLOGS.every, way: random() < 0.5 ? 1 : -1 });
      }
      FLYING.forEach((comes) => this.clogs.push({ comes, x: VIEW.width + 14, side: 0, way: -1 }));
    }

    // ---- what the player does
    key(name, isDown) {
      if (isDown && (name === ' ' || name === 'ArrowUp' || name === 'ArrowDown')) this.tap();
    }

    tap() {
      if (this.king.isFalling && this.king.landed > 0.4 && Math.abs(this.king.y - this.king.start.y) < 12) return; // a finger that trembles
      this.down = -this.down;
      this.taps += 1;
      [this.king, this.seat, ...this.people, ...this.things].forEach((one) => one.turnTo(this.down));
      sound.play('whoosh', { volume: 0.3, tone: this.down > 0 ? -2 : 3 });
      sound.play('king-no', { volume: 0.22, tone: this.down > 0 ? 4 : 8, delay: 0.05 });
      sound.play(YELPS[this.taps % YELPS.length], { volume: 0.16, tone: 5, delay: 0.18 });
    }

    // ---- every frame
    update(delta, isPlaying) {
      const { king, place } = this;
      this.time += delta;
      this.dustSpeed += (this.down * 26 - this.dustSpeed) * Math.min(1, delta * 2.4);
      this.dustWay += this.dustSpeed * delta;
      if (king.update(delta)) this.bump(king, 0.4);
      if (this.seat.update(delta)) {
        sound.play('boot', { volume: 0.34, tone: -6 });
        place.puff(this.seat.x, this.seat.side > 0 ? FLOOR - 13 : TOP + 13, '#9fb6d8', 10, { spread: 50, rise: 4, size: 4, seconds: 0.5 });
      }
      this.people.forEach((one, i) => {
        if (!one.update(delta)) return;
        this.bump(one, 0.1);
        if (isPlaying && i === (this.taps * 2) % 5 && this.time - this.said > 1.2 && place.at > HOW_LONG) this.speak(one);
      });
      this.things.forEach((one) => { if (one.update(delta)) place.puff(one.x, one.side > 0 ? FLOOR - one.lane : TOP + one.lane, '#9fb6d8', 3, { spread: 16, rise: 3, size: 2, seconds: 0.4 }); });
      king.x += this.way * KING.speed * delta * (king.isFalling ? 0.45 : 1);
      if (king.x > KING.right || king.x < KING.left) {
        king.x = clamp(king.x, KING.left, KING.right);
        this.way = -this.way;
      }
      this.clogs.forEach((one) => { if (this.time > one.comes) one.x += one.way * delta * (one.side ? CLOGS.speed : 27); });
      if (isPlaying) this.clogs = this.clogs.filter((one) => !this.catches(one));
    }

    bump({ x, side, lane }, volume) {
      sound.play('hop', { volume, tone: side > 0 ? -4 : 2 });
      this.place.puff(x, side > 0 ? FLOOR - lane - 1 : TOP + lane + 1, '#9fb6d8', 6, { spread: 28, rise: side > 0 ? 5 : -5, size: 3, seconds: 0.45 });
    }

    speak(one) {
      this.said = this.time;
      this.place.say(clamp(one.x, 58, 122), one.side > 0 ? 50 : 54, WORDS[this.words % WORDS.length]);
      this.words += 1;
    }

    catches(one) {
      if (!this.isHere(one)) return false;
      const { king, place } = this;
      const y = this.heightOf(one);
      if (Math.abs(one.x - king.x) > KING.reach || Math.abs(y - king.y) > (one.side ? 15 : 20)) return false;
      place.catch(one.x, clamp(y, 14, 92), { amount: one.side ? 2 : 4, text: one.side ? '' : 'It has wings!' });
      place.scatter(one.x, y, gold, one.side ? 9 : 18, 1.1);
      sound.play('step1', { volume: 0.3, tone: 7 });
      return true;
    }

    isHere(one) {
      const age = this.time - one.comes;
      return age > 0 && (one.side ? age < CLOGS.lasts : one.x > -14);
    }

    heightOf({ side, x }) {
      if (side === 0) return 52 + Math.sin(x / 9) * 7;
      return side > 0 ? FLOOR - 5 : TOP + 5;
    }

    // ---- drawing
    draw() {
      const { painter, time } = this;
      painter.stamp(this.hall, 0, -CEILING_HEIGHT);
      this.drawDust();
      const { seat, throne } = this;
      this.drawShade(seat, 26);
      painter.stamp(throne.turn(seat.quarter), seat.x - (throne.side * KING_SCALE) / ROOM_SCALE / 2, seat.y - (throne.side * KING_SCALE) / ROOM_SCALE / 2, KING_SCALE);
      this.things.forEach((one) => {
        this.drawShade(one, 6);
        painter.stamp(thing(one.name, one.quarter), one.x - TUMBLE / 2, one.y - TUMBLE / 2);
      });
      this.people.forEach((one, i) => {
        this.drawShade(one, 7);
        const isLoud = one.isFalling || (one.landed < 1 && i % 2 === 0);
        painter.stamp(this.drawPerson(one.name, one.isFalling ? 'stride' : 'stand', one.quarter < 2, one.quarter, isLoud, this.place.game.levels.bread), one.x - TUMBLE / 2, one.y - TUMBLE / 2 + this.squash(one));
      });
      this.clogs.forEach((one) => { if (this.isHere(one)) this.drawClogs(one); });
      const { king } = this;
      this.drawShade(king, 8);
      const legs = king.isFalling ? 'stride' : ['stride', 'pass', 'push', 'pass'][Math.floor(time * 9) % 4];
      const isFlipped = (this.way < 0) !== (king.quarter >= 2);
      const bob = king.isFalling ? 0 : -Math.abs(Math.sin(time * 14)) * 1.2 * king.side;
      painter.stamp(this.drawKing(legs, isFlipped, king.quarter, king.isFalling, this.place.game.levels.gold), king.x - TUMBLE / 2, king.y - TUMBLE / 2 + bob + this.squash(king));
    }

    // Knees bend after the landing.
    squash({ landed, side, isFalling }) {
      return isFalling || landed > 0.3 ? 0 : arch(landed / 0.3) * 1.6 * side;
    }

    drawShade({ x, y, side, half, lane }, radius) {
      const { painter } = this;
      const far = Math.abs((side > 0 ? FLOOR - lane : TOP + lane) - y) - half;
      const size = clamp(radius - far * 0.08, 2, radius);
      if (side > 0) drawShadow(painter, x, FLOOR - lane, size, 0.4);
      else for (let row = 0; row < 3; row += 1) painter.rect(x - size + row, TOP + lane - 1 + row, (size - row) * 2, 1, 'rgba(16, 8, 48, 0.45)');
    }

    // Dust shows where down is.
    drawDust() {
      const { painter, time } = this;
      const long = 1 + Math.abs(this.dustSpeed) / 14;
      for (let i = 0; i < 44; i += 1) {
        const y = (((noiseAt(i, 1, 60) * PLACE_HEIGHT + this.dustWay * (0.5 + noiseAt(i, 2, 60))) % PLACE_HEIGHT) + PLACE_HEIGHT) % PLACE_HEIGHT;
        painter.faded(0.35 + noiseAt(i, 4, 60) * 0.4, () => painter.rect(noiseAt(i, 3, 60) * VIEW.width + Math.sin(time + i) * 2, y - CEILING_HEIGHT, 1, long, i % 3 ? '#8fd3e0' : gold[4]));
      }
    }

    // A pair without anybody in it: one clog after the other makes a step.
    drawClogs(one) {
      const { painter, time } = this;
      const age = time - one.comes;
      const y = this.heightOf(one);
      if (one.side === 0) {
        const isUp = Math.floor(time * 12) % 2 === 0;
        painter.stamp(shine(), one.x - 15, y - 15);
        [-6, 1].forEach((aside) => {
          painter.rect(one.x + aside, y - (isUp ? 13 : 7), 6, 8, OUTLINE);
          painter.rect(one.x + aside + 1, y - (isUp ? 12 : 6), 4, 6, white[aside > 0 ? 4 : 2]);
        });
        painter.stamp(clog(false, true), one.x - 9, y - 6);
        return;
      }
      const size = overshoot(shareOf(age, 0, 0.35)) * (1 - shareOf(age, CLOGS.lasts - 0.3, 0.3));
      const turn = Math.floor(age / CLOGS.seconds);
      const share = (age / CLOGS.seconds) % 1;
      const draw = () => [0, 1].forEach((foot) => {
        const lift = turn % 2 === foot ? arch(share) * 5 : 0;
        const ahead = (turn % 2 === foot ? share - 0.5 : 0.5 - share) * 4;
        const x = one.x + (foot ? 5 : -5) + ahead * one.way;
        const top = one.side > 0 ? FLOOR - 11 - lift - foot * 2 + (1 - size) * 14 : TOP + lift + foot * 2 - (1 - size) * 14;
        painter.stamp(clog(one.side < 0, one.way < 0), x - 9, top);
      });
      painter.faded(0.75, () => painter.stamp(shine(), one.x - 15, y - 15));
      painter.within(0, one.side > 0 ? 0 : TOP - 1, VIEW.width, FLOOR + 1, draw);
    }
  }

  const shine = once(() => {
    const layer = new PixelLayer(30, 30);
    glow(layer, 15, 15, 14, gold[3], 0.55);
    return layer;
  });

  DREAM_SCENES.hall = { how: 'Tap, and up is down. Catch the walking clogs!', thing: 'clog', seconds: 23, tune: 'jacques', make: (place) => new HallTurnsOver(place) };
}

// ---- 5. Bread that talks: it comes out of the oven, flies away like balloons, and every loaf knows a secret.
{
  const { once, wide, sky, glow, talkingLoaf } = dreamKit;
  const { gold, orange, red, brown, white, roof } = PALETTE;
  const OVEN = { x: 136, y: 86 };
  const KING = { x: 44, y: 101 };
  const GROUND = 84;
  const EVERY = 0.92; // seconds between two loaves
  const KINDS = {
    loaf: { width: 22, height: 16, speed: 15 },
    roll: { width: 16, height: 15, speed: 21 },
    long: { width: 34, height: 13, speed: 12 }, // breaks in two
    pretzel: { width: 24, height: 20, speed: 17 },
  };
  const ORDER = ['loaf', 'roll', 'loaf', 'pretzel', 'roll', 'long', 'loaf', 'roll'];
  const REACH = 5; // a finger is not as exact as a mouse
  const SECRETS = ['The cat pays no taxes!', 'Soup is only hot salad!', 'The moon is a cheese!', 'Your crown snores!', 'The baker dances at night!', 'The throne is ticklish!', 'Tuesday is a Monday!', 'Ducks know everything!', 'The guard likes poems!', 'Nobody ironed the flag!'];
  const PSST = 1.55; // seconds until the next one may speak
  const DARK = '#3b1a45';

  const drawMorning = () => wide(VIEW.width, (layer) => {
    sky(layer, ['#2b6d8c', '#3f8fa0', '#6fb3ad', '#b3c3b4', '#eebfa8', '#f7a08c', '#f28a86'], { to: GROUND });
    glow(layer, 92, GROUND, 74, '#ffd9a0', 0.6);
    glow(layer, 92, GROUND, 44, '#fff18e', 0.7);
    layer.blob(92, GROUND, 24, 24, ['#f7a95c', '#fcc65e', '#ffe08a', '#fff3b8', '#fffbe0'], -0.06);
    // long clouds
    [[14, 18, 44], [118, 10, 58], [60, 33, 34], [156, 40, 52], [-10, 50, 46]].forEach(([x, y, long]) => {
      for (let i = 0; i < long; i += 1) {
        const high = Math.round(1.5 + arch(i / long) * 4 + noiseAt(Math.floor(i / 5), y) * 2);
        layer.rect(x + i, y - high, 1, high, i % 2 && high > 4 ? '#ffe3ef' : '#ffd0cf');
        layer.rect(x + i, y, 1, 2, '#d98fa6');
      }
    });
    // hills, and a mill that waits for the wind
    for (let x = 0; x < VIEW.width; x += 1) {
      const far = 70 + Math.round(Math.sin(x / 23) * 4 + Math.sin(x / 9 + 2) * 1.6);
      for (let y = far; y < GROUND + 6; y += 1) if (Math.hypot(x - 92, y - GROUND) > 24 || y > far + 8) layer.dot(x, y, toneAt(['#7a4b86', '#9a5f90', '#bb7b97'], 0.9 - (y - far) / 22, x, y, 0.7));
    }
  });

  const drawField = () => wide(VIEW.width, (layer) => {
    const WHEAT = ['#8a4a35', '#b5692f', '#d98f33', '#f2b84a', '#ffe08a'];
    for (let y = GROUND - 4; y < VIEW.height; y += 1) {
      for (let x = 0; x < VIEW.width; x += 1) {
        const top = GROUND + Math.round(Math.sin(x / 31 + 1) * 2);
        if (y >= top) layer.dot(x, y, toneAt(WHEAT, 0.78 - (y - top) / 44 + (noiseAt(Math.floor(x / 2), Math.floor(y / 3)) - 0.5) * 0.36, x, y, 0.5));
      }
    }
  });

  const ear = once((tone) => {
    const layer = new PixelLayer(7, 22);
    const [light, middle, dark] = tone ? ['#ffe08a', '#f2b84a', '#b5692f'] : ['#f2b84a', '#d98f33', '#8a4a35'];
    layer.rect(3, 8, 1, 14, dark);
    [[2, 0], [3, 1], [1, 3], [4, 3], [2, 5], [4, 6], [1, 7], [3, 8]].forEach(([x, y], i) => layer.rect(x, y, 2, 3, i % 3 ? middle : light));
    return layer;
  });

  // mouth: how wide the oven is open, 0 to 2
  const oven = once((mouth) => {
    const layer = new PixelLayer(58, 62);
    const CLAY = [roof[0], roof[1], '#a8594a', '#cf8462', '#eab285'];
    layer.outlined((part) => {
      part.shape([[38, 2], [48, 2], [49, 24], [37, 24]], CLAY, -0.08);
      part.rect(36, 1, 14, 3, CLAY[2]);
      part.blob(28, 42, 25, 25, CLAY, 0.02);
      part.shape([[2, 44], [54, 44], [56, 61], [0, 61]], CLAY, -0.06);
    }, DARK);
    for (let i = 0; i < 16; i += 1) {
      const x = 7 + Math.floor(noiseAt(i, 5) * 42);
      const y = 26 + Math.floor(noiseAt(i, 6) * 30);
      layer.rect(x, y, 4, 1, CLAY[1]);
      layer.rect(x, y + 1, 1, 2, CLAY[1]);
    }
    layer.blob(27, 47, 15, 12, [OUTLINE]);
    layer.rect(12, 47, 30, 12, OUTLINE);
    const FIRE = [red[1], red[2], orange[2], orange[3], gold[3], gold[4]];
    layer.blob(27, 49, 12.5, 9.5, FIRE, [-0.16, 0.06, 0.24][mouth]);
    layer.rect(14.5, 50, 25, 7, FIRE[mouth + 2]);
    [16, 21, 27, 33, 37].forEach((x, i) => layer.rect(x, 53 - (i % 2) * 2 - mouth, 2, 6 + (i % 2) * 2 + mouth, i % 2 ? gold[4] : gold[3]));
    layer.rect(9, 58, 36, 3, brown[2]);
    layer.rect(9, 58, 36, 1, brown[4]);
    // two eyes, because it is that kind of dream
    [17, 34].forEach((x) => {
      if (mouth === 2) layer.rect(x, 31, 4, 1, OUTLINE);
      else {
        layer.rect(x, 28, 3, 5, OUTLINE);
        layer.rect(x, 28, 1, 2, '#ffffff');
      }
    });
    [12, 38].forEach((x) => layer.rect(x, 35, 5, 2, red[3]));
    return layer;
  });

  const halo = once((color) => {
    const layer = new PixelLayer(54, 54);
    glow(layer, 27, 27, 26, color, 0.5);
    return layer;
  });
  const coin = once((side) => outlinedThing(9, 9, (part) => {
    const wide_ = [5, 3, 1][side];
    part.rect(4.5 - wide_ / 2, 1, wide_, 7, gold[3]);
    part.rect(4.5 - wide_ / 2, 2, 1, 5, gold[4]);
    if (side === 0) part.rect(4, 3, 1, 3, gold[1]);
  }));
  const CORNER = ['www', 'w..', 'w..'];

  class BreadThatTalks {
    constructor(place) {
      this.place = place;
      this.painter = place.painter;
      this.morning = drawMorning();
      this.field = drawField();
    }

    begin(random) {
      Object.assign(this, { time: 0, random, loaves: [], coins: [], made: 0, chosen: null, usesKeys: false, puffs: 0, saidAt: -9, gladLeft: 0, secret: Math.floor(random() * SECRETS.length) });
      // some are in the air already
      [[70, 40], [104, 26], [92, 66]].forEach(([x, y], i) => this.loaves.push({ ...this.bake(['roll', 'loaf', 'pretzel'][i]), x, y, age: 3, baseX: x }));
    }

    bake(kind = ORDER[this.made % ORDER.length]) {
      const { random } = this;
      this.made += 1;
      const wantedX = 38 + ((this.made * 41 + random() * 22) % 100);
      return { kind, x: OVEN.x - 4, y: OVEN.y - 2, baseX: wantedX, age: 0, turn: random() * 6, isGold: this.made % 9 === 0 };
    }

    // ---- what the player does
    get inSight() {
      return this.loaves.filter(({ y, age }) => y > 6 && age > 0.35);
    }

    tap(x, y) {
      this.usesKeys = false;
      const hit = this.inSight.filter((one) => Math.abs(one.x - x) < KINDS[one.kind].width / 2 + REACH && Math.abs(one.y - y) < KINDS[one.kind].height / 2 + REACH)
        .sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y))[0];
      if (hit) this.pop(hit);
    }

    point(x, y) {
      this.finger = { x, y };
    }

    key(name, isDown) {
      if (!isDown) return;
      const ways = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
      this.usesKeys = true;
      const now = this.target;
      if (name === ' ' && now) this.pop(now);
      if (!ways[name] || !now) return;
      const [wayX, wayY] = ways[name];
      const next = this.inSight.filter((one) => one !== now && (one.x - now.x) * wayX + (one.y - now.y) * wayY > 3)
        .sort((a, b) => this.farFrom(now, a, wayX) - this.farFrom(now, b, wayX))[0];
      if (!next) return;
      this.chosen = next;
      sound.play('step1', { volume: 0.2, tone: 8 });
    }

    farFrom(from, to, wayX) {
      const [along, aside] = wayX ? [to.x - from.x, to.y - from.y] : [to.y - from.y, to.x - from.x];
      return Math.abs(along) + Math.abs(aside) * 2;
    }

    // The one that a key would pop: the chosen one, or the highest.
    get target() {
      const { inSight } = this;
      return inSight.includes(this.chosen) ? this.chosen : inSight.toSorted((a, b) => a.y - b.y)[0];
    }

    pop(one) {
      const { place } = this;
      const { x, y, kind, isGold } = one;
      this.loaves = this.loaves.filter((other) => other !== one);
      if (this.chosen === one) this.chosen = null;
      place.catch(x, y, { amount: isGold ? 3 : 1 });
      place.scatter(x, y, isGold ? gold : orange, isGold ? 26 : 15, 1.3);
      place.puff(x, y, '#fff0d8', 7, { spread: 26, rise: 6, size: 4, seconds: 0.45 });
      sound.play('housepop', { volume: 0.4, tone: { roll: 7, loaf: 3, pretzel: 5, long: 0 }[kind] });
      for (let i = 0; i < (isGold ? 3 : 1); i += 1) this.coins.push({ from: { x, y }, age: -i * 0.09 });
      if (kind === 'long') {
        [-1, 1].forEach((way) => this.loaves.push({ ...this.bake('roll'), x: x + way * 9, y, baseX: clamp(x + way * 16, 34, 140), age: 1.5, isGold: false }));
        sound.play('bite', { volume: 0.25, tone: 4 });
      }
      if (this.time - this.saidAt < PSST) return;
      this.saidAt = this.time;
      place.say(clamp(x, 62, 110), clamp(y - 8, 20, 78), SECRETS[this.secret % SECRETS.length], 'is-name dream-secret');
      sound.play('hush', { volume: 0.16, tone: 6 });
      this.secret += 1;
    }

    // ---- every frame
    update(delta, isPlaying) {
      const { place } = this;
      this.time += delta;
      this.gladLeft -= delta;
      if (this.time > (this.puffs + 1) * EVERY && isPlaying) {
        this.puffs += 1;
        this.loaves.push(this.bake());
        place.puff(OVEN.x - 4, OVEN.y - 4, '#ffe3c4', 6, { spread: 18, rise: 12, size: 3, seconds: 0.6 });
        sound.play('housepop', { volume: 0.1, tone: -7 });
      }
      this.loaves.forEach((one) => {
        const { speed } = KINDS[one.kind];
        one.age += delta;
        const push = Math.max(0, 1 - one.age / 0.9); // out of the oven it comes fast
        one.y -= (speed + push * 34) * delta;
        one.x += (one.baseX + Math.sin(one.age * 1.5 + one.turn) * 5 - one.x) * Math.min(1, delta * 1.5);
      });
      this.loaves = this.loaves.filter(({ y }) => y > -18);
      this.coins = this.coins.filter((one) => {
        one.age += delta;
        if (one.age < 0.62) return true;
        this.gladLeft = 0.35;
        sound.play('coin1', { volume: 0.16, tone: 3 });
        return false;
      });
    }

    // ---- drawing
    draw() {
      const { painter, time } = this;
      painter.stamp(this.morning, 0, -CEILING_HEIGHT);
      painter.stamp(this.field, 0, -CEILING_HEIGHT);
      this.drawWheat(0);
      const sinceBread = (time % EVERY) / EVERY;
      const swell = arch(clamp((sinceBread - 0.75) / 0.25, 0, 1)) * 1.2;
      const isCooking = this.puffs > 0 || time > 0.4;
      painter.faded(0.5 + 0.12 * Math.sin(time * 7), () => painter.stamp(halo('#ffb04a'), OVEN.x - 29, OVEN.y - 26));
      painter.stamp(oven(isCooking && sinceBread < 0.24 ? 2 : sinceBread > 0.7 ? 1 : 0), OVEN.x - 27, OVEN.y - 48 - swell);
      this.drawOvenSmoke();
      this.loaves.toSorted((a, b) => b.y - a.y).forEach((one) => this.drawLoaf(one));
      this.drawKing();
      this.drawWheat(1);
      this.coins.forEach(({ from, age }) => {
        if (age < 0) return;
        const share = age / 0.62;
        painter.stamp(coin([0, 1, 2, 1][Math.floor(age * 16) % 4]), from.x + (KING.x - from.x) * share - 4.5, from.y + (KING.y - 30 - from.y) * share ** 1.6 - arch(share) * 12 - 4.5);
      });
      if (this.usesKeys && this.target) this.drawMark(this.target);
    }

    drawOvenSmoke() {
      const { painter, time } = this;
      for (let i = 0; i < 6; i += 1) {
        const age = (time * 0.28 + i / 6) % 1;
        const size = 2 + age * 5;
        painter.faded(0.6 * (1 - age), () => painter.rect(OVEN.x + 15 + Math.sin(age * 5 + i) * 5 + age * 12 - size / 2, OVEN.y - 50 - age * 34, size, size, i % 2 ? '#ffe3ef' : '#e5b3c4'));
      }
    }

    drawLoaf(one) {
      const { painter, time } = this;
      const { width, height } = KINDS[one.kind];
      const isNear = this.finger && !this.usesKeys && Math.hypot(this.finger.x - one.x, this.finger.y - one.y) < 14;
      const face = isNear || (time * 0.7 + one.turn) % 3 < 0.7 ? 'tells' : (time + one.turn) % 3.4 < 0.15 ? 'asleep' : 'awake';
      const y = one.y + Math.sin(time * 2.2 + one.turn) * 0.9;
      for (let row = 0; row < 14; row += 1) painter.rect(one.x + Math.sin(row * 0.45 - time * 4 + one.turn) * row * 0.13, y + height / 2 - 1 + row, 1, 1.1, row % 4 ? '#fff6de' : '#c98f9a');
      if (one.isGold) painter.stamp(halo(gold[4]), one.x - 27, y - 27);
      painter.stamp(talkingLoaf(one.kind, face), one.x - width / 2, y - height / 2);
      if (one.isGold) for (let i = 0; i < 4; i += 1) {
        const angle = time * 2 + i * 1.57;
        painter.rect(one.x + Math.cos(angle) * 15, y + Math.sin(angle) * 11, 2, 2, '#ffffff');
      }
    }

    // He stands in the wheat and holds up his crown for the coins.
    drawKing() {
      const { painter, time } = this;
      const isGlad = this.gladLeft > 0;
      const hop = isGlad ? arch(1 - this.gladLeft / 0.35) * 3 : 0;
      const wave = Math.sin(time * 3) > 0 ? 1 : 0;
      stampLeaning(painter, actingKing(this.place.game.levels.gold, { hands: [[11, 21 + wave], [37, 20 + (1 - wave)]], mouthOpen: isGlad, eyesClosed: time % 4.1 < BLINK_LENGTH }), KING.x, KING.y, { lift: hop, sink: 0.4 * (1 - Math.cos(time * 2.4)) });
    }

    // Ears of wheat, in front of him and behind him, in the wind.
    drawWheat(row) {
      const { painter, time } = this;
      const calm = wantsLessMotion.matches ? 0.3 : 1;
      const count = row ? 38 : 46;
      for (let i = 0; i < count; i += 1) {
        const x = (i * VIEW.width) / count + noiseAt(i, row + 7) * 4;
        const wind = Math.sin(time * 1.7 - x * 0.06) * 2.2 * calm;
        if (row === 0 && x > OVEN.x - 26 && x < OVEN.x + 28) continue;
        painter.stamp(ear(Number(noiseAt(i, row + 9) > 0.5)), x + wind - 3, (row ? 95 : 79) + noiseAt(i, row + 11) * 6 + Math.abs(wind) * 0.3);
      }
    }

    drawMark(one) {
      const { painter, time } = this;
      const { width, height } = KINDS[one.kind];
      const out = 3 + Math.sin(time * 9) * 0.8;
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([wayX, wayY]) => {
        CORNER.forEach((letters, row) => [...letters].forEach((letter, column) => {
          if (letter === 'w') painter.rect(one.x + wayX * (width / 2 + out - column) - 0.5, one.y + wayY * (height / 2 + out - row) - 0.5, 1.5, 1.5, white[4]);
        }));
      });
    }
  }

  DREAM_SCENES.bread = { how: 'Tap the bread. It wants to tell you something!', thing: 'secret', seconds: 23, tune: 'buns', make: (place) => new BreadThatTalks(place) };
}
