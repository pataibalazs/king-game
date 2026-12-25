// How the two presidents of "The Club of No and the Society of Yes" look, and what can be seen of their clubs: the badges of everybody
// who stands in the queue again, the bell on the wall, what stays at the end, and two pictures of the night. See court/clubs.js.
// The Club of No is grey, upright and narrow, and the Society of Yes is gold and pink and round.
let ClubLooks; // everything else in this file stays in here
{
  const P = PALETTE;
  const INK = {
    k: OUTLINE, K: P.black[1], j: P.black[2], J: P.black[3], W: '#ffffff', w: P.white[2], v: P.white[1],
    1: P.grey[1], 2: P.grey[2], 3: P.grey[3], 4: P.grey[4], s: P.stone[3], S: P.stone[4], x: P.stone[2], X: P.stone[1],
    y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1], p: P.pink[3], Q: P.pink[2], I: P.pink[4], r: P.red[3], R: P.red[2],
    n: P.wood[4], N: P.wood[3], m: P.wood[2], M: P.wood[1], l: P.leaf[3], L: P.leaf[4], z: P.leaf[2], F: P.plaster[4], f: P.plaster[3], A: P.plaster[2],
    b: P.blue[3], B: P.blue[2], o: P.orange[3], T: P.teal[1], t: P.teal[2],
  };
  const draw = (brush, left, top, rows) => brushRows(brush, rows, INK, left, top);
  const held = (left, top, rows, hand) => rowsItem(left, top, INK, rows, hand);

  // ================================================================ the badges: a grey one with a bar, a golden one with a tick
  const BADGES = {
    no: ['.333.', '34443', '3RRR3', '32223', '.111.'],
    yes: ['.YYY.', 'YyyzY', 'zyzyy', 'gzyyg', '.ggg.'],
    perhaps: ['.kkk.', '44Yky', '34kyy', '34YYy', '.3kg.'],
  };
  const onCoat = (sign) => (brush) => draw(brush, 2, 12, BADGES[sign]);

  // ================================================================ the two presidents
  Object.assign(HATS, {
    // a tall grey hat, and a small paper in its ribbon on which "no" could stand
    clubsNay: (brush) => draw(brush, 0, -9, ['...333333...', '..34333322..', '..34333322..', '..34333322..', '..34333322..', '..34333322..', '..KKKKWWK2..', '..KKKKWkK2..', '.3333333322.', '223333333221']),
    // flowers in every colour, because she could not say no to one of them
    clubsClara: (brush) => draw(brush, -4, -8, [
      '....rr...bb.........', '...rYYr.bYYb.pp.....', '.pp.rr.zzbb.pYYp....', 'pYYpzoozzzrrzpp.oo..', '.ppzoYYozrYYrzzoYYo.', '..zzzoozzzrrzzzzoo..', '.yyyyyyyyyyyyyyyyyg.', 'yYYYYYyyyyyyyyyyyygg', '..gggggggggggggggg..',
    ]),
  });
  Object.assign(ITEMS, {
    clubsBook: held(11, 13, ['122222', '133334', '13RR34', '133334', '133334', '1wwww3', '111111']), // every no is in it
    clubsWreath: held(9, 7, ['...lrrl...', '.zlrYrlLl.', 'zpp....ppl', 'pYp....pYp', 'zp......pL', 'zl......lL', 'zb......bL', 'bYb....bYb', 'zbl....lbl', '.zlooolLz.', '...oYoz...', '...rrrr...', '...r..r...']),
  });
  const nay = {
    id: 'clubs-nay', hair: 'grey', top: 'grey', legs: 'black', hat: 'clubsNay', item: 'clubsBook',
    face: (brush) => { draw(brush, 6, 7, ['2222.2', '3...33']); brush(5, 2, 3, 1, P.grey[2]); brush(9, 2, 2, 1, P.grey[2]); }, // a moustache that hangs, and brows that are sorry
    front(brush) { draw(brush, 4, 10, ['WkkW', '.kk.']); [13, 16, 19].forEach((y) => brush(5, y, 1, 1, P.black[1])); onCoat('no')(brush); },
  };
  const clara = {
    id: 'clubs-clara', build: 'round', hair: 'orange', style: 'curly', top: 'pink', skirt: true, hat: 'clubsClara', item: 'clubsWreath',
    face: (brush) => { brush(4, 6, 2, 2, P.pink[3]); brush(10, 6, 1, 2, P.pink[3]); draw(brush, 6, 7, ['R..R', '.RR.']); },
    front(brush) { draw(brush, 0, 10, ['WWWWWWWWWWWW', '.wWwWwWwWwW.']); draw(brush, -1, 21, ['YyYyYyYyYyYyYy']); onCoat('yes')(brush); },
  };

  // For a kingdom that remembers nobody yet: somebody has to sit there.
  const SPARES = {
    no: { name: 'Norris Doorley', voice: 'gus', look: { id: 'clubs-norris', hair: 'brown', top: 'brown', legs: 'black', beard: 'brown', hat: 'bandana', capColor: 'grey' } },
    yes: { name: 'Merry Gladwin', voice: 'mira', look: { id: 'clubs-merry', hair: 'gold', style: 'braids', top: 'orange', skirt: true, apron: true } },
  };

  // ================================================================ what stays in the hall
  const BELL = ['...33...', '...MM...', '..yYyg..', '..YYyg..', '.yYyyyg.', '.yYyyyg.', 'yYyyyygg', 'gggggggG'];
  const THINGS = {
    perhaps: [
      'MmMMMMMMMMMMMMMMMmM', '.333333333yyyyyyyyy', '.344444444YYYYYYYYy', '.3444kkkkkkkYYYYYYy', '.344kkk444YkkYYYYYy', '.344444444YkkYYYYYy', '.34444444kkkYYYYYYy', '.34444444kYYYYYYYYy', '.344444444YYYYYYYYy',
      '.34444444kYYYYYYYYy', '.344444444YYYYYYYYy', '.3344444444YYYYYYyy', '...333444444YYyyy..', '.....33344Yyyy.....', '.......33yy........',
    ],
    wedding: ['...KKK........', '...KKK...ll...', '..KKKKK.lpIl..', '...ff...oooo..', '...ff..oofffo.', '..333...ff....', '.33W33.WWWW...', '.33333.WWWWW..', '.33.333IWWW...', '..333..WWWWW..', '..K.K.WWWWWWW.', '..K.K.wWWWWWw.', '.IIIIIIIIIIIII', 'wWWWWWWWWWWWWw', 'vwwwwwwwwwwwwv', 'NNNNNNNNNNNNNN', '.mM........mM.'],
    school: [
      'nNNNNNNNNNNNNNNNNNNNNNNNNNm', 'NTTTTTTTTTTTTTTTTTTTTTTTTTm', 'NTWWTTWTTTWWWTTWTTTWWTWWWTm', 'NTWTWTWTTTWTTTWTWTWTTTWTTTm',
      'NTWWTTWTTTWWTTWWWTTWTTWWTTm', 'NTWTTTWTTTWTTTWTWTTTWTWTTTm', 'NTWTTTWWWTWWWTWTWTWWTTWWWTm', 'NTTTTTTTTTTTTTTTTTTTTTTTTTm',
      'NTTWWWWWWWWWWWTTTTTTTTTTTTm', 'NTTTTTTTTTTTTTTTTTTTTTTYYTm', 'NTTWWWWWWWTTTTTTTTTTTTTTTTm', 'NTTTTTTTTTTTTTTTTTTTTTTTTTm',
      'mmmmmmmmmmmmmmmmmmmmmmmmmmM', '...M...................M...',
    ],
  };
  const leftFlag = (sign) => ['yM.............', 'mM.............', ...(sign === 'no'
    ? ['mM3333333333...', 'mM34444444443..', 'mM34444444443..', 'mM34RRRRRR443..', 'mM34RRRRRR443..', 'mM34444444443..', 'mM3444444443...', 'mM333333333....']
    : ['mMyyyyyyyyyy...', 'mMyYYYYYYzYYy..', 'mMyYYYYYzzYYy..', 'mMyYzYYzzYYYy..', 'mMyYzzzzYYYYy..', 'mMyYYzzYYYYYy..', 'mMyYYYYYYYYy...', 'mMyyyyyyyyy....']), ...Array(8).fill('mM.............')];
  const PLACE = { x: 132, y: 55 }; // where the thing of the end hangs, its middle: on a pillar that a phone shows, too
  const BELL_PLACE = { x: 161, y: 40 };
  const pictures = new Map();
  const drawingOf = (name, rows) => {
    if (!pictures.has(name)) {
      const layer = new PixelLayer(Math.max(...rows.map((row) => row.length)) + 2, rows.length + 2);
      layer.outlined((part) => part.map(rows, INK, 1, 1));
      pictures.set(name, layer);
    }
    return pictures.get(name);
  };
  const thingOf = (end, loser) => drawingOf(`${end}-${loser}`, end === 'march' ? leftFlag(loser || 'no') : THINGS[end]);

  // ================================================================ what moves
  const RING = 1.6; // seconds
  const NOD = { after: 0.5, apart: 0.14 }; // seconds
  class Scene {
    constructor(clubs) {
      this.clubs = clubs;
      this.rung = Infinity; // seconds since the last no
      this.nods = []; // { visitor, wait }
    }

    ring() {
      this.rung = 0;
      sound.play('bell', { volume: 0.16, tone: 7, delay: 0.35 });
    }

    // Everybody with a badge knows how that feels.
    nod() {
      const { visitors } = kingdom.game.queue;
      this.nods = visitors.slice(1).filter(({ request, x }) => x < VIEW.width && this.clubs.badgeOf(request)).map((visitor, i) => ({ visitor, wait: NOD.after + i * NOD.apart }));
    }

    update(delta) {
      this.rung += delta;
      this.nods.forEach((nod) => {
        nod.wait -= delta;
        if (nod.wait <= 0) nod.visitor.doEmote('nod');
      });
      this.nods = this.nods.filter(({ wait }) => wait > 0);
    }

    drawOnWall(painter) {
      const { clubs } = this;
      if (clubs.hasBell) {
        const swing = this.rung < RING && !wantsLessMotion.matches ? Math.round(Math.sin(this.rung * 16) * 1.6 * (1 - this.rung / RING)) : 0;
        painter.rect(BELL_PLACE.x - 1, BELL_PLACE.y - 2, 7, 1, OUTLINE);
        painter.rect(BELL_PLACE.x + 3 + swing, BELL_PLACE.y + 8, 2, 2, OUTLINE); // the clapper
        painter.stamp(drawingOf('bell', BELL), BELL_PLACE.x - 1 + swing, BELL_PLACE.y - 1);
      }
      if (!clubs.end) return;
      const picture = thingOf(clubs.end, clubs.loser);
      painter.stamp(picture, PLACE.x - Math.round(picture.width / 2), PLACE.y - Math.round(picture.height / 2));
    }

    // The badge is on the chest. Animals and small people have it beside their feet, where nothing hides it.
    drawInFront(painter) {
      kingdom.game.queue.visitors.forEach(({ x, y, request, look, partner }) => {
        const sign = !partner && this.clubs.badgeOf(request);
        if (!sign || x > VIEW.width + 8) return;
        const isPerson = typeof look !== 'function' && !look.animal && !look.members && look.build !== 'child';
        painter.stamp(drawingOf(`badge-${sign}`, BADGES[sign]), Math.round(x) + (isPerson ? -4 : -14), Math.round(y) - (isPerson ? 14 : 6));
      });
    }
  }

  // ================================================================ in the night
  const { SCENES, FOLK, king, person, notes, place, mix } = NIGHT_KIT;
  const isSinging = (t, turn) => Math.sin(t * 5 + turn) > 0;
  Object.assign(SCENES, {
    // Left the grey ones, right the others, and the king looks out between two songs.
    clubsongs: {
      sounds: [[0.2, 'lute', 0.35], [0.7, 'drumroll', 0.2], [1.2, 'lute', 0.35, 4], [1.8, 'grumble', 0.35], [2.4, 'lute', 0.35, -4], [3, 'laughter', 0.3]],
      soundsAfter: (s) => (s.answer ? [[0.2, 'applause', 0.4], [1, 'laughter', 0.35]] : [[0.3, 'housepop', 0.35], [1, 'hush', 0.35]]),
      still: 2.2,
      draw(p, t, s) {
        const isQuiet = s.answer === false && s.since > 0.6;
        const isHappy = s.answer === true;
        place(p, 'castle', (i) => (t > 0.8 && !isQuiet) || i > 0);
        if (t > 0.8 && !isQuiet) {
          p.glow(149, 38, 15, 0.3);
          p.rect(141, 28, 16, 21, P.gold[3]);
          p.within(141, 28, 16, 21, () => king(p, 149, 62, { headDrop: Math.max(0, Math.sin(t * 9)) * 2 }));
        }
        const comes = Math.min(1, t / 0.9);
        [[SPARES.no.look, 14, 100], [FOLK[4], 27, 97], [nay, 45, 102]].forEach(([look, x, y], i) => person(p, look, mix(x - 50, x, comes), y, { walks: comes < 1, mouthOpen: comes === 1 && !isQuiet && isSinging(t, i), lift: isHappy ? Math.max(0, Math.sin(t * 8 + i)) * 3 : 0 }));
        [[clara, 76, 102], [SPARES.yes.look, 94, 97], [FOLK[5], 108, 101]].forEach(([look, x, y], i) => person(p, look, mix(x + 80, x, comes), y, { flipped: true, walks: comes < 1, mouthOpen: comes === 1 && !isQuiet && isSinging(t, i + 3), lift: comes === 1 ? Math.max(0, Math.sin(t * 8 + i)) * 2 : 0 }));
        if (comes < 1 || isQuiet) return;
        notes(p, 32, 70, t, 4);
        notes(p, 92, 68, t + 0.3, 5);
      },
    },
    // One badge is grey, one is gold, and the moon is nice.
    clubmoon: {
      sounds: [[0.2, 'hush', 0.35], [1, 'lute', 0.3], [1.8, 'lute', 0.3, 3], [2.6, 'laughter', 0.2]],
      still: 2.2,
      draw(p, t) {
        place(p, 'street', (i) => i % 4 === 0);
        const near = Math.min(3, Math.max(0, t - 0.8) * 2);
        person(p, { ...SPARES.no.look, id: 'clubs-roof-no', front: onCoat('no') }, 70 + near, 41, { shadow: false, headTurned: t > 3.2 });
        person(p, { ...SPARES.yes.look, id: 'clubs-roof-yes', front: onCoat('yes') }, 90 - near, 41, { shadow: false, flipped: true, smiling: true, mouthOpen: t > 1 && t < 1.8 });
        if (t < 1.8) return;
        for (let i = 0; i < 3; i += 1) {
          const age = (t * 0.5 + i / 3) % 1;
          p.faded(1 - age, () => { [[-2, 0, 2], [1, 0, 2], [-2, 1, 5], [-1, 3, 3], [0, 4, 1]].forEach(([dx, dy, wide]) => p.rect(80 + dx + Math.sin(age * 6 + i) * 3, 14 - age * 12 + dy, wide, dy === 1 ? 2 : 1, P.pink[3])); });
        }
      },
    },
  });

  ClubLooks = { nay, clara, SPARES, BADGES, PLACE, Scene, thingOf, drawingOf };
}
