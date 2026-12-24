// On every feast day the king goes outside and takes part himself: the egg race in spring, the swimming race in summer, the
// jump into the leaves in autumn and the long sledge in winter. When the feasts are, what was chosen in the window, the reward
// and the record are in life/seasons.js. Here are the frame that the four games share, and the games.
Object.assign(PLACES, { feast: { title: 'The feast', light: { x: 88, y: 62 } } });
Object.assign(BACKGROUND, { feast: { 'music-feast': 0.2, forest: 0.3 } });

// season -> { title, how, startLabel, unit, goal, key, words, news, background, make(place) }
//   how: the only sentence with the rule.   goal: so many points bring the most.   words: after a good, a fair and a small result
// A game is made when it is played for the first time:
//   begin(random, feast)   everything as it is at the start. feast: { season, year, choice, turn }, see feastNow() in seasons.js
//   go()                   the player has pressed the button
//   update(delta), draw()  from the first moment on, also behind the note. isOn is true from go() until the last second
//   down(x, y), up()       a finger, a mouse button or the space key. x and y are null for a key
//   point(x, y), key(name, isDown)
// place.count(points) shows the points, place.done(points) ends the round.
const FEAST_GAMES = {};

const feastKit = (() => {
  const { once } = dreamKit;
  const { gold, white, red, blue, orange, purple, rose, green, teal, wood, brown } = PALETTE;

  // ---- notes that no file has. Tones are half tones above middle C.
  //   pluck: a small harp   pipe: a wooden flute   low: a tuba that is far away   drum: only a thump
  const VOICES = {
    pluck: { base: 523.25, wave: 'triangle', parts: [[1, 1, 1], [2, 0.3, 0.5], [4, 0.1, 0.2]], rise: 0.005 },
    pipe: { base: 523.25, wave: 'sine', parts: [[1, 1, 1], [3, 0.12, 0.7]], rise: 0.03 },
    low: { base: 130.81, wave: 'triangle', parts: [[1, 1, 1], [2, 0.5, 0.8], [3, 0.14, 0.5]], rise: 0.012 },
    drum: { base: 120, wave: 'sine', parts: [[1, 1, 1]], rise: 0.003, falls: 0.42 },
  };
  function note(voice, tone, { volume = 0.16, delay = 0, length = 0.5 } = {}) {
    const { context, knob } = sound;
    if (sound.isSilent || !context) return;
    const { base, wave, parts, rise, falls } = VOICES[voice];
    const start = context.currentTime + Math.max(0, delay + PICTURE_DELAY - (context.outputLatency || context.baseLatency || 0));
    parts.forEach(([times, share, lasts]) => {
      const string = context.createOscillator();
      const gain = context.createGain();
      const pitch = base * 2 ** (tone / 12) * times;
      const end = start + Math.max(0.06, length * lasts);
      string.type = wave;
      string.frequency.setValueAtTime(pitch, start);
      if (falls) string.frequency.exponentialRampToValueAtTime(pitch * falls, end);
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(volume * share, start + rise);
      gain.gain.exponentialRampToValueAtTime(0.0001, end);
      string.connect(gain).connect(knob);
      string.onended = () => { string.disconnect(); gain.disconnect(); };
      string.start(start);
      string.stop(end + 0.03);
    });
  }

  // ---- what the king wears over his own clothes. A costume is drawn on his finished figure, so he always stays himself.
  // bareHead: his crown is somewhere else.   head, body: squares of a person's drawing, see SPRITE
  const COSTUMES = {
    toque: {
      bareHead: true,
      head: (part) => {
        part.map(['...WWWWW...', '.WWWWWWWWw.', 'WWWWWWWWWww', 'WWWWWWWWWww', '.WWWWWWWww.', '..WWWWWWw..', '..vWWWWvw..', '..VVVVVVv..'], { W: white[4], w: white[2], v: white[2], V: white[3] }, 17, 15);
      },
    },
    number: {
      body: (part) => {
        part.rect(20, 36, 10, 8, white[4]);
        part.rect(20, 43, 10, 1, white[2]);
        part.map(['.k.', 'kk.', '.k.', '.k.', 'kkk'], { k: red[2] }, 24, 37);
      },
    },
    scarf: {
      body: (part) => {
        part.map(['GGgGGgGGgGG.', '.gGGgGGgGGgG'], { G: green[3], g: gold[3] }, 18, 31);
        part.map(['gGg', 'GgG', 'gGg', 'GgG', 'g.g'], { G: green[3], g: gold[3] }, 28, 33);
      },
    },
    pumpkin: { // a boat, with his legs through the ground of it
      body: (part) => {
        part.blob(24, 43, 13, 6.4, orange, 0.08);
        [16, 20, 28, 32].forEach((x) => part.rect(x, 39, 1, 8, orange[1]));
        part.rect(14, 37, 21, 2, orange[0]);
        part.rect(14, 37, 21, 1, orange[4]);
      },
    },
    earmuffs: {
      head: (part) => {
        part.map(['.rr.', 'rRRr', 'rRRr', '.rr.'], { r: red[2], R: red[3] }, 16, 24);
      },
    },
  };
  const knownKings = new Map();
  function king(level, pose, costumes = [], isFlipped = false) {
    const key = JSON.stringify([level, pose, costumes, isFlipped]);
    if (knownKings.has(key)) return knownKings.get(key);
    let parts;
    if (isFlipped) parts = Object.fromEntries(Object.entries(king(level, pose, costumes)).map(([name, part]) => [name, mirrored(part)]));
    else {
      parts = drawActingKing(level, pose);
      costumes.map((name) => COSTUMES[name]).forEach(({ bareHead, head, body }) => {
        if (bareHead) parts.head.context.clearRect(0, 0, SPRITE.width, 23);
        if (head) parts.head.outlined(head);
        if (body) parts.body.outlined(body);
      });
    }
    knownKings.set(key, parts);
    return parts;
  }

  // His crown on somebody else, a bit too large for him.
  HATS.kingsCrown = (brush) => {
    brush(1, -1, 10, 3, gold[3]);
    brush(9, -1, 2, 3, gold[2]);
    [1, 5, 9].forEach((x) => { brush(x, -4, 2, 3, gold[3]); brush(x, -4, 1, 1, gold[4]); });
    brush(3, 0, 1, 1, blue[3]);
    brush(6, 0, 1, 1, red[3]);
  };

  // ---- the guests
  const guest = (id) => CAST.find((one) => one.id === id);
  const lookOf = (id) => guest(id)?.look ?? { hair: 'brown', top: 'blue', legs: 'brown' };
  const dressedLook = (look, change) => ({ ...look, ...change, ...(look.id ? { id: `${look.id}:feast:${change.hat ?? ''}${change.item ?? ''}` } : {}) });
  const ALWAYS = ['granny-purl', 'odo-bigpumpkin', 'bertha-sudds', 'marnie-the-fishwife', 'hattie-brimble', 'gwen-goosegirl', 'prince-tibbles-the-small', 'dowager-augusta-billows', 'jingle-the-jester', 'tamsin-loudwell', 'nell-turnipseed', 'tib-and-tab', 'baron-bristlewick', 'zuri-hoopla', 'chancellor-quillby', 'humphrey-lampwick', 'duchess-wilhelmina-of-highcone', 'grandpa-whiskerby'];

  // Those who have been in the hall already come first. "without": somebody who is busy in the game.
  function crowd(count, random, without = []) {
    const met = Object.keys(kingdom.part('chronicle')?.people ?? {}).filter((id) => guest(id));
    const mixed = (ids) => ids.map((id) => [random(), id]).sort(([a], [b]) => a - b).map(([, id]) => id);
    const ids = [...new Set([...mixed(met).slice(0, Math.ceil(count * 0.7)), ...mixed(ALWAYS), ...mixed(met)])].filter((id) => !without.includes(id));
    return ids.slice(0, count).map((id) => ({ id, look: lookOf(id), beat: random(), rate: 0.75 + random() * 0.5 }));
  }

  // Somebody who watches: he hops, shouts and claps in a rhythm of his own. joy: 0 to 1
  function drawFan(painter, level, one, x, y, time, joy, { isFlipped = false, light } = {}) {
    const swing = time * (1.7 + joy * 1.3) * one.rate + one.beat;
    const isUp = joy > 0.15 && (Math.floor(swing) * 7 + Math.floor(one.beat * 10)) % 3 < 1 + joy * 2;
    const hop = isUp && !wantsLessMotion.matches ? arch(swing % 1) : 0;
    const pose = { ...STANDING, mouthOpen: isUp && swing % 1 < 0.7, smiling: joy > 0.3, eyesClosed: (time * one.rate + one.beat * 9) % 3.9 < BLINK_LENGTH };
    drawShadow(painter, x, y, 7 - hop * 1.5, 0.22);
    stampPerson(painter, personSprite(one.look, pose, isFlipped, level), x, y, { lift: hop * (2 + joy * 3), sink: hop > 0 ? 0 : 0.35 * (1 + Math.sin(time * 2.2 + one.beat * 9)) }, light);
  }

  // ---- views that go by. Hills that fit together at the end of the picture: waves is a list of [how many, how high, where it starts].
  const waveAt = (x, width, waves) => waves.reduce((sum, [count, high, start]) => sum + high * Math.sin((x / width) * Math.PI * 2 * count + start), 0);

  const cloudShape = (layer, x, y, size, tones) => {
    [[0, 0, 1], [-0.9, 0.25, 0.66], [0.95, 0.22, 0.72], [-0.35, -0.42, 0.7], [0.45, -0.3, 0.6]].forEach(([aside, down, share]) => {
      const radius = size * share;
      for (let row = -Math.ceil(radius * 0.62); row <= 0; row += 1) {
        const half = Math.round(radius * Math.sqrt(Math.max(0, 1 - (row / (radius * 0.62)) ** 2)));
        layer.rect(x + aside * size - half, y + down * size * 0.3 + row, half * 2, 1, tones[0]);
      }
    });
    for (let column = -Math.round(size * 1.5); column <= size * 1.6; column += 1) if (noiseAt(column >> 1, y, 3) > 0.2) layer.rect(x + column, y - 1, 1, 1 + Number(noiseAt(column >> 2, y, 4) > 0.5), tones[1]);
  };

  // Blossoms, leaves or snow that cross the picture. Each bit keeps its own way.
  const drift = (painter, time, { count, colors, down, aside, sway = 3, seed = 1, wide = 1, top = -CEILING_HEIGHT, bottom = VIEW.height }) => {
    const high = bottom - top + 6;
    const width = VIEW.width + 16;
    for (let i = 0; i < count; i += 1) {
      const own = 0.7 + noiseAt(i, 3, seed) * 0.6;
      const x = (((noiseAt(i, 1, seed) * width + time * aside * own + Math.sin(time * 1.3 * own + i * 2) * sway) % width) + width) % width - 8;
      const y = top - 3 + ((noiseAt(i, 2, seed) * high + time * down * own) % high);
      const isTurned = Math.floor(time * 5 * own + i) % 4 === 0;
      painter.rect(x, y, isTurned ? 1 : wide, 1, colors[i % colors.length]);
      if (!isTurned && wide > 1 && i % 2) painter.rect(x + 1, y + 1, 1, 1, colors[i % colors.length]);
    }
  };

  // Paper that is thrown for the winner. bits: a list that the game keeps.
  const confetti = (list, x, y, count, random = Math.random) => {
    if (wantsLessMotion.matches) return;
    const colors = [red[3], gold[3], blue[4], green[3], rose[3], white[4], purple[3], orange[3]];
    for (let i = 0; i < count; i += 1) list.push({ x, y, speedX: (random() - 0.5) * 90, speedY: -30 - random() * 75, color: colors[i % colors.length], turn: random() * 9, left: 2 + random() * 1.4 });
  };
  const updateConfetti = (list, delta) => {
    list.forEach((bit) => {
      bit.left -= delta;
      bit.turn += delta * 9;
      bit.speedX *= 1 - 1.6 * delta;
      bit.speedY += (24 - bit.speedY) * delta * 2.2;
      bit.x += bit.speedX * delta;
      bit.y += bit.speedY * delta;
    });
    return list.filter(({ left }) => left > 0);
  };
  const drawConfetti = (painter, list) => list.forEach(({ x, y, turn, color }) => painter.rect(x + Math.sin(turn * 0.6) * 1.5, y, Math.floor(turn) % 3 ? 2 : 1, Math.floor(turn) % 3 === 1 ? 1 : 2, color));

  const heart = once((size) => outlinedThing(11, 10, (part) => {
    part.map(size > 0 ? ['.rr.rr.', 'rRRrrrr', 'rRrrrrr', '.rrrrr.', '..rrr..', '...r...'] : ['rr.rr', 'rRrrr', '.rrr.', '..r..'], { r: red[3], R: white[4] }, size > 0 ? 2 : 3, 2);
  }));

  return { note, king, guest, lookOf, dressedLook, crowd, drawFan, waveAt, cloudShape, drift, confetti, updateConfetti, drawConfetti, heart, teal, wood, brown };
})();

// ---- the place for all four of them
ROOMS.feast = class FeastPlace extends GamePlace {
  constructor(tools) {
    super('feast', tools, { rules: '', startLabel: '', key: 'gold', spot: { x: 88, y: 58 } });
    this.games = {};
    this.title = this.note.querySelector('.name-text');
    this.again = document.createElement('button');
    this.again.type = 'button';
    this.again.className = 'answer feast-again';
    this.again.innerHTML = '<span class="face">Once more, for fun</span>';
    this.again.addEventListener('click', (event) => {
      event.stopPropagation();
      this.newRound();
      this.start();
    });
    const buttons = document.createElement('div');
    buttons.className = 'feast-buttons';
    buttons.append(this.startButton, this.again);
    this.note.append(buttons);
    this.keys = new Set();
    window.addEventListener('blur', () => this.releaseAll());
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.releaseAll();
    });
  }

  get seasons() {
    return kingdom.part('seasons');
  }

  // There is always something to win or a record to beat, so the tally never says that it does not count.
  get pay() {
    return 1;
  }

  enter() {
    this.feast = this.seasons.feastNow();
    this.about = FEAST_GAMES[this.feast.season];
    BACKGROUND.feast = this.about.background;
    this.root.dataset.season = this.feast.season;
    this.root.setAttribute('aria-label', this.about.title);
    this.round = 0;
    this.about.sounds.forEach((name) => sound.prepare(name));
    this.sparks = [];
    this.tally.hidden = true;
    this.game_ = this.games[this.feast.season] ??= this.about.make(this);
    this.newRound();
    this.title.textContent = this.about.title;
    this.again.hidden = true;
    const { best } = this.feast;
    this.showNote(`${this.about.how}${best > 0 ? ` Your record: ${this.unitOf(best)}.` : ''}`, this.about.startLabel);
  }

  leave() {
    super.leave();
    this.isPlaying = false;
    this.root.querySelectorAll('.gain').forEach((gain) => gain.remove());
    if (!this.seasons.isGamePaid) this.seasons.remindOfGame();
    else if (this.hasBrought) kingdom.places.announce(`${this.about.thing.name}. Now it stands on the shelf in the hall.`);
    this.hasBrought = false;
  }

  unitOf(points) {
    return countOf(points, this.about.unit);
  }

  // The same feast has the same surprises, also after a reload. Another round has others.
  newRound() {
    let count = 0;
    this.keys.clear();
    this.pointerDown = false;
    this.untilFocus = 0;
    const seed = this.feast.day + this.round * 31;
    this.round += 1;
    this.isOver = false;
    this.sparks = [];
    this.scene = this.game_;
    this.scene.begin(() => noiseAt(count += 1, seed, 17), this.feast);
    this.setTally(this.unitOf(0));
  }

  start() {
    if (this.isOver) kingdom.places.go('hall');
    else super.start();
  }

  begin() {
    this.scene.go();
  }

  // ---- for the games
  count(points, change = 0) {
    this.setTally(this.unitOf(points), change);
  }

  say(x, y, text, kind = 'is-name') {
    this.root.querySelectorAll('.feast-say').forEach((old) => { // nobody speaks over somebody else
      const isNear = Math.abs((parseFloat(old.style.top) / 100) * PLACE_HEIGHT - CEILING_HEIGHT - y) < 13 && Math.abs((parseFloat(old.style.left) / 100) * VIEW.width - x) < 62;
      if (isNear) old.remove();
    });
    this.showGain(clamp(x, 50, 124), y, text, `feast-say ${kind}`);
  }

  done(points) {
    if (this.isOver || !this.isPlaying) return;
    this.isPlaying = false;
    this.isOver = true;
    this.tally.hidden = true;
    const share = points / this.about.goal;
    const line = this.about.words[share >= 0.75 ? 0 : share >= 0.35 ? 1 : 2];
    const { differences, amount, key, record } = this.seasons.finishFeast(points);
    if (amount > 0) {
      this.hasBrought = true;
      this.goods.carry(differences, this.rewardSpot);
      this.did('feast', 1);
    }
    const reward = amount > 0 ? ` The kingdom gets ${amount} ${key}.` : '';
    sound.play('win', { volume: 0.4 });
    this.again.hidden = false;
    this.showNote(`${line.replace('{count}', this.unitOf(points))}${record}${reward}`, 'Back to the throne');
    this.untilFocus = NOTE_OPENS;
  }

  // ---- what the player does
  press() {}

  tap(x, y) {
    if (!this.isPlaying) return;
    this.pointerDown = true;
    if (!this.keyDown || this.scene.point) this.scene.down(x, y);
  }

  release() {
    if (!this.pointerDown) return;
    this.pointerDown = false;
    if (!this.keyDown) this.scene.up?.();
    else if (this.scene.point) this.scene.down(null, null);
  }

  get keyDown() {
    return this.keys.has(' ') || this.keys.has('Enter');
  }

  releaseAll() {
    if (!this.isPlaying) return;
    this.release();
    this.keys.forEach((key) => this.hold(key, false));
  }

  point(x, y) {
    if (this.isPlaying) this.scene.point?.(x, y);
  }

  hold(key, isDown) {
    if (!this.isPlaying || this.keys.has(key) === isDown) return;
    const wasDown = this.keyDown;
    if (isDown) this.keys.add(key);
    else this.keys.delete(key);
    if (key === ' ' || key === 'Enter') {
      if (this.pointerDown || wasDown === this.keyDown) return;
      if (isDown) this.scene.down(null, null);
      else this.scene.up?.();
    } else this.scene.key?.(key, isDown);
  }

  get rate() {
    return wantsLessMotion.matches && this.isPlaying ? 0.8 : 1;
  }

  update(realDelta) {
    if (document.hidden || kingdom.places.veil.isClosing) return;
    const delta = this.paced(realDelta) * this.rate;
    if (delta <= 0) return;
    super.update(delta);
    this.scene.update(delta);
    if (!(this.untilFocus > 0)) return;
    this.untilFocus -= realDelta;
    if (this.untilFocus <= 0 && document.activeElement === document.body) this.startButton.focus({ focusVisible: false });
  }

  draw() {
    this.scene.draw();
  }
};

// ---- spring: the egg race. The lowest egg in the king's spoon belongs to a goose, and she runs behind him. A rabbit throws
// one egg after the other on top of it. When the tower leans, a tap makes the king step under it: too early and it falls over
// to the other side, too late and the upper eggs fall. Nothing is lost: every fallen egg has a chick in it, and that runs along.
FEAST_GAMES.spring = (() => {
  const { once, wide, sky, goBy, glow } = dreamKit;
  const { note, king, lookOf, dressedLook, crowd, drawFan, waveAt, cloudShape, drift, heart } = feastKit;
  const { grass, leaf, white, gold, orange, pink, red, blue, purple, wood, brown, teal, rose, plaster, stone, roof } = PALETTE;
  const SECONDS = 25;
  const SPEED = 46; // squares per second
  const KING = { x: 72, y: 98 };
  const SPOON = { x: 27, y: -18 }; // from his feet to the middle of the bowl
  const EGG_STEP = 6; // how much higher the next one sits
  const TOWER = 12; // more eggs than these end up in the crown
  const MOST = 17;
  const GOOD_TAP = { from: 0.13, best: 0.62 }; // how far the tower leans, 1 is too far
  const THROW = 0.62;
  const NEXT_EGG = 0.3; // seconds after a good step
  const PASSES = { from: 3.4, speed: 46, stands: 13.5 }; // seconds when the other one runs past, and when he has given up
  const FINALE = { stops: 1.3, counts: 1.7, each: 0.12, cracks: 0.9, papa: 0.9, ends: 5.6 }; // seconds
  const SCALE = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23, 24, 26, 28];
  const HONKS = ['HONK! My egg!', 'HONK! Thief!', 'Put it back!', 'I counted them!', 'HONK! I sat on that!', 'It is still warm!'];
  const BAKER_WORDS = ['I am the king now!', 'Cake for everybody!'];
  const WEATHER = [
    { sky: ['#5fb2e6', '#86caee', '#b4e2f2', '#dcf3ec', '#fbf0d6'], share: 0.2, clouds: ['#ffffff', '#cfe3f2'] },
    { sky: ['#7089b4', '#8ba3c4', '#aabfd2', '#c9d8da', '#e9ebd9'], share: 0.34, clouds: ['#dfe6f0', '#a9b7d0'], isWet: true },
    { sky: ['#7a86cf', '#b39cd2', '#e8b3bd', '#fbcb9b', '#ffe9a6'], share: 0.26, clouds: ['#ffe9d2', '#e8b0b4'], hasBees: true },
  ];
  const RIVALS = [
    { id: 'lorenzo-longspoon', words: ['My spoon is longer!', 'I ate mine. Sorry!'] },
    { id: 'moritz-antlerby', words: ['Look, no hands!', 'They want a story first.'], eggs: [[-9, -39], [9, -39]] },
    { id: 'olga-headfirst', words: ['Mine is bigger!', 'I have to sit down.'], eggs: [[-7, -30]], isBig: true },
  ];
  const WRONG = [{ hat: 'baker' }, { hat: 'pointed', capColor: 'purple', stars: true }, { hat: 'horned' }, { hat: 'captain' }, { hat: 'straw' }, { hat: 'tall' }, { hat: 'wreath' }, { hat: 'turban', capColor: 'gold' }, { hat: 'goggles' }, { hat: 'duckHat' }, { hat: 'fairDaisyHelmet' }];

  // ---- still things
  const FAR = 416;
  const MID = 312;
  const NEAR = 208;
  const drawFar = (weather) => wide(FAR, (layer) => {
    const farTop = (x) => Math.round(59 + waveAt(x, FAR, [[2, 4, 0.4], [5, 1.6, 2]]));
    const nearTop = (x) => Math.round(66 + waveAt(x, FAR, [[3, 3, 2.4], [7, 1, 1]]));
    for (let x = 0; x < FAR; x += 1) {
      for (let y = farTop(x); y < 84; y += 1) layer.dot(x, y, toneAt(['#6fae8f', '#8cc79b', '#b2dba3'], 1 - (y - farTop(x)) / 16, x, y));
    }
    // the castle, very small, and a mill that is far away
    const castle = 92;
    const base = farTop(castle) + 3;
    layer.rect(castle - 13, base - 12, 27, 13, '#b9b4cf');
    for (let x = -13; x < 14; x += 4) layer.rect(castle + x, base - 14, 2, 2, '#b9b4cf');
    [[-16, 21, 7], [-4, 30, 8], [10, 19, 7]].forEach(([aside, high, broad], i) => {
      layer.rect(castle + aside, base - high, broad, high, '#cbc6dd');
      layer.rect(castle + aside, base - high, 2, high, '#e2deec');
      layer.rect(castle + aside + broad - 2, base - high, 2, high, '#a19bbd');
      layer.rect(castle + aside + 3, base - high + 5, 2, 3, '#6b5a80');
      for (let row = 0; row < 7; row += 1) {
        const half = 1 + row * 0.66;
        layer.rect(castle + aside + broad / 2 - half, base - high - 7 + row, half * 2, 1, i === 1 ? '#c56a72' : '#6f86bf');
        layer.rect(castle + aside + broad / 2 - half, base - high - 7 + row, 1, 1, i === 1 ? '#e39a90' : '#9fb6df');
      }
    });
    layer.rect(castle, base - 13 - 25, 1, 4, '#6b5a80');
    layer.rect(castle + 1, base - 13 - 25, 4, 2, '#e0584a');
    layer.rect(castle - 2, base - 7, 5, 8, '#6b5a80');
    for (let x = 0; x < FAR; x += 1) {
      for (let y = nearTop(x); y < 84; y += 1) layer.dot(x, y, toneAt(['#4d9c63', '#69b463', '#92cd6c'], 1 - (y - nearTop(x)) / 14, x, y));
    }
    for (let i = 0; i < 22; i += 1) {
      const x = 8 + i * 18.7 + noiseAt(i, 2, 9) * 8;
      const size = 3 + noiseAt(i, 3, 9) * 2.4;
      layer.blob(x, nearTop(Math.round(x) % FAR) - size + 2, size, size, i % 3 ? ['#2f7f55', '#459660', '#69b463', '#92cd6c', '#b4dd78'] : ['#c06a94', '#dc8bae', '#f2b0c6', '#fcd3dc', '#ffeef0']);
    }
    if (weather.share) tintLayer(layer, weather.share);
  });

  const blossomTree = (layer, x, base, size, seed) => {
    const trunk = [wood[0], wood[1], wood[2], wood[3]];
    for (let y = 0; y < size * 1.1; y += 1) {
      const wideHere = 3 + Math.max(0, Math.round((y - size * 0.8) / 3));
      layer.rect(x - wideHere / 2 + Math.sin(y / 6 + seed) * 1.5, base - size * 1.1 + y, wideHere, 1, trunk[1]);
      layer.rect(x - wideHere / 2 + Math.sin(y / 6 + seed) * 1.5, base - size * 1.1 + y, 1, 1, trunk[3]);
    }
    const ramp = ['#a14f86', pink[2], pink[3], pink[4], '#fff4f2'];
    [[0, -1.55, 0.62], [-0.55, -1.2, 0.5], [0.58, -1.22, 0.52], [-0.2, -1.05, 0.46], [0.3, -1.75, 0.4], [-0.45, -1.62, 0.38]].forEach(([aside, up, share]) => layer.blob(x + aside * size, base + up * size, share * size, share * size * 0.86, ramp));
    for (let i = 0; i < size * 1.8; i += 1) layer.rect(x + (noiseAt(i, seed, 3) - 0.5) * size * 2, base - size * 0.7 - noiseAt(i, seed, 4) * size * 1.4, 1 + (i % 2), 1, i % 3 ? '#ffffff' : pink[2]);
  };

  const drawMiddle = (weather) => wide(MID, (layer) => {
    const top = (x) => Math.round(73 + waveAt(x, MID, [[2, 1.6, 1], [5, 0.7, 0]]));
    for (let x = 0; x < MID; x += 1) for (let y = top(x); y < 92; y += 1) layer.dot(x, y, toneAt([grass[1], grass[2], grass[3]], 0.95 - (y - top(x)) / 15, x, y));
    [[24, 21], [92, 27], [150, 19], [208, 25], [276, 22]].forEach(([x, size], i) => blossomTree(layer, x, top(x) + 4, size, i + 1));
    // washing that somebody has forgotten: a shirt with a hat, a very long sock
    for (let x = 111; x < 140; x += 1) layer.dot(x, 60 + Math.round(2 * Math.sin(((x - 111) / 29) * Math.PI)), brown[1]);
    layer.rect(114, 62, 6, 7, red[3]);
    layer.rect(112, 62, 10, 2, red[3]);
    layer.rect(114, 65, 6, 1, white[4]);
    layer.rect(127, 63, 3, 12, blue[3]);
    layer.rect(127, 74, 5, 2, blue[3]);
    [65, 68, 71].forEach((y) => layer.rect(127, y, 3, 1, white[3]));
    layer.rect(134, 62, 4, 5, gold[3]);
    if (weather.share) tintLayer(layer, weather.share);
  });

  const drawGround = (weather) => wide(NEAR, (layer) => {
    for (let y = 77; y < VIEW.height; y += 1) {
      const isTrack = y >= 90 && y < 107;
      for (let x = 0; x < NEAR; x += 1) {
        const patch = noiseAt(x >> 2, y >> 1, 5) * 0.16 + 0.22 * waveAt(x + y * 2, NEAR, [[4, 0.5, 0]]);
        const mown = isTrack ? (Math.floor((x + y * 0.6) / 13) % 2 ? 0.2 : 0.04) : 0;
        layer.dot(x, y, toneAt(isTrack ? [grass[2], grass[3], grass[4]] : [grass[1], grass[2], grass[3]], 0.44 + patch * 0.6 + mown + (y - 77) * 0.004, x, y, 0.6));
      }
    }
    for (let x = 0; x < NEAR; x += 1) [89, 107].forEach((y) => { if (noiseAt(x >> 1, y, 2) > 0.12) layer.rect(x, y, 1, 1 + Number(noiseAt(x >> 2, y, 3) > 0.6), '#f4f6e6'); });
    for (let i = 0; i < 46; i += 1) {
      const x = Math.floor(noiseAt(i, 1, 21) * NEAR);
      const y = 81 + Math.floor(noiseAt(i, 2, 21) * 30);
      if (y > 87 && y < 108 && i % 4) continue;
      const tone = [white[4], pink[4], gold[3], '#ffffff'][i % 4];
      layer.dot(x, y + 1, leaf[2]);
      layer.rect(x - 1, y, 3, 1, tone);
      layer.rect(x, y - 1, 1, 3, tone);
      layer.dot(x, y, gold[i % 4 === 2 ? 1 : 3]);
    }
    for (let i = 0; i < 40; i += 1) {
      const x = Math.floor(noiseAt(i, 5, 21) * NEAR);
      const y = 79 + Math.floor(noiseAt(i, 6, 21) * 32);
      if (y > 88 && y < 107) continue;
      [[0, 0], [-1, -1], [1, -1], [2, -2]].forEach(([a, b]) => layer.dot(x + a, y + b, i % 2 ? grass[1] : leaf[1]));
    }
    if (weather.isWet) for (let i = 0; i < 6; i += 1) {
      const [x, y] = [14 + i * 34, 95 + (i * 5) % 11];
      layer.rect(x - 7, y, 14, 3, '#8fb9d8');
      layer.rect(x - 9, y + 1, 18, 1, '#8fb9d8');
      layer.rect(x - 4, y, 6, 1, '#d8eef8');
    }
    if (weather.share) tintLayer(layer, weather.share * 0.7);
  });

  // The rope with its little flags, in front of those who watch.
  const drawRope = (isParade) => wide(NEAR, (layer) => {
    const sagAt = (x) => Math.round(3.4 * Math.sin(((x % 26) / 26) * Math.PI));
    const colors = isParade ? [rose[3], gold[3], blue[3], leaf[3], orange[3], purple[3]] : [pink[3], white[3], leaf[3], gold[3]];
    layer.outlined((part) => {
      for (let x = 0; x < NEAR; x += 26) {
        part.rect(x + 1, 69, 3, 14, wood[3]);
        part.rect(x + 1, 69, 1, 14, wood[4]);
        part.rect(x, 67, 5, 3, gold[3]);
      }
    });
    for (let x = 0; x < NEAR; x += 1) {
      if (x % 26 > 0 && x % 26 < 5) continue;
      layer.rect(x, 71 + sagAt(x), 1, 1, OUTLINE);
      if ((x % 26) % 6 === 2) {
        const color = colors[Math.floor(x / 6) % colors.length];
        layer.rect(x - 2, 72 + sagAt(x), 5, 1, OUTLINE);
        layer.rect(x - 1, 72 + sagAt(x), 3, 3, color);
        layer.rect(x, 75 + sagAt(x), 1, 1, color);
      }
    }
  });

  const drawFront = () => wide(NEAR * 2, (layer) => {
    for (let i = 0; i < 9; i += 1) {
      const x = 20 + i * 45 + noiseAt(i, 1, 31) * 16;
      layer.outlined((part) => {
        for (let blade = 0; blade < 9; blade += 1) {
          const high = 5 + Math.floor(noiseAt(blade, i, 32) * 7);
          part.line(x + blade * 2 - 8, 113, x + blade * 2 - 8 + (blade - 4) * 0.5, 113 - high, blade % 2 ? leaf[2] : grass[2]);
        }
        if (i % 2) {
          const tone = [pink, red, gold, purple][i % 4];
          part.rect(x - 1, 103, 1, 9, leaf[1]);
          part.map(['.tTt.', 'tTTTt', 'ttTtt', '.ttt.'], { t: tone[2], T: tone[3] }, x - 3, 99);
        }
      }, leaf[0]);
    }
  });

  // ---- eggs
  const EGG = ['..www..', '.wWWww.', 'wWWwwww', 'wwwwwws', 'swwwwss', '.sssss.'];
  const EGG_LOOKS = [[pink, 0], [blue, 1], [gold, 2], [leaf, 1], [purple, 2], [orange, 0], [teal, 2], [rose, 1], [red, 0]];
  const egg = once((index) => outlinedThing(9, 8, (part) => {
    const [ramp, pattern] = EGG_LOOKS[index % EGG_LOOKS.length];
    part.map(EGG, { w: ramp[3], W: ramp[4], s: ramp[2] }, 1, 1);
    const ink = pattern === 1 ? white[4] : ramp[1];
    if (pattern === 0) part.rect(1, 4, 7, 1, white[4]);
    if (pattern === 1) [[3, 2], [5, 4], [2, 4], [6, 2]].forEach(([x, y]) => part.dot(x, y, ink));
    if (pattern === 2) [1, 2, 3, 4, 5, 6, 7].forEach((x) => part.dot(x, 3 + (x % 2), white[4]));
  }));
  // Hers is larger, it has freckles, and at the end it opens.
  const gooseEgg = once((crack) => outlinedThing(13, 13, (part) => {
    part.map(['....www....', '..wWWWwww..', '.wWWWwwwww.', '.wWWwwwwws.', 'wWWwwwwwwss', 'wwwwwwwwwss', 'wwwwwwwwsss', '.wwwwwwsss.', '..sssssss..'], { w: plaster[4], W: '#ffffff', s: plaster[2] }, 1, 2);
    [[4, 4], [8, 5], [3, 8], [7, 8], [9, 7], [6, 3]].forEach(([x, y]) => part.dot(x, y, '#8fb6b8'));
    if (crack > 0) [[2, 6], [3, 5], [4, 6], [5, 5]].forEach(([x, y]) => part.dot(x, y, brown[1]));
    if (crack > 1) [[6, 6], [7, 5], [8, 6], [9, 5], [10, 6]].forEach(([x, y]) => part.dot(x, y, brown[1]));
  }));
  const shell = once((isTop) => outlinedThing(13, 9, (part) => part.map(isTop
    ? ['....www....', '..wWWWwww..', '.wWWWwwwws.', '.w.ww.w.ws.']
    : ['w.ww.w.w.ss', 'wwwwwwwwwss', '.wwwwwwsss.', '..sssssss..'], { w: plaster[4], W: '#ffffff', s: plaster[2] }, 1, 2)));
  const tinyHat = once(() => outlinedThing(9, 8, (part) => { part.rect(3, 1, 3, 3, purple[2]); part.rect(3, 3, 3, 1, gold[3]); part.rect(1, 4, 7, 1, purple[2]); }));
  const spoon = once(() => outlinedThing(24, 9, (part) => {
    part.rect(1, 3, 12, 2, wood[4]);
    part.rect(1, 4, 12, 1, wood[2]);
    part.map(['.cccccccc.', 'cdddddddcc', '.dddddddd.', '..eeeeee..'], { c: wood[4], d: wood[3], e: wood[2] }, 12, 2);
  }));
  const chick = once((step, isFlipped) => {
    const layer = outlinedThing(11, 11, (part) => {
      part.map(['...yyy...', '..yYYyy..', '..yeyyeoo', '.yyyyyyo.', 'yyYYyyy..', '.yyyyyy..', '..yyyy...'], { y: gold[3], Y: gold[4], e: OUTLINE, o: orange[2] }, 1, 1);
      part.rect(step ? 3 : 4, 8, 1, 2, orange[2]);
      part.rect(step ? 7 : 6, 8, 1, 2, orange[2]);
    });
    return isFlipped ? mirrored(layer) : layer;
  });
  const gosling = once((face) => outlinedThing(19, 20, (part) => {
    part.map(['....yyyyyy...', '...yYYyyyyy..', '..yYYyyyyyyy.', '..yKeyyyKeyy.', '.oyeeyyyeeyy.', 'oooyyyyyyyyy.', '.oyyyyyyyyyy.', '..yyyyyyyyy..', '...yyyyyyy...', '..yYYyyyyyy..', '.yYYyyyyyyyy.', '.yyyyyyyyyyy.'], { y: gold[3], Y: gold[4], e: OUTLINE, K: face === 'blinks' ? OUTLINE : '#ffffff', o: orange[2] }, 3, 7);
    if (face !== 'bare') part.map(['..w.ww.w..', '.wWWwwwws.', 'wWWwwwwwws', 'w.ww.ww.ws'], { w: plaster[4], W: '#ffffff', s: plaster[2] }, 5, 4);
  }));

  // ---- the goose. pose: run | honk | stand | melts    step: 0 to 3
  const FEATHERS = ['#7d84ae', '#b3b9d8', '#e4e7f3', '#ffffff', '#ffffff'];
  const goose = once((pose, step, hasHat) => outlinedThing(46, 40, (part) => {
    const isRunning = pose === 'run' || pose === 'honk';
    const legs = isRunning ? [[[15, 29, 10, 35], [19, 29, 24, 34]], [[16, 29, 14, 36], [18, 29, 19, 36]], [[19, 29, 24, 35], [15, 29, 9, 33]], [[17, 29, 18, 36], [16, 29, 13, 35]]][step] : [[15, 29, 15, 36], [20, 29, 20, 36]];
    legs.forEach(([fromX, fromY, toX, toY]) => {
      part.line(fromX, fromY, toX, toY, orange[2]);
      part.line(fromX + 1, fromY, toX + 1, toY, orange[3]);
      part.rect(toX, toY, 4, 1, orange[3]);
    });
    part.shape([[3, 17], [12, 20], [12, 27], [6, 25]], FEATHERS, 0.1);
    part.blob(17, 24, 11, 6.5, FEATHERS, 0.08);
    const isUpWing = isRunning && step % 2 === 0;
    if (isRunning) {
      const feathers = isUpWing ? [[8, 6, 5], [9, 9, 7], [11, 12, 8], [12, 15, 9], [12, 18, 8]] : [[6, 22, 8], [5, 24, 10], [6, 26, 10], [8, 28, 8]];
      feathers.forEach(([x, y, length]) => { part.rect(x, y, length, 3, '#ffffff'); part.rect(x, y + 2, length, 1, FEATHERS[1]); });
    } else [[9, 22, 11], [8, 24, 11], [10, 26, 8]].forEach(([x, y, length]) => part.rect(x, y, length, 1, FEATHERS[1]));
    const ahead = pose === 'honk';
    const [headX, headY] = ahead ? [35, 13] : pose === 'melts' ? [27, 10] : [28, 5 + (step % 2)];
    const steps = 12;
    for (let i = 0; i <= steps; i += 1) {
      const share = i / steps;
      const bend = ahead ? 0 : Math.sin(share * Math.PI) * 2.4;
      const x = 23 + (headX - 23) * share + bend;
      const y = 22 + (headY + 3 - 22) * share;
      part.rect(x, y, 4, 3, '#ffffff');
      part.rect(x, y + 1, 1, 2, FEATHERS[1]);
    }
    part.rect(headX, headY, 7, 6, '#ffffff');
    part.rect(headX - 1, headY + 1, 1, 4, FEATHERS[2]);
    part.rect(headX, headY + 5, 6, 1, FEATHERS[1]);
    if (ahead) {
      part.shape([[headX + 7, headY - 1], [headX + 13, headY], [headX + 13, headY + 1], [headX + 7, headY + 2]], [orange[2], orange[3], orange[3]]);
      part.rect(headX + 7, headY + 2, 3, 2, red[1]);
      part.rect(headX + 7, headY + 4, 5, 2, orange[2]);
      part.rect(headX + 9, headY + 3, 3, 1, red[3]);
    } else {
      part.rect(headX + 7, headY + 2, 4, 2, orange[3]);
      part.rect(headX + 7, headY + 3, 3, 1, orange[2]);
    }
    if (pose === 'melts') { part.rect(headX + 3, headY + 1, 3, 1, OUTLINE); part.rect(headX + 2, headY + 2, 1, 1, OUTLINE); part.rect(headX + 6, headY + 2, 1, 1, OUTLINE); part.rect(headX + 3, headY + 4, 2, 1, rose[3]); } else {
      part.rect(headX + 4, headY + 2, 2, 2, OUTLINE);
      part.line(headX + 2, headY, headX + 5, headY + 1, OUTLINE);
    }
    if (hasHat) {
      part.rect(headX - 3, headY - 1, 11, 2, gold[3]);
      part.rect(headX - 1, headY - 4, 7, 3, gold[3]);
      part.rect(headX - 1, headY - 2, 7, 1, rose[2]);
      part.rect(headX + 4, headY - 5, 2, 2, red[3]);
      part.dot(headX + 5, headY - 6, leaf[3]);
    }
  }));

  const basket = once(() => outlinedThing(16, 14, (part) => {
    [[3, 3, 0], [8, 2, 1], [6, 4, 3], [11, 4, 5]].forEach(([x, y, index]) => part.blob(x + 1, y + 2, 2.6, 2.8, EGG_LOOKS[index][0], 0.15));
    part.rect(1, 6, 14, 6, wood[3]);
    for (let y = 6; y < 12; y += 1) for (let x = 1; x < 15; x += 1) part.dot(x, y, (x + y * 2) % 4 < 2 ? wood[3] : wood[2]);
    part.rect(1, 6, 14, 1, wood[4]);
  }));
  const molehill = once(() => outlinedThing(20, 13, (part) => {
    part.blob(10, 12, 8.5, 7, brown);
    part.rect(1, 12, 18, 1, brown[1]);
    part.map(['..kkk..', '.kKKkk.', 'keKKekk', '.kppkk.'], { k: '#3d3a4c', K: '#5f5b70', e: '#ffffff', p: rose[3] }, 6, 2);
  }));
  const arch_ = once((hasGoal) => outlinedThing(56, 62, (part) => {
    [3, 48].forEach((x) => { part.rect(x, 8, 5, 52, wood[3]); part.rect(x, 8, 2, 52, wood[4]); for (let y = 8; y < 60; y += 8) part.rect(x, y + (x > 9 ? 3 : 0), 5, 3, red[3]); });
    part.rect(1, 3, 54, 11, hasGoal ? red[3] : leaf[2]);
    part.rect(1, 3, 54, 2, hasGoal ? red[4] : leaf[3]);
    part.rect(1, 12, 54, 2, hasGoal ? red[2] : leaf[1]);
    [[9, 7], [18, 8], [27, 7], [36, 8], [45, 7]].forEach(([x, y], i) => { part.blob(x + 1, y + 1.4, 2.6, 3.2, EGG_LOOKS[(i * 2 + 1) % 9][0], 0.2); });
  }));

  class EggRace {
    constructor(place) {
      this.place = place;
      this.painter = place.painter;
      this.layers = {};
      this.front = drawFront();
    }

    begin(random, feast) {
      const turn = (feast.year - 1) % 3;
      this.random = random;
      this.feast = feast;
      this.weather = WEATHER[turn];
      this.layers[turn] ??= { sky: wide(VIEW.width, (layer) => sky(layer, this.weather.sky, { to: 72 })), far: drawFar(this.weather), middle: drawMiddle(this.weather), ground: drawGround(this.weather) };
      this.scenery = this.layers[turn];
      this.isParade = feast.choice === 1;
      this.hasToque = feast.choice === 2;
      this.rope = (this.ropes ??= {})[this.isParade] ??= drawRope(this.isParade);
      Object.assign(this, {
        time: 0, at: 0, endedAt: null, isOn: false, way: 0, pace: 0, lean: 0, swing: 0, eggs: [], crownEggs: 0, flying: null, falling: [], chicks: [], bits: [], step: 9, stepWay: 1, oops: 0, joy: 0.2, landed: 9,
        goose: { x: -34, honks: 9, rush: 0, word: 0 }, clover: { x: 236, throws: 9 }, gusts: [], waiting: null, rivalSaid: 0, lastEgg: 0, finale: null, home: [], untilEgg: 1.3, shoved: 9, tapped: 9,
      });
      const who = crowd(24, random, ['clover-hopwell', 'gregory-honk', 'lorenzo-longspoon', 'moritz-antlerby', 'olga-headfirst']);
      let x = 14;
      this.fans = Array.from({ length: 54 }, (_, i) => {
        const one = who[i % who.length];
        x += i % 3 === 0 ? 30 + random() * 14 : 21 + random() * 5;
        const wrong = WRONG[(i * 5 + Math.floor(random() * 2)) % WRONG.length];
        return { ...one, look: this.isParade && !one.look.animal ? dressedLook(one.look, wrong) : one.look, x, y: 81 - (i % 2) * 2 };
      });
      this.rival = this.hasToque
        ? { look: { hair: 'brown', top: 'white', legs: 'brown', apron: true, hat: 'kingsCrown', item: 'bread' }, words: BAKER_WORDS, isBaker: true }
        : { ...RIVALS[turn], look: this.isParade && turn === 0 ? lookOf(RIVALS[0].id) : lookOf(RIVALS[turn].id) };
      this.costumes = this.hasToque ? ['number', 'toque'] : ['number'];
      this.planShoves(random);
    }

    // What disturbs the tower: molehills on the track, gusts of wind, and her.
    planShoves(random) {
      this.shoves = [];
      let at = 1.5;
      let last = '';
      while (at < SECONDS - 1.2) {
        const kinds = ['bump', 'gust', 'goose', 'bump'].filter((kind) => kind !== last);
        const kind = at < 3 ? 'bump' : kinds[Math.floor(random() * kinds.length)];
        this.shoves.push({ at, kind, side: random() < 0.5 ? -1 : 1, power: 0.52 + random() * 0.16 + (this.weather.isWet && kind === 'gust' ? 0.12 : 0) });
        last = kind;
        at += 1.75 + random() * 0.8 - Math.min(0.35, at * 0.014);
      }
      this.bumps = this.shoves.filter(({ kind }) => kind === 'bump').map((shove) => shove.at);
    }

    go() {
      this.isOn = true;
      this.at = 0;
      this.place.count(this.points);
      sound.play('cheer', { volume: 0.25 });
    }

    get points() {
      return 1 + this.eggs.length + this.crownEggs;
    }

    // ---- the tap: he steps to the side to which it leans
    down() {
      if (!this.isOn || this.endedAt !== null || this.oops > 0.3) return;
      const { lean } = this;
      const far = Math.abs(lean);
      const pull = Math.sqrt(this.gravity);
      this.stepWay = Math.sign(lean) || 1;
      this.step = 0;
      this.tapped = 0;
      sound.play('step1', { volume: 0.3, tone: 3 });
      if (far < GOOD_TAP.from) {
        this.swing += (Math.sign(this.swing) || 1) * 0.42; // nothing was wrong, but now it is
        return;
      }
      if (far > GOOD_TAP.best) {
        this.swing = -lean * pull * 0.7;
        note('pluck', 4, { volume: 0.1 });
        return;
      }
      this.swing = -lean * pull * 1.06;
      this.untilEgg = Math.min(this.untilEgg, NEXT_EGG);
      note('pluck', 12 + this.eggs.length, { volume: 0.12 });
      const top = this.topOf(this.eggs.length);
      this.place.scatter(top.x, top.y - 3, gold, 4, 0.5);
      this.place.puff(KING.x + this.stepWay * 6, KING.y, plaster[3], 4, { spread: 12, rise: 4, size: 2, seconds: 0.4 });
    }

    get gravity() {
      return 2.2 + this.eggs.length * 0.11;
    }

    // ---- every frame
    update(delta) {
      this.time += delta;
      if (this.isOn) this.at += delta;
      const isRacing = this.isOn && this.way < SECONDS * SPEED;
      if (this.isOn && !isRacing) this.endedAt ??= this.at;
      this.pace = this.endedAt === null ? Math.min(1, this.at * 2.2) : Math.max(0, 1 - (this.at - this.endedAt) / FINALE.stops);
      this.way += SPEED * this.pace * delta;
      ['step', 'landed', 'shoved', 'tapped'].forEach((name) => { this[name] += delta; });
      this.oops = Math.max(0, this.oops - delta);
      this.joy += ((this.eggs.length > 5 || this.finale !== null ? 0.9 : 0.25 + this.eggs.length * 0.09) - this.joy) * Math.min(1, delta * 3);
      if (isRacing) this.race(delta);
      this.updateTower(delta, isRacing);
      this.updateGoose(delta, isRacing);
      this.updateEggs(delta, isRacing);
      this.updateRival();
      this.gusts = this.gusts.filter((gust) => { gust.time += delta; return gust.time < 1; });
      this.bits = feastKit.updateConfetti(this.bits, delta);
      if (this.endedAt !== null) this.finish(delta);
    }

    // What waits on the way is at a place, so it comes a bit later when he starts slowly.
    race() {
      const clock = this.way / SPEED;
      while (this.shoves.length > 0 && clock > this.shoves[0].at - (this.shoves[0].kind === 'bump' ? 0 : 0.45)) {
        const shove = this.shoves.shift();
        if (shove.kind === 'bump') this.shove(shove);
        else {
          this.waiting = { ...shove, left: 0.45 };
          if (shove.kind === 'gust') {
            this.gusts.push({ time: 0, side: shove.side });
            sound.play('whoosh', { volume: 0.22, tone: 6, delay: 0.1 });
          } else this.goose.rush = 0.0001;
        }
      }
    }

    shove({ kind, side, power }) {
      this.shoved = 0;
      this.lastShove = kind;
      this.swing += side * power;
      if (kind === 'bump') {
        sound.play('hop', { volume: 0.32 });
        this.place.puff(KING.x + 4, KING.y, brown[3], 6, { spread: 20, rise: 7 });
      }
    }

    updateTower(delta, isRacing) {
      if (this.waiting) {
        this.waiting.left -= delta;
        if (this.waiting.left <= 0) {
          const { waiting } = this;
          this.waiting = null;
          this.shove(waiting);
        }
      }
      const pull = isRacing ? this.gravity : -14; // at the end it stands still by itself
      this.swing += (this.lean * pull + (isRacing ? Math.sin(this.at * 5.1) * 0.06 : 0)) * delta;
      this.swing *= 1 - Math.min(1, (isRacing ? 0.25 : 4) * delta);
      this.lean += this.swing * delta;
      // near the middle it comes to rest, so a good step is worth something
      if (isRacing && Math.abs(this.lean) < 0.1 && Math.abs(this.swing) < 0.34 && this.tapped < 1) { this.swing *= 1 - 6 * delta; this.lean *= 1 - 5 * delta; }
      if (isRacing && Math.abs(this.lean) > 1) this.topple();
    }

    topple() {
      const side = Math.sign(this.lean);
      const count = Math.min(this.eggs.length, 1 + Math.floor(this.eggs.length / 4));
      for (let i = 0; i < count; i += 1) {
        const place = this.topOf(this.eggs.length);
        const index = this.eggs.pop();
        this.falling.push({ index, x: place.x, y: place.y, speedX: side * (16 + i * 9) + 6, speedY: -26 - i * 8, wait: i * 0.05 });
      }
      this.lean = side * 0.24;
      this.swing = -side * 0.5;
      this.oops = 0.75;
      if (count === 0) this.place.say(KING.x + 20, 52, ['Oh!', 'Whoops!', 'Stay there!'][this.chicks.length % 3]);
      else this.place.count(this.points, -1);
      sound.play('king-no', { volume: 0.3, tone: 4 });
      sound.play('whoosh', { volume: 0.2, tone: 8 });
    }

    // Where the middle of an egg is. The upper ones lean more, and they are a little late.
    topOf(count) {
      const base = { x: this.kingX + SPOON.x, y: KING.y + SPOON.y - this.kingHop };
      if (count === 0) return { x: base.x, y: base.y - 5 };
      const all = Math.max(this.eggs.length, 1);
      const share = count / all;
      const late = this.lean - this.swing * 0.028 * count;
      const sway = wantsLessMotion.matches ? 0 : Math.sin(this.time * 7.3 - count * 0.55) * share * (0.5 + all * 0.07) * this.pace;
      return { x: base.x + sway + late * (5 + all * 1.05) * share ** 1.35, y: base.y - 9 - count * EGG_STEP + Math.abs(late) * share * 2.4 };
    }

    get kingX() {
      const push = this.step < 0.3 ? Math.sin((this.step / 0.3) * Math.PI) * 4.5 * this.stepWay : 0;
      return KING.x + this.lean * 3.4 + push;
    }

    get kingHop() {
      if (wantsLessMotion.matches) return 0;
      const bump = this.shoved < 0.26 && this.lastShove !== 'gust' ? arch(this.shoved / 0.26) * 5 : 0;
      return this.pace * Math.abs(Math.sin(this.way * 0.145)) * 1.6 + bump;
    }

    updateGoose(delta, isRacing) {
      const { goose } = this;
      goose.honks += delta;
      const home = this.finale !== null ? KING.x - 27 : KING.x - 41;
      if (goose.rush > 0) {
        goose.rush += delta;
        if (goose.rush > 0.4 && !goose.hasBitten) {
          goose.hasBitten = true;
          goose.honks = 0;
          this.honk();
          this.place.say(goose.x + 8, 57, HONKS[goose.word % HONKS.length], 'is-goose');
          goose.word += 1;
        }
        if (goose.rush > 1) Object.assign(goose, { rush: 0, hasBitten: false });
      }
      const wanted = this.isOn && this.at > 0.7 ? home + (goose.rush > 0 && goose.rush < 0.6 ? 15 : 0) : -34;
      goose.x += (wanted - goose.x) * Math.min(1, delta * (goose.rush > 0 ? 9 : 2.6));
      if (isRacing && this.at > 1.2 && !goose.hasBegun) {
        goose.hasBegun = true;
        goose.honks = 0;
        this.honk();
        this.place.say(46, 56, HONKS[0], 'is-goose');
        goose.word = 1;
      }
    }

    honk() {
      [[0, 0.26], [0.13, 0.3]].forEach(([delay, volume]) => {
        note('low', 15, { volume, delay, length: 0.16 });
        note('low', 16.5, { volume: volume * 0.7, delay, length: 0.14 });
      });
      sound.play('goose-ask', { volume: 0.4, tone: 1 });
    }

    // ---- eggs that come and eggs that go
    updateEggs(delta, isRacing) {
      const { clover } = this;
      clover.throws += delta;
      const isComing = this.isOn && this.at > 1.1;
      clover.x += ((isComing ? (this.finale !== null ? 140 : 131) : 236) - clover.x) * Math.min(1, delta * 2.4);
      if (isRacing) this.untilEgg -= delta;
      if (isRacing && !this.flying && this.untilEgg < 0 && this.points < MOST) {
        this.untilEgg = clover.hasThrown ? Infinity : 0.9; // two for the start, then only a good step brings one
        clover.hasThrown = true;
        this.flying = { time: 0, index: (this.lastEgg = (this.lastEgg + 1 + Math.floor(this.random() * (EGG_LOOKS.length - 2))) % EGG_LOOKS.length), from: { x: clover.x - 4, y: 86 } };
        clover.throws = 0;
        sound.play('whoosh', { volume: 0.14, tone: 12 });
      }
      if (this.flying) {
        this.flying.time += delta;
        if (this.flying.time >= THROW) this.land();
      }
      this.falling = this.falling.filter((one) => {
        one.wait -= delta;
        if (one.wait > 0) return true;
        one.speedY += 210 * delta;
        one.x += one.speedX * delta;
        one.y += one.speedY * delta;
        if (one.y < 102) return true;
        this.hatch(one);
        return false;
      });
      this.chicks.forEach((one, i) => {
        one.time += delta;
        const wanted = this.kingX - 15 - i * 8.5;
        one.x += (one.time < 0.45 ? -SPEED * this.pace : (wanted - one.x) * 3.2) * delta;
      });
    }

    land() {
      const { index } = this.flying;
      this.flying = null;
      if (this.eggs.length < TOWER - 1) this.eggs.push(index);
      else this.crownEggs += 1;
      this.landed = 0;
      this.swing += (this.random() < 0.5 ? -1 : 1) * 0.05;
      this.place.count(this.points, 1);
      sound.play('egg', { volume: 0.3 });
      note('pluck', SCALE[this.points - 1], { volume: 0.2, length: 0.9 });
      const top = this.topOf(this.eggs.length);
      this.place.showGain(top.x, Math.max(6, top.y - 7), `${this.points}`);
    }

    hatch({ index, x }) {
      this.place.scatter(x, 100, EGG_LOOKS[index][0], 8, 0.7);
      this.chicks.push({ x, time: 0, beat: this.chicks.length * 0.37 });
      sound.play('cluck', { volume: 0.3, tone: 9 + (this.chicks.length % 3) });
      sound.play('egg', { volume: 0.25, tone: 3 });
    }

    updateRival() {
      const { words } = this.rival;
      const said = this.rivalSaid;
      if ((said === 0 && this.rivalX > 96 && this.at > PASSES.from) || (said === 1 && this.hasGivenUp && this.rivalX < 140)) {
        this.place.say(this.rivalX, 45, words[said]);
        this.rivalSaid += 1;
      }
    }

    // First he runs past everybody. Later he stands beside the track, and everybody passes him.
    get rivalX() {
      return this.hasGivenUp ? VIEW.width + 26 - (this.way - PASSES.stands * SPEED) : -26 + (this.at - PASSES.from) * PASSES.speed;
    }

    get hasGivenUp() {
      return this.way > PASSES.stands * SPEED;
    }

    // ---- the finish: the eggs jump into a basket, one after the other, and the last one opens
    finish(delta) {
      const now = this.at - this.endedAt;
      if (this.finale === null) {
        this.finale = { counted: 0, all: this.eggs.length + this.crownEggs, said: 0 };
        sound.play('fanfare', { volume: 0.35 });
        sound.play('cheer', { volume: 0.4 });
        feastKit.confetti(this.bits, KING.x + 26, 40, 46);
        if (this.flying) this.land();
        this.finale.all = this.eggs.length + this.crownEggs;
      }
      const { finale } = this;
      const each = Math.min(FINALE.each, 1.4 / Math.max(1, finale.all));
      while (finale.counted < finale.all && now > FINALE.counts + finale.counted * each) {
        const isInCrown = this.crownEggs > 0;
        const from = isInCrown ? { x: this.kingX, y: 66 } : this.topOf(this.eggs.length);
        const index = isInCrown ? finale.counted : this.eggs.pop();
        if (isInCrown) this.crownEggs -= 1;
        this.home.push({ index, from, time: 0 });
        note('pluck', SCALE[finale.counted], { volume: 0.2, length: 0.8 });
        finale.counted += 1;
      }
      this.home.forEach((one) => { one.time += delta; });
      const open = FINALE.counts + finale.all * each + 0.35;
      finale.crack = now > open + 0.35 ? 2 : now > open ? 1 : 0;
      finale.shakes = now > open - 0.3 && now < open + FINALE.cracks;
      const isOpen = now > open + FINALE.cracks;
      const once_ = (step, moment, act) => { if (finale.said < step && now > moment) { finale.said = step; act(); } };
      once_(1, open, () => sound.play('egg', { volume: 0.4 }));
      once_(2, open + 0.35, () => sound.play('egg', { volume: 0.4, tone: 4 }));
      once_(3, open + FINALE.cracks, () => {
        finale.opensAt = this.at;
        sound.play('housepop', { volume: 0.45, tone: 5 });
        sound.play('shimmer', { volume: 0.3 });
        this.place.scatter(this.kingX + SPOON.x, 72, plaster, 12, 0.8);
      });
      once_(4, open + FINALE.cracks + 0.4, () => {
        this.place.say(this.kingX + SPOON.x + 6, 56, 'Papa!', 'is-seldom');
        note('pipe', 16, { volume: 0.16, length: 0.16 });
        note('pipe', 12, { volume: 0.16, delay: 0.17, length: 0.22 });
      });
      once_(5, open + FINALE.cracks + 1.4, () => {
        this.place.say(42, 54, 'Honk?', 'is-goose');
        this.goose.honks = 9;
        note('low', 13, { volume: 0.22, length: 0.3 });
      });
      finale.isOpen = isOpen;
      finale.melts = now > open + FINALE.cracks + 2;
      if (now > open + FINALE.cracks + 3.1) this.place.done(finale.all + 1);
    }

    // ---- the picture
    draw() {
      const { painter, scenery, way, time } = this;
      painter.stamp(scenery.sky, 0, -CEILING_HEIGHT);
      this.drawSky();
      goBy(painter, scenery.far, way * 0.1 + 6);
      goBy(painter, scenery.middle, way * 0.36);
      goBy(painter, scenery.ground, way);
      this.fans.forEach((one) => {
        const x = one.x - way;
        if (x > -26 && x < VIEW.width + 26) drawFan(painter, this.place.game.levels.bread, one, x, one.y, time, this.joy, { isFlipped: x > KING.x + 10 });
      });
      goBy(painter, this.rope, way);
      painter.rect(0, -CEILING_HEIGHT, VIEW.width, 84 + CEILING_HEIGHT, 'rgba(226, 242, 255, 0.17)'); // a little haze, so the king stands out
      this.drawArch(20 - way, false);
      this.drawArch(KING.x + SECONDS * SPEED + 12 - way, true);
      this.drawRival();
      this.drawGoose();
      this.drawBumps();
      this.drawKing();
      this.drawChicks();
      this.drawClover();
      this.falling.forEach(({ index, x, y }) => painter.stamp(egg(index), x - 4.5, y - 4));
      this.place.drawSparks();
      goBy(painter, this.front, way * 1.5);
      drift(painter, time, { count: 26, colors: ['#ffffff', pink[4], pink[3]], down: this.weather.isWet ? 26 : 13, aside: -26 - this.pace * 34, wide: 2, seed: 4 });
      this.drawGusts();
      if (this.weather.isWet) this.drawRain();
      feastKit.drawConfetti(painter, this.bits);
    }

    drawSky() {
      const { painter, time, way, weather } = this;
      this.clouds ??= {};
      this.clouds[weather.sky[0]] ??= [11, 15, 9].map((size) => { const layer = new PixelLayer(size * 4, size * 2); cloudShape(layer, size * 2, size * 1.4, size, weather.clouds); return layer; });
      this.clouds[weather.sky[0]].forEach((layer, i) => {
        const x = VIEW.width - (((time * (1.6 + i * 0.5) + way * 0.04 + i * 91 + 40) % (VIEW.width + 70)));
        painter.stamp(layer, x, 3 + i * 9);
      });
      if (weather.isWet) painter.stamp(this.rainbow ??= wide(VIEW.width, (layer) => {
        [red[3], orange[3], gold[3], leaf[3], blue[3], purple[3]].forEach((tone, i) => {
          for (let angle = 0; angle < 900; angle += 1) {
            const share = (angle / 900) * Math.PI;
            const [x, y] = [150 - Math.cos(share) * (88 - i * 2), 88 - Math.sin(share) * (78 - i * 2)];
            if ((Math.round(x) + Math.round(y)) % 2) layer.rect(x, y, 2, 2, tone);
          }
        });
      }), 0, -CEILING_HEIGHT);
      if (weather.hasBees) painter.stamp(this.sun ??= wide(VIEW.width, (layer) => { glow(layer, 158, 46, 40, '#fff1b8', 0.55); layer.blob(158, 46, 12, 12, ['#ffd873', '#ffe48f', '#fff1b8', '#fffbe0', '#ffffff'], 0.4); }), 0, -CEILING_HEIGHT);
    }

    drawArch(x, hasGoal) {
      const { painter } = this;
      if (x < -60 || x > VIEW.width + 10) return;
      painter.stamp(arch_(hasGoal), x, 40);
      if (hasGoal && this.finale === null) {
        const y = 78;
        for (let i = 0; i < 44; i += 1) painter.rect(x + 7 + i, y + Math.sin(i * 0.5 + this.time * 6) * 0.7, 1, 2, i % 8 < 4 ? red[3] : white[4]);
      }
    }

    drawRival() {
      const { painter, rival, time } = this;
      const x = this.rivalX;
      if (!this.isOn || x < -26 || x > VIEW.width + 26) return;
      const isRunning = !this.hasGivenUp;
      const legs = isRunning ? ['stride', 'pass', 'push', 'pass'][Math.floor(time * 11) % 4] : 'stand';
      const lift = isRunning && !wantsLessMotion.matches ? Math.abs(Math.sin(time * 17.2)) * 1.8 : 0;
      drawShadow(painter, x, 91, 8, 0.24);
      stampPerson(painter, personSprite(rival.look, { ...STANDING, legs, mouthOpen: time % 1.4 < 0.7, smiling: true }, !isRunning, this.place.game.levels.bread), x, 91, { lift, headDrop: rival.isBaker && time % 1.6 < 0.2 ? 0.8 : 0 });
      rival.eggs?.forEach(([aside, up], i) => painter.stamp(rival.isBig ? gooseEgg(0) : egg(i * 3 + 1), x + aside - 5, 91 + up - lift + Math.sin(time * 9 + i) * 0.4 - 4));
    }

    drawGoose() {
      const { painter, goose: one, time } = this;
      if (one.x < -32) return;
      const isRunning = this.pace > 0.15;
      const isHonking = one.honks < 0.55 || (one.rush > 0.12 && one.rush < 0.7);
      const pose = this.finale?.melts ? 'melts' : isHonking ? 'honk' : isRunning ? 'run' : 'stand';
      const step = isRunning ? Math.floor(time * 13) % 4 : 0;
      const hop = isRunning && !wantsLessMotion.matches ? Math.abs(Math.sin(time * 20)) * 2 : 0;
      drawShadow(painter, one.x, 98, 9, 0.26);
      painter.stamp(goose(pose, step, this.isParade), one.x - 18, 98 - 37 - hop);
      if (pose === 'melts') [0, 0.5].forEach((late, i) => {
        const age = (time * 0.6 + late) % 1;
        painter.faded(1 - age, () => painter.stamp(heart(i), one.x + 6 + i * 7 + Math.sin(age * 6) * 2, 54 - age * 16));
      });
    }

    drawBumps() {
      const { painter } = this;
      this.bumps.forEach((at) => {
        const x = KING.x + 8 + at * SPEED - this.way;
        if (x > -14 && x < VIEW.width + 14) painter.stamp(molehill(), x - 10, KING.y - 10);
      });
    }

    drawKing() {
      const { painter, time, way } = this;
      const { gold: level } = this.place.game.levels;
      const isRunning = this.pace > 0.12;
      const step = Math.floor(way * 0.0925) % 4;
      const hop = this.kingHop;
      const isGlad = this.finale !== null || (this.landed < 0.5 && this.eggs.length > 2);
      const pose = {
        legs: isRunning ? ['stride', 'pass', 'push', 'pass'][step] : 'stand',
        hands: [this.finale?.isOpen ? [11, 24] : this.oops > 0 ? [9, 25] : isRunning ? (step < 2 ? [12, 33] : [11, 30]) : [12, 34], [39, 34]],
        mouthOpen: this.oops > 0 || (isGlad && time % 0.9 < 0.6), eyesClosed: time % 4.3 < BLINK_LENGTH,
      };
      const x = this.kingX;
      drawShadow(painter, x, KING.y, 9 - hop * 0.4, 0.3);
      stampLeaning(painter, king(level, pose, this.costumes), x, KING.y, { lean: this.pace * 1.4 + this.lean * 1.2, lift: hop, sink: this.landed < 0.16 ? 1 : 0 });
      for (let i = 0; i < this.crownEggs; i += 1) painter.stamp(egg(i + 2), x - 8 + (i % 3) * 4.5, KING.y - 40 - hop - Math.floor(i / 3) * 4 - (this.hasToque ? 1 : 0));
      this.drawTower(x, hop);
    }

    drawTower(x, hop) {
      const { painter, finale, time } = this;
      const bowl = { x: x + SPOON.x, y: KING.y + SPOON.y - hop + (this.landed < 0.14 ? 1 : 0) };
      const shake = finale?.shakes && !wantsLessMotion.matches ? Math.sin(time * 46) * 0.9 : 0;
      if (finale?.isOpen) {
        // first it looks at him out of the shell, then it moves into his crown
        const share = smooth(shareOf(this.at, finale.opensAt + 1, 0.5));
        const goal = { x, y: KING.y - (this.hasToque ? 51 : 47) };
        const bounce = wantsLessMotion.matches ? 0 : Math.abs(Math.sin(time * 6)) * 1.3;
        const from = { x: bowl.x, y: bowl.y - 19 };
        const babyY = from.y + (goal.y - from.y) * share - arch(share) * 16 - (share % 1 === 0 ? bounce : 0);
        if (share < 0.5) painter.within(0, -CEILING_HEIGHT, VIEW.width, bowl.y + CEILING_HEIGHT - 2, () => painter.stamp(gosling(time % 1.7 < 0.13 ? 'blinks' : 'hatched'), from.x + (goal.x - from.x) * share - 9.5, babyY));
        else painter.stamp(gosling(time % 1.7 < 0.13 ? 'blinks' : 'hatched'), from.x + (goal.x - from.x) * share - 9.5, babyY);
        painter.stamp(shell(false), bowl.x - 6.5, bowl.y - 7);
      } else painter.stamp(gooseEgg(finale?.crack ?? 0), bowl.x - 6.5 + this.lean * 1.2 + shake, bowl.y - 11);
      painter.stamp(spoon(), bowl.x - 17, bowl.y - 3);
      this.eggs.forEach((index, i) => {
        const spot = this.topOf(i + 1);
        const squash = this.landed < 0.12 && i > this.eggs.length - 4 ? 1 : 0;
        painter.stamp(egg(index), spot.x - 4.5, spot.y - 4 + squash);
      });
      const top = this.topOf(this.eggs.length);
      if (this.isParade && this.eggs.length > 0) painter.stamp(tinyHat(), top.x - 4.5, top.y - 9 + (this.landed < 0.12 ? 1 : 0));
      if (this.flying) {
        const { from, time: age, index } = this.flying;
        const share = age / THROW;
        const goal = this.eggs.length < TOWER - 1 ? { x: top.x, y: top.y - EGG_STEP } : { x, y: KING.y - 36 };
        const high = Math.min(from.y, goal.y) - 16;
        const y = (1 - share) ** 2 * from.y + 2 * share * (1 - share) * (high * 2 - (from.y + goal.y) / 2) + share ** 2 * goal.y;
        painter.stamp(egg(index), from.x + (goal.x - from.x) * share - 4.5, Math.max(-CEILING_HEIGHT - 9, y) - 4);
      }
      this.home.forEach(({ index, from, time: age }) => {
        const share = Math.min(1, age / 0.5);
        if (share < 1) painter.stamp(egg(index), from.x + (138 - from.x) * share - 4.5, from.y + (88 - from.y) * share ** 2 - arch(share) * 14 - 4);
      });
    }

    drawChicks() {
      const { painter, time } = this;
      this.chicks.forEach(({ x, beat, time: age }) => {
        const hop = wantsLessMotion.matches ? 0 : Math.abs(Math.sin((time + beat) * 11)) * 2.4 * (this.pace > 0.1 ? 1 : 0.5);
        if (age < 0.4) painter.stamp(shell(false), x - 6.5, 98);
        painter.stamp(chick(Math.floor((time + beat) * 12) % 2, false), x - 5.5, 95 - hop + (age < 0.3 ? 3 : 0));
      });
    }

    drawClover() {
      const { painter, clover, time } = this;
      if (clover.x > VIEW.width + 20) return;
      const isRunning = this.pace > 0.1;
      const beat = (time * 3.1) % 1;
      const hop = wantsLessMotion.matches ? 0 : arch(beat) * (isRunning ? 5.5 : 0);
      const isThrowing = clover.throws < 0.3;
      drawShadow(painter, clover.x, 106, 8 - hop * 0.5, 0.26);
      painter.stamp(basket(), clover.x - 8, 106 - 28 - hop + (isThrowing ? -2 : 0));
      const look = lookOf('clover-hopwell');
      stampPerson(painter, personSprite(look, { ...STANDING, legs: beat < 0.5 && isRunning ? 'stride' : 'stand', smiling: isThrowing }, isThrowing || !isRunning, 1), clover.x, 106, { lift: hop });
    }

    // Wind is only seen by what it carries.
    drawGusts() {
      const { painter } = this;
      this.gusts.forEach(({ time: age, side }) => {
        for (let i = 0; i < 9; i += 1) {
          const share = clamp(age * 1.5 - i * 0.05, 0, 1);
          if (share <= 0 || share >= 1) continue;
          const x = side > 0 ? -30 + share * 270 : 238 - share * 270;
          const y = 14 + i * 7.5 + Math.sin(share * 7 + i) * 4;
          painter.faded(0.75 * arch(share), () => painter.rect(x, y, 15 - (i % 3) * 4, 1, '#ffffff'));
          painter.rect(x + (side > 0 ? 18 : -5), y + 2, 2, 1, i % 2 ? pink[3] : pink[4]);
        }
      });
    }

    drawRain() {
      const { painter, time } = this;
      for (let i = 0; i < 44; i += 1) {
        const age = (time * 1.9 + noiseAt(i, 1, 8)) % 1;
        const x = noiseAt(i, 2, 8) * 250 - age * 36;
        painter.faded(0.55, () => painter.rect(x, -8 + age * 118, 1, 5, '#e3f1fb'));
      }
    }
  }

  return {
    title: 'The egg race', unit: 'egg', goal: 10, key: 'bread', startLabel: 'Run!',
    how: 'Tap when the eggs lean too far, and Your Majesty steps under them. The big one belongs to a goose. She knows.',
    background: { 'music-day': 0.16, forest: 0.3 }, sounds: ['goose-ask'],
    words: [
      '{count} in one spoon! The hens have asked for a statue. The goose has asked for a lawyer.',
      '{count} came home, and some little ones on their own feet. They all say Papa now.',
      '{count} in the spoon, and a long line of chicks behind you. Nobody calls that losing.',
    ],
    make: (place) => new EggRace(place),
  };
})();

// ---- summer: the swimming race in the moat. The breakfast floats on the water, one dish on every beat of an old round about a
// boat, and with every stroke the king eats one. Where the tune holds a note, something is in the way: then he dives under it as
// long as the finger stays down. A knight in armour walks on the ground, and a crocodile is looking for company.
FEAST_GAMES.summer = (() => {
  const { once, wide, sky, goBy } = dreamKit;
  const { note, king, lookOf, crowd, drawFan, waveAt, cloudShape, drift, heart } = feastKit;
  const { white, gold, orange, red, blue, purple, wood, brown, teal, rose, plaster, stone, green, leaf, skin, pink, black } = PALETTE;
  const BEAT = 0.62; // seconds
  const LEAD = 4; // beats before the first dish
  const STEP = 28; // squares from one beat to the next
  const SPEED = STEP / BEAT;
  const WATER = 50;
  const GROUND = 105;
  const KING_X = 74;
  const HIT_X = 97; // here his hand comes down
  const IN_TIME = { hit: 0.2, perfect: 0.085 }; // seconds
  const DEPTH = 23;
  // The tune: notes in [half tone, when in the beat]. A beat with "long" is a held note, two beats of it.
  const TUNE = [
    [[0, 0]], [[0, 0]], [[0, 0], [2, 0.67]], [[4, 0]], [[4, 0], [2, 0.67]], [[4, 0], [5, 0.67]], [[7, 0]], [],
    [[12, 0], [12, 0.33], [12, 0.67]], [[7, 0], [7, 0.33], [7, 0.67]], [[4, 0], [4, 0.33], [4, 0.67]], [[0, 0], [0, 0.33], [0, 0.67]], [[7, 0], [5, 0.67]], [[4, 0], [2, 0.67]], [[0, 0]], [],
  ];
  const LONG = [6, 14];
  const SONG = [...Array(16).keys(), ...Array(16).keys(), ...Array(8).fill(0).map((_, i) => i + 8)]; // twice, and the end once more
  const END = SONG.length; // beats
  const BASS = [0, 0, 7, 0, 0, 7, 0, 7, 0, 7, 0, 0, 7, 7, 0, 0];
  const WAYS = ['hulda', 'table', 'ducks', 'washing', 'bridge'];
  const YUM = ['Tasty!', 'Mm!', 'More!', 'Crunchy!', 'Still warm!'];
  const BONKS = ['Excuse me!', 'Mind the furniture!', 'He knocked!', 'Under, not through!', 'Bonk!'];
  const KNIGHT_WORDS = ['Blub.', 'I walk. It is dry-ish.', 'Has it begun?', 'Is it raining?'];
  const CROC_WORDS = ['Is somebody up there?', 'Is this seat free?', 'I like your crown!', 'Nice weather!'];
  const WEATHER = [
    { sky: ['#4fa6e4', '#79c4ee', '#a9ddf2', '#dff3ee'], water: ['#4fc0c6', '#349cb6', '#2a7ba4', '#235d8c', '#1d4274'], share: 0.3, haze: 'rgba(232, 246, 255, 0.2)' },
    { sky: ['#6c6fc0', '#b488c6', '#f0a7a4', '#ffd394'], water: ['#e0a07c', '#9b86ae', '#5d6fae', '#40508f', '#2b3470'], share: 0.36, haze: 'rgba(255, 214, 180, 0.2)' },
    { sky: ['#6d86a8', '#8aa3bd', '#abc1cf', '#cfdcdc'], water: ['#5a9fae', '#42809c', '#356687', '#2b4d72', '#233a60'], share: 0.4, haze: 'rgba(214, 228, 240, 0.22)', isWet: true },
  ];
  const RIVALS = [
    { id: null, words: ['My bread can swim too!', 'This ring is very tight.'] },
    { id: 'bastian-paddlefoot', words: ['It is fast sitting!', 'I forgot to swim.'], hasBoat: true },
    { id: 'big-otto-the-butcher', words: ['I float very well!', 'I am a small island.'] },
  ];

  // ---- still things
  const drawWall = (weather) => wide(312, (layer) => {
    const [dark, middle, light] = ['#8c80a8', '#b0a4c2', '#cfc5d6'];
    for (let x = 0; x < 312; x += 1) {
      const top = x % 14 < 8 ? 9 : 13;
      for (let y = top; y < 46; y += 1) {
        const row = Math.floor((y - 9) / 6);
        const isGap = (y - 9) % 6 === 5 || (x + (row % 2) * 7) % 14 === 0;
        layer.dot(x, y, isGap ? dark : noiseAt(Math.floor((x + (row % 2) * 7) / 14), row, 6) > 0.7 ? light : middle);
      }
      layer.dot(x, top, light);
    }
    [[42, 22], [150, 26], [262, 20]].forEach(([x, broad], i) => {
      layer.rect(x, -5, broad, 52, middle);
      layer.rect(x, -5, 4, 52, light);
      layer.rect(x + broad - 5, -5, 5, 52, dark);
      for (let y = 0; y < 46; y += 6) layer.rect(x, y, broad, 1, dark);
      layer.rect(x + broad / 2 - 3, 10, 6, 10, '#4a3d66');
      layer.rect(x + broad / 2 - 2, 9, 4, 1, '#4a3d66');
      const cloth = [red, blue, gold][i];
      layer.rect(x + broad / 2 - 4, 23, 8, 16, cloth[3]);
      layer.rect(x + broad / 2 - 4, 23, 2, 16, cloth[4]);
      layer.rect(x + broad / 2 - 1, 28, 3, 4, cloth[1]);
      [0, 1, 2, 3].forEach((step) => layer.rect(x + broad / 2 - 4 + step, 39 + step, 8 - step * 2, 1, cloth[2]));
    });
    for (let i = 0; i < 16; i += 1) { // ivy
      const x = 86 + noiseAt(i, 1, 7) * 34;
      layer.blob(x, 12 + noiseAt(i, 2, 7) * 26, 4.4, 3.4, leaf);
    }
    tintLayer(layer, weather.share);
  });

  const drawBank = (weather) => wide(208, (layer) => {
    for (let x = 0; x < 208; x += 1) {
      for (let y = 38; y < 45; y += 1) layer.dot(x, y, y < 40 + noiseAt(x >> 1, 1, 8) * 2 ? '#8fc75a' : '#5e9f4e');
      for (let y = 44; y < 60; y += 1) {
        const isGap = (y - 44) % 5 === 4 || (x + (Math.floor((y - 44) / 5) % 2) * 8) % 16 === 0;
        layer.dot(x, y, y === 44 ? stone[4] : isGap ? stone[1] : noiseAt(x >> 2, y >> 1, 3) > 0.76 ? leaf[2] : stone[3]);
      }
    }
    [[18, 0], [122, 1]].forEach(([x, kind]) => { // a ladder, and a sign that nobody reads
      if (kind === 0) {
        [0, 8].forEach((side) => layer.rect(x + side, 40, 2, 22, wood[3]));
        [45, 49, 53, 57].forEach((y) => layer.rect(x, y, 10, 1, wood[4]));
      } else {
        layer.outlined((part) => { part.rect(x + 9, 40, 2, 9, wood[2]); part.rect(x, 33, 21, 9, wood[4]); part.map(['k..k.kkk......', 'kk.k.k.k.b..b.', 'k.kk.k.k..bb.b', 'k..k.kkk......'], { k: brown[1], b: blue[2] }, x + 4, 35); });
      }
    });
    tintLayer(layer, weather.share * 0.7);
  });

  const drawDeep = (weather) => wide(312, (layer) => {
    for (let y = 44; y < VIEW.height; y += 1) for (let x = 0; x < 312; x += 1) layer.dot(x, y, toneAt(weather.water, (y - 46) / 62, x, y, 0.9));
    const shade = weather.water[4];
    for (let i = 0; i < 4; i += 1) { // the old arches of the castle
      const x = 20 + i * 78;
      layer.context.globalAlpha = 0.34;
      layer.rect(x, 58, 14, 50, shade);
      layer.rect(x + 56, 58, 8, 50, shade);
      for (let step = 0; step < 42; step += 1) layer.rect(x + 14 + step, 58, 1, 14 - Math.round(12 * Math.sin((step / 42) * Math.PI)), shade);
      layer.context.globalAlpha = 1;
    }
  });

  const drawFloor = (weather) => wide(208, (layer) => {
    const top = (x) => Math.round(102 + waveAt(x, 208, [[2, 1.4, 0], [5, 0.8, 1]]));
    for (let x = 0; x < 208; x += 1) for (let y = top(x); y < VIEW.height; y += 1) layer.dot(x, y, y === top(x) ? '#e8cf96' : toneAt(['#8f7a78', '#b99c7c', '#d8ba86'], 0.7 - (y - top(x)) / 13, x, y));
    layer.outlined((part) => {
      part.rect(20, 95, 20, 9, wood[2]); // a chest that somebody is still looking for
      part.rect(20, 95, 20, 2, wood[4]);
      part.rect(28, 98, 4, 3, gold[3]);
      [[21, 93], [25, 92], [30, 93], [35, 92]].forEach(([x, y]) => part.rect(x, y, 4, 3, gold[3]));
      part.map(['g..g..g', 'gg.g.gg', 'ggggggg', 'GGGGGGG'], { g: gold[3], G: gold[2] }, 62, 99); // last year's crown
      part.rect(92, 92, 26, 10, white[3]); // a bath tub in the moat
      part.rect(90, 90, 30, 3, white[4]);
      part.rect(94, 100, 22, 2, white[1]);
      part.rect(94, 102, 3, 3, gold[2]);
      part.rect(113, 102, 3, 3, gold[2]);
      part.rect(150, 97, 5, 8, brown[2]); // two boots
      part.rect(150, 102, 9, 3, brown[1]);
      part.rect(162, 99, 9, 3, brown[2]);
      part.rect(168, 96, 3, 9, brown[2]);
    });
    [[8, 3], [48, 4], [80, 2], [130, 4], [186, 3]].forEach(([x, size]) => layer.blob(x, 104, size * 1.6, size, stone));
    layer.context.globalAlpha = 0.42;
    layer.context.globalCompositeOperation = 'source-atop';
    layer.rect(0, 80, 208, 40, weather.water[3]);
  });

  // ---- what floats
  const DISHES = {
    roll: ['..ooooo..', '.oOOoOOoo', 'ooOooOooo', '.ddddddd.'], pretzel: ['.dd...dd.', 'd..d.d..d', 'd...d...d', '.dd.d.dd.', '..d...d..'],
    loaf: ['..oooooooo.', '.oOdOOdOOdo', 'oooooooooooo', '.dddddddddd.'], bun: ['...RR...', '..oooo..', '.oOOOooo', 'oooooooo', '.dddddd.'],
    pie: ['...s.s....', '..rorroro.', '.oooooooo.', 'dodododood', '.WWWWWWWW.'], egg: ['..wwww....', '.wwYYwww..', 'wwwYYwwww.', 'kkkkkkkkkk', '.kkkkkk.kkk'],
    melon: ['rrkrrkrrkrr', '.rrkrrkrrr.', '..rrrrrrr..', '...wwwww...', '....ggg....'], cake: ['....R.....', '..pppppp..', '.pppppppp.', '.wPwPwPww.', 'WWWWWWWWWW'],
    soup: ['..g..o..g.', '.OOoOOoOO.', 'bbbbbbbbbb', '.bbbbbbbb.', '..bbbbbb..'],
  };
  const DISH_INK = { o: orange[3], O: orange[4], d: orange[1], R: red[3], r: red[3], w: '#ffffff', W: white[2], Y: gold[3], k: black[2], s: white[3], g: green[3], p: pink[3], P: pink[4], b: blue[3] };
  const dish = once((name) => outlinedThing(14, 8, (part) => part.map(DISHES[name], DISH_INK, Math.floor((14 - DISHES[name][0].length) / 2), 6 - DISHES[name].length + 1)));
  const berry = once(() => {
    const layer = new PixelLayer(13, 13);
    layer.blob(6.5, 6.5, 6.4, 6.4, ['#9fdcec', '#bfeaf4', '#d8f4fa', '#eefbff', '#ffffff']);
    layer.context.globalCompositeOperation = 'destination-out';
    layer.context.globalAlpha = 0.55;
    layer.blob(7, 7, 4.8, 4.8, Array(5).fill('#fff'));
    layer.context.globalCompositeOperation = 'source-over';
    layer.context.globalAlpha = 1;
    layer.map(['.g.g.', 'rrgrr', 'rRrrr', '.rrr.', '..r..'], { g: leaf[3], r: red[2], R: red[4] }, 4, 4);
    layer.rect(3, 3, 2, 1, '#ffffff');
    return layer;
  });

  // ---- the king on his belly, in a striped suit. arm: 0 to 5, a stroke from behind over his head to the front. The middle of
  // his neck is at (42, 24), the water at row 21.
  const HAIR = ['', '', '....HHHHHH........', '...HHHHHHHHh......', '...HHHHHHHHHh.....'];
  const ARMS = [[17, 5], [2, 9], [-10, 3], [-10, -9], [-3, -14], [20, -5]];
  const swimmer = once((level, arm, kick, face, hasCrown) => outlinedThing(78, 44, (part) => {
    const { rows, colors } = kingDesign(level);
    const limb = ([toX, toY], isFar) => {
      const [fromX, fromY] = [40, 25];
      const steps = 14;
      for (let i = 0; i <= steps; i += 1) {
        const share = i / steps;
        const x = fromX + toX * share;
        const y = fromY + toY * share + Math.sin(share * Math.PI) * (toY < -4 ? -2 : 2);
        const isSleeve = share < 0.42;
        part.rect(x - 1, y - 1, 4, 4, isSleeve ? (Math.floor(i / 2) % 2 ? white[isFar ? 2 : 4] : red[isFar ? 1 : 2]) : skin[isFar ? 2 : 3]);
        if (!isSleeve) part.rect(x - 1, y + 2, 4, 1, skin[isFar ? 1 : 2]);
      }
      part.rect(fromX + toX - 1, fromY + toY - 2, 5, 5, skin[isFar ? 2 : 3]);
    };
    limb(ARMS[(arm + 3) % 6], true);
    const [up, down] = kick ? [-3, 3] : [3, -2];
    [[up, 2], [down, 3]].forEach(([lift, tone]) => { // legs
      for (let i = 0; i < 15; i += 1) part.rect(17 - i, 26 + (lift * i) / 15 + (tone === 2 ? -1 : 1), 2, 4, skin[tone]);
      part.rect(0, 24 + lift, 4, 6, skin[tone]);
    });
    for (let x = 14; x < 43; x += 1) { // a round belly in stripes
      const share = (x - 14) / 28;
      const top = 21 - Math.round(Math.sin(share * Math.PI) * 1.6);
      const low = 29 + Math.round(Math.sin(share * Math.PI) ** 2 * 3.4);
      const isRed = Math.floor((x + 1) / 3) % 2;
      part.rect(x, top, 1, low - top, isRed ? red[2] : white[4]);
      part.rect(x, top, 1, 1, isRed ? red[3] : white[4]);
      part.rect(x, low - 2, 1, 2, isRed ? red[1] : white[1]);
    }
    const head = rows.slice(0, KING_HEAD_ROW_COUNT);
    if (!hasCrown) HAIR.forEach((row, i) => { head[i] = row; });
    if (face === 'shut' || face === 'puffs') head[7] = head[7].replaceAll('E', 'S');
    if (face === 'eats') head[12] = '....hHHHHrrHHh....';
    part.map(head, colors, 35, 12);
    if (face === 'puffs') part.rect(47, 20, 3, 3, skin[3]);
    limb(ARMS[arm], false);
  }));
  const crown = once((level) => outlinedThing(20, 8, (part) => { const { rows, colors } = kingDesign(level); part.map(rows.slice(0, 5), colors, 1, 1); }));

  // ---- the crocodile, with a flower for whoever sits down next to it. mouth: shut | open | smiles
  const CROC = [leaf[0], '#2d7d4d', '#4ba158', '#7cc25b', '#b3df76'];
  const croc = once((step, mouth) => outlinedThing(82, 34, (part) => {
    const swing = [0, 2, 0, -2][step];
    for (let i = 0; i < 26; i += 1) { // tail
      const thick = 2 + i * 0.32;
      part.rect(1 + i, 17 + swing * (1 - i / 26) * 2 - thick / 2, 2, thick, CROC[2]);
      if (i % 5 === 2) part.rect(1 + i, 15 + swing * (1 - i / 26) * 2 - thick / 2, 3, 2, CROC[1]);
    }
    [[33, step % 2 ? 4 : 1], [48, step % 2 ? 1 : 4]].forEach(([x, down]) => { part.rect(x, 21, 5, 4 + down, CROC[1]); part.rect(x, 24 + down, 7, 2, CROC[2]); });
    part.blob(38, 17, 17, 7.4, CROC, 0.02);
    for (let x = 27; x < 50; x += 5) part.rect(x, 9 + Math.abs(x - 38) * 0.12, 3, 3, CROC[1]);
    part.rect(26, 21, 24, 3, '#d9e8a4');
    part.blob(55, 13, 9, 6.6, CROC, 0.1);
    const jaw = mouth === 'open' ? 5 : 0;
    part.rect(58, 11, 21, 5, CROC[3]);
    part.rect(58, 11, 21, 1, CROC[4]);
    part.rect(76, 9, 3, 3, CROC[3]);
    if (jaw) { part.rect(56, 16, 20, jaw, red[1]); part.rect(60, 18, 11, 2, rose[3]); }
    part.rect(54, 16 + jaw, 23, 3, CROC[2]);
    part.rect(54, 18 + jaw, 22, 1, '#d9e8a4');
    for (let x = 61; x < 78; x += 4) part.rect(x, 16, 2, 2, '#ffffff');
    if (mouth === 'smiles') { part.rect(56, 15, 2, 1, OUTLINE); part.rect(55, 14, 1, 1, OUTLINE); part.rect(55, 17, 4, 2, rose[3]); }
    [[50, 5], [58, 5]].forEach(([x, y]) => { // eyes that have waited for a long time
      part.blob(x + 3, y + 3, 3.8, 4, ['#d8e4ee', '#f0f6fa', '#ffffff', '#ffffff', '#ffffff']);
      if (mouth === 'smiles') { part.rect(x + 1, y + 3, 4, 1, OUTLINE); part.rect(x, y + 4, 1, 1, OUTLINE); part.rect(x + 5, y + 4, 1, 1, OUTLINE); } else { part.rect(x + 2, y + 2, 3, 4, OUTLINE); part.rect(x + 2, y + 2, 1, 1, '#ffffff'); }
      part.rect(x, y - 1, 6, 1, CROC[2]);
    });
    part.rect(71, 5, 1, 7, leaf[2]);
    part.map(['.r.', 'ryr', '.r.'], { r: red[3], y: gold[3] }, 70, 3);
  }));

  const ring = once((isFront) => outlinedThing(32, 13, (part) => {
    for (let x = 1; x < 31; x += 1) {
      const half = Math.sqrt(Math.max(0, 1 - ((x - 15.5) / 15) ** 2)) * 5.4;
      const color = Math.floor((x + 1) / 5) % 2 ? red[3] : white[4];
      if (isFront) part.rect(x, 5 + half * 0.35, 1, 1 + half * 0.75, color);
      else part.rect(x, 6 - half * 0.55, 1, 3, color === red[3] ? red[2] : white[2]);
    }
  }));

  // ---- what is in the way. Everything stands in the water up to y = 0 of the drawing's row "line".
  const raft = (part, left, width, y) => { part.rect(left, y, width, 4, wood[3]); part.rect(left, y, width, 1, wood[4]); for (let x = left + 6; x < left + width; x += 8) part.rect(x, y, 1, 4, wood[1]); };
  const table = once(() => outlinedThing(56, 34, (part) => {
    raft(part, 2, 52, 27);
    part.rect(6, 13, 44, 3, '#ffffff');
    for (let x = 6; x < 50; x += 1) part.rect(x, 16, 1, 5 + (Math.floor(x / 4) % 2) * 2, Math.floor(x / 4) % 2 ? white[4] : '#e5606a');
    part.rect(9, 21, 3, 6, wood[2]);
    part.rect(44, 21, 3, 6, wood[2]);
    part.map(['...b....', '.bbbb.bb', 'bBbbbb.b', 'bbbbbbb.', '.bbbb...'], { b: blue[3], B: blue[4] }, 12, 8);
    part.map(['....R....', '.pppppppp', '.wPwPwPww', 'pppppppppp', 'wPwPwPwPww'], { p: pink[3], w: '#ffffff', P: pink[4], R: red[3] }, 24, 8);
    part.rect(38, 10, 7, 3, orange[3]);
    part.rect(39, 9, 5, 1, orange[4]);
  }));
  const washing = once(() => outlinedThing(56, 48, (part) => {
    raft(part, 2, 52, 41);
    [5, 48].forEach((x) => part.rect(x, 9, 3, 33, wood[3]));
    for (let x = 8; x < 48; x += 1) part.dot(x, 11 + Math.round(3 * Math.sin(((x - 8) / 40) * Math.PI)), brown[1]);
    part.rect(11, 13, 9, 12, white[4]); // the king's other nightshirt
    part.rect(9, 13, 13, 4, white[4]);
    part.rect(11, 22, 9, 1, white[1]);
    part.rect(24, 15, 9, 6, red[3]);
    [25, 28, 31].forEach((x) => part.dot(x, 17, white[4]));
    part.rect(24, 20, 4, 4, red[3]);
    part.rect(29, 20, 4, 4, red[3]);
    part.rect(37, 14, 3, 13, green[3]);
    part.rect(37, 25, 6, 3, green[3]);
    [17, 21].forEach((y) => part.rect(37, y, 3, 1, gold[4]));
  }));
  const bridge = once(() => outlinedThing(64, 46, (part) => {
    for (let x = 1; x < 63; x += 1) {
      const top = 25 - Math.round(7 * Math.sin((x / 63) * Math.PI));
      part.rect(x, top, 1, 20, x % 9 === 0 ? stone[2] : stone[3]);
      part.rect(x, top, 1, 2, stone[4]);
      if (x % 9 === 0) part.rect(x, top - 4, 2, 5, stone[4]);
      part.rect(x, top + 7, 1, 1, stone[2]);
      part.rect(x, top + 13, 1, 1, stone[2]);
    }
    for (let x = 14; x < 50; x += 1) if (noiseAt(x >> 1, 4, 2) > 0.5) part.rect(x, 40 + (x % 3), 2, 3, leaf[2]);
  }));
  const duckling = once((step) => outlinedThing(15, 14, (part) => {
    part.map(['..yyy......', '.yYeyoo....', '..yyyo.....', '..yy.....y.', '.yYyyyyyyy.', '.yyyYyyyy..', '..yyyyyy...'].map((row) => [...row].reverse().join('')), { y: gold[3], Y: gold[4], e: OUTLINE, o: orange[2] }, 2, 2 + step);
  }));
  const stage_ = once((level) => outlinedThing(74, 74, (part) => {
    for (let i = 0; i < 4; i += 1) part.rect(4 + i * 20, 22, 4, 50, i % 2 ? wood[2] : wood[1]);
    raft(part, 1, 72, 18);
    part.rect(4, 22, 66, 2, wood[1]);
    part.rect(12, 1, 3, 18, white[4]);
    for (let y = 1; y < 19; y += 6) part.rect(12, y, 3, 3, red[3]);
    for (let y = 0; y < 8; y += 1) for (let x = 0; x < 16; x += 1) part.dot(15 + x, 2 + y, (Math.floor(x / 4) + Math.floor(y / 4) + level) % 2 ? black[1] : white[4]);
  }));

  class MoatRace {
    constructor(place) {
      this.place = place;
      this.painter = place.painter;
      this.layers = {};
    }

    begin(random, feast) {
      const turn = (feast.year - 1) % 3;
      this.random = random;
      this.weather = WEATHER[turn];
      this.layers[turn] ??= {
        sky: wide(VIEW.width, (layer) => { sky(layer, this.weather.sky, { to: 40 }); [[60, 7, 10], [150, 4, 8]].forEach(([x, y, size]) => cloudShape(layer, x, y, size, ['#ffffff', '#dbe8f4'])); }),
        wall: drawWall(this.weather), bank: drawBank(this.weather), deep: drawDeep(this.weather), floor: drawFloor(this.weather),
      };
      this.scenery = this.layers[turn];
      this.rival = turn === 0 ? { ...RIVALS[0], look: { hair: 'brown', top: 'white', legs: 'white', hat: 'baker' } } : { ...RIVALS[turn], look: lookOf(RIVALS[turn].id) };
      const kinds = feast.choice === 1 ? ['roll', 'pretzel', 'loaf', 'bun'] : ['pie', 'egg', 'melon', 'cake', 'soup'];
      const ways = WAYS.map((name) => [random(), name]).sort(([a], [b]) => a - b).map(([, name]) => name);
      this.things = [];
      SONG.forEach((beat, at) => {
        if (LONG.includes(beat)) this.things.push({ at, beat, way: ways[this.things.filter(({ way }) => way).length % ways.length], berries: [0.45, 0.95, 1.45].map((late) => ({ late, isTaken: false })) });
        else if (TUNE[beat].length > 0) this.things.push({ at, beat, kind: kinds[Math.floor(random() * kinds.length)] });
      });
      Object.assign(this, {
        time: 0, at: 0, way: 0, isOn: false, isHeld: false, heldFor: 0, depth: 0, points: 0, row: 0, stroke: 9, arm: 0, eats: 9, bonk: 9, played: -LEAD - 1, crownHop: 9, bits: [], splashes: [],
        croc: { x: 6, y: 78, eats: 9, glad: 0, word: 0, nextWord: 4 }, words: { knight: 0, rival: 0 }, rivalX: 150, endedAt: null, finale: 0, joy: 0.25, hearts: [], bubbles: [], slow: 1,
      });
      const who = crowd(22, random, ['bastian-paddlefoot', 'big-otto-the-butcher', 'hulda-underbridge', 'bertha-sudds', 'sir-cedric-clatterby', 'papa-waddle']);
      let x = 8;
      this.fans = Array.from({ length: 56 }, (_, i) => {
        x += i % 4 === 0 ? 34 + random() * 12 : 22 + random() * 5;
        return { ...who[i % who.length], x, y: 41 - (i % 2) };
      });
      this.passengers = who.slice(0, 4);
    }

    go() {
      this.isOn = true;
      this.at = 0;
      this.splash(KING_X + 10, 12);
      sound.play('cheer', { volume: 0.22 });
      sound.play('launch', { volume: 0.25, tone: 5 });
    }

    // The beat of the song that is now, with fractions.
    get beat() {
      return this.at / BEAT - LEAD;
    }

    xOf(at) {
      return HIT_X + (at - this.beat) * STEP;
    }

    // ---- the finger comes down: a stroke. When it stays, he dives.
    down() {
      if (!this.isOn || this.endedAt !== null) return;
      this.isHeld = true;
      this.heldFor = 0;
      if (this.depth > 6) return;
      const near = this.things.find(({ isDone, way, at }) => !isDone && !way && Math.abs(at - this.beat) * BEAT < IN_TIME.hit);
      this.stroke = 0;
      this.arm = 1 - this.arm;
      this.splash(HIT_X + 2, near ? 7 : 4);
      sound.play('hop', { volume: 0.14, tone: 7 });
      if (near) this.eat(near, Math.abs(near.at - this.beat) * BEAT < IN_TIME.perfect);
    }

    up() {
      this.isHeld = false;
    }

    eat(thing, isPerfect) {
      thing.isDone = true;
      thing.isEaten = true;
      this.row += 1;
      this.eats = 0;
      this.points += isPerfect ? 2 : 1;
      this.place.count(this.points, 1);
      const seconds = BEAT / this.place.rate;
      TUNE[thing.beat].forEach(([tone, late]) => note('pipe', tone, { volume: 0.17, delay: late * seconds, length: seconds * (TUNE[thing.beat].length > 2 ? 0.34 : TUNE[thing.beat].length > 1 ? 0.6 : 0.95) }));
      sound.play('bite', { volume: 0.16, tone: 4 });
      this.place.scatter(HIT_X, WATER - 5, orange, isPerfect ? 7 : 3, 0.6);
      if (isPerfect) this.place.showGain(HIT_X + 8, WATER - 17, this.row % 4 === 0 ? YUM[Math.floor(this.row / 4) % YUM.length] : '+2');
    }

    splash(x, count) {
      if (wantsLessMotion.matches) return;
      for (let i = 0; i < count; i += 1) this.splashes.push({ x: x + randomBetween(-4, 4), y: WATER, speedX: randomBetween(-24, 14), speedY: randomBetween(-52, -18), size: 1 + (i % 2), color: ['#ffffff', '#d5f2f6', '#8fd6e0'][i % 3] });
    }

    // ---- every frame
    update(delta) {
      this.time += delta;
      if (this.isOn) this.at += delta;
      ['stroke', 'eats', 'bonk', 'crownHop'].forEach((name) => { this[name] += delta; });
      if (this.isHeld) this.heldFor += delta;
      this.playBand();
      this.updateDive(delta);
      this.things.forEach((thing) => this.watch(thing));
      this.updateCroc(delta);
      this.updateOthers(delta);
      this.splashes = this.splashes.filter((drop) => { drop.speedY += 190 * delta; drop.x += (drop.speedX - SPEED * 0.3 * this.slow) * delta; drop.y += drop.speedY * delta; return drop.y < WATER + 1; });
      this.hearts = this.hearts.filter((one) => { one.time += delta; return one.time < 1.3; });
      this.bits = feastKit.updateConfetti(this.bits, delta);
      if (this.isOn && this.beat > END + 0.6 && this.endedAt === null) {
        this.endedAt = this.at;
        this.isHeld = false;
        sound.play('fanfare', { volume: 0.32 });
        sound.play('cheer', { volume: 0.4 });
        feastKit.confetti(this.bits, 100, 24, 50);
      }
      this.slow = this.endedAt === null ? 1 : Math.max(0, 1 - (this.at - this.endedAt) / 1.2);
      if (this.isOn) this.way += SPEED * this.slow * delta;
      this.joy += ((this.endedAt !== null ? 1 : 0.25 + Math.min(0.5, this.row * 0.03)) - this.joy) * Math.min(1, delta * 3);
      if (this.endedAt !== null) this.finish();
    }

    // The band on the bank: a tuba and a drum for everybody, and from the second time on the crowd sings along, half a verse later.
    playBand() {
      if (!this.isOn || this.beat > END + 1) return;
      const next = this.played + 1;
      const seconds = BEAT / this.place.rate;
      const wait = (next - this.beat) * seconds;
      if (wait > SOUND_AHEAD) return;
      this.played = next;
      if (wait < -0.1 || next > END) return;
      const delay = Math.max(0, wait);
      note('drum', 0, { volume: next % 2 === 0 ? 0.3 : 0.18, delay, length: 0.2 });
      if (next < 0) {
        note('pluck', next === -1 ? 7 : 0, { volume: 0.16, delay, length: 0.3 });
        return;
      }
      if (next === END) {
        [0, 4, 7, 12].forEach((tone) => note('pluck', tone, { volume: 0.12, delay, length: 1.6 }));
        note('low', 0, { volume: 0.24, delay, length: 1.2 });
        return;
      }
      note('low', BASS[SONG[next]] - 0, { volume: 0.17, delay, length: 0.4 });
      if (next >= 20) TUNE[SONG[next - 4]].forEach(([tone, late]) => note('pluck', tone - 12, { volume: 0.09, delay: delay + late * seconds, length: 0.4 }));
    }

    // What lies ahead: something that is eaten, or something to dive under.
    watch(thing) {
      if (!this.isOn || this.endedAt !== null) return;
      if (thing.way) {
        const inside = this.beat - thing.at;
        if (inside > 0.34 && !thing.isMet) {
          thing.isMet = true;
          if (this.depth > 9) note('pipe', TUNE[thing.beat][0][0], { volume: 0.17, length: (BEAT / this.place.rate) * 1.8 });
          else this.bump(thing);
        }
        thing.berries.forEach((one, i) => {
          if (one.isTaken || inside < one.late || inside > one.late + 0.3 || this.depth < DEPTH * 0.6 || thing.isBumped) return;
          one.isTaken = true;
          this.points += 1;
          this.eats = 0;
          this.place.count(this.points, 1);
          note('pluck', [12, 16, 19][i], { volume: 0.12, length: 0.4 });
          this.addBubbles(HIT_X, WATER + DEPTH, 5);
        });
        return;
      }
      if (thing.isDone || (this.beat - thing.at) * BEAT < IN_TIME.hit) return;
      thing.isDone = true;
      this.row = 0;
    }

    bump(thing) {
      thing.isBumped = true;
      this.bonk = 0;
      this.row = 0;
      sound.play('chopbad', { volume: 0.35 });
      sound.play('boot', { volume: 0.25, tone: -3 });
      this.splash(HIT_X, 14);
      this.place.say(HIT_X + 18, 24, BONKS[WAYS.indexOf(thing.way)]);
    }

    updateDive(delta) {
      const inside = this.things.find(({ way, at }) => way && this.beat > at - 0.05 && this.beat < at + 1.72);
      const isDown = this.isOn && this.endedAt === null && ((this.isHeld && (this.heldFor > 0.14 || this.things.some(({ way, at }) => way && Math.abs(at - this.beat) < 0.7))) || inside?.isMet);
      const before = this.depth;
      this.depth += ((isDown ? DEPTH : 0) - this.depth) * Math.min(1, delta * (isDown ? 11 : 7));
      if (before < 4 && this.depth >= 4 && isDown) { this.splash(KING_X + 12, 9); sound.play('cast', { volume: 0.22, tone: 3 }); this.crownHop = 0; }
      if (before > 5 && this.depth <= 5) { this.splash(KING_X + 14, 10); sound.play('launch', { volume: 0.16, tone: 9 }); this.crownHop = 0; }
      if (this.depth > 10 && Math.random() < delta * 9) this.addBubbles(KING_X + 22, WATER + this.depth, 1);
      this.bubbles = this.bubbles.filter((one) => { one.y -= one.speed * delta; one.x += (Math.sin(this.time * 5 + one.speed) * 5 - SPEED * 0.4 * this.slow) * delta; return one.y > WATER + 1; });
    }

    addBubbles(x, y, count) {
      for (let i = 0; i < count; i += 1) this.bubbles.push({ x: x + randomBetween(-4, 4), y: y + randomBetween(-3, 3), speed: randomBetween(14, 30), size: 1 + (i % 3) });
    }

    // It eats what the king has missed, and then it likes him even more.
    updateCroc(delta) {
      const { croc: one } = this;
      one.eats += delta;
      one.glad = Math.max(0, one.glad - delta);
      const missed = this.things.find((thing) => thing.isDone && !thing.isEaten && !thing.isGone && !thing.way);
      const x = missed ? this.xOf(missed.at) : 0;
      if (missed && x < one.x + 34) {
        missed.isGone = true;
        Object.assign(one, { eats: 0, glad: 1.6 });
        this.hearts.push({ x: one.x + 24, y: one.y - 14, time: 0, size: 1 });
        this.splash(one.x + 34, 6);
        sound.play('catch', { volume: 0.22, tone: -4 });
        if (one.word < CROC_WORDS.length && this.at > one.nextWord) {
          one.nextWord = this.at + 4; this.place.say(one.x + 20, 88, CROC_WORDS[one.word]); one.word += 1; }
      }
      const wantsUp = missed && x < one.x + 60;
      const goal = this.endedAt !== null ? { x: 57, y: 53 } : { x: this.isOn ? 22 + Math.sin(this.time * 0.7) * 7 - this.depth * 0.5 : 4, y: wantsUp ? 58 : 79 + Math.sin(this.time * 1.1) * 2 + this.depth * 0.35 };
      one.x += (goal.x - one.x) * Math.min(1, delta * 2.2);
      one.y += (goal.y - one.y) * Math.min(1, delta * (wantsUp ? 7 : 2.2));
    }

    updateOthers(delta) {
      let best = 0;
      while (best < this.things.length && this.things[best].at < this.beat) best += 1;
      const share = best > 2 ? this.points / (best * 1.5) : 0.4;
      const wanted = this.endedAt !== null ? this.rivalX : clamp(176 - share * 170, 12, 160);
      this.rivalX += (wanted - this.rivalX) * Math.min(1, delta * 0.7);
      const { words } = this;
      if (this.isOn && words.rival < 2 && this.beat > [2, 21][words.rival]) { this.place.say(this.rivalX, 24, this.rival.words[words.rival]); words.rival += 1; }
      if (this.isOn && words.knight < 3 && this.beat > [8.4, 17, 27][words.knight]) { this.place.say(this.knightX, 74, KNIGHT_WORDS[words.knight]); words.knight += 1; }
    }

    get knightX() {
      return 150 - (this.isOn ? Math.min(this.at, LEAD * BEAT + END * BEAT) : 0) * 1.6;
    }

    finish() {
      const now = this.at - this.endedAt;
      const step = (number, moment, act) => { if (this.finale < number && now > moment) { this.finale = number; act(); } };
      step(1, 1.5, () => { this.place.say(66, 34, 'May I sit here?', 'is-seldom'); this.croc.glad = 9; sound.play('frog-ask', { volume: 0.3, tone: -7 }); });
      step(2, 2.1, () => { [0, 0.35, 0.7].forEach((late, i) => this.hearts.push({ x: 74 + i * 9, y: 44, time: -late, size: i % 2 })); [12, 16, 19].forEach((tone, i) => note('pipe', tone, { volume: 0.13, delay: i * 0.13, length: 0.35 })); });
      step(3, 3, () => this.place.say(this.knightX, 74, KNIGHT_WORDS[3]));
      if (now > 4.9) this.place.done(this.points);
    }

    // ---- the picture
    draw() {
      const { painter, scenery, time, weather } = this;
      const way = this.way ?? 0;
      painter.stamp(scenery.sky, 0, -CEILING_HEIGHT);
      goBy(painter, scenery.wall, way * 0.35);
      goBy(painter, scenery.deep, way * 0.5);
      this.drawShafts();
      goBy(painter, scenery.floor, way);
      goBy(painter, scenery.bank, way);
      this.drawDeep();
      this.fans.forEach((one) => {
        const x = one.x - way;
        if (x > -26 && x < VIEW.width + 26) drawFan(painter, this.place.game.levels.bread, one, x, one.y, time, this.joy, { isFlipped: x > 90 });
      });
      painter.rect(0, -CEILING_HEIGHT, VIEW.width, WATER + CEILING_HEIGHT, weather.haze);
      this.drawFinish();
      this.drawRival();
      this.drawMark();
      this.things.forEach((thing) => this.drawThing(thing));
      this.drawKing();
      this.drawWater();
      this.splashes.forEach(({ x, y, size, color }) => painter.rect(x, y, size, size, color));
      this.place.drawSparks();
      this.hearts.forEach(({ x, y, time: age, size }) => { if (age > 0) painter.faded(Math.min(1, 2.6 - age * 2), () => painter.stamp(heart(size), x + Math.sin(age * 6) * 2 - 5, y - age * 15)); });
      if (weather.isWet) for (let i = 0; i < 40; i += 1) {
        const age = (time * 2 + noiseAt(i, 1, 8)) % 1;
        painter.faded(0.5, () => painter.rect(noiseAt(i, 2, 8) * 230 - age * 14, -8 + age * 60, 1, 4, '#e3f1fb'));
      } else drift(painter, time, { count: 7, colors: ['#ffffff', gold[4]], down: 2, aside: 5, seed: 9, bottom: 40 });
      feastKit.drawConfetti(painter, this.bits);
    }

    drawShafts() {
      const { painter, time } = this;
      for (let i = 0; i < 5; i += 1) {
        const x = 20 + i * 44 + Math.sin(time * 0.4 + i * 2) * 9;
        painter.faded(0.08 + 0.05 * Math.sin(time * 0.9 + i * 1.7), () => {
          for (let y = 0; y < 13; y += 1) painter.rect(x - y * 2.2, WATER + 2 + y * 4, 9 + y * 0.8, 4, '#eafcff');
        });
      }
    }

    // Everything that is under the water: plants, fish, the knight, the crocodile.
    drawDeep() {
      const { painter, time, croc: one } = this;
      const way = this.way ?? 0;
      for (let i = 0; i < 9; i += 1) {
        const x = ((i * 31 + noiseAt(i, 1, 4) * 14 - way) % 279 + 279) % 279 - 20;
        const high = 12 + noiseAt(i, 2, 4) * 18;
        for (let y = 0; y < high; y += 2) painter.rect(x + Math.sin(time * 1.6 + i + y * 0.17) * y * 0.13, GROUND - y, 3 - (y > high * 0.7 ? 1 : 0), 2, y % 6 < 3 ? '#2f8f6c' : '#257a62');
      }
      for (let i = 0; i < 6; i += 1) {
        const x = ((noiseAt(i, 5, 4) * 240 + time * (7 + i) * (i % 2 ? 1 : -1) - way * 0.7) % 240 + 240) % 240 - 16;
        const y = 68 + noiseAt(i, 6, 4) * 26 + Math.sin(time + i) * 2;
        const color = [orange[3], gold[3], rose[3]][i % 3];
        const side = i % 2 ? 1 : -1;
        painter.rect(x, y, 5, 3, color);
        painter.rect(x + (side > 0 ? 5 : -1), y + 1, 1, 1, color);
        painter.rect(x + (side > 0 ? -2 : 5), y - 1 + (Math.floor(time * 6 + i) % 2), 2, 4, color);
        painter.rect(x + (side > 0 ? 3 : 1), y + 1, 1, 1, OUTLINE);
      }
      const steps = Math.floor(time * 3.2) % 4;
      const isWalking = this.isOn && this.endedAt === null;
      drawShadow(painter, this.knightX, GROUND + 1, 8, 0.3);
      stampPerson(painter, personSprite(lookOf('sir-cedric-clatterby'), { ...STANDING, legs: isWalking ? ['stride', 'pass', 'push', 'pass'][steps] : 'stand' }, false, 1), this.knightX, GROUND + 1, { lift: isWalking ? Math.abs(Math.sin(time * 5)) * 1.2 : 0 });
      for (let i = 0; i < 4; i += 1) {
        const age = (time * 0.5 + i / 4) % 1;
        painter.rect(this.knightX + 5 + Math.sin(age * 9 + i) * 2 + i % 2, 80 - age * 27, 1 + (i % 2), 1 + (i % 2), '#d8f6fb');
      }
      const isHappy = one.glad > 0.9 && one.eats > 0.35;
      const isOpen = one.eats < 0.25 || this.things.some((thing) => thing.isDone && !thing.isEaten && !thing.isGone && !thing.way && this.xOf(thing.at) < one.x + 62);
      painter.stamp(croc(Math.floor(time * 5) % 4, isOpen ? 'open' : isHappy || this.finale > 0 ? 'smiles' : 'shut'), one.x - 40, one.y - 15 + Math.sin(time * 2.3) * 0.8);
      this.bubbles.forEach(({ x, y, size }) => painter.rect(x, y, size, size, '#e2fafd'));
    }

    drawRival() {
      const { painter, time, rival } = this;
      const x = this.rivalX;
      const bob = Math.sin(time * 3.1) * 1.1;
      const isTired = this.words.rival > 1;
      const pose = { ...STANDING, legs: Math.floor(time * 6) % 2 ? 'stride' : 'push', mouthOpen: time % 1.6 < 0.7, smiling: !isTired };
      if (rival.hasBoat) {
        stampPerson(painter, personSprite(rival.look, { ...pose, legs: 'stand' }, false, 1), x, 59 + bob);
        return;
      }
      painter.stamp(ring(false), x - 16, 41 + bob);
      stampPerson(painter, personSprite(rival.look, pose, false, this.place.game.levels.bread), x, 61 + bob);
      painter.stamp(ring(true), x - 16, 43 + bob);
      if (Math.floor(time * 6) % 2) painter.rect(x - 20, WATER - 2, 3, 2, '#ffffff');
    }

    // Where his hand comes down: a ring on the water that gets narrow when a dish arrives.
    drawMark() {
      const { painter } = this;
      if (!this.isOn || this.endedAt !== null || this.depth > 4) return;
      const share = ((this.beat % 1) + 1) % 1;
      const half = 9 + (1 - share) * 7;
      painter.faded(0.4 + share * 0.5, () => {
        [-1, 1].forEach((side) => { painter.rect(HIT_X + side * half - (side > 0 ? 3 : 0), WATER, 3, 1, '#ffffff'); painter.rect(HIT_X + side * (half - 2) - (side > 0 ? 3 : 0), WATER + 2, 3, 1, '#ffffff'); });
      });
    }

    drawThing(thing) {
      if (thing.isEaten || thing.isGone) return;
      const { painter, time } = this;
      const x = this.xOf(thing.at);
      if (x > VIEW.width + 50 || x < -80) return;
      if (thing.way) {
        this.drawWay(thing, x + 10);
        return;
      }
      const near = Math.max(0, 1 - Math.abs(thing.at - this.beat) * 1.6);
      const bob = Math.sin(time * 4 + thing.at * 1.9) * 1.1 - (thing.isDone ? 0 : near * 1.6);
      painter.rect(x - 7, WATER + 1, 14, 1, 'rgba(255, 255, 255, 0.55)');
      painter.stamp(dish(thing.kind), x - 7, WATER - 5 + bob);
    }

    drawWay({ way, at, berries, isBumped }, left) {
      const { painter, time } = this;
      const { bread } = this.place.game.levels;
      const bob = Math.sin(time * 2.2 + at) * 0.9 + (isBumped && this.bonk < 0.5 ? Math.sin(this.bonk * 40) * 2 * (1 - this.bonk * 2) : 0);
      const sits = (index, x, y, isFlipped) => {
        const one = this.passengers[index];
        painter.within(0, -CEILING_HEIGHT, VIEW.width, y + CEILING_HEIGHT - 6, () => stampPerson(painter, personSprite(one.look, { ...STANDING, smiling: !isBumped, mouthOpen: isBumped || (time + index) % 2.3 < 0.4 }, isFlipped, bread), x, y));
      };
      if (way === 'table') {
        sits(0, left + 5, 53 + bob, false);
        sits(1, left + 44, 53 + bob, true);
        painter.stamp(table(), left - 4, WATER - 30 + bob);
      } else if (way === 'washing') {
        stampPerson(painter, personSprite(lookOf('bertha-sudds'), { ...STANDING, mouthOpen: isBumped }, true, bread), left + 50, WATER - 1 + bob);
        painter.stamp(washing(), left - 8, WATER - 44 + bob);
      } else if (way === 'bridge') {
        [0, 1, 2].forEach((i) => stampPerson(painter, personSprite(this.passengers[i + 1].look, { ...STANDING, mouthOpen: isBumped, smiling: true }, i === 2, bread), left + 5 + i * 17, 26 - (i === 1 ? 4 : 0), { lift: isBumped && this.bonk < 0.4 ? arch(this.bonk / 0.4) * 5 : 0 }));
        painter.stamp(bridge(), left - 10, WATER - 40);
      } else if (way === 'hulda') {
        [-6, 34].forEach((aside) => stampPerson(painter, personSprite(lookOf('hulda-underbridge'), { ...STANDING, eyesClosed: isBumped && this.bonk < 0.6, smiling: true }, aside > 0, 1), left + 4 + aside * 0.9, WATER + 9 + bob));
      } else {
        for (let i = 0; i < 5; i += 1) painter.stamp(duckling(Math.floor(time * 5 + i) % 2), left - 8 + i * 9.5, WATER - 10 + Math.sin(time * 3 + i) * 1.2);
        stampPerson(painter, personSprite(lookOf('papa-waddle'), { ...STANDING, mouthOpen: isBumped }, true, 1), left + 44, WATER + 4 + bob);
      }
      berries.forEach(({ late, isTaken }, i) => {
        if (!isTaken) painter.stamp(berry(), HIT_X + (at + late - this.beat) * STEP - 6.5, WATER + DEPTH - 6 + Math.sin(time * 3 + i) * 1.4);
      });
    }

    drawKing() {
      const { painter, time } = this;
      const { gold: level } = this.place.game.levels;
      const isDone = this.endedAt !== null && this.at - this.endedAt > 1;
      if (isDone) {
        // he stands in the water at the stage and waves
        const bob = Math.sin(time * 2.6) * 0.8;
        const isUp = time % 0.9 < 0.45;
        const parts = this.suited(level, { hands: [[10, isUp ? 21 : 25], [39, isUp ? 24 : 20]], mouthOpen: time % 1.8 < 1, eyesClosed: time % 4 < BLINK_LENGTH });
        stampPerson(painter, parts, KING_X + 26, 65 + bob);
        return;
      }
      const isDiving = this.depth > 5;
      // the arm swings over in time, so that it comes down together with the next dish
      const share = ((this.beat % 1) + 1) % 1;
      const arm = !this.isOn ? 0 : isDiving ? 0 : this.stroke < 0.12 ? 0 : this.stroke < 0.24 ? 1 : share < 0.5 ? 2 : share < 0.68 ? 3 : share < 0.86 ? 4 : 5;
      const kick = Math.floor(time * (isDiving ? 9 : 7)) % 2;
      const dizzy = this.bonk < 0.9;
      const face = isDiving ? 'puffs' : this.eats < 0.3 || (share > 0.6 && this.isOn) ? 'eats' : time % 4.1 < BLINK_LENGTH || dizzy ? 'shut' : 'plain';
      const bob = isDiving ? 0 : Math.sin(time * 5) * 0.8 - (this.stroke < 0.2 ? 1.4 : 0);
      const x = KING_X - 42 + (this.stroke < 0.3 ? arch(this.stroke / 0.3) * 3 : 0);
      const y = WATER - 26 + this.depth + bob;
      const hasCrown = this.depth < 2.5;
      painter.stamp(swimmer(level, arm, kick, face, hasCrown), x, y);
      if (!hasCrown) { // it stays dry
        const under = this.things.find(({ way, at }) => way && this.xOf(at) + 2 < KING_X + 14 && this.xOf(at) + 58 > KING_X);
        const hop = this.crownHop < 0.3 ? arch(this.crownHop / 0.3) * 5 : 0;
        painter.stamp(crown(level), KING_X - 8, WATER - 8 - hop + Math.sin(time * 4) * 0.8 + (under ? 2 : 0));
      }
      if (dizzy) [0, 1, 2].forEach((i) => { const angle = time * 7 + i * 2.1; painter.rect(KING_X + 4 + Math.cos(angle) * 11, y + 9 + Math.sin(angle) * 3, 2, 2, gold[3]); });
    }

    // The king on his feet, in the same suit.
    suited(level, pose) {
      this.suits ??= {};
      const key = `${level}${JSON.stringify(pose)}`;
      if (!this.suits[key]) {
        const parts = Object.fromEntries(Object.entries(king(level, pose)).map(([name, part]) => [name, blankSprite((layer) => layer.stamp(part))]));
        this.bare(parts.body);
        parts.body.outlined((part) => {
          for (let y = 32; y < 50; y += 1) {
            const half = y < 34 ? 5 : 7 + Math.round(Math.sin(((y - 34) / 15) * Math.PI) * 1.6);
            const isRed = Math.floor(y / 3) % 2;
            part.rect(24 - half, y, half * 2 + 1, 1, isRed ? red[2] : white[4]);
            part.rect(24 + half - 2, y, 3, 1, isRed ? red[1] : white[1]);
          }
          part.map(['HHHHHHH', '.HHHHH.', '..HHH..'], { H: brown[3] }, 21, 31);
        });
        this.suits[key] = parts;
      }
      return this.suits[key];
    }

    // No sleeves in the water: everything of the robe that is not an outline becomes skin.
    bare(layer) {
      const { context } = layer;
      const { width, height } = context.canvas;
      const image = context.getImageData(0, 0, width, height);
      const [shade, light] = [skin[2], skin[3]].map((color) => [1, 3, 5].map((at) => parseInt(color.slice(at, at + 2), 16)));
      for (let i = 0; i < image.data.length; i += 4) {
        const [r, g, b, a] = image.data.slice(i, i + 4);
        if (a > 0 && r + g + b > 200) image.data.set(r + g + b > 330 || r > 200 ? light : shade, i);
      }
      context.putImageData(image, 0, 0);
    }

    drawFinish() {
      const { painter } = this;
      const x = HIT_X + 12 + (END + 1.55 + LEAD) * STEP - this.way;
      if (x < VIEW.width + 10) painter.stamp(stage_(0), x, WATER - 26);
    }

    // The water in front of everything, and its edge.
    drawWater() {
      const { painter, time, weather } = this;
      const way = this.way ?? 0;
      painter.faded(0.36, () => painter.rect(0, WATER + 1, VIEW.width, VIEW.height - WATER, weather.water[1]));
      for (let x = 0; x < VIEW.width; x += 2) {
        const wave = Math.sin((x + way) * 0.16 + time * 1.8) + Math.sin((x + way) * 0.07 - time) * 0.8;
        painter.rect(x, WATER + wave * 0.6, 2, 1.4, wave > 0.4 ? '#ffffff' : '#c9f0f4');
        if (wave < -0.7) painter.rect(x, WATER + 2.6, 2, 1, 'rgba(255, 255, 255, 0.35)');
      }
    }
  }

  return {
    title: 'The moat race', unit: 'bite', goal: 38, key: 'people', startLabel: 'Dive in!',
    how: 'Tap when a dish reaches your hand: one stroke, one bite! Hold to dive when something is in the way.',
    background: { harbour: 0.2 }, sounds: ['frog-ask'],
    words: [
      '{count}, and the first at the stage! The crocodile came second. It has never been so happy.',
      '{count} and a very full belly. The knight says that he won, but nobody can hear him.',
      '{count}. The crocodile had the rest and calls you its best friend.',
    ],
    make: (place) => new MoatRace(place),
  };
})();

// ---- autumn: the jump into the leaves. Hold: he runs. Let go at the end of the plank: he jumps. Hold in the air: he turns over.
// Then nobody sees him for a while, and he never comes up alone. Two judges give points. The third one is a squirrel.
FEAST_GAMES.autumn = (() => {
  const { once, wide, sky, tumbling, TUMBLE } = dreamKit;
  const { note, king, lookOf, crowd, drawFan, waveAt, cloudShape, drift } = feastKit;
  const { white, gold, orange, red, wood, brown, stone, leaf, green, purple, black } = PALETTE;
  const GROUND = 98;
  const START = 37;
  const PLANK = { from: 47, to: 77, heights: [12, 19, 26] };
  const TOPS = [49, 42, 36]; // so high are his feet at the best moment
  const FALL = 96; // squares per second, per second
  const QUARTER = 0.125; // seconds for a quarter of a somersault
  const PILE = { x: 111, half: 31, base: 104, columns: 31 };
  const JUMPS = 3;
  const DECK = 65;
  const JUDGES = [
    { id: 'judge-lettice-marrow', x: 37 },
    { id: 'justus-evenpan', x: 57 },
    { id: 'filbert-quicktail', x: 77 },
  ];
  const FOUND = [
    ['ivy-neverfound', 'Found! After nine years!'], ['umberto-wrongturn', 'Is this the South Pole?'], ['norbert-nodd', 'Is it spring already?'], ['reginald-blinkley', 'Who turned on the light?'],
    ['pascal-snugg', 'This blanket is too loud.'], ['ignatius-lock', 'I was buried on purpose!'], ['lottie-underbed', 'So many beds to live under!'], ['knut-rattleby', 'I found my left foot!'],
  ];
  const BIG = [['ursula-halfawake', 'Five more minutes!'], ['yannick-softstep', 'I was so quiet!'], ['moritz-antlerby', 'That was my breakfast!']];
  const LANDINGS = { feet: ['Like a cat!', 'On both feet!', 'He stands! Somewhere.'], dive: ['Head first!', 'Hello, worms!', 'Nice legs!'], flat: ['Flat as a pancake!', 'That was a belly.', 'Sideways!'] };
  const ELEVEN = ['11!', '11 again!', 'Always 11!'];
  const LEAVES = [red[2], red[3], orange[2], orange[3], orange[4], gold[3], brown[3]];
  const WEATHER = [
    { sky: ['#7fb4d8', '#a8cbd8', '#d6d9c0', '#f4dfae', '#fbd08a'], haze: 'rgba(255, 236, 200, 0.24)' },
    { sky: ['#6b6cab', '#a17bb0', '#d98f96', '#f3b07c', '#fbd08a'], haze: 'rgba(255, 206, 170, 0.24)', aside: 16 },
    { sky: ['#8ea3b4', '#a9b8c0', '#c3cbc6', '#d8d8c8', '#e4dec6'], haze: 'rgba(226, 228, 220, 0.36)', aside: 3 },
  ];

  // ---- still things
  const drawView = (weather) => wide(VIEW.width, (layer) => {
    sky(layer, weather.sky, { to: 62 });
    [[64, 6, 9], [104, 20, 6], [24, 26, 6]].forEach(([x, y, size]) => cloudShape(layer, x, y, size, ['#fff8e8', '#f1dcc4']));
    [['#a9907f', 48, 5, 2], ['#b4804f', 56, 5, 3]].forEach(([color, base, high, start], row) => { // hills, and woods on them
      for (let x = 0; x < VIEW.width; x += 1) {
        const top = Math.round(base - waveAt(x, 208, [[2, high, start], [5, 1.6, start * 2]]));
        layer.rect(x, top, 1, 70 - top, color);
        if (row === 1 && noiseAt(x >> 2, 3, 2) > 0.35) layer.blob(x, top, 2.4, 2.6, [brown[2], red[2], orange[2], orange[3], gold[3]]);
      }
    });
    layer.map(['...r......r....', '...r......r....', '..rRr....rRr...', '..www....www...', '..www.r..www...', '..wwwrRr.www...', '..wwwwwwwwww...', '.wwwkwwwwkwww..', '.wwwwwwkwwwww..', '.wwwwwkkkwwww..'], { r: '#9a4a5a', R: '#b86470', w: '#d9c3b4', k: '#8c7484' }, 96, 38);
    for (let y = 64; y < VIEW.height; y += 1) for (let x = 0; x < VIEW.width; x += 1) {
      const isLeaf = noiseAt(x >> 1, y, 5) > 0.93 - Math.max(0, 1 - Math.abs(x - PILE.x) / 60) * 0.1;
      layer.dot(x, y, isLeaf ? LEAVES[Math.floor(noiseAt(x >> 1, y, 6) * 7)] : toneAt(['#c9b45c', '#aa9e4e', '#8a8a44', '#6f7a40'], (y - 62) / 46, x, y));
    }
    for (let x = 88; x < VIEW.width; x += 1) { // a fence for the crowd
      if (x % 13 < 3) layer.rect(x, 77, 1, 13, x % 13 === 0 ? wood[4] : wood[2]);
      layer.rect(x, 80, 1, 2, wood[3]);
      layer.rect(x, 85, 1, 2, wood[3]);
    }
  });
  const drawTree = () => wide(VIEW.width, (layer) => {
    layer.outlined((part) => {
      part.shape([[176, 30], [188, 30], [192, 86], [172, 86]], brown, 0);
      part.shape([[178, 40], [182, 36], [160, 18], [157, 21]], brown, 0);
    });
    layer.outlined((part) => {
      for (let i = 0; i < 30; i += 1) {
        const x = 150 + noiseAt(i, 1, 9) * 62;
        const y = -6 + noiseAt(i, 2, 9) * 30 + Math.max(0, x - 170) * 0.16;
        part.blob(x, y, 9 + noiseAt(i, 3, 9) * 6, 7 + noiseAt(i, 4, 9) * 4, [red[1], red[2], orange[2], orange[3], gold[3]], noiseAt(i, 5, 9) * 0.3 - 0.1);
      }
    });
    for (let i = 0; i < 70; i += 1) {
      const [x, y] = [146 + noiseAt(i, 6, 9) * 60, -5 + noiseAt(i, 7, 9) * 34];
      layer.rect(x, y, 2, 1, noiseAt(i, 8, 9) > 0.5 ? gold[4] : red[2]);
    }
  });

  const pumpkin = (part, x, y, size) => {
    part.blob(x, y - size * 0.7, size, size * 0.74, orange, 0.06);
    [-0.45, 0, 0.45].forEach((share) => part.rect(x + share * size, y - size * 1.25, 1, size * 1.1, orange[1]));
    part.rect(x - 1, y - size * 1.6, 2, 3, leaf[2]);
  };
  const plankTop = (x, jump) => GROUND - (x <= PLANK.from ? 0 : PLANK.heights[jump] * ((Math.min(x, PLANK.to) - PLANK.from) / (PLANK.to - PLANK.from)) ** 1.35);
  const plank = once((jump) => wide(92, (layer) => layer.outlined((part) => {
    const high = PLANK.heights[jump];
    for (let y = GROUND + 3, row = 0; y > GROUND - high + 10; y -= 8, row += 1) {
      pumpkin(part, 74 - (row % 2) * 2, y, 6.4);
      if (GROUND - y < high * 0.45) pumpkin(part, 63, y, 5);
    }
    for (let x = PLANK.from - 3; x <= PLANK.to; x += 1) {
      const top = Math.round(plankTop(x, jump));
      part.rect(x, top, 1, 4, x % 7 === 0 ? wood[1] : wood[3]);
      part.rect(x, top, 1, 1, wood[4]);
    }
    const end = Math.round(plankTop(PLANK.to, jump));
    part.rect(PLANK.to - 5, end, 6, 4, red[3]); // here he jumps
    part.rect(PLANK.to - 5, end, 6, 1, white[4]);
  })));

  const wagon = once(() => outlinedThing(74, 38, (part) => {
    for (let x = 3; x < 71; x += 1) for (let y = 4; y < 20; y += 1) part.dot(x, y + (y < 6 ? Math.floor(noiseAt(x, 1, 3) * 2) : 0), [gold[1], gold[2], gold[3], gold[3], gold[4]][Math.floor(noiseAt(x, y >> 1, 4) * 5)]);
    part.rect(1, 18, 72, 4, wood[3]);
    part.rect(1, 18, 72, 1, wood[4]);
    [1, 35, 70].forEach((x) => part.rect(x, 6, 3, 14, wood[2]));
    part.rect(1, 9, 72, 2, wood[3]);
    [14, 59].forEach((x) => {
      part.blob(x, 27, 9, 9, wood, -0.1);
      part.blob(x, 27, 6, 6, Array(5).fill('#8b7d42'));
      for (let i = 0; i < 4; i += 1) { const angle = (i * Math.PI) / 4; for (let far = -7; far <= 7; far += 1) part.dot(x + Math.cos(angle) * far, 27 + Math.sin(angle) * far, wood[3]); }
      part.rect(x - 1, 26, 3, 3, wood[4]);
    });
  }));

  const NUMBERS = ['xxx x.x x.x x.x xxx', '.x. xx. .x. .x. xxx', 'xxx ..x xxx x.. xxx', 'xxx ..x .xx ..x xxx', 'x.x x.x xxx ..x ..x', 'xxx x.. xxx ..x xxx', 'xxx x.. xxx x.x xxx', 'xxx ..x ..x .x. .x.', 'xxx x.x xxx x.x xxx', 'xxx x.x xxx ..x xxx'];
  const board = once((number) => outlinedThing(20, 26, (part) => {
    part.rect(9, 14, 2, 11, wood[3]);
    part.rect(1, 1, 17, 14, white[4]);
    part.rect(1, 14, 17, 1, white[2]);
    const digits = [...String(number)].map(Number);
    digits.forEach((digit, i) => NUMBERS[digit].split(' ').forEach((row, y) => [...row].forEach((square, x) => {
      if (square === 'x') part.rect((digits.length === 1 ? 6.5 : 2.5 + i * 8) + x * 2 + 0.5, 3 + y * 2, 2, 2, number === 11 ? orange[2] : number > 7 ? green[2] : purple[2]);
    })));
  }));
  const cup = once(() => outlinedThing(19, 18, (part) => part.map(['.YYYYYYYYYYYYYY..', 'gYyyyyyyyyyyyyYgg', 'g.yyyyyyyyyyyy..g', 'g.yyyyyyyyyyyy..g', '.gyyyyyyyyyyyyyg.', '..gyyyyyyyyyyyy..', '...yyyyyyyyyyo...', '....yyyyyyyyo....', '......yyyyo......', '.......yyo.......', '.......yyo.......', '.....yyyyyyoo....', '....yyyyyyyyyoo..'], { Y: gold[4], y: gold[3], o: gold[1], g: gold[2] }, 1, 3)));
  const bell = once(() => outlinedThing(12, 13, (part) => part.map(['...yy...', '..yYyo..', '..yYyo..', '.yYyyyo.', '.yYyyyo.', 'yyyyyyoo', '...oo...'], { Y: gold[4], y: gold[3], o: gold[1] }, 2, 3)));

  // The pile: narrow slices, so that it can swing like water.
  const slices = once(() => {
    const whole = new PixelLayer(PILE.columns * 2, 60);
    for (let y = 0; y < 60; y += 1) for (let x = 0; x < PILE.columns * 2; x += 1) {
      const row = Math.floor((y + ((x >> 2) % 2) * 1) / 2);
      const tone = noiseAt(Math.floor((x + (row % 2) * 2) / 4), row, 12);
      const isEdge = (x + (row % 2) * 2) % 4 === 0;
      whole.dot(x, y, y < 1 ? OUTLINE : y > 26 && tone > 0.6 ? brown[2] : isEdge && tone < 0.6 ? [brown[2], red[1], orange[1]][row % 3] : LEAVES[Math.floor(tone * 7)]);
    }
    return Array.from({ length: PILE.columns }, (_, i) => { const slice = new PixelLayer(2, 60); slice.stamp(whole, -i * 2, 0); return slice; });
  });
  const BASE = Array.from({ length: PILE.columns }, (_, i) => 29 * Math.max(0, 1 - Math.abs((i - 15) / 15.6) ** 2.3) + noiseAt(i, 4, 1) * 2.4);

  class LeafJump {
    constructor(place) {
      this.place = place;
      this.painter = place.painter;
      this.views = {};
    }

    begin(random, feast) {
      const turn = (feast.year - 1) % 3;
      this.random = random;
      this.choice = feast.choice;
      this.weather = WEATHER[turn];
      this.view = this.views[turn] ??= drawView(this.weather);
      this.tree ??= drawTree();
      const small = FOUND.map((one) => [random(), one]).sort(([a], [b]) => a - b).map(([, one]) => one);
      this.finds = [small[0], small[1], BIG[Math.floor(random() * BIG.length)]];
      this.costumes = [feast.choice === 2 ? 'pumpkin' : 'scarf'];
      const busy = [...FOUND, ...BIG].map(([id]) => id).concat(JUDGES.map(({ id }) => id));
      this.fans = crowd(9, random, busy).map((one, i) => ({ ...one, x: 92 + i * 15 + random() * 5, y: 88 - (i % 2) * 3 }));
      Object.assign(this, {
        time: 0, isOn: false, isHeld: false, phase: 'wait', since: 0, jump: 0, points: 0, x: START, speed: 0, step: 0, spin: 0, power: 0, landing: 'feet', numbers: [], shown: 0, met: [], joy: 0.25, leaves: [], plankHop: 9, bellSwing: 0,
        heights: BASE.map(() => 0), speeds: BASE.map(() => 0), bits: [], lump: 0, finale: 0, isHigher: false,
      });
    }

    go() {
      this.isOn = true;
      this.enter('wait');
      sound.play('cheer', { volume: 0.2 });
    }

    enter(phase) {
      this.phase = phase;
      this.since = 0;
    }

    down() {
      if (!this.isOn) return;
      this.isHeld = true;
      if (this.phase === 'wait') { this.enter('run'); this.speed = 12; }
    }

    up() {
      this.isHeld = false;
      if (this.phase !== 'run') return;
      if (this.x < PLANK.from + 7) { // that was only a step
        this.enter('wait');
        this.place.say(START + 16, 50, 'Hold on longer!');
      } else this.takeOff(clamp(1.12 - Math.abs(PLANK.to - 1 - this.x) / 15, 0.15, 1));
    }

    // How high and how far: he always comes down on the leaves.
    takeOff(power) {
      const from = plankTop(this.x, this.jump);
      const top = from - (from - TOPS[this.jump]) * (0.45 + 0.55 * power);
      const land = 78;
      const [upwards, down] = [Math.sqrt((2 * (from - top)) / FALL), Math.sqrt((2 * (land - top)) / FALL)];
      this.power = power;
      this.flight = { x: this.x, from, top, upwards, length: upwards + down, to: PILE.x };
      this.spin = 0;
      this.y = from;
      this.enter('fly');
      sound.play('launch', { volume: 0.26, tone: 2 + this.jump * 2 });
      if (this.choice === 2) { sound.play('shipbell', { volume: 0.35 }); this.bellSwing = 1; }
      if (power > 0.9) { this.place.say(PLANK.to - 6, 88, 'What a jump!', 'is-seldom'); note('pipe', 12, { volume: 0.12, length: 0.3 }); }
    }

    throwLeaves(x, y, count, force) {
      const most = wantsLessMotion.matches ? count / 4 : count;
      for (let i = 0; i < most; i += 1) this.leaves.push({ x: x + randomBetween(-10, 10), y: y + randomBetween(-3, 3), speedX: randomBetween(-34, 34) * force, speedY: -randomBetween(18, 78) * force, turn: randomBetween(0, 6), color: LEAVES[i % LEAVES.length] });
    }

    // ---- every frame
    update(delta) {
      this.time += delta;
      this.since += delta;
      this.plankHop += delta;
      this.bellSwing = Math.max(0, this.bellSwing - delta * 0.7);
      if (this.isOn) this[`${this.phase}Phase`](delta);
      this.updatePile(delta);
      this.leaves = this.leaves.filter((one) => {
        one.speedY = Math.min(16, one.speedY + 88 * delta);
        one.speedX *= 1 - delta * 1.4;
        one.x += (one.speedX + Math.sin(this.time * 5 + one.turn) * 7) * delta;
        one.y += one.speedY * delta;
        one.turn += delta * 6;
        return one.y < GROUND + 6;
      });
      this.bits = feastKit.updateConfetti(this.bits, delta);
      const wanted = { fly: 0.6, up: 0.9, end: 1, run: 0.4 }[this.phase] ?? 0.2;
      this.joy += (wanted - this.joy) * Math.min(1, delta * 4);
    }

    waitPhase(delta) {
      this.x += (START - this.x) * Math.min(1, delta * 6);
    }

    runPhase(delta) {
      this.speed = Math.min(47, this.speed + 58 * delta);
      this.x += this.speed * delta;
      const before = this.step;
      this.step += this.speed * delta * 0.115;
      if (Math.floor(before) !== Math.floor(this.step)) { sound.play('step1', { volume: 0.2, tone: Math.floor(this.step) }); if (this.x > PLANK.from) this.plankHop = 0; }
      if (this.x < PLANK.to + 2) return;
      this.place.say(PLANK.to - 6, 88, 'Where is the plank?');
      this.takeOff(0.2); // over the end, still running
    }

    flyPhase(delta) {
      const { flight } = this;
      const share = Math.min(1, this.since / flight.length);
      this.x = flight.x + (flight.to - flight.x) * share;
      this.y = flight.top + (FALL / 2) * (this.since - flight.upwards) ** 2;
      if (this.isHeld && this.since > 0.1) {
        const before = Math.floor(this.spin / 4);
        this.spin += (Math.min(this.since, flight.length) - Math.max(0.1, this.since - delta)) / QUARTER;
        const turns = Math.floor(this.spin / 4);
        if (turns > before) { sound.play('whoosh', { volume: 0.3, tone: turns * 3 }); note('pluck', 7 + turns * 4, { volume: 0.14, length: 0.3 }); }
      }
      if (this.since < flight.length) return;
      const quarter = Math.floor(this.spin) % 4;
      this.landing = quarter === 0 ? 'feet' : quarter === 2 ? 'dive' : 'flat';
      const turns = Math.min(3, Math.floor((this.spin + 0.5) / 4));
      const worth = 1 + this.power * 3 + [0, 2.6, 4.2, 5][turns] + { feet: 2, dive: 1.4, flat: 0.4 }[this.landing];
      this.numbers = [clamp(Math.round(worth - 1), 1, 10), clamp(Math.round(worth + 1.2), 3, 10), 11];
      this.shown = 0;
      this.enter('under');
      this.push(PILE.x, -170, 5);
      this.throwLeaves(PILE.x, 76, 70, 1);
      sound.play('treefall', { volume: 0.3, tone: 9 });
      sound.play('hush', { volume: 0.3 });
      this.place.say(PILE.x, 40, LANDINGS[this.landing][this.jump]);
    }

    underPhase(delta) {
      const start = this.landing === 'dive' ? 1.05 : 0.45;
      const digging = this.since - start;
      if (digging < 0) return;
      this.lump = PILE.x + Math.sin(digging * 6.4) * 17 * (1 - digging / 2);
      if (Math.floor(digging * 7) !== Math.floor((digging - delta) * 7)) { sound.play('scroll', { volume: 0.13, tone: Math.floor(digging * 7) - 2 }); this.throwLeaves(this.lump, 76, 3, 0.35); }
      if (digging < 1.15) return;
      this.lump = 0;
      this.enter('up');
      this.push(PILE.x, -120, 9);
      this.throwLeaves(PILE.x, 74, 80, 1.15);
      const [id, words] = this.finds[this.jump];
      this.met.push({ id, words, since: 0 });
      sound.play('chest', { volume: 0.3, tone: 4 });
      sound.play('cheer', { volume: 0.3 });
      [0, 4, 7, 12].forEach((tone, i) => note('pluck', tone, { volume: 0.13, delay: i * 0.06, length: 0.5 }));
    }

    upPhase(delta) {
      const now = this.since;
      const find = this.met.at(-1);
      if (now > 0.35 && !find.isHeard) { find.isHeard = true; this.place.say(this.jump === 2 ? PILE.x : this.findX(this.jump), this.jump === 2 ? 72 : 96, find.words, 'is-found'); }
      [0.7, 1.05, 1.5].forEach((moment, i) => {
        if (this.shown !== i || now < moment) return;
        this.shown += 1;
        sound.play('panel', { volume: 0.3, tone: i * 2 });
        if (i < 2) {
          this.points += this.numbers[i];
          this.place.count(this.points, this.numbers[i]);
          note('pipe', this.numbers[i], { volume: 0.14, length: 0.3 });
          return;
        }
        sound.play('squirrel', { volume: 0.4 });
        this.place.say(JUDGES[2].x + 4, 90, ELEVEN[this.jump]);
      });
      if (now < 2.9) return;
      if (this.jump === JUMPS - 1) {
        this.enter('end');
        this.isHeld = false;
        return;
      }
      this.enter('back');
      this.throwLeaves(PILE.x - 14, 80, 14, 0.6);
    }

    backPhase(delta) {
      this.x += (START - PILE.x) * (delta / 1.35);
      this.step += delta * 7;
      if (Math.floor(this.step) !== Math.floor(this.step - delta * 7)) sound.play('step1', { volume: 0.12, tone: Math.floor(this.step) });
      if (this.since > 0.7 && !this.isHigher) { this.isHigher = true; this.jump += 1; this.plankHop = 0; sound.play('roll', { volume: 0.3 }); sound.play('build', { volume: 0.25, tone: this.jump * 2 }); }
      if (this.since < 1.35) return;
      this.isHigher = false;
      this.x = START;
      this.enter('wait');
    }

    endPhase() {
      const step = (number, moment, act) => { if (this.finale < number && this.since > moment) { this.finale = number; act(); } };
      step(1, 0.1, () => { sound.play('fanfare', { volume: 0.32 }); sound.play('cheer', { volume: 0.4 }); this.throwLeaves(60, 20, 40, 1); this.throwLeaves(PILE.x, 70, 70, 1.2); this.push(PILE.x, -90, 6); });
      step(2, 1.1, () => { this.place.say(this.choice === 1 ? 66 : 74, 92, this.choice === 1 ? 'The cup is taken.' : 'His 11 does not count. Please do not tell him.', 'is-seldom'); sound.play('squirrel', { volume: 0.35, tone: 3 }); });
      if (this.since > 3.6) { this.place.done(this.points); }
    }

    // ---- the pile swings
    push(x, force, wide_) {
      this.speeds.forEach((_, i) => { const far = (PILE.x - PILE.columns + i * 2 + 1 - x) / 2; this.speeds[i] += force * Math.exp(-(far * far) / (wide_ * wide_)); });
    }

    updatePile(delta) {
      const { heights, speeds } = this;
      for (let left = delta; left > 0; left -= 1 / 90) {
        const part = Math.min(left, 1 / 90);
        for (let i = 0; i < heights.length; i += 1) {
          const lump = this.lump ? 7 * Math.exp(-(((PILE.x - PILE.columns + i * 2 + 1 - this.lump) / 8) ** 2)) : 0;
          speeds[i] += (-70 * (heights[i] - lump) - 5 * speeds[i] + 190 * ((heights[i - 1] ?? heights[i]) + (heights[i + 1] ?? heights[i]) - 2 * heights[i])) * part;
        }
        heights.forEach((_, i) => { heights[i] = clamp(heights[i] + speeds[i] * part, -BASE[i] * 0.72, 14); });
      }
    }

    findX(index) {
      return [PILE.x + 24, PILE.x - 22, PILE.x][index];
    }

    // ---- the picture
    draw() {
      const { painter, time, weather, phase } = this;
      const { bread } = this.place.game.levels;
      painter.stamp(this.view, 0, -CEILING_HEIGHT);
      this.fans.forEach((one) => drawFan(painter, bread, one, one.x, one.y, time, this.joy, { isFlipped: one.x > PILE.x }));
      painter.rect(0, -CEILING_HEIGHT, VIEW.width, 95, weather.haze);
      painter.stamp(this.tree, 0, -CEILING_HEIGHT);
      this.drawJudges();
      this.drawPlank();
      this.met.forEach((one, i) => this.drawFind(one, i));
      const isInside = phase === 'under' || phase === 'up' || phase === 'end';
      if (isInside) painter.within(0, -CEILING_HEIGHT, VIEW.width, PILE.base + CEILING_HEIGHT - 3, () => this.drawKingInside());
      this.drawPile();
      if (!isInside) this.drawKing();
      this.leaves.forEach(({ x, y, turn, color }) => { if (Math.sin(turn) > 0) painter.rect(x, y, 3, 2, color); else painter.rect(x, y, 2, 3, color); });
      drift(painter, time, { count: 20, colors: LEAVES, down: 10, aside: weather.aside ?? 5, sway: 7, seed: 5, bottom: 104 });
      feastKit.drawConfetti(painter, this.bits);
      this.place.drawSparks();
    }

    drawJudges() {
      const { painter, time, phase } = this;
      const isWatching = phase === 'fly' || phase === 'under';
      painter.stamp(wagon(), 19, DECK - 6);
      if (this.choice === 1) painter.stamp(cup(), 66, DECK - 14);
      JUDGES.forEach(({ id, x }, i) => {
        const hasBoard = (phase === 'up' || phase === 'end') && this.shown > i;
        const isSquirrel = i === 2;
        const isGlad = hasBoard && (isSquirrel || this.numbers[i] > 6);
        const hop = isSquirrel && (hasBoard || phase === 'fly') ? arch((time * 3) % 1) * 4 : 0;
        const inCup = isSquirrel && this.choice === 1 && this.finale > 0;
        const pose = { ...STANDING, headTurned: isWatching && i !== 2, smiling: isGlad, mouthOpen: isGlad && time % 0.8 < 0.4, eyesClosed: (time + i * 1.3) % 4 < BLINK_LENGTH };
        stampPerson(painter, personSprite(lookOf(id), pose, false, 1), inCup ? 75 : x, DECK + 2 - (inCup ? 9 : 0) - hop, { sink: 0.35 * (1 + Math.sin(time * 2 + i * 2)) });
        if (!hasBoard) return;
        const age = phase === 'end' ? 1 : clamp((this.since - [0.7, 1.05, 1.5][i]) / 0.28, 0, 1);
        painter.stamp(board(this.numbers[i]), x - 10 + (isSquirrel ? 3 : 0), 8 + (1 - overshoot(age)) * 26 - hop + Math.sin(time * 5 + i) * 0.7);
      });
      if (this.choice === 1 && this.finale > 0) painter.stamp(cup(), 66, DECK - 14);
    }

    drawPlank() {
      const { painter, time } = this;
      const hop = this.plankHop < 0.3 ? arch(this.plankHop / 0.3) * 1.5 : 0;
      if (this.choice === 2) { // a ship's bell, and he hits it with his crown
        const top = plankTop(PLANK.to, this.jump) - 38;
        painter.rect(PLANK.to + 5, top, 2, GROUND - top, wood[2]);
        painter.rect(PLANK.to + 5, top, 13, 2, wood[3]);
        painter.stamp(bell(), PLANK.to + 9 + Math.sin(time * 16) * 3 * this.bellSwing, top + 1);
      }
      painter.stamp(plank(this.jump), 0, -CEILING_HEIGHT + hop);
      if (this.phase === 'wait' && this.isOn) painter.faded(0.5 + 0.5 * Math.sin(time * 6), () => {
        const top = Math.round(plankTop(PLANK.to, this.jump)) - 9 + Math.sin(time * 6);
        [0, 1, 2].forEach((row) => painter.rect(PLANK.to - 4 + row, top + row, 5 - row * 2, 1, white[4]));
      });
    }

    drawFind(one, index) {
      const { painter, time } = this;
      if (this.phase === 'up' && index === this.met.length - 1) one.since = this.since;
      else one.since = 9;
      const isBig = index === 2;
      const rise = overshoot(Math.min(1, one.since / 0.45));
      const y = (isBig ? 97 : 99) + (1 - rise) * 46;
      const isAwake = one.since > 0.35;
      const pose = { ...STANDING, mouthOpen: isAwake && one.since < 1.9 && time % 0.4 < 0.22, eyesClosed: !isAwake || (time + index) % 3.7 < BLINK_LENGTH, smiling: true };
      painter.within(0, -CEILING_HEIGHT, VIEW.width, PILE.base + CEILING_HEIGHT - 3, () => stampPerson(painter, personSprite(lookOf(one.id), pose, index !== 1, 1), this.findX(index), y, { sink: 0.4 * (1 + Math.sin(time * 2.4 + index)) }));
    }

    drawKingInside() {
      const { painter, time, phase, landing } = this;
      const { gold: level } = this.place.game.levels;
      if (phase === 'under') {
        if (landing === 'dive' && this.since > 0.12) { // two royal legs
          if (this.since > 1.1) return;
          const parts = tumbling(king(level, { legs: Math.floor(time * 9) % 2 ? 'stride' : 'push', eyesClosed: true }, this.costumes), 2);
          painter.stamp(parts, PILE.x - TUMBLE / 2, 80 - TUMBLE / 2 + 9 + Math.max(0, this.since - 0.8) * 90);
        } else if (this.since < 0.4) painter.stamp(tumbling(king(level, { hands: [[8, 24], [40, 24]], mouthOpen: true }, this.costumes), Math.floor(this.spin) % 4), PILE.x - TUMBLE / 2, 78 - 16 - TUMBLE / 2 + this.since * 160);
        return;
      }
      const now = phase === 'end' ? 9 : this.since;
      const isRiding = this.jump === 2; // on somebody's shoulders
      const rise = overshoot(Math.min(1, now / 0.4));
      const y = (isRiding ? 59 : 91) + (1 - rise) * 52;
      const isUp = time % 0.8 < 0.4;
      const parts = king(level, { legs: 'stand', hands: now < 1.3 || phase === 'end' ? [[9, isUp ? 20 : 24], [40, isUp ? 23 : 19]] : [null, null], mouthOpen: now < 0.9 || (phase === 'end' && isUp), eyesClosed: time % 3.8 < BLINK_LENGTH }, this.costumes);
      const lift = phase === 'end' ? arch((time * 2.2) % 1) * 3 : 0;
      stampPerson(painter, parts, PILE.x, y, { lift });
      const top = y - 37 - lift; // a leaf stays on the crown
      painter.rect(PILE.x - 5, top, 5, 2, orange[3]);
      painter.rect(PILE.x - 4, top - 1, 3, 1, orange[4]);
      painter.rect(PILE.x, top + 1, 2, 1, brown[2]);
    }

    drawPile() {
      const { painter } = this;
      drawShadow(painter, PILE.x, PILE.base - 1, PILE.half + 3, 0.24);
      slices().forEach((slice, i) => {
        const high = Math.max(3, Math.round(BASE[i] + this.heights[i]));
        painter.within(PILE.x - PILE.columns + i * 2, 20, 2, PILE.base - 20 - (Math.abs(i - 15) > 13 ? 1 : 0), () => painter.stamp(slice, PILE.x - PILE.columns + i * 2, PILE.base - high));
      });
    }

    drawKing() {
      const { painter, time, phase } = this;
      const { gold: level } = this.place.game.levels;
      if (phase === 'fly') {
        const quarter = Math.floor(this.spin) % 4;
        const isTucked = this.isHeld && this.since > 0.1;
        const parts = king(level, { legs: isTucked ? 'reach' : 'stride', hands: isTucked ? [[17, 42], [31, 42]] : [[8, 22], [40, 20]], mouthOpen: !isTucked, eyesClosed: isTucked }, this.costumes);
        painter.stamp(tumbling(parts, quarter), this.x - TUMBLE / 2, this.y - 16 - TUMBLE / 2);
        if (isTucked) [0, 1, 2].forEach((i) => { const angle = -this.spin * 1.57 - i * 0.5; painter.faded(0.7 - i * 0.2, () => painter.rect(this.x + Math.cos(angle) * 21, this.y - 18 + Math.sin(angle) * 21, 2, 2, white[4])); });
        return;
      }
      const isBack = phase === 'back';
      const isRunning = phase === 'run' || isBack;
      const y = phase === 'run' ? plankTop(this.x, this.jump) + 1 : isBack && this.x > PILE.x - 34 ? GROUND - 8 * ((this.x - PILE.x + 34) / 34) : GROUND;
      const legs = isRunning ? ['stride', 'pass', 'push', 'pass'][Math.floor(this.step) % 4] : 'stand';
      const isReady = phase === 'wait' && this.isOn;
      const parts = king(level, { legs, hands: isRunning ? [null, null] : isReady ? [[15, 40 + Math.floor(time * 3) % 2], [35, 40 + Math.floor(time * 3 + 1) % 2]] : [null, null], eyesClosed: time % 3.9 < BLINK_LENGTH, mouthOpen: phase === 'run' && this.x > PLANK.from }, this.costumes, isBack);
      drawShadow(painter, this.x, y, 8, 0.28);
      stampPerson(painter, parts, this.x, y, { lift: isRunning ? Math.abs(Math.sin(this.step * Math.PI * 0.5)) * 2 : 0, sink: isReady ? 0.8 * (1 + Math.sin(time * 7)) : 0.4 * (1 + Math.sin(time * 2.4)) });
    }
  }

  return {
    title: 'The leaf jump', unit: 'point', goal: 36, key: 'wood', startLabel: 'Run up!',
    how: 'Hold to run and let go at the red end of the plank. Hold again in the air to turn over. Three jumps!',
    background: { forest: 0.25 }, sounds: ['squirrel', 'treefall', 'shipbell'],
    words: [
      '{count}! Even the strict judge has leaves in her wig now.',
      '{count}, and a leaf in the crown until Tuesday. The squirrel is still showing its 11.',
      '{count}. Nobody in the kingdom has ever found so many guests in one pile.',
    ],
    make: (place) => new LeafJump(place),
  };
})();

// ---- winter: the long sledge. Down the hill behind the castle at night. The castle stairs are icy, so guests come flying from
// everywhere: the shadow on the snow shows where. Under it the sledge catches them, and it grows a seat for each one.
FEAST_GAMES.winter = (() => {
  const { once, wide, sky, glow, goBy, tumbling, TUMBLE } = dreamKit;
  const { note, king, crowd, waveAt, drift } = feastKit;
  const { white, gold, orange, red, blue, purple, wood, brown, stone, leaf, black, rose } = PALETTE;
  const KING_X = 92;
  const SPEED = 54; // squares per second
  const SECONDS = 26;
  const SEAT = 7;
  const FULL = 10;
  const LANES = { top: 74, low: 103, edge: 62 };
  const SLOPE = 1 / 8; // the hill goes down to the right: one square in eight
  const TILE = { width: 208, top: 6, height: 240 };
  const FALLS = 1.55; // seconds in the air
  const NEAR = { catch: 10.5, bump: 7.5 };
  // An old carol about a good king and deep snow: every guest brings four beats of it.
  const CAROL = [[0, 0, 0, 2], [0, 0, -5], [-3, -5, -3, -1], [0, 0], [0, 0, 0, 2], [0, 0, -5], [-3, -5, -3, -1], [0, 0], [7, 5, 4, 2], [4, 2, 0], [-3, -5, -3, -1], [0, 0], [-5, -5, -3, -1], [0, 0, 2], [7, 5, 4, 2], [0, 5, 0]];
  const ABOARD = ['Is there room?', 'I only looked out of the door!', 'Who is driving?', 'Not the front seat!', 'I get off at the next stop.', 'Hold my hat!', 'I wanted to go UP the hill!', 'Is this the queue?', 'My feet are on time. I am not.', 'Ten! We are full!', 'I can sit on somebody.', 'Do not look down!', 'Mind my knees!', 'One more?'];
  const MISSED = ['I am fine!', 'I will walk.', 'Cold! Cold! Cold!', 'So this is snow.'];
  const BUMPS = ['He did not move!', 'Who turned off the moon?', 'Sorry, Sir Snow!', 'A bucket suits you!'];
  const WEATHER = [
    { sky: ['#0f1240', '#171c57', '#23307a', '#35509e', '#5578bd'], snow: 16 },
    { sky: ['#1d1440', '#33205f', '#553080', '#83489b', '#b96fae'], snow: 46 },
    { sky: ['#0c1a3a', '#12305a', '#1c5076', '#2f7b8c', '#66ad9f'], snow: 10, hasLights: true },
  ];
  const SNOW = ['#5f73b9', '#7d92d0', '#9fb3e6', '#c0d1f6', '#e3edff'];

  // ---- still things
  const drawSky = (weather) => wide(VIEW.width, (layer) => {
    sky(layer, weather.sky, { to: 74 });
    for (let i = 0; i < 90; i += 1) layer.dot(noiseAt(i, 1, 21) * VIEW.width, noiseAt(i, 2, 21) * 58 - CEILING_HEIGHT, ['#ffffff', '#aebdf0', '#7f92d8'][i % 3]);
    if (weather.hasLights) for (let x = 0; x < VIEW.width; x += 1) { // northern lights
      const low = 24 + waveAt(x, 208, [[1, 7, 1], [3, 3, 0]]);
      for (let y = 0; y < 20; y += 1) if (ditherAt(x, Math.floor(low - y)) < 0.62 - y / 30) layer.dot(x, low - y, y < 7 ? '#7df0b4' : y < 13 ? '#4fc6b0' : '#7a78d8');
    }
    glow(layer, 46, 14, 26, '#dfe6ff', 0.4);
    layer.blob(46, 14, 9, 9, ['#c8cde6', '#dfe2f2', '#f2f2f8', '#ffffff', '#ffffff'], 0.2);
    [[43, 11], [49, 16], [44, 18]].forEach(([x, y]) => layer.rect(x, y, 3, 2, '#c8cde6'));
  });
  const drawValley = (weather) => wide(312, (layer) => {
    [[mixColors(weather.sky[3], '#26306e', 0.5), 44, 6, 1], ['#2c3a7c', 56, 5, 4]].forEach(([color, base, high, start], row) => {
      for (let x = 0; x < 312; x += 1) {
        const top = Math.round(base - waveAt(x, 312, [[2 + row, high, start], [7, 1.4, 0]]));
        layer.rect(x, top, 1, VIEW.height - top, color);
        layer.rect(x, top, 1, 1 + (x % 3 === 0 ? 1 : 0), row ? '#6f84c8' : '#5268ae');
      }
    });
    layer.map(['.....r.........r....', '....rRr.......rRr...', '...rrRrr..r..rrRrr..', '....www..rRr..www...', '....wyw.rrRrr.wyw...', '....www..www..www...', '..w.www..wyw..www.w.', '..wwwwwwwwwwwwwwwww.', '..wwywwwywwwywwwyww.', '..wwwwwwwwwwwwwwwww.', '..wwwwywwkkkwwywwww.', '..wwwwwwwkkkwwwwwww.'], { r: '#6d3f86', R: '#9458a0', w: '#7076bd', y: gold[4], k: '#2a2658' }, 74, 28);
    for (let i = 0; i < 13; i += 1) { // houses with somebody at home
      const x = 118 + i * 14 + noiseAt(i, 1, 3) * 7;
      const y = 58 + noiseAt(i, 2, 3) * 7;
      layer.rect(x, y, 8, 6, '#3d3b7c');
      [0, 1, 2].forEach((row) => layer.rect(x - 1 + row, y - 1 - row, 10 - row * 2, 1, '#aebfee'));
      layer.rect(x + 2, y + 2, 2, 2, gold[4]);
      if (i % 2) layer.rect(x + 5, y + 2, 1, 2, gold[3]);
    }
  });

  const fir = (part, x, y, high) => {
    part.rect(x - 1, y - 3, 3, 4, brown[1]);
    for (let row = 0; row < high; row += 1) {
      const half = Math.round(1 + (row / high) * high * 0.36 + (row % 6) * 0.6);
      const isSnow = row % 6 < 2;
      part.rect(x - half, y - 3 - high + row, half * 2 + 1, 1, isSnow ? SNOW[3] : '#2c5a6a');
      part.rect(x + half - 2, y - 3 - high + row, 2, 1, isSnow ? SNOW[1] : '#1f4258');
    }
  };
  // One piece of the hill. It moves up and to the left, and the next one begins where it ends.
  const drawHill = () => {
    const layer = new PixelLayer(TILE.width, TILE.height);
    const line = (x) => LANES.edge - TILE.top + Math.floor((x - KING_X) * SLOPE);
    for (let x = 0; x < TILE.width; x += 1) {
      const top = line(x) + (noiseAt(x >> 3, 1, 14) > 0.5 ? 1 : 0);
      for (let y = top; y < TILE.height; y += 1) {
        const lane = y - line(x);
        const wave = Math.sin((x / TILE.width) * Math.PI * 6 + lane * 0.16) * 0.12 + Math.sin((x / TILE.width) * Math.PI * 4 - lane * 0.3) * 0.08;
        layer.dot(x, y, lane < 2 ? SNOW[4] : toneAt(SNOW, 0.62 + wave - lane * 0.002, x, y, 0.8));
        if (noiseAt(x, lane, 15) > 0.9965) layer.dot(x, y, '#ffffff');
      }
    }
    [40, 144].forEach((x) => { // light under the posts
      layer.context.globalCompositeOperation = 'source-atop';
      for (let y = -13; y <= 13; y += 1) for (let far = -34; far <= 34; far += 1) {
        const strength = 1 - Math.hypot(far / 34, y / 13);
        if (strength > 0 && ditherAt(x + far, y + 40) < strength * 1.3) layer.dot(x + far, line(x) + 12 + y + Math.floor(far * SLOPE), strength > 0.45 ? '#ffe9b8' : '#e8cdb8');
      }
      layer.context.globalCompositeOperation = 'source-over';
    });
    [[8, 24], [20, 16], [74, 17], [84, 27], [110, 14], [176, 20], [188, 28], [199, 15]].forEach(([x, high]) => layer.outlined((part) => fir(part, x, line(x) + 4, high)));
    [40, 144].forEach((x) => {
      glow(layer, x, line(x) - 19, 17, '#ffd98a', 0.55);
      layer.outlined((part) => {
        part.rect(x - 1, line(x) - 15, 2, 20, wood[2]);
        part.rect(x - 4, line(x) - 24, 8, 9, gold[3]);
        part.rect(x - 2, line(x) - 22, 4, 5, '#fff6cc');
        part.rect(x - 5, line(x) - 26, 10, 2, black[2]);
        part.rect(x - 4, line(x) - 15, 8, 1, black[2]);
      });
    });
    return layer;
  };

  // kind: 0 bucket | 1 tall hat | 2 a snowman with a crown, who thinks that he is somebody
  const snowman = once((kind) => outlinedThing(26, 34, (part) => {
    part.blob(13, 26, 9, 7, SNOW, 0.16);
    part.blob(13, 16, 6.6, 5.6, SNOW, 0.2);
    part.blob(13, 9, 4.6, 4.4, SNOW, 0.24);
    [[11, 8], [15, 8]].forEach(([x, y]) => part.rect(x, y, 1, 2, OUTLINE));
    part.rect(13, 10, 5, 2, orange[3]);
    [15, 18, 25].forEach((y) => part.rect(14, y, 2, 1, OUTLINE));
    part.rect(1, 13, 7, 1, brown[2]);
    part.rect(19, 12, 6, 1, brown[2]);
    if (kind === 0) { part.rect(9, 1, 9, 4, stone[3]); part.rect(8, 4, 11, 2, stone[2]); part.rect(9, 1, 3, 3, stone[4]); }
    if (kind === 1) { part.rect(8, 5, 11, 1, black[2]); part.rect(10, 0, 7, 5, black[2]); part.rect(10, 3, 7, 1, red[3]); }
    if (kind === 2) { part.map(['g..g..g', 'gg.g.gg', 'ggggggg', 'GgrGbgG'], { g: gold[3], G: gold[2], r: red[3], b: blue[3] }, 10, 2); part.rect(8, 13, 11, 2, red[3]); part.rect(8, 15, 3, 5, red[3]); }
  }));
  const bucket = once(() => outlinedThing(18, 14, (part) => { part.rect(3, 1, 12, 10, stone[3]); part.rect(3, 1, 3, 10, stone[4]); part.rect(12, 1, 3, 10, stone[2]); part.rect(1, 10, 16, 2, stone[2]); part.rect(6, 5, 1, 2, OUTLINE); }));
  const ramp = once(() => outlinedThing(34, 24, (part) => {
    for (let x = 0; x < 30; x += 1) { const high = (x / 29) ** 1.5 * 9; part.rect(1 + x, 10 - high + x * SLOPE, 1, 10 + high, x % 6 < 3 ? SNOW[3] : SNOW[2]); part.rect(1 + x, 10 - high + x * SLOPE, 1, 2, '#ffffff'); }
    part.rect(28, 5, 3, 18, SNOW[1]);
  }));
  // one seat of the sledge. part: 'nose' (in front of the king) | 'seat'
  const plank = once((part_) => outlinedThing(24, 14, (part) => {
    const width = part_ === 'nose' ? 14 : 9;
    part.rect(2, 3, width, 3, red[3]);
    part.rect(2, 3, width, 1, red[4]);
    part.rect(2, 9, width + (part_ === 'nose' ? 4 : 0), 2, gold[2]);
    part.rect(4, 6, 2, 3, wood[2]);
    if (part_ === 'nose') { part.rect(18, 7, 2, 3, gold[2]); part.rect(19, 3, 2, 5, gold[3]); part.rect(16, 2, 4, 2, gold[3]); part.rect(12, 6, 2, 3, wood[2]); }
  }));
  const paperLight = once((size) => outlinedThing(size + 4, size + 6, (part) => { part.rect(2, 1, size, size + 1, orange[3]); part.rect(3, 2, size - 2, size - 1, gold[3]); part.rect(size / 2 + 1, size - 1, 2, 2, '#fff8d8'); part.rect(size / 2 + 1, size + 2, 2, 1, wood[2]); }));
  const halo = once((radius) => { // two flat discs: many small lights with a dotted edge would only flicker
    const layer = new PixelLayer(radius * 2 + 2, radius * 2 + 2);
    [[1, 0.16], [0.68, 0.22]].forEach(([share, strength]) => { layer.context.globalAlpha = strength; layer.blob(radius + 1, radius + 1, radius * share, radius * share, Array(5).fill('#ffcf70')); });
    layer.context.globalAlpha = 1;
    return layer;
  });
  const mug = once(() => outlinedThing(9, 8, (part) => { part.rect(1, 1, 5, 6, orange[2]); part.rect(1, 1, 5, 1, '#fff2d0'); part.rect(6, 3, 2, 1, orange[2]); part.rect(7, 3, 1, 3, orange[2]); }));
  const musicNote = once((color) => outlinedThing(8, 9, (part) => part.map(['..kkk', '..k.k', '..k..', '.kk..', 'kkk..', 'kk...'], { k: color }, 1, 1)));
  const heap = once(() => outlinedThing(134, 62, (part) => {
    part.blob(67, 52, 64, 34, SNOW, 0.12);
    part.blob(34, 46, 26, 20, SNOW, 0.2);
    part.blob(98, 45, 28, 22, SNOW, 0.2);
    part.blob(67, 29, 29, 25, SNOW, 0.24);
  }));

  class SledgeRide {
    constructor(place) {
      this.place = place;
      this.painter = place.painter;
      this.skies = {};
    }

    begin(random, feast) {
      const turn = (feast.year - 1) % 3;
      this.choice = feast.choice;
      this.weather = WEATHER[turn];
      this.skies[turn] ??= { sky: drawSky(this.weather), valley: drawValley(this.weather) };
      this.view = this.skies[turn];
      this.hill ??= drawHill();
      const who = crowd(14, random, ['chilly-puddlefoot', 'fridolin-flurry']);
      let lane = 88;
      this.guests = who.map((one, i) => {
        lane = clamp(lane + (random() < 0.5 ? -1 : 1) * (9 + random() * 17), LANES.top + 2, LANES.low - 2);
        if (i === 0) lane = 82;
        return { ...one, lane, at: 2.6 + i * 1.62, state: 'falls', words: i };
      });
      this.things = this.guests.slice(1).map((one, i) => ({ kind: 'man', hat: Math.floor(random() * 2.99), at: one.at - 0.72, lane: clamp((one.lane + this.guests[i].lane) / 2 + (random() - 0.5) * 9, LANES.top, LANES.low) }));
      [[3, 0], [7, 0], [11, 0]].forEach(([index]) => { this.things[index].kind = 'ramp'; this.things[index].lane = clamp((this.guests[index].lane + this.guests[index + 1].lane) / 2, LANES.top + 6, LANES.low - 4); });
      this.alongHill = [...this.things, ...this.guests].sort((a, b) => a.lane - b.lane);
      Object.assign(this, {
        time: 0, at: 0, isOn: false, way: 0, lane: 88, wanted: 88, lift: 0, rise: 0, isFlying: false, path: [], seats: [], bucketFor: 0, shake: 0, puffs: [], endedAt: null, finale: 0, heads: 0, born: {}, jumps: -1, bumps: -1, beats: 0, isFull: false, hasArrows: false, isKeyed: false, isHeld: false, keys: { up: false, down: false }, tick: 0, bars: 0, words: 0, joy: 0.3, bits: [], notes: [],
      });
      for (let far = 120; far >= 0; far -= 4) this.path.push({ way: -far, lane: 88, lift: 0 });
    }

    go() {
      this.isOn = true;
      sound.play('whoosh', { volume: 0.3 });
      sound.play('cheer', { volume: 0.16 });
    }

    // A finger or the mouse shows where to. With one key: hold it to go down, let go to come up again.
    point(x, y) {
      if (y == null || (this.isKeyed && this.isHeld)) return;
      this.isKeyed = false;
      this.wanted = clamp(y + 12, LANES.top, LANES.low);
    }

    down(x, y) {
      this.isHeld = true;
      this.isKeyed = y === null || y === undefined;
      this.point(x, y);
    }

    up() {
      this.isHeld = false;
    }

    key(name) {
      if (!name.startsWith('Arrow')) return;
      const { keys, keyDown, pointerDown } = this.place;
      this.keys.up = keys.has('ArrowUp') || keys.has('ArrowLeft');
      this.keys.down = keys.has('ArrowDown') || keys.has('ArrowRight');
      this.isKeyed = keyDown && !pointerDown;
      this.hasArrows = true;
      if (!pointerDown) this.wanted = this.lane;
    }

    xOf(at) {
      return KING_X + (at - this.at) * SPEED;
    }

    yOf(x, lane) {
      return lane + (x - KING_X) * SLOPE;
    }

    // Where the sledge was, so many squares ago: every seat goes the same way as the king.
    behind(far) {
      const wanted = this.way - far;
      for (let i = this.path.length - 1; i > 0; i -= 1) {
        const after = this.path[i];
        const before = this.path[i - 1];
        if (before.way > wanted) continue;
        const share = after.way === before.way ? 0 : clamp((wanted - before.way) / (after.way - before.way), 0, 1);
        return { lane: before.lane + (after.lane - before.lane) * share, lift: before.lift + (after.lift - before.lift) * share };
      }
      return this.path[0];
    }

    seatOf(index) {
      const isOnTop = index >= FULL;
      const far = ((isOnTop ? index - FULL + 1 : index) + 1) * SEAT + 3;
      const { lane, lift } = this.behind(far);
      const x = KING_X - far;
      return { x, y: this.yOf(x, lane) - lift - (isOnTop ? 23 : 0) };
    }

    // ---- every frame
    update(delta) {
      this.time += delta;
      this.shake = Math.max(0, this.shake - delta);
      this.bucketFor = Math.max(0, this.bucketFor - delta);
      this.updatePuffs(delta);
      this.bits = feastKit.updateConfetti(this.bits, delta);
      this.notes = this.notes.filter((one) => { one.age += delta; return one.age < 2; });
      if (!this.isOn) return;
      if (this.endedAt !== null) {
        this.finish(delta);
        return;
      }
      this.at += delta;
      this.way += SPEED * delta;
      this.steer(delta);
      this.fly(delta);
      if (this.way - this.path.at(-1).way >= 1) this.path.push({ way: this.way, lane: this.lane, lift: this.lift });
      if (this.path.length > 200) this.path.splice(0, 80);
      this.ringBells(delta);
      this.things.forEach((thing) => this.meet(thing));
      this.guests.forEach((one) => this.watch(one, delta));
      if (this.at > SECONDS + 0.6) this.crash();
    }

    steer(delta) {
      if (this.hasArrows && (this.keys.up || this.keys.down)) this.wanted = clamp(this.lane + (this.keys.down ? 14 : -14), LANES.top, LANES.low);
      else if (this.isKeyed) this.wanted = this.isHeld ? LANES.low : LANES.top;
      const before = this.lane;
      this.lane += clamp((this.wanted - this.lane) * 7, -58, 58) * delta;
      this.lean = (this.lane - before) / Math.max(delta, 0.001);
      if (Math.abs(this.lean) > 22 && this.lift < 1 && Math.random() < delta * 26) this.puff(KING_X - 4, this.yOf(KING_X, this.lane), 1, 0.7);
      else if (this.lift < 1 && Math.random() < delta * 9) this.puff(KING_X - 8, this.yOf(KING_X, this.lane), 1, 0.4);
    }

    fly(delta) {
      if (!this.isFlying) return;
      this.rise -= 150 * delta;
      this.lift += this.rise * delta;
      if (this.lift > 0) return;
      this.lift = 0;
      this.isFlying = false;
      this.puff(KING_X, this.yOf(KING_X, this.lane), 12, 1);
      sound.play('sit', { volume: 0.25, tone: 3 });
    }

    ringBells(delta) {
      this.tick -= delta;
      if (this.tick > 0) return;
      this.tick += 0.31;
      this.beats = (this.beats ?? 0) + 1;
      note('pluck', this.beats % 2 ? 24 : 19, { volume: this.beats % 4 === 1 ? 0.045 : 0.026, length: 0.12 });
      if (this.choice === 2 && this.seats.length > 0 && this.beats % 3 === 0) {
        const seat = this.seatOf(Math.floor(noiseAt(this.beats, 1, 3) * this.seats.length));
        this.notes.push({ x: seat.x, y: seat.y - 36, age: 0, color: this.beats % 2 ? gold[3] : '#bfe0ff' });
      }
    }

    meet(thing) {
      if (thing.isDone || this.at < thing.at) return;
      thing.isDone = true;
      const far = Math.abs(thing.lane - this.lane);
      if (thing.kind === 'ramp') {
        if (far > 12 || this.isFlying) return;
        this.isFlying = true;
        this.rise = 78;
        this.lift = 0.1;
        sound.play('launch', { volume: 0.26, tone: 5 });
        this.place.say(KING_X, 30, ['Wheee!', 'His Majesty flies!', 'Look, no snow!'][Math.min(2, this.jumps = (this.jumps ?? -1) + 1)], 'is-seldom');
        return;
      }
      if (far > NEAR.bump || this.lift > 9) return;
      thing.isBroken = true;
      this.bucketFor = 1.9;
      this.shake = 0.35;
      this.puff(KING_X + 6, this.yOf(KING_X, thing.lane) - 12, 34, 1.5);
      sound.play('chopbad', { volume: 0.35 });
      sound.play('boot', { volume: 0.25, tone: -4 });
      this.place.say(KING_X + 14, 24, BUMPS[(this.bumps = (this.bumps ?? -1) + 1) % BUMPS.length]);
      const last = this.seats.pop();
      if (!last) return;
      const seat = this.seatOf(this.seats.length);
      Object.assign(last, { state: 'sticks', at: this.at + (seat.x - 8 - KING_X) / SPEED, lane: this.lane + 3, landed: this.time });
      this.alongHill.sort((a, b) => a.lane - b.lane);
      this.place.count(this.seats.length, -1);
    }

    watch(one, delta) {
      if (one.state === 'hops') {
        one.hop += delta;
        if (one.hop < 0.5) return;
        one.state = 'sits';
        return;
      }
      if (one.state !== 'falls' || this.at < one.at) return;
      const x = this.xOf(one.at);
      if (Math.abs(one.lane - this.lane) < NEAR.catch) {
        Object.assign(one, { state: 'hops', hop: 0, from: { x, y: this.yOf(x, one.lane) - this.lift - 24 } });
        this.seats.push(one);
        const count = this.seats.length;
        this.place.count(count, 1);
        CAROL[this.bars % CAROL.length].forEach((tone, i) => { note('pipe', tone, { volume: 0.15, delay: i * 0.2, length: 0.24 }); note('pluck', tone + 12, { volume: 0.07, delay: i * 0.2, length: 0.4 }); });
        this.bars += 1;
        sound.play('sit', { volume: 0.3, tone: Math.min(9, count) });
        this.place.scatter(KING_X, this.yOf(KING_X, this.lane) - 26, gold, 8, 0.8);
        if (count === FULL && !this.isFull) { this.isFull = true; sound.play('cheer', { volume: 0.35 }); sound.play('fanfare', { volume: 0.2 }); this.place.say(KING_X - 26, 26, ABOARD[9], 'is-seldom'); } else if (one.words % 2 === 0 && count !== FULL) this.place.say(KING_X - 18, 24, ABOARD[one.words === 9 ? 0 : one.words]);
        return;
      }
      Object.assign(one, { state: 'sticks', landed: this.time });
      this.puff(x, this.yOf(x, one.lane), 16, 1);
      sound.play('sit', { volume: 0.3, tone: -6 });
      this.place.say(x - 4, this.yOf(x, one.lane) - 34, MISSED[this.words % MISSED.length]);
      this.words += 1;
    }

    puff(x, y, count, force) {
      const most = wantsLessMotion.matches ? count / 4 : count;
      for (let i = 0; i < most; i += 1) this.puffs.push({ x: x + randomBetween(-5, 5) * force, y: y + randomBetween(-4, 2), speedX: randomBetween(-40, 16) * force, speedY: randomBetween(-46, -8) * force, size: 1 + (i % 3), color: SNOW[2 + (i % 3)] });
    }

    updatePuffs(delta) {
      this.puffs = this.puffs.filter((one) => { one.speedY += 120 * delta; one.x += (one.speedX - (this.endedAt === null && this.isOn ? SPEED * 0.5 : 0)) * delta; one.y += one.speedY * delta; one.life = (one.life ?? 0) + delta; return one.life < 0.75; });
    }

    // ---- the end: a very soft one
    crash() {
      this.endedAt = this.at;
      this.passengers = this.seats.slice(0, 12);
      this.spots = [...this.passengers, null].map((one, i) => ({ one, i, ...this.spotOf(i) })).sort((a, b) => a.row - b.row);
      this.crashed = 0;
      this.shake = 0.5;
      this.puff(KING_X - 4, 78, 90, 2.4);
      sound.play('treefall', { volume: 0.4, tone: 3 });
      sound.play('chest', { volume: 0.3, tone: -5 });
    }

    finish(delta) {
      this.crashed += delta;
      const now = this.crashed;
      const moment = (index) => 1.25 + index * (1.7 / (this.passengers.length + 1));
      if (this.heads <= this.passengers.length && now > moment(this.heads)) {
        const isKing = this.heads === this.passengers.length;
        note('pipe', [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21][this.heads], { volume: 0.14, length: 0.22 });
        sound.play('hop', { volume: 0.12, tone: this.heads });
        const spot = this.spotOf(this.heads);
        this.born[this.heads] = this.time;
        this.puff(spot.x, spot.y - 8, 6, 0.8);
        this.heads += 1;
        if (isKing) {
          sound.play('fanfare', { volume: 0.32 });
          sound.play('cheer', { volume: 0.42 });
          feastKit.confetti(this.bits, KING_X - 4, 20, 40);
          this.place.say(KING_X - 4, 21, this.passengers.length > 0 ? 'Again! Again!' : 'That was fast!', 'is-seldom');
          [0, 5, 0].forEach((tone, i) => note('low', tone, { volume: 0.2, delay: i * 0.4, length: 0.5 }));
        }
      }
      if (now > 5.2) this.place.done(this.seats.length);
    }

    // The heads that come out of the snow: two rows, the king on top.
    spotOf(index) {
      const count = this.passengers.length;
      const middle = KING_X - 4;
      if (index >= count) return { x: middle, y: 57, row: 0 };
      const row = index % 2;
      const [place, most] = [Math.floor(index / 2), Math.ceil((count - row) / 2)];
      const share = most < 2 ? (row ? 1 : 0) : place / (most - 1);
      const spread = row ? 50 : 36;
      let x = middle - spread + share * spread * 2;
      if (row === 0 && Math.abs(x - middle) < 10) x += x < middle ? -9 : 9;
      return { x, y: row ? 104 - (1 - Math.abs(share - 0.5) * 2) * 5 : 88 - (1 - Math.abs(share - 0.5) * 2) * 6, row: row + 1 };
    }

    // ---- the picture
    draw() {
      const { painter, time, weather, view } = this;
      painter.stamp(view.sky, 0, -CEILING_HEIGHT);
      this.drawLights(false);
      goBy(painter, view.valley, this.way * 0.12 + 40);
      this.drawLights(true);
      const jolt = this.shake > 0 && !wantsLessMotion.matches ? Math.sin(this.shake * 60) * this.shake * 5 : 0;
      const start = -(((this.way % TILE.width) + TILE.width) % TILE.width);
      for (let x = start; x < VIEW.width; x += TILE.width) painter.stamp(this.hill, x, TILE.top + x * SLOPE + jolt);
      this.drawTracks();
      if (this.endedAt === null) {
        for (const one of this.guests) if (one.state === 'falls') this.drawShade(one);
        let i = 0;
        while (i < this.alongHill.length && this.alongHill[i].lane <= this.lane) this.drawOnHill(this.alongHill[i++]);
        this.drawSledge();
        while (i < this.alongHill.length) this.drawOnHill(this.alongHill[i++]);
        for (const one of this.guests) if (one.state === 'falls') this.drawFalling(one);
        this.drawHeapAhead();
      } else this.drawHeap();
      this.puffs.forEach(({ x, y, size, color }) => painter.rect(x, y, size, size, color));
      this.notes.forEach(({ x, y, age, color }) => painter.faded(Math.min(1, 2 - age), () => painter.stamp(musicNote(color), x + Math.sin(age * 4) * 3, y - age * 13)));
      drift(painter, time, { count: weather.snow, colors: ['#ffffff', '#d9e4ff', '#b9c8f4'], down: 15, aside: this.isOn && this.endedAt === null ? -30 : -5, sway: 5, seed: 8 });
      feastKit.drawConfetti(painter, this.bits);
      this.place.drawSparks();
    }

    drawOnHill(one) {
      if (one.kind) this.drawThing(one);
      else if (one.state === 'sticks') this.drawStuck(one);
    }

    // Paper lanterns in the night sky: a hundred, or the seven that were left over.
    drawLights(isNear) {
      const { painter, time } = this;
      const count = this.choice === 1 ? (isNear ? 16 : 26) : isNear ? 3 : 4;
      const isParty = this.finale || this.endedAt !== null;
      for (let i = 0; i < count; i += 1) {
        const seed = isNear ? 31 : 32;
        const high = 92;
        const y = 78 - ((noiseAt(i, 1, seed) * high + time * (isNear ? 3.4 : 2) * (isParty ? 1.8 : 1)) % high);
        const x = (((noiseAt(i, 2, seed) * 236 - this.way * (isNear ? 0.14 : 0.07) + Math.sin(time * 0.8 + i) * 2) % 236) + 236) % 236 - 14;
        const size = isNear ? 6 : 4;
        painter.stamp(halo(isNear ? 9 : 6), x - (isNear ? 9 : 6) + size / 2 + 1, y - (isNear ? 9 : 6) + size / 2 + 1);
        painter.stamp(paperLight(size), x, y);
      }
    }

    drawTracks() {
      if (this.endedAt !== null) return;
      const { painter } = this;
      for (let far = 6; far < 104; far += 3) {
        const { lane, lift } = this.behind(far);
        if (lift > 0.4) continue;
        const x = KING_X - far;
        painter.rect(x, this.yOf(x, lane) + 1, 3, 1, SNOW[1]);
        painter.rect(x, this.yOf(x, lane) - 3, 3, 1, SNOW[1]);
      }
    }

    drawThing(thing) {
      const x = this.xOf(thing.at) + (thing.kind === 'ramp' ? 2 : 4);
      if (x < -30 || x > VIEW.width + 30) return;
      const { painter, time } = this;
      const y = this.yOf(x, thing.lane);
      if (thing.kind === 'ramp') {
        painter.stamp(ramp(), x - 29, y - 19);
        return;
      }
      if (thing.isBroken) { // what is left of him
        painter.rect(x - 8, y - 3, 16, 4, SNOW[4]);
        painter.rect(x - 5, y - 5, 9, 2, SNOW[4]);
        painter.rect(x + 1, y - 7, 5, 2, orange[3]);
        return;
      }
      drawShadow(painter, x, y + 1, 9, 0.24);
      painter.stamp(snowman(thing.hat), x - 13, y - 32 + (Math.abs(this.xOf(thing.at) - KING_X) < 26 ? Math.sin(time * 30) * 0.6 : 0));
    }

    // Where somebody will come down. The ring gets narrow.
    drawShade(one) {
      const left = one.at - this.at;
      if (left > FALLS + 0.5) return;
      const { painter } = this;
      const x = this.xOf(one.at);
      const y = this.yOf(x, one.lane);
      const share = clamp(1 - left / FALLS, 0, 1);
      drawShadow(painter, x, y, 5 + share * 5, 0.2 + share * 0.26);
      const half = 20 - share * 10;
      painter.faded(0.9, () => [-1, 1].forEach((side) => { painter.rect(x + side * half - 1, y - 2, 2, 4, '#ffffff'); painter.rect(x + side * (half - 2) - 1, y - 3, 3, 1, '#ffffff'); painter.rect(x + side * (half - 2) - 1, y + 2, 3, 1, '#ffffff'); }));
    }

    drawFalling(one) {
      const left = one.at - this.at;
      if (left > FALLS) return;
      const { painter, time } = this;
      const x = this.xOf(one.at);
      const y = this.yOf(x, one.lane) - 24 - left * 78;
      const pose = { ...STANDING, legs: Math.floor(time * 10 + one.beat * 4) % 2 ? 'stride' : 'push', mouthOpen: true };
      const parts = personSprite(one.look, pose, false, this.place.game.levels.bread);
      stampPerson(painter, parts, x, y + 12, { sink: 0 });
      [-7, 0, 7].forEach((aside, i) => painter.rect(x + aside, y - 30 - ((time * 40 + i * 5) % 9), 1, 5, 'rgba(255, 255, 255, 0.6)'));
    }

    drawStuck(one) {
      const { painter, time } = this;
      const x = this.xOf(one.at);
      if (x < -20) return;
      const y = this.yOf(x, one.lane);
      const parts = personSprite(one.look, { ...STANDING, legs: Math.floor(time * 8 + one.beat * 5) % 2 ? 'stride' : 'push' }, false, 1);
      this.upsideDown ??= new Map();
      const key = `${one.id}${Math.floor(time * 8 + one.beat * 5) % 2}`;
      if (!this.upsideDown.has(key)) this.upsideDown.set(key, tumbling({ legs: parts.legs, body: parts.body }, 2));
      painter.within(0, -CEILING_HEIGHT, VIEW.width, y + CEILING_HEIGHT, () => painter.stamp(this.upsideDown.get(key), x - TUMBLE / 2, y - TUMBLE / 2 + 1));
      painter.rect(x - 9, y - 2, 18, 3, SNOW[4]);
      painter.rect(x - 6, y - 4, 12, 2, SNOW[4]);
    }

    drawSledge() {
      const { painter, time } = this;
      const { gold: level, bread } = this.place.game.levels;
      const tail = Math.min(FULL, this.seats.length);
      for (let i = tail - 1; i >= 0; i -= 1) {
        const seat = this.seatOf(i);
        const above = this.seats[i + FULL - 1] && i >= 1 ? i + FULL - 1 : null; // the eleventh sits on the second
        drawShadow(painter, seat.x, seat.y + this.behind(KING_X - seat.x).lift + 1, 6, 0.2);
        this.drawSeat(i, seat, bread);
        painter.stamp(plank('seat'), seat.x - 7, seat.y - 8);
        if (above !== null) this.drawSeat(above, this.seatOf(above), bread);
      }
      const y = this.yOf(KING_X, this.lane) - this.lift;
      drawShadow(painter, KING_X + 2, y + this.lift + 1, 10, 0.26);
      const isScared = this.bucketFor > 0;
      const isGlad = this.isFlying || this.seats.length >= FULL;
      const hasMug = this.choice === 2;
      const hands = this.isFlying ? [[9, 21], [40, 20]] : hasMug ? [[33, 38], [37, 32]] : [[32, 38], [36, 37]];
      const parts = king(level, { legs: 'stand', hands, mouthOpen: isScared || (isGlad && time % 0.7 < 0.45), eyesClosed: time % 3.9 < BLINK_LENGTH }, ['earmuffs', 'scarf']);
      painter.within(0, -CEILING_HEIGHT, VIEW.width, y + CEILING_HEIGHT - 4, () => stampPerson(painter, parts, KING_X, y + 6, { sink: 0.5 * Math.sin(time * 11) }));
      if (hasMug && !this.isFlying) {
        painter.stamp(mug(), KING_X + 10, y - 15);
        for (let i = 0; i < 3; i += 1) { const age = (time * 0.9 + i / 3) % 1; painter.faded(0.6 * (1 - age), () => painter.rect(KING_X + 12 - age * 9, y - 17 - age * 9, 2, 2, '#ffffff')); }
      }
      if (isScared) painter.stamp(bucket(), KING_X - 9, y - 29 - (this.bucketFor < 0.25 ? (0.25 - this.bucketFor) * 90 : 0));
      painter.stamp(plank('nose'), KING_X - 8, y - 8);
    }

    drawSeat(index, { x, y }, bread) {
      const { painter, time } = this;
      const one = this.seats[index];
      const isTop = index >= FULL;
      const isUp = this.isFlying || (this.choice === 2 && (this.beats ?? 0) % 2 === index % 2);
      const parts = personSprite(one.look, { ...STANDING, smiling: true, mouthOpen: isUp, eyesClosed: (time + one.beat * 5) % 3.7 < BLINK_LENGTH }, false, bread);
      let [atX, atY] = [x, y + 6];
      if (one.state === 'hops') {
        const share = Math.min(1, one.hop / 0.5);
        atX = one.from.x + (x - one.from.x) * share;
        atY = one.from.y + 24 + (y + 6 - one.from.y - 24) * share - arch(share) * 22;
      }
      painter.within(0, -CEILING_HEIGHT, VIEW.width, (one.state === 'hops' || isTop ? VIEW.height : y - 4) + CEILING_HEIGHT, () => stampPerson(painter, parts, atX, atY, { sink: 0.5 * Math.sin(time * 11 + index) }));
      if (this.choice === 1 && one.state !== 'hops') { // everybody has a light
        painter.stamp(halo(6), atX - 1, atY - 24);
        painter.stamp(paperLight(4), atX + 2, atY - 21 + Math.sin(time * 6 + index) * 0.6);
      }
    }

    drawHeapAhead() {
      const x = this.xOf(SECONDS + 0.6) - 4;
      if (x < VIEW.width + 70) this.painter.stamp(heap(), x - 34, this.yOf(x, 112) - 60);
    }

    drawHeap() {
      const { painter, time, crashed } = this;
      const { gold: level, bread } = this.place.game.levels;
      const middle = KING_X - 4;
      const push = crashed < 0.4 ? arch(crashed / 0.4) * 4 : 0;
      const legsAt = (x, y, index) => { // before the heads come: only boots
        const isKick = Math.floor(time * 9 + index) % 2;
        painter.rect(x - 4, y - 9 - isKick * 2, 3, 9 + isKick * 2, blue[2]);
        painter.rect(x + 2, y - 11 + isKick * 2, 3, 11 - isKick * 2, blue[2]);
        painter.rect(x - 5, y - 12 - isKick * 2, 5, 3, brown[2]);
        painter.rect(x + 1, y - 14 + isKick * 2, 5, 3, brown[2]);
      };
      painter.stamp(heap(), middle - 67, 46 + push);
      this.spots.forEach(({ one, i, x, y }) => {
        if (this.heads <= i) {
          legsAt(x, y - 4 + push, i);
          painter.rect(x - 8, y - 5 + push, 16, 3, SNOW[4]);
          return;
        }
        const rise = overshoot(Math.min(1, (this.time - this.born[i]) / 0.3));
        const hop = (one ? 1 : 1.6) * arch((time * 1.8 + i * 0.37) % 1) * (this.heads > this.passengers.length ? 2 : 0);
        const isUp = (time * 1.8 + i * 0.37) % 1 < 0.6;
        const feet = y + (one ? 8 : 12) + (1 - rise) * 26 - hop;
        painter.within(0, -CEILING_HEIGHT, VIEW.width, y + CEILING_HEIGHT - 3, () => {
          if (one) stampPerson(painter, personSprite(one.look, { ...STANDING, smiling: true, mouthOpen: isUp, eyesClosed: (time + i) % 3.7 < BLINK_LENGTH }, x > middle, bread), x, feet);
          else stampPerson(painter, king(level, { hands: [[9, isUp ? 20 : 24], [40, isUp ? 23 : 19]], mouthOpen: isUp, eyesClosed: time % 4 < BLINK_LENGTH }, ['earmuffs', 'scarf']), x, feet);
        });
        painter.rect(x - 9, y - 4, 18, 4, SNOW[4]);
        painter.rect(x - 7, y - 5, 5, 1, SNOW[4]);
        painter.rect(x + 1, y, 9, 1, SNOW[3]);
        if (one && this.choice === 1) { painter.stamp(halo(6), x + 2, feet - 26); painter.stamp(paperLight(4), x + 5, feet - 23); }
      });
    }
  }

  return {
    title: 'The long sledge', unit: 'guest', goal: 10, key: 'gold', startLabel: 'Push!',
    how: 'The castle stairs are icy, and the guests come flying! Steer up and down: catch them on the sledge, and mind the snowmen.',
    background: { forest: 0.12 }, sounds: ['treefall'],
    words: [
      '{count} on one sledge! The snowmen have asked for a quieter hill.',
      '{count} on the sledge, and snow in every boot.',
      '{count} came down with you. The others say that walking is nice too.',
    ],
    make: (place) => new SledgeRide(place),
  };
})();

// ---- what he brings home: it stands on a small shelf in the hall until the next feast, see life/seasons.js
{
  const { once } = dreamKit;
  const { white, gold, orange, red, wood, leaf, stone, brown, purple } = PALETTE;
  const shelf = once(() => outlinedThing(19, 7, (part) => { part.rect(1, 1, 17, 2, wood[4]); part.rect(1, 2, 17, 1, wood[2]); part.rect(4, 3, 2, 3, wood[3]); part.rect(13, 3, 2, 3, wood[3]); }));
  const egg = once((isOpen) => outlinedThing(15, 20, (part) => {
    part.blob(7.5, 8.5, 5.2, 6.4, ['#c9a77c', '#e4cba0', '#f3e2c0', '#fbf2dc', '#ffffff'], 0.16);
    [[5, 6], [9, 5], [7, 10], [10, 9], [4, 10]].forEach(([x, y]) => part.dot(x, y, brown[3]));
    if (isOpen) { // somebody looks out
      part.rect(3, 4, 9, 4, OUTLINE);
      [3, 6, 9].forEach((x) => part.rect(x, 7, 2, 1, '#fbf2dc'));
      part.rect(5, 4, 5, 4, gold[4]);
      part.rect(6, 5, 1, 2, OUTLINE);
      part.rect(9, 5, 1, 2, OUTLINE);
      part.rect(7, 7, 2, 1, orange[2]);
    }
    part.map(['bbbbbbbbb', '.bBbbbbb.', '...bbb...', '..bbbbb..'], { b: '#5b7fd0', B: '#9dbcf2' }, 3, 14);
  }));
  const ring = once(() => outlinedThing(17, 19, (part) => {
    for (let y = 0; y < 15; y += 1) for (let x = 0; x < 15; x += 1) {
      const far = Math.hypot(x - 7, y - 7);
      if (far > 7.3 || far < 3.4) continue;
      const isRed = Math.floor(((Math.atan2(y - 7, x - 7) + Math.PI) / (Math.PI * 2)) * 8) % 2;
      part.dot(x + 1, y + 3, isRed ? red[y < 6 ? 3 : 2] : white[y < 6 ? 4 : 2]);
    }
    part.rect(8, 9, 1, 7, leaf[2]);
    part.map(['.r.', 'ryr', '.r.'], { r: red[3], y: gold[3] }, 7, 7); // the crocodile's flower
  }));
  const eleven = once(() => outlinedThing(17, 19, (part) => {
    part.rect(7, 13, 2, 5, wood[3]);
    part.rect(1, 1, 15, 12, white[4]);
    part.rect(1, 12, 15, 1, white[2]);
    [2, 9].forEach((x) => { part.rect(x + 2, 3, 2, 8, orange[2]); part.rect(x + 1, 4, 1, 2, orange[2]); part.rect(x + 1, 10, 4, 1, orange[2]); });
    part.map(['.bb.', 'bbbb', '.oo.', '.oo.'], { b: brown[2], o: orange[3] }, 11, 14); // an acorn, for the next judge
  }));
  const globe = once(() => outlinedThing(17, 19, (part) => {
    part.blob(8.5, 7.5, 7, 7, ['#1c2560', '#22307a', '#2c3f92', '#3a55ac', '#4d6fc6'], 0);
    part.rect(3, 10, 12, 3, '#dfe9ff');
    part.rect(5, 13, 8, 1, '#a9bdea');
    part.rect(5, 9, 6, 1, red[3]);
    part.rect(5, 11, 7, 1, gold[3]);
    part.rect(9, 7, 2, 2, red[2]); // the king
    part.rect(9, 5, 2, 2, '#f2b98c');
    part.rect(9, 4, 2, 1, gold[3]);
    part.rect(7, 7, 1, 2, purple[3]);
    part.rect(5, 7, 1, 2, leaf[3]);
    part.rect(4, 3, 2, 1, '#a9c4f6');
    part.rect(3, 14, 11, 3, wood[3]);
    part.rect(3, 14, 11, 1, wood[4]);
  }));
  const standing = (layer) => (painter, x, bottom) => painter.stamp(layer(), x - 8, bottom - 18);
  const things = {
    spring: { name: 'An egg with somebody in it', draw: (painter, x, bottom, time) => painter.stamp(egg(time % 7 > 3.6 && time % 7 < 5.8), x - 7, bottom - 19) },
    summer: { name: 'The ring of the moat race', draw: standing(ring) },
    autumn: { name: 'The eleven of the squirrel', draw: standing(eleven) },
    winter: {
      name: 'A very small sledge ride',
      draw: (painter, x, bottom, time) => {
        standing(globe)(painter, x, bottom);
        for (let i = 0; i < 5; i += 1) {
          const age = (time * 0.35 + i / 5) % 1;
          const left = Math.sin(i * 2.4 + age * 3) * 4.4;
          painter.rect(x + left, bottom - 15 + age * 8, 1, 1, '#ffffff');
        }
      },
    },
  };
  Object.entries(things).forEach(([season, { name, draw }]) => {
    FEAST_GAMES[season].thing = { name, draw: (painter, x, bottom, time) => { painter.stamp(shelf(), x - 9, bottom - 1); draw(painter, x, bottom, wantsLessMotion.matches ? 0 : time); } };
  });
}
