// The royal ball: every week the hall is cleared, the lamps go down, and the king dances to the tune that he wrote in the
// music room. Light squares run over the floor to his feet and fall from the ball above him. When one arrives, he steps on it.
//   RoyalBall   when there is a ball, who comes, what stays of it (kingdom.part('ball'))
//   lightsOf    which light comes when: it follows the tune. High notes fall from above, the others go left when the tune
//               goes down and right when it goes up
//   BallScore   the score of the music room, with feet and hands that clap
//   STYLES      how everybody dances. Each is a function of the beat, so all of them land exactly on it
//   BallRoom    the evening itself
// What happens on the beat happens at the moment when the beat is heard, by the clock of the loudspeaker, see Score.
Object.assign(PLACES, { ball: { title: 'The royal ball', isDream: true, light: { x: 104, y: 60 } } });
Object.assign(BACKGROUND, { ball: { hall: 0.06 } });
{
  const { TEMPOS, OLD_SONGS, LAST_CHORD, NOTES, DRAW, Score, Band, heardAt, readTune, titleOf, listenerOf, drawn, osc, knob, filter, strike, hiss, clapping } = musicKit;
  const P = PALETTE;
  const WHITE = '#ffffff';
  const FIRST_BALL = 7; // the day
  const DANCES = [{ steps: 2, beats: 64 }, { steps: 2, beats: 96 }, { steps: 4, beats: 64 }]; // for each tempo: steps of a beat, and how long it is: about 40 seconds
  const COUNT_IN = 4; // beats
  const LEAD = 4; // beats that a light can be seen before it arrives
  const HIT = { early: 0.24, perfect: 0.1, good: 0.19, late: 0.34 }; // seconds around the beat. A king may be late
  const STAGES = [3, 7, 11, 16]; // so many in a row: the guard joins, the monster looks in, the throne hops, everybody jumps
  const REWARD = { least: 4, more: 8 };
  const TILE = { width: 14, height: 7, top: 90, count: 12 }; // the dance floor has three rows of them, the king stands on the middle one
  const FLOOR_LINE = TILE.top + TILE.height * 2 - 1; // his feet
  const GUEST_LINE = 89;
  const BALL_Y = 25;
  const PICTURES_KEPT = 8;
  const OPPOSITE = { left: 'right', right: 'left' };
  const LANE = { left: P.blue, right: P.orange, up: P.gold };
  const turnOf = (beat) => beat - Math.floor(beat);
  const evenOf = (value, size) => ((value % size) + size) % size;
  const PHONE = window.matchMedia('(max-aspect-ratio: 1/1)');

  // ---- what comes to his feet. The first ones are slow, one of each kind.
  const PATTERNS = [[0, 4], [0, 2, 4, 6], [0, 2, 4, 5, 6], [0, 1, 2, 4, 6], [0, 2, 3, 4, 6, 7], [0, 1, 2, 4, 5, 6]]; // beats of a phrase of eight
  function lightsOf(tempo, tune) {
    const { steps, beats } = DANCES[tempo];
    const rowAt = (beat) => {
      for (let step = 0; step < steps; step += 1) {
        const [highest] = tune[(beat * steps + step) % tune.length];
        if (highest) return highest.row;
      }
      return null;
    };
    const lights = [];
    let row = 4;
    for (let phrase = 0; phrase < beats / 8; phrase += 1) {
      const level = Math.min(PATTERNS.length - 1, Math.floor((phrase / (beats / 8)) * PATTERNS.length + (phrase > 0 ? 0.4 : 0)));
      PATTERNS[level].forEach((at) => {
        const beat = phrase * 8 + at;
        if (beat === 0) return;
        const next = rowAt(beat);
        const [one, two] = [lights.at(-1)?.way, lights.at(-2)?.way];
        let way = next === null || next === row ? OPPOSITE[one] ?? 'left' : next > row ? 'left' : 'right';
        if (next !== null && next <= 2 && one !== 'up') way = 'up';
        if (way === one && way === two) way = OPPOSITE[way] ?? 'left';
        if (lights.length < 3) way = ['left', 'right', 'up'][lights.length];
        if (next !== null) row = next;
        lights.push({ beat, way });
      });
    }
    lights.push({ beat: beats, way: 'up' });
    return lights;
  }

  // ---- the words
  const RULES = 'Step on every light when it arrives: left, right, or up for a jump. Tap that side of the picture, or use the arrow keys.';
  const RULES_SHORT = 'Left, right and up: catch every light when it arrives. The whole hall dances with you.';
  const WORDS = { perfect: 'Perfect!', good: 'Good!', royal: 'Royal!' };
  const ROYAL_WHY = 'Royal! The others were early.';
  const WRONG = ['Your other left!', 'So close, wrong shoe!', 'That was a new step!'];
  const STAGE_WORDS = ['The guard dances!', 'Hello, moat monster!', 'The throne hops!', 'EVERYBODY JUMPS!'];
  const STAY = [
    (names, people) => `${names} liked it so much that ${people} want to stay for good.`,
    (names, people) => `Nobody wants to go home. ${names} asked for a house here, and so ${people} stay.`,
    (names, people) => `${names} danced holes into their socks. Now ${people} stay, with new socks.`,
  ];
  const nameIn = (list, day) => list[day % list.length];
  // The new name of the king. The first one that fits.
  const NAMES = [
    [({ presses }) => presses === 0, ['Your Left Foot']],
    [({ share }) => share >= 0.95, ['The Miracle in Slippers']],
    [({ late, hits }) => hits > 5 && late > hits * 0.45, ['His Royal Lateness']],
    [({ share }) => share >= 0.8, ['The Heel of Justice', 'The Lightning Ankle']],
    [({ left, right }) => left > 3 && left > right * 2, ['Lord of the Left']],
    [({ left, right }) => right > 3 && right > left * 2, ['The King Who Is Always Right']],
    [({ share }) => share >= 0.55, ['The Knees of the Kingdom', 'Count One-Two-Three']],
    [({ share }) => share >= 0.3, ['The Duke of Elbows', 'The Proud Big Toe']],
    [() => true, ['The Careful Shoe', 'The Royal Wobble']],
  ];

  // ---- when there is a ball, and what stays of it
  const GUEST = { name: '', look: maybe({}) };
  const RUN = { day: wholeFrom(1), lights: wholeFrom(1), hits: wholeFrom(0), late: wholeFrom(0), left: wholeFrom(0), right: wholeFrom(0), presses: wholeFrom(0), best: wholeFrom(0), stage: wholeFrom(0, 4), pose: '', song: '', guests: [GUEST] };
  const PICTURE = { day: wholeFrom(1), title: '', song: '', hits: wholeFrom(0), lights: wholeFrom(1), stage: wholeFrom(0, 4), pose: '', guests: [GUEST] };

  class RoyalBall {
    constructor() {
      this.example = { nextOn: wholeFrom(1), doneOn: wholeFrom(0), count: wholeFrom(0), news: false, song: wholeFrom(0, 9), today: maybe({ day: wholeFrom(1), guests: [GUEST] }), running: maybe(RUN), pictures: [PICTURE] };
      this.nextOn = FIRST_BALL;
      this.doneOn = 0; // the day of the last ball
      this.count = 0;
      this.news = false; // a picture in the book that nobody has seen yet
      this.song = 0; // which of the tunes he took last time
      this.today = undefined; // who was in the hall today
      this.running = undefined; // while they dance, so that nothing is lost when the page is closed
      this.pictures = [];
      this.isOpen = false; // the night waits as long, see windowQueue
      this.time = 0;
    }

    start() {
      if (this.running && (this.running.day !== kingdom.day || !this.isTonight() || kingdom.game.state !== 'evening')) this.running = undefined;
      kingsBook.addPage({ id: 'balls', title: 'Balls', order: 7, isShown: () => this.pictures.length > 0, hasNews: () => this.news, show: (page) => this.showPage(page) });
      if (kingdom.game.state === 'evening' && (!kingdom.told || kingdom.told.evening === kingdom.day)) this.invite();
    }

    isTonight(day = kingdom.day) {
      return court.rank >= SUPPERS_FROM_RANK && day >= this.nextOn && this.doneOn !== day;
    }

    morning(day) {
      this.today = { day, guests: [] };
      const last = this.pictures.at(-1);
      if (last?.day === day - 1) kingdom.places.announce(`The whole town calls you "${last.title}" now.`);
      if (this.isTonight(day)) kingdom.places.announce(this.count === 0 ? 'Tonight is the first royal ball! Somebody hangs up a helmet.' : 'Tonight is the royal ball! The goose is already warming up.');
    }

    answered({ name, look }) {
      const { day } = kingdom;
      if (this.today?.day !== day) this.today = { day, guests: [] };
      const { guests } = this.today;
      if (!name || !look || guests.some((guest) => guest.name === name)) return;
      if (lookOf({ name })) guests.push({ name });
      else if (!look.id && Object.values(look).every((value) => typeof value !== 'function')) guests.push({ name, look }); // plain words and colours can be saved
    }

    evening(day) {
      if (!this.isTonight(day)) return;
      kingdom.storybook.news.push('The hall is swept, the lamps are low: tonight is the royal ball.');
      this.invite();
    }

    invite() {
      if (this.isTonight()) windowQueue.add('evening', () => this.open());
    }

    open() {
      if (!this.isTonight()) return null;
      this.isOpen = true;
      kingdom.places.go('ball');
      return this;
    }

    // The tunes for tonight: his own ones, and one that everybody at court knows.
    get songs() {
      const music = kingdom.part('music');
      const old = OLD_SONGS[this.count === 0 ? 2 : Math.floor(noiseAt(kingdom.day, 3, 7) * 3)]; // the first ball has a slow one
      const own = music?.isOpen ? music.sheets.filter(({ notes }) => readTune(notes).count > 0) : [];
      const isNew = (sheet) => !OLD_SONGS.some(({ notes }) => notes === sheet.notes);
      return [...own.filter(isNew).map((sheet) => ({ ...sheet, isOwn: true })), old, ...own.filter((sheet) => !isNew(sheet) && sheet.notes !== old.notes)];
    }

    // Those of today first, then others who know the king. Nobody who needs half of the hall for himself.
    guestsFor(count) {
      const today = this.today?.day === kingdom.day ? this.today.guests : [];
      const known = Object.entries(kingdom.part('chronicle')?.people ?? {}).filter(([, { yes }]) => yes > 0).map(([id]) => listenerOf(id)?.name).filter(Boolean);
      const others = [...known, ...CAST.filter(({ look }) => !look.animal).map(({ name }) => name)].map((name, i) => ({ name, order: noiseAt(i, kingdom.day, 12) + (i < known.length ? 0 : 1) }));
      const taken = [];
      [...today, ...others.sort((a, b) => a.order - b.order)].forEach(({ name, look }) => {
        const guest = look ? { name, look } : { name };
        const looks = lookOf(guest);
        if (taken.length >= count || !looks || name === 'Gregory Honk' || looks.id === 'saga-cuthbert' || taken.some((other) => other.name === name)) return;
        const { front, back } = figureOf(looks);
        if (front + back <= 27) taken.push(guest);
      });
      return taken;
    }

    // Everything counts at once, also when the page was closed in the middle.
    finish() {
      const { running: run } = this;
      const { day } = kingdom;
      const share = run.hits / run.lights;
      const title = nameIn(NAMES.find(([fits_]) => fits_({ ...run, share }))[1], this.count);
      const total = REWARD.least + Math.round(REWARD.more * share);
      const people = Math.round(total * 0.7);
      this.doneOn = day;
      this.nextOn = day + (noiseAt(day, 5, 7) > 0.5 ? 8 : 7);
      this.count += 1;
      this.news = true;
      this.running = undefined;
      const picture = { day, title, song: run.song, hits: run.hits, lights: run.lights, stage: run.stage, pose: run.pose, guests: run.guests.slice(0, 4) };
      this.pictures = [...this.pictures, picture].slice(-PICTURES_KEPT);
      const names = run.guests.filter((guest) => !lookOf(guest)?.animal).slice(0, 2).map(({ name }) => name).join(' and ') || 'The guests';
      kingdom.tell('did', 'ball', 1);
      return { picture, changes: { people, gold: total - people }, words: STAY[(this.count - 1) % STAY.length](names, countOf(people, 'person').replace('persons', 'people')) };
    }

    close() {
      this.doneOn = kingdom.day;
      this.nextOn = Math.max(this.nextOn, kingdom.day + 7);
      this.isOpen = false;
      kingdom.places.go('hall');
    }

    // ---- on the day of a ball the helmet hangs in the hall already
    update(delta) {
      const { places } = kingdom;
      this.time += delta;
      if (this.isOpen && !places.isAway && !places.veil.isClosing) places.go('ball'); // he was just on his way to somewhere else
    }

    drawOnWall(painter) {
      const { state } = kingdom.game;
      if (!this.isTonight() || state === 'night') return;
      const x = 98 + (wantsLessMotion.matches ? 0 : Math.sin(this.time * 0.9) * 1.2);
      painter.rect(98, -CEILING_HEIGHT, 1, 16, P.stone[1]);
      painter.stamp(helmetFrame(wantsLessMotion.matches ? 0 : this.time * 0.35), x - 11.5, 7);
    }

    pack() {
      const { nextOn, doneOn, count, news, song, today, running, pictures } = this;
      return { nextOn, doneOn, count, news, song, today, running, pictures };
    }

    unpack(saved) {
      Object.assign(this, { nextOn: saved.nextOn, doneOn: saved.doneOn, count: saved.count, news: saved.news, song: saved.song, today: saved.today, running: saved.running, pictures: saved.pictures });
      this.pictures = this.pictures.slice(-PICTURES_KEPT);
      for (const entry of [this.today, this.running, ...this.pictures]) {
        if (!entry) continue;
        entry.guests = entry.guests.filter(lookOf);
        if (entry.hits > entry.lights) entry.hits = entry.lights;
      }
    }

    // ---- the page of the king's book
    showPage(page) {
      this.news = false;
      kingsBook.note.textContent = countOf(this.count, 'ball');
      const list = document.createElement('ul');
      list.className = 'ball-list';
      list.append(...[...this.pictures].reverse().map((picture) => {
        const card = document.createElement('li');
        card.className = 'ball-card';
        card.innerHTML = `${pictureOf(paintPicture(picture))}<b></b><p></p>`;
        card.querySelector('b').textContent = picture.title;
        card.querySelector('p').textContent = `Day ${picture.day}, ${picture.song}. ${picture.hits} of ${picture.lights} lights.`;
        return card;
      }));
      page.append(list);
    }
  }

  function lookOf({ name, look }) {
    if (!look) return listenerOf(idOf(name))?.look ?? null;
    if (look.id || look.back || look.front || !Array.isArray(P[look.top])) return null;
    return [look.hair, look.legs, look.beard, look.scarf, look.capColor, look.apronColor].every((color) => !color || Array.isArray(P[color])) ? look : null;
  }
  const life = kingdom.add('ball', new RoyalBall());

  // ---- people with free arms. A hand is [out, down] in squares from the shoulder, or [elbow out, elbow down, out, down].
  const ARMS = {
    hang: [1.5, 6], up: [3, -13], ring: [6, -7, 0, -15], side: [10, 0], sideUp: [8, -8], sideDown: [9, 5], hip: [6, 3, 0, 6], fold: [2, 4, -5, 3],
    high: [6, 0, 6, -8], low: [6, 0, 6, 8], fist: [5, -1, 3, -11], wing: [6, 0, 1, 2], wingUp: [7, -5, 2, -3], nose: [6, 0, 3, -5], neck: [6, -6, 0, -7], belly: [3, 4, -3, 5], back: [4, 3, -2, 5],
  };
  const isFixed = new Map(); // what is not in the hand: a thing that stands on the floor goes with the legs, one on the shoulders with the body
  function drawDancer(look, { legs = 'stand', arms = ['hang', 'hang'], eyesClosed = false, mouthOpen = false, smiling = true }, breadLevel) {
    const pose = { ...STANDING, legs, eyesClosed, mouthOpen, smiling: smiling && !mouthOpen };
    const isCast = Boolean(look.id);
    const colors = isCast ? castColors(look, pose) : personColors(look, pose);
    const [isChild, isRound, isOld] = ['child', 'round', 'old'].map((build) => look.build === build);
    const drop = isChild ? 5 : 0;
    const left = SPRITE.footX - 6;
    const top = SPRITE.footY - 24 + drop;
    const reach = isChild ? 0.68 : 1;
    let torso = (look.skirt ? TORSO_ROWS.slice(0, 7) : TORSO_ROWS).map((row, i) => (i < 3 ? row : `..${row.slice(2, 10)}..`)); // without the arms that hang down
    let legRows = look.skirt ? SKIRT_ROWS[legs] : TROUSER_ROWS[legs];
    if (isChild) [torso, legRows] = [pickRows(torso, [0, 1, 3, 5, 6]), pickRows(legRows, [0, -3, -2, -1])];
    if (isRound) [torso, legRows] = [torso.map(widenRow), legRows.map(widenRow)];
    const bodyLeft = isRound ? left - 1 : left;
    const shoulders = [[left + 1 - Number(isRound), top + 11, -1], [left + 10 + Number(isRound), top + 11, 1]];
    const handOf = (side) => {
      const spot = ARMS[arms[side]];
      const [x, y, out] = shoulders[side];
      return [x + spot.at(-2) * out * reach, y + spot.at(-1) * reach];
    };
    const arm = (side, color) => (layer) => {
      const spot = ARMS[arms[side]];
      const [x, y, out] = shoulders[side];
      const [handX, handY] = handOf(side);
      const joints = spot.length === 4 ? [[x, y], [x + spot[0] * out * reach, y + spot[1] * reach], [handX, handY]] : [[x, y], [handX, handY]];
      joints.slice(1).forEach(([toX, toY], i) => [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(([dx, dy]) => layer.line(Math.round(joints[i][0]) + dx, Math.round(joints[i][1]) + dy, Math.round(toX) + dx, Math.round(toY) + dy, color)));
      layer.rect(Math.round(handX), Math.round(handY), 2, 2, colors.S);
      layer.rect(Math.round(handX) + 1, Math.round(handY) + 1, 1, 1, colors.s);
    };
    const drawItem = ITEMS[look.item];
    const itemUsual = [left + 12, top + (isChild ? 13 : 15)];
    if (drawItem && !isFixed.has(look.item)) {
      const pieces = carried((layer) => drawItem(layer, left + 12, top - drop + 15, 1));
      isFixed.set(look.item, pieces.length > 1 ? 'legs' : boundsOf(pieces[0][0]).left < left + 8 ? 'body' : null);
    }
    const stands = isFixed.get(look.item);
    const [frontX, frontY] = handOf(1);
    const brush = gridBrush;
    const pieces = [
      ...(look.back ? carried((layer) => look.back(brush(layer, left, top, false), pose)).map(([layer, part]) => [(other) => other.stamp(layer), part]) : []),
      [arm(0, colors.c), 'body'],
      [(layer) => layer.map(legRows, colors, bodyLeft, SPRITE.footY - legRows.length), 'legs'],
      [(layer) => {
        layer.map(torso, colors, bodyLeft, top + 10);
        const cloth = P[look.apronColor || 'white'];
        if (look.apron) {
          brush(layer, left, top, false)(4, 12, isRound ? 6 : 5, isChild ? 5 : 8, cloth[2]);
          brush(layer, left, top, false)(4, 12, 2, isChild ? 5 : 8, cloth[4]);
        }
        if (look.tabard) [[4, 11, 4, P.stone[4]], [4, 13, 1, P.gold[3]], [6, 13, 1, P.gold[3]], [4, 14, 4, P.gold[3]]].forEach(([x, y, width, color]) => layer.rect(left + x, top + y, width, 1, color));
      }, 'body'],
      ...(look.front ? carried((layer) => look.front(brush(layer, left, top, false), pose)).map(([layer, part]) => [(other) => other.stamp(layer), part]) : []),
      [(layer) => {
        if (isCast) drawCastHead(layer, look, pose, colors, left + (isOld ? 2 : 0), top + (isOld ? 2 : 0), false);
        else drawHead(layer, look, pose, colors, left, top, false);
      }, 'head'],
      ...(stands === 'legs' ? [[(layer) => drawItem(layer, ...itemUsual, 1), stands]] : []),
      [arm(1, colors.C), 'body'],
      ...(stands === 'body' ? [[(layer) => drawItem(layer, ...itemUsual, 1), stands]] : []),
      ...(drawItem && !stands ? [[(layer) => drawItem(layer, Math.round(frontX) + 2, Math.round(frontY), 1), 'body']] : []),
    ].map(([draw, part]) => {
      const layer = new PixelLayer(SPRITE.width, SPRITE.height);
      draw(layer);
      return [layer, part];
    });
    const finished = new PixelLayer(SPRITE.width, SPRITE.height);
    finished.outlined((layer) => pieces.forEach(([piece]) => layer.stamp(piece)));
    if (isCast) colorSkinForBread(finished, look, breadLevel);
    else colorFaceForBread(finished, look, breadLevel, false);
    return splitDrawing(finished, pieces, 'body');
  }

  // Everybody is drawn once in every pose. The drawings are forgotten when the ball is over.
  const known = new Map();
  function remember(key, make) {
    if (!known.has(key)) known.set(key, make());
    return known.get(key);
  }
  const flippedParts = (parts) => Object.fromEntries(Object.entries(parts).map(([name, part]) => [name, mirrored(part)]));
  function dancerParts(look, pose, isFlipped, bread) {
    if (look.animal) return personSprite(look, { ...STANDING, legs: pose.legs ?? 'stand', eyesClosed: Boolean(pose.eyesClosed), mouthOpen: Boolean(pose.mouthOpen) }, isFlipped, 1);
    const key = `${look.id ?? JSON.stringify(look)}|${bread}|${pose.legs}|${pose.arms}|${pose.eyesClosed}|${pose.mouthOpen}|${pose.smiling}|`;
    const parts = remember(key, () => drawDancer(look, pose, bread));
    return isFlipped ? remember(`${key}left`, () => flippedParts(parts)) : parts;
  }

  // The king, and his crown for itself: it hops a little later than he does.
  const HAIR = ['....HHHHHH........', '...HHHHHHHHh......'];
  const CROWN_END = 23; // the first row of his drawing below the crown
  function kingParts(level, pose, isFlipped) {
    const key = `king${level}${JSON.stringify(pose)}`;
    const parts = remember(key, () => {
      const { legs, body, head } = actingKing(level, pose);
      const { colors } = kingDesign(level);
      const crown = rowsOf(head, 0, CROWN_END);
      const { data } = crown.context.getImageData(0, CROWN_END - 1, SPRITE.width, 1);
      for (let x = 0; x < SPRITE.width; x += 1) {
        if (data[x * 4 + 3] > 0) crown.dot(x, CROWN_END, OUTLINE);
      }
      const bare = new PixelLayer(SPRITE.width, SPRITE.height);
      bare.outlined((layer) => layer.map(HAIR, colors, SPRITE.footX - 9, CROWN_END - 2));
      bare.stamp(rowsOf(head, CROWN_END));
      return { legs, body, head, bare, crown };
    });
    return isFlipped ? remember(`${key}left`, () => flippedParts(parts)) : parts;
  }

  // Feet stay, the body leans, the head even more. scale: the king is drawn as large as on his throne.
  function stampDancer(painter, parts, x, y, { lift = 0, sink = 0, headDrop = 0, lean = 0, headX = 0 } = {}, crownLift = 0, scale = ROOM_SCALE) {
    const growth = scale / ROOM_SCALE;
    const left = x - SPRITE.footX * growth;
    const top = y - SPRITE.footY * growth - lift;
    painter.stamp(parts.legs, left, top, scale);
    painter.stamp(parts.body, left + lean * 0.6, top + sink, scale);
    const isOff = parts.crown && crownLift > 0.2;
    painter.stamp(isOff ? parts.bare : parts.head, left + lean + headX, top + sink + headDrop, scale);
    if (isOff) painter.stamp(parts.crown, left + lean + headX, top + sink + headDrop - crownLift, scale);
  }

  // ---- how they dance. "beat" counts from the beginning of the tune, everything lands when it is a whole number.
  const fallOf = (beat, speed = 6) => Math.exp(-turnOf(beat) * speed); // 1 on the beat, and then less and less
  const flyOf = (beat, from = 0.5) => arch(shareOf(turnOf(beat), from, 1 - from)); // up before the beat, down on it
  const swayOf = (beat, beats = 2) => Math.cos((beat * 2 * Math.PI) / beats);
  const STYLES = {
    // He stamps. The knights like it.
    stomp(beat) {
      const n = evenOf(Math.floor(beat), 4);
      const isUp = turnOf(beat) > 0.5;
      const arms = n === 3 && isUp ? ['up', 'up'] : n === 0 && turnOf(beat) < 0.5 ? ['fist', 'fist'] : ['hip', 'hip'];
      return { legs: isUp ? (n % 2 ? 'reach' : 'push') : 'stand', arms, lift: flyOf(beat) * (n === 3 ? 6 : 3), sink: 2.2 * fallOf(beat), headDrop: 1.4 * fallOf(beat, 4), stamps: true };
    },
    // Two beats of swaying, two beats of turning round with the arms over the head.
    twirl(beat) {
      const now = evenOf(beat, 4);
      if (now < 2) return { legs: turnOf(beat) > 0.5 ? 'push' : 'stand', arms: now < 1 ? ['side', 'sideUp'] : ['sideUp', 'side'], lean: 2 * swayOf(beat), sink: 1.2 * fallOf(beat) };
      return { legs: turnOf(beat * 2) > 0.5 ? 'pass' : 'stand', arms: ['ring', 'ring'], turned: Math.floor(now * 4) % 2 === 1, lift: 1.5 * flyOf(beat, 0.2), eyesClosed: true };
    },
    // A child hops twice as often as anybody else.
    bounce(beat) {
      const isLeft = evenOf(Math.floor(beat), 2) === 0;
      return { legs: turnOf(beat * 2) < 0.5 ? 'stand' : 'reach', arms: isLeft ? ['up', 'side'] : ['side', 'up'], lift: 4.5 * arch(turnOf(beat * 2)), sink: 1.2 * fallOf(beat * 2, 8), mouthOpen: evenOf(beat, 8) > 6 };
    },
    // The belly goes first, the rest follows.
    belly(beat) {
      const n = evenOf(Math.floor(beat), 4);
      return { legs: 'stand', arms: n === 3 ? ['side', 'side'] : ['belly', 'belly'], lean: 3 * swayOf(beat), sink: 1.8 * fallOf(beat), headX: -1.4 * swayOf(beat + 0.12), lift: n === 2 ? 3 * flyOf(beat) : 0 };
    },
    // Down to the floor, and the legs fly.
    cossack(beat) {
      const isLeft = evenOf(Math.floor(beat), 2) === 0;
      return { legs: turnOf(beat) < 0.62 ? 'stride' : 'pass', arms: ['fold', 'fold'], turned: isLeft, sink: 4 - 3 * flyOf(beat, 0.4), lift: 2.4 * flyOf(beat, 0.45), headDrop: 0.8 * fallOf(beat) };
    },
    // Tick. Tock. Nothing between.
    robot(beat) {
      const n = evenOf(Math.floor(beat * 2 + 0.0001), 8);
      const [first, second, turned, headX] = [['high', 'low', false, 0], ['high', 'low', false, 1.5], ['low', 'high', false, 0], ['low', 'high', false, -1.5], ['side', 'side', false, 0], ['side', 'high', true, 0], ['high', 'high', true, 0], ['low', 'low', false, 0]][n];
      return { legs: n % 2 ? 'push' : 'stand', arms: [first, second], turned, headX, sink: n === 7 ? 2 : 0, smiling: false };
    },
    // The hair flies, if there is any.
    headbang(beat) {
      const down = Math.max(fallOf(beat, 4), 0);
      return { legs: 'stride', arms: evenOf(beat, 4) < 2 ? ['hip', 'fist'] : ['fist', 'hip'], headDrop: 4 * down - 1.6 * smooth(shareOf(turnOf(beat), 0.6, 0.35)), headX: 1.6 * down, sink: 1 + down, eyesClosed: turnOf(beat) < 0.6 };
    },
    // Both arms in the air, from one side to the other.
    wave(beat) {
      const side = swayOf(beat, 4);
      return { legs: 'stand', arms: side > 0.4 ? ['ring', 'sideUp'] : side < -0.4 ? ['sideUp', 'ring'] : ['up', 'up'], lean: 4 * side, headX: -1.5 * side, sink: fallOf(beat), eyesClosed: evenOf(beat, 8) < 4 };
    },
    // Slowly down to the floor, and slowly up again.
    twist(beat) {
      const side = swayOf(beat, 2);
      return { legs: side > 0 ? 'push' : 'reach', arms: side > 0 ? ['low', 'high'] : ['high', 'low'], lean: 2.4 * side, headX: -2 * side, sink: 2.5 - 2.5 * swayOf(beat, 8) };
    },
    // One leg after the other, hands on the hips.
    kick(beat) {
      const n = evenOf(Math.floor(beat), 4);
      const isKick = turnOf(beat) < 0.45;
      return { legs: isKick ? 'stride' : 'pass', arms: n === 3 ? ['up', 'up'] : ['hip', 'hip'], turned: n >= 2, lift: isKick ? 0.6 : 2.6 * flyOf(beat, 0.45), lean: isKick ? -1.6 * fallOf(beat, 3) : 0 };
    },
    // Seven very small steps. Then nobody believes his eyes. Then his back hurts.
    shuffle(beat) {
      const now = evenOf(beat, 8);
      if (now < 1) return { legs: 'stand', arms: ['back', 'hang'], sink: 1 + 3 * fallOf(beat, 4), headDrop: 2, eyesClosed: true, smiling: false };
      if (now < 6.4) return { legs: turnOf(beat) > 0.5 ? 'push' : 'stand', arms: ['hang', 'hang'], sink: 0.6 * fallOf(beat), headDrop: 1.2 * fallOf(beat) };
      if (now < 7.05) return { legs: 'stand', arms: ['back', 'low'], sink: 3 * smooth(shareOf(now, 6.4, 0.5)), headDrop: 1 };
      return { legs: 'stride', arms: ['up', 'up'], lift: 13 * arch(shareOf(now, 7.05, 0.95)), mouthOpen: true };
    },
    // Whatever is in the hand goes up.
    pump(beat) {
      const isUp = turnOf(beat) < 0.5;
      return { legs: evenOf(beat, 2) < 1 ? 'push' : 'stand', arms: ['hip', isUp ? 'up' : 'high'], sink: 1.6 * fallOf(beat), lift: isUp ? 0 : 1.6 * flyOf(beat), headDrop: -0.6, mouthOpen: isUp && evenOf(beat, 4) < 1 };
    },
    // He holds his nose and goes under water. There is no water.
    swim(beat) {
      const now = evenOf(beat, 4);
      if (now < 3) return { legs: 'stand', arms: ['up', 'nose'], sink: 6 * smooth(now / 3), headX: 1.6 * Math.sin(now * Math.PI * 2), lean: 1.2 * Math.sin(now * Math.PI * 2), eyesClosed: true };
      return { legs: 'reach', arms: ['sideUp', 'sideUp'], lift: 8 * arch(now - 3), mouthOpen: true };
    },
    // With elbows for wings.
    chicken(beat) {
      return { legs: evenOf(beat, 2) < 1 ? 'push' : 'reach', arms: turnOf(beat * 2) < 0.5 ? ['wing', 'wing'] : ['wingUp', 'wingUp'], headX: 2.6 * fallOf(beat, 5), headDrop: fallOf(beat, 5), sink: 1.4 * fallOf(beat), turned: evenOf(beat, 8) >= 4 };
    },
    // One hand behind the head, the other one waters the lawn.
    sprinkler(beat) {
      const n = evenOf(Math.floor(beat * 2), 8);
      return { legs: n % 2 ? 'push' : 'stand', arms: ['neck', ['sideUp', 'side', 'sideDown', 'side'][n % 4]], turned: n >= 4, headX: 0.8 * fallOf(beat * 2, 8), sink: 1.2 * fallOf(beat * 2, 8) };
    },

    // ---- for animals: their whole body nods
    hop: (beat) => ({ legs: turnOf(beat) > 0.4 ? 'reach' : 'stand', lift: 5.5 * flyOf(beat, 0.35), sink: 1.8 * fallOf(beat, 9) }),
    nod: (beat) => ({ legs: evenOf(beat, 2) < 1 ? 'push' : 'stand', headDrop: 3 * fallOf(beat, 5) - 1.2 * flyOf(beat, 0.6), headX: 1.4 * fallOf(beat, 5) }),
    sway: (beat) => ({ legs: 'stand', headX: 2.6 * swayOf(beat), headDrop: 1.2 * fallOf(beat), eyesClosed: evenOf(beat, 8) < 4 }),
    spin: (beat) => ({ legs: turnOf(beat) > 0.55 ? 'push' : 'stand', turned: evenOf(Math.floor(beat + 0.25), 2) === 1, lift: 3.5 * flyOf(beat, 0.55), headDrop: 1.4 * fallOf(beat, 7) }),
  };
  const ANIMAL_STYLES = ['hop', 'spin', 'nod', 'sway'];
  const FREE_STYLES = ['chicken', 'robot', 'wave', 'cossack', 'twist', 'swim', 'headbang', 'kick', 'sprinkler', 'pump'];
  const EVERYBODY_JUMPS = (beat) => {
    const now = evenOf(beat, 2);
    if (now < 0.35) return { legs: 'stand', arms: ['sideUp', 'sideUp'], sink: 3 * Math.exp(-now * 9), headDrop: 1.5 * Math.exp(-now * 9) };
    if (now < 1.1) return { legs: 'stand', arms: ['low', 'low'], sink: 2.6 * smooth(shareOf(now, 0.4, 0.6)) };
    return { legs: 'reach', arms: ['up', 'up'], lift: 10 * arch(shareOf(now, 1.1, 0.9)), mouthOpen: true };
  };
  const CALMLY = (beat, i) => ({ legs: 'stand', arms: [['hang', 'hang'], ['hip', 'hang'], ['fold', 'fold']][i % 3], headDrop: evenOf(Math.floor(beat), 2) === i % 2 ? 0.8 : 0 });
  // Before the music begins, and for those who want less motion.
  const WAITING = (beat, i) => ({ legs: 'stand', arms: [['hang', 'hang'], ['hip', 'hip'], ['hang', 'hip'], ['fold', 'fold']][i % 4], headDrop: 0.9 * fallOf(beat, 4), sink: 0.4 * fallOf(beat, 4) });
  const POSES = [['up', 'up'], ['hip', 'sideUp'], ['sideUp', 'sideUp'], ['side', 'ring'], ['fist', 'fist'], ['fold', 'fold']];

  // Nobody dances like anybody else.
  function styleFor(look, free, animals) {
    const wished = look.build === 'child' ? 'bounce' : look.build === 'old' ? 'shuffle' : look.build === 'round' ? 'belly' : /helm|knight/i.test(look.hat ?? '') ? 'stomp' : look.skirt ? 'twirl' : null;
    if (look.animal) return animals.shift() ?? 'hop';
    if (wished && !free.used.has(wished)) {
      free.used.add(wished);
      return wished;
    }
    return free.left.shift() ?? 'pump';
  }

  // ---- the goose. She has the best moves of all, so she is a puppet: a neck that goes everywhere, wings, and feet.
  const GOOSE = {
    ink: { 1: P.white[1], 2: P.white[2], 3: P.white[3], 4: WHITE, X: OUTLINE, o: P.orange[3], O: P.orange[2], k: P.black[0], K: P.black[2], r: P.red[1] },
    body: ['44.................', '444...........44...', '34444...44444433...', '.34444444444443333.', '..3444444444433333.', '...344444444433332.', '...3334444433332...', '.....33333333322...', '.......2222222.....'],
    head: ['.4443...', '4443X3..', '4443eooo', '4433oooo', '.433.OO.'],
    open: ['.4443ooo', '4443X3o.', '4443err.', '4433rr..', '.433oooo'],
    glasses: ['kkkkkk', '.kWkkk', '..kkk.'],
    wing: ['.4444...', '44444443', '34444333', '.333333.', '..2222..'],
    wingUp: ['.44.....', '4444....', '44443...', '.44443..', '.344443.', '..34443.', '...3443.', '....333.'],
  };
  // Everything of her is whole squares, so the outline is always clean. neck: where her head is, from the usual place.
  function gooseSprite({ neckX = 0, neckY = 0, wing = 'down', legs = 'stand', isOpen = false, hasGlasses = false, isFlipped = false }) {
    const [x, y] = [Math.round(neckX), Math.round(neckY)];
    const key = `goose${x},${y},${wing},${legs},${isOpen},${hasGlasses}`;
    const sprite = remember(key, () => {
      const layer = new PixelLayer(64, 60);
      layer.outlined((part) => {
        const ink = { ...GOOSE.ink, e: P.white[3] };
        const leg = (at, lift, ahead = 0) => {
          part.rect(at, 48 - lift, 2, 5, P.orange[2]);
          part.rect(at - 1 + ahead, 53 - lift, 5, 1, P.orange[3]);
        };
        if (wing === 'up' || wing === 'both') part.map(GOOSE.wingUp, ink, 22, 34);
        const [first, second] = { stand: [0, 0], left: [3, 0], right: [0, 3], one: [6, 0], air: [1, 1] }[legs];
        leg(28, first, first ? 1 : 0);
        leg(34, second, second ? 1 : 0);
        part.map(GOOSE.body, ink, 21, 41);
        const from = { x: 36, y: 44 };
        const to = { x: 38 + x, y: 30 + y };
        const bend = { x: 39 + x * 0.2, y: 38 + y * 0.35 };
        for (let i = 0; i <= 24; i += 1) {
          const share = i / 24;
          const at = (axis) => Math.round(from[axis] * (1 - share) ** 2 + 2 * bend[axis] * share * (1 - share) + to[axis] * share ** 2);
          part.rect(at('x') - 1, at('y'), 3, 2, WHITE);
          part.rect(at('x') + 2, at('y'), 1, 2, P.white[3]);
        }
        part.map(isOpen ? GOOSE.open : GOOSE.head, ink, to.x - 2, to.y - 4);
        if (hasGlasses) part.map(GOOSE.glasses, { k: OUTLINE, W: P.blue[4] }, to.x - 1, to.y - 4);
        if (wing === 'down') part.map(GOOSE.wing, ink, 25, 43);
        else part.map(GOOSE.wingUp.map((row) => [...row].reverse().join('')), ink, wing === 'both' ? 30 : 26, 35);
      });
      return layer;
    });
    return isFlipped ? remember(`${key}left`, () => mirrored(sprite)) : sprite;
  }
  const drawGoose = (painter, x, y, { lift = 0, ...pose }) => painter.stamp(gooseSprite(pose), x - 32, y - 54 - lift);

  // Eight beats for each move. She faces the king, so everything is turned round when she is drawn.
  const GOOSE_MOVES = [
    // the neck goes in and out
    (beat) => ({ neckX: 5 * fallOf(beat, 3.4) - 1, neckY: 2 * fallOf(beat, 3.4), legs: evenOf(beat, 2) < 1 ? 'left' : 'right', lift: 1.6 * flyOf(beat, 0.6) }),
    // one wing, the other wing
    (beat) => ({ wing: evenOf(beat, 2) < 1 ? 'up' : 'front', neckX: 4 * swayOf(beat), neckY: 1.5 * fallOf(beat), legs: evenOf(beat, 2) < 1 ? 'right' : 'left', lift: 2 * flyOf(beat, 0.5) }),
    // she walks forward and goes backward
    (beat) => {
      const now = evenOf(beat, 8);
      if (now < 6) return { x: 16 * (now / 6), neckX: 3 + fallOf(beat, 4), neckY: 4 - 1.5 * fallOf(beat, 4), legs: evenOf(beat * 2, 2) < 1 ? 'left' : 'right' };
      return { x: 16 * (1 - smooth((now - 6) / 2)), wing: 'both', legs: 'air', lift: 9 * arch((now - 6) / 2), isFlipped: evenOf(Math.floor(now * 4), 2) === 0, isOpen: true };
    },
    // the head goes round like a mill
    (beat) => {
      const turn = beat * Math.PI;
      const isLast = evenOf(beat, 8) >= 7;
      if (isLast) return { wing: 'both', legs: 'one', isOpen: true, neckY: -3, lift: 2 * fallOf(beat, 3) };
      return { neckX: 7 * Math.sin(turn), neckY: 3 - 5 * Math.cos(turn), legs: 'one', lift: 1.5 * flyOf(beat, 0.6), wing: evenOf(beat, 2) < 1 ? 'down' : 'front' };
    },
    // on one foot, round and round
    (beat) => ({ legs: 'one', wing: 'both', neckY: -4 + 2 * fallOf(beat), isFlipped: evenOf(Math.floor(beat * 4), 2) === 1, lift: 4 * flyOf(beat, 0.5) }),
  ];

  // ---- the monster from the moat. It has heard the music.
  const drawMonster = (isClosed, isSinging) => {
    const layer = new PixelLayer(30, 26);
    const skin = [P.teal[0], P.teal[1], P.teal[2], P.teal[3], P.teal[4]];
    layer.outlined((part) => {
      part.map(['r...r', 'rr.rr', 'RrrrR'], { r: P.orange[3], R: P.orange[2] }, 13, 0); // a small crown of fins
      part.blob(16, 10, 8, 7.4, skin, 0.02);
      part.blob(10, 15, 8, 5.4, skin, 0.08);
      if (isSinging) {
        part.blob(10, 18, 5, 3.4, Array(5).fill('#5b1c3c'));
        part.rect(8, 19, 4, 2, P.pink[3]);
      } else part.map(['m........m', '.mmmmmmmm.'], { m: P.teal[0] }, 5, 17);
      part.rect(isSinging ? 7 : 8, isSinging ? 16 : 18, 2, 2, WHITE); // the only tooth
      [[6, 12], [10, 12]].forEach(([x, y]) => part.rect(x, y, 1, 1, P.teal[0]));
      [[9, 4], [16, 4]].forEach(([x, y]) => {
        part.rect(x, y, 6, 6, isClosed ? P.teal[3] : WHITE);
        if (isClosed) part.rect(x, y + 4, 6, 1, P.teal[0]);
        else {
          part.rect(x, y + 2, 3, 3, OUTLINE);
          part.rect(x, y + 2, 1, 1, WHITE);
        }
      });
      part.map(['.p.', 'pyp', '.p.'], { p: P.pink[4], y: P.gold[3] }, 23, 5); // a water lily behind the ear
    });
    return layer;
  };
  const drawMonsterNeck = () => {
    const layer = new PixelLayer(22, 46);
    layer.outlined((part) => {
      for (let y = 0; y < 46; y += 1) {
        const x = 5 + Math.round(1.6 * Math.sin(y / 7));
        part.rect(x, y, 11, 1, P.teal[2]);
        part.rect(x, y, 3, 1, y % 4 === 3 ? P.teal[2] : P.teal[4]);
        part.rect(x + 9, y, 2, 1, P.teal[1]);
        if (y % 9 < 5) part.rect(x + 11, y, 1 + Math.min(y % 9, 4 - (y % 9)), 1, P.orange[2]);
      }
    });
    return layer;
  };

  // ---- the helmet that turns under the lamps. It is covered with bits of a broken mirror, and somebody is still in it.
  const HELMET_FRAMES = 24;
  const helmets = [];
  function helmetFrame(turns) {
    const frame = evenOf(Math.floor(turns * HELMET_FRAMES), HELMET_FRAMES);
    helmets[frame] ??= outlinedThing(23, 24, (part) => {
      const turn = (frame / HELMET_FRAMES) * Math.PI * 2;
      const glass = [P.stone[4], P.blue[4], WHITE, P.stone[3], P.purple[4], P.blue[3], P.white[2]];
      part.map(['..r.', '.rR.', 'rRR.', '.rR.', '..R.'], { r: P.red[3], R: P.red[2] }, 9, 1);
      for (let y = 0; y < 17; y += 1) {
        const half = y < 7 ? 9.4 * Math.sqrt(1 - ((7 - y) / 7.6) ** 2) : y > 13 ? 9.4 - (y - 13) * 0.9 : 9.4;
        for (let x = Math.ceil(11.5 - half); x < 11.5 + half; x += 1) {
          const across = clamp((x + 0.5 - 11.5) / half, -0.999, 0.999);
          const angle = Math.asin(across) + turn;
          const column = evenOf(Math.floor((angle / (Math.PI * 2)) * 14), 14);
          const row = Math.floor(y / 3);
          let color = glass[(column * 3 + row * 5) % glass.length];
          if (across > 0.62 || y > 14) color = mixColors(color, P.stone[1], 0.45);
          const front = evenOf(angle + Math.PI, Math.PI * 2) - Math.PI; // 0 is where the face is
          if (Math.abs(front) < 1.05 && y >= 7 && y <= 9) color = P.black[0];
          if (Math.abs(front) < 0.16 && y > 9) color = P.stone[1];
          if (Math.abs(Math.abs(front) - 0.42) < 0.17 && (y === 7 || y === 8)) color = y === 7 ? WHITE : P.gold[4];
          part.rect(x, y + 6, 1, 1, color);
        }
      }
    });
    return helmets[frame];
  }

  const drawChandelier = () => outlinedThing(50, 13, (part) => {
    part.shape([[4, 8], [46, 8], [42, 12], [8, 12]], P.wood, 0.1);
    part.rect(4, 7, 42, 1, P.gold[3]);
    part.rect(4, 8, 42, 1, P.gold[2]);
    [[25, 0, 8, 7], [25, 0, 42, 7]].forEach((line) => part.line(...line, P.stone[2]));
    [5, 14, 24, 34, 43].forEach((x) => {
      part.rect(x, 3, 3, 4, P.plaster[4]);
      part.rect(x + 2, 3, 1, 4, P.plaster[2]);
    });
  });
  const CANDLES = [6.5, 15.5, 25.5, 35.5, 44.5];

  // ---- signs of the lights
  const SIGNS = {
    left: ['..#...', '.##...', '######', '.##...', '..#...'],
    right: ['...#..', '...##.', '######', '...##.', '...#..'],
    up: ['..#..', '.###.', '#####', '..#..', '..#..'],
  };
  const drawTile = (way) => {
    const ramp = LANE[way];
    const layer = new PixelLayer(TILE.width, TILE.height);
    layer.rect(0, 0, TILE.width, TILE.height, ramp[1]);
    layer.rect(0, 0, TILE.width - 1, TILE.height - 1, ramp[3]);
    layer.rect(0, 0, TILE.width - 1, 1, ramp[4]);
    layer.rect(0, 0, 1, TILE.height - 1, ramp[4]);
    layer.map(SIGNS[way], { '#': WHITE }, 4, 1);
    return layer;
  };
  const drawDrop = () => outlinedThing(13, 13, (part) => {
    [[4, 0, 3], [2, 1, 7], [1, 2, 9], [1, 3, 9], [0, 4, 11], [0, 5, 11], [0, 6, 11], [1, 7, 9], [1, 8, 9], [2, 9, 7], [4, 10, 3]].forEach(([x, y, width]) => part.rect(x + 1, y + 1, width, 1, y < 4 ? P.gold[4] : y < 8 ? P.gold[3] : P.gold[2]));
    part.map(SIGNS.up, { '#': P.red[1] }, 4, 4);
  });
  const drawMark = (way) => {
    const layer = new PixelLayer(TILE.width, TILE.height);
    const ramp = LANE[way];
    const [w, h] = [TILE.width - 1, TILE.height - 1];
    [[0, 0, w, 1], [0, h - 1, w, 1], [0, 0, 1, h], [w - 1, 0, 1, h]].forEach(([x, y, width, height]) => layer.rect(x, y, width, height, ramp[3]));
    layer.map(SIGNS[way], { '#': ramp[4] }, 4, 1);
    return layer;
  };

  const things = {};
  const thing = (name, make) => (things[name] ??= make());

  // ---- a picture of the evening, painted from what is remembered of it
  function paintPicture({ day, pose, stage, guests }) {
    const layer = new PixelLayer(116, 66);
    const [left, floor] = [58, 59];
    layer.rect(0, 0, 116, 66, OUTLINE);
    layer.rect(1, 1, 114, 64, P.gold[2]);
    layer.rect(1, 1, 113, 1, P.gold[4]);
    layer.rect(1, 1, 1, 63, P.gold[4]);
    layer.rect(3, 3, 110, 60, P.gold[1]);
    const inside = new PixelLayer(108, 58);
    for (let y = 0; y < 58; y += 1) for (let x = 0; x < 108; x += 1) inside.dot(x, y, toneAt(['#22143f', '#332060', '#452a78'], 0.2 + y / 90, x, y, 0.6));
    for (let i = 0; i < 40; i += 1) inside.rect(Math.floor(noiseAt(i, day, 3) * 106), Math.floor(noiseAt(i, day, 4) * 38), 3, 3, [P.gold[2], P.purple[3], P.blue[2], P.pink[2]][i % 4]);
    for (let i = 0; i < 9; i += 1) for (let row = 0; row < 2; row += 1) inside.rect(i * 14 - 9, 44 + row * 7, 13, 6, (i + row) % 2 ? P.purple[2] : P.blue[1]);
    if (stage >= 2) {
      inside.rect(83, 6, 22, 32, OUTLINE);
      inside.rect(84, 7, 20, 30, '#1c2a5c');
      const view = new PixelLayer(20, 30);
      view.stamp(thing('neck', drawMonsterNeck), 4, 16);
      view.stamp(drawMonster(false, true), -3, 1);
      inside.stamp(view, 84, 7);
    }
    inside.stamp(helmetFrame(0), 42, -4);
    const people = guests.map(lookOf).filter(Boolean).slice(0, 4);
    const stamp = (parts, x, y, lift = 0) => ['legs', 'body', 'head'].forEach((name) => inside.stamp(parts[name], x - 4 - SPRITE.footX, y - 4 - SPRITE.footY - lift));
    people.forEach((look, i) => stamp(dancerParts(look, { legs: 'stand', arms: POSES[(day + i) % POSES.length], mouthOpen: i % 2 === 0 }, i % 2 === 1, 1), left + [-41, 41, -26, 24][i], floor - 6 + (i < 2 ? 1 : 0)));
    inside.stamp(gooseSprite({ wing: 'both', legs: 'one', hasGlasses: stage >= 3, isOpen: true, isFlipped: true }), left - 16, floor - 56);
    stamp(kingParts(levelNow(), KING_POSES[pose] ?? KING_POSES.tap, pose === 'left'), left - (pose === 'tap' ? 0 : 2), floor + 3, pose === 'up' ? 3 : 0);
    layer.stamp(inside, 4, 4);
    return layer;
  }
  const levelNow = () => kingdom.game.levels.gold;

  // hands: [the one behind, the one in front], see drawActingKing() in fire.js
  const KING_POSES = {
    stand: {}, tap: { legs: 'reach' }, tapBack: { legs: 'push' }, hips: { hands: [[11, 42], [33, 42]] }, hipsTap: { legs: 'reach', hands: [[11, 42], [33, 42]] },
    left: { legs: 'stride', hands: [[10, 42], [39, 23]], mouthOpen: true }, right: { legs: 'stride', hands: [[10, 42], [39, 23]], mouthOpen: true },
    wide: { legs: 'stride', hands: [[6, 30], [39, 30]] }, roll: { legs: 'stride', hands: [[8, 24], [36, 44]] },
    up: { hands: [[12, 16], [34, 16]], mouthOpen: true }, ready: { hands: [[9, 41], [35, 41]] }, bow: { legs: 'stride', hands: [[22, 44], [38, 38]], eyesClosed: true },
  };
  const STEP_POSES = ['left', 'wide', 'left', 'roll'];

  // ---- the music. Feet and hands join it, more and more of them.
  class BallScore extends Score {
    constructor(room, options) {
      super(options);
      this.room = room;
    }

    order(step, at) {
      super.order(step, at);
      const { room } = this;
      if (!room || room.mode === 'waits') return;
      const { steps, beats } = room.dance;
      const isHeard = at !== null && this.band && at >= sound.context.currentTime - 0.02;
      if (step === beats * steps) {
        room.players.forEach((who) => {
          if (isHeard) this.band.play(who, NOTES[LAST_CHORD[who]] + 2, at, 1.7, 1);
          this.orders.unshift({ who, row: LAST_CHORD[who], step, position: heardAt(step), long: 1.7 });
        });
        this.orders.sort((a, b) => a.position - b.position);
      }
      if (isHeard && step % (steps / 2) === 0) this.drum(step / steps, at, room);
    }

    drum(beat, at, { dance, stage }) {
      const { beats } = dance;
      if (beat > beats) return;
      if (beat < 0) {
        if (beat % 1 === 0) this.tick(at, beat === -1 ? 1.2 : 0.9, beat === -1 ? 1240 : 930);
        return;
      }
      const isBeat = beat % 1 === 0;
      const part = beat / beats;
      if (isBeat) this.stamp(at, beat === beats ? 1.7 : (beat % 2 ? 0.75 : 1.15) + (stage >= 1 ? 0.2 : 0));
      if (isBeat && beat % 2 === 1) this.clap(at, 0.5 + 0.12 * stage);
      if (!isBeat && part > 0.25) this.brush(at, 0.1 + 0.03 * stage);
      if (stage >= 4 && beat % 8 === 7.5) this.clap(at, 0.3);
      const honksAt = { 2: 6, 3: 7 }[Math.floor(beat / 8) % Math.min(5, 3 + stage)]; // see GOOSE_MOVES
      if (beat % 8 === honksAt && beat < beats - 1) this.band.play('duck', 53, at, 0.2, 0.5);
      if (beat === beats) this.clap(at, 0.8);
    }

    out(loudness) {
      const gain = knob(this.band.context, loudness);
      gain.connect(this.band.places.spider); // in the middle
      return gain;
    }

    stamp(at, loudness) {
      const { context } = this.band;
      const out = this.out(loudness);
      const gain = knob(context);
      const source = osc(context, 'sine', 128, at, strike(gain.gain, at, 1, 0.24));
      source.frequency.exponentialRampToValueAtTime(44, at + 0.13);
      source.connect(gain).connect(out);
      source.onended = () => out.disconnect();
    }

    noise(at, loudness, kind, frequency, seconds) {
      const { context } = this.band;
      const out = this.out(loudness);
      const gain = knob(context);
      const source = hiss(context, at, strike(gain.gain, at, 1, seconds));
      source.connect(filter(context, kind, frequency, 0.9)).connect(gain).connect(out);
      source.onended = () => out.disconnect();
    }

    clap(at, loudness) {
      this.noise(at, loudness, 'bandpass', 1500, 0.13);
      this.noise(at + 0.014, loudness * 0.6, 'bandpass', 1900, 0.09);
    }

    brush(at, loudness) {
      this.noise(at, loudness, 'highpass', 6500, 0.05);
    }

    tick(at, loudness, frequency) {
      const { context } = this.band;
      const out = this.out(loudness);
      const gain = knob(context);
      const source = osc(context, 'triangle', frequency, at, strike(gain.gain, at, 0.8, 0.09));
      source.connect(gain).connect(out);
      source.onended = () => out.disconnect();
    }
  }

  // ---- the hall in the evening
  const NIGHT = '#6257b4';
  const LIGHT_COLORS = [[P.gold[3], P.blue[3]], [P.pink[3], P.gold[3]], [P.teal[3], P.purple[4]], [P.gold[4], P.pink[3]]];
  const SWING_Y = 57;
  const SWINGS = { wide: [130, 78, 154, 178, 14, 200, 34], phone: [140, 60, 113, 34, 166, 10, 190] };
  const PLANK = 26;

  class BallRoom extends Place {
    constructor(tools) {
      super('ball', tools);
      this.life = life;
      this.mode = 'waits'; // waits | plays | rests | poses | over
      this.focusAt = null; // when the first button of the note gets ready for the keyboard
      this.score = null;
      this.down = new Set();
      this.buildNote();
      this.tally = this.add('p', 'tally ball-tally');
      this.tally.hidden = true;
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden) return;
        this.down.clear();
        this.rest();
      });
      window.addEventListener('blur', () => this.down.clear());
    }

    get isPlaying() {
      return this.mode === 'plays' || this.mode === 'poses';
    }

    // ---- the note
    buildNote() {
      const note = this.add('section', 'panel note ball-note');
      note.innerHTML = '<span class="frame" aria-hidden="true"><i></i><i></i><i></i></span><p class="name"><span class="name-plate"><span class="name-text"></span></span></p><div class="ball-picture"></div><p class="words" aria-live="polite"></p><p class="ball-song"></p><div class="ball-buttons"></div>';
      note.querySelector('.name-text').textContent = PLACES.ball.title;
      const button = (className, press) => {
        const element = document.createElement('button');
        element.type = 'button';
        element.className = `answer ${className}`;
        element.innerHTML = '<span class="face"></span>';
        element.addEventListener('click', (event) => {
          event.stopPropagation();
          press();
        });
        note.querySelector('.ball-buttons').append(element);
        return element;
      };
      Object.assign(this, { note, noteWords: note.querySelector('.words'), songLine: note.querySelector('.ball-song'), picture: note.querySelector('.ball-picture') });
      this.startButton = button('accept', () => this.goOn());
      this.songButton = button('', () => this.nextSong());
      this.sleepButton = button('refuse', () => this.sayGoodNight());
    }

    showNote(words, { main, song = '', other = null, end = null, picture = '' }) {
      this.noteWords.textContent = words;
      this.picture.innerHTML = picture;
      this.picture.hidden = !picture;
      this.songLine.textContent = song;
      this.songLine.hidden = !song;
      this.startButton.firstElementChild.textContent = main;
      [[this.songButton, other], [this.sleepButton, end]].forEach(([button, label]) => {
        button.hidden = !label;
        button.firstElementChild.textContent = label ?? '';
      });
      this.note.getBoundingClientRect();
      this.note.classList.add('is-open');
      this.focusAt = this.time + 0.5; // before that it cannot be seen
      sound.play('panel', { volume: 0.4, delay: NOTE_DELAY });
    }

    // ---- coming in
    enter() {
      const { game } = this;
      const level = game.levels;
      this.stage = 0;
      this.mode = 'waits';
      this.down.clear();
      this.run = null;
      this.poseAt = null;
      this.time = 0;
      this.dark = 0; // 0: the lamps are on, 1: they are out
      this.flash = 0;
      this.sparks = [];
      this.confetti = [];
      this.stagedAt = {};
      this.kingLevel = level.gold;
      this.isWide = !PHONE.matches;
      this.buildHall();
      const { running } = this.life;
      this.guests = running?.guests ?? this.life.guestsFor(this.isWide ? 7 : 5);
      this.songs = this.life.songs;
      this.songNumber = this.life.song % this.songs.length;
      this.step = { way: 'tap', at: -9, count: 0 };
      this.facing = 'right';
      this.chain = 0;
      this.tally.hidden = true;
      this.root.closest('.stage').classList.remove('is-ball-over');
      this.setSong();
      this.placeDancers();
      this.warm = 0;
      if (running) {
        this.mode = 'poses';
        this.dark = 1;
        this.stage = running.stage;
        this.run = running;
        this.step.way = running.pose;
        this.settle('The page was closed in the middle of the dance. The goose danced your part to the end.');
        return;
      }
      this.showWelcome();
    }

    leave() {
      this.score?.hush();
      this.note.classList.remove('is-open');
      this.mode = 'over';
      known.clear();
      this.dancers = [];
      this.root.closest('.stage').classList.remove('is-ball-over');
    }

    get song() {
      return this.songs[this.songNumber];
    }

    get middle() {
      return this.isWide ? 104 : 86;
    }

    get dance() {
      return DANCES[this.song.tempo];
    }

    get beatSeconds() {
      return this.dance.steps / TEMPOS[this.song.tempo].speed;
    }

    get beat() {
      return this.score.position / this.dance.steps;
    }

    setSong() {
      this.score?.hush();
      const tune = readTune(this.song.notes);
      this.lights = lightsOf(this.song.tempo, tune.steps).map((light) => ({ ...light, state: 'waits' }));
      this.moves = {};
      this.players = tune.players;
      this.plays = Object.fromEntries(this.players.map((who) => [who, tune.steps.map((step) => step.some((note) => note.who === who))]));
      this.players.forEach((who) => { this.moves[who] = { at: -9, row: 3, long: 0.3, count: 0 }; });
      this.score = new BallScore(this, {
        tune: () => this.song,
        plan: (round) => this.planOf(round),
        makeBand: (context) => new Band(context, { volume: 0.4, echo: 0.28 }),
        onHit: (order) => this.hear(order),
      });
      this.setMusicians();
    }

    planOf(round) {
      if (this.mode === 'waits') return { shift: 0, loudness: 0.34 };
      const rounds = (this.dance.beats * this.dance.steps) / 16;
      if (round >= rounds || this.mode === 'over') return null;
      return { shift: round >= rounds * 0.75 ? 2 : 0, loudness: 1 }; // the last part is a little higher, as in every good song
    }

    showWelcome() {
      const { song, life: { count }, songs } = this;
      const who = song.isOwn ? 'written by the king himself' : 'an old song, everybody knows it';
      this.showNote(count === 0 ? RULES : RULES_SHORT, { main: 'Dance!', song: `"${titleOf(song)}", ${who}.`, other: songs.length > 1 ? 'Another tune' : null, end: 'My feet say no' });
    }

    nextSong() {
      if (this.mode !== 'waits') return;
      this.songNumber = (this.songNumber + 1) % this.songs.length;
      this.life.song = this.songNumber;
      this.setSong();
      this.showWelcome();
      sound.play('scroll', { volume: 0.3 });
    }

    goOn() {
      if (this.mode === 'waits') this.begin();
      else if (this.mode === 'rests') this.wakeUp();
      else if (this.mode === 'over') this.life.close();
    }

    sayGoodNight() {
      if (this.mode === 'rests') {
        this.score.hush();
        this.note.classList.remove('is-open');
        this.pose();
        this.settle('The king leaves early. Kings may do that.');
      } else if (this.mode === 'waits') {
        this.mode = 'over';
        this.score.hush();
        this.life.close();
      }
    }

    begin() {
      document.activeElement?.blur();
      this.note.classList.remove('is-open');
      this.mode = 'plays';
      this.score.begin((-COUNT_IN - 0.6) * this.dance.steps);
      this.run = { day: kingdom.day, lights: this.lights.length, hits: 0, late: 0, left: 0, right: 0, presses: 0, best: 0, stage: 0, pose: 'tap', song: titleOf(this.song), guests: this.guests };
      this.life.running = this.run;
      this.counted = -COUNT_IN - 1;
      sound.play('hush', { volume: 0.3 });
    }

    // ---- a pause: the page is hidden, or somebody pressed Escape
    rest() {
      if (this.mode !== 'plays') return;
      this.mode = 'rests';
      this.restedAt = Math.floor(this.beat);
      this.lights.forEach((light) => { if (light.state !== 'waits') light.isPast = true; });
      this.score.hush();
      this.showNote('The orchestra holds its breath, and everybody stands on one leg. Please hurry.', { main: 'Go on', end: 'Enough for today' });
    }

    wakeUp() {
      document.activeElement?.blur();
      this.note.classList.remove('is-open');
      this.mode = 'plays';
      this.counted = -COUNT_IN - 1;
      this.score.begin(Math.max(-COUNT_IN - 0.6, this.restedAt - COUNT_IN) * this.dance.steps); // four beats that he has heard already
    }

    escape() {
      if (this.repeatEscape) return;
      if (this.mode === 'plays') this.rest();
      else if (this.mode === 'rests') this.wakeUp();
      else if (this.mode === 'over') this.life.close();
    }

    // ---- what the king does
    hold(name, isDown) {
      const key = name.toLowerCase();
      if (key === 'escape') this.repeatEscape = isDown && this.down.has(key);
      if (!isDown) {
        this.down.delete(key);
        return;
      }
      if (this.down.has(key)) return;
      this.down.add(key);
      const way = { arrowleft: 'left', a: 'left', arrowright: 'right', d: 'right', arrowup: 'up', w: 'up' }[key];
      if (way) this.dancePart(way);
    }

    press() {
      this.dancePart('up');
    }

    tap(x) {
      this.dancePart(x < this.middle - 20 ? 'left' : x > this.middle + 20 ? 'right' : 'up');
    }

    dancePart(way) {
      if (this.mode !== 'plays') return;
      const { run, lights, beatSeconds, middle } = this;
      const now = this.beat + clamp((performance.now() - this.frameAt) / 1000, 0, 0.05) / beatSeconds;
      const early = Math.min(HIT.early, beatSeconds * 0.5);
      const late = Math.min(HIT.late, beatSeconds * 0.62);
      const ageOf = (light) => (now - light.beat) * beatSeconds;
      const near = lights.filter((light) => light.state === 'waits' && ageOf(light) >= -early && ageOf(light) <= late).sort((a, b) => Math.abs(ageOf(a)) - Math.abs(ageOf(b)));
      const light = near.find((one) => one.way === way);
      run.presses += 1;
      run.pose = way;
      if (way !== 'up') this.facing = way;
      this.step = { way, at: this.time, count: this.step.count + 1, isHit: Boolean(light) };
      sound.play(way === 'up' ? 'hop' : 'step1', { volume: way === 'up' ? 0.12 : 0.26, tone: way === 'left' ? 3 : 6 });
      if (light) this.catchLight(light, ageOf(light));
      else if (near.length > 0 && !near[0].isWrong) {
        near[0].isWrong = true;
        const word = way !== 'up' && near[0].way !== 'up' ? WRONG[0] : WRONG[1 + (this.step.count % 2)];
        this.showGain(middle, 46, word, 'ball-word is-wrong');
      }
    }

    catchLight(light, age) {
      const { run, middle } = this;
      const grade = Math.abs(age) <= HIT.perfect ? 'perfect' : age > HIT.good ? 'royal' : 'good';
      Object.assign(light, { state: 'hit', grade, at: this.time });
      run.hits += 1;
      if (grade === 'royal') run.late += 1;
      if (light.way !== 'up') run[light.way] += 1;
      this.showChain(true);
      const side = { left: -31, right: 31, up: 0 }[light.way];
      const explain = grade === 'royal' && run.late === 1;
      this.showGain(middle + (explain ? 0 : side), side ? 70 : 46, explain ? ROYAL_WHY : WORDS[grade], `ball-word is-${grade}`);
      if (grade === 'perfect') sound.play('catch', { volume: 0.1, tone: Math.min(12, this.chain) });
      const x = middle + { left: -TILE.width * 1.5, right: TILE.width * 1.5, up: 0 }[light.way];
      this.scatter(x, light.way === 'up' ? 58 : FLOOR_LINE - 2, [0, 0, WHITE, ...LANE[light.way].slice(3)], grade === 'perfect' ? 9 : 5, 0.9);
    }

    showChain(isGood) {
      // Two lights can be caught in either order when their times overlap.
      this.chain = 0;
      for (const light of this.lights) {
        if (light.state === 'waits') break;
        this.chain = light.state === 'hit' ? this.chain + 1 : 0;
      }
      this.run.best = Math.max(this.run.best, this.chain);
      while (this.stage < STAGES.length && this.chain >= STAGES[this.stage]) this.reach(this.stage + 1);
      this.tally.hidden = false;
      this.tally.textContent = this.chain > 1 ? `${this.chain} in a row` : `${this.run.hits} of ${this.run.lights} lights`;
      if (isGood && !wantsLessMotion.matches) this.tally.animate([{ transform: 'scale(1.12)' }, { transform: 'none' }], { duration: 240, easing: SPRING });
    }

    // More and more of them join.
    reach(stage) {
      this.stage = stage;
      this.run.stage = stage;
      this.stagedAt[stage] = this.time;
      this.showGain(this.middle, 35, STAGE_WORDS[stage - 1], 'ball-word is-stage');
      sound.play(['armour', 'whoosh', 'chest', 'cheer'][stage - 1], { volume: [0.4, 0.3, 0.35, 0.4][stage - 1], tone: stage === 2 ? -7 : 0 });
      if (stage === 4 && !wantsLessMotion.matches) {
        for (let i = 0; i < 70; i += 1) this.confetti.push({ x: randomBetween(0, VIEW.width), y: randomBetween(-60, -6), speed: randomBetween(16, 30), turn: randomBetween(0, 6), color: [P.gold[3], P.pink[3], P.blue[3], P.teal[3], P.red[3]][i % 5] });
      }
    }

    // ---- the end of the dance
    settle(before = '') {
      const { picture, changes, words } = this.life.finish();
      this.record = picture;
      this.settledAt = this.time;
      this.noteAt = this.time + (before ? 0.9 : 2.1);
      this.words = `${before} ${picture.hits === 0 ? 'The king tapped his foot, and everybody danced around it.' : `${picture.hits} of ${picture.lights} lights!`} ${words}`.trim();
      this.changes = changes;
      this.differences = this.stockBar.apply(changes);
      this.tally.hidden = true;
    }

    showResult() {
      this.score.hush();
      this.noteAt = null;
      this.mode = 'over';
      const { record, words, changes } = this;
      this.root.closest('.stage').classList.add('is-ball-over');
      const gains = Object.entries(changes).filter(([, amount]) => amount > 0).map(([key, amount]) => `+${amount} ${key}`).join(', ');
      this.showNote(words, { main: 'Good night', song: `They call you "${record.title}" now. ${gains}`, picture: pictureOf(paintPicture(record)) });
      this.goods.carry(this.differences, { x: this.middle, y: 88 });
      this.focusAt = this.time + 1; // not at once: somebody may still be dancing on the space key
      sound.play('win', { volume: 0.4 });
    }

    // ---- the musicians
    hear({ who, row, long, position }) {
      const move = this.moves[who];
      if (!move) return;
      Object.assign(move, { at: this.time - (this.score.position - position) / this.score.speed, row, long, count: move.count + 1 });
    }

    moveOf(who) {
      const { at, row, long, count } = this.moves[who];
      const { position, speed } = this.score;
      let ahead = 9;
      if (this.mode === 'waits' || this.mode === 'plays') {
        for (let step = Math.max(0, Math.floor(position)); step <= position + 3; step += 1) {
          if (heardAt(step) > position && this.plays[who][evenOf(step, 16)]) {
            ahead = (heardAt(step) - position) / speed;
            break;
          }
        }
      }
      const age = this.time - at;
      return { age, ahead, gap: age + ahead, long, row, count, high: 1 - row / 7, time: this.time, position, isIdle: false };
    }

    // The cat has the throne. The others sit on swings: the floor is for dancing.
    setMusicians() {
      const places = SWINGS[this.isWide ? 'wide' : 'phone'];
      this.swings = this.players.filter((who) => who !== 'cat').map((who, i) => ({ who, x: places[i], i }));
      const isFree = ({ x }) => Math.min(99, ...this.swings.map((swing) => Math.abs(swing.x - x)));
      const seen = WINDOWS.filter(({ x, width }) => width === 20 && (this.isWide || x === 115 || x === 82));
      const isBoarded = ({ x }) => [22, 28, 34, 40, 46].some((y) => this.isWall(x - 5, y) && this.isWall(x + 5, y)); // a poor hall has boards before some
      this.window = [...seen].sort((a, b) => isBoarded(a) - isBoarded(b) || (isFree(b) > 13) - (isFree(a) > 13) || Math.abs(a.x - 148) - Math.abs(b.x - 148))[0];
    }

    // ---- two lines of guests, the guard and the goose next to the king
    placeDancers() {
      const free = { left: [...FREE_STYLES], used: new Set() };
      const shift = kingdom.day % FREE_STYLES.length;
      free.left = [...free.left.slice(shift), ...free.left.slice(0, shift)];
      const animals = [...ANIMAL_STYLES];
      const edges = { left: this.middle - 36, right: this.middle + 45 };
      this.dancers = [{ look: guardLookFor(this.kingLevel), style: 'stomp', x: this.middle - 28, y: GUEST_LINE + 1, side: 'left', isGuard: true }];
      free.used.add('stomp');
      this.guests.forEach((guest, i) => {
        const look = lookOf(guest);
        const side = i % 2 ? 'right' : 'left';
        if (!look) return;
        const { front, back } = figureOf(look);
        const [inner, outer] = [Math.max(6, Math.min(front, 11)), Math.max(6, Math.min(back, 11))];
        const x = side === 'left' ? edges.left - inner : edges.right + inner;
        edges[side] = side === 'left' ? x - outer - 1 : x + outer + 1;
        if (x > 5 && x < VIEW.width - 5) this.dancers.push({ look, style: styleFor(look, free, animals), x, y: GUEST_LINE + (i % 4 < 2 ? 0 : -3), side });
      });
      if (kingdom.has('ghost-in-hall') && listenerOf('the-late-king-cuthbert')) this.dancers.push({ look: listenerOf('the-late-king-cuthbert').look, style: 'ghost', x: this.isWide ? (this.window.x === 181 ? 150 : 184) : 32, y: 74, side: this.isWide ? 'right' : 'left' });
      this.dancers.sort((a, b) => a.y - b.y);
    }

    // The drawings are made while the note is read, some in every frame.
    warmUp() {
      const from = performance.now();
      const all = this.dancers.length * 65;
      while (this.warm < all && performance.now() - from < 5) {
        const dancer = this.dancers[this.warm % this.dancers.length];
        const beat = Math.floor(this.warm / this.dancers.length) / 8;
        const isJump = beat > 7.9;
        if (dancer.style !== 'ghost') {
          const pose = isJump ? EVERYBODY_JUMPS(1.5) : STYLES[dancer.style](beat);
          dancerParts(dancer.look, pose, (dancer.side === 'right') !== Boolean(pose.turned), this.game.levels.bread);
        }
        this.warm += 1;
      }
      if (this.warm >= all && this.warm < all + 40) {
        const poses = Object.values(KING_POSES);
        const i = this.warm - all;
        if (i < poses.length * 2) kingParts(this.kingLevel, poses[i >> 1], i % 2 === 1);
        this.warm += 1;
      }
    }

    // ---- every frame
    update(delta) {
      super.update(delta);
      this.frameAt = performance.now();
      const isWide = !PHONE.matches;
      if (this.isWide !== isWide) {
        this.isWide = isWide;
        this.setMusicians();
        this.placeDancers();
      }
      if (this.focusAt !== null && this.time > this.focusAt) {
        this.focusAt = null;
        if (this.note.classList.contains('is-open') && !this.note.contains(document.activeElement)) this.startButton.focus({ focusVisible: false });
      }
      if (this.mode === 'over' && !this.note.classList.contains('is-open')) return;
      this.warmUp();
      if (this.mode === 'waits' || this.mode === 'plays' || (this.mode === 'poses' && this.score.band)) this.score.update(delta);
      if (this.mode === 'plays') this.updateDance();
      this.dark = clamp(this.dark + (this.mode === 'waits' ? -delta : 0), 0, 1);
      this.flash = Math.max(0, this.flash - delta * 2.6);
      this.confetti.forEach((bit) => {
        bit.y += bit.speed * delta;
        bit.turn += delta * 5;
        if (bit.y > 112 && this.stage === 4 && this.mode === 'plays') bit.y = randomBetween(-20, -6);
      });
      if (this.mode === 'poses' && this.settledAt !== null && this.noteAt !== null && this.time > this.noteAt) this.showResult();
      if (this.mode === 'poses' && this.poseAt && this.settledAt === null && this.time > this.poseAt + 0.55) this.takePicture();
    }

    updateDance() {
      const { beat, lights, beatSeconds, dance, middle } = this;
      const late = Math.min(HIT.late, beatSeconds * 0.62) / beatSeconds;
      if (beat < 0) {
        const n = Math.floor(beat);
        this.dark = clamp((beat + COUNT_IN) / (COUNT_IN - 0.5), 0, 1);
        if (n > this.counted && n >= -COUNT_IN) this.showGain(middle, 56, ['One', 'Two', 'Three', 'Dance!'][n + COUNT_IN], 'ball-word is-stage');
        this.counted = Math.max(this.counted, n);
      } else this.dark = 1;
      lights.forEach((light) => {
        if (light.state !== 'waits' || beat < light.beat + late) return;
        light.state = 'missed';
        if (this.run.hits) this.showChain(false);
      });
      const whole = Math.floor(beat);
      if (whole !== this.lastWhole && whole >= 0) this.onBeat(whole);
      this.lastWhole = whole;
      if (beat >= dance.beats + late) this.pose();
    }

    onBeat(beat) {
      if (wantsLessMotion.matches || beat >= this.dance.beats) return;
      if (this.stage >= 1) this.puff(this.middle - 27, GUEST_LINE, P.purple[3], 3, { spread: 12, rise: 3, size: 2, seconds: 0.4 });
      if (this.stage >= 3) [30, 64].forEach((x) => this.puff(x, 89, P.plaster[2], 2, { spread: 12, rise: 3, size: 2, seconds: 0.4 }));
    }

    pose() {
      this.mode = 'poses';
      this.poseAt = this.time;
      this.settledAt = null;
      this.noteAt = null;
    }

    takePicture() {
      if (!wantsLessMotion.matches) this.flash = 1;
      sound.play('stamp', { volume: 0.4, tone: 9 });
      clapping();
      this.settle();
    }

    // ---- drawing. First what never moves.
    buildHall() {
      const { room, ceiling } = this.game;
      const shape = new PixelLayer(VIEW.width, PLACE_HEIGHT);
      shape.stamp(ceiling);
      shape.stamp(room.hall, 0, CEILING_HEIGHT);
      const night = new PixelLayer(VIEW.width, PLACE_HEIGHT);
      night.stamp(shape);
      night.context.globalCompositeOperation = 'multiply';
      night.rect(0, 0, VIEW.width, PLACE_HEIGHT, NIGHT);
      night.context.globalCompositeOperation = 'destination-in';
      night.stamp(shape);
      const { data } = shape.context.getImageData(0, 0, VIEW.width, PLACE_HEIGHT);
      this.isWall = (x, y) => x >= 0 && x < VIEW.width && data[((Math.round(y) + CEILING_HEIGHT) * VIEW.width + Math.round(x)) * 4 + 3] > 0;
      Object.assign(this, { day: shape, night });
      const floor = new PixelLayer(TILE.width * TILE.count + 1, TILE.height * 3 + 1);
      floor.rect(0, 0, floor.width, floor.height, OUTLINE);
      for (let row = 0; row < 3; row += 1) {
        for (let i = 0; i < TILE.count; i += 1) {
          const [x, y] = [i * TILE.width + 1, row * TILE.height + 1];
          const ramp = (i + row) % 2 ? ['#2f2a6e', '#3b3787'] : ['#46246f', '#572f88'];
          floor.rect(x, y, TILE.width - 1, TILE.height - 1, ramp[0]);
          floor.rect(x, y, TILE.width - 1, 1, ramp[1]);
          floor.rect(x, y, 1, TILE.height - 1, ramp[1]);
        }
      }
      this.floor = floor;
      this.beam = buildBeam({ half: 21, lean: 0, foot: 4 }, FLOOR_LINE + CEILING_HEIGHT, 0.4);
    }

    // How far something above the hall swings, in squares at its lower end.
    get swing() {
      if (this.stage < 4 || this.mode === 'over' || wantsLessMotion.matches || !this.stagedAt[4]) return 0;
      const share = Math.min(1, (this.time - this.stagedAt[4]) / 3) * (this.mode === 'poses' ? Math.max(0, 1 - (this.time - this.poseAt) / 2.4) : 1);
      return 11 * share * swayOf(this.beat, 4);
    }

    draw() {
      const { painter, game, dark, middle, time } = this;
      const beat = this.score ? this.beat : 0;
      game.town.draw(painter, VIEW_AT_NIGHT, game.outside);
      if (this.stage >= 2) this.drawMonster(beat);
      if (dark < 1) painter.stamp(this.day, 0, -CEILING_HEIGHT);
      if (dark > 0) painter.faded(Math.ceil(dark * 4) / 4, () => painter.stamp(this.night, 0, -CEILING_HEIGHT));
      if (dark > 0.5) this.drawMirrorLight(beat);
      this.drawFloor(beat);
      this.drawThrone(beat);
      this.swings.forEach((swing) => this.drawSwing(swing, beat));
      if (dark > 0.5) painter.faded(0.75, () => painter.stamp(this.beam.layer, middle - this.beam.x, FLOOR_LINE - this.beam.y));
      this.dancers.forEach((dancer, i) => this.drawDancer(dancer, i, beat));
      this.drawGoose(beat);
      this.drawLanes(beat);
      this.drawKing(beat);
      this.drawDrops(beat);
      this.drawLamps(beat);
      this.confetti.forEach(({ x, y, turn, color }) => { if (y > -5) painter.rect(x + Math.sin(turn) * 3, y, Math.sin(turn * 1.7) > 0 ? 2 : 1, 2, color); });
      this.drawSparks();
      if (this.flash > 0) painter.faded(smooth(this.flash) * 0.85, () => painter.rect(0, -CEILING_HEIGHT, VIEW.width, PLACE_HEIGHT, '#fffbe8'));
      if (time < 0) this.time = 0;
    }

    // Squares of light that run over the walls, as from a real ball: slow in the middle, quick at the sides.
    drawMirrorLight(beat) {
      const { painter, middle } = this;
      const isStill = wantsLessMotion.matches;
      const turn = isStill ? 0.4 : beat * 0.1 + 0.035 * (1 - fallOf(beat, 5));
      const pulse = isStill ? 0.3 : 0.24 + 0.26 * fallOf(beat, 3);
      const colors = LIGHT_COLORS[evenOf(Math.floor(beat / 16), 4)];
      for (let i = 0; i < 64; i += 1) {
        const angle = evenOf(i * 0.61803 + turn * (i % 2 ? 1 : 1.0), 1) * Math.PI * 2;
        const front = Math.cos(angle);
        if (front < 0.06) continue;
        const x = Math.round(middle + (Math.sin(angle) * 112) / (0.45 + 0.55 * front));
        const y = Math.round(-2 + (i % 11) * 7.4 + (1 - front) * 8);
        const size = front < 0.5 ? 4 : 3;
        if (y > 86 || !this.isWall(x, y) || !this.isWall(x + size - 1, y + 2)) continue;
        painter.faded(pulse * Math.min(1, front * 2.2), () => painter.rect(x, y, size, 3, colors[i % 2]));
      }
    }

    // The floor is lit from below: one half of the squares on each beat. With a longer chain the front row lights up.
    drawFloor(beat) {
      const { painter, middle, dark, chain } = this;
      if (dark < 0.25) return;
      const left = middle - (TILE.width * TILE.count) / 2;
      painter.stamp(this.floor, left - 0.5, TILE.top - 0.5);
      const isPlaying = this.mode === 'plays' && beat >= 0;
      const glow = wantsLessMotion.matches ? 0.16 : 0.05 + 0.26 * fallOf(beat, 3);
      const half = evenOf(Math.floor(beat), 2);
      const lit = isPlaying ? Math.min(TILE.count, chain) : 0;
      for (let row = 0; row < 3; row += 1) {
        for (let i = 0; i < TILE.count; i += 1) {
          const place = i > 5 ? (i - 6) * 2 : (5 - i) * 2 + 1; // from the middle to the sides
          const isLit = row === 2 && place < lit;
          if (!isLit && (i + row) % 2 !== half) continue;
          painter.faded(isLit ? 0.55 + glow : glow, () => painter.rect(left + i * TILE.width + 0.5, TILE.top + row * TILE.height + 0.5, TILE.width - 1, TILE.height - 1, isLit ? [P.gold[3], P.pink[3], P.blue[3], P.teal[3]][(place >> 1) % 4] : P.purple[4]));
        }
      }
    }

    // The lights on the floor: they hop from square to square and arrive on the beat.
    drawLanes(beat) {
      const { painter, middle, lights, mode, time } = this;
      if (mode !== 'plays' && mode !== 'rests') return;
      const y = TILE.top + TILE.height + 0.5;
      const xOf = (way, place) => middle + 0.5 + (way === 'left' ? -1 - place : place) * TILE.width; // the king needs two squares for himself
      ['left', 'right'].forEach((way) => painter.faded(0.65, () => painter.stamp(thing(`mark${way}`, () => drawMark(way)), xOf(way, 1), y)));
      lights.forEach((light) => {
        const left = light.beat - beat; // beats until it arrives
        if (light.isPast || light.way === 'up' || left > LEAD || left < -1.2) return;
        const layer = thing(`tile${light.way}`, () => drawTile(light.way));
        if (light.state === 'hit') {
          const age = time - light.at;
          if (age < 0.3) painter.faded(1 - age / 0.3, () => painter.rect(xOf(light.way, 1) - 2 - age * 14, y - 1, TILE.width + 3 + age * 28, TILE.height + 1, WHITE));
          return;
        }
        const whole = Math.ceil(left);
        const hop = wantsLessMotion.matches ? 0 : smooth(shareOf(whole - left, 0.62, 0.38));
        const place = left > 0 ? 1 + whole - hop : 1;
        const lift = left > 0 ? 3 * arch(hop) : 0;
        painter.faded(left < 0 ? Math.max(0, 1 + left / 1.2) : left > LEAD - 0.5 ? (LEAD - left) * 2 : 1, () => painter.stamp(layer, xOf(light.way, place), y - lift));
        if (left > 0 && left < 1) painter.faded(0.35 * (1 - left), () => painter.rect(xOf(light.way, 1), y, TILE.width - 1, TILE.height - 1, WHITE));
      });
    }

    // The lights that fall from the helmet.
    drawDrops(beat) {
      const { painter, middle, lights, mode, time } = this;
      if (mode !== 'plays' && mode !== 'rests') return;
      const [from, to] = [BALL_Y + 8, 59];
      lights.forEach((light) => {
        const left = light.beat - beat;
        if (light.isPast || light.way !== 'up' || left > LEAD || left < -0.9) return;
        if (light.state === 'hit') {
          const age = (time - light.at) / 0.34;
          if (age < 1) [[-1, 0], [1, 0], [0, -1], [-0.7, -0.7], [0.7, -0.7]].forEach(([x, y]) => painter.rect(middle + x * (4 + age * 13) - 1, to - 6 + y * (4 + age * 13), 2, 2, age < 0.5 ? WHITE : P.gold[3]));
          return;
        }
        const whole = Math.ceil(left);
        const hop = wantsLessMotion.matches ? 0 : shareOf(whole - left, 0.62, 0.38) ** 2;
        const place = left > 0 ? (whole - hop) / LEAD : 0;
        const y = left > 0 ? to + (from - to) * place : to - left * 26;
        painter.faded(left < 0 ? Math.max(0, 1 + left / 0.9) : 1, () => painter.stamp(thing('drop', drawDrop), middle - 6.5, y - 11));
      });
    }

    drawThrone(beat) {
      const { painter, game, stage, mode } = this;
      const { seatLayers } = game.room;
      const growth = KING_SCALE / ROOM_SCALE;
      const hops = stage >= 3 && mode !== 'over' && !wantsLessMotion.matches;
      const lift = hops ? 3.4 * flyOf(beat, 0.5) : 0;
      const left = KING_PLACE.x - THRONE.x * growth;
      const top = KING_PLACE.y - 6 - SEAT_FLOOR * growth - lift;
      painter.stamp(seatLayers.behind, left, top, KING_SCALE);
      if (this.players.includes('cat')) DRAW.cat(painter, KING_PLACE.x, top + (seatLayers.kingY + 3) * growth, this.moveOf('cat'));
      painter.stamp(seatLayers.front, left, top, KING_SCALE);
    }

    drawSwing({ who, x, i }, beat) {
      const { painter } = this;
      const sway = wantsLessMotion.matches ? 0 : 1.5 * Math.sin((beat * Math.PI) / 4 + i * 1.3);
      const at = x + sway;
      const isClock = who === 'clock';
      const half = isClock ? 7 : PLANK / 2 - 1;
      const bottom = isClock ? SWING_Y - 16 : SWING_Y + 1;
      [-1, 1].forEach((side) => {
        for (let y = -CEILING_HEIGHT; y < bottom; y += 4) painter.rect(at + side * half - 0.5 - (sway * (bottom - y)) / 70, y, 1, Math.min(4, bottom - y), y % 8 ? P.wood[4] : P.wood[3]);
      });
      if (!isClock) painter.stamp(thing('plank', () => outlinedThing(PLANK + 4, 5, (part) => {
        part.rect(1, 1, PLANK + 2, 3, P.wood[3]);
        part.rect(1, 1, PLANK + 2, 1, P.wood[4]);
        part.rect(1, 3, PLANK + 2, 1, P.wood[2]);
      })), at - PLANK / 2 - 2, SWING_Y - 1);
      DRAW[who](painter, at, SWING_Y, this.moveOf(who));
    }

    // What somebody does right now.
    moveNow({ style, isGuard }, i, beat) {
      const { mode, stage } = this;
      if (mode === 'poses' || mode === 'over') {
        const age = this.poseAt ? this.time - this.poseAt : 9;
        return { legs: 'stand', arms: POSES[(i + kingdom.day) % POSES.length], mouthOpen: i % 3 === 0, sink: 2 * Math.exp(-age * 7) };
      }
      if (mode === 'waits' || beat < 0) return wantsLessMotion.matches ? CALMLY(beat, i) : WAITING(beat, i);
      if (isGuard && stage < 1) return { legs: turnOf(beat) > 0.6 ? 'reach' : 'stand', arms: ['hang', 'hang'], smiling: false }; // on duty. Only his foot does not know it
      if (wantsLessMotion.matches) {
        const { legs, arms } = stage >= 4 && evenOf(beat, 8) < 4 ? { legs: 'stand', arms: ['up', 'up'] } : (STYLES[style] ?? STYLES.sway)(Math.floor(beat));
        return { legs, arms };
      }
      if (stage >= 4 && evenOf(beat, 8) < 4) return EVERYBODY_JUMPS(beat);
      return STYLES[style](beat);
    }

    drawDancer(dancer, i, beat) {
      const { painter, game } = this;
      const { look, style, x, y, side } = dancer;
      if (style === 'ghost') {
        this.drawGhost(dancer, beat);
        return;
      }
      const move = this.moveNow(dancer, i, beat);
      const isFlipped = (side === 'right') !== Boolean(move.turned);
      const isBlinking = (this.time + i * 1.7) % 5.1 < BLINK_LENGTH && this.mode === 'waits';
      const parts = dancerParts(look, isBlinking ? { ...move, eyesClosed: true } : move, isFlipped, game.levels.bread);
      drawShadow(painter, x, y - 1, 7 - Math.min(3, (move.lift ?? 0) / 4), 0.3);
      stampDancer(painter, parts, x, y, { ...move, headX: (move.headX ?? 0) * (isFlipped ? -1 : 1) });
    }

    // He turns, sinks into the floor, and comes up again on the beat. For a ghost that is nothing.
    drawGhost({ look, x, y }, beat) {
      const { painter } = this;
      const isDancing = this.mode === 'plays' && beat >= 0 && !wantsLessMotion.matches;
      const now = evenOf(beat, 8);
      const isTurning = isDancing && now >= 2 && now < 4;
      const down = isDancing && now >= 4 && now < 7 ? 44 * smooth(shareOf(now, 4, 1.6)) : isDancing && now >= 7 ? 44 * (1 - overshoot(now - 7)) : 0;
      const isFlipped = isTurning ? Math.floor(now * 4) % 2 === 0 : now >= 1;
      const parts = personSprite(look, { ...STANDING, mouthOpen: now < 1 && isDancing }, isFlipped, 1);
      const lift = 3 + (wantsLessMotion.matches ? 0 : 1.5 * Math.sin(this.time * 2)) + (isTurning ? 5 * arch((now - 2) / 2) : 0);
      painter.within(x - 26, -CEILING_HEIGHT, 52, y + CEILING_HEIGHT + 2, () => painter.faded(0.82, () => stampDancer(painter, parts, x + (isDancing ? 5 * swayOf(beat, 8) : 0), y + down, { lift })));
    }

    drawGoose(beat) {
      const { painter, stage, middle, mode } = this;
      const at = { x: middle + 34, y: GUEST_LINE + 2 };
      const hasGlasses = stage >= 3;
      let pose = { neckY: fallOf(beat, 4), neckX: 0 };
      if (mode === 'poses' || mode === 'over') pose = { wing: 'both', legs: 'one', isOpen: true, neckY: -3 };
      else if (mode === 'plays' && beat >= 0) {
        const phrase = Math.floor(beat / 8);
        const wild = stage >= 4 && evenOf(beat, 8) < 4;
        if (wantsLessMotion.matches) pose = { neckX: evenOf(Math.floor(beat), 2) ? 3 : 0, wing: phrase % 2 && evenOf(beat, 4) < 2 ? 'front' : 'down' };
        else if (wild) pose = { ...EVERYBODY_JUMPS(beat), legs: evenOf(beat, 2) > 1.1 ? 'air' : 'stand', wing: evenOf(beat, 2) > 1.1 ? 'both' : 'down', neckY: evenOf(beat, 2) > 1.1 ? -4 : 2, isOpen: evenOf(beat, 2) > 1.1 };
        else pose = GOOSE_MOVES[phrase % Math.min(5, 3 + stage)](beat);
      }
      drawShadow(painter, at.x + (pose.x ?? 0), at.y - 1, 9, 0.3);
      drawGoose(painter, at.x + (pose.x ?? 0), at.y, { ...pose, hasGlasses, isFlipped: !pose.isFlipped, sink: 0 });
    }

    // It comes up slowly, looks round, and then it nods. It will nod for days.
    drawMonster(beat) {
      const { painter, mode } = this;
      const { x, width, top } = this.window;
      const age = this.stagedAt[2] === undefined ? 9 : this.time - this.stagedAt[2];
      const rise = wantsLessMotion.matches ? 1 : overshoot(shareOf(age, 0, 1.1));
      const nod = age < 1.5 || wantsLessMotion.matches || mode === 'over' ? 0 : 3.6 * fallOf(beat, 4);
      const isClosed = age > 2 && nod > 1.4;
      const isSinging = this.stage >= 4 || mode === 'poses';
      const y = top + 14 + (1 - rise) * 44 + nod;
      painter.within(x - width / 2, top - 6, width, 70, () => {
        painter.stamp(thing('neck', drawMonsterNeck), x - 8, y + 17 - nod * 0.4);
        painter.stamp(thing(`monster${isClosed}${isSinging}`, () => drawMonster(isClosed, isSinging)), x - 14, y - 6);
      });
    }

    // The crown wheel with the candles, and the helmet under it.
    drawLamps(beat) {
      const { painter, middle, dark, swing, time } = this;
      const at = (y) => middle + (swing * (y + CEILING_HEIGHT)) / 40;
      for (let y = -CEILING_HEIGHT; y < 2; y += 1) painter.rect(at(y) - 0.5, y, 1, 1, y % 2 ? P.stone[3] : P.stone[2]);
      painter.stamp(thing('chandelier', drawChandelier), at(6) - 25, 1);
      CANDLES.forEach((x, i) => {
        const isLit = dark < (Math.abs(i - 2) + 1) / 4;
        const [left, top] = [at(6) - 25 + x, 3];
        if (isLit) {
          const flicker = wantsLessMotion.matches ? 0 : 0.5 * Math.sin(time * 9 + i * 2);
          painter.rect(left - 1, top - 3 - flicker, 2, 3 + flicker, P.orange[3]);
          painter.rect(left - 0.5, top - 2, 1, 2, P.gold[4]);
        } else if (dark < 1) painter.rect(left - 0.5 + Math.sin(time * 5 + i), top - 3 - dark * 5, 1, 3, P.stone[3]);
      });
      const y = -1 + smooth(dark) * (BALL_Y - 10);
      const turns = wantsLessMotion.matches ? 0 : beat * 0.07 + time * 0.02;
      for (let row = 13; row < y + 2; row += 1) painter.rect(at(row) - 0.5, row, 1, 1, P.stone[2]);
      painter.stamp(helmetFrame(turns), at(y + 12) - 11.5, y);
      const star = evenOf(Math.floor(beat * 2), 5);
      if (dark === 1 && !wantsLessMotion.matches && turnOf(beat * 2) < 0.4) {
        const [starX, starY] = [at(y + 12) + [-6, 4, -2, 6, 0][star], y + [9, 8, 16, 14, 11][star]];
        painter.rect(starX - 2, starY, 5, 1, WHITE);
        painter.rect(starX, starY - 2, 1, 5, WHITE);
      }
    }

    // ---- the king
    drawKing(beat) {
      const { painter, step, middle, beatSeconds, mode, kingLevel } = this;
      const age = this.time - step.at;
      const isCalm = wantsLessMotion.matches;
      let pose = 'stand';
      let isFlipped = this.facing === 'left';
      let crown = 0;
      let x = middle;
      const move = { lift: 0, sink: 0, headDrop: 0, lean: 0 };
      if (mode === 'poses' || mode === 'over') {
        const { pose: last } = this.run ?? { pose: 'tap' };
        const since = this.poseAt ? this.time - this.poseAt : 9;
        pose = last;
        isFlipped = last === 'left';
        move.sink = 1.6 * Math.exp(-since * 7);
        if (last !== 'up' && last !== 'tap') x += last === 'left' ? -5 : 5;
      } else if (step.way !== 'tap' && age < beatSeconds * 0.92) {
        const side = { left: -1, right: 1, up: 0 }[step.way];
        const hold = Math.max(0.16, beatSeconds * 0.56);
        if (side === 0) {
          const air = Math.min(0.4, beatSeconds * 0.86);
          const share = shareOf(age, 0, air);
          pose = share < 1 ? 'up' : 'ready';
          move.lift = isCalm ? 0 : 11 * arch(share);
          move.sink = share < 1 ? 0 : 2.6 * Math.exp(-(age - air) * 14);
          crown = isCalm ? 0 : 7 * arch(shareOf(age, air * 0.3, air * 0.95));
        } else {
          const go = isCalm ? 1 : slowDown(shareOf(age, 0, 0.11));
          const home = smooth(shareOf(age, hold, beatSeconds * 0.92 - hold));
          pose = age < 0.05 && !isCalm ? 'tap' : home > 0.05 ? 'stand' : STEP_POSES[step.count % STEP_POSES.length];
          x += side * 17 * go * (1 - home);
          move.lean = isCalm ? 0 : side * 2.4 * Math.exp(-age * 5) - side * 1.6 * arch(home);
          move.lift = isCalm ? 0 : 2.5 * arch(shareOf(age, 0, 0.11)) + 1.6 * arch(home);
          move.sink = isCalm || age < 0.11 ? 0 : 2.4 * Math.exp(-(age - 0.11) * 12);
          crown = isCalm ? 0 : 2.4 * arch(shareOf(age, 0.09, 0.2));
        }
      } else {
        const next = this.lights?.find((light) => light.state === 'waits');
        const left = next ? (next.beat - beat) * beatSeconds : 9;
        const ready = mode === 'plays' ? smooth(clamp(1 - left / 0.32, 0, 1)) : 0;
        const isUp = turnOf(beat) > 0.52;
        pose = ready > 0.3 && this.run?.presses > 0 ? 'ready' : isUp ? 'hipsTap' : 'hips';
        if (mode === 'waits') pose = isUp ? 'tap' : 'stand';
        if (!isCalm) {
          move.sink = 1.3 * fallOf(beat, 5) + 1.6 * ready;
          move.headDrop = 1.1 * fallOf(beat, 4);
          if (ready > 0 && next.way !== 'up' && this.run?.presses > 0) move.lean = (next.way === 'left' ? -1.6 : 1.6) * ready;
        }
      }
      const parts = kingParts(kingLevel, { ...KING_POSES[pose], ...(this.time % 4.7 < BLINK_LENGTH ? { eyesClosed: true } : {}) }, isFlipped);
      drawShadow(painter, x, FLOOR_LINE - 1, 9 - Math.min(4, move.lift / 3), 0.4);
      stampDancer(painter, parts, x, FLOOR_LINE, move, crown, KING_SCALE);
    }
  }

  ROOMS.ball = BallRoom;
}
