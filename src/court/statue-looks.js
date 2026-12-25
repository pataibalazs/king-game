// The statue of the king, put together from his answers, and the cloth over it. See court/statue.js.
// The rows are numbers from 1 (dark) to 5 (light), so the same figure can be of stone, of bread or of gold. The cloth is not drawn by
// hand: it hangs over whatever stands under it, so every answer changes its outline.
let StatueLooks; // everything else in this file stays in here
{
  const P = PALETTE;
  const RAMPS = {
    stone: [P.stone[1], P.stone[2], P.stone[3], P.stone[4], P.white[3]],
    bread: [P.wood[1], P.wood[2], P.wood[3], P.wood[4], P.plaster[3]],
    gold: [P.gold[0], P.gold[1], P.gold[2], P.gold[3], P.gold[4]],
  };
  const inksOf = (ramp) => Object.fromEntries(ramp.map((color, i) => [i + 1, color]));

  // ================================================================ the parts
  const SIZE = { width: 30, height: 42 };
  const MIDDLE = 14; // the column under his nose
  const HEAD = ['..344443..', '.34555543.', '3455555543', '3415555143', '3415555143', '3334554333', '3322222233', '.33222233.', '..332233..'];
  const FACE = { // over the head, from its third row on: how he looks at people
    smile: { brows: '3455555543', mouth: ['3315555133', '.33111133.'] },
    monday: { brows: '3113553113', mouth: ['3331111333', '.31333313.'] },
  };
  const NOSE = { real: ['..42..', '.4552.', '.3322.'], small: ['......', '..32..'] };
  const BODY = ['..55455455..', '.5554554555.', '344455554332', '344345543332', '344345543232', '.4434554322.', '.2222552222.', '.4434554322.', '444345543222', '555555555555', '..222..222..'];
  const ROUND_BODY = ['...55455455...', '..5554554555..', '.344455554332.', '34445555554332', '34455555555322', '34455555554322', '12222255222221', '34445555543222', '.444345543222.', '.555555555555.', '...222..222...'];
  const CROWN = ['5...5...5.', '54.554.54.', '5345345343', '4444444443'];
  const CAP = ['....4443.....', '..44444433...', '.4444444433..', '.444444443333', '555555555543.', '...........55', '...........54'];
  const BRIM = ['...5444444443...', '.54444444444433.', '3333333333333332'];
  const ARM = ['.44', '443', '443', '.43'];
  const SWORD = ['..5..', '.543.', '.543.', '.543.', '.543.', '.543.', '.543.', '.543.', '.543.', '.543.', '44433', '..3..', '..3..'];
  const FLOWER = ['..55..', '.5445.', '554355', '543345', '.5445.', '..55..', '...2..', '.4.2..', '.442..', '...244', '...24.', '...2..'];
  const DOG = ['.4....4.', '.444443.', '44144143', '44444443', '.1144433', '..33333.', '..444433', '..434433', '.4434433', '.4434433'];
  const ADVISOR = ['..3333..', '.333333.', '.455554.', '.415514.', '.455554.', '.345543.', '..5555..', '.344433.', '55344433', '51344433', '55344433', '51344433', '55344433', '.344433.', '.344433.', '..1..1..'];
  const BOOKS = ['..444444444443..', '..555555555553..', '3333333333333332', '4555555555555552', '1111111111111111'];
  const DRAGON = ['.3.3................', '.4444...3..3..3.....', '4414444443443443...4', '55444444444444443.43', '.115.24443332444433.'];
  const BLOCKS = {
    high: ['5555555555555555555555555', '.4444444444444444444433.', '.4433pppppppppppppp3322.', '.4433pkkpkkkpkkpkkp3322.', '.4433pppppppppppppp3322.', '.4333333333333333333222.', '4444444444444444444443332'],
    low: ['5555555555555555555555555', '.4433pkkpkkkpkkpkkp3322.', '4444444444444444444443332'],
  };
  const widthOf = (rows) => Math.max(...rows.map(({ length }) => length));
  // The first drawing is the middle of the answers: nothing is there before he has said something about it.
  const partsOf = (build) => ({
    hand: build.hand === undefined ? null : build.hand ? SWORD : FLOWER,
    side: build.side === undefined ? null : build.side ? DOG : ADVISOR,
    ground: build.ground === undefined ? null : build.ground ? BOOKS : DRAGON,
    block: BLOCKS[build.pedestal ? 'low' : 'high'],
    body: build.belly ? ROUND_BODY : BODY,
  });
  const materialOf = ({ gold, stone }) => (gold ? 'gold' : stone === false ? 'bread' : 'stone');

  // Where pieces are missing after some time: [column from the middle, row from the feet, how big]. Bread is eaten from the outside,
  // of gold only small pieces go.
  const BITES = {
    bread: [[-9, 22, 3.4], [10, 9, 3], [-7, 9, 3], [6, 24, 3.2], [8, 3, 3.4], [-6, 15, 3.6], [0, 27, 4], [5, 12, 4], [-4, 21, 4.2], [4, 19, 4.6], [-1, 14, 4.6], [0, 8, 5]],
    gold: [[-9, 24, 1.8], [5, 16, 1.4], [-5, 16, 1.4], [10, 10, 1.6], [-4, 25, 1.6], [6, 6, 1.6]],
  };

  // Without an outline: the figure and the block under it. "bites" pieces are gone.
  function figureLayer(build, bites = 0) {
    const layer = new PixelLayer(SIZE.width, SIZE.height);
    const material = materialOf(build);
    const ink = inksOf(RAMPS[material]);
    const { hand, side, ground, block, body } = partsOf(build);
    const bottom = SIZE.height - 1 - block.length;
    const put = (rows, left, top) => layer.map(rows, ink, left, top);
    const feet = bottom - (ground ? ground.length : 0);
    const bodyTop = feet - body.length;
    const headTop = bodyTop - HEAD.length + 1;
    if (ground) put(ground, MIDDLE - Math.floor(widthOf(ground) / 2), bottom - ground.length);
    if (side) put(side, MIDDLE + 7, bottom - side.length);
    put(body, MIDDLE - body[0].length / 2, bodyTop);
    if (hand) {
      put(ARM, MIDDLE - 8, bodyTop + 2);
      put(hand, MIDDLE - 11, bodyTop + 5 - hand.length);
    }
    put(headRows(build), MIDDLE - 5, headTop);
    if (build.nose !== undefined) put(build.nose ? NOSE.real : NOSE.small, MIDDLE - 3, headTop + 3);
    const isBare = build.head === undefined;
    if (build.pigeons) put(BRIM, MIDDLE - 8, headTop - 2);
    if (!isBare) put(build.head ? CROWN : CAP, MIDDLE - (build.head ? 5 : 6), headTop - (build.head ? 3 : 4) - (build.pigeons ? 1 : 0));
    const gone = (BITES[material] ?? []).slice(0, bites);
    gone.forEach(([x, y, radius], i) => bite(layer, MIDDLE + x, feet - y, radius, i, bottom));
    if (gone.length > 0) dropLoose(layer, bottom);
    // The block is of stone, only the bread lies on a board.
    const blockInk = { ...inksOf(material === 'bread' ? P.wood : material === 'gold' ? P.black : P.warm), p: P.gold[3], k: P.gold[0] };
    layer.map(block, blockInk, MIDDLE - 12, bottom);
    return layer;
  }
  function headRows({ smile }) {
    if (smile === undefined) return HEAD;
    const { brows, mouth } = FACE[smile ? 'smile' : 'monday'];
    return HEAD.map((row, i) => (i === 2 ? brows : i === 6 || i === 7 ? mouth[i - 6] : row));
  }
  function bite(layer, centerX, centerY, radius, turn, bottom) {
    for (let y = Math.floor(centerY - radius); y <= centerY + radius; y += 1) {
      for (let x = Math.floor(centerX - radius); x <= centerX + radius; x += 1) {
        const reach = radius + (noiseAt(x, y, turn) - 0.5) * 0.9;
        if (y < bottom && y >= 0 && x >= 0 && (x - centerX) ** 2 + (y - centerY) ** 2 <= reach * reach) layer.clearDot(x, y);
      }
    }
  }

  // What holds on to nothing any more falls down, so no crumb floats in the air.
  function dropLoose(layer, bottom) {
    const { width, height } = SIZE;
    const { data } = layer.context.getImageData(0, 0, width, height);
    const isFilled = (x, y) => x >= 0 && y >= 0 && x < width && y < bottom && data[(y * width + x) * 4 + 3] > 0;
    const held = new Set();
    const open = Array.from({ length: width }, (_, x) => [x, bottom - 1]).filter(([x, y]) => isFilled(x, y));
    while (open.length > 0) {
      const [x, y] = open.pop();
      const place = y * width + x;
      if (held.has(place)) continue;
      held.add(place);
      open.push(...[[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]].filter(([left, top]) => isFilled(left, top)));
    }
    for (let y = 0; y < bottom; y += 1) for (let x = 0; x < width; x += 1) if (!held.has(y * width + x)) layer.clearDot(x, y);
  }

  const drawings = new Map();
  const keyOf = (build, ...more) => JSON.stringify([Object.entries(build).sort(), ...more]);
  const kept = (key, make) => {
    if (!drawings.has(key)) drawings.set(key, make());
    return drawings.get(key);
  };
  const statueDrawing = (build, bites = 0) => kept(keyOf(build, bites), () => {
    const layer = new PixelLayer(SIZE.width, SIZE.height);
    layer.outlined((part) => part.stamp(figureLayer(build, bites)));
    return layer;
  });

  // ================================================================ the cloth
  const STEPS = 14; // so many drawings of the cloth that falls
  const SLOPE = 1.7; // so steep it hangs from the highest points
  const CLOTH = { heap: 4, ramp: [P.purple[1], P.purple[2], P.purple[3], P.purple[4]] };
  // For each column the highest row of what stands under it, and between two peaks the cloth hangs down.
  function outlineOver(figure) {
    const { width, height } = SIZE;
    const { data } = figure.context.getImageData(0, 0, width, height);
    const tops = Array.from({ length: width }, (_, x) => {
      for (let y = 0; y < height; y += 1) if (data[(y * width + x) * 4 + 3] > 0) return y;
      return height;
    });
    return tops.map((_, x) => Math.min(...tops.map((top, other) => top - 1 + Math.abs(other - x) * SLOPE)));
  }
  // share: 0 hangs, 1 lies on the floor. The side of the rope falls first.
  function clothLayer(build, share) {
    const { width, height } = SIZE;
    const layer = new PixelLayer(width, height);
    const tops = outlineOver(figureLayer(build));
    const isGold = materialOf(build) === 'gold';
    layer.outlined((part) => {
      tops.forEach((top, x) => {
        if (x < 1 || x >= width - 1) return;
        const own = smooth(clamp(share * 1.7 - 0.7 * (1 - x / width), 0, 1));
        const heap = height - 1 - CLOTH.heap * Math.sin(Math.PI * (x / width)) - Math.sin(x * 1.3) - 1;
        const from = Math.round(top + (heap - top) * own);
        for (let y = Math.max(0, from); y < height - 1; y += 1) {
          const fold = Math.sin(x * 1.15 + Math.sin(y * 0.16 + share * 6) * 1.1);
          const light = 0.66 - (x / width) * 0.42 + fold * 0.26 - (y - from < 1 ? -0.25 : 0);
          part.dot(x, y, y === height - 2 && isGold ? P.gold[3] : y === height - 3 ? P.gold[2] : toneAt(CLOTH.ramp, light, x, y, 0.35));
        }
      });
    });
    return layer;
  }
  const clothDrawing = (build, share = 0) => {
    const step = Math.round(share * STEPS);
    return kept(keyOf(build, 'cloth', step), () => clothLayer(build, step / STEPS));
  };

  // ================================================================ who comes
  const INK = { ...inksOf(P.stone), k: OUTLINE, W: '#ffffff', w: P.white[2], n: P.wood[4], N: P.wood[3], m: P.wood[2], M: P.wood[1], y: P.gold[3], Y: P.gold[4], g: P.gold[2], b: P.blue[3], c: P.blue[4], r: P.red[3], R: P.red[2], o: P.orange[3], s: P.stone[3], S: P.stone[4], x: P.stone[2], F: P.plaster[4], A: P.plaster[2], d: P.purple[3], D: P.purple[2] };
  const draw = (brush, left, top, rows) => brushRows(brush, rows, INK, left, top);
  Object.assign(ITEMS, {
    statueMallet: rowsItem(10, 7, INK, ['.SSSSss.', 'SSSSsssx', 'SSSSsssx', '.sssxxx.', '...nN...', '...nN...', '...nN...', '...nN...', '...nN...', '...nN...', '...mM...']),
    statueRope: rowsItem(9, 10, INK, ['.yYyg..', 'yg..yg.', 'Y....y.', 'yg..yg.', '.yYyyg.', '...yg..', '....yg.', '...yg..']),
    statueRule: rowsItem(12, 0, INK, Array.from({ length: 22 }, (_, y) => (y % 3 === 0 ? 'ykk' : 'yYg'))),
    statueLadle: rowsItem(11, 6, INK, ['....SS', '....sx', '....s.', '....s.', '....s.', '....s.', '....s.', '....s.', '....s.', '.ssss.', 'SoooSx', 'SooSsx', '.sssx.']),
    statueSeeds: rowsItem(9, 13, INK, ['.mm.mm.', 'nNnNnNm', 'nYyYyNm', 'nNYyNNm', 'nNNNNNm', '.mmmmm.']),
  });
  Object.assign(HATS, {
    statueDust: (brush) => { draw(brush, 0, -1, ['..DDDDDDDD..', '.DdddddddDD.', 'DddddddddDDD']); brush(2, 3, 9, 1, P.black[1]); draw(brush, 5, 2, ['ycWyycWy', 'yccyyccy', '.yy..yy.']); },
    statuePigeon: (brush) => draw(brush, 0, -7, ['.......ss..', '......sSks.', '......sSsso', 's....dddd..', 'ss.ssssdd..', '.sssxxsss..', '..sssssss..', '....o..o...', '.MMMMMMMMMM', 'mmmmmmmmmmm']),
  });
  const dust = (brush) => [[3, 13], [7, 12], [5, 17], [8, 16], [4, 19]].forEach(([x, y]) => brush(x, y, 1, 1, P.white[2]));
  const MAGDA = { hair: 'orange', style: 'bun', top: 'teal', legs: 'brown', apron: true, apronColor: 'stone', hat: 'statueDust', item: 'statueMallet', front: dust, id: 'statue-magda' };
  const LOOKS = {
    unveil: { ...MAGDA, item: 'statueRope', id: 'statue-magda-rope' },
    pigeons: { id: 'statue-sefton', build: 'old', skin: 'tan', hair: 'grey', beard: 'grey', top: 'brown', legs: 'stone', hat: 'statuePigeon', item: 'statueSeeds' },
    pedestal: { id: 'statue-tilman', hair: 'black', top: 'black', legs: 'black', hat: 'courtFlatCap', capColor: 'purple', item: 'statueRule', face: (brush) => { brush(5, 7, 6, 1, P.black[1]); draw(brush, 6, 4, ['.yyy', 'yccy', '.yyy']); }, front: (brush) => draw(brush, 3, 10, ['WWWWWW', '.WWWW.', '..WW..']) },
    belly: { id: 'statue-dorit', build: 'round', hair: 'brown', style: 'braids', top: 'red', skirt: true, apron: true, hat: 'courtToque', item: 'statueLadle' },
  };

  // ================================================================ in the hall
  const PLACE = { x: 109, y: 79 };
  const SCALE = 11; // smaller than the people, because it stands at the wall. A square of the room is 13
  const SHARE = SCALE / ROOM_SCALE;
  const FALL = { after: 1.7, lasts: 1.25, stays: 2.2, fades: 0.8 }; // seconds
  const SHADE = { usual: 0.55, new: 0.1 }; // so much of the shade of the hall falls on it: it stands near a window
  const PLATE_SECONDS = 7;
  const BIRDS = { every: 13, lasts: 5 };
  const ROBIN = ['.NNN..', 'NkNNN.', 'orrNNN', '.rrNN.', '..oo..'];
  const NEST = ['m.m.m.m', 'MmMmMmM', '.MmMmM.'];
  const PIGEON = ['.ss...', 'sksd..', 'ossdss', '.sssss', '..oo..'];
  const small = (name, rows) => kept(name, () => {
    const layer = new PixelLayer(widthOf(rows) + 2, rows.length + 2);
    layer.outlined((part) => part.map(rows, INK, 1, 1));
    return layer;
  });

  class Scene {
    constructor(part) {
      this.part = part;
      this.time = 0;
      this.fallTime = Infinity; // since the rope was pulled
      this.before = null; // the answers as they were when the cloth moved the last time
      this.changeTime = Infinity;
      this.plateLeft = 0;
    }

    // An answer was given: the cloth moves over what is new under it.
    change(before) {
      Object.assign(this, { before, changeTime: 0 });
      sound.play('pillow', { volume: 0.25, delay: 0.5 });
      sound.play('hammer', { volume: 0.12, delay: 0.9 });
    }

    // "words" is what stands on the plate.
    fall(words) {
      if (wantsLessMotion.matches) {
        this.showPlate(words);
        return;
      }
      this.fallTime = 0;
      this.words = words;
      sound.play('drumroll', { volume: 0.25 });
      sound.play('whoosh', { volume: 0.45, delay: FALL.after });
      sound.play('gasp', { volume: 0.35, delay: FALL.after + 0.7 });
      sound.play('applause', { volume: 0.35, delay: FALL.after + 1.5 });
    }

    showPlate(words) {
      if (!this.root) {
        this.root = document.createElement('p');
        this.root.className = 'statue-plate';
        this.root.setAttribute('aria-hidden', 'true'); // the ribbon says the same
        document.querySelector('.stage').append(this.root);
      }
      this.root.textContent = words;
      this.root.classList.add('is-open');
      this.plateLeft = PLATE_SECONDS;
      this.words = null;
    }

    update(delta) {
      this.time += delta;
      this.changeTime += delta;
      if (this.words && this.fallTime < FALL.after && this.fallTime + delta >= FALL.after) kingdom.game.bubble.close(); // nothing may lie over him now
      this.fallTime += delta;
      if (this.words && this.fallTime > FALL.after + FALL.lasts) {
        this.showPlate(this.words);
        kingdom.game.happenings.show([{ name: 'shout', size: 'big' }, { name: 'fall', what: 'confetti', count: 46 }]);
        kingdom.game.queue.visitors.forEach((visitor, i) => { if (i > 0) visitor.react('happy'); }); // whoever waits has seen it, too
      }
      if (this.plateLeft > 0) {
        this.plateLeft -= delta;
        if (this.plateLeft <= 0) this.root.classList.remove('is-open');
      }
    }

    get isFalling() {
      return this.fallTime < FALL.after + FALL.lasts + FALL.stays + FALL.fades;
    }

    // Left and top of a drawing of the statue in the room, or of any other point in it.
    at(column = 0, row = 0) {
      return { x: PLACE.x + (column - MIDDLE - 0.5) * SHARE, y: PLACE.y + (row - SIZE.height + 1) * SHARE };
    }

    stamp(painter, drawing, dim = 0) {
      const { x, y } = this.at();
      painter.stamp(drawing, x, y, SCALE);
      if (dim > 0) painter.faded(dim, () => painter.stamp(shadedLayer(drawing), x, y, SCALE));
    }

    get standing() {
      return this.part.isThere ? [{ y: PLACE.y, draw: (painter, levels, { dim = 0 } = {}) => this.draw(painter, dim * (this.isFalling ? SHADE.new : SHADE.usual)) }] : [];
    }

    draw(painter, dim) {
      const { part } = this;
      const { build, bites } = part;
      drawShadow(painter, PLACE.x, PLACE.y, 12, 0.25);
      if (part.isOpen) {
        this.stamp(painter, statueDrawing(build, bites), dim);
        this.drawGuests(painter, dim);
      }
      if (part.isOpen && !this.isFalling) return;
      const since = this.fallTime - FALL.after;
      const share = part.isOpen ? clamp(since / FALL.lasts, 0, 1) : 0;
      const gone = !part.isOpen ? 0 : clamp((since - FALL.lasts - FALL.stays) / FALL.fades, 0, 1);
      const isMoving = !part.isOpen && this.changeTime < 1.3 && this.changeTime > 0.6 && !wantsLessMotion.matches;
      const isOld = !part.isOpen && this.before && this.changeTime < 0.95 && !wantsLessMotion.matches;
      const cloth = clothDrawing(isOld ? this.before : build, share * share);
      const { x, y } = this.at();
      const shake = isMoving ? Math.sin(this.changeTime * 34) * 0.5 : 0;
      const paint = () => painter.stamp(cloth, x + shake, y, SCALE);
      if (gone > 0) painter.faded(1 - gone, paint);
      else paint();
      if (dim > 0 && gone === 0) painter.faded(dim, () => painter.stamp(shadedLayer(cloth), x + shake, y, SCALE));
    }

    // Birds eat the bread, and the robin lives on the stone.
    drawGuests(painter, dim) {
      const { part, time } = this;
      const top = this.at(MIDDLE, this.topRow);
      if (part.hasNest) {
        const breath = wantsLessMotion.matches ? 0 : Math.round(Math.max(0, Math.sin(time * 1.1)) * 0.6);
        stampShaded(painter, small('robin', ROBIN), top.x - 4, top.y - 7 - breath, dim);
        stampShaded(painter, small('nest', NEST), top.x - 4.5, top.y - 4, dim);
      }
      const hasBirds = part.material === 'bread' || part.build.pigeons;
      const share = wantsLessMotion.matches ? -1 : (time % BIRDS.every) / BIRDS.lasts;
      if (!hasBirds || part.hasNest || share < 0 || share > 1 || kingdom.game.state === 'night') return;
      const away = 1 - Math.min(1, share / 0.2, (1 - share) / 0.2);
      const pecks = Math.sin(time * 9) > 0.55 && away === 0 ? 1 : 0;
      painter.stamp(small('pigeon', PIGEON), top.x - 3 + away * 30, top.y - 6 + pecks - away * 34);
    }

    get topRow() {
      const { build, bites } = this.part;
      return kept(keyOf(build, bites, 'top'), () => {
        const { data } = figureLayer(build, bites).context.getImageData(MIDDLE, 0, 1, SIZE.height);
        for (let y = 0; y < SIZE.height; y += 1) if (data[y * 4 + 3] > 0) return y;
        return SIZE.height - 8;
      });
    }

    // The rope from the top of the cloth to the hands of Magda.
    drawInFront(painter) {
      const { part } = this;
      const { first } = kingdom.game.queue;
      if (part.isThere && first?.request.id === specialId('statue', 'unveil') && !first.isWalking && this.fallTime > FALL.after + 0.3 && !part.isOpen) this.drawRope(painter, first.hands);
      if (part.isOpen && part.material === 'gold' && !wantsLessMotion.matches) this.drawTwinkle(painter);
    }

    drawRope(painter, hands) {
      const top = this.at(MIDDLE + 3, this.topRow);
      for (let i = 0; i <= 24; i += 1) {
        const share = i / 24;
        painter.rect(top.x + (hands.x - top.x) * share, top.y + (hands.y - top.y) * share + arch(share) * 5, 1.2, 1.2, i % 2 ? P.gold[3] : P.gold[2]);
      }
    }

    drawTwinkle(painter) {
      const age = (this.time % 2.6) / 0.6;
      if (age > 1) return;
      const turn = Math.floor(this.time / 2.6);
      const { x, y } = this.at(MIDDLE - 5 + noiseAt(turn, 1) * 10, 14 + noiseAt(turn, 2) * 18);
      const reach = Math.round(2 * arch(age));
      painter.rect(x - reach, y, reach * 2 + 1, 1, '#ffffff');
      painter.rect(x, y - reach, 1, reach * 2 + 1, '#ffffff');
    }

    drawInDark(painter, darkness) {
      const { part } = this;
      if (darkness <= 0 || !part.isThere) return;
      const { x, y } = this.at();
      SwapLooks.nightOver(painter, darkness, part.isOpen ? statueDrawing(part.build, part.bites) : clothDrawing(part.build), x, y, SCALE);
    }
  }

  // The card shows him from the block to the crown.
  function cardOf(build) {
    const drawing = statueDrawing(build);
    const card = new PixelLayer(34, 34);
    const { data } = drawing.context.getImageData(0, 0, SIZE.width, SIZE.height);
    const top = Math.floor(data.findIndex((value, i) => i % 4 === 3 && value > 0) / 4 / SIZE.width);
    card.stamp(drawing, 2, -top);
    return card;
  }

  StatueLooks = { Scene, PLACE, BITES, RAMPS, SIZE, statueDrawing, clothDrawing, materialOf, cardOf, lookOf: (visit) => LOOKS[visit] ?? MAGDA };
}
