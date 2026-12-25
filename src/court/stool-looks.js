// How the eight of court/stool.js look: in the queue, and on the stool beside the throne. What the king can find out about them
// can be seen here: the plate of the general is full or empty, and the rose of the poet stands up or hangs down.
// "Scene" is all that moves at the stool: somebody walks to it, sits down, looks at whoever speaks, and says a few words.
let StoolLooks; // everything else in this file stays in here
{
  const P = PALETTE;
  const INK = {
    k: OUTLINE, K: P.black[1], j: P.black[2], J: P.black[3], W: '#ffffff', w: P.white[2], v: P.white[1], V: P.white[0],
    r: P.red[3], R: P.red[2], q: P.red[1], y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1], o: P.orange[3], O: P.orange[2],
    b: P.blue[3], B: P.blue[2], c: P.blue[4], C: P.blue[1], n: P.wood[4], N: P.wood[3], m: P.wood[2], M: P.wood[1],
    l: P.leaf[3], L: P.leaf[4], z: P.leaf[2], p: P.pink[3], F: P.plaster[4], f: P.plaster[3], A: P.plaster[2],
    s: P.stone[3], S: P.stone[4], x: P.stone[2], h: P.skin[3], H: P.skin[2], t: P.teal[3], T: P.teal[2], u: P.teal[4],
  };
  const draw = (brush, left, top, rows) => brushRows(brush, rows, INK, left, top);
  const held = (left, top, rows, hand) => rowsItem(left, top, INK, rows, hand);

  // ================================================================ what they have on their heads and in their hands
  const JESTER_CAP = ['.rr......yy.', 'rrrr....yyyy', 'r.rrr..yyy.y', 'g..rrryyy..g', '...rrryyy...', '..rrrryyyy..', '.rRrRrygygy.'];
  const BICORNE = ['.....ggg.....', '...BBBBBBB...', '.BBBBbBBBBBB.', 'BBBBBBrBBBBBB', 'yyyyyrWryyyyy'];
  const OLD_CROWN = ['g..g..g..g', 'yg.yg.yg.y', 'yyyyyyyyyg', 'ygbggrggbg'];
  Object.assign(HATS, {
    stoolCap: (brush) => draw(brush, 0, -5, JESTER_CAP),
    stoolBicorne: (brush) => draw(brush, -1, -3, BICORNE),
    stoolOldCrown: (brush) => draw(brush, 1, -3, OLD_CROWN),
    stoolPaperCrown: (brush) => draw(brush, 2, -2, ['F..F..F.', 'FF.FF.FF', 'FFFFFFFA']),
    stoolNewCrown: (brush) => draw(brush, 1, -4, ['Y...Y...Y.', 'yY.yYy.Yy.', 'yyyyyyyyyg', 'yryybyyryg', 'gggggggggG']),
    stoolStraw: (brush) => draw(brush, -2, -2, ['....yyyyyyy.....', '...yyYyyyyyg....', '...RRRRRRRRR....', 'yYyyyyyyyyyyyyyg']),
  });
  Object.assign(ITEMS, {
    stoolKnitting: held(8, 10, ['..s....s', '...s..s.', '...tttt.', '..tttttt', '..uttuut', '..tttttt', '..uuttuu', '..tttttt']),
    stoolStick: held(11, 5, ['.rr.yy', 'rRryry', '.hhhh.', '.hkhk.', '.hhrh.', '..yy..', '..nN..', '..nN..', '..nN..', '..nN..', '..nN..']),
    stoolSword: held(11, 14, ['yyy.....', '.gSSS...', '..SsSS..', '...ssSS.', '....ssSS']),
    stoolRose: held(12, 5, ['.rr.', 'rRrr', 'rrRr', '.rr.', '.z..', '.zl.', '.z..', 'lz..', '.z..', '.z..']),
    stoolNotes: held(9, 11, ['MMMMMMMw', 'MFFFFFwW', 'MFkkFwWM', 'MFFFkFFM', 'MFkkkFFM', 'MFFFFFFM', 'MMMMMMMM']),
    stoolBag: held(10, 14, ['..MM...', '.M..M..', 'nNNNNNm', 'nNyyNNm', 'nNNNNNm', 'mmmmmmm']),
    stoolBook: held(9, 10, ['rrrrrrrF', 'rrrrrrrF', 'ryyyyyrF', 'rrhhrrrF', 'rryyyrrF', 'rrrrrrrF', 'RRRRRRRA']),
    stoolCrook: held(11, 0, ['.nnn.', 'nN.nN', 'nN.nN', '...nN', ...Array(20).fill('...nN')]),
  });

  // ================================================================ the six who are people
  const roundGlasses = (brush) => draw(brush, 2, 4, ['..yyyyyy', 'yyy.yy.y', '..y.yy.y', '...y..y.']);
  const moustache = (brush) => { draw(brush, 3, 7, ['.WWWWWW.', 'WWwWWwWW', 'W......W']); brush(3, 3, 3, 1, P.white[2]); brush(8, 3, 2, 1, P.white[2]); };
  const LOOKS = {
    aunt: { hair: 'grey', style: 'bun', top: 'purple', skirt: true, item: 'stoolKnitting', face: roundGlasses, front(brush) { draw(brush, 1, 10, ['tttttttttt', 'tuttuttutT', '.tttWWttT.', '..tt..tT..']); } },
    jester: { hair: 'grey', beard: 'white', top: 'red', legs: 'blue', hat: 'stoolCap', item: 'stoolStick', face(brush) { brush(10, 6, 2, 2, P.red[3]); }, front(brush) { draw(brush, 6, 13, ['yyy', 'yYy', 'ygy', 'yyy']); draw(brush, 2, 11, ['y.y.y.y.', '.g.g.g.g']); } },
    general: { build: 'round', hair: 'white', top: 'red', legs: 'white', hat: 'stoolBicorne', item: 'stoolSword', face: moustache, front(brush) { draw(brush, -1, 10, ['yyy......yyy', 'ygy......ygy', '...b.y.r....', '...Y.y.Y....', '.....y......', '.....y......']); } },
    ghost: { skin: 'pale', hair: 'white', beard: 'white', top: 'stone', skirt: true, hat: 'stoolOldCrown', front(brush) { draw(brush, 0, 10, ['WwWwWwWwWwWw', '.WwWwWwWwWw.', '..b......b..', '.b.bs..sb.b.']); } },
    poet: { hair: 'brown', style: 'curly', top: 'teal', legs: 'black', item: 'stoolRose', front(brush) { draw(brush, 2, 10, ['WWWWWWWW', '.WwWWwW.', '..WwwW..', '...WW...']); } },
    heir: { hair: 'black', top: 'orange', legs: 'black', hat: 'stoolPaperCrown', item: 'stoolNotes', face(brush) { brush(1, 1, 9, 1, P.black[3]); brush(6, 7, 4, 1, P.black[1]); }, front(brush) { draw(brush, 3, 10, ['.FFFF.', '..FF..', '..rr..', '..RR..']); } },
  };
  // What is different when they come to say goodbye, or when they come again.
  const CHANGES = {
    'aunt-heard': { item: 'stoolBag' }, 'aunt-unheard': { item: 'stoolBag' }, 'aunt-book': { item: 'stoolBook' },
    'heir-king': { hat: 'stoolNewCrown', top: 'purple', item: null },
    'heir-goats': { hat: 'stoolStraw', top: 'wood', legs: 'brown', item: 'stoolCrook' },
  };

  // ================================================================ the goose
  const GOOSE = {
    body: ['.W..............', '.WWW......WWWW..', '.WWWWWWWWWWWWWW.', '..WwwwwwwWWWWWW.', '..WWwvvvvwWWWWW.', '...WWwwwwWWWWW..', '....WWWWWWWWW...', '......wwwww.....'],
    feet: ['.....O...O......', '.....O...O......', '.....OO..OO.....'],
    toes: ['.....O....O.....', '.....OO...OO....'],
    neck: ['..WWWW....', '.WWWWWW...', '.WWWkWWoo.', '.WWWWWWooO', '..WWWW....', '..WWW.....', '..WWW.....', '..rrrr....', '..WrWW....', '..WWWW....'],
    blink: ['..WWWW....', '.WWWWWW...', '.WWWwWWoo.', '.WWWWWWooO', '..WWWW....', '..WWW.....', '..WWW.....', '..rrrr....', '..WrWW....', '..WWWW....'],
    honk: ['..WWWW..o.', '.WWWWWWoo.', '.WWWkWWR..', '.WWWWWWooO', '..WWWW.oo.', '..WWW.....', '..WWW.....', '..rrrr....', '..WrWW....', '..WWWW....'],
    turned: ['....WWWW..', '...WWWWWW.', '.ooWWkWWW.', 'OooWWWWWW.', '....WWWW..', '....WWW...', '...WWW....', '..rrrr....', '..WrWW....', '..WWWW....'],
    bite: ['...........WWWWoo..', '.........WWWWkWooo.', '.......WWWWWWWWR...', '.....WWWWWWWWWWooo.', '..rrrWWWW...WW.oo..', '..WrWWW............', '..WWWW.............'],
    hidden: ['..WWWW....', '.WWWWWw...', '.WwwwWw...'],
  };
  const NECK_FLOOR = 10; // rows of a neck that stands up
  // "bottom" is the row under its feet, or under its belly when it sits.
  function drawGoose(layers, bottom, { neck, isSitting, left = 16 }) {
    const feet = isSitting ? GOOSE.toes : GOOSE.feet;
    const bodyTop = bottom - feet.length - GOOSE.body.length + (isSitting ? 1 : 0);
    layers.legs.map(feet, INK, left, bottom - feet.length);
    layers.body.map(GOOSE.body, INK, left, bodyTop);
    const rows = GOOSE[neck];
    const [across, up] = neck === 'hidden' ? [2, 1] : [9, -2];
    layers.head.map(rows, INK, left + across, bodyTop + up - (neck === 'hidden' ? 2 : Math.min(rows.length, NECK_FLOOR) - 4));
  }

  // ================================================================ the mirror
  const GLASS = { width: 14, height: 20 };
  const MIRROR_FACES = { calm: ['k...k', 'k...k', '.....', '.....', '.kkk.'], closed: ['.....', 'k...k', '.....', '.....', '.kkk.'], talks: ['k...k', 'k...k', '.....', '.RRR.', '.RRR.'], glad: ['k...k', 'k...k', '.....', 'R...R', '.RRR.'], cross: ['kk.kk', 'k...k', '.....', '.RRR.', 'R...R'] };
  function drawMirror(layers, bottom, { face, side = 1, isSitting }) {
    const { width, height } = GLASS;
    const legs = isSitting ? 2 : 5;
    const [centerX, centerY] = [24, bottom - legs - height / 2];
    [-4, 2].forEach((x) => { layers.legs.rect(centerX + x, bottom - legs - 1, 2, legs, P.gold[2]); layers.legs.rect(centerX + x, bottom - 2, 4, 2, P.red[2]); });
    const oval = (grow, colorAt) => {
      for (let y = -height / 2; y < height / 2; y += 1) {
        const half = Math.round((width / 2 - grow) * Math.sqrt(Math.max(0, 1 - ((y + 0.5) / (height / 2 - grow)) ** 2)));
        for (let x = -half; x < half; x += 1) layers.body.dot(centerX + x, centerY + y, colorAt(x, y));
      }
    };
    oval(0, (x, y) => (x + y < -4 ? P.gold[4] : x + y > 6 ? P.gold[1] : P.gold[3]));
    oval(2, (x, y) => (Math.abs(x + y + 5) < 1.5 || x + y === -1 ? '#ffffff' : x + y > 5 ? P.blue[3] : P.blue[4]));
    layers.body.map(['..y..', '.yry.', 'yyyyy'], INK, centerX - 3, centerY - height / 2 - 2);
    layers.head.map(MIRROR_FACES[face], INK, centerX - 3 + side, centerY - 3);
  }

  const animalOf = (drawInto) => (layer, pose) => {
    const layers = { legs: layer, body: layer, head: layer };
    drawInto(layers, pose);
  };
  Object.assign(LOOKS, {
    goose: { animal: animalOf((layers, pose) => drawGoose(layers, SPRITE.footY, { neck: pose.mouthOpen ? 'honk' : pose.eyesClosed ? 'blink' : pose.headTurned ? 'turned' : 'neck' })) },
    mirror: { animal: animalOf((layers, pose) => drawMirror(layers, SPRITE.footY, { face: pose.mouthOpen ? 'talks' : pose.smiling ? 'glad' : pose.eyesClosed ? 'closed' : 'calm', side: pose.headTurned ? -1 : 1 })) },
  });
  const lookOf = (who, visit) => {
    const name = `${who}-${visit}`;
    return CHANGES[name] ? { ...LOOKS[who], ...CHANGES[name], id: `stool-${name}` } : { ...LOOKS[who], id: `stool-${who}` };
  };

  // ================================================================ on the stool
  const STOOL_ROWS = ['.rrrrrrrrrr.', 'rrRrrrRrrrRq', 'nnnnnnnnnnnm', '.NmmmmmmmNm.', '..Nm....Nm..', '..Nm....Nm..', '.Nm......Nm.', '.Nm......Nm.'];
  const SEAT_HEIGHT = 7; // squares over the floor
  const PROPS = {
    // on the lap: what they do there. Two drawings, so that something moves
    aunt: [['..s....s', '...s..s.', '..tttttt', '..uttuut', '..tttttt'], ['.s.....s', '..s...s.', '..tttttt', '..uttuut', '..tttttt']],
    generalFull: [['...ON.r...', '..NOOOrr..', 'WWWWWWWWWW', '.wwwwwwww.']],
    generalEmpty: [['WWWWWWWWWW', '.wvvvvvvw.']],
    poetHappy: [['.rr.', 'rRrr', 'rrRr', '.rr.', '.zl.', '.z..', 'lz..', '.z..']],
    poetSad: [['.zz...', 'z..z..', 'z..qq.', 'z.qRqq', 'z.qqRq', '...qq.']],
    heir: [['.......W', '......W.', 'MMMMMwMM', 'MFkkFFFM', 'MFFkkFFM', 'MMMMMMMM'], ['........', '....W...', 'MMMwMMMM', 'MFkkFFFM', 'MFFkkFFM', 'MMMMMMMM']],
  };
  const PROP_AT = { aunt: [6, 12], generalFull: [5, 13], generalEmpty: [5, 15], poetHappy: [10, 8], poetSad: [9, 12], heir: [6, 11] };

  // A person who sits is cut like all others: legs, body and head. The body looks to the right, the head may turn to the king.
  function seatedPerson(who, { hands, prop, propTurn, ...pose }) {
    const look = LOOKS[who];
    const colors = castColors(look, pose);
    const isRound = look.build === 'round';
    const left = SPRITE.footX - 6;
    const top = SPRITE.footY - SEAT_HEIGHT - 17; // ten rows of a head, and seven of a body
    const skin = SKIN_TONES[look.skin || 'light'];
    const sleeve = P[look.top];
    const pieces = [
      ['legs', (layer) => {
        const cloth = look.skirt ? P[look.top] : P[look.legs];
        const brush = gridBrush(layer, left, top, false);
        brush(2, 17, 11, look.skirt ? 4 : 3, cloth[2]);
        brush(2, 17, 10, 1, cloth[3]);
        brush(9, 19, 4, look.skirt ? 4 : 3, cloth[look.skirt ? 1 : 2]);
        brush(9, 22, 4, 1, P.brown[1]);
        brush(9, 23, 6, 1, P.brown[1]);
      }],
      ['body', (layer) => {
        const torso = TORSO_ROWS.slice(0, 7);
        layer.map(isRound ? torso.map(widenRow) : torso, colors, isRound ? left - 1 : left, top + 10);
        look.front?.(gridBrush(layer, left, top, false), pose);
      }],
      ['head', (layer) => drawCastHead(layer, look, pose, colors, left, top, pose.headTurned)],
      ['body', (layer) => {
        const [rows, place] = [PROPS[prop], PROP_AT[prop]];
        if (rows && hands === 'rest') layer.map(rows[propTurn % rows.length], INK, left + place[0], top + place[1]);
      }],
      ['head', (layer) => {
        const brush = gridBrush(layer, left, top, false);
        if (hands === 'cover') {
          brush(3, 8, 2, 6, sleeve[3]);
          brush(9, 8, 2, 6, sleeve[1]);
          brush(3, 5, 4, 3, skin[4]);
          brush(7, 5, 4, 3, skin[2]);
          brush(7, 5, 1, 2, skin[1]);
        }
        if (hands === 'apart' || hands === 'together') {
          const gap = hands === 'apart' ? 3 : 0;
          brush(4, 13, 5, 2, sleeve[3]);
          brush(9, 12 - gap, 3, 3, skin[4]);
          brush(9, 15, 3, 2, skin[2]);
        }
      }],
    ].map(([part, paint]) => {
      const layer = new PixelLayer(SPRITE.width, SPRITE.height);
      paint(layer);
      return [layer, part];
    });
    return cutPieces(pieces);
  }

  function cutPieces(pieces) {
    const finished = new PixelLayer(SPRITE.width, SPRITE.height);
    finished.outlined((layer) => pieces.forEach(([piece]) => layer.stamp(piece)));
    return splitDrawing(finished, pieces, 'body');
  }

  function seatedAnimal(drawInto) {
    const layers = Object.fromEntries(['legs', 'body', 'head'].map((part) => [part, new PixelLayer(SPRITE.width, SPRITE.height)]));
    drawInto(layers);
    return cutPieces(Object.entries(layers).map(([part, layer]) => [layer, part]));
  }

  const seated = new Map();
  function seatedSprite(who, pose) {
    const key = JSON.stringify([who, pose]);
    if (!seated.has(key)) {
      const bottom = SPRITE.footY - SEAT_HEIGHT + 2;
      const { eyesClosed, mouthOpen, headTurned, mood } = pose;
      const isBiting = mood === 'against' && pose.isBiting;
      const neck = pose.isHiding ? 'hidden' : isBiting ? 'bite' : mouthOpen ? 'honk' : headTurned ? 'turned' : eyesClosed ? 'blink' : 'neck';
      const face = eyesClosed ? 'closed' : mouthOpen ? 'talks' : mood === 'agree' ? 'glad' : mood === 'against' ? 'cross' : 'calm';
      const drawing = who === 'goose' ? seatedAnimal((layers) => drawGoose(layers, bottom, { neck, isSitting: true }))
        : who === 'mirror' ? seatedAnimal((layers) => drawMirror(layers, bottom, { face, side: headTurned ? -1 : 1, isSitting: true }))
          : seatedPerson(who, pose);
      seated.set(key, drawing);
    }
    return seated.get(key);
  }

  // What lies on the stool when somebody has gone, until the next one sits down.
  const THINGS = {
    aunt: ['.tttt...', 'tuttut..', 'ttuttu..', '.tttt.t.', '......tt'], jester: ['rr...yy.', 'g.rry..g', '..rryy..', '.rrryyy.'], general: ['..W..s..', '..W.sss.', '..s..s..', '.Ws..s..'], goose: ['.....WW.', '...WWw..', '.WWww...', 'vw......'],
    ghost: ['.sSs....', 'sSSSs...', '.sSsssss', '........'], poet: ['..qq....', '.qRqqz..', '..qq..zz', '.q...q..'], heir: ['.MMMMMM.', 'MFFFFFFM', 'MFkkkkFM', 'MMMMMMMM'], mirror: ['..yyy...', '.yccWy..', '.ycWcy..', '..yyyNNN'],
  };
  const drawings = new Map();
  function drawingOf(name, rows) {
    if (!drawings.has(name)) {
      const layer = new PixelLayer(Math.max(...rows.map(({ length }) => length)) + 2, rows.length + 2);
      layer.outlined((part) => part.map(rows, INK, 1, 1));
      drawings.set(name, layer);
    }
    return drawings.get(name);
  }

  // On the second of the three steps. The other seats of the king need the room, there it stands on the floor before them.
  const ON_STEP = { x: 76, y: 86 };
  const ON_FLOOR = { x: 80, y: 101 };
  const placeNow = () => (kingdom.game?.seat && kingdom.game.seat !== royalSteps ? ON_FLOOR : ON_STEP);

  // ================================================================ what happens there
  const SPEAK_AFTER = 0.45; // seconds after the question stands there
  const TALKS = 1.1; // seconds
  const REACTS = { after: 0.55, lasts: 2 }; // first he looks at the king, then he shows what he thinks of it
  const CLAPPERS = ['jester', 'poet']; // the others nod
  const COVERERS = ['aunt', 'jester', 'general', 'poet']; // the others shake their heads
  const BLINKS = { every: 5.3, length: 0.14 };
  const LOOKS_AT_KING = { every: 17, length: 1.6 };

  class Scene {
    constructor(stool) {
      this.stool = stool;
      this.time = 0;
      this.walker = null; // whoever goes to the stool
      this.sitTime = Infinity; // since he has sat down
      this.reaction = null; // { mood, time }
      this.askTime = 0; // since the question stands there
      this.shown = null; // the advice in the bubble
    }

    get isSomebodyThere() {
      const { stool } = this;
      if (!stool.sitter || stool.isAway || this.walker) return false;
      const { visitors, leaving } = kingdom.game.queue;
      return ![...visitors.slice(0, 1), ...leaving].some(({ request }) => this.isSitter(request));
    }

    isSitter({ id }) {
      return String(id).startsWith(`special:stool:${this.stool.sitter}-`);
    }

    // advice: what he had said, or null
    react(advice, accepted) {
      const mood = !advice || advice.answer === null ? 'calm' : advice.answer === accepted ? 'agree' : 'against';
      this.reaction = { mood, time: 0 };
    }

    update(delta) {
      const { stool } = this;
      if (!stool.isHere) return;
      this.time += delta;
      this.sitTime += delta;
      if (this.reaction) this.reaction.time += delta;
      if (this.reaction?.time > REACTS.after + REACTS.lasts) this.reaction = null;
      this.walker?.update(delta);
      if (stool.sitter) this.fetch();
      this.speak(delta);
    }

    // After his answer he does not go out like all the others, he goes to the stool.
    fetch() {
      const { queue } = kingdom.game;
      const visitor = queue.leaving.find(({ request }) => this.isSitter(request));
      if (!visitor) return;
      queue.leaving = queue.leaving.filter((other) => other !== visitor);
      if (wantsLessMotion.matches) return;
      const { x, y } = placeNow();
      this.walker = visitor;
      visitor.reaction = null;
      visitor.walk([{ x: x + 20, y: Math.max(y + 6, 97) }, { x: x + 3, y }], { onArrive: () => this.sitDown() });
    }

    sitDown() {
      this.walker = null;
      this.sitTime = 0;
      sound.play('sit', { volume: 0.25 });
    }

    speak(delta) {
      const { game } = kingdom;
      const isAsked = game.state === 'asking' && game.bubble.waitsForAnswer && this.isSomebodyThere;
      this.askTime = isAsked ? this.askTime + delta : 0;
      const advice = this.askTime > SPEAK_AFTER ? this.stool.adviceFor(game.queue.first.request) : null;
      if (advice === this.shown) return;
      this.shown = advice;
      this.showWords(advice?.words);
    }

    showWords(words) {
      if (!this.root) {
        this.root = document.createElement('p');
        this.root.className = 'stool-words';
        this.root.setAttribute('aria-hidden', 'true'); // the announcer reads it
        document.querySelector('.stage').append(this.root);
      }
      this.root.classList.toggle('is-open', Boolean(words));
      this.root.classList.toggle('is-low', placeNow() === ON_FLOOR);
      if (!words) return;
      this.root.textContent = words;
      kingdom.game.bubble.announcer.textContent += ` ${STOOL_PEOPLE[this.stool.sitter].name}: ${words}`;
      if (this.stool.sitter === 'goose') sound.play('goose-ask', { volume: 0.12 });
    }

    // ---- how he sits there now
    get pose() {
      const { stool, time, reaction } = this;
      const { state } = kingdom.game;
      const who = stool.sitter;
      const isAsleep = ['bedtime', 'night'].includes(state);
      const isStill = wantsLessMotion.matches;
      const shown = reaction && reaction.time > REACTS.after ? reaction : null;
      const since = shown ? shown.time - REACTS.after : 0;
      const isActing = shown && shown.mood !== 'calm' && since < REACTS.lasts;
      const agrees = isActing && shown.mood === 'agree';
      const objects = isActing && shown.mood === 'against';
      const isClapping = agrees && CLAPPERS.includes(who);
      const isCovering = objects && COVERERS.includes(who);
      const isShaking = objects && !isCovering && !isStill && since < 1.2;
      const isTalking = this.shown?.words && this.askTime < SPEAK_AFTER + TALKS;
      const looksUp = !isAsleep && !isStill && state !== 'asking' && time % LOOKS_AT_KING.every < LOOKS_AT_KING.length;
      const prop = { general: stool.isPlateFull ? 'generalFull' : 'generalEmpty', poet: stool.lastYes ? 'poetHappy' : 'poetSad' }[who] ?? who;
      return {
        hands: isCovering ? 'cover' : isClapping ? (!isStill && Math.floor(since / 0.16) % 2 ? 'apart' : 'together') : 'rest',
        prop,
        propTurn: isStill || isAsleep || state === 'waiting' ? 0 : Math.floor(time / 0.7) % 2,
        eyesClosed: isAsleep || (!isStill && time % BLINKS.every < BLINKS.length),
        mouthOpen: Boolean(isTalking && !isStill && Math.floor(time / 0.13) % 2 === 0),
        headTurned: Boolean(reaction && !shown) || (isShaking && Math.floor(since / 0.2) % 2 === 1) || looksUp,
        smiling: Boolean(agrees),
        mood: isActing ? shown.mood : 'calm',
        isBiting: Boolean(objects && since < 0.5),
        isHiding: Boolean(this.shown?.hides || (who === 'goose' && isAsleep)),
      };
    }

    // Breathing, a nod, a small hop on the seat after he has sat down.
    get motion() {
      if (wantsLessMotion.matches) return {};
      const { time, reaction, sitTime } = this;
      const breath = 0.5 - 0.5 * Math.cos(time * 1.7);
      const since = reaction ? reaction.time - REACTS.after : 0;
      const isNodding = reaction?.mood === 'agree' && since > 0;
      const nod = isNodding ? 1.5 * (arch(shareOf(since, 0, 0.36)) + arch(shareOf(since, 0.42, 0.36))) : 0;
      const isFloating = this.stool.sitter === 'ghost';
      return { lift: isFloating ? 1.2 + Math.sin(time * 1.3) : 0, sink: breath * 0.45 + arch(shareOf(sitTime, 0, 0.3)) * 1.5, headDrop: breath * 0.35 + nod };
    }

    get standing() {
      if (isSpecialDay(kingdom.day)) return []; // it is put away
      const { y } = placeNow();
      const things = [{ y, draw: (painter, levels, light) => this.draw(painter, light) }];
      if (this.walker) things.push(this.walker);
      return things;
    }

    draw(painter, { dim = 0 }) {
      const { x, y } = placeNow();
      const stoolDrawing = drawingOf('stool', STOOL_ROWS);
      drawShadow(painter, x, y, 7, 0.22);
      stampShaded(painter, stoolDrawing, x - 7, y - stoolDrawing.height + 1, dim);
      const { sitter, thing } = this.stool;
      if (this.isSomebodyThere) {
        const isGhost = sitter === 'ghost'; // one can see through him, and he shines a little
        const isSeen = isGhost || this.shown || this.reaction; // a part of the light falls on whoever speaks
        const paint = () => stampPerson(painter, seatedSprite(sitter, this.pose), x, y, this.motion, { dim: dim * (isSeen ? 0.3 : 0.7) });
        if (isGhost) painter.faded(0.78, paint);
        else paint();
      } else if (thing && !this.walker) {
        const drawing = drawingOf(thing, THINGS[thing]);
        stampShaded(painter, drawing, x - 5, y - SEAT_HEIGHT - drawing.height + 1, dim);
      }
    }
  }

  StoolLooks = { Scene, lookOf, seatedSprite, THINGS, get place() { const { x, y } = placeNow(); return { x, y: y - 16 }; } };
}
