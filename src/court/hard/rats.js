// The rats. First three of them run over the carpet, and every day more, with whole loaves on their backs. They sit on the steps of the
// throne, one of them wears a thimble as a crown, and out of the holes in the wall somebody is always looking. In the dark one sees only eyes.
(() => {
  const { drawnOnce, inHall, bare, drawLeaving, wash, mix } = hardKit;
  const RAT = {
    run: [
      ['......pp.....', '..33334433k..', '.333333344kWp', 'p33333333444.', 'p.33.3333.3..', '.p3...3..3...'],
      ['......pp.....', '..33334433k..', '.333333344kWp', 'p33333333444.', '.p.33.33.33..', '..p.3..3...3.'],
    ],
    sit: ['...pp...', '..3p44..', '..344kW.', '..34444p', '.33344..', '.333443.', 'p333443.', 'p333333.', '.pp33.33'],
    crown: ['..yYy...', '..yag...', '..yyg...', '..3p44..', '..344kW.', '..34444p', '.rr344..', '.rRr443.', 'prRr443.', 'prRRr33.', '.prrr.33'],
  };
  const LOAF = ['..aao...', '.aooaoO.', 'aooaooOO', '.OOOOOO.'];
  const BAG = ['.nN.', 'nnNN', 'nnNm', '.Nm.'];
  const thing = (rows) => {
    const right = drawnOnce(() => {
      const layer = new PixelLayer(rows[0].length + 2, rows.length + 2);
      layer.outlined((part) => part.map(rows, HARD_INK, 1, 1));
      return layer;
    });
    const left = drawnOnce(() => {
      const layer = new PixelLayer(rows[0].length + 2, rows.length + 2);
      layer.outlined((part) => part.map(rows, HARD_INK, 1, 1, true));
      return layer;
    });
    return (side = 1) => (side > 0 ? right() : left());
  };
  const running = RAT.run.map(thing);
  const [sitting, crowned, loaf, bag] = [RAT.sit, RAT.crown, LOAF, BAG].map(thing);

  // ---- those who run. Each has a way of its own over the floor, and stops now and then to listen.
  const LANES = [87, 103, 98, 84, 107, 101, 90, 105, 82, 99, 108, 86, 102, 92, 106, 97, 85, 104, 100, 88];
  const ROAD = { from: -20, length: 260 };
  const STEPS = { right: 88, y: 99 }; // the way of those behind it ends where the steps of the throne begin
  const LISTENS = { every: 3.1, seconds: 0.9 };
  const countOf = ({ day, stage, share }) => Math.round(3 + day * 2.4 + stage * mix(8, 1, share));
  function runnerOf(i, { t, isStill }) {
    const side = i % 3 === 1 ? 1 : -1;
    const pace = 20 + noiseAt(i, 1) * 16;
    const phase = noiseAt(i, 2) * LISTENS.every;
    const rounds = Math.floor((t + phase) / LISTENS.every);
    const inRound = (t + phase) % LISTENS.every;
    const isListening = isStill || inRound < LISTENS.seconds;
    const ran = rounds * (LISTENS.every - LISTENS.seconds) + Math.max(0, inRound - LISTENS.seconds);
    const far = (noiseAt(i, 3) * ROAD.length + ran * pace) % ROAD.length;
    return { x: ROAD.from + (side > 0 ? far : ROAD.length - far), y: LANES[i % LANES.length], side, isListening, frame: Math.floor(t * 11 + i) % 2, hasLoaf: i % 3 === 2 };
  }
  function drawRunner(painter, { x, y, side, isListening, frame, hasLoaf, hasBag }, dim = 0) {
    painter.rect(x - 5, y - 1, 11, 2, 'rgba(30, 12, 48, .28)');
    if (isListening && !hasLoaf && !hasBag) {
      stampShaded(painter, sitting(side), x - 5, y - 10, dim);
      return;
    }
    stampShaded(painter, running[isListening ? 0 : frame](side), x - 7, y - 7, dim);
    if (hasLoaf) stampShaded(painter, loaf(side), x - 6 - side * 2, y - 11 - (isListening ? 0 : frame * 0.4), dim);
    if (hasBag) stampShaded(painter, bag(side), x - 3 - side * 2, y - 10, dim);
  }

  // ---- those who feel at home already: on the steps, and later on the throne itself
  const SEATS = [{ x: 70, y: 74 }, { x: 78, y: 82.5 }, { x: 13, y: 82.5, side: 1 }, { x: 60, y: 82.5 }, { x: 84, y: 91 }, { x: 24, y: 74, side: 1 }];
  const CROWNED = { x: 66, y: 91.5 };
  function drawSeated(painter, { t, day, end, isStill }) {
    const count = end ? 0 : Math.min(SEATS.length, day);
    SEATS.slice(0, count).forEach(({ x, y, side = -1 }, i) => {
      const looksAway = !isStill && (t + i * 2.3) % 7 < 1.2;
      painter.stamp(sitting(looksAway ? -side : side), x - 5, y - 10);
    });
    if (day >= 1 && !end) painter.stamp(crowned(1), CROWNED.x - 5, CROWNED.y - 12);
  }

  // ---- the holes in the wall
  const HOLES = [{ x: 131, y: 76 }, { x: 98, y: 76 }, { x: 164, y: 76 }, { x: 198, y: 76 }];
  const HOLE = inHall(['..kkk..', '.kkkkk.', 'kkkkkkk', 'kkkkkkk', 'kkkkkkk']);
  const CRUMBS = Array.from({ length: 46 }, (_, i) => ({ x: 88 + noiseAt(i, 7) * 114, y: 80 + noiseAt(i, 8) * 28, wide: 1 + Math.round(noiseAt(i, 9)) }));
  const lookingOut = ({ t, isStill }, i) => isStill || (t * 0.8 + i * 1.7) % 4 > 0.5;

  HARD_SCENES.rats = {
    picture: ['....yYy......', '....yag......', '...pyygp.....', '..pI333Ip....', '...33443.....', '..334k44k....', '..334444kp...', '...344444....', '....3QQ.oo...', '...33.aoooO..', 'p..33aooaoOO.', 'p.333.oooOO..', '.pp33........'],
    thing: ['.gYy.', '.yag.', '.gay.', '.yYg.', 'gyyyg', 'y.y.y'],
    heard: ['ratfeet', 0.35],
    sounds: { well: ['ratfeet', 0.5], dear: ['splash', 0.4], bad: ['downfall', 0.45] },

    drawBehindTown(painter, { end, since }) {
      if (end === 'bad') drawLeaving(painter, since, 11);
    },

    drawBehindPeople(painter, show) {
      const { day, end, since } = show;
      const holes = end === 'well' ? 1 : Math.min(HOLES.length, 1 + day + (end === 'bad' ? 3 : 0));
      HOLES.slice(0, holes).forEach(({ x, y }, i) => {
        painter.stamp(HOLE(), x - 4, y - 6);
        if (end === 'well' || !lookingOut(show, i)) return;
        painter.rect(x - 2, y - 3, 1, 1, '#ffe27a');
        painter.rect(x + 1, y - 3, 1, 1, '#ffe27a');
      });
      const crumbs = end === 'well' ? mix(1, 0, since / 4) : end ? 0.5 : show.stage;
      CRUMBS.slice(0, Math.round(crumbs * CRUMBS.length)).forEach(({ x, y, wide }) => painter.rect(x, y, wide, 1, PALETTE.orange[3]));
    },

    // They run between the people, so each of them is a thing among the others.
    standing(show) {
      const { end, since, isStill, isMorningAfter } = show;
      const asThing = (rat) => ({ y: rat.y, draw: (painter, levels, { dim = 0 }) => (rat.y < STEPS.y ? painter.within(STEPS.right, 60, VIEW.width, 60, () => drawRunner(painter, rat, dim)) : drawRunner(painter, rat, dim)) });
      if (!end) return Array.from({ length: countOf(show) }, (_, i) => asThing(runnerOf(i, show)));
      if (isMorningAfter) return end === 'bad' ? [0, 1, 2].map((i) => asThing(runnerOf(i, show))) : [];
      if (end === 'bad') return Array.from({ length: 20 }, (_, i) => asThing(runnerOf(i, show)));
      // In one line to the door, with what belongs to them
      const isOrderly = end === 'well';
      return Array.from({ length: 13 }, (_, i) => {
        const x = (isStill ? 175 : 92 + since * (isOrderly ? 24 : 44)) - i * (isOrderly ? 14 : 11);
        return x < 88 || x > 216 ? null : asThing({ x, y: isOrderly ? 102 : 98 + (i % 3) * 4, side: 1, isListening: false, frame: isStill ? 0 : Math.floor(since * 10 + i) % 2, hasBag: isOrderly, hasLoaf: !isOrderly && i % 2 === 0 });
      }).filter(Boolean);
    },

    drawInFront(painter, show) {
      drawSeated(painter, show);
      const { end, since, isMorningAfter } = show;
      if (end === 'well' && !isMorningAfter && since < 9) painter.stamp(crowned(1), 80, 91.5 - 12); // he stands on his step and counts them
      if (end === 'bad' && !isMorningAfter) wash(painter, '24, 14, 46', 0.22 * smooth(clamp(since / 2, 0, 1)));
    },

    drawInDark(painter, show, darkness) {
      if (darkness < 0.2 || show.end === 'well') return;
      const count = show.end ? 5 : countOf(show) + 4;
      painter.faded(darkness, () => {
        for (let i = 0; i < count; i += 1) {
          const { x, y } = runnerOf(i, { ...show, t: show.t * 0.25 });
          if (!lookingOut(show, i)) continue;
          painter.rect(x, y - 4, 1, 1, '#ffe27a');
          painter.rect(x + 2, y - 4, 1, 1, '#ffe27a');
        }
      });
    },
  };
})();
