// Something is on fire, comes over the dam, sneaks to the treasure or has the hiccups. A messenger runs into the hall, and the
// king decides whether he goes himself. The four places are in rooms/fire.js, flood.js, robbers.js and dragon.js; when they
// come, what they bring, and what can be seen of them in the hall is here.
const TROUBLE_FROM = 9; // the first day
const TROUBLE_EVERY = 6; // days

// change: what the results bring. "guard" is for a king who stays at home, or who lets the guard finish.
// The lists have one entry for the first time, one for the second and one for every later time.
const TROUBLES = {
  fire: {
    person: { name: 'Cinder Quickfoot', voice: 'poppy', tone: 2.05, look: { hair: 'orange', top: 'green', legs: 'brown', hat: 'smokingStraw', item: 'emptyBucket' } },
    mark: 'bell',
    change: { wonderful: { bread: 6, wood: 6 }, good: { bread: 4, wood: 4 }, guard: { bread: 3, wood: -3 }, bad: { bread: -4, wood: -4 } },
    hint: ['Smoke smells different tonight.', 'The miller hangs her socks near the stove again.', 'All the cats of the town look up at the mill.'],
    words: [
      'The mill burns! The flour will be toast soon. Are you coming, Your Majesty?',
      'The mill again! The miller dried her socks over a candle. Are you coming, Your Majesty?',
      'The mill, Your Majesty! The cats are on the roof and have brought friends. Are you coming?',
    ],
    thanks: ['This way! Your bucket is waiting.', 'Hurry! The socks are lost, but the mill is not.', 'Good! The cats will hate it.'],
    sorry: ['I will get the guard. He has a watering can.', 'Then the guard. He is always a bit cold.', 'Then I send the guard. The cats like his helmet.'],
    wonderful: [
      'Every window is saved, and so is the cat. The miller sends flour and planks!',
      'Not one plank was lost. The miller gives you everything that she can carry.',
      'All three cats are safe, wet and angry. The miller thanks you. The cats do not.',
    ],
    good: [
      'The mill stands and smells a little of toast. The miller shares what she has.',
      'Some walls are black now. The miller says that black goes with everything.',
      'The mill is wet, but it turns. The cats have asked for a softer roof.',
    ],
    bad: [
      'The roof fell in. Nobody is hurt, but the flour is very well baked now.',
      'The mill has more windows than before. The town helps to build it up again.',
      'The cats saved themselves. The mill could not climb. We build it up again.',
    ],
    report: [
      'The fire is out, Your Majesty. I poured my soup on it. The cat and I eat dry bread now.',
      'I blew it out like a candle, Your Majesty. It took all day. I have no breath for a joke.',
      'The cats had to save me from the roof, Your Majesty. Please do not ask how I got there.',
    ],
    news: { wonderful: 'The king put out a fire with his own hands.', good: 'The mill turns again and smells of toast.', bad: 'The town gives the miller planks for a new roof.' },
  },
  flood: {
    person: { name: 'Reed Wetsock', voice: 'ben', tone: 4.65, look: { hair: 'brown', top: 'blue', legs: 'teal', hat: 'duckHat', item: 'drippingBoot' } },
    mark: 'shipbell',
    change: { wonderful: { wood: 7, people: 4, gold: 10 }, good: { wood: 5, people: 3 }, guard: { wood: -2, people: 2 }, bad: { wood: -4, gold: -20 } },
    hint: ['The river looks proud tonight.', 'Somebody saw the river stand on its toes.', 'The ducks queue at the dam. Nobody knows why.'],
    words: [
      'The river has left its bed and wants into ours! Will you come to the dam, Your Majesty?',
      'The river again! It has already taken my left boot. Will you come, Your Majesty?',
      'The river, Your Majesty! The ducks have packed their towels. Will you come to the dam?',
    ],
    thanks: ['Good! Bring everything that is big and old.', 'Quick! We need every sofa of the town.', 'Good! The ducks have kept a place for you.'],
    sorry: ['Then the guard must swim. He says that he can.', 'I will wake the guard. He has high boots.', 'Then the guard goes. The ducks think he is one.'],
    wonderful: [
      'The town is dry, and the sofa holds! The ducks ask when it will rain again.',
      'Not one wet sock in the whole town. The fishermen bring you their best wood.',
      'The river gave up and went around us. It even waved.',
    ],
    good: [
      'Some streets are wet, and the ducks have a pool. Nobody else complains.',
      'The cellars are wet, but the cheese can swim. The town says thank you.',
      'A little water came in, looked around and left again. Well held!',
    ],
    bad: [
      'The market is a lake now. Somebody already sells tickets for boat trips.',
      'The river slept in our town for one night. It did not make the bed.',
      'The ducks have won. They were very polite about it.',
    ],
    report: [
      'I held the dam with my back, Your Majesty. A duck has moved into my helmet.',
      'I had a long talk with the river, Your Majesty. It goes home now. It was a wet talk.',
      'I built a dam of sandwiches, Your Majesty. It held until the ducks found it.',
    ],
    news: { wonderful: 'Children sing a song about the king and a sofa.', good: 'The dam holds. A sofa looks out of it.', bad: 'The baker sells his bread from a boat today.' },
  },
  robbers: {
    person: { name: 'Hildy Tiptoe', voice: 'henny', tone: 3.6, look: { hair: 'gold', top: 'purple', skirt: true, apron: true, hat: 'sleepCap', item: 'nightCandle' } },
    mark: 'hush',
    change: { wonderful: { gold: 60 }, good: { gold: 40 }, guard: { gold: 20, bread: -3 }, bad: { gold: -40 } },
    hint: ['Somebody has bought three striped shirts.', 'The barber sold three jars of moustache wax.', 'Three men practise how to bow behind the stable.'],
    words: [
      'I found a note: "Treasure. Tonight. Bring sacks." Will you watch with me, Your Majesty?',
      'The robbers come back tonight, with better moustaches! Will you watch, Your Majesty?',
      'They come again tonight, Your Majesty. This time they wear ties! Will you watch?',
    ],
    thanks: ['I have filled your lantern. And your nightcap is warm.', 'Good! I hide behind the curtain. For you, of course.', 'Thank you! They sounded a little nervous this time.'],
    sorry: ['Then the guard watches. He only sleeps a little.', 'The guard, then. I will tie a bell to his foot.', 'The guard will do it. He has ironed his cape.'],
    wonderful: [
      'Not one coin is missing, and one robber forgot his sack. There is gold in it!',
      'Nothing is missing! They ran so fast that they lost their own savings.',
      'All is here! They only wanted a job. From today they guard the pumpkins.',
    ],
    good: [
      'A few coins left on tiptoe. The rest is safe, and the guard is awake now.',
      'They got away with a handful. You found more than that in the flower pot.',
      'They took a little, brought it back and asked for a job. We need a new statue.',
    ],
    bad: [
      'The shelf is empty. They even took the dust, and left a thank-you card.',
      'They took a lot and left a comb. The guard has never looked better.',
      'They took the gold and then asked for a job. They are very good with money.',
    ],
    report: [
      'I caught the coat rack, Your Majesty. It was a real coat rack. We are both very sorry.',
      'They gave me a moustache and left, Your Majesty. Now my own dog barks at me.',
      'They asked me for a job, Your Majesty. I said yes. Then I asked them for one.',
    ],
    news: { wonderful: 'Three men in stripes were seen running very fast.', good: 'The guard slept badly, because he was awake.', bad: 'Somebody pays with royal coins at the market.' },
  },
  dragon: {
    person: { name: 'Jerome Halfbrow', voice: 'quill', tone: 0, look: { hair: 'black', skin: 'tan', top: 'purple', legs: 'black', hat: 'burningHat', item: 'burntHat' } },
    mark: 'burnt',
    change: { wonderful: { wood: 6, people: 4, gold: 20 }, good: { wood: 5, people: 3 }, guard: { wood: -3, people: 3 }, bad: { wood: -5, bread: -3 } },
    hint: ['Far away a mountain said HIC.', 'Somebody large said sorry behind the hills.', 'The hat seller sells his hats very cheap tonight.'],
    words: [
      'A dragon at the gate has the hiccups, and my hats burn! Will you help it, Your Majesty?',
      'It has hiccups again, and brought its little brother! Will you help, Your Majesty?',
      'The dragon, Your Majesty! It ate a whole pepper cake. Will you bring your feather?',
    ],
    thanks: ['Bring a feather! And not your best crown.', 'It will be so glad. It has asked for you.', 'Good! I hide the rest of my hats.'],
    sorry: ['Then the guard goes. He says BOO very well.', 'The guard, then. I will water his cape first.', 'I will tell the guard. He eats mints anyway.'],
    wonderful: [
      'It sleeps now and has left you a present. Nearly nothing of it is burnt.',
      'Both dragons can breathe again. They carried wood for us the whole evening.',
      'No more hiccups! It shook every hand in the town, very carefully.',
    ],
    good: [
      'Some things are a bit black. The dragon said sorry to each of them.',
      'A sock is lost. The dragon has promised to knit a new one.',
      'It is cured, nearly. The baker asks if it can light his oven on Mondays.',
    ],
    bad: [
      'The washing is gone, and so is the sign. The dragon cried until the fire was out.',
      'It was a very warm evening. The dragon sends a card. It is brown at the edges.',
      'The hay, the sign, the cake: all very crispy. It is so sorry that it hiccups again.',
    ],
    report: [
      'I said BOO, Your Majesty. Then it said BOO. It is cured. I had two eyebrows this morning.',
      'I told it a long story about my feet, Your Majesty. It fell asleep. So did I.',
      'It had a mint, I had a mint, Your Majesty. Now we write letters to each other.',
    ],
    news: { wonderful: 'A dragon waved at everybody and flew home slowly.', good: 'The town smells of peppermint and a little of smoke.', bad: 'Black underpants are in fashion now.' },
  },
};

const troubles = (() => {
  const KINDS = Object.keys(TROUBLES);
  const RESULTS = { wonderful: 'Wonderful!', good: 'Good!', bad: 'Well...', guard: 'The guard did it' };
  const TRACE_DAYS = 3; // so long a bad end can be seen in the hall
  const REPORT_AFTER = 2; // answers, until the guard is back
  const CHEER_SECONDS = 9;
  const RUN = { speed: 88, pants: 4.2 }; // squares per second; seconds he needs to get his breath back
  const RUN_PATH = [{ x: 176, y: 107 }, { x: 143, y: 104 }, QUEUE_PLACES[0]];
  const P = PALETTE;

  // ---- what the messengers wear and hold
  Object.assign(HATS, {
    smokingStraw(brush) {
      HATS.straw(brush);
      brush(8, -1, 4, 3, P.black[1]);
      brush(10, 1, 3, 2, P.black[2]);
      brush(8, -2, 2, 1, P.orange[3]);
      brush(8, -5, 2, 2, P.grey[2]);
      brush(10, -8, 3, 2, P.grey[3]);
    },
    duckHat(brush) {
      brush(1, 0, 10, 3, P.teal[2]);
      brush(1, 0, 7, 1, P.teal[3]);
      brush(3, -4, 7, 4, P.white[3]);
      brush(3, -3, 3, 2, P.white[1]);
      brush(8, -7, 3, 4, P.leaf[2]);
      brush(8, -7, 2, 1, P.leaf[3]);
      brush(11, -6, 2, 1, P.gold[3]);
      brush(10, -6, 1, 1, '#ffffff');
    },
    sleepCap(brush) {
      brush(1, 1, 10, 2, P.white[3]);
      brush(1, -2, 9, 3, P.rose[3]);
      brush(0, -3, 6, 2, P.rose[3]);
      brush(-2, -2, 3, 4, P.rose[2]);
      brush(-3, 2, 3, 3, P.white[4]);
      brush(3, -2, 4, 1, P.rose[4]);
    },
    burningHat(brush) {
      brush(-1, 1, 14, 2, P.black[2]);
      brush(2, -4, 8, 5, P.black[2]);
      brush(2, -4, 2, 5, P.black[3]);
      brush(2, 0, 8, 1, P.red[3]);
      brush(3, -7, 5, 3, P.orange[3]);
      brush(4, -9, 2, 2, P.red[3]);
      brush(4, -6, 3, 2, P.gold[4]);
      brush(8, -6, 2, 2, P.red[3]);
    },
  });
  Object.assign(ITEMS, {
    emptyBucket(layer, x, y, side) {
      const left = side > 0 ? x - 1 : x - 7;
      layer.rect(left + 1, y, 1, 3, P.stone[3]);
      layer.rect(left + 7, y, 1, 3, P.stone[3]);
      layer.rect(left + 2, y - 1, 5, 1, P.stone[3]);
      layer.rect(left, y + 3, 9, 2, P.wood[4]);
      layer.rect(left + 1, y + 3, 7, 1, P.brown[0]);
      layer.rect(left + 1, y + 5, 7, 3, P.wood[3]);
      layer.rect(left + 6, y + 5, 2, 3, P.wood[2]);
      layer.rect(left + 1, y + 6, 7, 1, P.stone[2]);
    },
    drippingBoot(layer, x, y, side) {
      const left = side > 0 ? x - 1 : x - 3;
      layer.rect(left, y - 1, 4, 6, P.brown[3]);
      layer.rect(left, y - 1, 4, 1, P.brown[4]);
      layer.rect(side > 0 ? left : left - 3, y + 4, 7, 3, P.brown[2]);
      layer.rect(left + 1, y + 8, 1, 2, P.blue[4]);
    },
    nightCandle(layer, x, y, side) {
      const left = side > 0 ? x : x - 1;
      layer.rect(left - 2, y + 1, 6, 1, P.gold[2]);
      layer.rect(left, y - 5, 2, 6, P.white[4]);
      layer.rect(left, y - 8, 2, 3, P.gold[4]);
      layer.dot(left, y - 9, P.orange[3]);
    },
    burntHat(layer, x, y, side) {
      const left = side > 0 ? x - 3 : x - 7;
      layer.rect(left, y + 4, 11, 2, P.black[1]);
      layer.rect(left + 2, y, 7, 4, P.black[1]);
      layer.rect(left + 3, y - 1, 2, 1, P.black[3]);
      layer.rect(left + 2, y + 3, 7, 1, P.red[2]);
      layer.rect(left + 6, y, 3, 2, P.orange[3]);
      layer.dot(left + 7, y, P.gold[4]);
    },
  });

  // ---- the messenger. He waits outside until it is his turn; then he runs, in front of everybody, and has no breath left.
  class RunningMessenger extends Visitor {
    get isOutside() {
      return !this.hasStarted;
    }

    motion() {
      const motion = super.motion();
      if (this.reaction) return motion;
      if (this.isWalking) {
        motion.bodyShift -= 2;
        motion.headShift -= 1;
        motion.lift += Math.abs(Math.sin(this.walkedDistance * 0.3)) * 1.2;
        return motion;
      }
      const tired = Math.max(0, 1 - (this.pantTime ?? 0) / RUN.pants);
      const breath = 0.5 - 0.5 * Math.cos((this.pantTime ?? 0) * 13);
      motion.sink += breath * tired * 1.3;
      motion.headDrop += (1 + breath) * tired;
      return motion;
    }

    update(delta) {
      if (this.isOutside) return;
      super.update(delta);
      if (!this.isWalking) this.pantTime = (this.pantTime ?? 0) + delta;
    }

    draw(painter, levels, light) {
      if (this.isOutside) return;
      super.draw(painter, levels, light);
      if (this.isWalking && !this.reaction) this.drawDust(painter);
      else if (!this.reaction && this.pantTime < RUN.pants) this.drawSweat(painter);
    }

    drawDust(painter) {
      for (let i = 0; i < 5; i += 1) {
        const age = (this.time * 2.4 + i / 5) % 1;
        const size = 1 + Math.round(age * 2);
        painter.faded(0.7 * (1 - age), () => painter.rect(this.x + 6 + age * 15 + noiseAt(i, 3) * 4, this.y - 2 - age * 5 * noiseAt(i, 7), size, size, P.plaster[4]));
      }
    }

    // Two drops, one after the other, jump off his forehead.
    drawSweat(painter) {
      [0, 0.5].forEach((late, i) => {
        const age = (this.pantTime * 1.5 + late) % 1;
        const x = this.x + (i ? 7 : -7) + (i ? 1 : -1) * age * 5;
        const y = this.y - 21 - arch(age) * 4 + age * 5;
        painter.rect(x, y, 1, 2, P.blue[4]);
      });
    }
  }

  // ---- how the guard looks when he comes back
  const drawGuardAfter = (kind, level) => {
    const layer = new PixelLayer(SPRITE.width, SPRITE.height);
    const look = { ...guardLookFor(Math.max(1, level)), item: null };
    const poses = {
      fire: { hands: [[18, 42], [33, 36]], eyesClosed: false }, flood: { hands: [[14, 38], [34, 38]], mouthOpen: true },
      robbers: { hands: [[18, 42], [29, 42]] }, dragon: { hands: [[18, 42], [29, 42]], mouthOpen: false },
    };
    const parts = drawActingPerson(look, poses[kind]);
    ['legs', 'body', 'head'].forEach((name) => layer.stamp(parts[name]));
    if (kind === 'fire') {
      [[20, 32, 3, 2], [27, 33, 2, 3], [21, 39, 3, 3], [25, 43, 4, 2], [21, 46, 2, 2], [24, 29, 2, 1]].forEach(([x, y, width, height]) => layer.rect(x, y, width, height, P.black[2]));
      layer.outlined((part) => { // the soup bowl, and the cat
        part.rect(32, 33, 9, 2, P.wood[4]);
        part.rect(33, 35, 7, 3, P.wood[2]);
        part.map(['o..o....', 'oooo...o', 'oeoeo..o', 'owwoo.oo', '.ooooooo', '.ooooooo', '.o.o.o.o'], { o: P.orange[3], e: OUTLINE, w: P.white[4] }, 4, 45);
      });
      [[22, 19], [24, 16], [22, 13]].forEach(([x, y], i) => layer.rect(x, y, 2 + i, 2, P.grey[3]));
    }
    if (kind === 'flood') {
      layer.outlined((part) => part.map(['....ggg..', '....geg..', 'v...gggyy', 'vvvbbb...', '.vvvvbb..', '..vvvv...'], { g: P.leaf[2], e: '#ffffff', y: P.gold[3], v: P.white[3], b: P.brown[3] }, 20, 17));
      [[19, 38], [27, 41], [23, 45]].forEach(([x, y]) => { layer.rect(x, y, 3, 1, P.leaf[3]); layer.rect(x + 1, y + 1, 1, 2, P.leaf[2]); });
      [[12, 41], [14, 46], [35, 42], [33, 47], [17, 30], [31, 28]].forEach(([x, y]) => { layer.rect(x, y, 1, 2, P.blue[4]); });
      layer.rect(11, 51, 27, 2, P.blue[3]);
      layer.rect(15, 51, 12, 1, P.blue[4]);
    }
    if (kind === 'robbers') layer.map(['mm...........mm', 'm.............m', 'mm..mmm.mmm..mm', '.mmmmmmmmmmmmm.', '...mmm...mmm...'], { m: P.black[1] }, 17, 31);
    if (kind === 'dragon') { // his feather is still burning a little
      layer.map(['...r...', '..ro...', '..roor.', '.rogor.', '.roggo.', '..ogo..'], { r: P.red[3], o: P.orange[3], g: P.gold[4] }, 21, 17);
      [[20, 33, 2, 2], [28, 30, 2, 1], [19, 40, 3, 3], [26, 43, 4, 3], [22, 47, 2, 2], [30, 39, 2, 2]].forEach(([x, y, width, height]) => layer.rect(x, y, width, height, P.black[2]));
      [[14, 39], [12, 35], [27, 14], [25, 11]].forEach(([x, y], i) => layer.rect(x, y, 2 + (i % 2), 2, P.grey[3]));
    }
    const cut = new PixelLayer(42, 46);
    cut.stamp(layer, -3, -9);
    return cut;
  };

  // ---- what stays for some days after a bad end
  const drawPuddle = (half, high) => {
    const layer = new PixelLayer(half * 2 + 4, high * 2 + 4);
    const row = (y, more) => Math.round((half + more) * Math.sqrt(Math.max(0, 1 - ((y - high - 1.5) / (high + 0.5 + more)) ** 2)) + (noiseAt(y, half) - 0.5) * 2);
    for (let y = 0; y < layer.height; y += 1) { const wide = row(y, 1); layer.rect(half + 2 - wide, y, wide * 2, 1, P.blue[1]); }
    for (let y = 1; y < layer.height - 1; y += 1) { const wide = row(y, 0) - 1; layer.rect(half + 2 - wide, y, wide * 2, 1, y < high ? P.blue[2] : P.blue[3]); }
    layer.rect(half - 5, high - 1, 6, 1, P.blue[4]);
    layer.rect(half + 3, high + 2, 8, 1, P.blue[4]);
    layer.rect(half + 6, high - 1, 2, 1, '#ffffff');
    return layer;
  };
  const drawEmptyStand = () => outlinedThing(19, 24, (part) => {
    part.rect(4, 8, 11, 14, P.stone[3]);
    part.rect(4, 8, 2, 14, P.stone[4]);
    part.rect(12, 8, 3, 14, P.stone[2]);
    part.rect(2, 20, 15, 3, P.stone[3]);
    part.rect(2, 20, 15, 1, P.stone[4]);
    part.rect(2, 6, 15, 2, P.stone[4]);
    part.rect(2, 7, 15, 1, P.stone[2]);
    part.map(['.vVVd..dVVv.', 'vvvvvddvvvvv', 'g.wwwwwwww.g'], { v: P.purple[3], V: P.purple[4], d: P.purple[1], w: P.purple[2], g: P.gold[3] }, 3, 3); // the crown has left a dent
    part.rect(6, 11, 7, 6, P.white[4]); // a thank-you card
    part.rect(7, 12, 5, 1, P.grey[3]);
    part.map(['r.r', 'rrr', '.r.'], { r: P.red[3] }, 8, 13);
  });
  const MISSING_CROWN = [[0, 0], [5, -2], [10, 0], [0, 2], [2, 2], [5, 0], [8, 2], [10, 2], [0, 5], [10, 5], [1, 7], [3, 7], [5, 7], [7, 7], [9, 7]]; // dots around the place where it was
  const drawScorch = () => {
    const layer = new PixelLayer(34, 13);
    for (let y = 0; y < 13; y += 1) {
      for (let x = 0; x < 34; x += 1) {
        const depth = 1.15 - Math.hypot((x - 17) / 16, (y - 6.5) / 6) + (noiseAt(Math.floor(x / 2), y, 4) - 0.5) * 0.35 + ditherAt(x, y) * 0.3;
        if (depth > 0.38) layer.dot(x, y, depth > 0.85 ? P.black[1] : P.black[2]);
      }
    }
    return layer;
  };
  const TRACES = {
    // smoke over the town, seen through the windows
    fire: {
      drawOverTown(painter, share, time) {
        const puffs = 5 + Math.round(share * 9);
        for (let i = 0; i < puffs; i += 1) {
          const age = (time * 0.07 + i / puffs) % 1;
          const size = Math.round(3 + age * 6 * (0.5 + share / 2));
          const x = 80 + Math.sin(i * 2.1 + age * 3) * 2 + age * 10;
          painter.faded(Math.min(1, (1 - age) * 1.7) * 0.9, () => {
            painter.rect(x - size / 2, 60 - age * 44, size, size, P.black[3]);
            painter.rect(x - size / 2, 60 - age * 44, size - 1, Math.ceil(size / 2), P.grey[2]);
          });
        }
      },
    },
    flood: {
      drawBehindPeople(painter, share, time, pictures) {
        const [large, small] = pictures.flood ??= [drawPuddle(15, 3), drawPuddle(9, 2)];
        painter.stamp(large, 93, 101);
        if (share > 0.4) painter.stamp(small, 146, 99);
        if (share > 0.7) painter.stamp(small, 190, 103);
        const age = (time * 0.7) % 1; // a drop falls from the ceiling
        painter.rect(108, -CEILING_HEIGHT + age ** 2 * 107, 1, 2, P.blue[4]);
        const ring = Math.round(age * 5);
        painter.faded(1 - age, () => { painter.rect(108 - ring, 104, 1, 1, '#ffffff'); painter.rect(108 + ring, 104, 1, 1, '#ffffff'); });
      },
    },
    robbers: {
      y: 107,
      draw(painter, share, time, pictures) {
        drawShadow(painter, 138, 107, 9);
        painter.stamp(pictures.robbers ??= drawEmptyStand(), 128, 84);
        if (time % 2.4 < 1.7) MISSING_CROWN.forEach(([x, y]) => painter.rect(133 + x, 79 + y, 1, 1, '#ffffff'));
      },
    },
    dragon: {
      drawBehindPeople(painter, share, time, pictures) {
        painter.stamp(pictures.dragon ??= drawScorch(), 91, 100);
        for (let i = 0; i < 4; i += 1) {
          const age = (time * 0.3 + i / 4) % 1;
          painter.faded(share * (1 - age) * 0.7, () => painter.rect(104 + i * 3 + Math.sin(age * 5 + i) * 2, 103 - age * 16, 2 + Math.round(age * 2), 2 + Math.round(age * 2), P.grey[3]));
        }
      },
    },
  };

  // ---- the town says thank you: people at the windows, with flags and confetti
  const CROWD = [
    { x: 76, hair: 'gold', top: 'red', hat: 'straw' }, { x: 88, hair: 'brown', top: 'blue', skin: 'tan' }, { x: 110, hair: 'black', skin: 'umber', top: 'gold' },
    { x: 121, hair: 'white', top: 'green', hat: 'scarf', scarf: 'orange' }, { x: 143, hair: 'orange', top: 'purple', beard: 'orange' }, { x: 154, hair: 'brown', skin: 'tan', top: 'teal', hat: 'cap', capColor: 'red' },
    { x: 176, hair: 'black', top: 'orange' }, { x: 187, hair: 'gold', skin: 'skin', top: 'green', hat: 'straw' },
  ];

  class Troubles {
    constructor() {
      this.example = {
        came: listed(wholeFrom(0)), last: '', pending: '', results: listed({ wonderful: 0, good: 0, bad: 0, guard: 0 }), trace: { kind: '', until: 0 },
        report: { kind: '', left: 0 },
      };
      this.came = {}; // kind -> how many of them are over
      this.last = ''; // the kind that came last
      this.pending = ''; // where the king has promised to go
      this.results = {}; // kind -> { wonderful, good, bad, guard }
      this.trace = { kind: '', until: 0 }; // what can still be seen of a bad end, up to which day
      this.report = { kind: '', left: 0 }; // the guard is on his way: answers until he is back
      this.time = 0;
      this.untilRun = 0; // seconds until the king leaves the hall
      this.cheer = null; // seconds since the town has begun to say thank you
      this.wantsCheer = false;
      this.pictures = {};
    }

    turnOf(kind) {
      return Math.min(2, this.came[kind] ?? 0);
    }

    // ---- somebody comes
    // Only for tomorrow, so there is an evening for the hint. The kind that has been away for the longest time comes.
    next(present, day) {
      if (day <= kingdom.day || this.pending || this.report.kind || kingdom.part('seasons')?.isFeastOn(day) || kingdom.part('ball')?.isTonight(day)) return null; // no trouble on the day of a feast or a ball
      const free = KINDS.filter((kind) => kind !== this.last && !present.includes(TROUBLES[kind].person.name));
      const least = Math.min(...free.map((kind) => this.came[kind] ?? 0));
      const kinds = free.filter((kind) => (this.came[kind] ?? 0) === least);
      const kind = kinds[Math.floor(Math.random() * kinds.length)];
      return kind ? this.requestOf(kind) : null;
    }

    requestOf(kind) {
      const { person, mark, words, thanks, sorry } = TROUBLES[kind];
      const turn = this.turnOf(kind);
      return { ...person, mark, id: specialId('trouble', kind), words: words[turn], thanks: thanks[turn], sorry: sorry[turn], change: {}, answers: { yes: 'I am coming!', no: 'Send the guard' } };
    }

    kindOf(request) {
      const kind = isSpecial(request) && specialKind(request) === 'trouble' ? request.id.split(':')[2] : null;
      return kind in TROUBLES ? kind : null;
    }

    get messenger() {
      return kingdom.game.queue.visitors.find(({ request }) => this.kindOf(request));
    }

    answered(request, accepted) {
      const kind = this.kindOf(request);
      if (kind) {
        this.last = kind;
        if (accepted) {
          this.pending = kind;
          this.untilRun = 0.5;
        } else this.report = { kind, left: REPORT_AFTER };
        return;
      }
      if (!this.report.kind || this.report.left === 0) return;
      this.report.left -= 1;
      if (this.report.left === 0) this.expectReport('calm');
    }

    evening() {
      this.giveHint();
      if (this.report.kind) this.expectReport('evening');
    }

    // Whoever listens in the evening knows what comes tomorrow.
    giveHint() {
      const { messenger } = this;
      if (!messenger) return;
      const kind = this.kindOf(messenger.request);
      const hint = TROUBLES[kind].hint[this.turnOf(kind)];
      if (!kingdom.storybook.news.includes(hint)) kingdom.storybook.news.push(hint);
    }

    start() {
      if (kingdom.game.state === 'evening') this.giveHint();
      if (this.report.kind && this.report.left === 0) this.expectReport('calm');
    }

    // ---- the king is there himself
    // Everything that a trouble brings is given here, once. Returns what the note says.
    settle(kind, result) {
      const turn = this.turnOf(kind);
      const trouble = TROUBLES[kind];
      if (this.pending !== kind) return { title: RESULTS[result], words: '', differences: [] };
      const differences = kingdom.stockBar.apply(trouble.change[result]);
      this.pending = '';
      this.finish(kind, result);
      if (result === 'guard') return { title: RESULTS.guard, words: trouble.report[turn], differences };
      this.wantsCheer = result !== 'bad';
      if (result === 'bad') this.trace = { kind, until: kingdom.day + TRACE_DAYS };
      kingdom.storybook.news.push(trouble.news[result]);
      return { title: RESULTS[result], words: trouble[result][turn], differences };
    }

    finish(kind, result) {
      this.came[kind] = (this.came[kind] ?? 0) + 1;
      this.results[kind] ??= { wonderful: 0, good: 0, bad: 0, guard: 0 };
      this.results[kind][result] += 1;
    }

    // He went away in the middle. So the guard does the rest, and tells about it later.
    leaveToGuard(kind) {
      if (this.pending !== kind) return;
      this.pending = '';
      this.report = { kind, left: 1 };
    }

    // ---- the guard is back
    expectReport(moment) {
      windowQueue.add(moment, () => {
        if (!this.report.kind || this.window?.isOpen) return null;
        this.showReport();
        return this.window;
      });
    }

    showReport() {
      const { kind } = this.report;
      this.window ??= this.buildWindow();
      const { change, report } = TROUBLES[kind];
      const stock = kingdom.stockBar.amounts();
      const changes = Object.entries(change.guard).map(([key, amount]) => [key, Math.max(amount, -stock[key])]).filter(([, amount]) => amount !== 0);
      const amounts = changes.map(([key, amount]) => `<li>${iconPicture(key)}<span>${amount > 0 ? '+' : '-'}${Math.abs(amount)}</span></li>`);
      this.window.body.innerHTML = `<div class="guard-report">${pictureOf(drawGuardAfter(kind, kingdom.game.levels.gold))}<div><p></p><ul>${amounts.join('')}</ul></div></div>`;
      this.window.body.querySelector('p').textContent = report[this.turnOf(kind)];
      this.window.open();
      if (this.window.isOpen) sound.play('armour', { volume: 0.45 });
    }

    buildWindow() {
      const window = new KingdomWindow({ id: 'guard-report', title: 'The guard is back', close: 'Thank you', className: 'guard-window' });
      window.onClose = () => this.takeReport();
      return window;
    }

    takeReport() {
      const { kind } = this.report;
      if (!kind) return;
      this.report = { kind: '', left: 0 };
      kingdom.give(TROUBLES[kind].change.guard, { x: 97, y: 88 });
      this.finish(kind, 'guard');
    }

    // ---- every frame
    update(delta) {
      const { game, places } = kingdom;
      this.time += delta;
      if (places.isAway) return;
      this.letRun();
      if (this.pending) this.hurry(delta, game, places);
      if (this.wantsCheer && !places.veil.isActive) {
        this.wantsCheer = false;
        this.cheer = 0;
        sound.play('cheer', { volume: 0.5 });
        sound.play('cheer', { volume: 0.3, tone: 2, delay: 1.9 });
      }
      if (this.cheer === null) return;
      this.cheer += delta;
      if (this.cheer > CHEER_SECONDS) this.cheer = null;
    }

    // After a yes the king runs as soon as the messenger has turned around. After a reload he still has to go.
    hurry(delta, game, places) {
      const isFree = ['arriving', 'asking', 'evening'].includes(game.state) && !places.veil.isActive && !document.querySelector('dialog[open]');
      if (!isFree) return;
      this.untilRun -= delta;
      if (this.untilRun <= 0) places.go(this.pending);
    }

    // Until it is his turn nobody sees the messenger, and those behind him stand one place further in front.
    letRun() {
      const { queue } = kingdom.game;
      const { messenger } = this;
      if (!messenger) return;
      if (!(messenger instanceof RunningMessenger)) Object.setPrototypeOf(messenger, RunningMessenger.prototype); // the queue has made a plain visitor of him
      const place = queue.visitors.indexOf(messenger);
      if (place === 0) {
        if (messenger.hasStarted || kingdom.game.state !== 'arriving') return;
        messenger.hasStarted = true;
        messenger.placeAt(QUEUE_ENTRANCE.x - 40, 107);
        messenger.walk(RUN_PATH, { speed: RUN.speed, delay: 0.2, onArrive: queue.onFirstReady });
        for (let i = 0; i < 7; i += 1) sound.play('step1', { volume: 0.2 + i * 0.03, tone: i % 2 ? 4 : 1, delay: 0.25 + i * 0.16 });
        return;
      }
      const others = queue.visitors.filter((visitor) => visitor !== messenger);
      const spots = queue.places.call({ visitors: others });
      others.forEach((visitor, i) => {
        if (i < place) return;
        const goal = visitor.path.at(-1) ?? visitor;
        if (goal.x === spots[i].x) return;
        if (visitor.path.length > 0) visitor.path = [spots[i]];
        else visitor.walk([spots[i]]);
      });
    }

    // ---- what can be seen in the hall
    get traceShare() {
      const { kind, until } = this.trace;
      return kind in TRACES ? clamp((until - kingdom.day) / TRACE_DAYS, 0, 1) : 0;
    }

    drawTrace(layer, painter) {
      const share = this.traceShare;
      if (share > 0) TRACES[this.trace.kind][layer]?.(painter, share, wantsLessMotion.matches ? 0.4 : this.time, this.pictures);
    }

    // What stands among the people.
    get standing() {
      const { y } = this.traceShare > 0 ? TRACES[this.trace.kind] : {};
      return y ? [{ y, draw: (painter) => this.drawTrace('draw', painter) }] : [];
    }

    drawOverTown(painter) {
      this.drawTrace('drawOverTown', painter);
      if (this.cheer !== null) this.drawCrowd(painter);
    }

    drawBehindPeople(painter) {
      this.drawTrace('drawBehindPeople', painter);
    }

    drawCrowd(painter) {
      const { cheer } = this;
      CROWD.forEach(({ x, ...look }, i) => {
        const up = overshoot(shareOf(cheer, 0.1 + noiseAt(i, 5) * 0.5, 0.4)) - smooth(shareOf(cheer, CHEER_SECONDS - 0.9 + noiseAt(i, 6) * 0.3, 0.5));
        if (up <= 0) return;
        const beat = (cheer * (1.7 + noiseAt(i, 2) * 0.4) + noiseAt(i, 1)) % 1;
        const hop = wantsLessMotion.matches ? 3 : arch(beat) * 3.4;
        const isWaving = Math.floor(cheer * 3.4 + i) % 2 === 0;
        const hands = i % 3 === 0 ? [[17, isWaving ? 25 : 28], [33, 24]] : [[isWaving ? 15 : 17, 25], [isWaving ? 31 : 33, 25]];
        const y = 84 + (1 - up) * 26 - hop;
        stampLeaning(painter, actingPerson(look, { hands, mouthOpen: beat < 0.6, smiling: true }, i % 2 === 1), x, y);
        if (i % 3 === 0) this.drawFlag(painter, x + (i % 2 ? -9 : 9), y - 26, i);
      });
      if (!wantsLessMotion.matches) this.drawConfetti(painter);
    }

    drawFlag(painter, x, y, i) {
      const ramp = [P.red, P.blue, P.gold][i % 3 ? 1 : (i / 3) % 3];
      const wave = Math.sin(this.cheer * 9 + i) > 0 ? 1 : 0;
      painter.rect(x - 1, y - 9, 3, 13, OUTLINE);
      painter.rect(x, y - 8, 1, 12, P.wood[4]);
      painter.rect(x + 1, y - 9, 9, 7, OUTLINE);
      painter.rect(x + 1, y - 8, 4, 5, ramp[3]);
      painter.rect(x + 5, y - 8 + wave, 4, 5 - wave, ramp[2]);
    }

    drawConfetti(painter) {
      const colors = [P.red[4], P.gold[4], P.blue[4], P.green[4], P.rose[3], '#ffffff'];
      const share = Math.min(1, this.cheer * 2, (CHEER_SECONDS - this.cheer) * 0.8);
      for (let i = 0; i < 80 * share; i += 1) {
        const fall = (noiseAt(i, 21) + this.cheer * (0.22 + noiseAt(i, 22) * 0.16)) % 1;
        const x = 70 + noiseAt(i, 23) * 124 + Math.sin(this.cheer * 3 + i) * 2;
        const isTurned = Math.floor(this.cheer * 6 + i) % 2 === 0;
        painter.rect(x, 12 + fall * 60, 2, isTurned ? 1 : 2, colors[i % colors.length]);
      }
    }

    // ---- saving
    pack() {
      const { came, last, pending, results, trace, report } = this;
      return { came, last, pending, results, trace, report };
    }

    unpack(saved) {
      const { came, last, pending, results, trace, report } = structuredClone(saved);
      const known = (kind) => (kind in TROUBLES ? kind : '');
      Object.assign(this, { came, results, last: known(last), pending: known(pending) });
      this.trace = { ...trace, kind: known(trace.kind) };
      this.report = { ...report, kind: known(report.kind) };
    }
  }
  return kingdom.add('troubles', new Troubles());
})();
SPECIALS.trouble = { from: TROUBLE_FROM, every: TROUBLE_EVERY, next: (present, day) => troubles.next(present, day), requestOf: (kind) => (kind in TROUBLES ? troubles.requestOf(kind) : null) };
