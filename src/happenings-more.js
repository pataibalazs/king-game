// More happenings for the small theatre of happenings.js: what rolls, grows and walks on the floor, and what is in the air.
{
  const { picture, tilted, puff, fromRows, once } = HallProps;
  const {
    GRAVITY, KING, LANE, SHADOW, TAU, GUARD_TOP, listOf, asList, isBetween, mix, swell, spread, stampAt, inMood, together, passed, sneezing, tumble, thrown, drifting, drawThing, drawSplash, SPLASHES, pileOf, spotOf, drawPop, behaviourOf,
  } = Happenings.kit;
  const LIBRARY = Happenings.library;
  const PANES = WINDOWS.map(({ x, width, top, base }) => ({ x, left: x - width / 2, width, top, base }));
  const wholeHall = (painter, color) => painter.rect(0, -CEILING_HEIGHT, VIEW.width, VIEW.height + CEILING_HEIGHT, color);
  // Four rays that open and close again.
  const drawStar = (painter, x, y, share, color, size = 2.6) => {
    if (share <= 0 || share >= 1) return;
    const reach = Math.round(size * arch(share));
    painter.rect(x - reach, y, reach * 2 + 1, 1, color);
    painter.rect(x, y - reach, 1, reach * 2 + 1, color);
    if (reach > 1) painter.rect(x, y, 1, 1, '#ffffff');
  };
  // A line of squares from one place to another.
  const drawLine = (painter, x0, y0, x1, y1, color, thick = 1) => {
    const steps = Math.max(1, Math.round(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))));
    for (let i = 0; i <= steps; i += 1) painter.rect(Math.round(mix(x0, x1, i / steps)), Math.round(mix(y0, y1, i / steps)), thick, 1, color);
  };
  const everybody = (stage) => stage.heads;

  Object.assign(LIBRARY, {
    // ==== on the floor

    // Something round rolls through. "becomes" turns it into something small before the king.
    roll(stage, { what, from = 'right', to, becomes, isBumpy }) {
      const { radius, frames } = HallProps.ball(what);
      const isLeft = from !== 'left' && to !== 'right';
      const side = isLeft ? -1 : 1;
      const start = from === 'speaker' ? stage.x + side * 10 : isLeft ? stage.right + radius + 2 : stage.left - radius - 2;
      const rest = becomes ? 98 : to === 'king' ? 90 + radius : null;
      const end = rest ?? (isLeft ? stage.left - radius - 4 : stage.right + radius + 4);
      const isHeavy = radius > 8;
      const length = Math.abs(end - start);
      const pace = Math.max(isHeavy ? 58 : 64, length / 3.1);
      const travels = length / pace;
      const seconds = travels + (becomes ? 1.7 : rest ? 1.5 : 0.1);
      const floor = 106;
      const carpet = what === 'carpet';
      // It starts slowly when somebody pushes it, and stops with a small roll back.
      const farAt = (time) => {
        const share = Math.min(1, time / travels);
        if (rest === null) return length * (from === 'speaker' ? share * (0.55 + 0.45 * share) : share);
        return length * (time < travels ? share * (1.35 - 0.35 * share) : 1) - 5 * arch(shareOf(time, travels, 0.4)) + 1.5 * arch(shareOf(time, travels + 0.4, 0.3));
      };
      const xAt = (time) => start + side * farAt(time);
      const bumps = isBumpy ? listOf(12, (i) => i * 0.23) : [];
      const cues = [[0, isHeavy ? 'roll' : 'step1', isHeavy ? 0.45 : 0.25, isHeavy ? -4 : 3], ...listOf(Math.min(8, Math.floor(travels / 0.24)), (i) => [i * 0.24, isHeavy ? 'log1' : 'step1', isHeavy ? 0.13 : 0.2, (isHeavy ? -9 : 2) + (i % 2)])];
      if (rest !== null && !becomes) cues.push([travels, isHeavy ? 'treefall' : 'log2', isHeavy ? 0.35 : 0.3, 0]);
      const changes = travels + 0.35;
      if (becomes) cues.push([changes, 'shimmer', 0.4, 2], [changes + 0.45, 'hop', 0.25, 2]);
      return {
        seconds, needs: Math.min(seconds, becomes ? 3.6 : 3.1), cues, still: travels * 0.55,
        shake: isHeavy && !carpet ? (time) => (time < travels ? [0, 0.12 * Math.sin(time * 41)] : [0, rest && !becomes ? 0.6 * Math.sin((time - travels) * 38) * (1 - shareOf(time, travels, 0.3)) : 0]) : null,
        draw(painter, time) {
          const x = xAt(time);
          if (carpet) {
            const wide = Math.max(0, start - x);
            painter.rect(x, floor - 7, wide, 7, PALETTE.red[1]);
            painter.rect(x, floor - 7, wide, 5, PALETTE.red[2]);
            painter.rect(x, floor - 6, wide, 1, PALETTE.gold[3]);
            painter.rect(x, floor - 3, wide, 1, PALETTE.gold[3]);
          }
          const turning = (farAt(time) / (TAU * radius)) * HallProps.BALL_TURNS;
          const frame = frames[(((side * Math.floor(turning)) % HallProps.BALL_TURNS) + HallProps.BALL_TURNS) % HallProps.BALL_TURNS];
          const hop = isBumpy ? 4 * arch((time % 0.23) / 0.23) * (0.5 + 0.5 * Math.abs(Math.sin(time * 5))) : from === 'speaker' ? 6 * (1 - shareOf(time, 0, 0.18) ** 2) : 0;
          const isGone = becomes && time > changes;
          const left = rest !== null && !becomes ? 1 - shareOf(time, seconds - 0.25, 0.25) : 1;
          if (!isGone) {
            painter.rect(x - radius * 0.8, floor - 1, radius * 1.6, 1, SHADOW);
            const swelling = becomes ? Math.sin(time * 40) * 0.5 * shareOf(time, travels, 0.35) : 0;
            painter.faded(left, () => stampAt(painter, frame, x + swelling, floor + 3 - hop));
          } else {
            const age = time - changes;
            const small = picture(becomes);
            stampAt(painter, small, x, floor - 16 * arch(shareOf(age, 0, 0.45)) - 4 * arch(shareOf(age, 0.45, 0.22)));
          }
          if (becomes) drawMagic(painter, x, floor - radius, time - changes + 0.1, ['purple'], radius + 8);
        },
        feel: together(passed((time) => [xAt(time)], isHeavy ? 4 : 3), inMood('wonder', 0.3), becomes ? inMood('joy', changes + 0.2) : null, to === 'king' ? (who, time) => (who.name === 'king' ? { lift: 1.4 * arch(shareOf(time, travels, 0.25)) } : null) : null),
      };
    },

    // Carts, and a kettle that runs on wheels.
    cart(stage, { what, count = 1, speed, stop, pulls, rounds = 1 }) {
      const engine = HallProps.cart(what, true);
      const pace = speed ?? Math.max(engine.speed, stage.right / 3.6);
      const wagons = [{ ...engine, name: what, behind: 0 }];
      listOf(count - 1, (i) => wagons.push({ ...engine, name: what, behind: (i + 1) * (engine.body.width + 4) }));
      if (pulls) listOf(3, (i) => wagons.push({ ...HallProps.cart(pulls, true), name: pulls, behind: engine.body.width + 1 + i * 19 }));
      const long = wagons.at(-1).behind + 26;
      const start = stage.right + 14;
      const length = start - stage.left + 14;
      const waits = stop === undefined ? 0 : 1.15;
      const stopAt = stop === undefined ? Infinity : start - stop;
      const farAt = (time) => {
        if (stop === undefined) return time * pace;
        const arrives = stopAt / pace;
        if (time < arrives + 0.3) return stopAt * Math.min(1, (time / (arrives + 0.3)) * (1.25 - 0.25 * (time / (arrives + 0.3))));
        const after = time - arrives - 0.3 - waits;
        return stopAt + (after > 0 ? pace * after * Math.min(1, 0.4 + after) : 0);
      };
      const oneRound = (length + long) / pace + waits + (waits ? 0.6 : 0);
      const seconds = oneRound * rounds;
      const placeAt = (time) => {
        const isBack = time > oneRound;
        const far = farAt(isBack ? time - oneRound : time);
        return { far, isBack, x: isBack ? stage.left - 14 + far : start - far };
      };
      const { sounds, isSteaming } = engine;
      const cues = [[0, sounds[0], 0.3, 0], ...listOf(Math.min(7, Math.round(seconds / 0.3)), (i) => [0.15 + i * 0.3, isSteaming ? 'whoosh' : 'mill', isSteaming ? 0.12 : 0.16, isSteaming ? 5 + (i % 2) * 3 : i % 3])];
      if (sounds[1]) cues.push([oneRound * 0.4, sounds[1], 0.24, 1]);
      if (rounds > 1) cues.push([oneRound, sounds[0], 0.3, 3]);
      return {
        seconds, needs: Math.min(seconds * 0.9, rounds > 1 ? 3.9 : 3.3), cues, still: oneRound * 0.45,
        shake: pulls || what === 'station' ? (time) => [0, 0.14 * Math.sin(time * 44)] : null,
        draw(painter, time) {
          const { far, isBack, x } = placeAt(time);
          const direction = isBack ? -1 : 1;
          const floor = isBack ? 102 : 107;
          const isWaiting = waits && far >= stopAt - 0.5 && far <= stopAt + 0.5;
          if (isSteaming) drawSteam(painter, time, (moment) => { const place = placeAt(moment); return place.isBack === isBack ? place.x + direction * (isSteaming.x - 14) * -1 : null; }, floor - 13);
          wagons.forEach((wagon, i) => {
            const middle = x + direction * wagon.behind;
            const { body, turns, wheels, radius } = isBack ? HallProps.cart(wagon.name, false) : wagon;
            const shaking = isWaiting ? 0.4 * Math.abs(Math.sin(time * 16)) : 0.7 * Math.abs(Math.sin(far * 0.28 + i * 1.3));
            const left = middle - body.width / 2;
            const turn = Math.floor(far / (radius * 0.8)) % 4;
            painter.rect(left + 1, floor - 1, body.width - 2, 1, SHADOW);
            painter.stamp(body, left, floor - radius - body.height + 1 - shaking);
            wheels.forEach((place) => painter.stamp(turns[isBack ? turn : 3 - turn], left + (isBack ? place : body.width - place) - radius - 1.5, floor - radius * 2 - 2));
            if (i > 0) painter.rect(middle - direction * (body.width / 2) - (direction > 0 ? 3 : 0), floor - 5, 3, 1, OUTLINE);
          });
        },
        feel: together(passed((time) => [placeAt(time).x, placeAt(time).x + 20], 3.4), inMood('wonder', 0.25)),
      };
    },

    // Prints appear one after the other, and nobody can be seen.
    steps(stage, { what }) {
      const { layer, gap, every, hops, sounds, lane, count = 40 } = PRINTS[what];
      const start = what === 'elephant' || what === 'giantfoot' ? stage.right + 4 : stage.x - 16;
      const number = Math.min(count, Math.floor((start - stage.left + 6) / gap));
      const prints = listOf(number, (i) => ({ at: 0.1 + i * every, x: start - i * gap, y: lane + (i % 2) * 4 }));
      const seconds = number * every + 1.1;
      const heavy = hops ? prints.map(({ at }) => at) : [];
      return {
        seconds, needs: Math.min(seconds - 0.4, 3.4), cues: prints.slice(0, 12).map(({ at }, i) => [at, sounds[i % sounds.length], hops ? 0.4 : 0.16, (hops ? -3 : 2) + (i % 2) * 2]), still: seconds * 0.6,
        shake: hops ? (time) => { const last = heavy.findLast((at) => at <= time); return last === undefined ? [0, 0] : [0, 0.75 * Math.sin((time - last) * 45) * (1 - shareOf(time, last, 0.22))]; } : null,
        draw(painter, time) {
          prints.forEach(({ at, x, y }) => {
            const age = time - at;
            if (age < 0) return;
            const left = 1 - shareOf(time, Math.min(seconds - 0.3, at + 1.7), 0.3);
            if (left <= 0) return;
            painter.faded(left, () => stampAt(painter, layer(), x, y));
            if (hops && age < 0.4) [-1, 1].forEach((side) => { const radius = Math.round(3 * (1 - age / 0.4)); if (radius > 0) painter.stamp(puff('dust', radius), x + side * (6 + age * 22) - radius, y - 2 - age * 8 - radius); });
          });
        },
        feel: together(inMood('wonder', 0.3), hops ? (who, time) => {
          const last = heavy.findLast((at) => at <= time);
          return last === undefined ? null : { lift: hops * arch(shareOf(time, last + 0.02 + who.index * 0.02, 0.2)) };
        } : null),
      };
    },

    // Flowers, mushrooms and trees grow out of the floor.
    sprout(stage, { what, count = 1 }) {
      const kind = PLANTS[what];
      const layer = kind.layer();
      const xs = count === 1 ? [kind.x ?? 104] : spread(count, Math.max(stage.left, 20) + 4, Math.min(stage.right, 176) - 6);
      const plants = xs.map((x, i) => ({ x, floor: kind.isTall ? 100 : 99 + ((i * 5) % 11), at: count === 1 ? 0 : Math.abs(x - stage.x) / 90 + randomBetween(0, 0.1), phase: i * 1.3 })).sort((a, b) => a.floor - b.floor);
      const grows = kind.seconds ?? 0.45;
      const seconds = Math.max(...plants.map(({ at }) => at)) + grows + (kind.stays ?? 1.7);
      return {
        seconds, needs: Math.min(seconds - 0.3, 3.3), still: seconds * 0.6,
        cues: [...plants.slice(0, 8).map(({ at }, i) => [at + 0.05, kind.sound ?? 'housepop', 0.22, 3 + (i % 5) * 2]), ...(kind.isTall ? [[0, 'whoosh', 0.2, -3], [0.5, 'whoosh', 0.2, 0]] : [])],
        draw(painter, time) {
          plants.forEach(({ x, floor, at, phase }) => {
            const age = time - at;
            if (age < 0) return;
            const back = shareOf(time, seconds - 0.35, 0.3);
            const grown = (kind.isTall ? smooth(shareOf(age, 0, grows)) : overshoot(shareOf(age, 0, grows))) * (1 - back * back);
            const rows = Math.min(layer.height, Math.round(layer.height * Math.min(1, grown)));
            if (rows <= 0) return;
            const over = Math.max(0, grown - 1) * layer.height;
            if (!kind.isTall) painter.rect(x - layer.width * 0.35, floor - 1, layer.width * 0.7, 1, SHADOW);
            const lean = grown >= 1 && !kind.isTall ? Math.round(Math.sin(time * 3 + phase)) * 0.5 : 0;
            const { context } = painter;
            // Only as many rows as have come out of the floor, the top first.
            context.drawImage(layer.canvas, 0, 0, layer.width, rows, Math.round((x - layer.width / 2 + lean) * ROOM_SCALE), Math.round((floor - rows - over + CEILING_HEIGHT) * ROOM_SCALE), layer.width * ROOM_SCALE, rows * ROOM_SCALE);
            if (age < 0.4) [-1, 0, 1].forEach((side) => painter.rect(x + side * (2 + age * 14), floor - 1 - 7 * arch(age / 0.4), 1, 1, PALETTE.brown[3]));
          });
        },
        feel: inMood('wonder', 0.25),
      };
    },

    // Somebody pops up in several places, each in a puff.
    appear(stage, { what, count = 4 }) {
      const { frames } = HallProps.runner(what, true);
      const xs = [58, 80, 101, 143];
      const people = listOf(count, (i) => ({ x: xs[i % 4], floor: 106 - (i % 2) * 3, at: 0.1 + i * 0.34, goes: 2.5 + i * 0.09 }));
      return {
        seconds: 3.2, needs: 3, still: 1.8, cues: people.flatMap(({ at, goes }, i) => [[at, 'housepop', 0.35, i * 3], ...(i % 2 ? [] : [[goes, 'housepop', 0.2, 9 - i]])]),
        draw(painter, time) {
          people.forEach(({ x, floor, at, goes }, i) => {
            if (isBetween(time, at + 0.08, goes)) {
              painter.rect(x - 6, floor - 1, 12, 1, SHADOW);
              const waving = 2.4 * arch(((time - at) * 1.6 + i * 0.25) % 1) * (time - at > 0.3);
              stampAt(painter, frames[0], x, floor + 1 - waving);
            }
            [at, goes].forEach((moment) => drawPuffs(painter, x, floor - 12, time - moment, 'purple', 1));
          });
        },
        feel: inMood('wonder', 0.3),
      };
    },

    // The goose runs after the guard. He comes back later, with his head high.
    chase(stage, { byNobody }) {
      const { game } = stage;
      const guards = byNobody ? [0, 22] : [0];
      const guard = HallProps.runner('guard', false);
      const goose = HallProps.runner('gregory-honk', false);
      const start = game.hasGuard ? game.guard.x : stage.left - 10;
      const pace = 66;
      const length = stage.right + 40 - start;
      const seconds = length / pace + 0.5;
      const xAt = (time) => start + pace * Math.max(0, time - 0.45);
      return {
        seconds, needs: Math.min(3, seconds - 0.3), still: 1.4, isHidingGuard: game.hasGuard,
        cues: [...(byNobody ? [] : [[0, 'goose-happy', 0.45, 0], [0.9, 'goose-ask', 0.4, 2], [1.8, 'goose-happy', 0.35, 3]]), [0.45, 'armour', 0.4, 0], ...listOf(6, (i) => [0.6 + i * 0.26, 'armour', 0.16, i % 3])],
        draw(painter, time) {
          guards.forEach((behind) => {
            const x = xAt(time - behind / pace);
            const far = x - start;
            const frame = guard.frames[Math.floor((far / 9) * 4) % 4];
            const jump = 5 * arch(shareOf(time, 0.12, 0.3)); // first he sees her
            painter.rect(x - 6, 105, 12, 1, SHADOW);
            stampAt(painter, frame, x, 107 - jump - 1.5 * Math.abs(Math.sin(far * 0.35)));
            if (time < 0.75) [[-6, 0], [6, 0], [0, -4]].forEach(([dx, dy]) => painter.rect(x + dx, 76 + dy - jump, 1, 3, '#ffffff'));
            if (time > 0.5) [0, 1].forEach((i) => { const age = ((time * 3 + i / 2) % 1); const radius = Math.round(2.4 * (1 - age)); if (radius) painter.stamp(puff('dust', radius), x - 8 - age * 9 - radius, 104 - age * 4 - radius); });
          });
          if (byNobody) return;
          const x = xAt(time + 0.05) - 34 + 8 * smooth(shareOf(time, 0.5, 1.6)) - 20 * (1 - smooth(shareOf(time, 0, 0.5)));
          const step = (x / goose.stride) * 2;
          const frame = goose.frames[((Math.floor(step) % goose.frames.length) + goose.frames.length) % goose.frames.length];
          painter.rect(x - 8, 107, 16, 1, SHADOW);
          stampAt(painter, frame, x, 109 - Math.abs(Math.sin(step * 1.6)) * 2);
        },
        feel: (who, time) => {
          if (who.name === 'guard') return { isAway: true };
          return who.name === 'waiting' || who.name === 'speaker' ? inMood('joy', 0.5)(who, time) : passed((moment) => [xAt(moment)], 4)(who, time);
        },
        end() { if (game.hasGuard) game.guard.enter(); },
      };
    },

    // ==== in the air

    // Small fliers around somebody, or through the whole hall. Some of them know how to make a heart.
    swarm(stage, { what, count = 12, place = 'speaker', shape }) {
      const isWide = place === 'hall';
      const kind = HallProps.flier(what);
      const isAlone = count === 1;
      const middle = place === 'king' ? { x: 62, y: 58 } : isAlone ? { x: 90, y: 66 } : place === 'speaker' ? { x: stage.x - 6, y: stage.top + 12 } : { x: 88, y: 72 };
      const from = place === 'speaker' && !shape ? { x: stage.hands.x, y: stage.hands.y } : { x: stage.right + 8, y: 50 };
      const away = place === 'speaker' && !shape ? { x: middle.x - 60, y: -14 } : { x: stage.left - 10, y: 40 };
      const seconds = shape ? 3.7 : 3.1;
      const fliers = listOf(count, (i) => ({
        kind: HallProps.flier(what, i), delay: (i / count) * (shape ? 0.9 : 0.7) + (shape && i === count - 1 ? 0.8 : 0), x: isWide ? mix(stage.left + 14, stage.right - 14, ((i * 0.618) % 1)) : middle.x, y: isWide ? 46 + ((i * 17) % 50) : middle.y,
        wide: isAlone ? 17 : (isWide ? 9 : 17) * randomBetween(0.6, 1.2), high: isAlone ? 13 : (isWide ? 7 : 10) * randomBetween(0.6, 1.2), turn: randomBetween(2.2, 4) * (i % 2 ? 1 : -1), phase: i * 2.4, flutter: what === 'bee' ? 19 : 11,
      }));
      const heartAt = (i) => {
        const angle = (i / count) * TAU;
        return { x: 88 + 1.2 * 16 * Math.sin(angle) ** 3, y: 60 - 1.2 * (13 * Math.cos(angle) - 5 * Math.cos(2 * angle) - 2 * Math.cos(3 * angle) - Math.cos(4 * angle)) };
      };
      const place_ = (flier, i, time) => {
        const age = time - flier.delay;
        const isHere = smooth(shareOf(age, 0, shape ? 0.8 : 0.6));
        const isLeaving = smooth(shareOf(time, seconds - 0.85 + (i / count) * 0.25, 0.6));
        const around = age * flier.turn + flier.phase;
        const own = shape ? heartAt(i) : { x: flier.x + Math.cos(around) * flier.wide, y: flier.y + Math.sin(around * 1.31) * flier.high };
        const shaking = shape ? 0.5 : 1;
        const x = mix(mix(from.x, own.x, isHere), away.x + flier.wide, isLeaving) + Math.sin(age * flier.flutter) * shaking;
        const y = mix(mix(from.y, own.y, isHere), away.y - flier.high, isLeaving) + Math.cos(age * flier.flutter * 0.8 + flier.phase) * shaking - 6 * arch(isHere);
        return { x, y, age };
      };
      const isHeard = what === 'bee' || what === 'ladybird';
      return {
        seconds, needs: seconds - 0.5, still: seconds * 0.5, cues: isHeard ? [[0, 'bee-happy', 0.22, 0], [0.9, 'bee-ask', 0.2, 2], [1.8, 'bee-happy', 0.16, 4]] : [[0, 'whoosh', 0.1, 9], [0.5, 'whoosh', 0.08, 11], ...(kind.isGlowing ? [[0.1, 'shimmer', 0.24, 2]] : [])],
        draw(painter, time) {
          if (kind.isGlowing) wholeHall(painter, `rgba(${NIGHT_COLOR}, ${0.55 * swell(time, 0, seconds, 0.45)})`); // small lights want a dark hall
          fliers.forEach((flier, i) => {
            const { x, y, age } = place_(flier, i, time);
            if (age < 0) return;
            const isLeft = place_(flier, i, time + 0.05).x < x;
            const frames = isLeft ? flier.kind.left : flier.kind.right;
            if (flier.kind.isGlowing) {
              const light = 0.6 + 0.4 * Math.sin(time * 5 + flier.phase);
              painter.rect(x - 4, y - 4, 8, 8, `rgba(255, 214, 110, ${0.14 * light})`);
              painter.rect(x - 3, y - 3, 6, 6, `rgba(255, 224, 120, ${0.24 * light})`);
              painter.rect(x - 2, y - 2, 4, 4, `rgba(255, 240, 160, ${0.5 * light})`);
            }
            const frame = frames[Math.floor(time * flier.kind.beat + flier.phase) % frames.length];
            painter.stamp(frame, x - frame.width / 2, y - frame.height / 2);
          });
        },
        feel: together(inMood('wonder', 0.2), (who, time) => (what === 'bee' && who.name !== 'hen' && isBetween(time, 0.7, 1.9) ? { sink: 1.2 * swell(time, 0.7, 1.9), eyesClosed: Math.sin(time * 9 + who.index) > 0.3 } : null)),
      };
    },

    // Birds, or ghosts, across the hall.
    fly(stage, { what, count = 5, from = 'right', place }) {
      const isLeft = from !== 'left';
      const side = isLeft ? -1 : 1;
      const isGhost = what === 'ghost';
      const isBig = what === 'stork';
      const start = place === 'speaker' ? stage.hands.x : isLeft ? stage.right + 8 : stage.left - 8;
      const end = isLeft ? stage.left - 14 : stage.right + 14;
      const length = Math.abs(end - start);
      const pace = Math.max(isGhost ? 52 : isBig ? 58 : 70, length / 2.9);
      const birds = listOf(count, (i) => ({
        kind: HallProps.flier(what, i), delay: place === 'speaker' ? i * 0.14 : count > 1 ? i * (isGhost ? 0.22 : 0.13) + randomBetween(0, 0.06) : 0, y: place === 'speaker' ? stage.hands.y : 50 + ((i * 13) % 30), pace: pace * randomBetween(0.95, 1.08), phase: i * 1.9, swing: isGhost ? 6 : 3.5,
      }));
      const seconds = birds.at(-1).delay + length / (pace * 0.95);
      const { sound: call } = birds[0].kind;
      return {
        seconds, needs: Math.min(seconds * 0.85, 3), still: seconds * 0.45,
        cues: [[0, 'whoosh', 0.2, isGhost ? -5 : 3], ...(call ? listOf(Math.min(count + 1, 4), (i) => [0.15 + i * 0.45, call, 0.24, (i % 3) * 2 - 1]) : [])],
        draw(painter, time) {
          birds.forEach(({ kind, delay, y, pace: own, phase, swing }) => {
            const age = time - delay;
            const far = age * own;
            if (age < 0 || far > length) return;
            const beating = time * kind.beat + phase;
            const frame = (isLeft ? kind.left : kind.right)[Math.floor(beating) % kind.right.length];
            const x = start + side * far;
            const climb = place === 'speaker' ? 40 * slowDown(Math.min(1, far / 90)) : 5 * (far / length);
            const high = y - climb + swing * Math.sin(age * 2.6 + phase) + (kind.right.length > 1 && beating % 2 < 1 ? 0.7 : 0);
            if (isGhost) painter.faded(0.88, () => painter.stamp(frame, x - frame.width / 2, high - frame.height / 2));
            else painter.stamp(frame, x - frame.width / 2, high - frame.height / 2);
          });
        },
        feel: together(inMood(isGhost ? 'fright' : 'wonder', 0.3), (who, time) => {
          const near = birds.some(({ delay, pace: own }) => Math.abs(start + side * (time - delay) * own - who.x) < 9);
          return near && who.name !== 'hen' ? { sink: 1.2, headDrop: 0.8 } : null;
        }),
      };
    },

    // One thing floats through the air as if somebody carried it.
    haunt(stage, { what }) {
      const isMachine = what === 'toaster';
      const frames = what === 'speech' || what === 'longscarf' || what === 'crown' || isMachine ? [picture(what)] : tilted(what);
      const seconds = 3.4;
      const placeAt = (time) => {
        const share = clamp(time / seconds, 0, 1);
        const x = mix(stage.hands.x, 88, smooth(Math.min(1, share * 2.2))) + 19 * Math.sin(share * TAU * 1.5) - 70 * smooth(shareOf(share, 0.74, 0.26));
        const y = stage.hands.y - 18 * Math.sin(Math.min(1, share * 1.4) * 1.57) + 7 * Math.sin(share * TAU * 2.4) - 52 * smooth(shareOf(share, 0.76, 0.24));
        return { x, y };
      };
      const toasts = isMachine ? listOf(3, (i) => {
        const at = 0.8 + i * 0.75;
        const { x, y } = placeAt(at);
        const thing = thrown('toast', i, at, tumble({ x, y: y - 4, up: 90, speed: -14 + i * 14, floor: 102 + i * 2, bounce: 0.25 }));
        thing.gone = seconds - 0.2;
        return thing;
      }) : [];
      return {
        seconds, needs: 3.1, still: 1.4,
        cues: isMachine ? [[0, 'mill', 0.3, 4], ...toasts.map(({ start }) => [start, 'housepop', 0.35, 5]), [1.4, 'mill', 0.3, 7]] : [[0, what === 'speech' || what === 'crown' ? 'shimmer' : 'spirit-happy', 0.24, 3], ...(what === 'handbell' ? listOf(6, (i) => [0.2 + i * 0.45, 'bell', 0.12, 12 - (i % 2) * 3]) : [[1.2, 'whoosh', 0.12, 4]])],
        draw(painter, time) {
          const { x, y } = placeAt(time);
          const slope = placeAt(time + 0.05).x - x;
          const frame = frames.length < 3 ? frames[0] : frames[slope > 0.35 ? 2 : slope < -0.35 ? 0 : what === 'spoon' || what === 'handbell' ? 2 : 1];
          listOf(5, (i) => {
            const before = placeAt(time - 0.09 * (i + 1));
            if (time < 0.09 * (i + 1)) return;
            if (isMachine) painter.stamp(puff('smoke', 1 + (i % 2)), before.x + 4, before.y - 2 - i);
            else drawStar(painter, before.x + ((i * 5) % 7) - 3, before.y + ((i * 3) % 7), 0.25 + i * 0.14, i % 2 ? PALETTE.blue[4] : '#ffffff', 1.4);
          });
          toasts.forEach((toast) => drawThing(painter, toast, time));
          painter.stamp(frame, x - frame.width / 2, y - frame.height / 2 + (isMachine ? Math.sin(time * 40) * 0.3 : 0));
        },
        feel: together(inMood('wonder', 0.15), (who, time) => (who.name === 'king' ? { headDrop: -0.9 * swell(time, 0.6, 2.8, 0.4), headX: Math.sin(time * 3.1) * 0.7 } : null)),
      };
    },

    // Rings of sparks: magic, or simply very shiny.
    sparkle(stage, { color = 'gold', place = 'speaker' }) {
      const spot = place === 'speaker' ? { x: stage.x - 5, y: stage.top + 14 } : place === 'king' ? { x: 50, y: 60 } : place === 'window' ? { x: 84, y: 44 } : { x: 90, y: 68 };
      const far = place === 'hall' ? 56 : 22;
      return {
        seconds: 1.9, needs: 1.7, still: 0.5, cues: [[0, 'shimmer', 0.4, color === 'purple' ? -4 : 0], ...(color === 'fire' ? [[0.05, 'burnt', 0.3, 0]] : [])],
        draw(painter, time) { drawMagic(painter, spot.x, spot.y, time, SPARK_COLORS[color], far); },
        feel: inMood('joy', 0.25),
      };
    },

    // Somebody is lifted off the floor. "isBounce" is a rubber rainbow, "isThrown" three guards.
    float(stage, { who: name = 'speaker', up = 14, isBounce, isThrown }) {
      const seconds = isThrown ? 3.4 : isBounce ? 2.1 : up > 30 ? 3.6 : 2.9;
      const heightAt = (time) => {
        if (isBounce) return up * arch(shareOf(time, 0, 0.62)) + up * 0.5 * arch(shareOf(time, 0.62, 0.44)) + up * 0.2 * arch(shareOf(time, 1.06, 0.3));
        if (isThrown) return 9 * arch(shareOf(time, 0.25, 0.34)) + 13 * arch(shareOf(time, 0.78, 0.38)) + up * (time < 1.9 ? slowDown(shareOf(time, 1.35, 0.5)) : 1 - smooth(shareOf(time, 1.95, 1.3)));
        return (up + 1.4 * Math.sin(time * 3.4)) * swell(time, 0, seconds, up > 30 ? 1.1 : 0.75);
      };
      const landings = isBounce ? [0.62, 1.06, 1.36] : isThrown ? [0.59, 1.16] : [];
      return {
        seconds, needs: seconds - 0.2, still: seconds * 0.4,
        cues: isBounce ? [[0, 'launch', 0.4, 6], [0.62, 'hop', 0.4, -3], [1.06, 'hop', 0.3, 1]] : isThrown ? [[0.25, 'whoosh', 0.25, 0], [0.78, 'whoosh', 0.3, 3], [1.35, 'launch', 0.35, 4], [1.9, 'shimmer', 0.3, 0]] : [[0, 'whoosh', 0.22, -4], [0.9, 'whoosh', 0.12, 0]],
        floor(painter, time) {
          if (name !== 'speaker' || isBounce) return;
          const height = heightAt(time);
          if (!isThrown && height > 1) { // the rope of whatever pulls
            drawLine(painter, stage.x - 5 + Math.sin(time * 3.4), -CEILING_HEIGHT, stage.hands.x + 3, stage.hands.y - height, PALETTE.plaster[1]);
          }
        },
        draw(painter, time) {
          landings.forEach((at) => { const age = time - at; if (isBetween(age, 0, 0.35)) [-1, 1].forEach((side) => { const radius = Math.max(1, Math.round(3 - age * 8)); painter.stamp(puff('dust', radius), stage.x + side * (6 + age * 26) - radius, 92 - radius - age * 6); }); });
        },
        feel: together((who, time) => (who.name === name && who.index === 0 ? { lift: heightAt(time), mouthOpen: heightAt(time) > up * 0.4, sink: landings.reduce((sum, at) => sum + 1.8 * arch(shareOf(time, at, 0.16)), 0), headDrop: 0.6 * Math.sin(time * 5) * (heightAt(time) > 2) } : null), inMood('wonder', 0.25)),
      };
    },

    // Little stars go around a head.
    dizzy(stage, { who: name = 'speaker' }) {
      const spot = name === 'guard' ? { x: 10, y: GUARD_TOP - 2 } : { x: stage.x - 1, y: stage.top - 2 };
      return {
        seconds: 2.1, needs: 1.9, still: 0.7, cues: [[0, 'log2', 0.45, 3], [0.08, 'bell', 0.12, 12], [0.5, 'mouse-ask', 0.16, 5]],
        draw(painter, time) {
          const strength = swell(time, 0.1, 2.05, 0.2);
          listOf(4, (i) => {
            const angle = time * 5.5 + (i / 4) * TAU;
            const x = spot.x + Math.cos(angle) * 9 * strength;
            const y = spot.y + Math.sin(angle) * 2.6;
            const color = i % 2 ? PALETTE.gold[4] : '#ffffff';
            painter.rect(x - 1, y, 3, 1, color);
            painter.rect(x, y - 1, 1, 3, color);
          });
        },
        feel: together((who, time) => (who.name === name && who.index === 0 ? { eyesClosed: isBetween(time, 0, 1.5), sink: 1 + Math.sin(time * 6) * swell(time, 0, 2, 0.3), headDrop: 0.8 * Math.sin(time * 6 + 1) * swell(time, 0, 2, 0.3), lift: 2 * arch(shareOf(time, 0, 0.2)) } : null), inMood('joy', 0.4)),
      };
    },
  });

  // ---- drawings for the floor
  const PRINTS = {
    paw: { layer: () => fromRows('print paw', ['.r.r.', 'r.r.r', '.rrr.', '.rrr.'], {}, false), gap: 8, every: 0.13, sounds: ['hop'], lane: 101 },
    mousepaw: { layer: () => fromRows('print mousepaw', ['k.k', '.k.'], {}, false), gap: 5, every: 0.07, sounds: ['pair'], lane: 102, count: 26 },
    foot: { layer: () => fromRows('print foot', ['.UUUU', 'UUUUU', '.UUU.'], {}, false), gap: 11, every: 0.27, sounds: ['chop', 'burnt'], lane: 102 },
    grape: { layer: () => fromRows('print grape', ['.v.v.v', 'VVVVV.', 'vvvvvv', '.vvvv.'], {}, false), gap: 9, every: 0.2, sounds: ['bite'], lane: 101 },
    elephant: { layer: () => fromRows('print elephant', ['..DDDDDDDD..', 'DDddddddddDD', 'DddddddddddD', 'DDddddddddDD', '.D.DD.DD.D..'], {}, false), gap: 25, every: 0.4, hops: 3.4, sounds: ['treefall'], lane: 103 },
    giantfoot: { layer: () => fromRows('print giantfoot', ['D..D..DDDDDDDDDD....', '.DD.DDddddddddddDD..', 'D.DDddddddddddddddDD', '.D.DDddddddddddddDD.', 'D..D..DDDDDDDDDDD...'], {}, false), gap: 42, every: 0.62, hops: 4.4, sounds: ['treefall'], lane: 103 },
  };
  // A bean that goes through the ceiling, leaf by leaf.
  const drawStalk = () => once('stalk', () => {
    const height = 106;
    const layer = new PixelLayer(23, height);
    layer.outlined((part) => {
      for (let y = 1; y < height; y += 1) {
        const x = 10 + Math.round(2.2 * Math.sin(y / 9));
        part.rect(x, y, 3, 1, PALETTE.leaf[2]);
        part.rect(x, y, 1, 1, PALETTE.leaf[3]);
        part.rect(x + 2, y, 1, 1, PALETTE.leaf[1]);
      }
      for (let i = 0; i < 10; i += 1) {
        const y = 6 + i * 10;
        const x = 10 + Math.round(2.2 * Math.sin(y / 9));
        const rows = ['..lLL..', '.lLLLll', 'lLLlll.', '.lllii.'];
        part.map(rows, HallProps.COLORS, i % 2 ? x + 3 : x - 7, y, i % 2 === 0);
      }
    });
    return layer;
  });
  const PLANTS = {
    beanlet: { layer: () => fromRows('beanlet', ['.lL...Ll.', 'lLLl.lLLl', '.llln.ll.', '...nn....', '....n....', 'oOOOOOOOq', '.oOOoooq.', '.oOooooq.', '..ooooq..']), x: 92, seconds: 0.6, stays: 1.6 },
    stalk: { layer: drawStalk, x: 103, isTall: true, seconds: 1, stays: 1.7 },
    tulip: { layer: () => picture('tulip') }, mushroom: { layer: () => picture('mushroom') }, sapling: { layer: () => fromRows('sapling row', ['...lLl...', '..lLLLl..', '.lLLLlll.', '.lLLllli.', '..lllii..', '...uU....', '...uU....', '...uU....']) },
    fern: { layer: () => fromRows('fern', ['l.......l', 'Ll..l..lL', '.lL.l.Ll.', '..lLlLl..', 'lLl.l.lLl', '..lLlLl..', '....n....']) },
    boottulip: { layer: () => fromRows('boottulip', ['..r.r...', '..rRr...', '...n....', '.n.nn...', '.uTntu..', '.uTtu...', '.uTttu..', '.tTttttt', '.UUUUUUU']) },
    flagpole: { layer: () => fromRows('flagpole', ['gg.........', 'uurrrrrr...', 'uurRRrrrrr.', 'uurrggrrrrr', 'uurrggrrrr.', 'uurrrrrr...', 'uu.........', 'uu.........', 'uu.........', 'uu.........', 'uu.........', 'uu.........', 'uu.........', 'uu.........', 'uu.........', 'uu.........', 'uu.........']), x: 106, seconds: 0.4, sound: 'hammer' },
    dandelion: { layer: () => fromRows('dandelion', ['.W.W.', 'WwWwW', '.WWW.', 'W.W.W', '..n..', '..n..', 'n.n.n', '.nnn.']) },
  };

  // ---- drawings for the air
  const SPARK_COLORS = {
    gold: ['#ffffff', PALETTE.gold[4], PALETTE.gold[3]], green: ['#ffffff', PALETTE.green[4], PALETTE.leaf[3]], purple: ['#ffffff', PALETTE.purple[4], PALETTE.purple[3]], fire: [PALETTE.gold[4], PALETTE.orange[4], PALETTE.red[3]], blue: ['#ffffff', PALETTE.blue[4], PALETTE.blue[3]],
  };
  // Sparks go out in a ring and turn a little, then smaller ones rise after them.
  function drawMagic(painter, x, y, time, colors, reach) {
    if (time < 0) return;
    const shades = colors.length === 1 ? SPARK_COLORS[colors[0]] : colors;
    listOf(20, (i) => {
      const start = i < 12 ? (i % 3) * 0.06 : 0.35 + ((i * 5) % 8) * 0.09;
      const share = (time - start) / (i < 12 ? 0.85 : 0.7);
      if (share <= 0 || share >= 1) return;
      const angle = i * 2.4 + share * 1.1;
      const far = i < 12 ? reach * (0.45 + (i % 3) * 0.27) * slowDown(share) : reach * 0.7 * noiseAt(i, 4, 2);
      const px = x + Math.cos(angle) * far;
      const py = y + Math.sin(angle) * far * 0.72 - (i < 12 ? 0 : 14 * share);
      drawStar(painter, px, py, share, shades[i % shades.length], i % 3 === 0 ? 3.4 : 2.2);
    });
  }
  // A quick puff, for whoever appears or vanishes.
  function drawPuffs(painter, x, y, age, color, size = 1) {
    if (age < 0 || age > 0.55) return;
    const share = age / 0.55;
    listOf(9, (i) => {
      const angle = i * 2.4;
      const radius = Math.round((5 - (i % 3)) * size * (share < 0.25 ? 0.6 + share * 1.6 : 1.33 * (1 - share)));
      if (radius < 1) return;
      const far = (4 + (i % 4) * 2.6) * size * slowDown(share);
      painter.stamp(puff(color, radius), x + Math.cos(angle) * far - radius, y + Math.sin(angle) * far * 1.1 - 3 * share - radius);
    });
  }
  // Steam from a chimney stays where it came out: "chimneyAt" tells where that was.
  function drawSteam(painter, time, chimneyAt, y) {
    for (let puffTime = Math.floor(time / 0.13) * 0.13; puffTime > time - 1 && puffTime > 0; puffTime -= 0.13) {
      const x = chimneyAt(puffTime);
      if (x === null) continue;
      const age = time - puffTime;
      const radius = Math.round(1 + 3.4 * arch(Math.min(1, 0.15 + age * 0.85)));
      painter.stamp(puff('steam', radius), x + Math.sin(puffTime * 9) * 2 - radius, y - age * 16 - radius);
    }
  }
  Happenings.moreKit = { PANES, wholeHall, drawStar, drawLine, everybody, drawMagic, drawPuffs, SPARK_COLORS };
}
