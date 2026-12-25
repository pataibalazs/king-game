// A small theatre in the hall. When the king has answered, the player sees what the visitor talks about: ducks run off, a
// cheese rolls away, all lights go out. happenings-plan.js says what happens after which answer, happenings-props.js has
// the drawings. Every happening knows how it looks at any moment, so nothing has to be remembered from frame to frame.
//
// A happening is { seconds, needs, draw, floor, outside, feel, cues, shake, still, end }:
//   seconds   how long it goes on, needs: how long the visitor has to stay for it
//   draw      paints in front of everybody, floor: behind the people, outside: behind the windows. All get the time.
//   feel      what it does to somebody, for example { lift: 2 }, see CALM in motion.js
//   cues      [seconds, name, volume, tone]: what can be heard, on the movement
//   still     the moment that is shown when somebody wants less motion, null for nothing at all
let Happenings;
{
  const { picture, spun, tilted, puff } = HallProps;
  const FIRST_MOMENT = 0.55; // seconds after the answer, when the visitor begins to react
  const JITTER = 0.14; // no two happenings start in the same rhythm
  const LONGEST_STAY = 3.9; // nobody has to wait longer for the next visitor
  const STILL_SECONDS = 1.8;
  const GRAVITY = 260; // squares per second, per second
  const KING = { x: 47, crown: 35, face: 49, lap: 66, feet: 79, step: 90 };
  const LANE = { back: 99, front: 109 }; // the free floor in front of everybody
  // So much higher everything moves on the floor when the ribbon with the news lies there, with one line or with two.
  const RAISED = [0, 8, 12];
  const LANES = [LANE, { back: 94, front: 99 }, { back: 90, front: 94 }];
  const ON_FLOOR = ['run', 'roll', 'cart', 'steps', 'sprout', 'appear', 'chase'];
  const SHADOW = 'rgba(30, 12, 48, 0.3)';
  const GUARD_TOP = 78;
  const TAU = Math.PI * 2;

  const listOf = (count, make) => Array.from({ length: count }, (_, i) => make(i));
  const asList = (value) => (Array.isArray(value) ? value : [value]);
  const isBetween = (time, from, to) => time >= from && time < to;
  const mix = (from, to, share) => from + (to - from) * share;
  // In from 0 to 1, stay, and out again.
  const swell = (time, from, to, soft = 0.2) => smooth(shareOf(time, from, soft)) * (1 - smooth(shareOf(time, to - soft, soft)));
  // Numbers that are spread well: one in every part, in a mixed order.
  const spread = (count, low, high) => {
    const order = listOf(count, (i) => i).sort(() => Math.random() - 0.5);
    return order.map((place) => low + ((place + randomBetween(0.15, 0.85)) / count) * (high - low));
  };
  const stampAt = (painter, layer, x, bottom) => painter.stamp(layer, x - layer.width / 2, bottom - layer.height);

  // ==== what happens to the people

  // Everybody notices something a bit later than the one before.
  const MOODS = {
    // Eyes and mouth open, then a smile.
    wonder(who, time) {
      if (who.name === 'king') return { headDrop: -1.2 * swell(time, 0, 1.5, 0.3) };
      return { mouthOpen: isBetween(time, 0.05, 0.6), headTurned: who.name !== 'speaker' && isBetween(time, 0, 1.6), smiling: who.isGlad && time > 0.6 };
    },
    // Laughing shakes the head and the belly.
    joy(who, time) {
      const shaking = swell(time, 0, 1.7, 0.25) * Math.abs(Math.sin(time * 10.5));
      if (who.name === 'king') return { headDrop: -0.5 * shaking, sink: 0.6 * shaking };
      if (!who.isGlad) return {};
      return { smiling: true, headDrop: 0.9 * shaking, lift: who.name === 'waiting' ? 1.3 * arch(shareOf(time, 0.1, 0.24)) : 0, headTurned: who.name === 'waiting' && time < 1.3 };
    },
    // A jump, then a look at what it was.
    fright(who, time) {
      const height = who.name === 'king' ? 1.7 : who.name === 'hen' ? 5 : 2.8;
      return {
        lift: height * arch(shareOf(time, 0, 0.27)), sink: arch(shareOf(time, 0.27, 0.14)), eyesClosed: isBetween(time, 0, 0.12),
        mouthOpen: isBetween(time, 0.12, 0.75), headTurned: who.name !== 'speaker' && isBetween(time, 0.4, 1.7),
      };
    },
    // Down with the head until it is over.
    duck(who, time, length) {
      const down = swell(time, 0, length, 0.16);
      return { sink: (who.name === 'king' ? 1.6 : 2.4) * down, headDrop: 1.4 * down, eyesClosed: down > 0.5 };
    },
  };
  const MOOD_DELAYS = { speaker: 0, king: 0.09, guard: 0.21, hen: 0.05, waiting: 0.12 };
  const inMood = (mood, at, length = 1) => (who, time) => MOODS[mood](who, time - at - MOOD_DELAYS[who.name] - who.index * 0.09, length);
  const add = (sum, feeling) => {
    Object.entries(feeling).forEach(([part, value]) => {
      if (typeof value === 'number') sum[part] += value;
      else sum[part] ||= value;
    });
  };
  // Several things at once.
  const together = (...feels) => (who, time) => {
    const sum = { ...CALM };
    feels.forEach((feel) => { if (feel) add(sum, feel(who, time) ?? {}); });
    return sum;
  };
  // Something lands on heads: [{ name, index, at }].
  const bumped = (bumps) => (who, time) => {
    const hit = bumps.find(({ name, index, at }) => name === who.name && index === who.index && isBetween(time, at, at + 0.3));
    if (!hit) return null;
    const share = (time - hit.at) / 0.3;
    return { headDrop: 1.6 * arch(share), sink: 0.8 * arch(share), eyesClosed: share < 0.6 };
  };
  // Somebody comes past on the floor: the guard and the hen jump, the king looks down. "xsAt" gives where they are.
  const passed = (xsAt, height = 3) => (who, time) => {
    const reach = who.name === 'king' ? 26 : who.name === 'hen' ? 12 : 13;
    const near = Math.min(...xsAt(time).map((x) => Math.abs(x - who.x)));
    if (near >= reach) return null;
    const closeness = smooth(1 - near / reach);
    if (who.name === 'king') return { headDrop: 1.4 * closeness };
    if (who.name === 'hen') return { lift: (height + 2) * closeness };
    if (who.name === 'guard') return { lift: height * closeness, headTurned: true };
    return { headTurned: who.name === 'waiting', smiling: who.isGlad };
  };

  // ==== things that fall, fly up and lie around

  // How things behave. drift: squares per second for whatever is light, the others drop and bounce.
  // spin: drawings per second. sounds: when they land.
  const PAPER = { drift: 30, sway: 9, sounds: ['card'], volume: 0.14 };
  const CLOTH = { spin: 6, bounce: 0.16, sounds: ['heart'], volume: 0.16 };
  const METAL = { spin: 9, bounce: 0.42, sounds: ['armour'], volume: 0.16 };
  const SOFT = { spin: 8, bounce: 0.3, sounds: ['hop'], volume: 0.16 };
  const DUST = { spin: 0, bounce: 0.3 };
  const DROPS = { spin: 0, bounce: 0, isSplashing: true, sounds: ['bite'], volume: 0.1 };
  const THINGS = {
    coin: { frames: () => HallProps.coins(), lies: () => HallProps.fromRows('lying coin', ['.GGGGG.', 'ggggggy', '.yyyyy.']), spin: 15, bounce: 0.46, sounds: ['coin1', 'coin2'], volume: 0.24 },
    confetti: { frames: (i) => HallProps.confetto(i), drift: 36, sway: 7, lies: (i) => HallProps.confetto(i)[1] },
    flaglet: { frames: (i) => HallProps.flaglet(i), drift: 34, sway: 8, lies: (i) => HallProps.flaglet(i)[1] },
    petal: { drift: 26, sway: 8 }, redpetal: { drift: 26, sway: 8 }, goldpetal: { drift: 26, sway: 8 }, leaf: { drift: 28, sway: 10 }, brownleaf: { drift: 28, sway: 10 },
    flake: { drift: 24, sway: 5, isEven: true }, bigflake: { drift: 24, sway: 6, isEven: true }, feather: { drift: 24, sway: 11 }, fluff: { drift: 17, sway: 6 }, seed: { drift: 15, sway: 7, isEven: true },
    letter: PAPER, page: PAPER, ticket: PAPER, stamp: PAPER, scrap: PAPER, bandage: { ...PAPER, drift: 34 }, scarf: { ...PAPER, drift: 40, sounds: ['heart'] },
    redbook: { spin: 6, bounce: 0.2, sounds: ['log1', 'log2'], volume: 0.22 }, log: { spin: 7, bounce: 0.3, sounds: ['log1', 'log2'], volume: 0.3 }, rail: { ...METAL, spin: 0, bounce: 0.25 },
    redsock: CLOTH, bluesock: CLOTH, greensock: CLOTH, goldsock: CLOTH, cushion: CLOTH, pillow: { ...CLOTH, spin: 0 }, glove: CLOTH, strawhat: CLOTH, redhat: CLOTH, bluehat: CLOTH, greenhat: CLOTH, tallhat: CLOTH, sheet: CLOTH,
    spoon: METAL, crown: { ...METAL, sounds: ['coinfinal'], spin: 7 }, helmet: METAL, armourbit: METAL, shield: METAL, spear: { ...METAL, spin: 0 }, gear: METAL, key: METAL, pot: METAL, anvil: { spin: 0, bounce: 0.12, sounds: ['treefall'], volume: 0.5 },
    glass: { spin: 12, bounce: 0.35, sounds: ['shimmer'], volume: 0.2 }, vaseshard: { spin: 10, bounce: 0.3, sounds: ['burnt', 'chop'], volume: 0.14 }, shell: { spin: 9, bounce: 0.3, sounds: ['egg'], volume: 0.2 }, chip: { spin: 9, bounce: 0.35, sounds: ['chop'], volume: 0.2 },
    drop: DROPS, jamdrop: { ...DROPS, splash: 'red' }, inkdrop: { ...DROPS, splash: 'black' }, mud: { ...DROPS, splash: 'brown', spin: 6 }, cream: { ...DROPS, splash: 'white' },
    crumb: DUST, sand: { drift: 60, sway: 1, isEven: true }, chalk: { drift: 60, sway: 1, isEven: true }, dust: { drift: 44, sway: 2, isEven: true }, ash: { drift: 30, sway: 4, isEven: true }, ember: { spin: 0, bounce: 0.4, sounds: ['burnt'], volume: 0.1 }, foam: { ...DROPS, splash: 'white' },
    bean: { spin: 12, bounce: 0.5, sounds: ['pair'], volume: 0.12 }, popcorn: { spin: 9, bounce: 0.45, sounds: ['pair', 'hop'], volume: 0.14 }, button: { ...METAL, sounds: ['coin2'], bounce: 0.5 }, nut: { spin: 9, bounce: 0.5, sounds: ['pair'], volume: 0.14 }, acorn: { spin: 9, bounce: 0.5, sounds: ['pair'], volume: 0.14 },
    potato: SOFT, purse: { ...SOFT, spin: 0, bounce: 0.12, sounds: ['pouch'], volume: 0.5 }, star: { spin: 6, bounce: 0.4, sounds: ['shimmer'], volume: 0.16 }, pin: { ...METAL, volume: 0.08 }, egg: { ...SOFT, frames: () => [HallProps.ball('egg').frames[0]], spin: 0 },
  };
  THINGS.bluebook = THINGS.redbook;
  THINGS.greenbook = THINGS.redbook;
  const behaviourOf = (what) => THINGS[what] ?? SOFT;
  const framesOf = (what, i) => {
    const { frames, drift, spin } = behaviourOf(what);
    if (frames) return frames(i);
    if (drift && !behaviourOf(what).isEven) return tilted(what);
    return drift || !spin ? [picture(what)] : spun(what);
  };

  // The way of something that is thrown: pieces of free flight, with a jump after every landing.
  // "heads" are places where it may land first: [{ x, y, half, name, index }].
  function tumble({ x, y, up = 0, speed = 0, floor, bounce, heads = [] }) {
    const legs = [];
    let start = 0;
    const flyTo = (target) => {
      const length = (up + Math.sqrt(up * up + 2 * GRAVITY * Math.max(0, target - y))) / GRAVITY;
      legs.push({ start, length, x, y, up, speed });
      start += length;
      x += speed * length;
      y = target;
      return Math.abs(GRAVITY * length - up);
    };
    let bump = null;
    const whole = (up + Math.sqrt(up * up + 2 * GRAVITY * (floor - y))) / GRAVITY;
    const head = heads.find((place) => {
      if (place.y - y < 24) return false;
      const time = (up + Math.sqrt(up * up + 2 * GRAVITY * (place.y - y))) / GRAVITY;
      return time < whole && Math.abs(x + speed * time - place.x) < place.half;
    });
    if (head) {
      flyTo(head.y);
      bump = { name: head.name, index: head.index, at: start };
      up = randomBetween(45, 70);
      speed = (x < head.x ? -1 : 1) * randomBetween(16, 30);
    }
    let impact = flyTo(floor);
    const lands = start;
    for (up = Math.min(95, impact * bounce); up > 13; up = impact * bounce) {
      speed *= 0.55;
      impact = flyTo(floor);
    }
    return { legs, lands, end: start, bump, floor };
  }
  const placeOnWay = ({ legs, end }, age) => {
    const leg = legs.findLast((other) => other.start <= age) ?? legs[0];
    const time = Math.min(age, end) - leg.start;
    const share = Math.min(time, leg.length);
    return { x: leg.x + leg.speed * share, y: leg.isRolling ? leg.y : leg.y - leg.up * share + (GRAVITY * share * share) / 2 };
  };

  // One thing on its way. "gone" is when it fades away again.
  const thrown = (what, i, start, way) => {
    const { spin = 0, lies, isSplashing, splash } = behaviourOf(what);
    return { what, start, way, frames: framesOf(what, i), spin: spin * randomBetween(0.8, 1.2), phase: i % 4, lying: lies?.(i), isSplashing, splash, floor: way.floor, depth: way.floor, lands: start + way.lands };
  };
  const drifting = (what, i, start, { x, y, floor, wind = 0 }) => {
    const { drift, sway = 8, lies } = behaviourOf(what);
    const speed = drift * randomBetween(0.85, 1.2);
    return { what, start, drift: { x, y, speed, wind, sway: sway * randomBetween(0.7, 1.2), turn: TAU / randomBetween(1.1, 1.7), phase: randomBetween(0, TAU) }, frames: framesOf(what, i), lying: lies?.(i), depth: floor, floor, lands: start + (floor - y) / speed };
  };
  const SPLASHES = { blue: [PALETTE.blue[4], PALETTE.blue[3]], red: [PALETTE.red[4], PALETTE.red[2]], black: [PALETTE.black[2], PALETTE.black[0]], brown: [PALETTE.brown[4], PALETTE.brown[2]], white: ['#ffffff', PALETTE.white[2]], green: [PALETTE.green[4], PALETTE.green[2]], purple: [PALETTE.purple[4], PALETTE.purple[2]] };

  // A crown of drops and a small puddle.
  function drawSplash(painter, x, y, age, [light, dark], size = 1) {
    const share = age / 0.32;
    if (share < 1) {
      [-1, -0.4, 0.4, 1].forEach((side, i) => painter.rect(x + side * (1.5 + 4.5 * share) * size, y - 1 - 7 * size * arch(share) * (i % 2 ? 1 : 0.6), 1, 1, light));
    }
    const wide = Math.round(2 + 3 * size * Math.min(1, share));
    painter.rect(x - wide, y, wide * 2, 1, dark);
    painter.rect(x - wide + 1, y, wide, 1, light);
  }

  function drawThing(painter, thing, time) {
    const age = time - thing.start;
    if (age < 0) return;
    const { frames, floor } = thing;
    const left = 1 - shareOf(time, thing.gone, 0.22);
    if (left <= 0) return;
    let x;
    let y;
    let frame;
    let isDown = time >= thing.lands;
    if (thing.drift) {
      const { drift } = thing;
      const fallen = Math.min(age, thing.lands - thing.start);
      const swing = fallen * drift.turn + drift.phase;
      const slope = Math.cos(swing);
      x = drift.x + drift.wind * fallen + drift.sway * Math.sin(swing);
      y = drift.y + drift.speed * fallen - 1.5 * Math.abs(Math.sin(swing));
      if (isDown) y = floor;
      const tilt = frames.length < 3 || isDown ? 1 : slope > 0.45 ? 2 : slope < -0.45 ? 0 : 1;
      frame = frames[frames.length < 3 ? 0 : tilt];
    } else {
      ({ x, y } = placeOnWay(thing.way, age));
      isDown = age >= thing.way.end;
      if (thing.isSplashing && time >= thing.lands) {
        painter.faded(left, () => drawSplash(painter, x, floor, time - thing.lands, SPLASHES[thing.splash ?? 'blue']));
        return;
      }
      const turn = Math.floor(Math.min(age, thing.way.end) * thing.spin) + thing.phase;
      frame = frames[isDown && frames.length === 4 ? (turn + (turn % 2)) % 4 : turn % frames.length];
    }
    if (isDown && thing.lying) frame = thing.lying;
    const height = floor - y;
    if (height < 45) {
      const wide = frame.width * 0.7 * (1 - Math.max(0, height) / 60);
      painter.rect(x - wide / 2, floor - 1, wide, 1, SHADOW);
    }
    if (left < 1) painter.faded(left, () => stampAt(painter, frame, x, y));
    else stampAt(painter, frame, x, y);
  }

  // Many things at once: they fade away one after the other, and only some of them are heard.
  function pileOf(things, { linger = 0.9, feel, mood = 'wonder', needs, extraCues = [] } = {}) {
    const lastLanding = Math.max(...things.map(({ lands, way, start }) => (way ? start + way.end : lands)));
    const seconds = lastLanding + linger;
    things.forEach((thing) => { thing.gone = Math.max((thing.way ? thing.start + thing.way.end : thing.lands) + 0.3, seconds - 0.25 - randomBetween(0, linger * 0.7)); });
    things.sort((a, b) => a.depth - b.depth);
    const cues = [...extraCues];
    let previous = -1;
    [...things].sort((a, b) => a.lands - b.lands).forEach(({ what, lands }, i) => {
      const { sounds, volume } = behaviourOf(what);
      if (!sounds || lands - previous < 0.09 || cues.length > 13) return;
      previous = lands;
      cues.push([lands, sounds[i % sounds.length], volume * randomBetween(0.75, 1.1), randomBetween(-2, 3)]);
    });
    const bumps = things.filter(({ way }) => way?.bump).map(({ start, way }) => ({ ...way.bump, at: start + way.bump.at }));
    return {
      seconds, needs: needs ?? Math.min(lastLanding, 2.45), cues, still: lastLanding * 0.62,
      draw(painter, time) { things.forEach((thing) => drawThing(painter, thing, time)); },
      feel: together(inMood(mood, 0.15, 1.2), bumps.length ? bumped(bumps) : null, feel),
    };
  }

  // Where happenings begin. Everybody faces the king, so what a visitor lets go flies to the left.
  const spotOf = (stage, name) => ({
    king: { x: 50, y: 62, low: 58, high: 114 }, speaker: { ...stage.hands, low: 66, high: stage.hands.x + 12 }, guard: { x: 14, y: 90, low: 20, high: 62 },
    window: { x: 82, y: 44, low: 72, high: 112 }, floor: { x: 98, y: 102, low: 62, high: 134 }, ceiling: { x: 96, y: -8, low: 30, high: 150 }, hall: { x: 96, y: 70, low: 60, high: 140 },
  })[name];

  // ==== the library. Every happening gets the stage (who stands where) and what the plan says.
  const LIBRARY = {
    // Things come down from the ceiling.
    fall(stage, { what, count = 12, place, isEven }) {
      const names = asList(what);
      const isFew = count <= 10;
      const [low, high] = place === 'window' ? [70, 128] : isFew ? [60, 114] : [Math.max(12, stage.left - 6), Math.min(204, stage.right + 6)];
      const places = spread(count, low, high);
      const isLight = behaviourOf(names[0]).drift;
      const lasting = isFew ? count * 0.13 : isLight ? 1.5 : 1.1;
      return pileOf(places.map((x, i) => {
        const name = names[i % names.length];
        const start = isEven ? i * 0.1 : count === 1 ? 0 : (i / count) ** 0.85 * lasting + randomBetween(0, 0.1);
        const floor = randomBetween(stage.lane.back, stage.lane.front);
        if (behaviourOf(name).drift) return drifting(name, i, start, { x, y: place === 'window' ? 34 : -6, floor, wind: randomBetween(-3, 1) });
        const way = tumble({ x: isEven ? 66 + ((i * 7) % 50) : x, y: place === 'window' ? 34 : -6, floor, speed: place === 'window' ? randomBetween(-22, 26) : 0, up: place === 'window' ? 40 : 0, bounce: behaviourOf(name).bounce, heads: stage.heads });
        return thrown(name, i, start, way);
      }), { linger: isLight ? 0.7 : 0.9 });
    },

    // Things fly up from somebody, or out of the floor.
    toss(stage, { what, count = 8, place = 'speaker', to, up, rolls, splash }) {
      const names = asList(what);
      if (to) return throwTo(stage, { names, count, place, to, splash });
      if (place === 'ceiling') return LIBRARY.fall(stage, { what, count });
      const spot = spotOf(stage, place);
      const places = spread(count, spot.low, spot.high);
      return pileOf(listOf(count, (i) => {
        const name = names[i % names.length];
        const floor = randomBetween(stage.lane.back, stage.lane.front);
        const from = { x: place === 'floor' ? places[i] + randomBetween(-8, 8) : spot.x + randomBetween(-2, 2), y: spot.y };
        const strength = up ?? randomBetween(80, 135) * (count === 1 ? 0.9 : 1);
        const way = tumble({ ...from, up: strength, floor, bounce: behaviourOf(name).bounce });
        const target = count === 1 ? spot.x - Math.sign(spot.x - 90) * 24 : places[i];
        const speed = (target - from.x) / way.lands;
        const real = tumble({ ...from, up: strength, speed, floor, bounce: behaviourOf(name).bounce });
        if (rolls) rollOn(real);
        return thrown(name, i, count === 1 ? 0 : (i / count) * Math.min(0.9, count * 0.07) + randomBetween(0, 0.05), real);
      }), { extraCues: [[0, 'whoosh', 0.14, randomBetween(-2, 4)]], linger: rolls ? 0.5 : 0.9 });
    },

    // Things rise and sway: hearts, notes, bubbles, lanterns.
    rise(stage, { what, count = 7, place = 'speaker', pops = 0 }) {
      const kind = RISING[what] ?? { frames: () => tilted(what), seconds: 2.3, sway: 5 };
      const wide = place === 'hall' || count > 11;
      const spot = place === 'speaker' ? { x: stage.hands.x - 6, y: stage.top + 8 } : place === 'king' ? { x: 58, y: 46 } : place === 'guard' ? { x: 14, y: 80 } : spotOf(stage, place);
      const lean = place === 'speaker' ? -1 : 1;
      const xs = wide ? spread(count, stage.left + 6, Math.min(stage.right, 200) - 6) : null;
      const things = listOf(count, (i) => ({
        start: wide ? randomBetween(0, 1) : i * (0.16 + (i % 2) * 0.05), length: kind.seconds * randomBetween(0.85, 1.15), x: xs ? xs[i] : spot.x + lean * randomBetween(0, 9), y: xs ? randomBetween(76, 100) : spot.y + randomBetween(-2, 4),
        side: xs ? randomBetween(-6, 6) : lean * (5 + ((i * 11) % 24)), height: randomBetween(34, 46) * (kind.reach ?? 1), phase: i * 1.7, frames: kind.frames(i), popsAt: i < pops ? 0.45 + i * 0.12 : 1,
      }));
      const seconds = Math.max(...things.map(({ start, length }) => start + length));
      const cues = (kind.cues?.(things) ?? []).slice(0, 9);
      things.filter(({ popsAt }) => popsAt < 1).forEach(({ start, length, popsAt }) => cues.push([start + length * popsAt, 'housepop', 0.4, 6]));
      return {
        seconds, needs: Math.min(seconds, 2.4), cues, still: seconds * 0.5, feel: kind.mood === null ? null : inMood(kind.mood ?? 'wonder', 0.2),
        draw(painter, time) {
          things.forEach((thing) => {
            const share = (time - thing.start) / thing.length;
            if (share < 0 || share > 1) return;
            const sway = Math.sin(share * TAU * (kind.swings ?? 1.4) + thing.phase);
            const x = thing.x + thing.side * slowDown(share) + kind.sway * sway * Math.min(1, share * 4);
            const y = thing.y - thing.height * (kind.isEven ? share : share ** 0.85) - (kind.step ? kind.step * Math.abs(Math.sin(share * TAU * 2.5)) : 0);
            if (share > thing.popsAt - 0.06) {
              drawPop(painter, x, y - 4, (share - thing.popsAt + 0.06) * thing.length / 0.2, kind.popColor);
              return;
            }
            const frame = kind.frameAt ? kind.frameAt(thing.frames, share, time + thing.phase) : thing.frames[sway > 0.4 ? thing.frames.length - 1 : sway < -0.4 ? 0 : Math.min(1, thing.frames.length - 1)];
            if (kind.glow) HALOS.forEach(([radius, light]) => painter.rect(x - radius, y - 5 - radius, radius * 2, radius * 2, `rgba(255, 214, 120, ${light * swell(share, 0, 1, 0.2)})`));
            stampAt(painter, frame, x, y);
          });
        },
      };
    },

    // A cloud of flour, smoke or steam that hides somebody for a moment.
    cloud(stage, { color = 'flour', place = 'speaker', size = 1, isSneezy }) {
      const spot = place === 'speaker' ? { x: stage.x - 4, y: 82 } : place === 'king' ? { x: 58, y: 62 } : { x: 92, y: 100 };
      const isLow = place === 'floor';
      const isHeavy = color === 'soot' || color === 'flour' || color === 'pepper';
      const puffs = listOf(Math.round((isLow ? 40 : 30) * (0.5 + size / 2)), (i) => {
        const angle = (i * 2.4) % TAU;
        const far = Math.sqrt(noiseAt(i, 3, 8)) * 24 * size;
        return {
          start: isLow ? noiseAt(i, 6, 8) * 0.8 : (i / 30) * 0.45, length: randomBetween(1, 1.7), x: isLow ? mix(stage.left, stage.right, noiseAt(i, 1, 8)) : spot.x + Math.cos(angle) * far * 0.35, y: spot.y + (isLow ? randomBetween(-8, 8) : Math.sin(angle) * far * 0.25),
          toX: Math.cos(angle) * far + (isLow ? randomBetween(-14, 14) : 0), toY: Math.sin(angle) * far * 0.6 - (isHeavy ? 3 : 14) * size, radius: Math.round(randomBetween(4, 8) * (0.55 + size * 0.45)),
        };
      }).sort((a, b) => a.y + a.toY - b.y - b.toY);
      const crumbs = isHeavy ? listOf(Math.round(22 * size), (i) => drifting(color === 'soot' ? 'ash' : 'dust', i, randomBetween(0.3, 0.9), { x: spot.x + randomBetween(-26, 22) * size, y: spot.y - randomBetween(4, 22), floor: randomBetween(stage.lane.back, stage.lane.front) })) : [];
      crumbs.forEach((crumb) => { crumb.gone = crumb.lands + 0.3; });
      const seconds = isSneezy ? 2.9 : 2.3;
      return {
        seconds, needs: seconds - 0.3, still: 0.5, cues: [[0, 'whoosh', 0.3, -4], ...(isHeavy ? [[0.03, 'heart', 0.3, -9]] : []), ...(isSneezy ? [[0.55, 'sneeze', 0.3, 2]] : [])],
        draw(painter, time) {
          puffs.forEach((one) => {
            const share = (time - one.start) / one.length;
            if (share <= 0 || share >= 1) return;
            const grown = share < 0.2 ? share / 0.2 : 1 - ((share - 0.2) / 0.8) ** 1.7;
            const radius = Math.round(one.radius * grown);
            if (radius < 1) return;
            const way = slowDown(share);
            painter.stamp(puff(color, radius), one.x + one.toX * way - radius, one.y + one.toY * way - radius);
          });
          crumbs.forEach((crumb) => drawThing(painter, crumb, time));
        },
        feel: together((who, time) => (who.name === place && time > 0.1 && time < 1.4 ? { eyesClosed: true } : null), isSneezy ? (who, time) => (who.name === 'king' ? sneezing(time, 1.65) : null) : inMood('wonder', 0.3)),
      };
    },

    run: (stage, options) => runThrough(stage, options),
  };

  // What rises, and how.
  const HALOS = [[7, 0.1], [5, 0.12], [3, 0.16]];
  const RISING = {
    heart: { frames: (i) => ['small', 'middle', 'big'].map(HallProps.heart).slice(0, 2 + (i % 2)), frameAt: (frames, share) => frames[share < 0.12 ? 0 : share < 0.24 ? 1 : share > 0.9 ? 0 : frames.length - 1], seconds: 1.7, sway: 2.5, mood: 'joy', popColor: PALETTE.red[4], cues: (things) => things.map(({ start }, i) => [start, 'heart', 0.24, [0, 4, 7, 9, 12, 9, 7][i % 7]]) },
    note: { frames: (i) => [HallProps.note(i)], seconds: 1.9, sway: 4, step: 3, mood: 'joy', popColor: '#ffffff', cues: () => [[0, 'lute', 0.4, 0]] },
    bubble: { frames: (i) => [2, 3 + (i % 3)].map(HallProps.bubble), frameAt: (frames, share) => frames[share < 0.12 ? 0 : 1], seconds: 1.9, sway: 3, isEven: true, popColor: PALETTE.blue[4], cues: (things) => things.map(({ start, length }) => [start + length * 0.94, 'bite', 0.16, 9]) },
    foam: { frames: () => [picture('foam')], seconds: 1.5, sway: 2, popColor: '#ffffff', cues: (things) => things.slice(0, 5).map(({ start }) => [start, 'bite', 0.12, 4]) },
    balloon: { frames: (i) => [HallProps.balloon(['red', 'blue', 'gold', 'green'][i % 4])], seconds: 2.6, sway: 3, reach: 1.7, isEven: true, popColor: PALETTE.red[4], cues: () => [[0, 'whoosh', 0.14, 6]] },
    lantern: { frames: (i) => [HallProps.lantern(['gold', 'red', 'blue', 'orange', 'purple'][i % 5])], seconds: 3, sway: 3, reach: 1.3, isEven: true, glow: true, popColor: PALETTE.gold[4], cues: () => [[0, 'shimmer', 0.24, -3]] },
    zzz: { frames: () => [0, 1, 2].map(HallProps.letterZ), frameAt: (frames, share) => frames[Math.min(2, Math.floor(share * 3.6))], seconds: 1.8, sway: 3, isEven: true, mood: null, popColor: '#ffffff' },
    sheet: { frames: () => tilted('sheet'), seconds: 2.6, sway: 6, reach: 1.6, cues: () => [[0, 'whoosh', 0.2, -3], [0.7, 'whoosh', 0.14, 0]] },
    umbrella: { frames: () => tilted('umbrella'), seconds: 2.6, sway: 6, reach: 1.5, cues: () => [[0, 'whoosh', 0.2, 2]] },
  };
  function drawPop(painter, x, y, share, color = '#ffffff') {
    if (share >= 1) return;
    const far = 1 + 3.5 * slowDown(share);
    [[-1, 0], [1, 0], [0, -1], [0, 1], [-0.7, -0.7], [0.7, -0.7], [-0.7, 0.7], [0.7, 0.7]].forEach(([dx, dy]) => painter.rect(x + dx * far, y + dy * far, 1, 1, color));
  }

  // A... aa... ACHOO: "at" is the moment when it bursts out.
  function sneezing(time, at) {
    const breath = smooth(shareOf(time, at - 0.75, 0.3)) * 0.5 + smooth(shareOf(time, at - 0.35, 0.3)) * 0.5;
    if (time < at) return { headDrop: -2 * breath, eyesClosed: breath > 0.5, lift: 0.4 * breath };
    return { headDrop: 3.4 * (1 - smooth(shareOf(time, at + 0.1, 0.4))), sink: 1.2 * arch(shareOf(time, at, 0.3)), eyesClosed: time < at + 0.35, headX: 1.5 * arch(shareOf(time, at, 0.3)) };
  }

  // From one pair of hands to another.
  const HANDS = { king: { x: 53, y: 66 }, speaker: null };
  function throwTo(stage, { names, count, place, to, splash }) {
    const from = spotOf(stage, place);
    const goal = HANDS[to] ?? stage.hands;
    const things = listOf(count, (i) => {
      const length = randomBetween(0.62, 0.74);
      const target = { x: goal.x + randomBetween(-3, 3) * (count > 1), y: goal.y + randomBetween(-3, 3) * (count > 1) };
      const name = names[i % names.length];
      return { name, start: i * (count > 6 ? 0.075 : 0.2) + randomBetween(0, 0.04), length, target, frames: framesOf(name, i), up: (from.y - target.y) / length + (GRAVITY * length) / 2, phase: i % 4 };
    });
    const last = things.at(-1).start + things.at(-1).length;
    const catches = things.map(({ start, length }) => start + length);
    const burst = splash === 'snow' ? listOf(14, (i) => ({ x: Math.cos(i * 2.4) * randomBetween(5, 14), y: Math.sin(i * 2.4) * randomBetween(4, 9) - 6 })) : [];
    return {
      seconds: last + 0.7, needs: last + 0.45, still: things[0].length * 0.6,
      cues: [...things.slice(0, 5).map(({ start }) => [start, 'whoosh', 0.16, randomBetween(-1, 5)]), ...things.slice(0, 8).map(({ name }, i) => [catches[i], splash ? 'heart' : behaviourOf(name).sounds?.[0] ?? 'hop', splash ? 0.5 : (behaviourOf(name).volume ?? 0.16) * 1.1, splash ? -7 : i % 5])],
      draw(painter, time) {
        things.forEach(({ start, length, target, frames, up, phase }) => {
          const age = time - start;
          if (age < 0 || age > length) return;
          const x = mix(from.x, target.x, age / length);
          const y = from.y - up * age + (GRAVITY * age * age) / 2;
          stampAt(painter, frames[(Math.floor(age * 8) + phase) % frames.length], x, y + 3);
        });
        if (!burst.length || time < last) return;
        const age = time - last;
        const share = Math.min(1, age / 0.45);
        [5, 4, 3].forEach((radius, i) => { if (share < 0.8 - i * 0.2) painter.stamp(puff('steam', radius), goal.x + [-3, 4, 0][i] * (1 + share) - radius, goal.y - 16 - i * 3 - radius); });
        if (share < 1) burst.forEach(({ x, y }, i) => painter.rect(goal.x + x * slowDown(share), goal.y - 14 + y * slowDown(share) + 16 * share * share, i % 3 ? 1 : 2, i % 3 ? 1 : 2, '#ffffff'));
      },
      feel: (who, time) => {
        if (who.name !== to) return null;
        const hit = catches.findLast((moment) => moment <= time);
        if (hit === undefined) return time > last - 0.25 && splash ? { eyesClosed: true } : null;
        const share = shareOf(time, hit, 0.25);
        return { sink: arch(share) * (splash ? 1.6 : 0.8), headX: splash ? -2 * arch(share) : 0, headDrop: splash ? arch(share) : 0, eyesClosed: Boolean(splash) && time < hit + 0.4 };
      },
    };
  }

  // A coin that runs away on its edge after it has landed.
  function rollOn(way) {
    const last = way.legs.at(-1);
    const x = last.x + last.speed * last.length;
    const floor = last.y;
    [[34, 0.5], [20, 0.4], [9, 0.3]].reduce((place, [speed, length]) => {
      way.legs.push({ start: way.end, length, x: place, y: floor, up: 0, speed: -speed, isRolling: true });
      way.end += length;
      return place - speed * length;
    }, x);
  }

  // ==== those who run through the hall
  function runThrough(stage, { what, count = 1, from = 'right', to, stop, speed, gap, hop, isWild, isSlow, rounds = 1, isBackwards, isSideways, hearts, isSmoking }) {
    if (from === 'magic') return LIBRARY.appear(stage, { what, count });
    const names = asList(what);
    const isLeft = from !== 'left' && !(to === 'right' || (from === 'king' && to === 'speaker'));
    const side = isLeft ? -1 : 1;
    const kinds = listOf(count, (i) => {
      const name = names[i % names.length];
      return { ...HallProps.runner(name, isBackwards ? !isLeft : isLeft), back: rounds > 1 ? HallProps.runner(name, !isLeft).frames : null };
    });
    const start = from === 'speaker' ? stage.x - 8 : from === 'near' ? stage.x - 12 : from === 'king' ? 66 : isLeft ? stage.right + 8 : stage.left - 8;
    const end = to === 'speaker' ? stage.x - 13 : isLeft ? stage.left - 16 : stage.right + 16;
    const isFromSomebody = from === 'speaker' || from === 'near' || from === 'king';
    const pace = speed ?? (isSlow ? kinds[0].speed : Math.max(kinds[0].speed, Math.abs(end - start) / 3.4, (Math.abs(end - start) + count * 9) / 4.6)) * (isWild ? 1.25 : 1);
    const distance = gap ?? kinds[0].gap * (isWild ? 0.55 : 1);
    const stopAt = stop === true ? 92 : stop;
    let behind = 0;
    const lanes = spread(count, LANE.back + 2, LANE.front);
    const runners = kinds.map((kind, i) => {
      const isLast = count > 3 && i === count - 1;
      const own = { kind, delay: isFromSomebody ? i * Math.max(0.12, distance / pace) : (behind + (isLast ? distance * 1.3 : 0)) / pace, pace: pace * (isWild ? randomBetween(0.85, 1.2) : isLast ? 1.12 : randomBetween(0.985, 1.015)), lane: count === 1 ? 105 : isWild ? lanes[i] : 103 + (i % 2) * 3, phase: randomBetween(0, 1) };
      behind += names.length > 1 ? (kind.gap + kinds[Math.min(i + 1, count - 1)].gap) / 2 : distance * (isWild ? randomBetween(0.5, 1.5) : 1);
      if (stopAt !== undefined) own.stop = Math.max(6, Math.abs(stopAt - start) - i * distance);
      return own;
    });
    const HOLD = 0.95;
    // How far somebody has come, and whether he stands still for a moment.
    const wayOf = (runner, time) => {
      const age = time - runner.delay;
      if (age < 0) return { far: -1, isStill: false };
      if (runner.stop === undefined) return { far: age * runner.pace, isStill: false };
      const braking = 0.3;
      const reach = runner.stop - (runner.pace * braking) / 2;
      const arrives = reach / runner.pace;
      if (age < arrives) return { far: age * runner.pace, isStill: false };
      const slow = Math.min(braking, age - arrives);
      const stopped = reach + runner.pace * (slow - (slow * slow) / (2 * braking));
      const waited = age - arrives - braking;
      if (waited < HOLD) return { far: stopped, isStill: waited > 0, waited };
      return { far: stopped + (waited - HOLD) * runner.pace, isStill: false };
    };
    const length = Math.abs(end - start);
    const endOf = (runner) => runner.delay + length / runner.pace + (runner.stop === undefined ? 0 : HOLD + 0.15);
    const oneRound = Math.max(...runners.map(endOf));
    const seconds = Math.min(oneRound * rounds, isSlow || from === 'near' ? 7 : 9);
    const order = [...runners].sort((a, b) => a.lane - b.lane);
    // The second time they come back the other way.
    const roundAt = (time) => (time < oneRound || rounds < 2 ? { age: time, from: start, turn: side } : { age: time - oneRound, from: end, turn: -side });
    const xsAt = (time) => runners.map((runner) => {
      const { age, from: origin, turn } = roundAt(time);
      const { far } = wayOf(runner, age);
      return far < 0 ? 999 : origin + turn * far;
    });
    const cues = [];
    const { sounds, isHeavy } = kinds[0];
    if (sounds.length) listOf(Math.min(5, count + 1), (i) => cues.push([(i * oneRound) / 7 + randomBetween(0, 0.12) + (isFromSomebody ? 0 : 0.12), sounds[i % sounds.length], (sounds[i % sounds.length].includes('-') ? 0.3 : 0.2) * randomBetween(0.8, 1.1), randomBetween(-1, 2) + (i % 3)]));
    if (isHeavy) listOf(6, (i) => cues.push([0.1 + i * 0.22, 'step1', 0.3, -5 + (i % 2)]));
    const drawRunner = (painter, runner, time) => {
      const { age, from: origin, turn } = roundAt(time);
      const { far, isStill, waited } = wayOf(runner, age);
      if (far < 0 || far > length) return;
      const { kind } = runner;
      const frames = turn === side ? kind.frames : kind.back;
      const stride = far / kind.stride + runner.phase;
      const inStride = stride % 1;
      const frame = frames[isStill ? 0 : Math.floor(stride * frames.length) % frames.length];
      const height = (hop ?? kind.hop) * (isWild ? 1.3 : 1);
      let lift = height * arch(inStride) + (kind.bob && inStride > 0.5 ? kind.bob * 0.6 : 0);
      if (isStill) lift = 3 * arch(shareOf(waited, 0.12, 0.24)) + 2.2 * arch(shareOf(waited, 0.42, 0.2)); // a hop of joy before the king
      const x = origin + turn * far + (kind.waddle ?? 0) * Math.sin(stride * TAU) * 0.6;
      // Whoever jumps out of somebody's arms comes down to the floor first.
      const down = isFromSomebody ? shareOf(far, 0, 16) : 1;
      const floor = mix(94, runner.lane, down);
      lift += isFromSomebody && from !== 'near' ? 13 * (1 - down * down) : 0;
      painter.rect(x - frame.width * 0.36, floor - 1, frame.width * 0.72 * (1 - lift / 40), 1, SHADOW);
      if (kind.isHeavy) drawHeels(painter, x - turn * frame.width * 0.4, floor, inStride);
      const slide = isSideways ? Math.round(Math.sin(stride * TAU)) : 0;
      painter.stamp(frame, x - frame.width / 2, floor - frame.height - lift + slide * 0.5 + 1);
      if (hearts && far > length * 0.7) stampAt(painter, HallProps.heart('middle'), x, floor - 26 - (far - length * 0.7) * 0.6);
      if (isSmoking) [0, 1, 2].forEach((i) => { const age = (time * 1.4 + i / 3) % 1; painter.stamp(puff('smoke', 1 + Math.round(2 * arch(age))), x - 2 + age * 9, floor - frame.height - 3 - age * 13); });
    };
    return {
      seconds, needs: isFromSomebody && from !== 'near' ? Math.min(seconds, 2.6) : from === 'near' ? 2.6 : to === 'speaker' ? Math.min(oneRound * 0.86, 3.4) : Math.min(oneRound * 0.75 * rounds, rounds > 1 ? 3.4 : 2.7), cues, still: stopAt === undefined ? Math.min(1.2, seconds / 2) : runners[0].stop / pace + 0.2,
      draw(painter, time) {
        const fading = from === 'near' || to === 'speaker' ? shareOf(time, seconds - 0.3, 0.3) : 0;
        const paint = () => order.forEach((runner) => drawRunner(painter, runner, time));
        if (fading > 0) painter.faded(1 - fading, paint);
        else paint();
      },
      feel: together(passed(xsAt, isHeavy ? 4 : 3), inMood(isWild ? 'fright' : 'wonder', 0.35)),
    };
  }
  // Dust at the heels of heavy ones.
  function drawHeels(painter, x, floor, inStride) {
    if (inStride > 0.8) return;
    const radius = inStride < 0.4 ? 2 : 1;
    painter.stamp(puff('dust', radius), x - radius, floor - radius * 2 - inStride * 3);
  }

  // ==== who stands where

  // Whether the news of this answer cover the floor, see outcome.js. On a phone they are under the picture.
  const isUpright = window.matchMedia('(max-aspect-ratio: 1/1)');
  const LETTER = 0.97; // in em of the ribbon, like the next two
  const GOOD = 9.7;
  const RIBBON_WIDTH = 69;
  function ribbonLines({ outcome }, request, accepted) {
    if (isUpright.matches) return 0;
    if (accepted && request.errand) return 1;
    const news = outcome.newsOf(request, accepted);
    if (!news) return 0;
    const goods = Object.values((accepted ? request.change : request.changeIfRefused) ?? {}).filter(Boolean).length;
    return news.length * LETTER + goods * GOOD > RIBBON_WIDTH ? 2 : 1;
  }

  function stageFor(game, visitor, accepted) {
    const { front, height } = figureOf(visitor.look);
    const picture = game.output.canvas.getBoundingClientRect();
    const square = picture.width / VIEW.width || 1;
    const top = visitor.y - height;
    const heads = [{ name: 'king', index: 0, x: KING.x, y: KING.crown + 1, half: 6 }, { name: 'speaker', index: 0, x: visitor.x, y: top + 1, half: 5 }];
    game.queue.visitors.slice(1, 4).forEach(({ look, x, y }, i) => heads.push({ name: 'waiting', index: i, x, y: y - figureOf(look).height + 1, half: 5 }));
    if (game.hasGuard) heads.push({ name: 'guard', index: 0, x: game.guard.x, y: GUARD_TOP, half: 5 });
    const lines = ribbonLines(game, visitor.request, accepted);
    return {
      game, accepted, visitor, raise: RAISED[lines], lane: LANES[lines], x: visitor.x, top, heads, hands: { x: visitor.x - Math.min(front, 14), y: visitor.y - 12 }, mouth: { x: visitor.x - Math.min(front, 12), y: visitor.y - height * 0.66 },
      left: Math.max(0, -picture.left / square), right: Math.min(VIEW.width, (window.innerWidth - picture.left) / square), // the part of the hall that can be seen
    };
  }

  Happenings = class {
    constructor(game) {
      this.game = game;
      this.running = []; // [{ piece, time, isStill }], in the order in which they are painted
      this.prepared = null; // { visitor, yes, no }
      this.isFelt = false;
      game.keepsakes.layers.floor.push({
        get isHere() { return true; },
        draw: (painter) => this.paint('floor', painter),
      });
    }

    // What the plan says for this answer.
    planFor(request, accepted) {
      if (!accepted && !dailyKingdom && REFUSAL_SCENES[request.rowId]) return asList(REFUSAL_SCENES[request.rowId]);
      const { id } = request;
      const lines = CHAPTER_HAPPENINGS[id] ?? GUEST_HAPPENINGS[id]?.[this.visitOf(request)];
      return asList((accepted ? lines?.yes : lines?.no) ?? []);
    }

    visitOf({ id, words, rowId }) {
      const [, visit] = /#(\d+)$/.exec(rowId) ?? []; // most of them have other words at this court
      if (visit) return Number(visit);
      return this.game.audience.guestBook.guests.get(id)?.visits.findIndex((visit) => visit.words === words) ?? -1;
    }

    build(descriptions, visitor, accepted) {
      const stage = stageFor(this.game, visitor, accepted);
      return descriptions.map(({ name, at = 0, ...options }) => {
        const piece = LIBRARY[name](stage, options);
        piece.cues?.forEach(([, heard]) => sound.prepare(heard));
        return { piece, raise: ON_FLOOR.includes(name) ? stage.raise : 0, time: -FIRST_MOMENT - at - randomBetween(-JITTER / 2, JITTER / 2), cues: [...(piece.cues ?? [])].sort((a, b) => a[0] - b[0]) };
      });
    }

    // While somebody still asks, both answers get ready, in two frames, so nothing has to be drawn when the seal comes down.
    prepare() {
      const { state, queue } = this.game;
      if (state !== 'asking') return;
      const visitor = queue.first;
      if (this.prepared?.visitor !== visitor) this.prepared = { visitor };
      else if (!this.prepared.yes) this.prepared.yes = this.build(this.planFor(visitor.request, true), visitor, true);
      else if (!this.prepared.no) this.prepared.no = this.build(this.planFor(visitor.request, false), visitor, false);
    }

    // Returns how many seconds the answer needs at least.
    start(request, accepted, visitor) {
      const ready = this.prepared?.visitor === visitor && this.prepared[accepted ? 'yes' : 'no'];
      const parts = ready || this.build(this.planFor(request, accepted), visitor, accepted);
      this.prepared = null;
      return this.play(parts, accepted);
    }

    play(parts, accepted = true) {
      this.isGlad = accepted;
      if (wantsLessMotion.matches) {
        parts.filter(({ piece }) => piece.still !== null && piece.still !== undefined).forEach(({ piece, raise }) => this.running.push({ piece, raise, time: -FIRST_MOMENT, isStill: true, cues: [] }));
        return 0;
      }
      this.running.push(...parts);
      return Math.min(LONGEST_STAY, Math.max(0, ...parts.map(({ piece, time }) => piece.needs - time)));
    }

    // For trying things out: game.happenings.show({ name: 'fall', what: 'coin' }).
    show(descriptions, accepted = true) {
      return this.play(this.build(asList(descriptions), this.game.queue.first, accepted), accepted);
    }

    update(delta) {
      this.prepare();
      if (this.running.length === 0) return;
      this.running.forEach((part) => {
        part.time += delta;
        while (part.cues.length && part.cues[0][0] - part.time <= SOUND_AHEAD) {
          const [at, name, volume = 0.3, tone = 0] = part.cues.shift();
          sound.play(name, { volume, tone, delay: Math.max(0, at - part.time) });
        }
      });
      const isOver = ({ piece, time, isStill }) => time >= (isStill ? STILL_SECONDS : piece.seconds);
      this.running.filter(isOver).forEach(({ piece }) => piece.end?.());
      this.running = this.running.filter((part) => !isOver(part));
      this.touch();
    }

    // Everybody in the hall feels what happens now.
    touch() {
      const { king, guard, hen, queue } = this.game;
      const speaker = queue.first?.reaction ? queue.first : null;
      this.feel(king, { name: 'king', index: 0, x: KING.x, isGlad: true });
      this.feel(guard, { name: 'guard', index: 0, x: guard.x, isGlad: true });
      if (hen) this.feel(hen, { name: 'hen', index: 0, x: hen.x, isGlad: true });
      queue.visitors.forEach((visitor, i) => {
        if (visitor === speaker) this.feel(visitor, { name: 'speaker', index: 0, x: visitor.x, isGlad: this.isGlad });
        else if (i < 5) this.feel(visitor, { name: 'waiting', index: speaker ? i - 1 : i, x: visitor.x, isGlad: true });
      });
      queue.leaving.forEach((visitor) => { visitor.feeling = CALM; });
    }

    feel(somebody, who) {
      if (this.running.length === 0) {
        somebody.feeling = CALM;
        return;
      }
      const sum = { ...CALM };
      this.running.forEach(({ piece, time, isStill }) => {
        if (time < 0 || !piece.feel) return;
        const felt = piece.feel(who, isStill ? piece.still : time) ?? {};
        add(sum, isStill ? { isAway: felt.isAway ?? false } : felt); // in a still picture nobody moves, but who is painted elsewhere is not here
      });
      somebody.feeling = sum;
    }

    paint(layer, painter, ...rest) {
      this.running.forEach(({ piece, time, isStill, raise }) => {
        if (time <= 0 || !piece[layer]) return;
        const { context } = painter;
        if (raise) {
          context.save();
          context.translate(0, -raise * ROOM_SCALE);
        }
        piece[layer](painter, isStill ? piece.still : time, ...rest);
        if (raise) context.restore();
      });
    }

    // Before anything else is painted: the whole picture may shake.
    startFrame({ context }) {
      let x = 0;
      let y = 0;
      this.running.forEach(({ piece, time, isStill }) => {
        if (!piece.shake || time < 0 || isStill) return;
        const [dx, dy] = piece.shake(time);
        x += dx;
        y += dy;
      });
      context.setTransform(1, 0, 0, 1, Math.round(x * ROOM_SCALE), Math.round(y * ROOM_SCALE));
    }

    drawOutside(painter, darkness) { this.paint('outside', painter, darkness); }

    draw(painter) { this.paint('draw', painter); }
  };
  Happenings.library = LIBRARY; // happenings-more.js and happenings-big.js have more of them
  Happenings.kit = {
    GRAVITY, KING, LANE, SHADOW, TAU, GUARD_TOP, listOf, asList, isBetween, mix, swell, spread, stampAt, inMood, together, passed, sneezing, tumble, thrown, drifting, drawThing, drawSplash, SPLASHES, pileOf, spotOf, drawPop, behaviourOf,
  };
}
