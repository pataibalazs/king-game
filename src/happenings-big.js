// The big ones of the small theatre in happenings.js: they change the whole hall for a moment, or they can be seen through
// the windows. And what somebody does who stands in the hall: shout, sneeze, sleep and dance.
{
  const { picture, tilted, puff, layerFrom, once } = HallProps;
  const { KING, SHADOW, TAU, GUARD_TOP, listOf, asList, isBetween, mix, swell, spread, stampAt, inMood, together, sneezing, drifting, drawThing, drawSplash, SPLASHES, drawPop, behaviourOf } = Happenings.kit;
  const { PANES, wholeHall, drawStar, drawLine, drawPuffs } = Happenings.moreKit;
  const LIBRARY = Happenings.library;
  const FLOOR_END = VIEW.height;
  const LIGHT_COLOR = '255, 236, 178';

  // ==== what can be seen through the windows

  // Drawings in the pale light of the view outside.
  const outside = (name, width, height, draw, share = TINT.view * 0.7) => once(`outside ${name}`, () => {
    const layer = new PixelLayer(width, height);
    layer.outlined(draw);
    tintLayer(layer, share);
    return layer;
  });
  // A ball with flat tones, lit from the top left.
  const flatBall = (part, centerX, centerY, radiusX, radiusY, ramp) => {
    for (let y = Math.floor(centerY - radiusY); y <= centerY + radiusY; y += 1) {
      for (let x = Math.floor(centerX - radiusX); x <= centerX + radiusX; x += 1) {
        const across = (x + 0.5 - centerX) / radiusX;
        const down = (y + 0.5 - centerY) / radiusY;
        if (across * across + down * down > 1) continue;
        const light = across * 0.5 + down * 0.85;
        part.dot(x, y, ramp[light < -0.68 ? 4 : light < 0.2 ? 3 : light < 0.7 ? 2 : 1]);
      }
    }
  };
  const C = HallProps.COLORS;
  const CLOTHS = { bed: ['red', 'plaster'], face: ['skin'], wheels: ['blue', 'gold'] };
  const UNDER_BALLOONS = {
    bed: ['u..................', 'uWWW...............', 'uFFWW.rrrrrrrrrrrru', 'uEFFWrrRrrRrrRrrrru', 'uFFWWrRrrRrrRrrrrru', 'uuuuuuuuuuuuuuuuuuu', 'uttttttttttttttttuu', '.u...............u.'],
    face: ['....tTtTtTtTt....', '....uTtTtTtTu....', '....tTtTtTtTt....', '....utututuTu....', '.....uuuuuuu.....'],
    wheels: ['..tTtTtTtTtTtTt..', '..uTtTtTtTtTtTu..', '..tTtTtTtTtTtTt..', '..uuuuuuuuuuuuu..', '.kkk.........kkk.', 'kSkSk.......kSkSk', 'kkgkk.......kkgkk', 'kSkSk.......kSkSk', '.kkk.........kkk.'],
  };
  const drawBalloon = (kind) => outside(`balloon ${kind}`, 38, 62, (part) => {
    const ramps = CLOTHS[kind].map((name) => PALETTE[name]);
    for (let y = 0; y < 36; y += 1) {
      const half = y < 17 ? Math.sqrt(17 ** 2 - (16.6 - y) ** 2) : 17 - ((y - 17) / 18) ** 1.8 * 12;
      for (let x = Math.round(-half); x < Math.round(half); x += 1) {
        const across = (x + 0.5) / half;
        const cloth = ramps[Math.abs(Math.floor((across + 1) * 2.5)) % ramps.length];
        part.dot(19 + x, 1 + y, cloth[across < -0.45 && y < 18 ? 4 : across > 0.55 || y > 29 ? 2 : 3]);
      }
    }
    if (kind === 'face') { // the face of the king, as large as a house
      part.map(['g.....g.....g.....g', 'gg...ggg...ggg...gg', 'Gggggggggggggggggyy', 'Ggbggggrggggbgggggy', 'yyyyyyyyyyyyyyyyyyy'], C, 9, 1);
      [[11, 13], [22, 13]].forEach(([x, y]) => {
        part.rect(x, y, 5, 4, '#ffffff');
        part.rect(x + 1, y + 1, 2, 3, OUTLINE);
        part.rect(x, y - 2, 5, 1, PALETTE.brown[2]);
      });
      part.rect(17, 17, 4, 3, PALETTE.skin[2]);
      for (let y = 21; y < 35; y += 1) {
        const half = Math.min(14 - Math.max(0, y - 24) * 0.85, 14);
        part.rect(19 - half, y, half * 2, 1, PALETTE.brown[y < 25 ? 4 : y < 31 ? 3 : 2]);
      }
      part.rect(15, 24, 8, 2, PALETTE.red[1]);
    }
    [11, 26].forEach((x) => part.rect(x, 37, 1, 13, PALETTE.wood[1]));
    const rows = UNDER_BALLOONS[kind];
    part.map(rows, C, 19 - Math.floor(rows[0].length / 2), kind === 'bed' ? 48 : 47);
  });

  const DRAGON = {
    up: ['...............e..............', '.............eeNe.............', '............eNNNNe............', '...e.e......eNNNNNe...........', '...nnnnn...eNNeNNNNe..........', '..nnnnnnn..eNNNeNNNe.........e', '.nWEnnnnnn.eNNNNeNne........ne', 'onnnnnnnnnrrnNNNNnnn......nnn.', 'oonnnnnnnnrRrnnnnnnnnnnnnnnn..', '..nnnnn.nnrrnnnnnnnnnnnnnnn...', '.........nRrppppppnnnnnnn.....', '..........r.ppppppnnnn........', '............nnn..nnn..........', '.............oo...oo..........', '..............................'],
    down: ['..............................', '..............................', '...e.e........................', '...nnnnn......................', '..nnnnnnn....................e', '.nWEnnnnnn..................ne', 'onnnnnnnnnrrnnnnnnn.......nnn.', 'oonnnnnnnnrRrnnnnnnnnnnnnnnn..', '..nnnnn.nnrreNNNNNNNnnnnnnn...', '.........nRreNNeNNNNNnnnn.....', '..........r.eNNNeNNNNe........', '............eNNNNeNe..........', '.............eNNNe.oo.........', '..............eee.............'],
  };
  const drawDragon = (wings) => outside(`dragon ${wings}`, 32, 18, (part) => part.map(DRAGON[wings], C, 1, 1), TINT.view * 0.3);

  // The giant is so tall that only his head and shoulders fit into the windows. He looks in.
  const drawGiant = (isBlinking) => outside(`giant ${isBlinking}`, 78, 66, (part) => {
    flatBall(part, 40, 68, 37, 22, PALETTE.brown);
    part.rect(30, 42, 20, 8, PALETTE.skin[2]);
    flatBall(part, 42, 28, 23, 21, PALETTE.leaf);
    flatBall(part, 38, 30, 20, 18, PALETTE.skin);
    flatBall(part, 39, 47, 18, 9, PALETTE.leaf);
    [[25, 14, 8, 6], [36, 11, 10, 6], [48, 15, 8, 6]].forEach(([x, y, wide, high]) => flatBall(part, x, y, wide, high, PALETTE.leaf));
    [23, 40].forEach((x) => {
      part.rect(x, 20, 10, 2, PALETTE.leaf[1]);
      if (isBlinking) part.rect(x, 28, 10, 2, PALETTE.skin[1]);
      else {
        part.rect(x + 1, 23, 8, 8, '#ffffff');
        part.rect(x, 24, 10, 6, '#ffffff');
        part.rect(x + 1, 25, 5, 5, PALETTE.blue[2]);
        part.rect(x + 2, 26, 3, 3, OUTLINE);
        part.rect(x + 2, 25, 2, 2, '#ffffff');
      }
    });
    flatBall(part, 36, 35, 7, 5, PALETTE.skin);
    part.rect(28, 42, 18, 2, PALETTE.red[1]);
    part.rect(32, 42, 4, 1, '#ffffff');
    part.rect(54, 1, 1, 9, PALETTE.wood[1]); // the tree he wears
    flatBall(part, 55, 4, 5, 4, PALETTE.leaf);
  }, TINT.view * 0.4);

  // The camel comes past on the hill, and she knows how to bow.
  const CAMEL = {
    stands: [
      '...u.u..................', '..tTtT..................', 'tTTTTTt..........tt.....', 'TTETTTt.........tTTt....', 'TTTTTTt........tTTTTt...', 'uuuTTTt.......tTTTTTTt..', '....TTTt.....rrrrrrrrrr.', '....STTt.....rgrgrgrgrgt',
      '....SSTTt..ttrrrrrrrrrrTt', '....SSTTTtTTTTRrRrRrRrTTt', '....tSTTTTTTTTgTgTgTgTTTt', '.....SSTTTTTTTTTTTTTTTTTt', '.....tSSTTTTTTTTTTTTTTTtt', '......tTTTTTTTTTTTTTTTTtu', '.......ttTTTTTTTTTTTTtt.u', '........tTt.tTt.tTt.tTt..', '........tT..tTt..Tt.tTt..', '........tT..tT...Tt..Tt..', '........tT..tT...Tt..Tt..',
      '........TT..TT...TT..TT..', '........tt..tt...tt..tt..', '........uu..uu...uu..uu..',
    ],
    bows: [
      '........................', '........................', '.................tt.....', '................tTTt....', '...............tTTTTt...', '..............tTTTTTTt..', '.............rrrrrrrrrr.', '.............rgrgrgrgrgt', '...........ttrrrrrrrrrrTt', '..........tTTTRrRrRrRrTTt', '.........tTTTTgTgTgTgTTTt', '........tTTTTTTTTTTTTTTTt',
      '.......tTTTTTTTTTTTTTTTtt', '......STTTTTTTTTTTTTTTTtu', '..u.uSSTTTTTTTTTTTTTTtt.u', '.tTtTSSTTttTTttt.tTt.tTt.', 'tTTTTTTTt..tTTTt..Tt.tTt.', 'TTETTTTt...tTTt...Tt..Tt.', 'TTTTTTt....tTt....Tt..Tt.', 'uuuTTt......TTTt..TT..TT.', '............tttt..tt..tt.', '............uuu...uu..uu.',
    ],
  };
  const drawCamel = (isBowing, hasScarf) => outside(`camel ${isBowing} ${hasScarf}`, 27, 24, (part) => {
    part.map(CAMEL[isBowing ? 'bows' : 'stands'].map((row) => row.replace(/S/g, 'T')), C, 1, 1);
    CAMEL[isBowing ? 'bows' : 'stands'].forEach((row, y) => [...row].forEach((letter, x) => { if (letter === 'S') part.dot(x + 1, y + 1, hasScarf ? PALETTE[y % 2 ? 'gold' : 'red'][3] : x % 2 === y % 2 ? PALETTE.gold[4] : PALETTE.gold[3]); }));
    if (hasScarf) part.map(['rg', 'rg', 'gr', 'gr', 'rg'], C, isBowing ? 9 : 5, isBowing ? 16 : 10);
  }, TINT.view * 0.3);

  const drawShip = () => outside('ship', 70, 58, (part) => {
    [[14, 12, 36], [34, 3, 45], [54, 14, 34]].forEach(([x, top, height]) => part.rect(x, top, 2, height, PALETTE.wood[1]));
    const sail = (x, y, wide, high, ramp) => {
      for (let row = 0; row < high; row += 1) {
        const bulge = Math.round(3 * arch((row + 0.5) / high));
        part.rect(x - bulge, y + row, wide, 1, ramp[row < 2 ? 4 : row > high - 3 ? 2 : 3]);
        part.rect(x - bulge + wide - 3, y + row, 3, 1, ramp[2]);
      }
    };
    [[8, 15, 14, 10], [7, 27, 16, 13], [27, 9, 16, 11], [26, 22, 19, 16], [48, 17, 14, 10], [47, 29, 16, 12]].forEach(([x, y, wide, high], i) => sail(x, y, wide, high, PALETTE[i === 3 ? 'red' : 'plaster']));
    part.map(['rrrrrrr.', 'rrRrrr..', 'rrrrrrr.'], C, 36, 3);
    for (let row = 0; row < 9; row += 1) part.rect(4 + row, 47 + row, 62 - row * 2, 1, PALETTE.wood[row === 0 ? 4 : row < 5 ? 3 : 2]);
    part.rect(1, 45, 8, 2, PALETTE.wood[3]);
  });

  // Somebody very big goes past, so close that only the shadow can be seen.
  const drawBigShadow = (eye) => once(`big shadow ${eye}`, () => {
    const layer = new PixelLayer(120, 60);
    const whole = new PixelLayer(120, 60);
    const dark = Array(5).fill(OUTLINE);
    flatBall(whole, 64, 46, 44, 34, dark);
    flatBall(whole, 22, 26, 18, 14, dark);
    [[12, 6], [28, 4]].forEach(([x, y]) => flatBall(whole, x, y + 8, 4, 9, dark));
    for (let i = 0; i < 8; i += 1) flatBall(whole, 40 + i * 8, 20 - 6 * arch(i / 7), 5, 5, dark);
    layer.context.globalAlpha = 0.66;
    layer.stamp(whole);
    layer.context.globalAlpha = 1;
    if (eye) [[15, 23], [25, 23]].forEach(([x, y]) => { layer.rect(x + 1, y, 4, eye === 'open' ? 5 : 1, PALETTE.gold[4]); if (eye === 'open') { layer.rect(x, y + 1, 6, 3, PALETTE.gold[4]); layer.rect(x + 2, y, 2, 5, OUTLINE); } });
    return layer;
  });

  // frames: what is drawn at which moment. "ground" is the row where it ends, "bob" how it moves up and down.
  const PASSING = {
    bedballoon: { frames: () => [drawBalloon('bed')], ground: 76, sway: 2, cues: [[0, 'whoosh', 0.24, -5], [1.2, 'whoosh', 0.18, -3]] },
    faceballoon: { frames: () => [drawBalloon('face')], ground: 74, sway: 2, cues: [[0, 'whoosh', 0.24, -5], [1.2, 'whoosh', 0.18, -3]] },
    wheelballoon: { frames: () => [drawBalloon('wheels')], ground: 76, sway: 5, isBumping: true, cues: [[0, 'whoosh', 0.24, -5], [0.8, 'log1', 0.24, 2], [1.7, 'log2', 0.24, 0], [2.5, 'log1', 0.2, 3]] },
    dragon: { frames: () => [drawDragon('up'), drawDragon('down')], ground: 54, sway: 6, beat: 2.6, cues: [[0, 'whoosh', 0.24, -4], [0.5, 'whoosh', 0.18, -3], [1, 'whoosh', 0.2, -4], [1.5, 'whoosh', 0.18, -3], [0.7, 'cat-ask', 0.16, -7]] },
    giant: { frames: () => [drawGiant(false), drawGiant(true)], ground: 74, focus: 31, steps: 0.62, cues: listOf(4, (i) => [0.02 + i * 0.62, 'treefall', 0.34, -5 + (i % 2)]) },
    camel: { frames: () => [drawCamel(false, false), drawCamel(true, false)], ground: 69, steps: 0.45, cues: [[0, 'bell', 0.14, 9], [0.6, 'bell', 0.12, 7], [1.2, 'cow-ask', 0.24, 3]] },
    scarfcamel: { frames: () => [drawCamel(false, true), drawCamel(true, true)], ground: 69, steps: 0.45, cues: [[0, 'bell', 0.14, 9], [0.6, 'bell', 0.12, 7], [1.2, 'cow-ask', 0.24, 3]] },
    ship: { frames: () => [drawShip()], ground: 78, sway: 1.6, cues: [[0, 'shipbell', 0.3, 0], [0.7, 'gull', 0.2, 0], [1.6, 'row', 0.2, 0]] },
    shadow: { frames: () => [drawBigShadow(null), drawBigShadow('open'), drawBigShadow('closed')], ground: 76, focus: 23, steps: 0.7, isPlain: true, cues: listOf(4, (i) => [0.1 + i * 0.7, 'treefall', 0.26, -8 + (i % 2)]) },
  };

  Object.assign(LIBRARY, {
    // It comes from the right and slows down at the one window that is never behind the words, so everybody has a good look.
    // "focus" is the column of the drawing that stays there.
    pass(stage, { what, bows }) {
      const { frames, ground, sway = 0, steps, beat, isBumping, isPlain, cues, focus } = PASSING[what];
      const layers = frames();
      const { width, height } = layers[0];
      const start = Math.min(191, stage.right) + width / 2;
      const rest = PANES[3].x + width / 2 - (focus ?? width / 2);
      const length = start - rest;
      const comes = clamp(length / 56, 1.2, 2.1);
      const stays = bows ? 1.35 : 1.05;
      const DRIFT = 5;
      const leaves = Math.sqrt((rest - DRIFT * stays - 66 + width / 2 + 4) / 34);
      const seconds = comes + stays + leaves;
      const xAt = (time) => {
        const share = Math.min(1, time / comes);
        const after = Math.max(0, time - comes);
        return start - length * share * (1.5 - 0.5 * share * share) - DRIFT * Math.min(after, stays) - 34 * Math.max(0, after - stays) ** 2;
      };
      const isBowing = (time) => bows && isBetween(time, comes + 0.2, comes + stays - 0.2);
      return {
        seconds, needs: comes + stays, still: comes + 0.4, cues: bows ? [...cues, [comes + 0.2, 'bell', 0.16, 4], [comes + stays - 0.2, 'bell', 0.16, 9]] : cues,
        shake: what === 'giant' ? (time) => (time < comes ? [0, 0.5 * Math.sin((time % steps) * 44) * (1 - shareOf(time % steps, 0, 0.2))] : [0, 0]) : null,
        outside(painter, time, darkness) {
          const x = xAt(time);
          const isResting = time > comes && time < comes + stays;
          const lift = steps ? (isResting ? 0 : 2.4 * arch((time % steps) / steps)) : isBumping ? 5 * Math.abs(Math.sin(time * 3.4)) : sway * Math.sin(time * 2.3);
          let index = 0;
          if (bows) index = Number(isBowing(time));
          else if (what === 'giant') index = Number(isBetween(time, comes + 0.45, comes + 0.6));
          else if (isPlain) index = !isBetween(time, comes + 0.1, comes + stays) ? 0 : isBetween(time, comes + 0.5, comes + 0.62) ? 2 : 1;
          else if (beat) index = Math.floor(time * beat * 2) % 2;
          const left = x - width / 2;
          if (isPlain) painter.stamp(layers[index], left, ground - height - lift);
          else stampShaded(painter, layers[index], left, ground - height - lift, darkness * 0.75);
        },
        feel: together(inMood(what === 'shadow' ? 'fright' : 'wonder', 0.45), what === 'giant' || what === 'shadow' ? (who, time) => (time < comes ? { lift: 1.6 * arch(shareOf(time % steps, who.index * 0.03, 0.2)) } : null) : null),
      };
    },

    // People jump up behind the window sills and cheer.
    crowd(stage, { count = 7, isClapping }) {
      const names = ['farmer', 'girl', 'woman', 'boy', 'man', 'lady', 'granny', 'child', 'viking'];
      const [last, right, middle, first, small] = PANES;
      const places = [first, middle, first, small, middle, right, right, last, last];
      const people = listOf(count, (i) => {
        const pane = places[i];
        const isSecond = places.slice(0, i).includes(pane);
        const [frame] = HallProps.runner(names[i], isSecond).frames;
        return { frame, x: pane.x + (pane.width < 16 ? 0 : isSecond ? 5.5 : -5), base: pane.base, at: 0.05 + i * 0.13 + (i % 3) * 0.06, beat: 0.42 + (i % 4) * 0.045, high: Math.min(20, frame.height - 5) - (i % 3) * 1.5 };
      });
      const seconds = 3;
      return {
        seconds, needs: 2.7, still: 1.2, cues: [[0.1, 'cheer', isClapping ? 0.5 : 0.42, 0], ...(isClapping ? listOf(7, (i) => [0.3 + i * 0.3, 'pair', 0.2, -2 + (i % 3)]) : [])],
        outside(painter, time) {
          people.forEach(({ frame, x, base, at, beat, high }, i) => {
            const age = time - at;
            const up = overshoot(shareOf(age, 0, 0.32)) * (1 - smooth(shareOf(time, seconds - 0.4 + (i % 3) * 0.05, 0.3)));
            if (age < 0 || up <= 0) return;
            const hop = isClapping ? 1 * Math.abs(Math.sin((age / beat) * Math.PI)) : 4 * arch((age % beat) / beat);
            const top = base - high * up - hop;
            painter.stamp(frame, x - frame.width / 2, top);
            const isUp = Math.floor((age / beat) * 2) % 2 === 0;
            const gap = isClapping ? (isUp ? 1.5 : 5) : 8;
            [-1, 1].forEach((side) => {
              const y = isClapping ? base - 7 - hop * 0.5 + (1 - up) * 20 : top + 3 - (isUp ? 4 : 0);
              painter.rect(x + side * gap - 1.5, y, 3, 3, OUTLINE);
              painter.rect(x + side * gap - 0.5, y + 1, 1, 1, PALETTE.skin[4]);
            });
          });
        },
        feel: (who, time) => (who.name === 'king' ? { headDrop: -0.9 * swell(time, 0.4, 2.4), smiling: true } : { headTurned: isBetween(time, 0.3 + who.index * 0.1, 2.2), smiling: true, lift: who.name === 'hen' ? 0 : 1.6 * arch(shareOf(time, 0.7 + who.index * 0.12, 0.24)) }),
      };
    },

    // Rockets behind the windows.
    fireworks(stage, { count = 3 }) {
      const spots = [{ x: 82, y: 34 }, { x: 115, y: 27 }, { x: 82, y: 50 }]; // where the words never are
      const frameCount = 14;
      const rockets = listOf(count, (i) => ({ ...spots[i % 3], ramps: [['red', 'gold'], ['blue', 'white'], ['leaf', 'gold']][i % 3], at: 0.55 + i * 0.62 }));
      const LASTS = 1.5;
      const burstLayer = (i, frame) => once(`rocket ${i % 3} ${frame}`, () => drawBurst({ ramps: rockets[i].ramps }, (frame + 0.5) / frameCount));
      const seconds = rockets.at(-1).at + LASTS;
      return {
        seconds, needs: seconds - 0.3, still: 1.4, cues: rockets.flatMap(({ at }, i) => [[at - 0.5, 'whistle', 0.12, 6 + i], [at, 'launch', 0.4, -3], [at + 0.1, 'treefall', 0.2, 4]]),
        outside(painter, time) {
          painter.rect(0, 11, VIEW.width, 62, `rgba(20, 14, 58, ${0.62 * swell(time, 0, seconds, 0.35)})`);
          rockets.forEach(({ x, y, at }, i) => {
            const age = time - at;
            const rising = shareOf(age, -0.5, 0.5);
            if (age < 0 && rising > 0) {
              listOf(4, (n) => painter.rect(x, mix(72, y, slowDown(Math.max(0, rising - n * 0.05))), 1, 2, ['#ffffff', PALETTE.gold[4], PALETTE.gold[3], PALETTE.orange[2]][n]));
            }
            if (age < 0 || age > LASTS) return;
            const layer = burstLayer(i, Math.min(frameCount - 1, Math.floor((age / LASTS) * frameCount)));
            painter.stamp(layer, x - layer.width / 2, y - layer.height / 2);
          });
        },
        feel: inMood('wonder', 0.6),
      };
    },

    // ==== the light

    // All lights go out, and only eyes can be seen.
    dark(stage, { eyes, isShort, hasStars, isOdd }) {
      const { game } = stage;
      const seconds = isShort ? 1.9 : 3.1;
      const visitors = game.queue.visitors.slice(0, 5);
      const pairs = [{ x: KING.x + 1, y: 47, gap: 5 }, ...visitors.map(({ look, x, y }) => ({ x: x - 3, y: y - Math.min(figureOf(look).height * 0.72, 23), gap: 5 }))];
      if (game.hasGuard) pairs.push({ x: game.guard.x + 2, y: GUARD_TOP + 9, gap: 5 });
      const blinks = pairs.map((_, i) => 0.7 + ((i * 0.37) % 1.1));
      const stars = hasStars ? listOf(34, (i) => ({ x: noiseAt(i, 1, 5) * 204, y: -2 + noiseAt(i, 2, 5) * 66, phase: i * 1.7, isBig: i % 6 === 0 })) : [];
      const spots = eyes === 'cat' ? [{ x: 98, y: 92 }] : isOdd ? [{ x: 88, y: 60 }, { x: 146, y: 97 }, { x: 70, y: 24 }] : [];
      return {
        seconds, needs: seconds - 0.2, still: null, cues: [[0, 'button-in', 0.3, -6], [0.06, 'whoosh', 0.24, -6], ...(eyes ? [[0.9, 'cat-ask', 0.4, -2]] : isOdd ? [[0.8, 'shape-ask', 0.4, -3]] : [[0.8, 'hush', 0.24, 0]]), ...(hasStars ? [[0.4, 'shimmer', 0.34, -2]] : []), [seconds - 0.35, 'button', 0.24, 3]],
        draw(painter, time) {
          const dark = smooth(shareOf(time, 0, 0.13)) * (1 - smooth(shareOf(time, seconds - 0.35, 0.3)));
          painter.faded(dark * 0.94, () => {
            painter.rect(0, -CEILING_HEIGHT, VIEW.width, CEILING_HEIGHT, `rgb(${NIGHT_COLOR})`);
            painter.stamp(game.room.shade);
          });
          wholeHall(painter, `rgba(${NIGHT_COLOR}, ${dark * 0.72})`);
          if (dark < 0.7) return;
          stars.forEach(({ x, y, phase, isBig }) => {
            const light = 0.55 + 0.45 * Math.sin(time * 2.6 + phase);
            if (isBig) drawStar(painter, x, y, 0.25 + 0.5 * light, PALETTE.gold[4], 2.4);
            else painter.rect(x, y, 1, 1, `rgba(255, 246, 214, ${light})`);
          });
          pairs.forEach(({ x, y, gap }, i) => {
            const isBlinking = isBetween(time, blinks[i], blinks[i] + 0.1) || isBetween(time, blinks[i] + 0.9, blinks[i] + 1);
            const look = Math.sin(time * 2.4 + i * 0.8) > 0.3 ? 2 : Math.sin(time * 2.4 + i * 0.8) < -0.3 ? 0 : 1;
            [0, gap].forEach((dx) => {
              if (isBlinking) return painter.rect(x + dx - 2, y + 1, 4, 1, PALETTE.white[1]);
              painter.rect(x + dx - 2, y - 1, 4, 4, '#ffffff');
              return painter.rect(x + dx - 2 + look, y, 2, 2, OUTLINE);
            });
          });
          spots.forEach(({ x, y }, i) => {
            const here = shareOf(time, 0.6 + i * 0.35, 0.18);
            if (here <= 0) return;
            const isBlinking = isBetween(time, 1.7 + i * 0.2, 1.82 + i * 0.2);
            const wide = isOdd ? 8 : 5;
            const [light, dot] = isOdd ? [i === 1 ? PALETTE.red[4] : '#ffffff', OUTLINE] : [PALETTE.blue[4], OUTLINE];
            [0, wide + 3].forEach((dx) => {
              const high = isBlinking ? 1 : Math.max(1, Math.round((isOdd ? 7 : 5) * here));
              const top = y - Math.floor(high / 2);
              painter.rect(x + dx + 1, top, wide - 2, high, light);
              if (high > 2) painter.rect(x + dx, top + 1, wide, high - 2, light);
              if (high > 2) painter.rect(x + dx + (eyes ? 2 : 3) + Math.round(Math.sin(time * 3)), top, eyes ? 1 : 2, high, dot);
            });
          });
        },
        feel: (who, time) => (who.name === 'speaker' || who.name === 'king' ? null : { lift: 2.4 * arch(shareOf(time, 0.12, 0.22)) }),
      };
    },

    lightning(stage, { on }) {
      const isHit = on === 'speaker';
      const x0 = isHit ? stage.x : 115;
      const ground = isHit ? stage.top + 2 : 66;
      const points = listOf(9, (i) => ({ x: x0 + (i === 8 ? 0 : (noiseAt(i, 3, 7) - 0.5) * 20 * (1 - i / 11)), y: mix(-CEILING_HEIGHT, ground, i / 8) }));
      const flashes = [0.18, 0.62];
      const bolt = (painter, time) => flashes.forEach((at, n) => {
        const age = time - at;
        if (age < 0 || age > 0.24) return;
        painter.faded(1 - (age / 0.24) ** 3, () => points.slice(1).forEach((point, i) => {
          const shift = n * 3 * (i % 2 ? 1 : -1);
          drawLine(painter, points[i].x + shift - 1, points[i].y, point.x + shift - 1, point.y, PALETTE.blue[4], 4);
          drawLine(painter, points[i].x + shift, points[i].y, point.x + shift, point.y, '#ffffff', 2);
        }));
      });
      const crumbs = isHit ? listOf(16, (i) => drifting('ash', i, 0.75 + (i % 5) * 0.08, { x: stage.x + ((i * 7) % 22) - 11, y: stage.top + (i % 9), floor: stage.lane.back })) : [];
      crumbs.forEach((crumb) => { crumb.gone = crumb.lands; });
      return {
        seconds: 2.5, needs: 2.2, still: null, cues: [[0.18, 'chop', 0.5, 8], [0.3, 'treefall', 0.6, -4], [0.62, 'chop', 0.35, 6], [0.8, 'treefall', 0.45, -8]],
        shake: (time) => [0, 1.1 * Math.sin((time - 0.2) * 46) * (time > 0.2 ? 1 - shareOf(time, 0.2, 0.5) : 0)],
        outside(painter, time) {
          painter.rect(0, 11, VIEW.width, 62, `rgba(34, 24, 74, ${0.6 * swell(time, 0, 2.4, 0.3)})`);
          if (!isHit) bolt(painter, time);
        },
        draw(painter, time) {
          // One bright flash and a small one after it: never more than that.
          const flash = Math.max(0.42 * (1 - shareOf(time, 0.18, 0.28)) * (time > 0.18), 0.2 * (1 - shareOf(time, 0.62, 0.26)) * (time > 0.62));
          if (flash > 0) wholeHall(painter, `rgba(226, 238, 255, ${flash})`);
          if (!isHit) return;
          bolt(painter, time);
          crumbs.forEach((crumb) => drawThing(painter, crumb, time));
          listOf(6, (i) => { const age = (time - 0.7 - i * 0.2) / 0.9; if (age > 0 && age < 1) { const radius = Math.max(1, Math.round(3 * arch(Math.min(0.9, age + 0.2)))); painter.stamp(puff('smoke', radius), stage.x + Math.sin(i * 2.6 + age * 3) * 4 - radius, stage.top - 1 - age * 17 - radius); } });
          if (isBetween(time, 0.9, 2.2)) [[-9, 3], [8, 8], [-7, 15], [9, 19]].forEach(([dx, dy], i) => drawStar(painter, stage.x + dx, stage.top + dy, ((time * 3 + i * 0.27) % 1), i % 2 ? PALETTE.gold[4] : PALETTE.blue[4], 2.2));
        },
        feel: together(inMood('fright', 0.24), (who, time) => (isHit && who.name === 'speaker' ? { headX: 1.1 * Math.sin(time * 38) * swell(time, 0.2, 1.1, 0.1), mouthOpen: isBetween(time, 0.3, 1.5), eyesClosed: isBetween(time, 0.18, 0.5) } : null)),
      };
    },

    // The rest of the hall gets dark, one stands in the light.
    spotlight(stage, { on = 'speaker' }) {
      const { game } = stage;
      const spots = { speaker: () => ({ x: stage.x - 1, y: 95 }), king: () => ({ x: KING.x + 1, y: 80 }), hen: () => ({ x: 91, y: stage.lane.back + 6 }) }; // she comes in for it, see the plan
      const spotAt = spots[on];
      const { y } = spotAt();
      const isSmall = on === 'hen';
      const { cone, shade } = spotLayers(y, isSmall ? 11 : on === 'king' ? 23 : 18);
      return {
        seconds: 3, needs: 2.8, still: 1.5, cues: [[0, 'button', 0.4, -5], [0.12, 'shimmer', 0.34, 0], [0.5, on === 'speaker' ? 'win' : 'fanfare', 0.3, isSmall ? 4 : 0]],
        draw(painter, time) {
          const strength = smooth(shareOf(time, 0, 0.16)) * (1 - smooth(shareOf(time, 2.6, 0.38)));
          // It searches for a moment before it finds the right one.
          const x = spotAt().x + 26 * (1 - overshoot(shareOf(time, 0.05, 0.5)));
          painter.faded(strength * 0.62, () => painter.stamp(shade, x - VIEW.width, -CEILING_HEIGHT));
          painter.faded(strength, () => painter.stamp(cone, x - VIEW.width, -CEILING_HEIGHT));
          listOf(9, (i) => {
            const share = (time * 0.55 + noiseAt(i, 2, 3)) % 1;
            const wide = isSmall ? 8 : 14;
            if (strength > 0.9) drawStar(painter, x + (noiseAt(i, 1, 3) - 0.5) * 2 * wide, y - 44 * share, share, i % 2 ? PALETTE.gold[4] : '#ffffff', 1.6);
          });
        },
        feel: (who, time) => {
          if (who.name === 'hen' && isSmall) return { isAway: isBetween(time, 0.1, 2.8) };
          if (who.name === on) return { lift: 2 * (arch(shareOf(time, 0.75, 0.26)) + 0.7 * arch(shareOf(time, 1.1, 0.22))), smiling: true, headDrop: on === 'speaker' ? 2.2 * arch(shareOf(time, 1.5, 0.7)) : -0.6 };
          return { headTurned: who.name === 'guard' && isBetween(time, 0.4, 2.2) };
        },
      };
    },

    // The light of the lighthouse goes through the hall, twice.
    beam(stage) {
      const layer = once('light beam', () => {
        const beam = new PixelLayer(90, VIEW.height + CEILING_HEIGHT);
        [[1, 0.13], [0.66, 0.17], [0.36, 0.22]].forEach(([share, light]) => {
          beam.context.fillStyle = `rgba(${LIGHT_COLOR}, ${light})`;
          for (let y = 0; y < beam.height; y += 1) {
            const half = Math.round((6 + (y / beam.height) * 24) * share);
            beam.context.fillRect(Math.round(58 - (y / beam.height) * 26) - half, y, half * 2, 1);
          }
        });
        return beam;
      });
      const xAt = (time) => {
        const round = time < 1.75 ? time : time - 1.75;
        return mix(-60, 268, smooth(clamp(round / 1.55, 0, 1)));
      };
      return {
        seconds: 3.4, needs: 3.1, still: 0.75, cues: [[0, 'shipbell', 0.3, 0], [0.2, 'whoosh', 0.16, -7], [1.9, 'whoosh', 0.16, -7]],
        draw(painter, time) {
          wholeHall(painter, `rgba(${NIGHT_COLOR}, ${0.42 * swell(time, 0, 3.35, 0.3)})`);
          painter.stamp(layer, xAt(time) - 45, -CEILING_HEIGHT);
        },
        feel: (who, time) => (Math.abs(xAt(time) - who.x) < 18 && time > 0.2 ? { eyesClosed: true, sink: 0.8 } : null),
      };
    },

    // ==== earth, water and wind

    quake(stage, { strength = 1, hops, sound: noise, isPurring }) {
      const isBand = noise === 'band';
      const bumps = hops ? listOf(hops, (i) => 0.08 + i * (isBand ? 0.5 : 0.62)) : [0.05];
      const length = hops ? bumps.at(-1) + 0.7 : isPurring ? 2.6 : 1.5;
      const dust = isPurring || isBand ? [] : listOf(Math.round(26 * strength) + 6, (i) => drifting(i % 3 ? 'sand' : 'chalk', i, 0.05 + (i % 9) * 0.09, { x: 8 + noiseAt(i, 1, 6) * 194, y: -5, floor: randomBetween(stage.lane.back, stage.lane.front) }));
      dust.forEach((crumb) => {
        crumb.drift.speed = randomBetween(70, 110);
        crumb.lands = crumb.start + (crumb.floor + 5) / crumb.drift.speed;
        crumb.gone = crumb.lands + 0.4;
      });
      const powerAt = (time) => {
        if (isPurring) return 0.3 * swell(time, 0, length, 0.3);
        if (!hops) return strength * (1 - shareOf(time, 0.05, 1.4)) * Math.min(1, time / 0.08);
        const last = bumps.findLast((at) => at <= time);
        return last === undefined ? 0 : strength * (1 - shareOf(time, last, 0.3));
      };
      const booms = isPurring ? listOf(3, (i) => [0.1 + i * 0.8, 'cat-happy', 0.3, -9]) : isBand ? bumps.flatMap((at, i) => [[at, 'log1', 0.4, -5], [at + 0.12, 'armour', 0.3, i], [at + 0.25, 'bell', 0.14, 6 + i]]) : bumps.map((at, i) => [at, 'treefall', Math.min(0.7, 0.36 + strength * 0.24), -6 + (i % 2)]);
      return {
        seconds: Math.max(length, ...dust.map(({ gone }) => gone + 0.25)), needs: length, still: null, cues: hops || isPurring ? booms : [...booms, [0.5, 'log2', 0.2, -6], [0.8, 'log1', 0.16, -8]],
        shake: (time) => { const power = powerAt(time); return [power * 0.8 * Math.sin(time * 47), power * 1.15 * Math.sin(time * 61 + 1)]; },
        draw(painter, time) {
          dust.forEach((crumb) => drawThing(painter, crumb, time));
          // Clouds of dust come out between the beams.
          if (dust.length) bumps.forEach((at, n) => listOf(7, (i) => {
            const age = (time - at - i * 0.04) / 0.9;
            if (age <= 0 || age >= 1) return;
            const radius = Math.max(1, Math.round((2 + (i % 3)) * strength * arch(Math.min(1, 0.25 + age * 0.75))));
            painter.stamp(puff('dust', radius), 14 + ((i * 31 + n * 17) % 186) - radius, -4 + 22 * age * age + 5 * age - radius);
          }));
        },
        feel(who, time) {
          if (isPurring) return { headDrop: 0.35 * Math.sin(time * 40), smiling: true };
          const last = bumps.findLast((at) => at <= time);
          if (last === undefined) return null;
          const isHeavy = who.name === 'king';
          const high = (isHeavy ? 2.4 : 5) * Math.min(1.3, 0.45 + strength * 0.6);
          const own = time - last - who.index * 0.05 - (who.name === 'guard' ? 0.04 : 0);
          return { lift: high * arch(shareOf(own, 0, 0.3)) + (hops ? 0 : high * 0.5 * arch(shareOf(own, 0.34, 0.22)) + high * 0.25 * arch(shareOf(own, 0.6, 0.18))), sink: 1.4 * arch(shareOf(own, 0.3, 0.14)), mouthOpen: !isBand && isBetween(own, 0, 0.8), headTurned: who.name === 'waiting' && own > 0.5 && own < 1.2, smiling: isBand };
        },
      };
    },

    // It rains outside, or right in the hall.
    rain(stage, { isInside, isShort }) {
      const seconds = isShort ? 1.9 : 2.9;
      const drops = listOf(isInside ? 84 : 120, (i) => ({ x: noiseAt(i, 1, 9) * 226, y: noiseAt(i, 2, 9), speed: 1.9 + noiseAt(i, 3, 9) * 0.7, floor: stage.lane.back + noiseAt(i, 4, 9) * (stage.lane.front - stage.lane.back) }));
      const paint = (painter, time, top, bottom, strength) => {
        const count = Math.round(drops.length * strength);
        drops.slice(0, count).forEach(({ x, y, speed, floor }, i) => {
          const share = (y + time * speed) % 1;
          const height = (isInside ? floor : bottom) - top;
          const px = x - share * 18;
          painter.rect(px, top + share * height, 1, 4, i % 3 ? PALETTE.blue[4] : '#ffffff');
          painter.rect(px - 0.5, top + share * height + 4, 1, 2, i % 3 ? PALETTE.blue[3] : PALETTE.blue[4]);
          if (isInside && share < 0.14 && time * speed + y > 1) { // the splash of the one before
            [-1, 1].forEach((side) => painter.rect(x - 18 + side * (1 + share * 16), floor - 3 * arch(share / 0.14), 1, 1, PALETTE.blue[4]));
          }
        });
      };
      return {
        seconds, needs: seconds - 0.2, still: seconds / 2, cues: [...listOf(isShort ? 5 : 9, (i) => [i * 0.28 + randomBetween(0, 0.12), 'bite', 0.13, 5 + (i % 4)]), [0, 'whoosh', 0.2, -6], [0.6, 'whoosh', 0.14, -7], ...(isInside ? [] : [[1.1, 'treefall', 0.22, -9]])],
        outside(painter, time) {
          const strength = swell(time, 0, seconds, 0.3);
          painter.rect(0, 11, VIEW.width, 62, `rgba(56, 58, 116, ${0.52 * strength})`);
          if (!isInside) paint(painter, time, 8, 76, strength);
        },
        draw: isInside ? (painter, time) => paint(painter, time, -CEILING_HEIGHT, 0, swell(time, 0, seconds, 0.3)) : undefined,
        feel: (who, time) => (isInside ? { sink: 1.8 * swell(time, 0.25 + who.index * 0.08, seconds - 0.1), eyesClosed: Math.sin(time * 4 + who.index * 2) > 0.1 && isBetween(time, 0.3, seconds - 0.2), headDrop: 0.8 * swell(time, 0.25, seconds - 0.1), lift: who.name === 'hen' ? 3 * Math.abs(Math.sin(time * 9)) : 0 } : inMood('wonder', 0.4)(who, time)),
      };
    },

    // Water up to the ankles, with a fish.
    flood(stage, { boats, count = 0, drains, isShallow, isBig }) {
      const seconds = 3.9;
      const level = (95 - stage.raise / 2) + (isShallow ? 3 : isBig ? -4 : 0);
      const levelAt = (time) => mix(FLOOR_END + 1, level, overshoot(shareOf(time, 0, 0.75)) * (1 - smooth(shareOf(time, drains ? 2.2 : 3.2, drains ? 1.1 : 0.65)))) + 0.7 * Math.sin(time * 2.1);
      const waveAt = (x, time) => Math.sin(x * 0.16 + time * 4.2) + 0.6 * Math.sin(x * 0.07 - time * 2.6) + (isBig ? -11 * Math.max(0, 1 - Math.abs(x - mix(stage.right + 30, stage.left - 40, shareOf(time, 0.7, 2.2))) / 26) ** 1.4 : 0);
      const fleet = boats ? listOf(count, (i) => ({ layer: BOATS[boats](), x: stage.right + 12 + i * Math.max(17, Math.min(26, 90 / count)), pace: 62 + count * 5, phase: i * 1.4, deep: 1 + ((i * 2) % 3) * 2 })).sort((a, b) => a.deep - b.deep) : [];
      const fish = !boats && !isShallow ? [{ at: 1.05, x: 104, side: -1 }, { at: 1.75, x: 74, side: -1 }] : boats === 'nutship' ? [] : [{ at: 1.3, x: 68, side: -1 }];
      const goldfish = HallProps.mirrored(picture('goldfish'));
      const JUMP = 0.72;
      return {
        seconds, needs: 3.4, still: 1.6, cues: [[0, 'row', 0.4, -4], [0.15, 'whoosh', 0.2, -8], ...(isBig ? [[0.8, 'whoosh', 0.4, -6], [1.7, 'catch', 0.4, -4]] : []), ...fish.flatMap(({ at }) => [[at, 'cast', 0.24, 4], [at + JUMP, 'catch', 0.34, 2]]), ...(boats ? [[0.5, boats === 'nutship' ? 'whistle' : 'shipbell', 0.24, boats === 'nutship' ? 8 : 5]] : []), ...(drains ? [[2.2, 'pouch', 0.4, -9], [2.7, 'frog-ask', 0.24, -8]] : [])],
        draw(painter, time) {
          const top = levelAt(time);
          if (top >= FLOOR_END) return;
          fish.forEach(({ at, x, side }) => {
            const age = time - at;
            if (isBetween(age, 0, JUMP)) {
              const share = age / JUMP;
              painter.stamp(goldfish, x + side * 34 * share - goldfish.width / 2, top - 27 * arch(share) - goldfish.height / 2);
            }
            [[0, x], [JUMP, x + side * 34]].forEach(([when, where]) => { if (isBetween(age - when, 0, 0.32)) drawSplash(painter, where, top, age - when, SPLASHES.white, 1.3); });
          });
          painter.rect(0, top + 1, VIEW.width, FLOOR_END - top, 'rgba(55, 118, 208, 0.62)');
          painter.rect(0, top + 6, VIEW.width, Math.max(0, FLOOR_END - top - 6), 'rgba(42, 60, 136, 0.34)');
          for (let x = 0; x < VIEW.width; x += 4) {
            const y = top + waveAt(x, time);
            if (y < top + 1) painter.rect(x, y, 4, top + 1 - y, 'rgba(55, 118, 208, 0.62)');
            painter.rect(x, y, 4, 1, '#d8f0ff');
            if ((x / 4 + Math.floor(time * 3)) % 9 === 0) painter.rect(x, top + 5 + (x % 3) * 3, 5, 1, PALETTE.blue[4]);
          }
          fleet.forEach(({ layer, x, pace, phase, deep }) => {
            const place = x - pace * Math.max(0, time - 0.35);
            if (place < stage.left - 20 || place > stage.right + 20) return;
            const y = Math.round(top + deep + waveAt(place, time) + Math.sin(time * 5 + phase) * 0.6);
            stampAt(painter, layer, place, y + 2);
            const wide = layer.width - 4;
            painter.rect(place - wide / 2, y, wide, 2, 'rgba(55, 118, 208, 0.62)');
            painter.rect(place - wide / 2 - 1, y, wide + 2, 1, '#d8f0ff');
            painter.rect(place + wide / 2 + 2, y + 1, 5, 1, PALETTE.blue[4]); // the wake
          });
          if (drains) {
            const share = shareOf(time, 1.9, 1.4);
            if (share > 0 && share < 1) listOf(12, (i) => { const angle = time * 9 + i * 0.52; const far = (14 - i) * (1 - share * 0.5); painter.rect(100 + Math.cos(angle) * far * 1.7, Math.max(top + 1, top + 4 + Math.sin(angle) * far * 0.36), 2, 1, '#ffffff'); });
          }
        },
        feel(who, time) {
          const top = levelAt(time);
          if (who.name === 'hen') return top < 105 ? { lift: Math.max(0, 107 - top - 3) + Math.sin(time * 5) * 0.7 } : null;
          if (who.name === 'king') return { headDrop: 1.2 * swell(time, 0.4, 2.6, 0.4) };
          const start = 0.3 + who.index * 0.1;
          return { lift: 3.4 * arch(shareOf(time, start, 0.26)) + 2.2 * arch(shareOf(time, start + 0.36, 0.22)) + (isBig ? 5 * swell(time, 0.7 + (200 - who.x) / 110, 1.5 + (200 - who.x) / 110, 0.25) : 0), mouthOpen: isBetween(time, start, start + 0.7), smiling: who.isGlad && time > 1 };
        },
      };
    },

    // Everything light flies past, beards too.
    wind(stage, { what = ['leaf'], strength = 'big', dust }) {
      const isBig = strength === 'big';
      const names = asList(what);
      const isDrawnBig = !['leaf', 'brownleaf', 'petal', 'dust'].includes(names[0]);
      const count = isDrawnBig ? 15 : isBig ? 30 : 16;
      const seconds = isBig ? 3 : 2.5;
      const pace = isBig ? 150 : 105;
      const things = listOf(count, (i) => {
        const name = names[i % names.length];
        return { frames: name === 'dust' ? [picture('dust')] : tilted(name), start: 0.1 + (i / count) * (seconds - 1.7) + randomBetween(0, 0.1), y: 12 + ((i * 37) % 88), pace: pace * randomBetween(0.8, 1.15), sway: randomBetween(3, 8), phase: i * 2.1, turn: randomBetween(4, 7), isLow: i % 4 === 3 };
      });
      const streaks = listOf(isBig ? 13 : 7, (i) => ({ start: (i / 13) * (seconds - 0.9), y: 6 + ((i * 29) % 96), long: 20 + ((i * 7) % 24), pace: pace * (1.7 + (i % 3) * 0.2) }));
      const powerAt = (time) => swell(time, 0.05, seconds - 0.1, 0.4) * (0.75 + 0.25 * Math.sin(time * 7));
      return {
        seconds, needs: seconds - 0.3, still: seconds * 0.4, cues: [[0, 'whoosh', 0.45, -5], [0.45, 'whoosh', 0.4, -8], [1, 'whoosh', 0.35, -6], [1.5, 'whoosh', 0.3, -9], [2, 'whoosh', 0.2, -7]].slice(0, isBig ? 5 : 3),
        draw(painter, time) {
          streaks.forEach(({ start, y, long, pace: own }) => {
            const age = time - start;
            const x = stage.right + 10 - age * own;
            if (age < 0 || x < stage.left - long) return;
            const curl = Math.round(1.6 * Math.sin(x * 0.05 + y));
            painter.rect(x, y + curl, long, 1, 'rgba(255, 255, 255, 0.85)');
            painter.rect(x + long, y + curl - 1, 6, 1, 'rgba(255, 255, 255, 0.5)');
          });
          if (dust) listOf(6, (i) => { const age = (time - 0.2 - i * 0.16) / 1.2; if (age <= 0 || age >= 1) return; const radius = 3 + (i % 3) * 2; painter.faded(0.75 * (1 - age), () => painter.stamp(puff('dust', radius), stage.right - age * 210 - radius, 24 + i * 12 - radius)); });
          things.forEach(({ frames, start, y, pace: own, sway, phase, turn, isLow }) => {
            const age = time - start;
            const x = stage.right + 8 - age * own;
            if (age < 0 || x < stage.left - 12) return;
            const high = isLow ? stage.lane.back - 4 * Math.abs(Math.sin(age * turn)) : y + sway * Math.sin(age * turn + phase);
            const frame = frames[Math.floor(age * 9 + phase) % frames.length];
            painter.stamp(frame, x - frame.width / 2, high - frame.height / 2);
          });
          // The beard of the king points to where the wind goes.
          const power = powerAt(time);
          if (power > 0.15) [0, 1, 2, 3].forEach((i) => { const long = (4 + (i % 2) * 2) * power; painter.rect(43 - Math.round(long), 53 + i * 2 + Math.round(Math.sin(time * 19 + i) * 0.8), Math.round(long) + 1, 2, PALETTE.brown[i % 2 ? 2 : 3]); });
        },
        feel(who, time) {
          const power = powerAt(time);
          return { headX: (who.name === 'king' ? -0.7 : -1.6) * power * (isBig ? 1 : 0.5), eyesClosed: power > 0.6 && Math.sin(time * 5 + who.index) > -0.2, sink: isBig ? 1.2 * power : 0, lift: who.name === 'hen' && isBig ? 3 * Math.abs(Math.sin(time * 8)) * power : 0 };
        },
      };
    },

    // ==== what somebody does

    // Rings of sound go through the hall, and hair and hats with them.
    shout(stage, { place = 'speaker', size, echo, sound: noise = 'voice', color, hop }) {
      const isBig = size !== 'small';
      const mouth = place === 'king' ? { x: 53, y: 51, side: 1 } : place === 'window' ? { x: 115, y: 50, side: -1 } : { x: stage.mouth.x, y: stage.mouth.y, side: -1 };
      const waves = [];
      const emit = (at, from, count, reach, light) => listOf(count, (i) => waves.push({ at: at + i * 0.16, ...from, reach, light }));
      emit(0.05, mouth, isBig ? 4 : 2, isBig ? 120 : 60, 1);
      if (echo) {
        emit(0.95, { x: 200, y: 40, side: -1 }, 2, 70, 0.7);
        emit(1.65, { x: 8, y: 34, side: 1 }, 2, 54, 0.45);
      }
      const seconds = echo ? 2.7 : isBig ? 1.9 : 1.3;
      const tones = color === 'gold' ? [PALETTE.gold[4], PALETTE.gold[3]] : ['#ffffff', PALETTE.blue[4]];
      const voice = place === 'king' ? 'king-yes' : null;
      const loud = isBig ? 0.55 : 0.32;
      const heard = {
        voice: voice ? [[0, voice, 0.7, -3], [0.1, 'treefall', 0.22, 0]] : [[0, 'launch', loud * 0.7, -2], [0.08, 'treefall', loud * 0.4, 5]], bell: [[0, 'bell', loud, 0], [0.32, 'bell', loud * 0.7, -2]], oom: [[0, 'cow-ask', loud, -9], [0.35, 'cow-ask', loud * 0.8, -5], [0.7, 'cow-ask', loud, -9]],
        drone: [[0, 'donkey-ask', loud * 0.8, -6], [0.5, 'goose-ask', loud * 0.6, -8]], fanfare: [[0, 'fanfare', loud, 0]], song: [[0, 'lute', loud, 3], [0.1, 'shimmer', loud * 0.5, 4]],
      }[noise];
      const answer = echo ? [[0.95, voice ?? heard[0][1], loud * 0.45, (heard[0][3] ?? 0) + 2], [1.65, voice ?? heard[0][1], loud * 0.22, (heard[0][3] ?? 0) + 4]] : [];
      return {
        seconds, needs: seconds - 0.1, still: 0.55, cues: [...heard, ...answer],
        shake: isBig ? (time) => [0, 0.55 * Math.sin(time * 52) * (1 - shareOf(time, 0.05, 0.6))] : null,
        draw(painter, time) {
          waves.forEach(({ at, x, y, side, reach, light }, n) => {
            const share = (time - at) / 0.75;
            if (share <= 0 || share >= 1) return;
            const radius = 5 + reach * share * (1.4 - 0.4 * share);
            const dots = Math.min(34, Math.round(6 + radius * 0.5));
            painter.faded(light * (1 - share ** 2) * 0.85, () => listOf(dots, (i) => {
              const angle = (i / (dots - 1) - 0.5) * 1.9;
              const size = radius < 40 ? 1 : 2;
              painter.rect(x + side * Math.cos(angle) * radius, y + Math.sin(angle) * radius * 0.8, size, size, tones[(n + i) % 7 === 0 ? 1 : n % 2]);
            }));
          });
        },
        feel(who, time) {
          if (who.name === place) return { mouthOpen: isBetween(time, 0, echo ? 0.7 : 0.9), headDrop: -1.4 * swell(time, 0, 0.8, 0.12), sink: place === 'king' ? -0.8 * swell(time, 0, 0.7, 0.12) : 0 };
          const arrives = 0.05 + Math.abs(who.x - mouth.x) / 200;
          const shaken = swell(time, arrives, arrives + (isBig ? 0.8 : 0.35), 0.1);
          return { headX: (isBig ? 0.8 : 0.4) * Math.sin(time * 34) * shaken, eyesClosed: isBig && shaken > 0.5, lift: hop ? 5 * arch(shareOf(time, arrives + 0.05, 0.28)) + 2 * arch(shareOf(time, arrives + 0.4, 0.2)) : who.name === 'hen' ? 5 * arch(shareOf(time, arrives, 0.28)) : 0, smiling: echo && time > 1.2 };
        },
      };
    },

    // A... aa... ACHOO! "what" comes out: fire, flour or pepper. "right" is somebody who stands outside the hall.
    sneeze(stage, { who: name = 'speaker', what }) {
      const at = name === 'right' ? 0.75 : 1.35;
      const spot = name === 'king' ? { x: 55, y: 50, side: 1 } : name === 'right' ? { x: Math.min(stage.right, 206), y: 74, side: -1 } : { x: stage.mouth.x, y: stage.mouth.y, side: -1 };
      const isFire = what === 'fire';
      const reach = isFire ? 74 : name === 'king' ? 52 : 46;
      const colors = isFire ? ['gold', 'gold', 'gold', 'smoke'] : what === 'flour' ? ['flour'] : what === 'pepper' ? ['pepper', 'dust'] : ['water'];
      const puffs = listOf(isFire ? 30 : what ? 20 : 9, (i) => ({ color: colors[i % colors.length], start: at + (i % 10) * 0.028, length: (isFire ? 0.55 : 0.9) * randomBetween(0.8, 1.3), far: reach * randomBetween(0.35, 1), angle: (noiseAt(i, 2, 4) - 0.5) * (isFire ? 0.5 : 0.95), size: isFire ? 6 : 5 }));
      const drops = listOf(isFire ? 20 : 14, (i) => ({ far: reach * (0.5 + noiseAt(i, 1, 7) * 0.8), angle: (noiseAt(i, 5, 7) - 0.5) * 1.1, start: at + (i % 5) * 0.02 }));
      const papers = listOf(isFire ? 0 : 5, (i) => drifting('feather', i, at + 0.05, { x: spot.x + spot.side * (14 + i * 8), y: spot.y - 6 - (i % 3) * 8, floor: stage.lane.back + i, wind: spot.side * randomBetween(16, 40) }));
      papers.forEach((paper) => { paper.gone = at + 1.3; });
      const seconds = at + 1.75;
      const tone = name === 'king' ? -4 : name === 'right' ? -7 : 0;
      const peak = 1.36 / 2 ** (tone / 12); // the moment of the ACHOO in the sound
      return {
        seconds, needs: seconds - 0.3, still: at + 0.25, cues: [[at - peak, 'sneeze', name === 'right' ? 0.6 : 0.5, tone], ...(isFire ? [[at, 'burnt', 0.5, -4], [at + 0.05, 'whoosh', 0.5, -4]] : [[at, 'whoosh', 0.3, 0]]), ...(name === 'king' ? [[at + 0.42, 'coin2', 0.2, -3]] : [])],
        shake: (time) => [0, 0.7 * Math.sin((time - at) * 50) * (time > at ? 1 - shareOf(time, at, 0.35) : 0)],
        draw(painter, time) {
          if (isFire) {
            const light = swell(time, at, at + 0.75, 0.14);
            if (light > 0) wholeHall(painter, `rgba(255, 150, 60, ${0.2 * light})`);
          }
          puffs.forEach(({ color, start, length, far, angle, size }, i) => {
            const share = (time - start) / length;
            if (share <= 0 || share >= 1) return;
            const way = far * slowDown(share);
            const radius = Math.max(1, Math.round(size * (share < 0.3 ? 0.5 + share * 1.7 : 1 - (share - 0.3) * 1.1)));
            const layer = isFire && color !== 'smoke' ? flameOf(radius, share < 0.3 ? 0 : share < 0.62 ? 1 : 2) : puff(color, radius);
            painter.stamp(layer, spot.x + spot.side * Math.cos(angle) * way - radius, spot.y + Math.sin(angle) * way - (isFire ? 9 : 5) * share - radius + (i % 3));
          });
          drops.forEach(({ far, angle, start }, i) => {
            const share = (time - start) / 0.6;
            if (share <= 0 || share >= 1) return;
            painter.rect(spot.x + spot.side * Math.cos(angle) * far * slowDown(share), spot.y + Math.sin(angle) * far * share + 18 * share * share, 1, 1, isFire ? PALETTE.orange[i % 2 ? 4 : 3] : '#ffffff');
          });
          papers.forEach((paper) => drawThing(painter, paper, time));
        },
        feel(who, time) {
          if (who.name === name && who.index === 0) return sneezing(time, at);
          if (time < at) return null;
          const near = who.name === 'king' ? 0.7 : 1;
          return { sink: 2 * near * swell(time, at + 0.02, at + 0.8, 0.12), headX: spot.side * 1.6 * near * swell(time, at, at + 0.7, 0.14), eyesClosed: isBetween(time, at, at + 0.75), mouthOpen: isBetween(time, at + 0.8, at + 1.2), lift: who.name === 'hen' ? 7 * arch(shareOf(time, at, 0.34)) : 0 };
        },
      };
    },

    // Eyes close, heads sink, and then somebody wakes up with a start.
    sleep(stage, { who = ['king', 'speaker', 'guard', 'hen', 'waiting'] }) {
      const seconds = 3.3;
      const wakes = 2.75;
      const sleepers = stage.heads.filter(({ name }) => who.includes(name));
      const letters = sleepers.flatMap(({ name, index, x, y }) => listOf(name === 'king' || sleepers.length < 3 ? 5 : 3, (i) => ({ x: x + (name === 'king' ? 5 : 3), y: y + 2, start: 0.55 + index * 0.18 + i * (sleepers.length < 3 ? 0.38 : 0.6), side: name === 'guard' || name === 'king' ? 1 : -1 })));
      return {
        seconds, needs: seconds - 0.2, still: 1.6, cues: [[0.1, 'hush', 0.2, -3], [0.7, 'pig-ask', 0.2, -8], [1.7, 'pig-ask', 0.18, -9], [wakes, 'bell', 0.24, 5]],
        draw(painter, time) {
          const tired = swell(time, 0.2, wakes, 0.5);
          if (sleepers.length > 2) wholeHall(painter, `rgba(${NIGHT_COLOR}, ${0.26 * tired})`);
          letters.forEach(({ x, y, start, side }) => {
            const share = (time - start) / 1.35;
            if (share <= 0 || share >= 1 || time > wakes) return;
            stampAt(painter, HallProps.letterZ(Math.min(2, Math.floor(share * 3.4))), x + side * (3 + 9 * share) + 2.2 * Math.sin(share * 9), y - 17 * share);
          });
          if (time > wakes) sleepers.forEach(({ x, y }) => { const age = time - wakes; if (age < 0.4) [-1, 0, 1].forEach((side) => painter.rect(x + side * (4 + age * 5) - 0.5, y - 3 - age * 8 + Math.abs(side) * 2, 1, 3, '#ffffff')); });
        },
        feel(who_, time) {
          if (!who.includes(who_.name)) return who_.name === 'king' ? null : { headTurned: isBetween(time, 0.8, 2.6), smiling: true };
          const start = 0.15 + who_.index * 0.18 + { king: 0, guard: 0.3, speaker: 0.12, hen: 0.2, waiting: 0.24 }[who_.name];
          const deep = smooth(shareOf(time, start, 0.55)) * (time < wakes ? 1 : 0);
          const breath = Math.sin(time * 3.4 + who_.index) * 0.5;
          const isKing = who_.name === 'king';
          return { eyesClosed: deep > 0.35, headDrop: deep * ((isKing ? 2.6 : 2) + breath * 0.8), sink: deep * (1 + breath * 0.5), lift: (isKing ? 2 : 4) * arch(shareOf(time, wakes + 0.02 + who_.index * 0.05, 0.26)), mouthOpen: !isKing && isBetween(time, wakes, wakes + 0.4) };
        },
      };
    },

    // Everybody moves in one rhythm.
    dance(stage, { step = 'hop' }) {
      const isHop = step === 'hop';
      const beat = isHop ? 0.36 : 0.62;
      const seconds = isHop ? 3.4 : 3.7;
      const notes = listOf(7, (i) => ({ start: 0.2 + i * 0.36, x: Math.max(stage.left + 8, 22) + ((i * 53) % 150), y: 92, i }));
      const xOf = (time, sway) => Math.sin((time / beat) * Math.PI) * sway;
      return {
        seconds, needs: seconds - 0.2, still: 0.6, cues: [[0, 'lute', 0.5, isHop ? 4 : -2], ...listOf(isHop ? 8 : 5, (i) => [i * beat + beat * 0.95, isHop ? 'hop' : 'step1', isHop ? 0.2 : 0.18, isHop ? (i % 2) * 3 : i % 3 ? 4 : -2])],
        draw(painter, time) {
          notes.forEach(({ start, x, y, i }) => {
            const share = (time - start) / 1.5;
            if (share <= 0 || share >= 1) return;
            stampAt(painter, HallProps.note(i), x + 4 * Math.sin(share * 9 + i), y - 40 * share - 2 * Math.abs(Math.sin(time * 8)));
          });
        },
        feel(who, time) {
          const strength = swell(time, 0.05, seconds - 0.1, 0.25);
          const isOdd = (who.index + (who.name === 'waiting' ? 1 : 0)) % 2;
          if (isHop) {
            const share = (time / beat + isOdd * 0.5) % 1;
            const height = who.name === 'king' ? 2 : who.name === 'hen' ? 4 : 5.5;
            return { lift: height * arch(Math.min(1, share / 0.8)) * strength, sink: 1.5 * arch(shareOf(share, 0.8, 0.2)) * strength, headX: xOf(time, 0.8) * strength, smiling: true };
          }
          const round = time / (beat * 3) + isOdd * 0.5;
          return { headX: 2.2 * Math.sin(round * TAU) * strength, sink: 1.1 * Math.abs(Math.sin((time / beat) * Math.PI)) * strength, headDrop: 0.5 * Math.cos(round * TAU) * strength, eyesClosed: who.name === 'king', smiling: true };
        },
      };
    },

    // ==== small wonders

    // For a moment the king is as big as a mouse, and a moth asks him to dance.
    tiny() {
      const seconds = 3.8;
      const back = 3.2;
      const small = layerFrom(['..g.g.g..', '..ggggg..', '.hSSSSSh.', '.hSESESh.', '.hHHrHHh.', '.WhHHHhW.', 'rrWhHhWrr', 'SrrPPPrrS', '.rrPPPrr.', '.WWWWWWW.', '..KK.KK..'], { ...C, S: PALETTE.skin[3], h: PALETTE.brown[2], H: PALETTE.brown[3], P: PALETTE.white[3], K: PALETTE.brown[2], r: PALETTE.red[2] });
      const moth = HallProps.flier('moth');
      const seat = 66;
      const placeAt = (time) => {
        const turning = shareOf(time, 1.25, 1.75);
        return { x: KING.x + 1 + 7 * Math.sin(turning * TAU * 1.5) * swell(time, 1.2, 3.05, 0.2), lift: 4 * arch(shareOf(time, 0.5, 0.26)) + 3 * arch(shareOf(time, 0.85, 0.22)) + (turning > 0 && turning < 1 ? 3 * Math.abs(Math.sin(turning * TAU * 2.5)) : 0), turning };
      };
      return {
        seconds, needs: 3.7, still: 1.6, cues: [[0, 'housepop', 0.5, -4], [0.05, 'shimmer', 0.4, 5], [0.5, 'king-yes', 0.24, 12], [1.25, 'lute', 0.3, 9], [back, 'housepop', 0.5, 2]],
        draw(painter, time) {
          if (isBetween(time, 0.1, back + 0.08)) {
            const { x, lift, turning } = placeAt(time);
            painter.rect(x - 4, seat - 1, 8, 1, SHADOW);
            const isFlipped = turning > 0 && turning < 1 && Math.sin(turning * TAU * 1.5) < 0;
            const frame = isFlipped ? once('tiny king turned', () => HallProps.mirrored(small)) : small;
            stampAt(painter, frame, x, seat + 1 - lift);
            const here = smooth(shareOf(time, 0.7, 0.6)) * (1 - smooth(shareOf(time, back - 0.35, 0.4)));
            const mothX = mix(96, x + (isFlipped ? -8 : 8), here);
            const wings = moth.right[Math.floor(time * 9) % 2];
            if (time > 0.7) stampAt(painter, wings, mothX, seat - 5 - lift * 0.7 - 16 * (1 - here) + Math.sin(time * 9));
          }
          [0, back].forEach((at) => drawPuffs(painter, KING.x + 2, 58, time - at, 'purple', 2.1));
        },
        feel: (who, time) => {
          if (who.name === 'king') return { isAway: isBetween(time, 0.1, back + 0.1), lift: 2 * arch(shareOf(time, back + 0.12, 0.25)) };
          return together(inMood('fright', 0.1), (someone, now) => ({ headDrop: 1.2 * swell(now, 1, back, 0.3) }))(who, time);
        },
      };
    },

    // A pot for every head.
    wear(stage, { what = 'pot' }) {
      const layer = picture(what);
      const { bounce } = behaviourOf(what);
      const heads = stage.heads.map(({ name, index, x, y }, i) => ({ name, index, x: x + (name === 'king' ? 0 : 1), y: y + (name === 'king' ? 5 : 6), at: 0.4 + ((i * 3) % 5) * 0.13, goes: 2.55 + ((i * 2) % 5) * 0.06 }));
      return {
        seconds: 3.4, needs: 3.1, still: 1.6, cues: heads.map(({ at }, i) => [at, 'armour', 0.34, i * 2 - 3]).concat([[2.6, 'pouch', 0.3, 0]]),
        draw(painter, time) {
          heads.forEach(({ x, y, at, goes }) => {
            const falling = shareOf(time, at - 0.36, 0.36);
            if (falling <= 0) return;
            const settle = time > at ? 3 * bounce * arch(shareOf(time, at, 0.2)) : 0;
            const leaving = shareOf(time, goes, 0.5);
            const bottom = mix(-8, y, falling * falling) - settle - 70 * leaving * leaving - 3 * arch(shareOf(time, goes - 0.15, 0.15));
            if (leaving < 1) stampAt(painter, layer, x + 9 * leaving, bottom + 1.4 * arch(shareOf(time, at, 0.16)));
            if (isBetween(time, at, at + 0.22)) [-1, 1].forEach((side) => painter.rect(x + side * (7 + (time - at) * 22), y - 6, 2, 1, '#ffffff'));
          });
        },
        feel(who, time) {
          const own = heads.find(({ name, index }) => name === who.name && index === who.index);
          if (!own) return null;
          return { headDrop: 1.4 * arch(shareOf(time, own.at, 0.16)), sink: 1.2 * arch(shareOf(time, own.at, 0.2)), eyesClosed: isBetween(time, own.at - 0.08, own.at + 0.3), smiling: time > own.at + 0.5, lift: who.name === 'king' ? 0 : 1.5 * arch(shareOf(time, 1.8 + who.index * 0.1, 0.24)) };
        },
      };
    },

    // A rope from the ceiling, and something or somebody on it swings through the hall.
    rope(stage, { what = 'sack' }) {
      const isSomebody = Boolean(HallProps.PEOPLE[what]);
      const layer = isSomebody ? HallProps.runner(what, true).frames[1] : sackLayer();
      const pivot = { x: 104, y: -26 };
      const long = isSomebody ? 92 : 98;
      const seconds = 3.5;
      const swingAt = (time) => 0.74 * Math.cos((time / 1.18) * Math.PI) * (1 - 0.22 * shareOf(time, 0, 2.4));
      return {
        seconds, needs: 3.2, still: 0.5, cues: [[0, 'whoosh', 0.3, -4], [0.1, 'mill', 0.24, -3], [1.18, 'whoosh', 0.3, -2], [1.3, 'mill', 0.2, -1], [2.36, 'whoosh', 0.24, 0], [2.6, 'mill', 0.24, 3]],
        draw(painter, time) {
          const angle = swingAt(time);
          const drop = smooth(shareOf(time, 0, 0.3)) * (1 - smooth(shareOf(time, 2.5, 0.9)) * 1.05);
          const length = mix(20, long, drop);
          const x = pivot.x + Math.sin(angle) * length;
          const y = pivot.y + Math.cos(angle) * length;
          drawLine(painter, pivot.x, pivot.y, x, y, PALETTE.wood[1], 2);
          drawLine(painter, pivot.x, pivot.y, x, y, PALETTE.plaster[1], 1);
          painter.rect(x - 7, stage.lane.back - 1, 14, 1, SHADOW);
          stampAt(painter, layer, x + 1, y + layer.height - 4);
        },
        feel(who, time) {
          const angle = swingAt(time);
          const x = pivot.x + Math.sin(angle) * long;
          const near = smooth(Math.max(0, 1 - Math.abs(x - who.x) / 20));
          return { sink: (who.name === 'king' ? 1 : 2.6) * near, headDrop: 1.4 * near, eyesClosed: near > 0.6, headTurned: who.name !== 'speaker' && time > 0.3 && time < 2.4 && near < 0.2, headX: who.name === 'king' ? -1.2 * Math.sin(angle) : 0 };
        },
      };
    },

    // A small cloud of its own. "over" is where it stays, "what" it does there.
    puffCloud(stage, { over = 'king', what = 'rain' }) {
      const target = { king: { x: 53, y: 34 }, speaker: { x: stage.hands.x - 15, y: stage.top + 9 }, hall: { x: 92, y: 74 } }[over];
      const seconds = what === 'away' ? 3.2 : 3.5;
      const comes = what === 'away' ? { x: stage.hands.x, y: stage.hands.y - 2 } : what === 'step' ? { x: stage.hands.x - 4, y: 88 } : { x: target.x + 58, y: target.y - 12 };
      const color = what === 'thunder' || what === 'rain' ? 'grey' : 'steam';
      const placeAt = (time) => {
        const share = smooth(shareOf(time, 0, 0.75));
        if (what === 'away') { // up, over a chimney that is not there, and out of the hall
          const own = shareOf(time, 0.2, 2.9);
          return { x: mix(comes.x, stage.left + 18, own ** 1.3) + 3 * Math.sin(time * 4), y: comes.y - 74 * smooth(own) - 7 * arch(shareOf(own, 0.25, 0.3)) };
        }
        if (what === 'step') { // one whole step high, and it trembles
          const steps = 11 * smooth(shareOf(time, 0.6, 0.45)) + 0.9 * Math.sin(time * 36) * swell(time, 1, 2.3, 0.2);
          return { x: mix(comes.x, target.x, share), y: comes.y - steps + 11 * smooth(shareOf(time, 2.6, 0.5)) };
        }
        return { x: mix(comes.x, target.x, share) + Math.sin(time * 2.2), y: mix(comes.y, target.y, share) + Math.sin(time * 3) * 0.6 - 30 * smooth(shareOf(time, seconds - 0.5, 0.5)) };
      };
      const shoe = { x: 49, y: 77 };
      const flakes = listOf(what === 'snow' ? 26 : 0, (i) => ({ start: 0.75 + i * 0.075, x: 46 + ((i * 5) % 7) }));
      const bangs = [1.25];
      return {
        seconds, needs: 3.1, still: 1.6,
        cues: { snow: [[0, 'whoosh', 0.14, 5], [0.8, 'shimmer', 0.24, 6]], rain: [[0, 'whoosh', 0.2, -3], ...listOf(7, (i) => [0.85 + i * 0.27, 'bite', 0.16, 5 + (i % 4)])], thunder: [[0, 'whoosh', 0.2, 2], [1.25, 'treefall', 0.26, 9], [1.6, 'heart', 0.2, 0]], step: [[0.6, 'hop', 0.2, 4], [1.2, 'mouse-ask', 0.24, -2], [2.6, 'heart', 0.2, 4]], away: [[0.1, 'whoosh', 0.2, 2], [1, 'whoosh', 0.16, 5], [1.5, 'shimmer', 0.26, 2]] }[what],
        draw(painter, time) {
          const { x, y } = placeAt(time);
          if (what === 'snow') {
            flakes.forEach(({ start, x: own }, i) => {
              const share = (time - start) / 0.85;
              if (share > 0 && share < 1) painter.rect(own + Math.sin(share * 7 + i) * 1.4, mix(y + 3, shoe.y - 1, share), 1, 1, '#ffffff');
            });
            const deep = shareOf(time, 1.5, 1.4) * (1 - shareOf(time, seconds - 0.2, 0.2));
            if (deep > 0) {
              painter.rect(shoe.x - 4, shoe.y - 1 - Math.round(2 * deep), 7, 1 + Math.round(2 * deep), '#ffffff');
              painter.rect(shoe.x - 3, shoe.y - 2 - Math.round(2 * deep), 4, 1, '#ffffff');
              painter.rect(shoe.x - 4, shoe.y, 7, 1, PALETTE.blue[4]);
            }
          }
          if (what === 'rain') {
            listOf(16, (i) => {
              const share = (time * 2.1 + noiseAt(i, 1, 2)) % 1;
              if (time > 0.8 && time < seconds - 0.45) painter.rect(x - 11 + ((i * 7) % 23), mix(y + 4, 76, share), 1, 3, i % 3 ? PALETTE.blue[4] : '#ffffff');
            });
          }
          bangs.forEach((at) => {
            if (what !== 'thunder' || !isBetween(time, at, at + 0.28)) return;
            [[0, 4, 3, 8], [3, 8, -1, 10], [-1, 10, 2, 15]].forEach(([x0, y0, x1, y1]) => drawLine(painter, x + x0, y + y0, x + x1, y + y1, PALETTE.gold[4], 2));
          });
          stampCloud(painter, x, y, color, what === 'thunder' ? 1 + 0.16 * arch(shareOf(time, 1.12, 0.3)) : 1);
          if (what === 'step' || what === 'away') { // this one has a face
            const isBrave = what === 'away' || time > 1.4;
            [-4, 2].forEach((dx) => { painter.rect(x + dx, y - 1, 2, isBrave ? 2 : 1, OUTLINE); });
            painter.rect(x - 2, y + 2, isBrave ? 3 : 2, 1, isBrave ? PALETTE.red[2] : OUTLINE);
          }
        },
        feel(who, time) {
          if (what === 'thunder') return who.name === 'speaker' ? { lift: 3 * arch(shareOf(time, 1.28, 0.26)), eyesClosed: isBetween(time, 1.25, 1.5), smiling: time > 1.6 } : inMood('joy', 1.5)(who, time);
          if (who.name === over && what === 'rain') return { sink: 1.6 * swell(time, 0.9, 3), headDrop: 1 * swell(time, 0.9, 3), eyesClosed: isBetween(time, 0.95, 2.9) };
          if (who.name === 'king' && what === 'snow') return { headDrop: 2.2 * swell(time, 1, 2.9, 0.4), eyesClosed: false };
          return inMood('wonder', 0.4)(who, time);
        },
      };
    },

    // The end of a rainbow stands in the hall. It is a good slide, too.
    rainbow(stage, { socks, slide }) {
      const layer = drawRainbow();
      const { x: middleX, y: middleY, radius } = BOW;
      const seconds = 3.9;
      const pointAt = (angle, far = radius) => ({ x: middleX + Math.cos(angle) * far, y: middleY + Math.sin(angle) * far });
      const TOP = Math.PI * 1.44;
      const riders = slide === 'king' ? [{ at: 0.55, isKing: true }] : slide === 'children' ? ['girl', 'boy', 'child', 'girl', 'drummer'].map((name, i) => ({ at: 0.5 + i * 0.48, frame: HallProps.runner(name, true).frames[3] })) : slide === 'clouds' ? listOf(5, (i) => ({ at: 0.5 + i * 0.46, isCloud: true })) : [];
      const SLIDING = 0.85;
      const landings = riders.map(({ at }) => at + SLIDING);
      const washing = socks ? ['redsock', 'goldsock', 'bluesock', 'greensock', 'redsock'].map((name, i) => ({ frames: tilted(name), angle: Math.PI * (1.02 + i * 0.045), at: 0.75 + i * 0.16, phase: i * 1.7 })) : [];
      const boing = (time) => (!slide && !socks ? 6 * Math.sin(time * 15) * Math.exp(-time * 2.2) : 0);
      const king = slide === 'king';
      return {
        seconds, needs: 3.6, still: 1.5,
        cues: [[0, 'shimmer', 0.4, 2], ...(king ? [[0.05, 'housepop', 0.4, 0], [0.55, 'whistle', 0.3, 3], [1.4, 'catch', 0.6, -2], [1.7, 'duck-happy', 0.4, 0]] : []), ...(!king ? riders.flatMap(({ at, isCloud }, i) => [[at, 'whoosh', 0.2, 2 + i], [at + SLIDING, isCloud ? 'heart' : 'hop', 0.28, i * 2]]) : []), ...washing.map(({ at }, i) => [at, 'pair', 0.2, i * 2]), ...(!slide && !socks ? [[0.05, 'cast', 0.5, -8], [0.4, 'hop', 0.24, -6]] : [])],
        floor(painter, time) {
          const strength = swell(time, 0, seconds, 0.35);
          if (strength <= 0) return;
          const grown = smooth(shareOf(time, 0, 0.5));
          painter.faded(0.9 * strength, () => painter.within(0, middleY - (radius + 8) * grown, VIEW.width, VIEW.height, () => painter.stamp(layer, middleX - radius - 7 + boing(time), middleY - layer.height + 1 + boing(time + 0.2) * 0.5)));
        },
        draw(painter, time) {
          washing.forEach(({ frames, angle, at, phase }) => {
            if (time < at || time > seconds - 0.3) return;
            const { y } = pointAt(angle, radius + 7);
            const x = middleX - Math.sqrt((radius + 7) ** 2 - Math.min(middleY - y - 9, radius) ** 2) - 4; // on the outside, where nobody stands
            const swing = Math.sin(time * 5 + phase) * (time - at < 0.9 ? 1 : 0.5);
            const frame = frames[swing > 0.3 ? 2 : swing < -0.3 ? 0 : 1];
            const fresh = 4 * (1 - overshoot(shareOf(time, at, 0.3)));
            painter.stamp(frame, x - frame.width / 2 + swing, y + 1 - fresh);
            painter.rect(x, y, 1, 3, PALETTE.wood[3]);
          });
          riders.forEach(({ at, frame, isKing, isCloud }, i) => {
            const share = (time - at) / SLIDING;
            if (share <= 0) return;
            const foot = pointAt(Math.PI, radius + 2);
            const after = time - at - SLIDING;
            let place = pointAt(mix(TOP, Math.PI, Math.min(1, share) ** 1.7), radius + 3);
            if (after > 0) place = isKing ? { x: foot.x - 5, y: stage.lane.back + 2 - 6 * arch(shareOf(after, 0, 0.3)) } : { x: foot.x - 60 * after, y: stage.lane.back + 1 - (isCloud ? 9 : 9 * Math.abs(Math.sin(after * 8))) };
            if (!isKing && place.x < stage.left - 10) return;
            if (isCloud) return stampCloud(painter, place.x, place.y - 6, 'steam', 0.7 + (i % 2) * 0.15);
            if (!isKing) return stampAt(painter, frame, place.x, place.y + 1);
            if (time > seconds - 0.35) return drawPuffs(painter, place.x, place.y - 14, time - seconds + 0.35, 'purple', 1.4);
            const { head, body } = kingSprite(after < 0.4 && share > 0.1 && share < 1, stage.game.room.levels.gold);
            painter.stamp(body, place.x - 10, place.y - 31);
            painter.stamp(head, place.x - 10, place.y - 31 - (after < 0 ? 1 : 2 * arch(shareOf(after, 0.1, 0.3))));
            if (after < 0) return undefined;
            const water = stage.lane.back + 5;
            [30, 38, 40, 36, 26].forEach((wide, row) => painter.rect(place.x - wide / 2, water + row, wide, 1, row < 4 ? PALETTE.blue[3] : PALETTE.blue[2]));
            [[-13, 1, 9], [3, 0, 8], [-4, 3, 12]].forEach(([dx, dy, wide]) => painter.rect(place.x + dx + Math.sin(time * 5 + dy), water + dy, wide, 1, '#d8f0ff'));
            if (after < 0.5) [-9, 0, 9].forEach((dx) => drawSplash(painter, place.x + dx, water + 1, Math.max(0, after * 0.64), SPLASHES.white, 2.4));
            const duck = HallProps.runner('duck', false).frames[0];
            return stampAt(painter, duck, place.x - 26 + 8 * smooth(shareOf(after, 0.3, 0.6)), water + 4 + Math.sin(time * 5) * 0.7);
          });
          if (king) drawPuffs(painter, KING.x + 2, 58, time, 'purple', 2);
          if (king && time > seconds - 0.3) drawPuffs(painter, KING.x + 2, 58, time - seconds + 0.3, 'purple', 2);
          listOf(8, (i) => { const { x, y } = pointAt(Math.PI * (1.02 + i * 0.055), radius - 3 + (i % 3) * 4); drawStar(painter, x, y, (time * 0.9 + i * 0.37) % 1, '#ffffff', 2); });
        },
        feel: together(inMood('wonder', 0.25), (who, time) => {
          if (king && who.name === 'king') return { isAway: isBetween(time, 0.1, seconds - 0.2) };
          const landed = landings.findLast((at) => at <= time);
          return king && landed && who.name !== 'king' ? { lift: 2.4 * arch(shareOf(time, landed, 0.26)), eyesClosed: isBetween(time, landed, landed + 0.3) } : null;
        }),
      };
    },
  });

  // ---- drawings
  // Fire in three ages, from white to red.
  const flameOf = (radius, age) => once(`flame ${radius} ${age}`, () => {
    const layer = new PixelLayer(radius * 2 + 1, radius * 2 + 1);
    const [dark, middle, light] = [[PALETTE.orange[4], PALETTE.gold[4], '#ffffff'], [PALETTE.orange[2], PALETTE.orange[3], PALETTE.gold[4]], [PALETTE.red[1], PALETTE.red[3], PALETTE.orange[3]]][age];
    for (let y = -radius; y <= radius; y += 1) {
      for (let x = -radius; x <= radius; x += 1) {
        const far = Math.sqrt(x * x + y * y) / (radius + 0.35);
        if (far <= 1) layer.dot(radius + x, radius + y, far < 0.45 ? light : far < 0.8 ? middle : dark);
      }
    }
    return layer;
  });

  // The light on one spot, and the shade around it. Both are twice as wide as the hall, so the spot can go everywhere.
  const spotLayers = (y, half) => once(`spot ${y} ${half}`, () => {
    const width = VIEW.width * 2;
    const height = VIEW.height + CEILING_HEIGHT;
    const floor = y + CEILING_HEIGHT;
    const shade = new PixelLayer(width, height);
    const cone = new PixelLayer(width, height);
    shade.rect(0, 0, width, height, `rgb(${NIGHT_COLOR})`);
    const rowsOf = (reach, paint) => {
      for (let row = 0; row < floor; row += 1) paint(VIEW.width - Math.round(reach * (0.4 + 0.6 * (row / floor))), row, Math.round(reach * (0.4 + 0.6 * (row / floor))) * 2);
      for (let row = 0; row <= 4; row += 1) {
        const wide = Math.round((reach + 2) * Math.sqrt(1 - (row / 5) ** 2));
        paint(VIEW.width - wide, floor + row, wide * 2);
      }
    };
    rowsOf(half, (x, row, wide) => shade.context.clearRect(x, row, wide, 1));
    [[1, 0.1], [0.72, 0.1]].forEach(([share, light]) => rowsOf(half * share, (x, row, wide) => cone.rect(x, row, wide, 1, `rgba(${LIGHT_COLOR}, ${light})`)));
    return { cone, shade };
  });

  const CLOUD_PUFFS = [[-9, 1, 4], [9, 1, 4], [-4, -2, 5], [4, -3, 6], [0, 2, 5]];
  function stampCloud(painter, x, y, color, size = 1) {
    CLOUD_PUFFS.forEach(([dx, dy, radius]) => {
      const own = Math.max(1, Math.round(radius * size));
      painter.stamp(puff(color, own), x + dx * size - own, y + dy * size - own);
    });
  }

  const sackLayer = () => once('rope sack', () => layerFrom(['......uu......', '.....u..u.....', '....yuuuuy....', '...tTttttttu..', '..tTTttttttuu.', '.tTTttttttttuu', '.tTtttttttttuu', '.tTtttgggtttuu', '.tttttgtgtttuu', '.tttttgggttuuu', '.uttttttttuuuu', '..uuttttuuuuu.', '....uuuuuu....']));

  const BOATS = {
    nutship: () => once('nutship', () => layerFrom(['......uW....', '......uWW...', '......uWWW..', '.jj...uWWWW.', 'jssj..uWWW..', '.sEss.u.....', 'uTssTtTtTtTu', '.uTttTttTtu.', '..uuuuuuuu..'])),
    paperboat: () => once('paperboat', () => layerFrom(['........r.......', '........rrr.....', '.......WWr......', '......WWWw......', '.....WWWWww.....', 'W...WWWWWwww...w', 'WWWWWWWWWwwwwwww', '.WWWWWWWWwwwwww.', '..WWWWWWwwwwww..', '...WWWWWwwwww...'])),
    bottleboat: () => once('bottleboat', () => layerFrom(['..BBBBBBBBB.......', '.BWW.....bBB......', 'B..pppppp..BBBBtt.', 'B..pdpddp......ttu', 'B..pppppp..BBBBtt.', '.BB......bBB......', '..bbbbbbbbb.......'])),
  };

  const BOW = { x: 178, y: 104, radius: 82 };
  const drawRainbow = () => once('rainbow', () => {
    const size = BOW.radius + 7;
    const layer = new PixelLayer(size + VIEW.width - BOW.x + 8, size); // it goes out of the hall on the right
    const tones = [PALETTE.red[3], PALETTE.orange[3], PALETTE.gold[3], PALETTE.green[3], PALETTE.blue[3], PALETTE.purple[3]];
    for (let y = 0; y < size; y += 1) {
      for (let x = 0; x < layer.width; x += 1) {
        const far = Math.hypot(size - x - 0.5, size - y - 0.5);
        const band = Math.floor((BOW.radius + 6 - far) / 2);
        if (band >= 0 && band < 6) layer.dot(x, y, tones[band]);
      }
    }
    return layer;
  });
}
