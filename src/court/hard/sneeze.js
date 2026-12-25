// The great sneeze. Somebody in the hall sneezes, and then all of them, one after the other: they hop, it is dusty, and a hat flies away.
// The hats stay where they land. Under the windows stand more beds every day, and between the pillars hang the handkerchiefs.
(() => {
  const { drawnOnce, inHall, bare, everybody, onKing, drawLeaving, wash, mix } = hardKit;

  // ---- who sneezes, and when. A wave goes through the hall from the left to the right
  const WAVE = { first: 2.5, longest: 13, shortest: 5, between: 0.22, puff: 0.9 };
  const DUST = ['#ffffff', '#e8e2f4', '#cfc6e2'];
  const waves = { next: WAVE.first, puffs: [], hats: [] };
  const HATS_IN_AIR = [['...bbbb..', '..bBbbbb.', '..yyyyyy.', 'bbbbbbbbb'], ['..rrrr..', '.rRrrrr.', 'rrrrrrrr', 'WWWWWWWW'], ['...nnn...', '..nNnnn..', '..rrrrr..', 'nnnnnnnnn'], ['..zlzz..', '.zlzzzz.', 'zzzzzzzzz']];
  const hats = HATS_IN_AIR.map((rows) => inHall(rows));
  const flyingHats = HATS_IN_AIR.map((rows) => hardKit.picture(rows));

  function sneezeAll(delay) {
    const people = everybody().filter(({ visitor, isSpeaker }) => !isSpeaker && !visitor.emote).sort((a, b) => a.head.x - b.head.x);
    people.forEach(({ visitor }, i) => waves.puffs.push({ visitor, wait: delay + i * WAVE.between, age: 0 }));
    if (people.length === 0) return;
    const { head } = people[Math.floor(Math.random() * people.length)];
    waves.hats.push({ from: head, age: -delay - 0.3, kind: Math.floor(Math.random() * hats.length), aside: 14 + Math.random() * 22 });
    sound.play('sneeze', { volume: 0.16, delay, tone: Math.random() * 6 - 3 });
  }

  function drawPuff(painter, x, y, side, share, size = 1) {
    if (share <= 0 || share >= 1) return;
    painter.faded(1 - share, () => {
      for (let i = 0; i < 9; i += 1) {
        const far = (2 + share * 13 * (0.5 + noiseAt(i, 3))) * size;
        const up = (noiseAt(i, 4) - 0.5) * (3 + share * 12) * size;
        const wide = (1 + Math.round(noiseAt(i, 5) * 2 * (1 - share * 0.5))) * size;
        painter.rect(x + side * far - wide / 2, y + up - wide / 2, wide, wide, DUST[i % 3]);
      }
    });
  }
  const FLIGHT = 1.5;
  function drawFlyingHat(painter, { from, age, kind, aside }) {
    if (age < 0 || age >= FLIGHT) return;
    const share = age / FLIGHT;
    const y = from.y - 3 - Math.sin(share * Math.PI) * 30 + share * share * 24;
    painter.faded(clamp((1 - share) * 4, 0, 1), () => painter.stamp(flyingHats[kind](), from.x - 5 + share * aside, y + Math.round(Math.sin(age * 9))));
  }

  // ---- the hats that nobody has picked up. One hangs where no one can reach it
  const LOST = [[104, 98, 0], [143, 104, 1], [98, 42, 2], [178, 107, 3], [116, 108, 2], [164, 34, 1], [194, 101, 0], [131, 26, 3], [92, 107, 1]];

  // ---- the beds
  const BED = ['m.....................', 'mn....................', 'mn.WWWW...............', 'mnWWWWWWrrrrRrrrrRrr.m', 'mnwWWWWrrRrrrrRrrrrrrm', 'mnnnnnnRrrrRrrrrRrrRnm', 'mNNNNNNNNNNNNNNNNNNNNm', 'mm..................mm', 'm....................m'];
  const beds = ['rR', 'bB', 'lz'].map(([light, dark]) => inHall(BED.map((row) => row.replaceAll('r', light).replaceAll('R', dark))));
  const SLEEPER = ['..bbb...', '.bBbbb..', 'WbbbbWW.', '.WWWWWWW', '.IISIkI.', '.IIIIIrr'];
  const sleepers = ['bB', 'zl', 'uU'].map(([light, dark]) => inHall(SLEEPER.map((row) => row.replaceAll('b', light).replaceAll('B', dark))));
  const BEDS = [[141, 80], [176, 80], [104, 81]];
  function drawBeds(painter, count, { t, isStill }, isEmpty) {
    BEDS.slice(0, count).forEach(([x, y], i) => {
      const inRound = (t + i * 2.9) % 8;
      const jump = isStill || isEmpty ? 0 : arch(shareOf(inRound, 5, 0.35)) * 4;
      drawShadow(painter, x, y, 11, 0.2);
      if (!isEmpty) painter.stamp(sleepers[i](), x - 11, y - 15 - jump + (isStill ? 0 : Math.round(Math.sin(t * 1.4 + i) * 0.5)));
      painter.stamp(beds[i](), x - 12, y - 10);
      if (!isEmpty && !isStill) drawPuff(painter, x - 2, y - 11, 1, shareOf(inRound, 5, 1.1), 0.8);
    });
  }

  // ---- the handkerchiefs on their lines. In the end there are gold edges among them: these were the curtains
  const CLOTHS = [['WWWWW', 'WrWrW', 'WWWWW', 'WrWrW', '.www.'], ['bbbbb', 'bWbWb', 'bbbbb', '.BBB.'], ['WWWWWW', 'WWWWWW', 'WWWWWW', 'yyyyyy'], ['rrrrrr', 'rRrrRr', 'rrrrrr', 'yyyyyy']].map((rows) => inHall(rows));
  const LINES = [{ from: 98, to: 131, y: 31 }, { from: 131, to: 164, y: 28 }, { from: 164, to: 198, y: 32 }, { from: 66, to: 98, y: 35 }];
  function drawLines(painter, count, { t, isStill }) {
    LINES.slice(0, count).forEach(({ from, to, y }, line) => {
      const hang = (x) => y + Math.sin(((x - from) / (to - from)) * Math.PI) * 4;
      for (let x = from; x <= to; x += 1) painter.rect(x, Math.round(hang(x)), 1, 1, PALETTE.wood[1]);
      for (let i = 0; i < 4; i += 1) {
        const x = from + 2 + i * 8;
        const sway = isStill ? 0 : Math.round(Math.sin(t * 1.3 + i + line));
        painter.stamp(CLOTHS[(i + line) % CLOTHS.length](), x + sway * 0.3, Math.round(hang(x + 3)));
      }
    });
  }

  // ---- a red nose for everybody who has it. The king gets one as well
  const isSneezing = ({ visitor, isUpright, look }, share) => isUpright && !look.id?.startsWith('hard-sneeze') && noiseAt(visitor.request.name.length, visitor.request.name.charCodeAt(0), 2) < share;
  const NOSE = drawnOnce(() => {
    const layer = new PixelLayer(3, 3);
    layer.rect(0, 0, 2, 2, PALETTE.red[3]);
    layer.dot(0, 0, PALETTE.pink[4]);
    return layer;
  });
  const HANKY = drawnOnce(() => {
    const layer = new PixelLayer(11, 12);
    layer.outlined((part) => part.map(['.WWWWWW..', 'WWWWWWWW.', 'WrWWWrWWw', 'WWWrWWWw.', '.WWWWWw..', '..WrWw...', '...Ww....'], HARD_INK, 1, 1));
    return layer;
  });
  const KING_SNEEZE = { every: 9, at: 6, seconds: 1.6 };

  // ---- outside: dust over the roofs, and the geese, who are quite well
  const GOOSE = bare(['...W..', '...Wo.', 'W.WW..', 'WWWW..', '.o.o..']);
  function drawTown(painter, { t, day, stage, share, isStill, end }) {
    if (!end) {
      for (let i = 0; i < 3 + Math.round(stage * mix(9, 3, share)); i += 1) {
        const x = 76 + noiseAt(i, 6) * 122;
        const way = isStill ? 0.3 : (t * 0.45 + noiseAt(i, 7)) % 1.6;
        drawPuff(painter, x, ridgeTop(Math.round(x)) + 8 + noiseAt(i, 8) * 10 - way * 5, i % 2 ? 1 : -1, way, 0.6);
      }
    }
    if (day < 1 && !end) return;
    for (let i = 0; i < 4; i += 1) {
      const x = isStill ? 118 + i * 7 : 74 + ((t * 5 + i * 7 + 40) % 126);
      painter.stamp(GOOSE(), x, ridgeTop(Math.round(x + 3)) - 4 - (isStill ? 0 : Math.floor(t * 4 + i) % 2));
    }
  }

  HARD_SCENES.sneeze = {
    picture: ['...IIIII......', '..IIIIIII.W...', '.IkkIIIkkI..W.', '.IIIIIIIIIW...', '.IIIrrrIII..WW', '.IIrrrrrIW.W..', '..IrarrrI.W.W.', '..IIrrrI.W....', '...IkkkI..W.W.', '...IIkI..W....', '....II......W.'],
    thing: ['...l.l...', '.lLlYl.l.', 'lLYlLllYl', '.llLlYll.', 'lYlllLlYl', '..lYlnl..', '....n....', '.OOOOOOO.', '.oaOOOOO.', '..oOOOO..', '..OOOOO..'],
    heard: ['allsneeze', 0.35],
    sounds: { well: ['shimmer', 0.4], dear: ['allsneeze', 0.4], bad: ['downfall', 0.45] },

    update(delta, { end, since, stage, share, isStill, isKnown }) {
      waves.puffs.forEach((puff) => {
        const waited = puff.wait;
        puff.wait -= delta;
        if (puff.wait > 0) return;
        if (waited > 0 && !puff.visitor.emote) puff.visitor.doEmote('hop', 0.8);
        puff.age += delta;
      });
      waves.puffs = waves.puffs.filter(({ age }) => age < WAVE.puff);
      waves.hats.forEach((hat) => { hat.age += delta; });
      waves.hats = waves.hats.filter(({ age }) => age < FLIGHT);
      if (isStill) return;
      if (end === 'bad' && since < 1 && since + delta >= 1) [0, 0.9, 1.8].forEach((delay) => sneezeAll(delay)); // now it begins again
      if (!isKnown || end) return;
      waves.next -= delta;
      if (waves.next > 0) return;
      waves.next = mix(WAVE.longest, WAVE.shortest, stage * (1.2 - share)) * (0.8 + Math.random() * 0.4);
      sneezeAll(0);
    },

    drawBehindTown(painter, show) {
      if (show.end === 'bad') drawLeaving(painter, show.since, 12);
    },

    drawOverTown(painter, show) {
      if (!show.isMorningAfter) drawTown(painter, show);
    },

    drawOnWall(painter, show) {
      const { day, end } = show;
      drawLines(painter, end === 'well' ? 1 : end ? 2 : Math.min(LINES.length, day), show);
    },

    drawBehindPeople(painter, show) {
      const { day, stage, end, isMorningAfter } = show;
      if (!isMorningAfter) drawBeds(painter, end ? BEDS.length : Math.min(BEDS.length, day), show, end === 'well');
      const lost = end === 'well' ? 0 : end === 'dear' ? LOST.length : Math.round(stage * LOST.length) - (day === 0 ? 2 : 0);
      LOST.slice(0, Math.max(0, lost)).forEach(([x, y, kind]) => painter.stamp(hats[kind](), x - 5, y - 5));
    },

    drawInFront(painter, show) {
      const { day, stage, share, end, since, t, isStill, isMorningAfter } = show;
      if (end !== 'well') {
        everybody().filter((person) => isSneezing(person, end ? 0.7 : stage * mix(1.4, 0.8, share))).forEach(({ head, side, dim }) => stampShaded(painter, NOSE(), Math.round(head.x) + (side > 0 ? 3 : -5), Math.round(head.y) + 7, dim));
      }
      waves.puffs.filter(({ wait }) => wait <= 0).forEach(({ visitor, age }) => {
        const person = everybody().find((one) => one.visitor === visitor);
        if (person) drawPuff(painter, person.mouth.x, person.mouth.y, person.side, age / WAVE.puff);
      });
      waves.hats.forEach((hat) => drawFlyingHat(painter, hat));
      if (!end && day > 0) {
        onKing(painter, ({ head }) => {
          head(NOSE(), 13, 15);
          const share = shareOf(t % KING_SNEEZE.every, KING_SNEEZE.at, KING_SNEEZE.seconds);
          if (isStill || (share > 0 && share < 1)) head(HANKY(), 9, 11 + Math.round(arch(share)));
        });
      }
      if (end === 'well') wash(painter, '255, 236, 170', 0.08);
      if (!end || isMorningAfter || isStill) return;
      if (end === 'bad') {
        [0.6, 1.1, 1.7, 2.4].forEach((start, i) => drawPuff(painter, 110 + i * 28, 78 - (i % 2) * 24, i % 2 ? -1 : 1, shareOf(since, start, 1.4), 2.4));
        wash(painter, '24, 14, 46', 0.22 * smooth(clamp((since - 1) / 2, 0, 1)));
      }
    },
  };
})();
