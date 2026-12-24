// The Round Table: the six rulers around it, the window with the road to the seventh chair, and the great evenings: a new
// rank, the vote, and the sad one when the king goes fishing. The numbers come from rank.js, here is only what one sees.
//
//   roundTable.open()                             the window with the road, the six rulers and the laws
//   roundTable.celebrate(rank, { law, opens })    a new rank. law: an id of COURT_LAWS, opens: a line or a list of lines
//   roundTable.vote(results, isSeated)            results: court.rulers, or anything with { id, isWon } in the order of the chairs
//   roundTable.fall({ rank })                     the king gives his crown away
//   roundTable.drawRuler(id, { mood })            a bust of 26 x 26 squares. mood: 'happy' | 'calm' | 'grim'
//   roundTable.drawFigure(id, layer, pose)        the whole figure, for a look: { id: 'ruler-woods', animal: (layer, pose) => ... }
// The three evenings return the window they have opened, so they can wait in windowQueue.
const roundTable = (() => {
  const P = PALETTE;
  const WHITE = '#ffffff';
  const FLOOR = 49; // the row on which everybody stands, as in cast/kit.js
  const MOUTH = '#7a1f2e';

  // ---- the two rulers whom the neighbours do not know yet. The other four are drawn in life/neighbours.js.
  const INK = {
    k: OUTLINE, W: WHITE, w: P.white[3], v: P.white[2], V: P.white[1],
    m: P.wood[2], M: P.wood[1], n: P.wood[3], N: P.wood[4],
    a: P.leaf[4], l: P.leaf[3], L: P.leaf[2], d: P.leaf[1],
    y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1],
    r: P.red[2], R: P.red[3], o: P.orange[3], O: P.orange[2],
    b: P.brown[2], B: P.brown[1], c: P.brown[3], t: P.teal[3], T: P.teal[2],
    f: P.plaster[2], F: P.plaster[3], e: P.plaster[4], E: P.plaster[1], h: P.rose[3],
    K: P.black[1], j: P.black[2], J: P.black[3],
  };

  function drawFeet(layer, { legs }, leftX, rightX, ramp) {
    const step = { stride: 1, push: 1, pass: -1, reach: -1 }[legs] || 0;
    [[leftX - step, legs === 'pass'], [rightX + step, legs === 'reach']].forEach(([x, isUp]) => {
      layer.rect(x, FLOOR - 2 - (isUp ? 1 : 0), 4, 3, ramp[1]);
      layer.rect(x, FLOOR - 2 - (isUp ? 1 : 0), 2, 1, ramp[2]);
    });
  }

  const NEW_DRAWERS = {
    // King Alder of the Woods: older than most oaks. Moss on a crown of twigs, a coat of bark, and a robin in his beard.
    woods(layer, pose, { mood }) {
      const { skin } = P;
      drawFeet(layer, pose, 18, 26, P.brown);
      // a coat of bark, wide at the bottom
      layer.rect(17, 34, 14, 8, P.brown[2]);
      layer.rect(16, 40, 16, 8, P.brown[2]);
      layer.rect(16, 40, 3, 8, P.brown[3]);
      layer.rect(17, 34, 3, 6, P.brown[3]);
      layer.rect(29, 36, 3, 12, P.brown[1]);
      [[20, 41, 6], [23, 44, 4], [27, 40, 5], [18, 37, 3]].forEach(([x, y, height]) => layer.rect(x, y, 1, height, P.brown[1]));
      layer.rect(16, 47, 16, 1, P.leaf[2]);
      [17, 21, 24, 29].forEach((x) => layer.dot(x, 46, P.leaf[3]));
      // leaves on his shoulders
      layer.map([
        '....lallalal....',
        '..lalLLlLLlall..',
        '.lLLlLLLLLlLLLd.',
        'lLdLLdLLdLLdLLdd',
        '.d..d..d..d..dd.',
      ], INK, 16, 30);
      // a staff that has begun to grow again
      layer.rect(35, 21, 2, 28, P.wood[2]);
      layer.rect(35, 21, 1, 28, P.wood[3]);
      layer.rect(34, 30, 1, 2, P.wood[2]);
      layer.rect(37, 25, 1, 2, P.wood[1]);
      layer.map(['.la..', 'lLl.a', '.dm.l', '..mmd'], INK, 33, 18);
      layer.rect(31, 35, 4, 3, P.brown[3]);
      layer.rect(34, 35, 3, 3, skin[3]);
      layer.rect(34, 37, 3, 1, skin[2]);
      // the head, bent a little
      layer.rect(20, 22, 10, 9, skin[3]);
      layer.rect(20, 22, 2, 8, skin[4]);
      layer.rect(28, 23, 2, 7, skin[2]);
      layer.rect(18, 23, 2, 9, P.white[3]); // his hair
      layer.rect(18, 23, 1, 8, WHITE);
      layer.rect(30, 24, 1, 6, P.white[1]);
      const lid = pose.eyesClosed ? 1 : 0;
      [23, 27].forEach((x) => layer.rect(x, 26 + lid, 1, 2 - lid, OUTLINE));
      const brow = mood === 'cross' ? 1 : 0;
      layer.rect(21, 24, 3, 2, WHITE);
      layer.rect(24, 24 + brow, 1, 1, P.white[3]);
      layer.rect(26, 24, 3, 2, WHITE);
      layer.rect(29, 25, 1, 1, P.white[2]);
      layer.rect(25, 27, 2, 3, skin[2]); // a long nose
      layer.dot(25, 27, skin[4]);
      // the beard goes down to his belt
      layer.map([
        'WWw......wWv',
        'WWWWWwwWWWwv',
        'WWWWWWWWWWwv',
        'WWWwWWWWwWwv',
        'WWWwWWWWwWwv',
        'WWWWWWWWWWwv',
        'WWwWWWWwWWwv',
        'WWwWwWWwWwwv',
        'WWWWwWWwWWwv',
        '.WwWWWwWWwv.',
        '.WWWwWwWwwv.',
        '..WWwWWwwv..',
        '...WWwWwv...',
        '....WWwv....',
        '.....Wv.....',
      ], INK, 19, 28);
      if (pose.mouthOpen) layer.rect(24, 30, 3, 2, MOUTH);
      else if (pose.smiling || mood === 'happy') layer.map(['r...r', '.rrr.'], { r: P.skin[0] }, 23, 29);
      else if (mood === 'cross') layer.map(['.rrr.', 'r...r'], { r: P.skin[0] }, 23, 30);
      else layer.rect(24, 30, 3, 1, P.skin[0]);
      // the robin has built a nest in it
      layer.map([
        '..ccb...',
        '.cccbb..',
        '.ccKcbo.',
        '.cRRRb..',
        'bbRRRRb.',
        'nmnRRnmn',
        '.MnmnmM.',
      ], INK, 21, 32);
      // the crown: twigs, moss, and one mushroom
      layer.map([
        '..n.......n.....',
        'n.nn..n...nn..n.',
        'nn.m.nn..nm..nn.',
        '.nmm..nmnm..nm..',
        '..mnmmnmmnmmnm..',
        '.alllalllallllL.',
        '.lLLlLLLlLLlLdd.',
        '..d..LL...d..d..',
      ], INK, 17, 15);
      layer.map(['.RR.', 'RWRR', '.ee.'], INK, 26, 17);
    },

    // Queen Amara of the Dunes: young, tall, white and gold, with a fennec fox on her arm. Her smile comes a bit late.
    dunes(layer, pose, { mood }) {
      const skin = P.ebony;
      drawFeet(layer, pose, 19, 25, P.gold);
      // the veil behind her, down to the knees
      layer.map([
        '..vwwwwwwwwv..',
        '.vwwwwwwwwwwv.',
        '.vwwwwwwwwwwv.',
        'vwwwwwwwwwwwvv',
      ], INK, 16, 15);
      layer.rect(15, 19, 4, 23, P.white[2]);
      layer.rect(15, 19, 2, 21, P.white[3]);
      layer.rect(14, 28, 2, 13, P.white[2]);
      layer.rect(28, 19, 2, 10, P.white[1]);
      // a long white dress
      layer.rect(18, 29, 12, 11, P.white[3]);
      layer.rect(17, 38, 14, 10, P.white[3]);
      layer.rect(18, 29, 4, 11, WHITE);
      layer.rect(17, 38, 4, 10, WHITE);
      layer.rect(27, 31, 3, 9, P.white[2]);
      layer.rect(28, 40, 3, 8, P.white[2]);
      [[22, 41, 6], [25, 40, 7]].forEach(([x, y, height]) => layer.rect(x, y, 1, height, P.white[2]));
      layer.rect(17, 46, 14, 2, P.gold[3]);
      layer.rect(17, 46, 5, 1, P.gold[4]);
      layer.rect(18, 37, 12, 2, P.gold[3]);
      layer.rect(18, 37, 4, 1, P.gold[4]);
      layer.rect(23, 38, 3, 8, P.gold[3]);
      layer.rect(23, 38, 1, 8, P.gold[4]);
      // the wide collar
      layer.rect(21, 27, 6, 3, skin[2]);
      layer.map(['.yYyyyyyyg.', 'yTtTtTtTtTg', '.yyYyyyygG.'], INK, 18, 29);
      // the head
      layer.rect(20, 17, 9, 10, skin[3]);
      layer.rect(19, 18, 10, 8, skin[3]);
      layer.rect(19, 18, 2, 7, skin[4]);
      layer.rect(27, 18, 2, 7, skin[2]);
      layer.rect(21, 27, 6, 1, skin[2]);
      layer.rect(17, 17, 2, 12, P.black[1]); // straight black hair, with gold at the ends
      layer.rect(17, 17, 1, 10, P.black[3]);
      layer.rect(17, 26, 2, 1, P.gold[3]);
      layer.rect(19, 16, 10, 2, P.black[1]);
      layer.rect(28, 19, 1, 7, P.black[1]);
      layer.rect(28, 25, 1, 1, P.gold[3]);
      [22, 26].forEach((x) => {
        if (!pose.eyesClosed) layer.rect(x, 20, 1, 2, OUTLINE);
        else layer.rect(x, 21, 1, 1, OUTLINE);
      });
      if (mood === 'cross') [[21, 18], [22, 19], [26, 19], [27, 18]].forEach(([x, y]) => layer.dot(x, y, OUTLINE));
      if (pose.mouthOpen) layer.rect(23, 24, 3, 2, MOUTH);
      else if (pose.smiling || mood === 'happy') {
        layer.map(['r...r', '.rrr.'], { r: '#470f30' }, 22, 23);
      } else if (mood === 'cross') layer.map(['.rrr.', 'r...r'], { r: '#470f30' }, 22, 24);
      else layer.rect(23, 24, 3, 1, '#470f30');
      // a tall crown with the sun on it
      layer.map([
        '....YYy....',
        '.y.YyRyg.y.',
        '.yyyyyygyg.',
        '.YyyyyyygG.',
        '.TtTtTtTtT.',
        'yYyyyyyyyyG',
      ], INK, 18, 11);
      // the fox, with ears for two
      layer.rect(27, 34, 5, 2, skin[3]);
      layer.rect(30, 35, 7, 2, skin[3]);
      layer.rect(30, 36, 7, 1, skin[2]);
      layer.map([
        'f.......f',
        'ff.....ff',
        'fhf...fhf',
        'fhff.ffhf',
        '.fffffff.',
        '.fkfffkf.',
        '.eefffee.',
        '..eekee..',
        '..feeef..',
        '.fffeefff',
      ], INK, 29, 25);
      layer.map(['.ff', 'ffE', 'ee.'], INK, 37, 34); // the tail
    },
  };

  // cloth: the colour of the chair and the banner. eyes: where the eyebrows go. top: the first row of the bust.
  // hand: the row of the raised hand. raises and smiles: seconds, for those who are slow. yes and no: what they say at the vote,
  // about the thing that they look for, see TABLE_RULERS in rank.js.
  const RULERS = {
    hills: {
      cloth: P.green, sky: [P.green[4], P.grass[3]], skin: P.skin, sleeve: P.green, eyes: [22, 26, 23], top: 14, hand: 15,
      yes: 'I counted your loaves. Then I ate two. Yes!',
      no: 'Your bread shelf holds a lot of air. Not yet, my friend.',
    },
    isle: {
      cloth: P.rose, sky: [P.gold[4], P.rose[4]], skin: P.umber, sleeve: P.rose, eyes: [22, 26, 25], top: 15, hand: 16,
      yes: 'I dropped a coin into your chest. I still wait for the clink. Yes!',
      no: 'I dropped a coin into your chest. It said clink at once. Not yet.',
    },
    snow: {
      cloth: P.blue, sky: [P.white[4], P.blue[4]], skin: P.white, sleeve: P.blue, eyes: null, top: 18, hand: 20,
      yes: 'Your people hum when they sweep. I have checked. Yes.',
      no: 'Three people sighed at me today. I wrote it down. No.',
    },
    marsh: {
      cloth: P.purple, sky: [P.purple[4], P.green[3]], skin: P.skin, sleeve: P.purple, eyes: [22, 26, 24], top: 12, hand: 14,
      yes: 'You see a lie before it has its shoes on. My hand is up!',
      no: 'I told you a lie at the door, dear. You thanked me for it. No.',
    },
    woods: {
      cloth: P.leaf, sky: [P.leaf[4], P.leaf[2]], skin: P.skin, sleeve: P.brown, eyes: null, top: 14, hand: 16, raises: 1.5,
      yes: 'A tree... that says yes to every wind... falls over. You stand. Yes.',
      no: 'You say yes... faster than my robin can blink. No... not yet.',
    },
    dunes: {
      cloth: P.gold, sky: [P.blue[4], P.gold[4]], skin: P.ebony, sleeve: P.white, eyes: null, top: 11, hand: 12, smiles: 1.1,
      yes: 'You stayed until the end of the tale. So few people do. Yes!',
      no: 'You left my best tale in the middle. Its hero still hangs on a rope.',
    },
  };
  const RULER_IDS = Object.keys(RULERS);
  const MOODS_OF_OLD = { happy: 'happy', calm: 'neutral', grim: 'cross' }; // as neighbours.js calls them

  function drawFigure(id, layer, pose = STANDING, { mood = 'calm' } = {}) {
    const opts = { mood: MOODS_OF_OLD[mood] };
    if (NEW_DRAWERS[id]) NEW_DRAWERS[id](layer, pose, opts);
    else kingdom.part('neighbours').drawRulerFigure(id, layer, pose, opts);
    const { eyes } = RULERS[id];
    if (mood !== 'grim' || !eyes) return;
    const [left, right, y] = eyes;
    [[left - 1, y - 2], [left, y - 1], [right, y - 1], [right + 1, y - 2]].forEach(([x, row]) => layer.dot(x, row, OUTLINE));
  }

  // Every drawing is made once: a ruler, a mood, and what the face does.
  const drawings = new Map();
  function remembered(key, make) {
    if (!drawings.has(key)) drawings.set(key, make());
    return drawings.get(key);
  }

  function mirrored(layer) {
    const other = new PixelLayer(layer.width, layer.height);
    other.context.translate(layer.width, 0);
    other.context.scale(-1, 1);
    other.context.drawImage(layer.canvas, 0, 0);
    return other;
  }

  function figure(id, { mood = 'calm', eyesClosed = false, mouthOpen = false, flipped = false } = {}) {
    return remembered(`figure ${id} ${mood} ${eyesClosed} ${mouthOpen} ${flipped}`, () => {
      if (flipped) return mirrored(figure(id, { mood, eyesClosed, mouthOpen }));
      const layer = new PixelLayer(SPRITE.width, SPRITE.height);
      layer.outlined((part) => drawFigure(id, part, { ...STANDING, eyesClosed, mouthOpen, smiling: mood === 'happy' }, { mood }));
      return layer;
    });
  }

  const BUST = { size: 26, left: 13 };
  function drawRuler(id, { mood = 'calm', eyesClosed = false } = {}) {
    const bust = new PixelLayer(BUST.size, BUST.size);
    bust.context.drawImage(figure(id, { mood, eyesClosed }).canvas, -BUST.left, -RULERS[id].top);
    return bust;
  }

  // An arm that comes up from behind the shoulder. The hand has the same five fingers for a king and for a baker.
  const HAND_ROWS = ['s.s.s.', 's.s.s.', 'ssssss', 'ssssst', '.sssst', '..sst.'];
  function raisedArm(skin, sleeve, length = 24) {
    const layer = new PixelLayer(10, length + 8);
    layer.outlined((part) => {
      part.rect(3, 7, 4, length, sleeve[2]);
      part.rect(3, 7, 1, length, sleeve[3]);
      part.map(HAND_ROWS, { s: skin[3], t: skin[2] }, 2, 1);
      part.rect(2, 7, 6, 2, sleeve[4]);
    });
    return layer;
  }

  // ---- the stage of the evenings: a picture that is 208 squares wide, or a closer view of it on a phone
  const WORLD = { width: 208, height: 92 };
  const CLOSE_VIEW = 124; // squares, on a phone held upright
  const FINE = 8; // canvas pixels per square: the squares stay whole, only their places are finer, as in RoomPainter
  const isUpright = window.matchMedia('(max-aspect-ratio: 1/1)');

  class StagePainter {
    constructor(canvas, width = WORLD.width, height = WORLD.height) {
      Object.assign(this, { canvas, width, height, left: 0, top: 0 });
      canvas.width = width * FINE;
      canvas.height = height * FINE;
      this.context = canvas.getContext('2d');
    }

    // The view looks at this place, but never over the edge of the picture.
    lookAt(x) {
      this.left = clamp(x - this.width / 2, 0, WORLD.width - this.width);
    }

    begin() {
      this.context.imageSmoothingEnabled = false; // a canvas forgets it when its size changes
    }

    stamp(layer, x = 0, y = 0) {
      const { context, left, top } = this;
      context.drawImage(layer.canvas, Math.round((x - left) * FINE), Math.round((y - top) * FINE), layer.width * FINE, layer.height * FINE);
    }

    rect(x, y, width, height, color) {
      this.context.fillStyle = color;
      this.context.fillRect(Math.round((x - this.left) * FINE), Math.round((y - this.top) * FINE), Math.round(width * FINE), Math.round(height * FINE));
    }

    faded(opacity, paint) {
      const before = this.context.globalAlpha;
      this.context.globalAlpha = before * clamp(opacity, 0, 1);
      paint();
      this.context.globalAlpha = before;
    }

    within(x, y, width, height, paint) {
      const { context } = this;
      context.save();
      context.beginPath();
      context.rect((x - this.left) * FINE, (y - this.top) * FINE, width * FINE, height * FINE);
      context.clip();
      paint();
      context.restore();
    }
  }

  function layerOf(width, height, draw, isOutlined = true) {
    const layer = new PixelLayer(width, height);
    if (isOutlined) layer.outlined(draw);
    else draw(layer);
    return layer;
  }

  function element(tag, className, text = '') {
    const made = document.createElement(tag);
    if (className) made.className = className;
    if (text) made.textContent = text;
    return made;
  }

  // A drawing for the page. It is made large and shown smaller, so its squares stay even.
  function pictureFor(layer, className) {
    const canvas = element('canvas', className);
    canvas.width = layer.width * FINE;
    canvas.height = layer.height * FINE;
    canvas.setAttribute('aria-hidden', 'true');
    const context = canvas.getContext('2d');
    context.imageSmoothingEnabled = false;
    context.drawImage(layer.canvas, 0, 0, canvas.width, canvas.height);
    return canvas;
  }

  function button(text, onClick) {
    const made = element('button', 'answer accept');
    made.type = 'button';
    made.append(element('span', 'face', text));
    made.addEventListener('click', onClick);
    return made;
  }

  // One evening in motion. draw(painter, time) paints a moment. steps are the moments to which a tap jumps, and the last of
  // them is the end: from there on it only lives a little. cues: [second, what happens then]; sounds: [second, name, volume].
  class Evening {
    constructor({ painter, draw, steps, cues = [], sounds = [], lookAt = () => WORLD.width / 2, onEnd }) {
      Object.assign(this, { painter, draw, steps, sounds, lookAt, onEnd });
      this.cues = [...cues].sort((a, b) => a[0] - b[0]);
      this.time = 0;
      this.view = null;
      this.isOver = false;
      this.isStill = wantsLessMotion.matches;
      if (this.isStill) this.time = this.end;
      this.tellCues();
      this.paint(0);
    }

    get end() {
      return this.steps.at(-1);
    }

    update(delta) {
      if (this.isStill) return;
      const before = this.time;
      this.time += delta;
      this.sounds.forEach(([at, name, volume]) => {
        if (at > before && at <= this.time) sound.play(name, { volume });
      });
      this.tellCues();
      this.paint(delta);
    }

    tellCues() {
      while (this.cues.length && this.cues[0][0] <= this.time) this.cues.shift()[1]();
      if (this.isOver || this.time < this.end) return;
      this.isOver = true;
      this.onEnd();
    }

    hurry() {
      const next = this.steps.find((at) => at > this.time + 0.05);
      if (next === undefined) return;
      this.time = next;
      this.tellCues();
      this.paint(0);
    }

    // The closer view glides after whoever is in the light.
    paint(delta) {
      const wanted = this.lookAt(this.time);
      this.view ??= wanted;
      this.view = this.isStill ? wanted : this.view + (wanted - this.view) * (1 - Math.exp(-delta * 4.5));
      this.painter.lookAt(this.view);
      this.painter.begin();
      this.draw(this.painter, this.time);
    }
  }

  // ---- the window of the evenings: the picture on top, the words under it. It has no close button, only its own one.
  let eveningWindow = null;
  let evening = null;

  function hurryEvening(event) {
    if (!evening || evening.isOver || event.target.closest?.('button')) return;
    if (event.type === 'keydown' && !['Enter', ' ', 'Escape'].includes(event.key)) return;
    event.preventDefault();
    event.stopPropagation();
    evening.hurry();
  }

  function eveningIn(name, title, label) {
    if (!eveningWindow) {
      eveningWindow = new KingdomWindow({ id: 'table-evening', title, className: 'table-evening' });
      eveningWindow.mustChoose = true;
      eveningWindow.dialog.addEventListener('click', hurryEvening);
      eveningWindow.dialog.addEventListener('keydown', hurryEvening);
      eveningWindow.onClose = () => {
        evening = null;
        if (sound.time in EVENING_SOUNDS) sound.time = 'day';
      };
    }
    eveningWindow.dialog.dataset.evening = name;
    eveningWindow.title.textContent = title;
    const canvas = element('canvas', 'table-picture');
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', label);
    const words = element('div', 'table-words');
    words.setAttribute('aria-live', 'polite');
    eveningWindow.body.replaceChildren(canvas, words);
    return { words, painter: new StagePainter(canvas, isUpright.matches ? CLOSE_VIEW : WORLD.width) };
  }

  // What can be heard behind an evening, see BACKGROUND in sound.js.
  const EVENING_SOUNDS = { growing: true, council: true, seated: true, farewell: true };

  function beginEvening(options) {
    evening = new Evening(options);
    eveningWindow.open();
    if (eveningWindow.isOpen) sound.time = options.background;
    else evening = null;
    return eveningWindow;
  }

  // Who else is there: a few faces of the town, always the same ones.
  const TOWNSFOLK = [
    { hair: 'gold', top: 'blue', skirt: true, hat: 'scarf', scarf: 'red' },
    { hair: 'brown', top: 'green', legs: 'brown', hat: 'straw' },
    { hair: 'orange', top: 'red', legs: 'brown', hat: 'baker', apron: true },
    { hair: 'black', top: 'purple', skirt: true, skin: 'tan' },
    { hair: 'white', top: 'blue', legs: 'black', skin: 'umber' },
    { hair: 'brown', top: 'gold', skirt: true },
  ];

  const blinks = (time, seat) => (time + seat * 1.37) % 4.1 > 3.95;

  // A king who stands, without a throne under him. crown: false when he has given it away.
  function drawKing(painter, x, y, { eyesClosed = false, hop = 0, headDrop = 0, sprite = null } = {}) {
    const { body, head } = sprite ?? kingSprite(eyesClosed, clamp(kingdom.game?.levels?.gold ?? 3, 2, 6));
    painter.stamp(body, x - 12, y - 38 - hop);
    painter.stamp(head, x - 12, y - 38 - hop + headDrop);
  }

  // ---- the road of the five ranks, and the seventh chair at its end
  const ROAD = { width: 208, height: 34, first: 18, step: 34, base: 26 };
  const roadX = (index) => ROAD.first + index * ROAD.step + (index === 5 ? 3 : 0);
  const SMALL_CROWN = ['g..Y..g', 'gg.g.gg', 'ggggggG', 'gRgBgRG', 'ggggggG'];
  const CROWN_COLORS = { g: P.gold[3], G: P.gold[2], Y: P.gold[4], R: P.red[3], B: P.blue[3] };

  function smallHouse(part, x, base, roof) {
    part.rect(x - 3, base - 5, 7, 5, P.plaster[3]);
    part.rect(x + 2, base - 5, 2, 5, P.plaster[2]);
    [[1, 3], [2, 5], [3, 7], [4, 9]].forEach(([row, width]) => part.rect(x + 0.5 - width / 2, base - 10 + row, width, 1, roof[row > 3 ? 1 : 2]));
    part.rect(x - 1, base - 9, 2, 1, roof[3]);
    part.rect(x - 2, base - 3, 2, 3, P.wood[1]);
    part.rect(x + 1, base - 4, 2, 2, P.gold[4]);
  }

  function smallTower(part, x, base, height, roof, half = 2) {
    part.rect(x - half, base - height, half * 2 + 1, height, P.stone[4]);
    part.rect(x + half - 1, base - height, 2, height, P.stone[3]);
    part.rect(x - half - 1, base - height - 1, half * 2 + 3, 1, roof[1]);
    for (let row = 0; row <= half; row += 1) part.rect(x - half + row, base - height - 2 - row, (half - row) * 2 + 1, 1, roof[2]);
    part.rect(x - half, base - height - 2, half, 1, roof[3]);
    part.rect(x, base - height + 2, 1, 2, P.stone[0]);
  }

  const SMALL_PLACES = [
    (part) => { // one hut, and the hen
      part.rect(12, 18, 10, 6, P.wood[3]);
      part.rect(19, 18, 3, 6, P.wood[2]);
      [[12, 4], [13, 8], [14, 10], [15, 12], [16, 14], [17, 14]].forEach(([y, width]) => part.rect(17 - width / 2, y, width, 1, y % 2 ? P.gold[2] : P.wood[4]));
      part.rect(15, 20, 3, 4, P.wood[0]);
      part.rect(25, 21, 3, 2, WHITE);
      part.rect(27, 20, 1, 1, P.red[3]);
    },
    (part) => {
      smallHouse(part, 17, 20, P.blue);
      smallHouse(part, 8, 24, P.roof);
      smallHouse(part, 25, 24, P.roof);
    },
    (part) => {
      smallTower(part, 17, 21, 11, P.blue);
      smallHouse(part, 8, 20, P.roof);
      smallHouse(part, 27, 20, P.blue);
      smallHouse(part, 12, 24, P.blue);
      smallHouse(part, 22, 24, P.roof);
    },
    (part) => {
      smallHouse(part, 12, 17, P.roof);
      smallHouse(part, 22, 17, P.blue);
      smallTower(part, 17, 18, 12, P.purple);
      part.rect(3, 17, 28, 7, P.stone[3]);
      for (let x = 3; x < 31; x += 4) part.rect(x, 15, 2, 2, P.stone[4]);
      part.rect(3, 17, 28, 1, P.stone[4]);
      part.rect(15, 19, 5, 5, P.wood[1]);
      part.rect(16, 18, 3, 1, P.wood[1]);
      smallTower(part, 4, 24, 10, P.roof);
      smallTower(part, 30, 24, 10, P.roof);
    },
    (part) => {
      smallTower(part, 17, 18, 11, P.red, 3);
      smallTower(part, 10, 19, 9, P.blue);
      smallTower(part, 24, 19, 9, P.blue);
      part.rect(4, 15, 27, 9, P.stone[4]);
      part.rect(4, 22, 27, 2, P.stone[3]);
      for (let x = 7; x < 28; x += 4) part.rect(x, 13, 2, 2, P.stone[4]);
      part.rect(14, 18, 7, 6, P.wood[1]);
      part.rect(15, 17, 5, 1, P.wood[1]);
      [[10, 18], [24, 18]].forEach(([x, y]) => part.rect(x, y, 2, 3, P.gold[4]));
      smallTower(part, 4, 24, 13, P.blue);
      smallTower(part, 31, 24, 13, P.blue);
    },
  ];

  const seventhChair = () => remembered('small chair', () => layerOf(22, 28, (part) => {
    part.rect(3, 23, 16, 4, P.purple[2]);
    part.rect(3, 23, 16, 1, P.purple[3]);
    part.rect(6, 5, 10, 18, P.gold[3]);
    part.rect(6, 5, 2, 18, P.gold[4]);
    part.rect(14, 5, 2, 18, P.gold[2]);
    part.rect(8, 7, 6, 8, P.red[2]);
    part.rect(8, 7, 2, 8, P.red[3]);
    part.rect(5, 15, 12, 3, P.red[3]);
    part.rect(5, 17, 12, 1, P.red[1]);
    part.rect(4, 13, 2, 6, P.gold[3]);
    part.rect(16, 13, 2, 6, P.gold[2]);
    part.map(['y..y..y', 'yy.y.yy', 'yyyyyyy'], INK, 8, 2);
  }));

  const smallCrown = () => remembered('small crown', () => layerOf(9, 7, (part) => part.map(SMALL_CROWN, CROWN_COLORS, 1, 1)));

  function smallPlace(rank, isFar) {
    return remembered(`place ${rank} ${isFar}`, () => {
      const layer = layerOf(35, 26, SMALL_PLACES[rank]);
      if (!isFar) return layer;
      layer.context.globalCompositeOperation = 'source-atop'; // a place that is still in the mist
      layer.context.fillStyle = 'rgba(157, 200, 190, .72)';
      layer.context.fillRect(0, 0, 35, 26);
      return layer;
    });
  }

  const roadGround = () => remembered('road ground', () => layerOf(ROAD.width, ROAD.height, (layer) => {
    const sky = [P.blue[4], '#c9eef8', '#f4f6d8'];
    for (let y = 0; y < ROAD.height; y += 1) for (let x = 0; x < ROAD.width; x += 1) layer.dot(x, y, toneAt(sky, y / 26, x, y));
    [[20, 6, 16], [92, 3, 20], [150, 7, 14]].forEach(([x, y, width]) => {
      layer.rect(x, y + 2, width, 2, WHITE);
      layer.rect(x + 3, y, width - 8, 2, WHITE);
    });
    for (let x = 0; x < ROAD.width; x += 1) {
      const far = Math.round(20 + 2.5 * Math.sin(x / 17));
      const near = Math.round(23 + Math.sin(x / 23 + 1));
      layer.rect(x, far, 1, ROAD.height, mixColors(P.grass[3], HAZE, 0.45));
      layer.rect(x, near, 1, ROAD.height, P.grass[3]);
      const way = Math.round(28 + 1.2 * Math.sin(x / 11));
      layer.rect(x, way, 1, 4, P.plaster[2]);
      layer.rect(x, way, 1, 1, P.plaster[3]);
      layer.rect(x, way + 4, 1, 1, P.grass[2]);
      if (noiseAt(x, 5) > 0.8) layer.dot(x, way + 2, P.plaster[1]);
      if (noiseAt(x, 9) > 0.75) layer.dot(x, near + 2 + Math.floor(noiseAt(x, 2) * 4), P.grass[4]);
    }
  }, false));

  function drawRoad(painter, rank, time) {
    painter.begin();
    painter.stamp(roadGround());
    COURT_RANKS.forEach((_, i) => painter.stamp(smallPlace(i, i > rank), roadX(i) - 17, ROAD.base - 24));
    const glow = 0.3 + 0.12 * Math.sin(time * 2);
    painter.faded(glow, () => [[15, 0.6], [10, 1]].forEach(([half, light]) => painter.faded(light, () => painter.rect(roadX(5) - half, 0, half * 2, ROAD.base + 3, P.gold[4]))));
    painter.stamp(seventhChair(), roadX(5) - 11, ROAD.base - 24);
    // the king is here
    const bob = wantsLessMotion.matches ? 0 : Math.abs(Math.sin(time * 2.6)) * 1.6;
    const x = roadX(rank);
    painter.stamp(remembered('here', () => layerOf(9, 5, (part) => part.map(['RRRRRRR', '.RRRRR.', '..RRR..'], { R: P.red[3] }, 1, 1))), x - 4.5, ROAD.height - 6 - bob * 0.5);
  }

  // ---- small drawings for the page
  const HAND_ICON = { up: [P.skin, P.red], down: [P.warm, P.warm] };
  function handPicture(isUp, className = 'table-hand') {
    const [skin, sleeve] = HAND_ICON[isUp ? 'up' : 'down'];
    const layer = remembered(`hand ${isUp}`, () => layerOf(10, 13, (part) => {
      part.map(HAND_ROWS, { s: skin[3], t: skin[2] }, 2, 1);
      part.rect(2, 7, 6, 2, P.white[isUp ? 3 : 0]);
      part.rect(3, 9, 4, 3, sleeve[2]);
    }));
    return pictureFor(layer, className);
  }

  const FACES = {
    happy: ['.yYYyyg.', 'yYyyyygg', 'yykyykgg', 'yykyykgg', 'yyyyyygg', 'ykyyyykG', '.ykkkkG.', '..gGGG..'],
    calm: ['.yYYyyg.', 'yYyyyygg', 'yykyykgg', 'yykyykgg', 'yyyyyygg', 'yyyyyygG', '.ykkkkG.', '..gGGG..'],
    grim: ['.yYYyyg.', 'yYyyyygg', 'yykyykgg', 'yykyykgg', 'yyyyyygg', 'yykkkkgG', '.kyyygk.', '..gGGG..'],
  };
  const moodFace = (mood) => (mood >= 60 ? 'happy' : mood >= 30 ? 'calm' : 'grim');
  const facePicture = (face) => pictureFor(remembered(`face ${face}`, () => layerOf(10, 10, (part) => part.map(FACES[face], INK, 1, 1))), 'table-icon');

  const SEAL_MARKS = [
    ['..e..', '.eee.', 'eeeee', '.e.e.', '.e.e.'], ['.eee.', 'e.e.e', 'eeeee', 'e.e.e', '.eee.'], ['..e..', 'eeeee', '..e..', '.e.e.', 'e...e'],
    ['e.e.e', 'eeeee', '.eee.', '..e..', '.eee.'], ['.e.e.', 'eeeee', 'eeeee', '.eee.', '..e..'],
  ];
  const SEAL_WAX = [P.red, P.blue, P.green, P.purple, P.orange];
  function sealPicture(index) {
    const wax = SEAL_WAX[index % SEAL_WAX.length];
    return pictureFor(remembered(`seal ${index}`, () => layerOf(15, 19, (part) => {
      part.rect(4, 12, 3, 6, P.gold[2]);
      part.rect(8, 12, 3, 5, P.gold[3]);
      part.blob(7.5, 7.5, 6.5, 6.5, wax);
      part.blob(7.5, 7.5, 4.6, 4.6, wax, -0.18);
      part.map(SEAL_MARKS[index % SEAL_MARKS.length], { e: wax[4] }, 5, 5);
    })), 'table-seal');
  }

  function bustPicture(id, mood, eyesClosed = false) {
    const { sky } = RULERS[id];
    return pictureFor(remembered(`portrait ${id} ${mood} ${eyesClosed}`, () => layerOf(BUST.size, BUST.size, (layer) => {
      const [high, low] = sky.map((color) => mixColors(color, WHITE, 0.35));
      for (let y = 0; y < BUST.size; y += 1) for (let x = 0; x < BUST.size; x += 1) layer.dot(x, y, y > 14 + ditherAt(x, y) * 8 ? low : high);
      layer.stamp(drawRuler(id, { mood, eyesClosed }));
    }, false)), 'table-bust');
  }

  function barFor(now, goal, color) {
    const bar = element('span', 'table-bar');
    const filled = element('i');
    filled.style.width = `${clamp(now / goal, 0, 1) * 100}%`;
    filled.style.background = color;
    bar.append(filled);
    return bar;
  }

  // ---- the window
  let tableWindow = null;
  let road = null; // { painter, time } while it is open

  const rankNow = () => clamp(court.rank, 0, COURT_RANKS.length - 1);
  const numberOf = (count, one, many) => `${count} ${count === 1 ? one : many}`;

  // What is missing for the next rank, in one line.
  function missingLine() {
    if (court.isSeated) return 'The seventh chair is yours. It squeaks a little, but only on Mondays.';
    const { needs, hands } = court;
    if (!needs) {
      if (hands >= HANDS_NEEDED) return 'Enough hands are up. The great evening can come!';
      return `${numberOf(HANDS_NEEDED - hands, 'more raised hand', 'more raised hands')}, and the seventh chair is yours.`;
    }
    const parts = [];
    if (!needs.people.isDone) parts.push(numberOf(needs.people.goal - needs.people.now, 'more person', 'more people'));
    if (!needs.mood.isDone) parts.push('a better mood');
    const name = COURT_RANKS[rankNow() + 1].title.toLowerCase();
    if (!parts.length) return `Everything is ready. One hard question, and this is a ${name}!`;
    return `${parts.join(' and ')}, and this will be a ${name}.`.replace(/^a/, 'A');
  }

  function goalRow(picture, name, now, goal, color) {
    const row = element('div', 'table-goal');
    const sign = element('span', 'table-goal-sign');
    sign.append(picture);
    row.append(sign, element('span', 'only-for-readers', name), barFor(now, goal, color), element('b', '', `${Math.floor(now)} / ${goal}`));
    return row;
  }

  function goalRows() {
    if (court.isSeated) return [];
    const { needs, hands } = court;
    if (!needs) return [goalRow(handPicture(true, 'table-icon'), 'Raised hands', hands, HANDS_NEEDED, P.red[3])];
    const crowd = element('span', 'table-people');
    crowd.innerHTML = iconPicture('people');
    return [
      goalRow(crowd, 'People', needs.people.now, needs.people.goal, P.blue[3]),
      goalRow(facePicture(moodFace(needs.mood.now)), 'Mood', needs.mood.now, needs.mood.goal, P.gold[3]),
    ];
  }

  function rulerCard({ id, name, title, wish, task, now, goal, isWon }) {
    const ruler = RULERS[id];
    const card = element('article', `table-card${isWon ? ' is-won' : ''}`);
    const mood = isWon ? 'happy' : now < goal * 0.2 ? 'grim' : 'calm';
    const portrait = element('div', 'table-portrait');
    portrait.append(bustPicture(id, mood));
    if (isWon) portrait.append(handPicture(true));
    const text = element('div', 'table-card-text');
    const heading = element('h3', '', name);
    heading.append(element('small', '', title.replace(name, '').trim()));
    const count = element('div', 'table-count');
    const amount = element('p');
    amount.append(element('b', '', `${Math.min(now, goal)} / ${goal}`), ` ${task}`);
    count.append(barFor(now, goal, ruler.cloth[id === 'snow' ? 3 : 2]), amount);
    text.append(heading, element('p', '', wish));
    card.append(portrait, text, count);
    if (isWon) card.append(element('span', 'only-for-readers', 'The hand is up.'));
    return card;
  }

  // The laws as seals. A tap on one of them tells what it says.
  function lawRow() {
    const row = element('div', 'table-laws');
    const laws = court.laws.filter((id) => COURT_LAWS[id]);
    const line = element('p', 'table-law-line', laws.length ? 'Your laws:' : 'No laws yet. Every new rank brings one.');
    line.setAttribute('role', 'status');
    const seals = laws.map((id, i) => {
      const { title, about } = COURT_LAWS[id];
      const seal = element('button', 'table-law');
      seal.type = 'button';
      seal.append(sealPicture(i), element('span', '', title));
      seal.setAttribute('aria-pressed', 'false');
      seal.addEventListener('click', () => {
        const isShown = seal.getAttribute('aria-pressed') === 'true';
        seals.forEach((other) => other.setAttribute('aria-pressed', String(other === seal && !isShown)));
        line.textContent = isShown ? 'Your laws:' : about;
        line.classList.toggle('is-about', !isShown);
        sound.play('scroll', { volume: 0.25 });
      });
      return seal;
    });
    row.append(line, ...seals);
    return row;
  }

  function fillTable() {
    const { body } = tableWindow;
    const picture = element('div', 'table-road');
    const canvas = element('canvas', 'table-road-picture');
    canvas.setAttribute('role', 'img');
    picture.append(canvas);
    if (court.isSeated) {
      canvas.setAttribute('aria-label', 'Seven rulers at the Round Table. You sit in the middle.');
      const painter = new StagePainter(canvas, WORLD.width, 40);
      painter.top = 38;
      road = { time: 0, draw: (time) => drawHall(painter, { time, results: court.rulers.map((ruler) => ({ ...ruler, share: 0 })), king: 'seated', isWarm: 1 }) };
    } else {
      canvas.setAttribute('aria-label', `The road to the seventh chair. You are at the ${COURT_RANKS[rankNow()].title.toLowerCase()}.`);
      const painter = new StagePainter(canvas, ROAD.width, ROAD.height);
      road = { time: 0, draw: (time) => drawRoad(painter, rankNow(), time) };
      const names = element('ol', 'table-ranks');
      [...COURT_RANKS.map(({ title }) => title), 'The chair'].forEach((title, i) => {
        const name = element('li', i === rankNow() ? 'is-here' : i > rankNow() ? 'is-far' : '', title);
        if (i === rankNow()) name.setAttribute('aria-current', 'step');
        names.append(name);
      });
      picture.append(names);
    }
    road.draw(0);
    const next = element('div', 'table-next');
    next.append(element('p', '', missingLine()), ...goalRows());
    const cards = element('div', 'table-cards');
    cards.append(...court.rulers.map(rulerCard));
    body.replaceChildren(picture, next, cards, lawRow());
    body.scrollTop = 0;
  }

  function open() {
    if (!tableWindow) {
      tableWindow = new KingdomWindow({ id: 'round-table', title: 'The Round Table', className: 'round-table' });
      tableWindow.onOpen = fillTable;
      tableWindow.onClose = () => { road = null; };
    }
    tableWindow.open();
    tableWindow.closeButton.focus({ focusVisible: false });
    return tableWindow;
  }

  // ---- a new rank: the evening on which the old place grows into the new one
  const LIT = P.gold[4];

  // Every building has its own layer; "lamps" are the windows that shine, "smoke" is the place of the chimney, "pole" of a flag.
  function timberHouse(width, roof, isTall = false) {
    const wall = isTall ? 19 : 12;
    const rise = Math.ceil(width / 2) - 1;
    const height = wall + rise + 4;
    const lamps = isTall ? [[5, height - 17], [width - 4, height - 17], [width - 4, height - 9]] : [[width - 5, height - 9]];
    const layer = layerOf(width + 6, height + 1, (part) => {
      const top = height - wall;
      part.rect(width - 2, 2, 3, 9, P.stone[2]);
      part.rect(width - 2, 2, 1, 9, P.stone[3]);
      part.rect(3, top, width, wall, P.plaster[2]);
      part.rect(3, top, 3, wall, P.plaster[3]);
      part.rect(width - 1, top, 4, wall, P.plaster[1]);
      [3, width + 2].forEach((x) => part.rect(x, top, 1, wall, P.wood[2]));
      if (isTall) part.rect(3, top + 9, width, 1, P.wood[2]);
      part.line(width - 1, top + (isTall ? 10 : 1), width + 1, top + (isTall ? 13 : 4), P.wood[2]);
      part.rect(6, height - 7, 5, 7, P.wood[1]);
      part.rect(6, height - 7, 1, 7, P.wood[2]);
      part.dot(9, height - 4, P.gold[3]);
      lamps.forEach(([x, y]) => part.rect(x - 1, y - 1, 5, 5, P.wood[1]));
      for (let row = 0; row <= rise; row += 1) {
        const half = Math.min(width / 2 + 2, 2 + row * 1.15);
        const middle = 3 + width / 2;
        for (let x = Math.round(middle - half); x < Math.round(middle + half); x += 1) {
          const isSeam = row % 3 === 2 && (x + row) % 4 !== 0;
          const tone = x < middle - half * 0.35 ? 3 : x > middle + half * 0.5 ? 1 : 2;
          part.dot(x, top - rise + row, roof[isSeam ? Math.max(0, tone - 1) : tone]);
        }
      }
      part.rect(1, top, width + 4, 1, roof[0]);
    });
    return { layer, lamps, smoke: [width - 1, 0], pole: [3 + width / 2, height - wall - rise] };
  }

  function strawHut() {
    const layer = layerOf(28, 21, (part) => {
      part.rect(5, 12, 18, 8, P.wood[2]);
      part.rect(5, 12, 4, 8, P.wood[3]);
      part.rect(19, 12, 4, 8, P.wood[1]);
      [8, 14, 18].forEach((x) => part.rect(x, 13, 1, 7, P.wood[1]));
      part.rect(10, 13, 5, 7, P.wood[0]);
      for (let row = 0; row < 12; row += 1) {
        const half = 2.5 + row * 0.95;
        for (let x = Math.round(14 - half); x < Math.round(14 + half); x += 1) part.dot(x, 1 + row, (x * 3 + row) % 5 === 0 ? P.gold[1] : x < 12 ? P.wood[4] : P.gold[2]);
      }
      part.rect(17, 13, 5, 5, P.wood[0]);
    });
    return { layer, lamps: [[18, 14]], smoke: [14, 0], pole: [14, 2] };
  }

  function stoneTower(width, height, roof, { hasClock = false, hasBattlements = false } = {}) {
    const rise = hasBattlements ? 3 : width + 1;
    const total = height + rise + 1;
    const middle = width / 2 + 2;
    const lamps = [[Math.round(middle) - 1, total - height + (hasClock ? 13 : 6)]];
    const layer = layerOf(width + 4, total + 1, (part) => {
      const top = total - height;
      part.rect(2, top, width, height, P.stone[3]);
      part.rect(2, top, 3, height, P.stone[4]);
      part.rect(width - 1, top, 3, height, P.stone[2]);
      for (let y = top + 4; y < total - 1; y += 4) for (let x = 3 + (y % 8 ? 2 : 0); x < width; x += 6) part.rect(x, y, 3, 1, P.stone[2]);
      if (hasBattlements) for (let x = 1; x < width + 3; x += 4) part.rect(x, 1, 2, 3, P.stone[4]);
      else {
        for (let row = 0; row < rise; row += 1) {
          const half = 0.8 + row * (width / 2 + 0.6) / rise;
          const left = Math.round(middle - half);
          const span = Math.round(half * 2);
          part.rect(left, 1 + row, span, 1, roof[2]);
          part.rect(left, 1 + row, Math.max(1, Math.round(span * 0.35)), 1, roof[3]);
          part.rect(left + span - Math.round(span * 0.25), 1 + row, Math.round(span * 0.25), 1, roof[1]);
        }
        part.rect(1, rise + 1, width + 2, 1, roof[0]);
      }
      if (hasClock) {
        part.blob(middle, top + 6, 4, 4, P.plaster, 0.3);
        part.rect(Math.round(middle) - 1, top + 3, 1, 4, OUTLINE);
        part.rect(Math.round(middle) - 1, top + 6, 3, 1, OUTLINE);
      }
      lamps.forEach(([x, y]) => part.rect(x - 1, y - 1, 4, 6, P.stone[1]));
    });
    return { layer, lamps: lamps.map(([x, y]) => [x, y, 2, 4]), pole: [middle, 1] };
  }

  function cityWall(width) {
    const layer = layerOf(width + 2, 16, (part) => {
      part.rect(1, 4, width, 11, P.stone[3]);
      part.rect(1, 4, width, 1, P.stone[4]);
      for (let x = 1; x < width; x += 5) part.rect(x, 1, 3, 3, P.stone[4]);
      for (let y = 7; y < 14; y += 3) for (let x = 2 + (y % 2 ? 0 : 3); x < width - 3; x += 7) part.rect(x, y, 4, 1, P.stone[2]);
    });
    return { layer, lamps: [] };
  }

  function royalCastle() {
    const side = stoneTower(13, 30, P.blue);
    const high = stoneTower(15, 38, P.purple);
    const layer = new PixelLayer(92, 56);
    const lamps = [];
    const add = (tower, x) => {
      const y = 56 - tower.layer.height;
      layer.stamp(tower.layer, x, y);
      tower.lamps.forEach(([left, top, ...size]) => lamps.push([left + x, top + y, ...size]));
    };
    add(high, 37);
    layer.outlined((part) => {
      part.rect(9, 32, 74, 23, P.stone[3]);
      part.rect(9, 32, 74, 1, P.stone[4]);
      part.rect(9, 32, 10, 23, P.stone[4]);
      for (let x = 9; x < 82; x += 6) part.rect(x, 29, 4, 3, P.stone[4]);
      for (let y = 36; y < 54; y += 4) for (let x = 12 + (y % 8 ? 3 : 0); x < 78; x += 9) part.rect(x, y, 4, 1, P.stone[2]);
      part.rect(39, 40, 15, 15, P.wood[1]);
      part.rect(41, 38, 11, 2, P.wood[1]);
      [42, 46, 50].forEach((x) => part.rect(x, 39, 1, 16, P.wood[2]));
      [[28, 40], [62, 40]].forEach(([x, y]) => part.rect(x - 1, y - 1, 5, 7, P.stone[1]));
    });
    [[28, 40, 3, 5], [62, 40, 3, 5]].forEach((lamp) => lamps.push(lamp));
    add(side, 0);
    add(side, 75);
    return { layer, lamps };
  }

  function fountain() {
    const layer = layerOf(28, 16, (part) => {
      part.rect(2, 9, 24, 6, P.stone[3]);
      part.rect(2, 9, 24, 1, P.stone[4]);
      part.rect(2, 13, 24, 2, P.stone[2]);
      part.rect(4, 8, 20, 1, P.blue[3]);
      part.rect(12, 3, 4, 6, P.stone[4]);
      part.rect(9, 2, 10, 2, P.stone[3]);
      part.rect(10, 1, 8, 1, P.blue[4]);
      [10, 17].forEach((x) => part.rect(x, 3, 1, 5, P.blue[4]));
    });
    return { layer, lamps: [] };
  }

  function woodenWell() {
    const layer = layerOf(18, 20, (part) => {
      part.rect(3, 12, 12, 7, P.stone[3]);
      part.rect(3, 12, 12, 1, P.stone[4]);
      part.rect(11, 13, 4, 6, P.stone[2]);
      [4, 13].forEach((x) => part.rect(x, 5, 1, 7, P.wood[2]));
      [[1, 6], [2, 10], [3, 14], [4, 16]].forEach(([y, width]) => part.rect(9 - width / 2, y, width, 1, P.roof[y > 3 ? 1 : 2]));
      part.rect(8, 7, 2, 3, P.wood[3]);
    });
    return { layer, lamps: [] };
  }

  const BUILDINGS = {
    hut: strawHut,
    red: () => timberHouse(18, P.roof),
    blue: () => timberHouse(18, P.blue),
    wide: () => timberHouse(24, P.roof),
    tallRed: () => timberHouse(16, P.red, true),
    tallBlue: () => timberHouse(16, P.blue, true),
    church: () => stoneTower(13, 28, P.blue, { hasClock: true }),
    tower: () => stoneTower(13, 23, P.roof),
    wall: () => cityWall(44),
    castle: royalCastle,
    well: woodenWell,
    fountain,
  };

  // [building, x of its middle, the floor under it, from which rank on, until which rank]
  const PLACES = [
    ['castle', 104, 58, 4, 4],
    ['tallBlue', 104, 57, 3, 3],
    ['tallRed', 84, 57, 3, 3],
    ['tallRed', 125, 57, 3, 3],
    ['tallBlue', 44, 57, 3, 4],
    ['tallRed', 164, 57, 3, 3],
    ['wall', 24, 62, 3, 4],
    ['wall', 184, 62, 3, 4],
    ['church', 128, 60, 2, 3],
    ['church', 162, 60, 4, 4],
    ['red', 78, 61, 2, 3],
    ['wide', 62, 62, 4, 4],
    ['tower', 6, 66, 3, 4],
    ['tower', 202, 66, 3, 4],
    ['blue', 34, 66, 2, 4],
    ['blue', 176, 65, 2, 4],
    ['hut', 72, 68, 0, 0],
    ['hut', 104, 70, 0, 0],
    ['wide', 106, 68, 1, 2],
    ['blue', 80, 70, 1, 1],
    ['red', 56, 70, 1, 3],
    ['blue', 152, 70, 1, 3],
    ['well', 130, 74, 0, 1],
    ['fountain', 124, 77, 2, 4],
  ];
  const buildingFor = (kind) => remembered(`building ${kind}`, () => {
    const building = BUILDINGS[kind]();
    const { width, height, context } = building.layer;
    return { ...building, squares: context.getImageData(0, 0, width, height).data };
  });

  // Whether a building stands in front of this square.
  function covers({ kind, x, floor, share }, spotX, spotY) {
    const { layer: { width, height }, squares } = buildingFor(kind);
    const [column, row] = [spotX - Math.round(x - width / 2), spotY - (floor - height)];
    return share > 0.9 && column >= 0 && column < width && row >= 0 && row < height && squares[(row * width + column) * 4 + 3] > 0;
  }

  const GROW = { start: 0.7, gap: 0.16, rise: 0.55, flags: 2.7, end: 4 };
  const EVENING_SKY = [P.purple[1], P.purple[2], P.rose[2], P.orange[3], P.gold[3], P.gold[4]];

  const eveningGround = () => remembered('evening ground', () => layerOf(WORLD.width, WORLD.height, (layer) => {
    for (let y = 0; y < 58; y += 1) for (let x = 0; x < WORLD.width; x += 1) layer.dot(x, y, toneAt(EVENING_SKY, 0.02 + y / 56, x, y));
    layer.blob(176, 45, 9, 9, [P.gold[3], P.gold[4]], 0.3);
    [[14, 12, 30], [66, 20, 22], [140, 9, 34], [100, 27, 26], [186, 22, 20]].forEach(([x, y, width]) => {
      layer.rect(x, y, width, 2, P.rose[3]);
      layer.rect(x + 4, y - 1, width - 11, 1, P.rose[4]);
      layer.rect(x + 3, y + 2, width - 5, 1, P.purple[3]);
    });
    for (let x = 0; x < WORLD.width; x += 1) {
      const far = Math.round(44 - 4 * Math.sin(x / 26 + 1));
      const near = Math.round(53 - 2.5 * Math.sin(x / 34 + 3));
      layer.rect(x, far, 1, 30, P.purple[2]);
      layer.rect(x, far, 1, 1, P.purple[3]);
      layer.rect(x, near, 1, 40, P.grass[2]);
      layer.rect(x, near, 1, 1, P.grass[3]);
      const square = Math.round(74 + 1.4 * Math.sin(x / 9) + ((x - 104) / 60) ** 2);
      layer.rect(x, square, 1, WORLD.height, P.plaster[1]);
      layer.rect(x, square, 1, 1, P.plaster[2]);
      layer.rect(x, 90, 1, 2, P.plaster[0]);
      for (let y = near + 2; y < square; y += 1) if (noiseAt(x, y, 3) > 0.95) layer.dot(x, y, P.grass[noiseAt(x, y) > 0.5 ? 3 : 1]);
      for (let y = square + 2; y < 90; y += 1) if (noiseAt(x, y, 7) > 0.965) layer.rect(x, y, 2, 1, P.plaster[noiseAt(x, y) > 0.4 ? 0 : 2]);
    }
  }, false));

  function drawDust(painter, x, floor, width, share) {
    if (share <= 0 || share >= 1) return;
    painter.faded(1 - share, () => {
      for (let i = 0; i < 7; i += 1) {
        const side = i / 3 - 1;
        const size = 2 + noiseAt(i, 4) * 2.5;
        painter.rect(x + side * (width / 2 + share * 7) - size / 2, floor - size - noiseAt(i, 2) * 3 - share * 5, size, size, P.plaster[i % 2 ? 3 : 4]);
      }
    });
  }

  function drawFlag(painter, x, top, share, time, ramp) {
    if (share <= 0) return;
    painter.rect(x - 0.5, top - 10, 1, 11, P.wood[1]);
    painter.rect(x - 0.5, top - 11, 1, 1, P.gold[4]);
    const y = top - 1 - 8.5 * share;
    for (let i = 0; i < 9; i += 1) {
      const wave = Math.sin(time * 7 - i * 0.8) * 0.16 * i;
      const height = i > 6 ? 2 : 5;
      painter.rect(x + 0.5 + i, y + wave + (5 - height) / 2, 1.05, height, ramp[i % 4 === 3 ? 1 : 2]);
      painter.rect(x + 0.5 + i, y + wave + (5 - height) / 2, 1.05, 1, ramp[3]);
    }
  }

  function drawSmoke(painter, x, y, time, seed) {
    for (let i = 0; i < 4; i += 1) {
      const share = (time * 0.28 + i / 4 + seed * 0.13) % 1;
      const size = 1.5 + share * 3;
      painter.faded(0.55 * (1 - share), () => painter.rect(x - size / 2 + Math.sin(time * 1.2 + i * 2 + seed) * share * 2 + share * 5, y - share * 14 - size, size, size, P.rose[4]));
    }
  }

  const WAVERS = [[50, 86, 0], [72, 82, 1], [146, 84, 2], [163, 88, 3], [28, 84, 4], [185, 83, 5]];
  const armOf = (look) => remembered(`arm ${look.top} ${look.skin}`, () => layerOf(8, 14, (part) => {
    const [skin, sleeve] = [P[look.skin] ?? P.skin, P[look.top]];
    part.rect(2, 5, 3, 8, sleeve[2]);
    part.rect(2, 5, 1, 8, sleeve[3]);
    part.map(['s.s.s', 'sssss', '.sss.', '.sst.'], { s: skin[3], t: skin[2] }, 1, 1);
  }));

  // Somebody whose one arm is up: the one that hangs down on this side has to go.
  function waverSprite(look, pose, side) {
    return remembered(`waver ${JSON.stringify([look, pose, side])}`, () => {
      const sprite = personSprite(look, pose, side > 0, 3);
      const body = new PixelLayer(SPRITE.width, SPRITE.height);
      body.stamp(sprite.body);
      body.context.clearRect(side < 0 ? 16 : 28, 39, 4, 5);
      body.rect(side < 0 ? 19 : 28, 39, 1, 4, OUTLINE);
      return { ...sprite, body };
    });
  }

  function drawWaver(painter, [x, y, index], time) {
    const look = TOWNSFOLK[index];
    const start = 1.7 + index * 0.17;
    const arrival = slowDown(shareOf(time, start, 1.1));
    if (arrival <= 0) return;
    const side = x < 104 ? -1 : 1;
    const isThere = arrival > 0.96;
    const place = x + side * 60 * (1 - arrival);
    const joy = isThere ? Math.max(0, 1 - (time - GROW.end) / 2.5) : 0;
    const hop = isThere ? Math.abs(Math.sin(time * 5.2 + index)) * 3.2 * clamp(joy, 0, 1) : 0;
    const legs = isThere ? 'stand' : STEP_DRAWINGS[Math.floor(time * 9 + index) % STEP_DRAWINGS.length];
    const pose = { ...STANDING, legs, smiling: true, eyesClosed: isThere && blinks(time, index) };
    drawShadow(painter, place, y, 7, 0.3);
    const wave = isThere ? Math.sin(time * 6 + index * 1.7) * 0.9 : 0;
    const up = smooth(shareOf(time, GROW.flags + index * 0.09, 0.3));
    if (up > 0) painter.stamp(armOf(look), place + (side < 0 ? -11 : 4) + wave, y - 24 + 9 * (1 - up) - hop);
    stampPerson(painter, up > 0 ? waverSprite(look, pose, side) : personSprite(look, pose, side > 0, 3), place, y, { lift: hop });
  }

  function drawGrowing(painter, rank, time) {
    painter.stamp(eveningGround());
    const night = 0.28 * smooth(shareOf(time, 0, GROW.end + 1));
    const glows = [];
    const standing = [];
    let place = 0;
    PLACES.forEach((entry) => {
      const [kind, x, floor, from, until] = entry;
      if (until < rank - 1 || from > rank) return;
      const isNew = from === rank;
      const isOld = until === rank - 1;
      const start = isNew ? GROW.start + 0.35 + place * GROW.gap : GROW.start;
      if (isNew) place += 1;
      const rise = isNew ? shareOf(time, start, GROW.rise) : 1;
      const share = isNew ? (rise > 0 ? overshoot(rise) : 0) : 1 - smooth(shareOf(time, start, 0.4));
      if (isNew || !isOld || share > 0) standing.push({ kind, x, floor, share: isOld ? share : isNew ? share : 1, dust: isNew ? shareOf(time, start, 0.7) : isOld ? shareOf(time, start, 0.7) : 0 });
    });
    standing.forEach(({ kind, x, floor, share, dust }, i) => {
      const { layer, lamps, smoke, pole } = buildingFor(kind);
      const left = Math.round(x - layer.width / 2);
      const top = floor - layer.height;
      if (share > 0) {
        painter.within(left - 1, 0, layer.width + 2, floor, () => painter.stamp(layer, left, top + layer.height * (1 - share)));
        if (share > 0.9) {
          lamps.forEach(([lampX, lampY, width = 3, tall = 3]) => {
            const [glowX, glowY] = [left + lampX, top + lampY];
            const inFront = standing.slice(i + 1);
            const isFree = (dx, dy) => !inFront.some((other) => covers(other, glowX + dx, glowY + dy));
            if (isFree(0, 0) && isFree(width - 1, 0) && isFree(0, tall - 1) && isFree(width - 1, tall - 1)) glows.push([glowX, glowY, width, tall]);
          });
          if (smoke) drawSmoke(painter, left + smoke[0], top + smoke[1], time, i);
          if (pole && rank > 0 && i % 2 === 0) drawFlag(painter, left + pole[0], top + pole[1], slowDown(shareOf(time, GROW.flags + (i % 5) * 0.1, 0.6)), time + i, [P.red, P.blue, P.gold, P.purple][i % 4]);
        }
      }
      drawDust(painter, x, floor, layer.width, dust);
    });
    painter.faded(night, () => painter.rect(0, 0, WORLD.width, WORLD.height, P.blue[0]));
    for (let i = 0; i < 26; i += 1) {
      const shine = night * 2.4 * (0.6 + 0.4 * Math.sin(time * 2 + i * 2.1));
      painter.faded(shine, () => painter.rect(Math.floor(noiseAt(i, 3) * WORLD.width), Math.floor(noiseAt(i, 6) * 24), 1, 1, WHITE));
    }
    glows.forEach(([x, y, width, height], i) => {
      painter.rect(x, y, width, height, LIT);
      painter.rect(x + 1, y, 1, height, P.gold[3]);
      painter.faded(0.13 + 0.03 * Math.sin(time * 3 + i), () => painter.rect(x - 2, y - 2, width + 4, height + 4, P.gold[4]));
    });
    WAVERS.slice(0, rank > 1 ? 6 : 4).forEach((waver) => drawWaver(painter, waver, time));
    const kingHop = time < GROW.flags ? 0 : Math.abs(Math.sin(time * 4.4)) * 2.6 * clamp(1 - (time - GROW.end) / 2.5, 0, 1);
    drawShadow(painter, 97, 89, 9, 0.3);
    drawKing(painter, 97, 90, { hop: kingHop, eyesClosed: blinks(time, 9) });
  }

  // What the evenings are given: a number, an id or the rank itself.
  function rankIndex(rank) {
    const id = rank?.id ?? rank;
    const index = typeof id === 'number' ? id : COURT_RANKS.findIndex((one) => one.id === id);
    return clamp(index, 0, COURT_RANKS.length - 1);
  }

  function celebrate(rank, { law = null, opens = [] } = {}) {
    const index = Math.max(1, rankIndex(rank));
    const [before, now] = [COURT_RANKS[index - 1], COURT_RANKS[index]].map(({ title }) => title.toLowerCase());
    const title = `Your ${before} is a ${now} now!`;
    const { words, painter } = eveningIn('celebrate', title, `An evening. The ${before} grows into a ${now}, flags go up, and the people wave.`);
    const newLaw = typeof law === 'string' ? COURT_LAWS[law] : law;
    const text = element('div', 'table-news');
    text.append(element('h3', '', title));
    if (newLaw) {
      const row = element('p', 'table-new-law');
      const sentence = element('span');
      sentence.append(element('b', '', `New law: ${newLaw.title}. `), newLaw.about ?? '');
      row.append(sealPicture(Math.max(0, court.laws.indexOf(law))), sentence);
      text.append(row);
    }
    [opens ?? []].flat().filter(Boolean).forEach((line) => text.append(element('p', 'table-opens', line)));
    const done = button('Onwards!', () => eveningWindow.close());
    words.append(text, done, element('p', 'table-wait', `An evening in your ${before}...`));
    words.classList.add('is-waiting');
    const arriving = PLACES.filter(([, , , from]) => from === index).length;
    return beginEvening({
      painter,
      steps: [GROW.end],
      background: 'growing',
      draw: (stage, time) => drawGrowing(stage, index, time),
      sounds: [
        [0.2, 'lute', 0.3], [GROW.start, 'whoosh', 0.3],
        ...Array.from({ length: Math.min(arriving, 9) }, (_, i) => [GROW.start + 0.5 + i * GROW.gap, i % 2 ? 'housepop' : 'hammer', 0.4]),
        [GROW.flags, 'rankup', 0.55], [GROW.flags + 0.7, 'cheer', 0.4], [GROW.flags + 1.2, 'townbells', 0.35],
      ],
      onEnd() {
        words.classList.remove('is-waiting');
        done.focus({ focusVisible: false });
        if (wantsLessMotion.matches) return;
        sound.play('law', { volume: 0.5, delay: 0.25 });
      },
    });
  }

  // ---- the great evening: a round hall, a round table, and seven chairs
  const TABLE = { x: 104, y: 94, half: 104, height: 23 };
  const tableEdge = (x) => TABLE.y - TABLE.height * Math.sqrt(Math.max(0, 1 - ((x - TABLE.x) / TABLE.half) ** 2));
  const SEATS_AROUND = [26, 52, 78, 130, 156, 182].map((x) => ({ x, y: tableEdge(x) + 9, flipped: x > TABLE.x }));
  const SEVENTH = { x: 104, y: tableEdge(104) + 11 };
  const HALL_COLUMNS = [8, 39, 78, 130, 169, 200];

  const hallWalls = () => remembered('round hall', () => layerOf(WORLD.width, WORLD.height, (layer) => {
    const stones = [P.purple[0], P.purple[1], mixColors(P.purple[1], P.stone[1], 0.6), P.stone[1], P.stone[2]];
    for (let y = 0; y < 62; y += 1) {
      const row = Math.floor(y / 5);
      for (let x = 0; x < WORLD.width; x += 1) {
        const round = Math.sqrt(1 - ((x - 104) / 128) ** 2); // the wall turns away from us at the sides
        const angle = Math.asin((x - 104) / 128) * 13 + (row % 2) * 0.5;
        const isJoint = y % 5 === 4 || angle - Math.floor(angle) < 0.1 / round;
        const light = 0.12 + round * 0.5 + (noiseAt(Math.floor(angle), row) - 0.5) * 0.16 - (isJoint ? 0.2 : 0);
        layer.dot(x, y, toneAt(stones, light, x, y, 0.5));
      }
    }
    // tall windows with the night in them
    [[23, 7], [58, 8], [150, 8], [185, 7]].forEach(([x, half]) => {
      for (let y = 6; y < 44; y += 1) {
        const width = y < 6 + half ? Math.round(Math.sqrt(half ** 2 - (6 + half - y) ** 2)) : half;
        layer.rect(x - width - 1, y, width * 2 + 3, 1, P.stone[3]);
        layer.rect(x - width, y, width * 2 + 1, 1, y > 34 ? P.blue[1] : P.blue[0]);
      }
      for (let i = 0; i < 7; i += 1) layer.dot(x - half + 2 + Math.floor(noiseAt(i, x) * (half * 2 - 3)), 10 + Math.floor(noiseAt(x, i) * 22), i % 3 ? P.gold[4] : WHITE);
      layer.rect(x, 7, 1, 37, P.stone[2]);
      layer.rect(x - half, 25, half * 2 + 1, 1, P.stone[2]);
      layer.rect(x - half - 2, 44, half * 2 + 5, 2, P.stone[4]);
      layer.rect(x - half - 2, 46, half * 2 + 5, 1, OUTLINE);
    });
    // columns
    HALL_COLUMNS.forEach((x) => {
      const half = Math.abs(x - 104) > 60 ? 3 : 4;
      layer.rect(x - half - 1, 0, half * 2 + 2, 62, OUTLINE);
      for (let i = 0; i < half * 2; i += 1) layer.rect(x - half + i, 0, 1, 62, P.stone[clamp(4 - Math.floor((i / half) * 2), 1, 4)]);
      layer.rect(x - half - 2, 4, half * 2 + 4, 3, P.gold[2]);
      layer.rect(x - half - 2, 4, half * 2 + 4, 1, P.gold[4]);
      layer.rect(x - half - 2, 7, half * 2 + 4, 1, OUTLINE);
    });
    // the big cloth behind the seventh chair
    layer.outlined((part) => {
      part.rect(90, 3, 28, 40, P.red[2]);
      part.rect(90, 3, 4, 40, P.red[3]);
      part.rect(113, 3, 5, 40, P.red[1]);
      part.rect(88, 2, 32, 2, P.gold[3]);
      for (let x = 90; x < 118; x += 4) part.rect(x, 43, 2, 2, P.gold[3]);
      part.map(['g...g...g', 'gg.ggg.gg', 'ggggggggg', 'ggRgBgRgg', 'ggggggggg'], CROWN_COLORS, 99, 12);
    });
    // the floor behind the chairs
    for (let y = 57; y < WORLD.height; y += 1) for (let x = 0; x < WORLD.width; x += 1) layer.dot(x, y, toneAt(P.wood.slice(0, 4), 0.35 + (y - 57) / 60 + ((x + y * 3) % 22 < 11 ? 0.08 : 0), x, y, 0.4));
    layer.rect(0, 56, WORLD.width, 1, OUTLINE);
    layer.rect(0, 54, WORLD.width, 2, P.stone[2]);
  }, false));

  const chairFor = (id) => remembered(`chair ${id}`, () => layerOf(26, 36, (part) => {
    const cloth = RULERS[id].cloth;
    part.rect(3, 6, 20, 29, P.wood[2]);
    part.rect(3, 6, 3, 29, P.wood[3]);
    part.rect(20, 6, 3, 29, P.wood[1]);
    part.rect(5, 3, 16, 3, P.wood[2]);
    part.rect(5, 3, 16, 1, P.wood[4]);
    [4, 21].forEach((x) => part.rect(x - 1, 3, 3, 3, P.gold[3]));
    part.rect(7, 9, 12, 26, cloth[1]);
    part.rect(7, 9, 3, 26, cloth[2]);
    part.rect(11, 1, 4, 3, cloth[3]);
  }));

  const greatChair = () => remembered('great chair', () => layerOf(32, 46, (part) => {
    part.rect(3, 10, 26, 35, P.gold[3]);
    part.rect(3, 10, 4, 35, P.gold[4]);
    part.rect(25, 10, 4, 35, P.gold[2]);
    part.rect(6, 6, 20, 5, P.gold[3]);
    part.rect(6, 6, 20, 1, P.gold[4]);
    part.rect(9, 13, 14, 32, P.red[2]);
    part.rect(9, 13, 4, 32, P.red[3]);
    [[12, 18], [19, 18], [15, 23], [12, 28], [19, 28]].forEach(([x, y]) => part.dot(x, y, P.gold[4]));
    [3, 26].forEach((x) => { part.rect(x, 6, 3, 4, P.gold[4]); part.dot(x + 1, 5, P.red[3]); });
    part.map(['g..g..g', 'gg.g.gg', 'ggggggG', 'gRgBgRG'], CROWN_COLORS, 13, 2);
  }));

  const roundBoard = () => remembered('round board', () => layerOf(WORLD.width, WORLD.height, (layer) => {
    for (let x = 0; x < WORLD.width; x += 1) {
      const edge = Math.round(tableEdge(x));
      layer.rect(x, edge - 1, 1, 1, OUTLINE);
      layer.rect(x, edge, 1, 1, P.wood[4]);
      for (let y = edge + 1; y < WORLD.height; y += 1) {
        const away = Math.hypot((x - TABLE.x) / TABLE.half, (y - TABLE.y) / TABLE.height);
        const isRing = Math.abs(away - 0.8) < 0.035;
        const grain = noiseAt(Math.floor(x / 9), y, 5) > 0.82 ? -0.16 : 0;
        layer.dot(x, y, isRing ? P.gold[2] : toneAt(P.wood, 0.86 - away * 0.22 + grain, x, y, 0.3));
      }
    }
    // bread, a pot of soup, and something to drink for everybody
    layer.outlined((part) => {
      part.blob(104, 85, 11, 5, P.stone, 0.1);
      part.rect(94, 80, 21, 2, P.stone[4]);
      part.rect(96, 81, 17, 1, P.orange[3]);
      part.rect(91, 82, 3, 3, P.stone[2]);
      part.rect(115, 82, 3, 3, P.stone[2]);
    });
    layer.outlined((part) => {
      part.blob(68, 87, 8, 3.5, P.orange, 0.1);
      [64, 68, 72].forEach((x) => part.rect(x, 85, 1, 2, P.gold[4]));
    });
    layer.outlined((part) => {
      part.rect(133, 85, 14, 3, P.gold[3]);
      part.rect(133, 85, 14, 1, P.gold[4]);
      part.map(['..n..', '.RRR.', 'RRRRr'], { R: P.red[3], r: P.red[2], n: P.wood[1] }, 134, 82);
      part.map(['..n..', '.GGG.', 'GGGGg'], { G: P.leaf[3], g: P.leaf[2], n: P.wood[1] }, 140, 82);
    });
    [...SEATS_AROUND, SEVENTH].forEach(({ x }) => layer.outlined((part) => {
      const y = Math.round(tableEdge(x)) + 1;
      const cup = x < TABLE.x ? x - 8 : x + 6;
      part.rect(cup, y - 2, 4, 3, P.gold[3]);
      part.rect(cup, y - 2, 1, 3, P.gold[4]);
      part.rect(cup + 1, y + 1, 2, 1, P.gold[2]);
      part.rect(cup, y + 2, 4, 1, P.gold[3]);
    }));
  }, false));

  // A cone of light from above. It gets wider in steps, like the light in the hall, see light.js.
  function drawBeamOn(painter, x, floor, half, strength, color = P.gold[4]) {
    if (strength <= 0.01) return;
    [[1, 0.05], [0.72, 0.045], [0.46, 0.04]].forEach(([width, light]) => painter.faded(light * strength * 1.4, () => {
      for (let y = 0; y < floor; y += 4) {
        const reach = half * width * (0.42 + 0.58 * (y / floor));
        painter.rect(x - Math.round(reach), y, Math.round(reach) * 2, Math.min(4, floor - y), color);
      }
    }));
  }

  // The hall is dark, only around the lights it is not. lights: [{ x, half, strength }]
  function drawDark(painter, lights, strength) {
    if (strength <= 0) return;
    for (let x = 0; x < WORLD.width; x += 2) {
      const lit = Math.max(0, ...lights.map((light) => smooth(clamp((light.half + 4 - Math.abs(x + 1 - light.x)) / 8, 0, 1)) * Math.min(1, light.strength)));
      painter.faded(strength * (1 - lit), () => painter.rect(x, 0, 2, WORLD.height, P.purple[0]));
    }
  }

  const CANDLES = [[86, 83], [122, 83], [48, 86], [160, 86]];
  function drawCandles(painter, time) {
    CANDLES.forEach(([x, y], i) => {
      const flicker = Math.sin(time * 9 + i * 2) > 0 ? 1 : 0;
      painter.rect(x - 1, y - 5, 4, 7, OUTLINE);
      painter.rect(x, y - 4, 2, 5, P.plaster[4]);
      painter.rect(x, y - 8 - flicker, 2, 3 + flicker, P.gold[4]);
      painter.rect(x, y - 6, 2, 2, P.orange[3]);
      painter.faded(0.12 + 0.03 * Math.sin(time * 7 + i), () => painter.rect(x - 4, y - 11, 10, 9, P.gold[4]));
    });
  }

  const CONFETTI = [P.red[3], P.gold[4], P.blue[3], P.rose[3], P.green[3], P.purple[4]];
  function drawConfetti(painter, time, strength) {
    if (time <= 0 || strength <= 0) return;
    for (let i = 0; i < 90; i += 1) {
      const fall = time * (17 + noiseAt(i, 1) * 13) - noiseAt(i, 2) * 55;
      if (fall < 0 || (fall > 96 && noiseAt(i, 8) > strength)) continue;
      const y = fall % 96;
      const x = noiseAt(i, 3) * WORLD.width + Math.sin(time * 2 + i) * 4;
      const turn = Math.abs(Math.sin(time * 5 + i * 1.3));
      painter.rect(x, y, 2, 0.6 + turn * 1.5, CONFETTI[i % CONFETTI.length]);
    }
  }

  // state: { time, results: [{ id, share, mood, isTalking, delay }], king: null | 'seated' | { x, y, hop, isSitting }, light: { x, floor, half, strength } }
  function drawHall(painter, { time, results, king = null, light = null, seventhLight = 1, confetti = -1, isWarm = 0 }) {
    painter.begin();
    painter.stamp(hallWalls());
    const isStill = wantsLessMotion.matches;
    const beat = isStill ? 0 : time;
    if (king && king !== 'seated' && !king.isSitting) drawKing(painter, king.x, king.y, king);
    painter.stamp(greatChair(), SEVENTH.x - 16, SEVENTH.y - 46);
    results.forEach(({ id }, i) => painter.stamp(chairFor(id), SEATS_AROUND[i].x - 13, SEATS_AROUND[i].y - 40));
    if (king === 'seated' || king?.isSitting) drawKing(painter, king.x ?? SEVENTH.x, king.y ?? SEVENTH.y - 4, { eyesClosed: blinks(beat, 8), ...(king === 'seated' ? {} : king) });
    results.forEach(({ id, share = 0, mood = 'calm', isTalking = false }, i) => {
      const { x, y, flipped } = SEATS_AROUND[i];
      const { skin, sleeve, hand } = RULERS[id];
      const breath = isStill ? 0 : 0.35 * Math.sin(beat * 1.5 + i * 1.9);
      const nod = isTalking ? Math.abs(Math.sin(beat * 7)) * 0.7 : 0;
      if (share > 0) {
        const wave = isStill || share < 1 ? 0 : Math.sin(beat * 3 + i) * 0.4;
        painter.stamp(remembered(`ruler arm ${id}`, () => raisedArm(skin, sleeve)), x + (flipped ? 6 : -16) + wave, y - 50 + hand + 26 * (1 - share));
      }
      const sprite = figure(id, { mood, flipped, eyesClosed: blinks(beat, i), mouthOpen: isTalking && Math.floor(beat * 8) % 2 === 0 });
      painter.stamp(sprite, x - 24, y - 50 + breath + nod);
    });
    painter.stamp(roundBoard());
    drawCandles(painter, beat);
    drawDark(painter, [{ x: SEVENTH.x, half: 17, strength: seventhLight }, ...(light ? [{ half: 15, ...light }] : [])], 0.36 * (1 - isWarm));
    drawBeamOn(painter, SEVENTH.x, 78, 20, seventhLight * (0.85 + 0.15 * Math.sin(beat * 1.7)));
    if (light) drawBeamOn(painter, light.x, light.floor, light.half ?? 17, light.strength, P.plaster[4]);
    drawConfetti(painter, confetti, 1);
  }

  const VOTE = { intro: 2.2, ask: 3.5, slowAsk: 4.6, pause: 1.1, walk: 2.6, jump: 0.55, finish: 1.3 };

  // How the laws of trials.js look on the evening when he gets his chair.
  const LAWS_LATER = {
    'open-gate': 'His gate stands open tonight, and the cow walks in and out as she likes.',
    'shut-gate': 'Behind his gate the whole town snores in peace.',
    'free-well': 'At his well everybody drinks for free, and tonight they drink to him.',
    'coin-well': 'At his well a bucket costs a coin, and only the frog pays nothing.',
    'big-fire': 'The big fire burns in the square, and they are at the ninth song.',
    'small-fires': 'A hundred small chimneys smoke tonight, and all of them wave at him.',
    'late-music': 'The drum will play until midnight, and the rooster has the morning off.',
    'early-bed': 'It is after supper, and so quiet that one can hear the bread rise.',
    school: 'The children of his school have counted the stars for him, and they got to forty.',
    prison: 'His prison is empty but for one cheese thief, who likes the view.',
    'loud-letters': 'The news is read aloud in the square, and the town laughs and cries.',
    'sealed-letters': 'The news goes home in a sealed letter, and the whole town guesses.',
    'old-oaks': 'Outside the old oaks clap with all their leaves.',
    'great-hall': 'His great hall smells of a hundred summers and of soup.',
    'town-council': 'The council of the people has agreed at once, for the first time.',
    'kings-word': 'He has decided it all alone, and his cat has never said a word against it.',
  };

  // The closing words are put together from his ways: how he answered, whom he saw through, and his first and his last law.
  function closingWords() {
    const { yeses = 0, noes = 0, caught = 0 } = court;
    const parts = [];
    if (yeses > noes * 1.8) parts.push('He said yes so often that the door of his hall forgot how to close.');
    else if (noes > yeses * 1.2) parts.push('He said no so often that even the echo in his hall has learned it.');
    else parts.push('He said yes, and he said no, and most of the time he picked the right one.');
    if (caught >= 12) parts.push(`He saw through ${caught} liars. The rest became honest bakers, to be safe.`);
    else if (caught >= 4) parts.push(`He saw through ${caught} liars. A few others got away, and they still send him cards.`);
    else parts.push('Many a liar went home with a full bag. But nobody ever left his hall unheard.');
    const laws = court.laws.filter((id) => LAWS_LATER[id]);
    parts.push(...new Set([laws[0], laws.at(-1)].filter(Boolean).map((id) => LAWS_LATER[id])));
    parts.push('And the hen has laid an egg on the chair, for luck.');
    return parts;
  }

  function vote(results, isSeated) {
    const answers = results.map((result) => ({ ...result, ruler: RULERS[result.id] })).filter(({ ruler }) => ruler).slice(0, SEATS_AROUND.length);
    let at = VOTE.intro;
    answers.forEach((answer) => {
      answer.start = at;
      at += answer.ruler.raises ? VOTE.slowAsk : VOTE.ask;
    });
    const asked = at;
    const walk = asked + VOTE.pause;
    const seated = walk + VOTE.walk + VOTE.jump;
    const end = isSeated ? seated + VOTE.finish : asked + VOTE.pause;
    const { words, painter } = eveningIn('vote', 'The great evening', 'A round hall in the night. Six rulers sit at a round table, and one of the seven chairs is empty.');
    const portrait = element('div', 'table-speaker');
    const text = element('div', 'table-speech');
    const count = element('div', 'table-votes');
    count.setAttribute('aria-hidden', 'true');
    const hint = element('p', 'table-hint', 'Tap to go on faster');
    words.append(portrait, text, count);
    if (!wantsLessMotion.matches) words.append(hint);

    const say = (title, lines, className = '') => {
      text.className = `table-speech ${className}`;
      text.replaceChildren(element('h3', '', title), ...[lines].flat().map((line) => element('p', '', line)));
    };
    const showCount = (hands) => {
      const row = element('span', 'table-votes-hands');
      row.append(...Array.from({ length: Math.max(HANDS_NEEDED, hands) }, (_, i) => handPicture(i < hands)));
      count.replaceChildren(row, element('b', '', hands > HANDS_NEEDED ? `${hands} hands!` : `${hands} of ${HANDS_NEEDED}`));
    };
    const greet = () => {
      portrait.replaceChildren(sealPicture(3));
      say('Six rulers, seven chairs', 'Tonight they decide about the empty one. Four hands have to go up.');
      showCount(0);
    };

    const cues = [[0, greet]];
    let hands = 0;
    answers.forEach(({ id, name, isWon, ruler, start }) => {
      cues.push([start, () => {
        portrait.replaceChildren(bustPicture(id, isWon && !ruler.smiles ? 'happy' : 'calm'));
        say(name, isWon ? ruler.yes : ruler.no);
      }]);
      if (!isWon) return;
      hands += 1;
      const total = hands;
      cues.push([start + 0.5, () => showCount(total)]);
      if (ruler.smiles) cues.push([start + 0.5 + ruler.smiles, () => portrait.replaceChildren(bustPicture(id, 'happy'))]);
    });
    const total = hands;
    if (isSeated) cues.push([seated, () => { sound.time = 'seated'; }]);
    cues.push([asked, () => {
      portrait.replaceChildren(handPicture(isSeated, 'table-big-hand'));
      if (isSeated) say(`${total} hands are up!`, 'The seventh chair has waited for a long time. Now it hears steps.');
      else say(`${numberOf(total, 'hand is', 'hands are')} up`, 'It has to be four. The chair stays empty tonight.');
    }]);

    const light = (time) => {
      const now = answers.findLast(({ start }) => time >= start);
      if (!now || time > asked) return null;
      const { x, y } = SEATS_AROUND[answers.indexOf(now)];
      return { x, floor: y - 6, strength: 1.1 * smooth(shareOf(time, now.start, 0.35)) * (1 - smooth(shareOf(time, asked - 0.3, 0.3))) };
    };
    const kingAt = (time) => {
      if (!isSeated || time < walk) return null;
      const share = shareOf(time, walk, VOTE.walk);
      const jump = shareOf(time, walk + VOTE.walk, VOTE.jump);
      if (share < 1) return { x: -14 + (SEVENTH.x + 14) * share, y: 62, hop: Math.abs(Math.sin(share * Math.PI * 9)) * 2.2 };
      const isSitting = jump > 0.45;
      const y = 62 + (SEVENTH.y - 4 - 62) * smooth(jump);
      const joy = clamp(1 - (time - seated) / 3, 0, 1);
      const hop = jump < 1 ? arch(jump) * 13 : Math.abs(Math.sin((time - seated) * 5)) * 1.6 * joy;
      return { x: SEVENTH.x, y, hop, isSitting, eyesClosed: blinks(time, 8) };
    };
    return beginEvening({
      painter,
      steps: [...answers.map(({ start }) => start), asked, end],
      background: 'council',
      cues,
      lookAt(time) {
        const spot = light(time);
        if (spot) return spot.x;
        const king = kingAt(time);
        return king ? Math.max(king.x, 62) : SEVENTH.x;
      },
      draw(stage, time) {
        drawHall(stage, {
          time,
          king: kingAt(time),
          light: light(time),
          seventhLight: isSeated && time > seated ? 1.6 : 1,
          isWarm: isSeated ? smooth(shareOf(time, seated - 0.2, 0.7)) : 0,
          confetti: isSeated ? (wantsLessMotion.matches ? 3 : time - seated) : -1,
          results: answers.map(({ id, isWon, ruler, start }) => {
            const raised = shareOf(time, start + 0.5, ruler.raises ?? 0.42);
            const isHappy = isWon ? time > start + 0.3 + (ruler.smiles ?? 0) : isSeated && time > seated;
            return {
              id,
              share: isWon && raised > 0 ? (ruler.raises ? smooth(raised) : overshoot(raised)) : 0,
              mood: isHappy ? 'happy' : time > start && !isWon && time < asked ? 'grim' : 'calm',
              isTalking: time > start + 0.2 && time < start + (ruler.raises ? 3.2 : 2.1),
            };
          }),
        });
      },
      sounds: [
        [0.3, 'gavel', 0.6],
        ...answers.flatMap(({ id, isWon, start }) => [[start, 'panel', 0.25], [start + 0.15, `${RULER_VOICES[id].voice}-${isWon ? 'happy' : 'sad'}`, 0.5], [start + 0.5, isWon ? 'accept' : 'vote', 0.3]]),
        [asked - 1.3, 'drumroll', 0.35],
        ...(isSeated ? [
          [asked, 'shimmer', 0.4], ...[0, 1, 2, 3, 4].map((i) => [walk + 0.2 + i * 0.52, 'step1', 0.4]), [walk + VOTE.walk, 'hop', 0.4],
          [seated, 'chair', 0.5], [seated + 0.1, 'rankup', 0.55], [seated + 0.7, 'cheer', 0.45], [seated + 1.4, 'applause', 0.4], [seated + 2.2, 'townbells', 0.35],
        ] : [[asked, 'gasp', 0.35]]),
      ],
      onEnd() {
        hint.remove();
        words.classList.add('is-end');
        if (isSeated) {
          portrait.remove();
          count.remove();
          say('The seventh chair has a king!', closingWords(), 'is-long');
        } else {
          portrait.replaceChildren(bustPicture(answers.findLast(({ isWon }) => !isWon)?.id ?? 'hills', 'calm'));
          say('Not tonight, but soon', 'We like you, and the soup was good. Come back in five days! We keep the chair warm. The fox sleeps on it.');
          showCount(total);
        }
        const done = button(isSeated ? 'Long live the king!' : 'See you in five days', () => eveningWindow.close());
        words.append(done);
        done.focus({ focusVisible: false });
      },
    });
  }

  // ---- the evening when the king gives up: he hands his crown to his heir and goes fishing
  const CHILD = { id: 'table-heir', build: 'child', hair: 'brown', top: 'red', legs: 'black', skin: 'light' };
  const FALL = { sigh: 1.1, lift: 0.8, hand: 0.9, hat: 3.3, walk: 3.7, stride: 2.6, cast: 6.7, end: 7.5 };
  const PIER = { king: 78, heir: 52, floor: 80, seat: 150, deck: 74, float: 181 };

  // The king without his crown, with a bit more hair than one would think.
  const bareKing = (eyesClosed, hasHat) => remembered(`bare king ${eyesClosed} ${hasHat}`, () => {
    const { rows, colors } = kingDesign(3);
    const head = rows.slice(0, KING_HEAD_ROW_COUNT).map((row, i) => {
      if (i < 3) return '.'.repeat(row.length);
      if (i === 3) return '.....HHHHHH.......';
      if (i === 4) return '....HHHHHHHHh.....';
      return i === 7 && eyesClosed ? row.replaceAll('E', 'S') : row;
    });
    const parts = { body: rows.slice(KING_HEAD_ROW_COUNT), head };
    const top = { body: 6 + KING_HEAD_ROW_COUNT, head: 6 };
    return Object.fromEntries(Object.entries(parts).map(([name, drawing]) => [name, layerOf(24, 40, (part) => {
      part.map(drawing, colors, 3, top[name]);
      if (name === 'head' && hasHat) {
        part.rect(3, 9, 18, 2, P.gold[2]);
        part.rect(3, 9, 9, 1, P.gold[3]);
        part.rect(7, 5, 10, 4, P.gold[3]);
        part.rect(7, 5, 4, 3, P.gold[4]);
        part.rect(7, 8, 10, 1, P.red[2]);
      }
    })]));
  });

  const fullCrown = () => remembered('full crown', () => layerOf(13, 8, (part) => {
    const { rows, colors } = kingDesign(3);
    part.map(rows.slice(0, 5).map((row) => row.slice(3, 14)), colors, 1, 1);
  }));

  const lakeSide = () => remembered('lake side', () => layerOf(WORLD.width, WORLD.height, (layer) => {
    const sky = [P.blue[1], P.purple[2], P.rose[2], P.orange[3], P.gold[4]];
    for (let y = 0; y < 56; y += 1) for (let x = 0; x < WORLD.width; x += 1) layer.dot(x, y, toneAt(sky, 0.04 + y / 54, x, y));
    [[70, 14, 26], [120, 22, 34], [176, 10, 24]].forEach(([x, y, width]) => {
      layer.rect(x, y, width, 2, P.rose[3]);
      layer.rect(x + 4, y - 1, width - 10, 1, P.rose[4]);
    });
    layer.blob(168, 50, 10, 10, [P.gold[3], P.gold[4]], 0.3);
    for (let x = 0; x < WORLD.width; x += 1) {
      const far = Math.round(48 - 4 * Math.sin(x / 22 + 2));
      layer.rect(x, far, 1, 20, P.purple[2]);
      layer.rect(x, far, 1, 1, P.purple[3]);
    }
    // the lake, with the sun in it
    layer.rect(96, 55, 112, 37, P.blue[2]);
    layer.rect(96, 55, 112, 1, P.gold[4]);
    for (let i = 0; i < 46; i += 1) {
      const y = 58 + Math.floor(noiseAt(i, 2) * 33);
      const isSunny = noiseAt(i, 5) > 0.45;
      const x = isSunny ? 158 + Math.floor((noiseAt(i, 1) - 0.5) * 18) : 104 + Math.floor(noiseAt(i, 1) * 100);
      layer.rect(x, y, isSunny ? 10 : 7, 1, isSunny ? P.orange[4] : P.blue[3]);
    }
    // the shore
    for (let y = 56; y < WORLD.height; y += 1) {
      const shore = Math.round(108 + 6 * Math.sin(y / 7) + (y - 56) * 0.28);
      layer.rect(0, y, shore, 1, P.grass[2]);
      layer.rect(shore - 5, y, 5, 1, P.plaster[1]);
      layer.rect(shore, y, 2, 1, P.blue[4]);
      for (let x = 0; x < shore - 6; x += 1) if (noiseAt(x, y, 4) > 0.955) layer.dot(x, y, P.grass[noiseAt(x, y) > 0.5 ? 3 : 1]);
    }
    layer.rect(0, 56, 104, 1, P.grass[3]);
    for (let y = 74; y < 86; y += 1) layer.rect(0, y, 110, 1, y < 75 ? P.plaster[2] : P.plaster[1]);
    for (let i = 0; i < 24; i += 1) layer.rect(Math.floor(noiseAt(i, 7) * 104), 76 + Math.floor(noiseAt(i, 8) * 9), 2, 1, P.plaster[i % 2 ? 0 : 2]);
    // the gate of the castle, and home with its lights
    layer.outlined((part) => {
      part.rect(0, 26, 36, 50, P.stone[3]);
      part.rect(28, 26, 8, 50, P.stone[2]);
      for (let x = 0; x < 36; x += 8) part.rect(x, 21, 5, 5, P.stone[4]);
      for (let y = 31; y < 74; y += 5) for (let x = (y % 2) * 5; x < 34; x += 10) part.rect(x, y, 5, 1, P.stone[2]);
      part.rect(7, 48, 18, 28, P.wood[0]);
      part.rect(9, 45, 14, 3, P.wood[0]);
      part.rect(9, 50, 14, 26, P.gold[1]);
      part.rect(11, 56, 10, 20, P.gold[2]);
      part.rect(13, 32, 6, 8, P.stone[0]);
      part.rect(14, 33, 4, 6, P.gold[4]);
    });
    // reeds, and the pier
    [[118, 84], [124, 90], [114, 76]].forEach(([x, y]) => layer.outlined((part) => {
      [0, 3, 5].forEach((dx, i) => { part.rect(x + dx, y - 8 - i * 2, 1, 9 + i * 2, P.leaf[2]); part.rect(x + dx, y - 11 - i * 2, 1, 3, P.brown[3]); });
    }));
    layer.outlined((part) => {
      [122, 140, 158].forEach((x) => part.rect(x, 76, 3, 12, P.wood[1]));
      part.rect(104, 74, 60, 4, P.wood[3]);
      part.rect(104, 74, 60, 1, P.wood[4]);
      for (let x = 110; x < 164; x += 7) part.rect(x, 74, 1, 4, P.wood[2]);
    });
  }, false));

  const smallCloud = () => remembered('sad cloud', () => layerOf(22, 12, (part) => {
    part.map(['....ssss....', '..ssSSSSs...', '.sSSSSSSSSs.', 'sSSSSSSSSSSs', 'ZsSSSSSSSssZ', '.ZZZZZZZZZZ.'], { s: P.stone[4], S: P.stone[3], Z: P.stone[2] }, 4, 2);
  }));

  const jumpingFish = () => remembered('jumping fish', () => layerOf(13, 8, (part) => {
    part.map(['...tttt...', 'T.tTTTTtt.', 'TTTTTTTkTt', 'T.eTTTTee.', '...eeee...'], { t: P.blue[4], T: P.blue[3], e: WHITE, k: OUTLINE }, 1, 1);
  }));

  function drawRod(painter, x, y, time) {
    const swing = shareOf(time, FALL.cast - 0.7, 0.7);
    const isCast = time >= FALL.cast;
    const lean = isCast ? 1 : -Math.sin(swing * Math.PI) * 0.9 + swing;
    const tip = { x: x + 9 + lean * 13, y: y - 34 + Math.abs(lean) * 5 };
    for (let i = 0; i <= 26; i += 1) painter.rect(x + 7 + ((tip.x - x - 7) * i) / 26, y - 15 + ((tip.y - y + 15) * i) / 26, 1.2, 1.2, i < 9 ? P.wood[2] : P.wood[4]);
    if (!isCast) return;
    const flight = shareOf(time, FALL.cast, 0.45);
    const bite = Math.max(0, Math.sin(time * 1.3)) ** 14 * 2;
    const float = { x: tip.x + (PIER.float - tip.x) * flight, y: tip.y + (81 - tip.y) * flight - arch(flight) * 9 + (flight === 1 ? 0.5 * Math.sin(time * 2.4) + bite : 0) };
    for (let i = 0; i <= 30; i += 1) {
      const share = i / 30;
      painter.rect(tip.x + (float.x - tip.x) * share, tip.y + (float.y - tip.y) * share + arch(share) * 4 * flight, 0.5, 0.8, WHITE);
    }
    if (flight === 1) painter.faded(0.6, () => painter.rect(float.x - 3 - bite, 82, 7 + bite * 2, 0.8, WHITE));
    painter.rect(float.x - 1, float.y - 2, 3, 2, P.red[3]);
    painter.rect(float.x - 1, float.y, 3, 1.5, WHITE);
  }

  function drawFishing(painter, time) {
    painter.stamp(lakeSide());
    for (let i = 0; i < 9; i += 1) {
      const x = 118 + ((noiseAt(i, 3) * 90 + time * 2.2) % 90);
      painter.faded(0.5 + 0.4 * Math.sin(time * 2 + i), () => painter.rect(x, 60 + i * 3.4, 6, 0.8, i % 2 ? P.blue[4] : P.gold[4]));
    }
    // a fish has a look at who sits there
    const leap = shareOf((time - FALL.end + 5.4) % 7, 5.8, 1);
    if (time > FALL.end && leap > 0) painter.within(120, 0, 88, 86, () => painter.stamp(jumpingFish(), 186 + leap * 9, 86 - arch(leap) * 24));
    const crownGone = FALL.sigh + FALL.lift;
    const given = shareOf(time, crownGone, FALL.hand);
    const walked = shareOf(time, FALL.walk, FALL.stride);
    const sits = smooth(shareOf(time, FALL.walk + FALL.stride, 0.35));
    const onPier = clamp((walked - 0.35) / 0.12, 0, 1);
    const x = PIER.king + (PIER.seat - PIER.king) * walked;
    const floor = PIER.floor + (PIER.deck + 1 - PIER.floor) * onPier;
    const hop = walked > 0 && walked < 1 ? Math.abs(Math.sin(walked * Math.PI * 9)) * 2.2 : 0;

    // the heir. The crown slides over the nose, and a finger pushes it back.
    const landed = time - crownGone - FALL.hand;
    const joy = landed > 1.6 ? Math.abs(Math.sin(time * 4.6)) * 1.8 * clamp(1 - (landed - 5) / 3, 0, 1) : 0;
    const heirPose = { ...STANDING, smiling: landed > 1.4, eyesClosed: blinks(time, 3), itemHidden: true };
    drawShadow(painter, PIER.heir, PIER.floor, 6, 0.3);
    stampPerson(painter, personSprite(CHILD, heirPose, false, 3), PIER.heir, PIER.floor, { lift: joy });

    // the king
    if (time < FALL.walk + FALL.stride) drawShadow(painter, x, floor, 8, 0.3);
    const isSad = time < FALL.hat;
    const hasHat = time > FALL.hat + 0.3;
    const hasCrown = time < FALL.sigh;
    const sigh = arch(shareOf(time, 0.1, 0.9)) * 1.8;
    const eyesClosed = blinks(time, 8) || (time > 0.15 && time < 0.95);
    const sprite = hasCrown ? kingSprite(eyesClosed, 3) : bareKing(eyesClosed, hasHat);
    const bank = sits * 5; // he lets his feet hang down
    if (walked === 0 || sits === 0) drawKing(painter, x, floor, { sprite, hop, headDrop: sigh });
    else painter.within(x - 20, 0, 60, PIER.deck + 4, () => drawKing(painter, x, floor + bank, { sprite, headDrop: 0.3 * Math.sin(time * 1.5) }));
    if (isSad) {
      const cloudX = x + 1 + Math.sin(time * 1.4) * 1.2;
      painter.faded(clamp((FALL.hat - time) * 2.5, 0, 1), () => {
        painter.stamp(smallCloud(), cloudX - 11, floor - 57);
        for (let i = 0; i < 4; i += 1) painter.rect(cloudX - 5 + i * 3, floor - 46 + ((time * 14 + i * 5) % 9), 0.8, 2, P.blue[3]);
      });
    }
    if (time > FALL.hat && !hasHat) {
      const drop = shareOf(time, FALL.hat, 0.3);
      painter.within(0, 0, WORLD.width, floor - 28, () => painter.stamp(remembered('straw hat', () => {
        const layer = new PixelLayer(24, 12);
        layer.context.drawImage(bareKing(false, true).head.canvas, 0, 0);
        return layer;
      }), x - 12, floor - 38 - 16 * (1 - drop * drop)));
    }

    // the crown on its way
    if (!hasCrown) {
      const lifted = smooth(shareOf(time, FALL.sigh, FALL.lift));
      const from = { x: PIER.king - 9, y: PIER.floor - 33 - 9 * lifted };
      const slide = landed < 0 ? 0 : 3.4 * smooth(shareOf(landed, 0.15, 0.25)) * (1 - 0.4 * smooth(shareOf(landed, 1, 0.3)));
      const to = { x: PIER.heir - 7, y: PIER.floor - 26 + slide - joy };
      const way = smooth(given);
      painter.stamp(fullCrown(), from.x + (to.x - from.x) * way, from.y + (to.y - from.y) * way - arch(way) * 7);
    }
    if (hasHat) drawRod(painter, x, floor + (sits ? bank * sits : 0) - hop, time);
    painter.faded(0.16, () => painter.rect(0, 0, WORLD.width, WORLD.height, P.purple[0]));
  }

  function fall({ rank = court.rank } = {}) {
    const place = COURT_RANKS[rankIndex(rank)].title.toLowerCase();
    const { words, painter } = eveningIn('fall', 'The king goes fishing', 'An evening by the lake. The king gives his crown to his heir, puts on a straw hat, and sits down on the pier with a fishing rod.');
    const text = element('div', 'table-news');
    text.append(
      element('h3', '', 'The king goes fishing'),
      element('p', '', `Three days without a smile in the ${place}! So the king gave his crown to his heir, and took his fishing rod instead.`),
      element('p', '', 'The fish say he is a good listener. The crown is a bit too big, but heads grow.'),
    );
    const done = button('Long live the heir!', () => eveningWindow.close());
    words.append(text, done, element('p', 'table-wait', 'An evening by the lake...'));
    words.classList.add('is-waiting');
    return beginEvening({
      painter,
      steps: [FALL.end],
      background: 'farewell',
      draw: drawFishing,
      lookAt: (time) => (time < FALL.walk ? 64 : 64 + 84 * smooth(shareOf(time, FALL.walk, FALL.stride))),
      sounds: [
        [0.15, 'king-no', 0.3], [FALL.sigh, 'whoosh', 0.2], [FALL.sigh + 0.2, 'downfall', 0.4], [FALL.sigh + FALL.lift + FALL.hand, 'crown', 0.5], [FALL.hat + 0.3, 'pouch', 0.4],
        ...[0, 1, 2, 3, 4].map((i) => [FALL.walk + 0.2 + i * 0.52, 'step1', 0.35]), [FALL.walk + FALL.stride + 0.3, 'sit', 0.5], [FALL.cast - 0.1, 'cast', 0.5], [FALL.end - 0.1, 'lute', 0.4],
      ],
      onEnd() {
        words.classList.remove('is-waiting');
        done.focus({ focusVisible: false });
      },
    });
  }

  kingdom.add('round-table', {
    update(delta) {
      if (evening) evening.update(delta);
      if (road && !wantsLessMotion.matches) {
        road.time += delta;
        road.draw(road.time);
      }
    },
  });

  return { open, celebrate, vote, fall, drawRuler, drawFigure };
})();
