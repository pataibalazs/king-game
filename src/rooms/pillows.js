// The pillow war: 40 seconds across a border meadow, curved pillow throws with anticipation and follow-through, ducking
// behind low cushion walls, masses of feathers, flying hats, four distinct rival styles, and a 3-second slow-mo replay.
{
  const P = PALETTE;
  const WHITE = '#ffffff';
  const ROUND_SECONDS = 40;
  const GROUND_Y = 92;
  const KING_X = 42;
  const KING_WALL_X = 57;
  const RIVAL_X = 134;
  const RIVAL_WALL_X = 119;
  const GRAVITY = 155; // squares / s^2
  const REPLAY_STEP = 0.05; // 20 snapshots per second
  const REPLAY_WINDOW = 60; // 3 seconds
  const REPLAY_SPEED = 0.42;
  const REPLAY_SEEN = 0.6; // so long the last tap of the war does not skip the replay

  PLACES.pillows = {
    title: 'Pillow war',
    light: { x: 88, y: 66 },
    about: 'A royal pillow war across the border meadow. Loser makes breakfast!',
  };
  BACKGROUND.pillows = { 'music-feast': 0.3, hall: 0.08 };

  // ---- kingdom-themed pillow styles & fighting traits
  const PILLOW_STYLES = {
    king: { ramp: P.red, trim: P.gold[3], puff: WHITE },
    hills: { ramp: P.green, trim: WHITE, puff: P.white[3], heavy: true },
    isle: { ramp: P.rose, trim: P.gold[3], puff: P.rose[4], breezy: true },
    snow: { ramp: P.blue, trim: WHITE, puff: P.blue[4], double: true },
    marsh: { ramp: P.purple, trim: P.green[3], puff: P.purple[4], bouncy: true },
  };

  // ---- pre-rendered pixel-art pillows (plump square-cushion silhouette with corner tassels & soft sheen, 4 angles)
  function buildPillowFrames(style, big = false) {
    const { ramp, trim } = style;
    const w = big ? 17 : 13;
    const h = big ? 15 : 13;
    const cx = (w - 1) / 2;
    const cy = (h - 1) / 2;
    const rx = big ? 6.0 : 4.5;
    const ry = big ? 4.4 : 3.4;
    return [0, 1, 2, 3].map((step) => {
      const angle = (step * Math.PI) / 4;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      return outlinedThing(w, h, (part) => {
        for (let y = 0; y < h; y += 1) {
          for (let x = 0; x < w; x += 1) {
            const dx = x - cx;
            const dy = y - cy;
            const lx = dx * cos + dy * sin;
            const ly = dy * cos - dx * sin;
            // Superellipse (squircle) makes it unmistakably a fluffy cushion pillow, not an oval!
            const d = (Math.abs(lx) / rx) ** 2.6 + (Math.abs(ly) / ry) ** 2.6;
            if (d > 1.0) continue;
            const light = 0.62 - (dx / (rx + 1)) * 0.25 - (dy / (ry + 1)) * 0.35;
            const isPiping = d > 0.72;
            const isStripe = Math.abs(lx) < 1.0;
            const color = isStripe ? trim : isPiping ? ramp[1] : toneAt(ramp, light, x, y, 0.3);
            part.dot(x, y, color);
          }
        }
        // pinched corner tassels on horizontal frame
        if (step === 0) {
          part.dot(1, Math.round(cy - ry + 1), trim);
          part.dot(1, Math.round(cy + ry - 1), trim);
          part.dot(w - 2, Math.round(cy - ry + 1), trim);
          part.dot(w - 2, Math.round(cy + ry - 1), trim);
        }
      });
    });
  }

  // Hero outlined drifting feathers + throw motion swoosh!
  function buildFeatherSprites() {
    const mapRows = [
      ['..WW.', '.WWw.', 'Www..'],
      ['.WW..', '.wWW.', '..wwW'],
    ];
    return mapRows.map((rows) => outlinedThing(7, 5, (part) => part.map(rows, { W: WHITE, w: P.white[2] }, 1, 1)));
  }

  function buildThrowSwoosh() {
    const layer = new PixelLayer(24, 24);
    for (let y = 0; y < 24; y += 1) {
      for (let x = 0; x < 24; x += 1) {
        const dx = x - 8;
        const dy = y - 14;
        const dist = Math.hypot(dx, dy);
        if (dx > 0 && dy < 4 && dist >= 10 && dist <= 13.5) {
          layer.dot(x, y, dist > 12 ? WHITE : P.plaster[4]);
        }
      }
    }
    return layer;
  }

  // ---- low cushion-fort walls (left = royal red/gold, right = neighbour theme)
  function buildWallLayer(id) {
    return outlinedThing(14, 19, (part) => {
      if (id === 'king') {
        part.rect(2, 6, 10, 12, P.wood[2]);
        part.rect(2, 6, 3, 12, P.wood[3]);
        part.rect(10, 6, 2, 12, P.wood[1]);
        part.rect(1, 3, 12, 5, P.red[2]);
        part.rect(1, 3, 5, 3, P.red[3]);
        part.rect(1, 7, 12, 1, P.red[1]);
        part.rect(5, 3, 3, 5, P.gold[3]);
        part.rect(2, 11, 10, 1, P.wood[1]);
        part.rect(2, 15, 10, 1, P.wood[1]);
      } else if (id === 'hills') {
        part.rect(2, 6, 10, 12, P.wood[2]);
        part.rect(2, 6, 3, 12, P.wood[4]);
        part.rect(1, 2, 12, 6, WHITE);
        part.rect(1, 6, 12, 2, P.white[2]);
        part.rect(3, 9, 8, 2, P.green[3]);
      } else if (id === 'isle') {
        part.rect(2, 5, 10, 13, P.plaster[3]);
        part.rect(2, 5, 3, 13, P.plaster[4]);
        for (let x = 1; x < 13; x += 3) part.rect(x, 2, 2, 4, x % 2 ? P.rose[3] : P.gold[3]);
        part.rect(2, 11, 10, 2, P.teal[3]);
      } else if (id === 'snow') {
        part.rect(2, 4, 10, 14, P.blue[4]);
        part.rect(2, 4, 4, 14, WHITE);
        part.rect(9, 4, 3, 14, P.blue[3]);
        part.rect(2, 9, 10, 1, P.blue[2]);
        part.rect(2, 14, 10, 1, P.blue[2]);
        part.rect(1, 2, 12, 3, WHITE);
      } else {
        part.rect(2, 6, 10, 12, P.wood[1]);
        part.rect(2, 6, 3, 12, P.wood[2]);
        part.rect(1, 3, 12, 4, P.green[3]);
        part.rect(1, 3, 5, 2, P.green[4]);
        part.rect(3, 9, 8, 4, P.purple[2]);
        part.rect(3, 9, 3, 4, P.purple[3]);
      }
    });
  }

  // ---- background meadow scene tailored to the opponent kingdom
  function buildFieldScene(opponentId) {
    return buildScene((layer) => {
      const skyStops = opponentId === 'snow'
        ? ['#94c0eb', '#b8dcf6', '#d8eefc', '#f2f8ff']
        : opponentId === 'marsh'
          ? ['#8cb6cc', '#b4d6d6', '#d6e9d4', '#ebf2d4']
          : [P.blue[3], P.blue[4], '#c9eef8', '#f5f4d6'];
      for (let y = -CEILING_HEIGHT; y < 74; y += 1) {
        for (let x = 0; x < VIEW.width; x += 1) {
          layer.dot(x, y, toneAt(skyStops, (y + CEILING_HEIGHT) / 76, x, y, 0.9));
        }
      }
      // soft clouds
      [[30, 14, 12], [96, 10, 14], [156, 16, 11]].forEach(([cx, cy, w]) => {
        layer.rect(cx, cy + 2, w * 2, 3, WHITE);
        layer.rect(cx + 4, cy, w, 2, WHITE);
        layer.rect(cx + 2, cy + 5, w * 2 - 4, 1, '#dbeaf7');
      });
      // far hills: our green hill slopes softly down while opponent's biome hill rises behind it (no hard vertical seam!)
      for (let x = 0; x < VIEW.width; x += 1) {
        const ourFar = Math.round(53 - 5 * Math.sin(x / 24 + 0.6) + Math.max(0, (x - 84) * 0.22));
        const rivalFar = Math.round(54 - 5 * Math.sin(x / 22 + 2.4) + Math.max(0, (124 - x) * 0.2));
        const rivalCol = opponentId === 'snow' ? SNOW[3] : opponentId === 'isle' ? P.blue[4] : opponentId === 'marsh' ? P.green[3] : P.grass[3];
        if (rivalFar < 74) layer.rect(x, rivalFar, 1, 76 - rivalFar, rivalCol);
        if (ourFar < 74) layer.rect(x, ourFar, 1, 76 - ourFar, P.grass[3]);
      }
      // near rolling ridge with smooth dithered blend into opponent's biome
      for (let x = 0; x < VIEW.width; x += 1) {
        const nearH = Math.round(64 - 3 * Math.sin(x / 34 + 2.2));
        const blend = clamp((x - 94) / 24, 0, 1);
        const rivalNear = opponentId === 'snow' ? SNOW[2] : opponentId === 'isle' ? P.plaster[3] : opponentId === 'marsh' ? P.green[2] : P.grass[2];
        for (let y = nearH; y < 74; y += 1) {
          const isRival = blend + ditherAt(x, y) * 0.6 > 0.5;
          layer.dot(x, y, isRival ? rivalNear : P.grass[2]);
        }
      }
      // distant castles on the horizon
      drawFarSilhouettes(layer, opponentId);

      // meadow turf (y = 72..112)
      const turf = [P.grass[2], mixColors(P.grass[2], P.grass[3], 0.45), P.grass[3]];
      for (let y = 72; y < VIEW.height; y += 1) {
        for (let x = 0; x < VIEW.width; x += 1) {
          let col = toneAt(turf, 0.88 - (y - 72) * 0.018, x, y, 0.85);
          if (opponentId === 'snow' && x > 112 + Math.sin(y / 4) * 5) {
            col = toneAt([SNOW[2], SNOW[3], SNOW[4]], 0.72 - (y - 72) * 0.012, x, y, 0.75);
          }
          if (opponentId === 'isle' && x > 128 + Math.sin(y / 5) * 4) {
            col = toneAt([P.plaster[2], P.plaster[3], P.plaster[4]], 0.75 - (y - 72) * 0.01, x, y, 0.7);
          }
          layer.dot(x, y, col);
        }
      }
      // chalk centre-line & arena floor rim
      for (let y = 75; y < 105; y += 3) layer.rect(88, y, 2, 2, P.white[3]);
      // wildflowers & grass tufts
      for (let i = 0; i < 36; i += 1) {
        const fx = 6 + Math.floor(noiseAt(i, 1, 11) * 196);
        const fy = 75 + Math.floor(noiseAt(i, 2, 11) * 32);
        layer.rect(fx, fy, 1, 2, P.leaf[2]);
        if (i % 4 === 0) layer.dot(fx, fy - 1, [WHITE, P.gold[4], P.rose[4]][i % 3]);
      }
      // Royal tent on far left (ours: red & gold)
      drawTent(layer, 13, 86, P.red, P.gold);
      // Neighbour tent on far right
      const rivalTents = {
        hills: [P.green, P.white],
        isle: [P.rose, P.gold],
        snow: [P.blue, P.white],
        marsh: [P.purple, P.green],
      };
      drawTent(layer, 193, 86, ...rivalTents[opponentId]);
    }, true, 0.25);
  }

  function drawFarSilhouettes(layer, opponentId) {
    // Our castle far left (crisp miniature battlements & warm windows)
    layer.rect(18, 44, 14, 14, P.stone[4]);
    layer.rect(28, 44, 4, 14, P.stone[3]);
    [19, 23, 27].forEach((x) => layer.rect(x, 42, 2, 2, P.stone[4]));
    layer.rect(16, 40, 5, 18, P.stone[3]);
    layer.rect(29, 40, 5, 18, P.stone[3]);
    layer.shape([[15, 40], [18.5, 34], [22, 40]], P.red, 0.05);
    layer.shape([[28, 40], [31.5, 34], [35, 40]], P.red, 0.05);
    [18, 24, 31].forEach((x) => layer.rect(x, 47, 2, 3, P.gold[4]));
    // Rival castle far right
    if (opponentId === 'hills') {
      layer.rect(169, 44, 16, 12, P.stone[4]);
      layer.rect(181, 44, 4, 12, P.stone[3]);
      layer.shape([[167, 44], [177, 36], [187, 44]], P.green, 0.08);
      [172, 179].forEach((x) => layer.rect(x, 47, 2, 3, P.gold[4]));
    } else if (opponentId === 'snow') {
      layer.rect(169, 43, 16, 15, SNOW[3]);
      layer.rect(169, 43, 5, 15, SNOW[4]);
      layer.shape([[167, 43], [173, 33], [179, 43]], P.blue, 0.2);
      layer.shape([[175, 43], [181, 33], [187, 43]], P.blue, 0.2);
      [172, 180].forEach((x) => layer.rect(x, 47, 2, 3, P.blue[2]));
    } else if (opponentId === 'isle') {
      layer.rect(169, 46, 16, 10, P.plaster[4]);
      layer.rect(181, 46, 4, 10, P.plaster[3]);
      layer.blob(177, 45, 5.5, 4.2, P.gold, 0.1);
      [172, 180].forEach((x) => layer.rect(x, 49, 2, 3, P.blue[3]));
      layer.rect(157, 47, 2, 15, P.wood[2]);
      layer.blob(158, 46, 6, 2.5, P.leaf, 0.05);
    } else {
      layer.rect(169, 45, 15, 11, P.stone[3]);
      layer.rect(169, 45, 4, 11, P.stone[4]);
      layer.shape([[167, 45], [175, 35], [185, 45]], P.purple, 0.05);
      [172, 178].forEach((x) => layer.rect(x, 48, 2, 3, P.gold[4]));
    }
  }

  function drawTent(layer, cx, groundY, mainRamp, trimRamp) {
    layer.outlined((part) => {
      part.rect(cx - 12, groundY - 14, 24, 14, mainRamp[2]);
      part.rect(cx - 12, groundY - 14, 6, 14, mainRamp[3]);
      part.rect(cx - 4, groundY - 14, 8, 14, trimRamp[3]);
      part.rect(cx - 3, groundY - 9, 6, 9, P.brown[0]);
      part.shape([[cx - 14, groundY - 14], [cx, groundY - 26], [cx + 14, groundY - 14]], mainRamp, 0.05);
      part.rect(cx, groundY - 31, 1, 6, P.wood[2]);
      part.rect(cx + 1, groundY - 31, 6, 3, trimRamp[3]);
    });
  }

  // ---- custom pixel-art king poses for the pillow war (idle, windup, throw, duck, hit)
  function drawPillowKing(level, state, hatOff) {
    const { rows, colors } = kingDesign(level);
    const left = SPRITE.footX - 9;
    const drop = state === 'duck' ? 9 : state === 'windup' ? 2 : 0;
    const lean = state === 'windup' ? -3 : state === 'throw' ? 3 : state === 'hit' ? -2 : 0;
    const top = SPRITE.footY - KING_ROWS.length + drop;
    const headRows = rows.slice(0, KING_HEAD_ROW_COUNT).map((r, i) => {
      if (hatOff && i < 5) return '..................';
      if (state === 'hit' && i === 11) return '....HHHHHrrHHh....';
      if (state === 'hit' && i === 12) return '....hHHHHrrHHh....';
      return r;
    });
    const bodyRows = rows.slice(KING_HEAD_ROW_COUNT, state === 'duck' ? -10 : -2);
    const sprite = new PixelLayer(SPRITE.width, SPRITE.height);
    sprite.outlined((part) => {
      if (state !== 'duck') {
        const stride = state === 'throw' ? 2 : 0;
        part.rect(left + 5 - stride, SPRITE.footY - 2, 4, 2, colors.K);
        part.rect(left + 11 + stride, SPRITE.footY - 2, 5, 2, colors.K);
      }
      part.map(bodyRows, colors, left, top + KING_HEAD_ROW_COUNT);
      part.map(headRows, colors, left + lean, top);
      // throwing / holding arms
      if (state === 'windup') {
        part.rect(left - 3, top + 14, 5, 3, colors.P);
        part.rect(left - 5, top + 12, 3, 3, colors.S);
      } else if (state === 'throw') {
        part.rect(left + 16, top + 14, 6, 3, colors.Q);
        part.rect(left + 21, top + 13, 3, 3, colors.S);
      } else if (state === 'hit') {
        part.rect(left - 2, top + 12, 3, 4, colors.P);
        part.rect(left + 17, top + 12, 3, 4, colors.Q);
      }
    });
    return sprite;
  }

  function drawPillowRival(neighbours, id, state, hatOff) {
    const raw = new PixelLayer(SPRITE.width, SPRITE.height);
    const pose = {
      ...STANDING,
      legs: state === 'throw' ? 'stride' : 'stand',
      mouthOpen: state === 'hit' || state === 'throw',
      smiling: state === 'cheer',
    };
    const opts = {
      hatOff,
      ducking: state === 'duck',
      throwPose: state === 'windup' ? 'windup' : state === 'throw' ? 'throw' : 'idle',
      flustered: state === 'hit',
      mood: state === 'hit' ? 'cross' : state === 'cheer' ? 'happy' : 'neutral',
    };
    raw.outlined((part) => neighbours.drawRulerFigure(id, part, pose, opts));
    return mirrored(raw); // rival faces LEFT toward the king!
  }

  // ---- rotating sprite helper for flying hats (4 crisp pixel angles)
  function buildSpinFrames(layer) {
    const size = Math.max(layer.width, layer.height) + 2;
    return [0, 1, 2, 3].map((step) => {
      const out = new PixelLayer(size, size);
      out.context.save();
      out.context.translate(size / 2, size / 2);
      out.context.rotate((step * Math.PI) / 2);
      out.context.drawImage(layer.canvas, -layer.width / 2, -layer.height / 2);
      out.context.restore();
      return out;
    });
  }

  // ---- the pillow war place
  class PillowsPlace extends GamePlace {
    constructor(tools) {
      super('pillows', tools, {
        rules: 'Hold and release (or tap, or Space) to lob pillows. Duck with Down or the Duck button!',
        startLabel: 'Start pillow war!',
        key: 'bread',
        spot: { x: 88, y: 58 },
      });
      this.kingWall = buildWallLayer('king');
      this.featherSprites = buildFeatherSprites();
      this.throwSwoosh = buildThrowSwoosh();
      this.pillowSprites = {
        king: buildPillowFrames(PILLOW_STYLES.king, false),
        hills: buildPillowFrames(PILLOW_STYLES.hills, true),
        isle: buildPillowFrames(PILLOW_STYLES.isle, false),
        snow: buildPillowFrames(PILLOW_STYLES.snow, false),
        marsh: buildPillowFrames(PILLOW_STYLES.marsh, false),
      };
      this.scenes = {};
      this.rivalWalls = {};
      this.kingCache = new Map();
      this.rivalCache = new Map();
      this.hatSpins = new Map();
      this.buildControls();
      this.bindRelease();
      this.resetMatch();
    }

    buildControls() {
      // Dedicated duck button (bottom-left, works by mouse or thumb without covering the field!)
      const duck = this.add('button', 'answer pillows-duck');
      duck.type = 'button';
      duck.innerHTML = '<span class="face">Duck!</span>';
      duck.hidden = true;
      const setDuck = (on) => (event) => {
        event.stopPropagation();
        if (this.phase !== 'play') return;
        this.buttonDucking = on;
        duck.classList.toggle('is-down', on);
      };
      duck.addEventListener('pointerdown', setDuck(true));
      duck.addEventListener('pointerup', setDuck(false));
      duck.addEventListener('pointerleave', setDuck(false));
      duck.addEventListener('pointercancel', setDuck(false));
      this.duckButton = duck;

      // Slow-mo replay badge + skip button
      const replayBadge = this.add('p', 'pillows-replay-badge', 'SLOW-MO REPLAY');
      replayBadge.hidden = true;
      this.replayBadge = replayBadge;

      const skip = this.add('button', 'answer accept pillows-skip');
      skip.type = 'button';
      skip.innerHTML = '<span class="face">Skip replay</span>';
      skip.hidden = true;
      skip.addEventListener('click', (event) => {
        event.stopPropagation();
        this.finishMatch();
      });
      this.skipButton = skip;

      // Back to throne button inside result note
      this.note.classList.add('pillows-note');
    }

    bindRelease() {
      document.addEventListener('pointerup', () => {
        if (this.root.classList.contains('is-here') && this.phase === 'play' && this.charging) {
          this.releaseThrow();
        }
        if (this.buttonDucking) {
          this.buttonDucking = false;
          this.duckButton.classList.remove('is-down');
        }
      });
    }

    get neighbours() {
      return kingdom.part('neighbours');
    }

    get opponentId() {
      return this.neighbours?.activeOpponent || 'hills';
    }

    get opponent() {
      return this.neighbours.rulerOf(this.opponentId);
    }

    sceneFor(id) {
      if (!this.scenes[id]) this.scenes[id] = buildFieldScene(id);
      return this.scenes[id];
    }

    rivalWallFor(id) {
      if (!this.rivalWalls[id]) this.rivalWalls[id] = buildWallLayer(id);
      return this.rivalWalls[id];
    }

    kingSpriteFor(state, hatOff) {
      const level = this.game.levels.gold;
      const key = `${level}:${state}:${hatOff}`;
      if (!this.kingCache.has(key)) this.kingCache.set(key, drawPillowKing(level, state, hatOff));
      return this.kingCache.get(key);
    }

    rivalSpriteFor(id, state, hatOff) {
      const key = `${id}:${state}:${hatOff}`;
      if (!this.rivalCache.has(key)) this.rivalCache.set(key, drawPillowRival(this.neighbours, id, state, hatOff));
      return this.rivalCache.get(key);
    }

    hatSpinFor(id) {
      if (!this.hatSpins.has(id)) this.hatSpins.set(id, buildSpinFrames(this.neighbours.hatLayer(id)));
      return this.hatSpins.get(id);
    }

    resetMatch() {
      this.phase = 'intro'; // intro | play | replay | done
      this.timeLeft = ROUND_SECONDS;
      this.playerHits = 0;
      this.rivalHits = 0;
      this.throwsCount = 0;
      this.charging = false;
      this.chargeTime = 0;
      this.aimBias = 0; // -1..1 from pointer vertical position
      this.keyDucking = false;
      this.buttonDucking = false;
      this.kingThrowTimer = 0;
      this.kingHitTimer = 0;
      this.kingHatTimer = 0;
      this.kingCooldown = 0;
      this.lastPlayerPower = -1;
      // Rival AI state
      this.rivalState = 'idle'; // idle | windup | throw | duck | hit
      this.rivalTimer = 1.1;
      this.rivalThrowTimer = 0;
      this.rivalHitTimer = 0;
      this.rivalHatTimer = 0;
      this.rivalDuckTimer = 0;
      this.rivalBurst = 0;
      this.rivalTargetPower = 0.55;
      // Active entities
      this.pillows = [];
      this.hats = [];
      this.feathers = [];
      this.shakeTime = 0;
      this.hitStop = 0;
      // Slow-mo replay buffer
      this.frames = [];
      this.sinceSnap = 0;
      this.frameExcitement = 0;
      this.replayFrames = [];
      this.replayCursor = 0;
      this.replayElapsed = 0;
    }

    enter() {
      this.isPlaying = false;
      this.sparks = [];
      this.resetMatch();
      this.tally.hidden = true;
      this.duckButton.hidden = true;
      this.replayBadge.hidden = true;
      this.skipButton.hidden = true;
      const opp = this.opponent;
      this.note.querySelector('.name-text').textContent = `Pillow war vs ${opp.ruler}`;
      const hint = {
        hills: `${opp.ruler} lobs giant wool pillows! Hold and release (or Space) to throw; Down to duck.`,
        isle: `${opp.ruler} curves pillows on sea breezes! Hold and release (or Space) to throw; Down to duck.`,
        snow: `${opp.ruler} fires strict twin pillows! Hold and release (or Space) to throw; Down to duck.`,
        marsh: `${opp.ruler} bounces pillows and reads repeats! Mix high and low throws; Down to duck.`,
      }[this.opponentId];
      this.showNote(hint, 'Start pillow war!');
    }

    leave() {
      if (this.phase === 'replay') this.finishMatch(); // the war is over, only the note was still to come
      super.leave();
      this.duckButton.hidden = true;
      this.replayBadge.hidden = true;
      this.skipButton.hidden = true;
      this.isPlaying = false;
    }

    begin() {
      this.resetMatch();
      this.phase = 'play';
      this.duckButton.hidden = false;
      this.updateTally();
    }

    get isDucking() {
      return (this.keyDucking || this.buttonDucking) && this.kingHitTimer <= 0;
    }

    get currentPower() {
      // Smooth rise 0.25 -> 1.0 in 0.85s, then smooth oscillation if held longer
      const cycle = this.chargeTime / 0.85;
      const wave = cycle <= 1 ? cycle : 1 - Math.abs(((cycle - 1) % 2) - 1);
      return 0.28 + wave * 0.72;
    }

    launchVelocity(fromLeft, power, aimBias = 0) {
      // The power says how far it flies: a quick tap (0.56) comes down on the other one, 0.4 hits the wall, 0.8 is too far.
      const reach = 20 + power * 110;
      const rise = Math.sqrt(2 * GRAVITY * (34 + aimBias * 24)); // aiming higher makes a higher arc
      return { vx: ((reach * GRAVITY) / (2 * rise)) * (fromLeft ? 1 : -1), vy: -rise };
    }

    // ---- input handlers
    point(_x, y) {
      if (this.phase !== 'play') return;
      this.aimBias = clamp((62 - y) / 40, -1, 1);
    }

    tap(x, y) {
      if (this.phase === 'replay') {
        if (this.replayElapsed > REPLAY_SEEN) this.finishMatch();
        return;
      }
      if (this.phase !== 'play' || this.pace < 1) return;
      if (this.isDucking || this.kingHitTimer > 0 || this.kingCooldown > 0) return;
      this.aimBias = clamp((62 - y) / 40, -1, 1);
      this.charging = true;
      this.chargeTime = 0;
      sound.play('scroll', { volume: 0.16, tone: 4 });
    }

    press(key) {
      if (this.phase === 'replay' && key === ' ') {
        if (this.replayElapsed > REPLAY_SEEN) this.finishMatch();
        return;
      }
      if (this.phase === 'done' && key === ' ') {
        if (this.time > this.noteTime + NOTE_READ) kingdom.places.go('hall');
        return;
      }
      if (this.phase === 'intro') {
        super.press(key);
        return;
      }
      if (this.phase === 'play' && key === ' ' && !this.isDucking && this.kingHitTimer <= 0 && this.kingCooldown <= 0) {
        this.charging = true;
        this.chargeTime = 0;
        sound.play('scroll', { volume: 0.16, tone: 4 });
      }
    }

    hold(key, isDown) {
      if (key === 'ArrowDown' || key === 's' || key === 'S' || key === 'Shift') {
        this.keyDucking = isDown;
        if (isDown && this.charging) this.charging = false;
      }
      if (key === ' ' && !isDown && this.phase === 'play' && this.charging) {
        this.releaseThrow();
      }
    }

    releaseThrow() {
      if (!this.charging) return;
      const power = this.chargeTime < 0.14 ? 0.56 : this.currentPower;
      this.charging = false;
      this.chargeTime = 0;
      this.kingThrowTimer = 0.28;
      this.kingCooldown = 0.7;
      this.throwsCount += 1;
      const { vx, vy } = this.launchVelocity(true, power, this.aimBias * 0.5);
      this.pillows.push({
        owner: 'king', style: 'king', x: KING_X + 7, y: GROUND_Y - 19, vx, vy, spin: 0, bounced: false,
      });
      this.spawnFeathers(KING_X + 8, GROUND_Y - 19, WHITE, 5, 0.7);
      sound.play('whoosh', { volume: 0.42, tone: 2 + (power - 0.5) * 4 });

      // Rival reaction to incoming shot!
      const id = this.opponentId;
      const samePower = this.lastPlayerPower >= 0 && Math.abs(power - this.lastPlayerPower) < 0.14;
      this.lastPlayerPower = power;
      const usually = { hills: 0.2, isle: 0.42, snow: 0.36, marsh: 0.3 }[id];
      const duckChance = usually + (samePower ? { hills: 0.15, isle: 0.2, snow: 0.2, marsh: 0.45 }[id] : 0); // whoever always throws the same way is seen through
      if (this.rivalHitTimer <= 0 && this.rivalDuckTimer <= 0 && Math.random() < duckChance) {
        this.rivalDuckTimer = 0.65;
        this.rivalState = 'duck';
      }
    }

    // ---- feathers & flying hats
    spawnFeathers(x, y, color, count, power = 1) {
      if (wantsLessMotion.matches) return;
      for (let i = 0; i < count; i += 1) {
        const angle = randomBetween(0, Math.PI * 2);
        const spd = randomBetween(14, 52) * power;
        this.feathers.push({
          x, y,
          vx: Math.cos(angle) * spd,
          vy: Math.sin(angle) * spd - 18 * power,
          phase: randomBetween(0, 6.28),
          color: i % 3 === 0 ? color : WHITE,
          life: randomBetween(1.1, 2.2),
          age: 0,
        });
      }
      if (this.feathers.length > 140) this.feathers.splice(0, this.feathers.length - 140);
    }

    launchHat(id, x, y, pushDir) {
      this.hats.push({
        id, x, y, vx: pushDir * randomBetween(22, 34), vy: -64, spin: 0, bounces: 0, life: 2.2,
      });
    }

    // ---- update loop
    update(realDelta) {
      const delta = this.paced(realDelta);
      super.update(delta);
      if (this.phase === 'play') this.updatePlay(delta);
      else if (this.phase === 'replay') this.updateReplay(delta);
      else this.updateFeathers(delta);
    }

    updatePlay(delta) {
      if (this.hitStop > 0) {
        this.hitStop = Math.max(0, this.hitStop - delta);
        this.updateFeathers(delta * 0.3);
        return;
      }
      this.timeLeft = Math.max(0, this.timeLeft - delta);
      if (this.charging) {
        if (this.isDucking) this.charging = false;
        else this.chargeTime += delta;
      }
      this.kingThrowTimer = Math.max(0, this.kingThrowTimer - delta);
      this.kingHitTimer = Math.max(0, this.kingHitTimer - delta);
      this.kingHatTimer = Math.max(0, this.kingHatTimer - delta);
      this.kingCooldown = Math.max(0, this.kingCooldown - delta);
      this.shakeTime = Math.max(0, this.shakeTime - delta);

      this.updateRivalAI(delta);
      this.updatePillows(delta);
      this.updateHats(delta);
      this.updateFeathers(delta);
      this.updateTally();
      this.recordSnapshot(delta);

      if (this.timeLeft <= 0) this.endPlay();
    }

    updateRivalAI(delta) {
      const id = this.opponentId;
      this.rivalThrowTimer = Math.max(0, this.rivalThrowTimer - delta);
      this.rivalHitTimer = Math.max(0, this.rivalHitTimer - delta);
      this.rivalHatTimer = Math.max(0, this.rivalHatTimer - delta);
      if (this.rivalDuckTimer > 0) {
        this.rivalDuckTimer = Math.max(0, this.rivalDuckTimer - delta);
        this.rivalState = this.rivalDuckTimer > 0 ? 'duck' : 'idle';
        return;
      }
      if (this.rivalHitTimer > 0) {
        this.rivalState = 'hit';
        return;
      }
      if (this.rivalThrowTimer > 0) {
        this.rivalState = 'throw';
        return;
      }
      this.rivalTimer -= delta;
      const windupLen = id === 'hills' ? 0.62 : id === 'snow' ? 0.38 : 0.45;
      if (this.rivalTimer <= windupLen && this.rivalState !== 'windup') {
        this.rivalState = 'windup';
        if (id === 'snow' && this.rivalBurst === 0) sound.play('whistle', { volume: 0.28, tone: 4 });
      }
      if (this.rivalTimer > 0) return;

      // Launch rival pillow!
      const power = id === 'hills' ? randomBetween(0.34, 0.84)
        : id === 'isle' ? randomBetween(0.36, 0.78)
          : id === 'snow' ? randomBetween(0.38, 0.84)
            : randomBetween(0.36, 0.72);
      const { vx, vy } = this.launchVelocity(false, power, id === 'hills' ? 0.55 : id === 'snow' ? -0.25 : 0);
      this.pillows.push({
        owner: 'rival',
        style: id,
        x: RIVAL_X - 8,
        y: GROUND_Y - 19,
        vx,
        vy,
        spin: 0,
        bounced: false,
        wind: id === 'isle' ? randomBetween(-28, 28) : 0,
      });
      this.spawnFeathers(RIVAL_X - 8, GROUND_Y - 19, PILLOW_STYLES[id].puff, 5, 0.7);
      sound.play('whoosh', { volume: 0.34, tone: id === 'hills' ? -5 : 1 });
      this.rivalThrowTimer = 0.25;
      this.rivalState = 'throw';

      // Snow king fires a strict twin-shot burst!
      if (id === 'snow' && this.rivalBurst === 0) {
        this.rivalBurst = 1;
        this.rivalTimer = 0.34;
      } else {
        this.rivalBurst = 0;
        const baseGap = id === 'hills' ? 2.15 : id === 'snow' ? 2.2 : 1.75;
        this.rivalTimer = randomBetween(baseGap, baseGap + 0.65);
      }
    }

    updatePillows(delta) {
      const active = [];
      for (const p of this.pillows) {
        p.x += p.vx * delta;
        p.y += p.vy * delta;
        p.vy += GRAVITY * delta;
        if (p.wind) p.vx += p.wind * delta;
        p.spin += delta * 11;
        if (Math.random() < delta * 14) this.spawnFeathers(p.x, p.y, PILLOW_STYLES[p.style].puff, 1, 0.28);

        // Wall collisions
        const hitKingWall = p.owner === 'rival' && Math.abs(p.x - KING_WALL_X) < 6 && p.y > GROUND_Y - 17 && p.y < GROUND_Y + 2;
        const hitRivalWall = p.owner === 'king' && Math.abs(p.x - RIVAL_WALL_X) < 6 && p.y > GROUND_Y - 17 && p.y < GROUND_Y + 2;
        if (hitKingWall || hitRivalWall) {
          this.spawnFeathers(p.x, p.y, PILLOW_STYLES[p.style].puff, 12, 0.8);
          sound.play('hop', { volume: 0.3, tone: -4 });
          if (hitKingWall && this.isDucking) {
            this.frameExcitement += 2;
            this.showGain(KING_X, GROUND_Y - 26, 'Ducked!', 'is-name');
          }
          continue;
        }

        // Hit on rival ruler
        if (p.owner === 'king' && !p.isOver && Math.abs(p.x - RIVAL_X) < 11 && p.y > GROUND_Y - 32 && p.y < GROUND_Y - 2) {
          if (this.rivalDuckTimer > 0 && p.y < GROUND_Y - 16) {
            p.isOver = true; // flew right over the ducking rival, and does not come back
          } else {
            this.hitRival(p);
            continue;
          }
        }

        // Hit on the king
        if (p.owner === 'rival' && !p.isOver && Math.abs(p.x - KING_X) < 10 && p.y > GROUND_Y - 31 && p.y < GROUND_Y - 2) {
          if (this.isDucking && p.y < GROUND_Y - 15) {
            p.isOver = true; // flew right over the ducking king!
            if (!p.duckCounted) {
              p.duckCounted = true;
              this.frameExcitement += 2;
              this.showGain(KING_X, GROUND_Y - 28, 'Close duck!', 'is-name');
            }
          } else {
            this.hitKing(p);
            continue;
          }
        }

        // Ground bounce (marsh pillow bounces once!) or splat
        if (p.y >= GROUND_Y - 2) {
          if (PILLOW_STYLES[p.style].bouncy && !p.bounced) {
            p.bounced = true;
            p.y = GROUND_Y - 3;
            p.vy = -Math.abs(p.vy) * 0.62;
            p.vx *= 0.86;
            this.spawnFeathers(p.x, GROUND_Y - 2, PILLOW_STYLES[p.style].puff, 6, 0.6);
            sound.play('hop', { volume: 0.3, tone: 2 });
            active.push(p);
            continue;
          }
          this.spawnFeathers(p.x, GROUND_Y - 2, PILLOW_STYLES[p.style].puff, 10, 0.65);
          sound.play('sit', { volume: 0.22, tone: 2 });
          continue;
        }
        if (p.x > -20 && p.x < VIEW.width + 20) active.push(p);
      }
      this.pillows = active;
    }

    hitRival(p) {
      this.playerHits += 1;
      this.did('pillowHit', 1);
      this.rivalHitTimer = 0.55;
      this.rivalState = 'hit';
      this.hitStop = wantsLessMotion.matches ? 0 : 0.055;
      this.shakeTime = 0.22;
      this.frameExcitement += 8;
      this.spawnFeathers(RIVAL_X, GROUND_Y - 22, PILLOW_STYLES[this.opponentId].puff, 32, 1.3);
      sound.play('pillow', { volume: 0.6, tone: 2 });
      sound.play('laughter', { volume: 0.25, tone: 2, delay: 0.06 });
      if (this.rivalHatTimer <= 0) {
        this.rivalHatTimer = 1.9;
        this.frameExcitement += 5;
        this.launchHat(this.opponentId, RIVAL_X, GROUND_Y - 32, 1);
        this.showGain(RIVAL_X, GROUND_Y - 38, 'Hat off! +1');
      } else {
        this.showGain(RIVAL_X, GROUND_Y - 36, 'Poof! +1');
      }
      this.updateTally(1);
    }

    hitKing(p) {
      this.rivalHits += 1;
      this.charging = false;
      this.kingHitTimer = 0.52;
      this.hitStop = wantsLessMotion.matches ? 0 : 0.055;
      this.shakeTime = 0.26;
      this.frameExcitement += 6;
      const count = PILLOW_STYLES[p.style].heavy ? 40 : 28;
      this.spawnFeathers(KING_X, GROUND_Y - 22, PILLOW_STYLES[p.style].puff, count, 1.25);
      sound.play('pillow', { volume: 0.6, tone: -3 });
      sound.play('sneeze', { volume: 0.25, delay: 0.05 });
      if (this.kingHatTimer <= 0) {
        this.kingHatTimer = 1.9;
        this.frameExcitement += 4;
        this.launchHat('king', KING_X, GROUND_Y - 31, -1);
        this.showGain(KING_X, GROUND_Y - 38, 'Crown off!', 'is-bad');
      } else {
        this.showGain(KING_X, GROUND_Y - 35, 'Fluffed!', 'is-bad');
      }
      this.updateTally(-1);
    }

    updateHats(delta) {
      const alive = [];
      for (const h of this.hats) {
        h.life -= delta;
        h.x += h.vx * delta;
        h.y += h.vy * delta;
        h.vy += GRAVITY * 0.85 * delta;
        if (h.y >= GROUND_Y - 4) {
          h.y = GROUND_Y - 4;
          if (h.bounces < 2) {
            h.vy = -Math.abs(h.vy) * 0.42;
            h.vx *= 0.6;
            h.bounces += 1;
          } else {
            h.vy = 0;
            h.vx = 0;
          }
        } else {
          h.spin += delta * 9;
        }
        if (h.life > 0) alive.push(h);
      }
      this.hats = alive;
    }

    updateFeathers(delta) {
      const alive = [];
      for (const f of this.feathers) {
        f.age += delta;
        if (f.age >= f.life) continue;
        f.vx *= Math.max(0, 1 - delta * 2.8);
        f.vy = Math.min(20, f.vy + 45 * delta);
        f.x += (f.vx + Math.sin(f.age * 6 + f.phase) * 9) * delta;
        f.y = Math.min(GROUND_Y + 3, f.y + f.vy * delta);
        alive.push(f);
      }
      this.feathers = alive;
    }

    // ---- slow-motion replay recording & playback
    recordSnapshot(delta) {
      if (wantsLessMotion.matches) return;
      this.sinceSnap += delta;
      if (this.sinceSnap < REPLAY_STEP) return;
      this.sinceSnap -= REPLAY_STEP;
      this.frames.push({
        kingState: this.kingStateNow(),
        kingHatOff: this.kingHatTimer > 0,
        rivalState: this.rivalStateNow(),
        rivalHatOff: this.rivalHatTimer > 0,
        pillows: this.pillows.map(({ style, x, y, spin }) => ({ style, x, y, spin })),
        hats: this.hats.map(({ id, x, y, spin }) => ({ id, x, y, spin })),
        feathers: this.feathers.map(({ x, y, color, age, phase }) => ({ x, y, color, age, phase })),
        excitement: this.frameExcitement,
      });
      this.frameExcitement = 0;
    }

    endPlay() {
      this.duckButton.hidden = true;
      this.charging = false;
      this.recordSnapshot(REPLAY_STEP);
      sound.play('whistle', { volume: 0.45 });
      // Pick best 3 seconds for slow-mo replay
      if (!wantsLessMotion.matches && this.frames.length >= 16) {
        const len = Math.min(REPLAY_WINDOW, this.frames.length);
        let bestStart = 0;
        let bestScore = -1;
        let running = 0;
        for (let i = 0; i < this.frames.length; i += 1) {
          running += this.frames[i].excitement;
          if (i >= len) running -= this.frames[i - len].excitement;
          if (i >= len - 1 && running > bestScore) {
            bestScore = running;
            bestStart = i - len + 1;
          }
        }
        if (bestScore > 0) {
          this.replayFrames = this.frames.slice(bestStart, bestStart + len);
          this.replayCursor = 0;
          this.replayElapsed = 0;
          this.phase = 'replay';
          this.tally.hidden = true;
          this.replayBadge.hidden = false;
          this.skipButton.hidden = false;
          return;
        }
      }
      this.finishMatch();
    }

    updateReplay(delta) {
      this.replayElapsed += delta;
      this.replayCursor += (delta * REPLAY_SPEED) / REPLAY_STEP;
      if (this.replayCursor >= this.replayFrames.length - 1 || this.replayElapsed >= 3.4) {
        this.finishMatch();
      }
    }

    finishMatch() {
      if (this.phase === 'done') return;
      this.phase = 'done';
      this.isPlaying = false;
      this.replayBadge.hidden = true;
      this.skipButton.hidden = true;
      this.duckButton.hidden = true;
      this.tally.hidden = true;
      this.did('pillowWar', 1);
      const outcome = this.neighbours.recordPillowWar(this.opponentId, {
        playerHits: this.playerHits,
        rivalHits: this.rivalHits,
        throwsCount: this.throwsCount,
      });
      this.move(outcome.reward, { x: 88, y: 58 });
      sound.play(outcome.won ? 'win' : 'cheer', { volume: 0.42 });
      const goodsStr = Object.entries(outcome.reward).map(([k, v]) => `+${v} ${k}`).join(', ');
      const friendStr = outcome.friendshipGain > 0 ? ` (+${outcome.friendshipGain} friendship!)` : '';
      const scoreStr = `Score ${this.playerHits} to ${this.rivalHits}.`;
      this.note.querySelector('.name-text').textContent = outcome.won ? 'Pillow Victory!' : outcome.tied ? 'Feathery Draw!' : 'Breakfast Duty!';
      this.showNote(`${scoreStr} ${outcome.summary} Reward: ${goodsStr}.${friendStr}`, 'Back to the throne');
    }

    start() {
      if (this.phase === 'done') {
        kingdom.places.go('hall');
        return;
      }
      super.start();
    }

    updateTally(change = 0) {
      const sec = Math.ceil(this.timeLeft);
      const opp = this.opponent;
      this.tally.textContent = `You ${this.playerHits} : ${this.rivalHits} ${opp.ruler}  (${sec}s)`;
      if (change === 0 || wantsLessMotion.matches) return;
      this.tally.animate([{ transform: `translateX(-50%) scale(${change > 0 ? 1.14 : 0.92})` }, { transform: 'translateX(-50%)' }], { duration: 240, easing: SPRING });
    }

    kingStateNow() {
      if (this.phase === 'done') return this.playerHits >= this.rivalHits ? 'throw' : 'idle';
      if (this.kingHitTimer > 0) return 'hit';
      if (this.isDucking) return 'duck';
      if (this.charging) return 'windup';
      if (this.kingThrowTimer > 0) return 'throw';
      return 'idle';
    }

    rivalStateNow() {
      if (this.phase === 'done') return this.rivalHits >= this.playerHits ? 'cheer' : 'idle';
      return this.rivalState;
    }

    // ---- drawing
    draw() {
      const { painter } = this;
      const id = this.opponentId;
      const isReplay = this.phase === 'replay' && this.replayFrames.length > 0;
      const snap = isReplay ? this.replayFrames[Math.min(this.replayFrames.length - 1, Math.floor(this.replayCursor))] : null;

      const shake = !isReplay && this.shakeTime > 0 && !wantsLessMotion.matches
        ? Math.sin(this.shakeTime * 55) * 1.4 * (this.shakeTime / 0.26)
        : 0;

      painter.stamp(this.sceneFor(id), shake, -CEILING_HEIGHT);

      const kingState = snap ? snap.kingState : this.kingStateNow();
      const kingHatOff = snap ? snap.kingHatOff : this.kingHatTimer > 0;
      const rivalState = snap ? snap.rivalState : this.rivalStateNow();
      const rivalHatOff = snap ? snap.rivalHatOff : this.rivalHatTimer > 0;

      // Shadows & fighters
      drawShadow(painter, KING_X + shake, GROUND_Y + 1, 8);
      drawShadow(painter, RIVAL_X + shake, GROUND_Y + 1, 9);
      const bob = !isReplay && kingState === 'idle' && !wantsLessMotion.matches ? Math.sin(this.time * 4) * 0.4 : 0;
      const chargePull = !isReplay && this.charging ? -this.currentPower * 1.8 : 0;
      painter.stamp(this.kingSpriteFor(kingState, kingHatOff), KING_X - SPRITE.footX + shake + chargePull, GROUND_Y - SPRITE.footY + bob);
      painter.stamp(this.rivalSpriteFor(id, rivalState, rivalHatOff), RIVAL_X - SPRITE.footX + shake, GROUND_Y - SPRITE.footY - bob);

      // Snap motion swoosh right on release for crisp follow-through!
      if (!isReplay && this.kingThrowTimer > 0.17 && !wantsLessMotion.matches) {
        painter.stamp(this.throwSwoosh, KING_X - 4 + shake, GROUND_Y - 34);
      }

      // Pillow held behind head during windup (pulls back with power)!
      if (!isReplay && this.charging) {
        painter.stamp(this.pillowSprites.king[0], KING_X - 18 + chargePull + shake, GROUND_Y - 28 + this.currentPower * 1.5);
        this.drawAimArc(shake);
      }
      if (!isReplay && rivalState === 'windup') {
        painter.stamp(this.pillowSprites[id][0], RIVAL_X + 4 + shake, GROUND_Y - 28);
      }

      // Low fort walls in front of fighters
      painter.stamp(this.kingWall, KING_WALL_X - 7 + shake, GROUND_Y - 17);
      painter.stamp(this.rivalWallFor(id), RIVAL_WALL_X - 7 + shake, GROUND_Y - 17);

      // Flying pillows
      const pillows = snap ? snap.pillows : this.pillows;
      pillows.forEach((p) => {
        const frames = this.pillowSprites[p.style] ?? this.pillowSprites.king;
        const frame = frames[Math.floor(p.spin) % frames.length];
        painter.stamp(frame, p.x - frame.width / 2 + shake, p.y - frame.height / 2);
      });

      // Flying hats!
      const hats = snap ? snap.hats : this.hats;
      hats.forEach((h) => {
        const frames = this.hatSpinFor(h.id);
        const frame = frames[Math.floor(h.spin) % frames.length];
        painter.stamp(frame, h.x - frame.width / 2 + shake, h.y - frame.height / 2);
      });

      // Masses of fluttering feathers (outlined hero feathers mixed with fine down flecks)
      const feathers = snap ? snap.feathers : this.feathers;
      feathers.forEach((f, idx) => {
        if (idx % 4 === 0) {
          const sp = this.featherSprites[Math.sin(f.age * 7 + f.phase) > 0 ? 0 : 1];
          painter.stamp(sp, f.x - 3 + shake, f.y - 2);
        } else {
          const wide = Math.sin(f.age * 9 + f.phase) > 0 ? 3 : 2;
          painter.rect(f.x + shake, f.y, wide, 1, f.color);
          painter.rect(f.x + 1 + shake, f.y + 1, 1, 1, P.white[2]);
        }
      });

      this.drawSparks();

      // Subtle warm slow-mo frame border during replay
      if (isReplay) {
        painter.rect(0, -CEILING_HEIGHT, VIEW.width, 2, P.gold[4]);
        painter.rect(0, VIEW.height - 2, VIEW.width, 2, P.gold[4]);
      }
    }

    // Crisp dotted pixel-art trajectory preview & power bar under the king while charging
    drawAimArc(shake) {
      const { painter } = this;
      const power = this.currentPower;
      const { vx, vy } = this.launchVelocity(true, power, this.aimBias * 0.5);
      for (let i = 1; i <= 7; i += 1) {
        const t = i * 0.085;
        const x = KING_X + 7 + vx * t + shake;
        const y = GROUND_Y - 19 + vy * t + 0.5 * GRAVITY * t * t;
        const sz = i < 4 ? 2 : 1;
        painter.rect(x - 1, y - 1, sz + 2, sz + 2, OUTLINE);
        painter.rect(x, y, sz, sz, i === 7 ? P.gold[4] : WHITE);
      }
      // Small pixel power gauge cleanly centered under the king's wall (never touches Duck button!)
      const bx = KING_WALL_X - 10 + shake;
      const by = GROUND_Y + 6;
      painter.rect(bx - 1, by - 1, 22, 5, OUTLINE);
      painter.rect(bx, by, 20, 3, P.plaster[1]);
      painter.rect(bx, by, Math.round(power * 20), 3, power > 0.45 && power < 0.72 ? P.green[3] : P.gold[3]);
    }
  }

  ROOMS.pillows = PillowsPlace;
}
