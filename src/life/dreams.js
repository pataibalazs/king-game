// In some nights the king dreams. Here is when he does and what of, what he brings home from there, what he tells in the
// morning, and the page about it in his book. The dreams themselves are in rooms/dream.js.
//   goal: so many catches bring the most.   key: what he brings home.   thing: what stays in the hall after the first time
//   tales: what he tells in the morning. The first one is for the first time.
const DREAMS = {
  bed: {
    title: 'The flying bed', goal: 34, key: 'gold', thing: 'A star in a jar',
    tales: [
      'I flew over the town in my bed. One star held on to my sleeve. Look, it is still here!',
      'I flew again! A sheep jumped over me and counted: "One king."',
      'The moon yawned at me. That is very rude for somebody so round.',
      'Three geese overtook my bed. They did not even say good night.',
    ],
  },
  kings: {
    title: 'Everybody is me', goal: 4, key: 'people', thing: 'A goose who thinks that she is the king',
    tales: [
      'Everybody was me, and one of me was a goose. There she goes, and she still has my crown!',
      'I stood in a queue of kings. I asked myself for bread, and I said no.',
      'Five kings, five crowns, and nobody wanted to wash the dishes.',
      'The goose was a very good king. She listened to everybody.',
    ],
  },
  cat: {
    title: 'Supper with a cat', goal: 48, key: 'bread', thing: 'A very large paw print',
    tales: [
      'I was as small as a mouse on my own supper table. And now look at the floor!',
      'The cat was as big as a house, and the house wanted to play with me.',
      'I hid in a teacup in my dream. It was not empty.',
      'I ran over my own birthday cake. It was not even my birthday.',
    ],
  },
  hall: {
    title: 'The hall turns over', goal: 34, key: 'wood', thing: 'A clog on the ceiling',
    tales: [
      'The hall turned over, and we all fell up. One clog has not come down yet.',
      'I walked on the ceiling all night. It needs a carpet.',
      'Everybody fell up, but nobody lost his place in the queue. Good people!',
      'My clogs went for a walk without me. They were back at six.',
    ],
  },
  bread: {
    title: 'Bread that talks', goal: 24, key: 'gold', thing: 'A loaf that floats',
    tales: [
      'The bread could fly, and it told me secrets. This one wanted to come home with me.',
      'A small roll whispered into my ear. Now I know everything, and I have crumbs in there.',
      'I popped a secret, and it was about me. I will not say which one.',
      'The bread told me everything. Then I ate the witness.',
    ],
  },
};

const dreams = (() => {
  const FIRST_NIGHT = 2;
  const EVERY = [2, 3]; // days
  const LATEST = 1; // nights that a dream waits when the evening is full already
  const GOODS = { least: 3, most: 8 };
  const ENOUGH = 0.45; // this part of a dream has to be seen, or it comes back another night
  const HINT_CHANCE = 0.6;
  const EARLY = ['It was just getting good. Who woke me up?', 'I was nearly somewhere. Now I am here again.', 'Half a dream is like half a sandwich. Somebody else has the rest.'];
  // What comes today was in the dream already. These have to be true.
  const GUEST_HINTS = ['And why did {name} have wings?', '{name} flew past and waved. How strange!', 'Then {name} came by, with two small wings.', '{name} was there too, up in the air. We both said hello.'];
  const TROUBLE_HINTS = { fire: 'It also smelled of smoke. That was surely the toast.', flood: 'My socks were wet in it. I hope that means nothing.', robbers: 'Somebody on tiptoe carried my throne past me.', dragon: 'And all the time somebody far away said HIC.' };
  const SEASON_HINTS = { spring: 'There were flowers all over it. Did you see any?', summer: 'It was as warm in there as in a bowl of soup.', autumn: 'Red leaves fell on my nose the whole time.', winter: 'It snowed in there. My toes are still cold.' };
  const STARTLED = { at: 0.5, hop: 0.36, looks: 2, waits: 6 }; // seconds of the morning
  const TELLING = { before: 0.5, least: 3.4, letters: 17 }; // seconds until he speaks, and letters that are read in a second
  const { gold, white, wood, purple, blue } = PALETTE;
  const { clog, flipSide, crownedGoose, talkingLoaf } = dreamKit;

  // ---- the king with a crown that has slipped. Everything else of him is as always, see drawKingFor() in prosperity.js.
  const drawStartledKing = (level, eyesClosed) => {
    const { rows, colors } = kingDesign(level);
    const crown = rows.slice(0, 5);
    const headRows = ['', '', '....HHHHHH........', '...HHHHHHHHh......', '...HHHHHHHHHh.....', ...rows.slice(5, KING_HEAD_ROW_COUNT)];
    if (eyesClosed) headRows[7] = headRows[7].replaceAll('E', 'S');
    const body = new PixelLayer(24, 40);
    const head = new PixelLayer(24, 40);
    body.map(rows.slice(KING_HEAD_ROW_COUNT), colors, 3, 6 + KING_HEAD_ROW_COUNT);
    decorateKing(body, level);
    head.map(headRows, colors, 3, 6);
    crown.forEach((row, y) => [...row].forEach((letter, x) => {
      if (colors[letter]) head.dot(3 + x + 2, 6 + y + Math.round((x - 6) * 0.5) + 1, colors[letter]);
    }));
    const finished = new PixelLayer(24, 40);
    finished.outlined((layer) => [body, head].forEach((piece) => layer.stamp(piece)));
    return splitDrawing(finished, [[body, 'body'], [head, 'head']], 'body');
  };

  // ---- what stays in the hall
  const pictures = {};
  const picture = (name, make) => (pictures[name] ??= make());

  const drawJar = () => outlinedThing(15, 20, (part) => {
    part.rect(4, 1, 7, 3, wood[3]);
    part.rect(4, 1, 7, 1, wood[4]);
    part.rect(3, 5, 9, 1, blue[4]);
    part.rect(2, 6, 11, 11, '#5f7fb8');
    part.rect(3, 17, 9, 1, '#4a5f9c');
    part.rect(3, 7, 9, 9, '#7ba3d0');
    part.rect(3, 7, 1, 7, '#d6f0fb');
  });

  const drawPaw = () => {
    const layer = new PixelLayer(34, 17);
    [[17, 11, 9, 5], [5, 7, 3.6, 2.6], [12.5, 3.4, 3.6, 2.6], [21.5, 3.4, 3.6, 2.6], [29, 7, 3.6, 2.6]].forEach(([x, y, wide, high]) => layer.blob(x, y, wide, high, [purple[0], purple[0], purple[0], purple[0], purple[0]]));
    layer.context.globalCompositeOperation = 'destination-out';
    layer.blob(17, 17.5, 4.5, 2.5, Array(5).fill('#ffffff'));
    return layer;
  };

  const JAR = { x: 154, y: 109 };
  const LOAF = { x: 91, y: 19, string: 15 };
  const PAW = { x: 179, y: 103 };
  const GOOSE = { y: 77, speed: 11, every: 34, right: 214, left: 66, looksAt: 116, looks: 3.2, comes: 5 };
  const CLOG = { from: 78, to: 146, every: 7, step: 3 };
  const clogPlace = (turn) => {
    const length = CLOG.to - CLOG.from;
    const way = (turn * CLOG.step * 4) % (length * 2);
    return CLOG.from + (way > length ? length * 2 - way : way);
  };

  // Each thing is drawn where it belongs: outside, on the wall, on the floor or in front. The first one tells about it with sparks.
  const THINGS = {
    bed: {
      spot: { x: JAR.x, y: JAR.y - 9 },
      y: JAR.y,
      drawStanding(painter, time, { dim = 0 } = {}) {
        const layer = picture('jar', drawJar);
        painter.stamp(picture('shadow', () => {
          const shadow = new PixelLayer(14, 4);
          drawShadow(shadow, 7, 2, 7, 0.28);
          return shadow;
        }), JAR.x - 7, JAR.y - 3);
        stampShaded(painter, layer, JAR.x - 7.5, JAR.y - 19, dim);
        painter.stamp(dreamKit.star(1), JAR.x - 9.5, JAR.y - 17 + Math.sin(time * 1.7) * 0.8);
      },
      drawInDark(painter, time, darkness) {
        const beat = 0.8 + 0.2 * Math.sin(time * 2.1);
        painter.faded(darkness * beat, () => painter.stamp(picture('shine', () => {
          const layer = new PixelLayer(48, 48);
          dreamKit.glow(layer, 24, 24, 24, gold[1], 0.34);
          dreamKit.glow(layer, 24, 24, 15, gold[2], 0.5);
          return layer;
        }), JAR.x - 24, JAR.y - 32));
        painter.faded(darkness, () => this.drawStanding(painter, time));
      },
    },
    hall: {
      spotAt: (time) => ({ x: clogPlace(Math.floor(time / CLOG.every)), y: 4 }),
      // It goes for a walk now and then, upside down.
      drawOnWall(painter, time) {
        const turn = Math.floor(time / CLOG.every);
        const now = clogPlace(turn);
        const next = clogPlace(turn + 1);
        const steps = clamp((time % CLOG.every) / 0.32, 0, 4);
        const share = wantsLessMotion.matches ? 1 : (Math.floor(steps) + smooth(steps % 1)) / 4;
        const hop = steps < 4 && !wantsLessMotion.matches ? arch(steps % 1) * 2 : 0;
        const layer = picture(`clog${next < now}`, () => clog(true, next < now));
        painter.stamp(layer, now + (next - now) * share - 8, -0.6 + hop);
      },
    },
    cat: {
      spot: { x: PAW.x, y: PAW.y },
      drawBehindPeople(painter) {
        painter.faded(0.42, () => painter.stamp(picture('paw', drawPaw), PAW.x - 17, PAW.y - 8));
      },
    },
    kings: {
      spot: { x: GOOSE.looksAt, y: 58 },
      // The goose walks past the windows, looks in for a while, and walks on.
      drawOverTown(painter, time) {
        const [first, second] = [(GOOSE.right - GOOSE.looksAt) / GOOSE.speed, (GOOSE.looksAt - GOOSE.left) / GOOSE.speed];
        const age = time % GOOSE.every;
        if (age > first + GOOSE.looks + second) return;
        const isLooking = age > first && age < first + GOOSE.looks;
        const way = isLooking ? first : age > first ? age - GOOSE.looks : age;
        const layer = picture(`goose${isLooking}`, () => flipSide(crownedGoose(isLooking ? 'looks' : 'walks')));
        painter.stamp(layer, GOOSE.right - way * GOOSE.speed - 11, GOOSE.y - 38 + (isLooking ? 0 : Math.abs(Math.sin(way * 5)) * 1.2));
      },
    },
    bread: {
      spot: { x: LOAF.x, y: LOAF.y },
      drawInFront(painter, time) {
        const { x, y, layer } = this.now(time);
        for (let row = 0; row < LOAF.string; row += 1) {
          const share = row / LOAF.string;
          painter.rect(x + Math.sin(share * 5 + time * 1.4) * share * 2.4, y + 7 + row, 1, 1.1, row % 4 ? white[3] : white[1]);
        }
        painter.stamp(layer, x - 11, y - 8);
      },
      now(time) {
        const isAsleep = time % 23 > 15 || time % 5.3 < BLINK_LENGTH;
        return { x: LOAF.x + Math.sin(time * 0.6) * 1.8, y: LOAF.y + Math.sin(time * 0.95) * 1.4, layer: talkingLoaf('loaf', isAsleep ? 'asleep' : 'awake') };
      },
    },
  };

  class Dreams {
    constructor() {
      this.example = {
        seen: listed({ count: wholeFrom(0), best: wholeFrom(0), last: wholeFrom(0) }), doneOn: wholeFrom(0), nextOn: wholeFrom(0), news: false,
        plan: maybe({ day: wholeFrom(1), id: '', seed: wholeFrom(1), hint: { kind: '', name: '' } }),
        tale: maybe({ id: '', words: '', isNew: false }),
      };
      this.seen = {}; // id -> how often it was dreamt, the most that was caught, and the last day
      this.doneOn = 0; // the day whose night is over
      this.nextOn = 0; // not before the night of this day
      this.news = false; // a page of the book that nobody has read yet
      this.plan = null; // the dream of tonight: after a reload it is the same one
      this.tale = null; // what he will tell in the morning
      this.isAsleep = false;
      this.isNap = false; // dreamt again for fun, from the book
      this.gain = []; // what has to fly to the numbers in the morning
      this.wakes = null; // seconds since the light came back
      this.telling = null; // seconds since he began to speak
      this.fullEvening = 0; // the day of an evening with a window of its own
      this.sparkles = null;
      this.time = 0;
    }

    start() {
      this.buildBubble();
      kingsBook.addPage({ id: 'dreams', title: 'Dreams', order: 6, isShown: () => this.count > 0, hasNews: () => this.news, show: (page) => this.showPage(page) });
      if (this.tale && kingdom.game.state !== 'evening') this.isLate = true; // the page was closed in the night
    }

    get count() {
      return Object.keys(DREAMS).filter((id) => this.seen[id]?.count > 0).length;
    }

    get tonight() {
      return this.plan;
    }

    // ---- the evening
    // Asked in every frame of the bedtime, after all the windows. Whether the king is dreaming, or begins now.
    holds() {
      if (this.isAsleep) return true;
      const { day } = kingdom;
      if (day < FIRST_NIGHT || this.doneOn === day || day < this.nextOn) return false;
      if (kingdom.part('ball')?.doneOn === day) return false;
      if (this.fullEvening === day && this.nextOn > 0 && day < this.nextOn + LATEST) return false;
      if (this.plan?.day !== day) this.plan = this.planFor(day);
      this.isNap = false;
      this.fallAsleep();
      return true;
    }

    // Those that he has not had yet come first, then the one that was the longest ago.
    planFor(day) {
      const ids = Object.keys(DREAMS);
      const id = ids.find((other) => !this.seen[other]?.count) ?? [...ids].sort((a, b) => this.seen[a].last - this.seen[b].last)[Math.floor(noiseAt(day, 4) * 2)];
      return { day, id, seed: day, hint: this.hintFor(day + 1) };
    }

    // The queue in the evening is the first part of tomorrow's, so whoever flies through the dream really comes.
    hintFor(day) {
      const coming = kingdom.game.queue.visitors.map(({ request }) => request);
      const trouble = coming.find((request) => isSpecial(request) && specialKind(request) === 'trouble');
      if (trouble) return { kind: 'trouble', name: trouble.id.split(':')[2] };
      if (seasonOf(day) !== seasonOf(day - 1)) return { kind: 'season', name: seasonOf(day) };
      const guests = coming.filter((request) => !isVillager(request) && !isSpecial(request) && !request.partner);
      if (guests.length === 0 || noiseAt(day, 6) > HINT_CHANCE) return { kind: '', name: '' };
      return { kind: 'guest', name: guests[Math.floor(noiseAt(day, 7) * guests.length)].name };
    }

    // Who flies through the picture tonight: a look, or null.
    get flyingGuest() {
      const { kind, name } = this.plan.hint;
      const { visitors } = kingdom.game.queue;
      if (this.isNap) return null;
      if (kind === 'guest') return visitors.find(({ request }) => request.name === name)?.look ?? null;
      if (kind === 'trouble') return visitors.find(({ request }) => request.id === specialId('trouble', name))?.look ?? null;
      return null;
    }

    // The season that begins tomorrow falls through the dream already.
    get season() {
      const { kind, name } = this.plan.hint;
      return kind === 'season' && !this.isNap ? name : null;
    }

    fallAsleep() {
      this.isAsleep = true;
      kingdom.places.arrive('dream');
    }

    // ---- the end of a dream. Everything counts now, so nothing can be lost in the night. share: how much of it was seen.
    finish({ caught, share }) {
      const { id, day, hint } = this.plan;
      if (this.isNap) {
        this.plan = null;
        return;
      }
      const { goal, key, tales } = DREAMS[id];
      const isWhole = share >= ENOUGH;
      const seen = (this.seen[id] ??= { count: 0, best: 0, last: 0 });
      const { least, most } = GOODS;
      this.doneOn = day;
      this.nextOn = day + EVERY[noiseAt(day, 5) > 0.5 ? 1 : 0];
      this.plan = null;
      if (isWhole || caught > 0) this.gain = kingdom.stockBar.apply({ [key]: least + Math.round((most - least) * Math.min(1, caught / goal)) });
      seen.best = Math.max(seen.best, caught);
      if (!isWhole) {
        this.tale = { id, words: EARLY[day % EARLY.length], isNew: false };
        return;
      }
      const told = tales[seen.count === 0 ? 0 : 1 + ((seen.count - 1) % (tales.length - 1))];
      this.tale = { id, words: `${told}${this.wordsOf(hint)}`, isNew: seen.count === 0 };
      if (seen.count === 0) this.news = true;
      seen.count += 1;
      seen.last = day;
      kingdom.tell('did', 'dream', 1);
    }

    wordsOf({ kind, name }) {
      if (kind === 'trouble') return ` ${TROUBLE_HINTS[name] ?? ''}`.trimEnd();
      if (kind === 'season') return ` ${SEASON_HINTS[name]}`;
      if (kind !== 'guest') return '';
      return ` ${GUEST_HINTS[kingdom.day % GUEST_HINTS.length].replace('{name}', name)}`;
    }

    // His eyes are closed again, and the usual night goes on.
    goOn() {
      const { game, places } = kingdom;
      this.isAsleep = false;
      places.arrive('hall');
      if (this.isNap) this.wakes = 0;
      else {
        game.fallAsleep();
        sound.time = 'night';
      }
      this.isNap = false;
    }

    // ---- the morning
    // After a reload the morning is told late, see Kingdom.catchUp(): then the first visitor speaks already, and nobody wakes up.
    morning() {
      if (this.tale && kingdom.game.state === 'morning') this.wakes = 0;
    }

    // The rooster gives him a shock. His crown stays where it is until he can speak again.
    updateKing(delta) {
      const { king, levels } = kingdom.game;
      const { at, hop, looks } = STARTLED;
      this.wakes += delta;
      const age = this.wakes;
      const isDone = this.tale ? this.telling > TELLING.before - 0.2 : age > at + looks;
      if (isDone) {
        this.wakes = null;
        king.feeling = CALM;
        king.nod();
        sound.play('coin2', { volume: 0.3, tone: 4 });
        return;
      }
      const isAwake = age > at;
      const jump = wantsLessMotion.matches ? 0 : arch(shareOf(age, at, hop));
      const aside = age > at + 0.7 && age < at + looks ? (age < at + 1.3 ? -1.4 : 1.2) : 0;
      const blink = (age > at + 0.55 && age < at + 0.68) || (age > at + 1.25 && age < at + 1.36);
      const eyesClosed = !isAwake || blink;
      this.startled ??= new Map();
      const key = `${levels.gold}${eyesClosed}`;
      if (!this.startled.has(key)) this.startled.set(key, drawStartledKing(levels.gold, eyesClosed));
      king.feeling = { ...CALM, lift: jump * 4.4, headDrop: isAwake ? -jump * 1.4 : 2.6, headX: aside, eyesClosed, sprite: this.startled.get(key) };
    }

    // Asked in every frame of the morning, when the hall is light. Whether he still tells his dream.
    // The news on the ribbon may be read first, but not for long: the story is about today.
    tells() {
      if (this.telling !== null) return true;
      if (!this.tale) return false;
      if (kingdom.game.outcome.ribbon.isBusy && this.wakes < STARTLED.waits) return true;
      this.telling = 0;
      this.isSaid = false;
      return true;
    }

    updateTelling(delta) {
      const { before, least, letters } = TELLING;
      const { words, id, isNew } = this.tale;
      this.telling += delta;
      if (this.telling >= before && !this.isSaid) {
        this.isSaid = true;
        this.bubble.querySelector('.words').textContent = words;
        this.bubble.classList.add('is-open');
        [0, 0.24, 0.42].forEach((delay, i) => sound.play(i === 1 ? 'king-no' : 'king-yes', { volume: 0.34, tone: [2, 5, 0][i], delay }));
        kingdom.goods.carry(this.gain, { x: 58, y: 40 });
        this.gain = [];
        if (isNew) this.sparkle(id);
      }
      if (this.telling >= before + Math.max(least, words.length / letters)) this.endTelling();
    }

    endTelling() {
      if (this.telling === null || !this.isSaid) return;
      this.bubble.classList.remove('is-open');
      this.telling = null;
      this.tale = null;
    }

    buildBubble() {
      const bubble = document.createElement('section');
      bubble.className = 'panel dream-tale';
      bubble.innerHTML = '<span class="frame" aria-hidden="true"><i></i><i></i><i></i></span><p class="words" role="status"></p><span class="tail" data-pixels="tail"></span>';
      document.querySelector('.stage').append(bubble);
      fillPixelDrawings(bubble);
      document.addEventListener('pointerdown', () => this.endTelling());
      document.addEventListener('keydown', ({ key }) => { if (key === ' ' || key === 'Enter' || key === 'Escape') this.endTelling(); });
      this.bubble = bubble;
    }

    sparkle(id) {
      this.sparkles = { id, time: 0 };
      if (id === 'kings') this.time = Math.ceil(this.time / GOOSE.every) * GOOSE.every + GOOSE.comes; // she is just coming
      sound.play('shimmer', { volume: 0.4, delay: 0.7 });
    }

    // ---- every frame
    update(delta) {
      const { game, places } = kingdom;
      this.time += delta;
      if (game.state === 'bedtime' && windowQueue.current?.isOpen) this.fullEvening = kingdom.day;
      if (places.isAway) return;
      if (this.wakes !== null) this.updateKing(delta);
      if (this.telling !== null) this.updateTelling(delta);
      if (this.sparkles && (this.sparkles.time += delta) > 4) this.sparkles = null;
      if (this.isLate && places.isCalm && !game.outcome.ribbon.isBusy) this.tellLate();
    }

    // The page was closed in the night, and the first visitor speaks already. So it stands on the ribbon.
    tellLate() {
      const { words, id, isNew } = this.tale;
      this.isLate = false;
      this.tale = null;
      kingdom.game.outcome.ribbon.tell({ text: words, name: 'The king had a dream' });
      if (isNew) this.sparkle(id);
    }

    // ---- the hall
    get hallTime() {
      return wantsLessMotion.matches ? 2 : this.time;
    }

    // Nobody sees how it comes: it is there when he wakes up.
    isThere(id) {
      return this.seen[id]?.count > 0 && !(this.isAsleep && this.tale?.id === id);
    }

    // The jar stands among the people.
    get standing() {
      const { bed } = THINGS;
      return this.isThere('bed') ? [{ y: bed.y, draw: (painter, levels, light) => bed.drawStanding(painter, this.hallTime, light) }] : [];
    }

    drawOverTown(painter) {
      if (this.isThere('kings')) THINGS.kings.drawOverTown(painter, this.hallTime);
    }

    drawOnWall(painter) {
      if (this.isThere('hall')) THINGS.hall.drawOnWall(painter, this.hallTime);
    }

    drawBehindPeople(painter) {
      if (this.isThere('cat')) THINGS.cat.drawBehindPeople(painter, this.hallTime);
    }

    drawInFront(painter) {
      if (this.isThere('bread')) THINGS.bread.drawInFront(painter, this.hallTime);
      if (this.sparkles) this.drawSparkles(painter);
    }

    drawInDark(painter, darkness) {
      if (darkness > 0 && this.isThere('bed')) THINGS.bed.drawInDark(painter, this.hallTime, darkness);
    }

    drawSparkles(painter) {
      const { id, time } = this.sparkles;
      const { x, y } = THINGS[id].spot ?? THINGS[id].spotAt(this.time);
      for (let i = 0; i < 12; i += 1) {
        const age = (time - 0.7 - i * 0.17) / 0.7;
        if (age <= 0 || age >= 1) continue;
        const left = x + (noiseAt(i, 3) - 0.5) * 34;
        const top = y + (noiseAt(i, 4) - 0.5) * 24;
        const reach = Math.round(2.4 * arch(age));
        painter.rect(left - reach, top, reach * 2 + 1, 1, '#ffffff');
        painter.rect(left, top - reach, 1, reach * 2 + 1, i % 2 ? '#ffffff' : gold[4]);
      }
    }

    // ---- the page of the book
    showPage(page) {
      this.news = false;
      kingsBook.note.textContent = `${this.count} of ${Object.keys(DREAMS).length} dreams`;
      const list = document.createElement('ul');
      list.className = 'dream-list';
      list.append(...Object.keys(DREAMS).map((id) => this.buildCard(id)));
      page.append(list);
    }

    buildCard(id) {
      const { title, thing } = DREAMS[id];
      const { how, thing: caught } = DREAM_SCENES[id];
      const isKnown = this.seen[id]?.count > 0;
      const card = document.createElement('li');
      card.className = `dream-card${isKnown ? '' : ' is-unknown'}`;
      card.innerHTML = `${pictureOf(drawDreamCard(id, isKnown))}<b></b><p></p>`;
      card.querySelector('b').textContent = isKnown ? title : 'Not dreamt yet';
      card.querySelector('p').textContent = isKnown ? `${thing}. Best night: ${countOf(this.seen[id].best, caught)}.` : 'Good night, Your Majesty!';
      if (!isKnown) return card;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'answer';
      button.innerHTML = '<span class="face">Take a nap</span>';
      button.title = how;
      button.disabled = !this.canNap;
      button.addEventListener('click', () => this.nap(id));
      card.append(button);
      return card;
    }

    // ---- the same dream again, by day and just for fun
    get canNap() {
      return kingdom.places.isCalm && !kingdom.places.isAway;
    }

    nap(id) {
      if (!this.canNap) return;
      kingsBook.window.close();
      this.isNap = true;
      this.plan = { day: kingdom.day, id, seed: 1 + Math.floor(Math.random() * 900), hint: { kind: '', name: '' } };
      this.fallAsleep();
    }

    // ---- saving
    pack() {
      const { seen, doneOn, nextOn, news, plan, tale, isNap } = this;
      return { seen, doneOn, nextOn, news, ...(plan && !isNap && { plan }), ...(tale && { tale }) };
    }

    unpack({ seen, plan, tale, doneOn, nextOn, news }) {
      this.seen = Object.fromEntries(Object.entries(structuredClone(seen)).filter(([id]) => Object.hasOwn(DREAMS, id)));
      Object.assign(this, { doneOn, nextOn, news });
      this.plan = plan && Object.hasOwn(DREAMS, plan.id) ? plan : null;
      if (this.plan?.hint.kind === 'season' && !SEASONS.includes(plan.hint.name)) this.plan = null;
      this.tale = tale && Object.hasOwn(DREAMS, tale.id) ? tale : null;
    }
  }

  // ---- the picture on a card: what he brought home, in a cloud
  function drawDreamCard(id, isKnown) {
    const layer = new PixelLayer(50, 38);
    layer.outlined((part) => {
      [[14, 22, 12, 11], [25, 16, 15, 13], [37, 21, 11, 11], [25, 26, 18, 9]].forEach(([x, y, wide, high]) => part.blob(x, y, wide, high, isKnown ? ['#2a1f6b', '#432c86', '#66429c', '#66429c', '#9159ab'] : ['#756b88', '#9a91a3', '#9a91a3', '#beb6b8', '#beb6b8']));
    });
    if (!isKnown) {
      layer.map(['.ddd.', 'd...d', '...dd', '..d..', '.....', '..d..'].flatMap((row) => [row, row]).map((row) => [...row].flatMap((dot) => [dot, dot]).join('')), { d: '#51476a' }, 20, 13);
      return layer;
    }
    const middle = (thing) => layer.stamp(thing, Math.round(25 - thing.width / 2), Math.round(20 - thing.height / 2));
    if (id === 'bed') {
      middle(drawJar());
      layer.stamp(dreamKit.star(1), 16, 13);
    }
    if (id === 'hall') middle(clog(true, false));
    if (id === 'cat') {
      const paw = drawPaw();
      paw.context.globalCompositeOperation = 'source-in';
      paw.rect(0, 0, paw.width, paw.height, white[2]);
      middle(paw);
    }
    if (id === 'kings') layer.context.drawImage(crownedGoose('looks').canvas, 4, 0, 26, 24, 12, 6, 26, 24);
    if (id === 'bread') middle(talkingLoaf('loaf', 'awake'));
    return layer;
  }

  return kingdom.add('dreams', new Dreams()); // the kingdom of the day clears all parts, see daily.js
})();
