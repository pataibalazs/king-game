// Four neighbouring kingdoms: their rulers, messengers, forty letters with two endings each, friendship, daily diplomacy,
// morning gifts or pranks, visiting rulers and best-friend flags in the hall.
{
  const P = PALETTE;
  const WHITE = '#ffffff';
  const MOUTH = '#7a1f2e';
  const FLOOR = 49;
  const NEIGHBOUR_IDS = ['hills', 'isle', 'snow', 'marsh'];
  const WAR_COOLDOWN = 3; // days between pillow wars

  // ---- small drawing helpers, in the same style as guests/feasts.js and guests/creatures.js
  const INK = {
    k: OUTLINE, K: P.black[1], j: P.black[2], J: P.black[3],
    W: WHITE, w: P.white[2], v: P.white[1], V: P.white[3],
    r: P.red[3], R: P.red[2], Q: P.red[1], q: P.red[4],
    o: P.orange[3], O: P.orange[2], x: P.orange[1], X: P.orange[4],
    y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1],
    p: P.rose[3], h: P.rose[2], H: P.rose[4], i: P.rose[1],
    b: P.blue[3], B: P.blue[2], c: P.blue[4], C: P.blue[1],
    n: P.wood[4], N: P.wood[3], m: P.wood[2], M: P.wood[1],
    t: P.teal[3], T: P.teal[2], e: P.teal[4],
    l: P.green[3], L: P.green[2], d: P.green[1], D: P.green[4],
    a: P.leaf[3], A: P.leaf[4],
    s: P.stone[3], S: P.stone[2], z: P.stone[4], Z: P.stone[1],
    f: P.plaster[4], F: P.plaster[2],
    u: P.purple[3], U: P.purple[2], I: P.purple[1], E: P.purple[4],
  };

  const stepOf = ({ legs }) => ({ stride: 1, push: 1, pass: -1, reach: -1 }[legs] || 0);

  const skinPalette = (name) => P[name] ?? SKIN_TONES[name] ?? P.skin;

  function drawEyes(layer, pose, xs, y, lid) {
    xs.forEach((x) => {
      layer.rect(x, y, 1, 2, OUTLINE);
      if (pose.eyesClosed) layer.rect(x, y, 1, 1, lid);
    });
  }

  function drawMouth(layer, pose, x, y, width, restColor, mood = 'neutral') {
    if (pose.mouthOpen) {
      layer.rect(x, y, width, 2, MOUTH);
      return;
    }
    if (mood === 'cross') {
      layer.rect(x, y + 1, width, 1, restColor);
      layer.dot(x - 1, y + 2, restColor);
      layer.dot(x + width, y + 2, restColor);
      return;
    }
    layer.rect(x, y, width, 1, restColor);
    if (pose.smiling || mood === 'happy') {
      layer.dot(x - 1, y - 1, restColor);
      layer.dot(x + width, y - 1, restColor);
    }
  }

  function drawFeet(layer, pose, leftX, rightX, color, lightColor) {
    const step = stepOf(pose);
    const liftL = pose.legs === 'pass' ? 1 : 0;
    const liftR = pose.legs === 'reach' ? 1 : 0;
    layer.rect(leftX - step, FLOOR - 2 - liftL, 4, 3, color);
    layer.rect(leftX - step, FLOOR - 2 - liftL, 2, 1, lightColor);
    layer.rect(rightX + step, FLOOR - 2 - liftR, 4, 3, color);
    layer.rect(rightX + step, FLOOR - 2 - liftR, 2, 1, lightColor);
  }

  // ---- the four rulers (full figure on 48x56, facing right, feet on y = 49, middle x = 24)
  // opts: { hatOff, ducking, throwPose: 'idle'|'windup'|'throw', flustered, mood }
  const RULER_DRAWERS = {
    // King Duncan of the Hills: broad highland king, rounded puffy sheepskin cape, tartan kilt trim, ginger braided beard, twin-hill crown with oak leaf, curved crook with tiny house
    hills(layer, pose, opts = {}) {
      const skin = P.skin;
      const drop = opts.ducking ? 7 : 0;
      const lean = opts.throwPose === 'windup' ? -2 : opts.throwPose === 'throw' ? 2 : 0;
      if (!opts.ducking) drawFeet(layer, pose, 18, 25, P.brown[1], P.brown[2]);
      // flared forest-green highland tunic with tartan hem
      layer.rect(17, 33 + drop, 14, 7, P.green[2]);
      layer.rect(17, 33 + drop, 4, 7, P.green[3]);
      layer.rect(28, 33 + drop, 3, 7, P.green[1]);
      if (!opts.ducking) {
        layer.rect(16, 40, 16, 7, P.green[2]);
        layer.rect(16, 40, 4, 7, P.green[3]);
        layer.rect(29, 40, 3, 7, P.green[1]);
        // tartan trim at hem
        layer.rect(16, 45, 16, 2, P.green[1]);
        [17, 21, 25, 29].forEach((x) => layer.rect(x, 45, 2, 1, P.gold[3]));
        [19, 23, 27].forEach((x) => layer.dot(x, 46, P.red[3]));
        // royal gold belt
        layer.rect(16, 40, 16, 2, P.brown[1]);
        layer.rect(22, 40, 4, 2, P.gold[3]);
        layer.dot(23, 40, P.gold[4]);
      }
      // thick rounded fluffy sheepskin mantle across wide shoulders
      layer.map([
        '...WWWWWWWWWWW...',
        '.WWVVVVVVVVVVVww.',
        'WWVVVVVVVVVVVVwww',
        'WVVVwwVVVVVVwwVww',
        '.wwk..kwwwwk..kw.',
      ], INK, 15 + lean, 28 + drop);
      // arm & curved royal shepherd crook with tiny house on top
      if (opts.throwPose === 'windup') {
        layer.rect(12, 30 + drop, 4, 3, P.green[3]);
        layer.rect(10, 29 + drop, 3, 3, skin[3]);
      } else if (opts.throwPose === 'throw') {
        layer.rect(31, 31 + drop, 5, 3, P.green[3]);
        layer.rect(35, 30 + drop, 3, 3, skin[3]);
      } else if (!opts.ducking) {
        layer.rect(30, 35, 3, 4, P.green[2]);
        layer.rect(31, 37, 3, 2, skin[3]);
        // tall curved crook + tiny cozy house perched on top
        layer.rect(34, 22, 2, 28, P.wood[2]);
        layer.rect(34, 22, 1, 28, P.wood[4]);
        layer.rect(35, 21, 2, 1, P.wood[3]);
        layer.map([
          '..ll..',
          '.lLLl.',
          'lLLLLl',
          '.ffff.',
          '.fmfF.',
        ], INK, 32, 16);
      }
      // rounded head + broad ginger beard
      const hx = 18 + lean;
      const hy = 19 + drop;
      layer.rect(hx + 1, hy + 1, 9, 9, skin[3]);
      layer.rect(hx, hy + 2, 11, 7, skin[3]);
      layer.rect(hx, hy + 2, 2, 6, skin[4]);
      layer.rect(hx + 9, hy + 2, 2, 6, skin[2]);
      // ginger hair sides
      layer.rect(hx - 1, hy + 2, 2, 5, P.orange[2]);
      layer.rect(hx - 1, hy + 2, 1, 4, P.orange[3]);
      layer.rect(hx + 10, hy + 2, 2, 5, P.orange[1]);
      // rosy cheeks
      layer.dot(hx + 2, hy + 6, P.rose[4]);
      layer.dot(hx + 9, hy + 6, P.rose[4]);
      drawEyes(layer, pose, [hx + 4, hx + 8], hy + 4, skin[3]);
      // bushy ginger beard with twin braided points & inner seam
      layer.map([
        '.XoOOOOOOOo.',
        'XoOOOOOOOOOx',
        'XOOooOOooOOx',
        '.OO..OO..Ox.',
        '.oo..oo..ox.',
      ], INK, hx - 1, hy + 8);
      if (pose.mouthOpen || opts.flustered) layer.rect(hx + 5, hy + 8, 3, 2, MOUTH);
      else if (pose.smiling || opts.mood === 'happy') layer.rect(hx + 5, hy + 8, 3, 1, P.orange[4]);
      else layer.rect(hx + 5, hy + 8, 2, 1, P.orange[1]);
      // bold twin-peaked golden hill crown with green oak leaf
      if (!opts.hatOff) {
        layer.map([
          '.AA...........',
          'Aal..YY...YY..',
          '..a.YyyY.YyyY.',
          '...YyyyyryyyyG',
          '...YYYYggggGGG',
          '....kkkkkkkkk.',
        ], INK, hx - 2, hy - 4);
      }
    },

    // Queen Soraya of the Isle: graceful island queen, flared rose silk gown, billowing sea-breeze scarf, coral sunburst crown, glowing cloud-in-a-jar
    isle(layer, pose, opts = {}) {
      const skin = P.umber;
      const drop = opts.ducking ? 7 : 0;
      const lean = opts.throwPose === 'windup' ? -2 : opts.throwPose === 'throw' ? 2 : 0;
      // fuller billowing wind-swept silk scarf behind her
      layer.map([
        '.....HHHHHH...',
        '..HHHppppppp..',
        '.Hppppppppphh.',
        'Hppphhh..YYYY.',
        '.hhh...Yyyg...',
        '.......yy.....',
      ], INK, 7 + lean, 26 + drop);
      if (!opts.ducking) drawFeet(layer, pose, 19, 25, P.gold[2], P.gold[3]);
      // rounded puff sleeves + gracefully flared rose silk gown with teal sash & wavy gold hem
      layer.rect(17, 32 + drop, 14, 4, P.rose[3]);
      layer.rect(18, 31 + drop, 12, 8, P.rose[2]);
      layer.rect(18, 31 + drop, 4, 8, P.rose[3]);
      layer.rect(27, 32 + drop, 3, 7, P.rose[1]);
      if (!opts.ducking) {
        layer.rect(17, 38, 14, 5, P.rose[2]);
        layer.rect(17, 38, 4, 5, P.rose[3]);
        layer.rect(16, 43, 16, 5, P.rose[2]);
        layer.rect(16, 43, 5, 5, P.rose[3]);
        layer.rect(29, 43, 3, 5, P.rose[1]);
        // wavy gold sea hem
        layer.rect(16, 46, 16, 2, P.gold[3]);
        [17, 21, 25, 29].forEach((x) => layer.rect(x, 45, 2, 1, P.gold[4]));
        // teal waist sash
        layer.rect(18, 36, 12, 2, P.teal[3]);
        layer.rect(18, 36, 5, 1, P.teal[4]);
      }
      // gold collar necklace
      layer.rect(19, 31 + drop, 10, 2, P.gold[3]);
      layer.rect(20, 31 + drop, 4, 1, P.gold[4]);
      // arm & weather jar (or throw)
      if (opts.throwPose === 'windup') {
        layer.rect(14, 30 + drop, 4, 2, skin[3]);
      } else if (opts.throwPose === 'throw') {
        layer.rect(30, 30 + drop, 5, 2, skin[3]);
      } else if (!opts.ducking) {
        layer.rect(29, 35, 4, 2, skin[3]);
        // gleaming glass weather jar with puffy white cloud inside
        layer.map([
          '..NN..',
          '.cccc.',
          'cWWWWc',
          'cWbbWc',
          'cbWWbc',
          'cbbbbB',
          '.BBBB.',
        ], INK, 32, 30);
      }
      // rounded head + voluminous dark curls
      const hx = 19 + lean;
      const hy = 20 + drop;
      layer.map([
        '..KKKKKKK...',
        '.KKjKKKKKK..',
        'KKjKKKKKKK..',
        'KK........K.',
        'KK........K.',
        '.K........K.',
      ], INK, hx - 2, hy - 1);
      layer.rect(hx + 1, hy + 1, 8, 10, skin[3]);
      layer.rect(hx, hy + 2, 10, 8, skin[3]);
      layer.rect(hx, hy + 2, 3, 7, skin[4]);
      layer.rect(hx + 8, hy + 2, 2, 7, skin[2]);
      // gold earrings
      layer.dot(hx - 1, hy + 7, P.gold[4]);
      layer.dot(hx + 10, hy + 7, P.gold[3]);
      drawEyes(layer, pose, [hx + 3, hx + 7], hy + 5, skin[3]);
      drawMouth(layer, pose, hx + 4, hy + 8, 3, skin[1], opts.flustered ? 'cross' : opts.mood);
      // iconic radiant coral-and-gold sunburst crown
      if (!opts.hatOff) {
        layer.map([
          'H...Y...Y...H',
          '.Y..y..y...Y.',
          '..Y.yy.yy.Y..',
          '..YyyHyyHyyG.',
          '...YYYYggGG..',
        ], INK, hx - 2, hy - 4);
      }
    },

    // King Hugo of the Snow: 6 years old & very strict! Rounded plush oversized ice-blue & ermine coat + giant tilted silver/ice crown + gavel
    snow(layer, pose, opts = {}) {
      const skin = P.skin;
      const drop = opts.ducking ? 6 : 0;
      const lean = opts.throwPose === 'windup' ? -2 : opts.throwPose === 'throw' ? 2 : 0;
      if (!opts.ducking) drawFeet(layer, pose, 19, 25, P.blue[1], P.blue[2]);
      // rounded oversized puffy winter royal cloak (plush silhouette, not boxy)
      layer.rect(16, 35 + drop, 16, 12 - drop, P.blue[3]);
      layer.rect(15, 37 + drop, 18, 9 - drop, P.blue[3]);
      layer.rect(15, 37 + drop, 5, 9 - drop, P.blue[4]);
      layer.rect(29, 37 + drop, 4, 9 - drop, P.blue[2]);
      // thick rounded ermine fur hem & wide fluffy collar
      if (!opts.ducking) {
        layer.rect(15, 45, 18, 3, WHITE);
        layer.rect(14, 46, 20, 2, WHITE);
        layer.rect(15, 47, 18, 1, P.white[2]);
        [16, 20, 24, 28, 31].forEach((x) => layer.dot(x, 46, P.black[1]));
      }
      layer.rect(16, 34 + drop, 16, 4, WHITE);
      layer.rect(15, 35 + drop, 18, 2, WHITE);
      layer.rect(16, 37 + drop, 16, 1, P.white[2]);
      [18, 22, 26, 30].forEach((x) => layer.dot(x, 35 + drop, P.black[1]));
      // mittened arm + tiny strict wooden gavel
      if (opts.throwPose === 'windup') {
        layer.rect(11, 35 + drop, 4, 3, WHITE);
      } else if (opts.throwPose === 'throw') {
        layer.rect(32, 35 + drop, 5, 3, WHITE);
      } else if (!opts.ducking) {
        layer.rect(32, 37, 3, 3, WHITE);
        layer.rect(34, 31, 1, 8, P.wood[3]);
        layer.rect(32, 29, 5, 3, P.wood[2]);
        layer.rect(32, 29, 3, 1, P.wood[4]);
      }
      // small rounded serious child face
      const hx = 19 + lean;
      const hy = 25 + drop;
      layer.rect(hx + 1, hy + 1, 8, 8, skin[3]);
      layer.rect(hx, hy + 2, 10, 6, skin[3]);
      layer.rect(hx, hy + 2, 2, 6, skin[4]);
      layer.rect(hx + 8, hy + 2, 2, 6, skin[2]);
      // pale blond bangs peeking from under giant crown
      layer.rect(hx + 1, hy, 8, 2, P.gold[4]);
      layer.rect(hx + 7, hy, 2, 2, P.gold[3]);
      // rosy cold cheeks
      layer.dot(hx + 1, hy + 5, P.rose[4]);
      layer.dot(hx + 8, hy + 5, P.rose[4]);
      // strict little eyebrows!
      layer.rect(hx + 2, hy + 3, 2, 1, P.gold[2]);
      layer.rect(hx + 6, hy + 3, 2, 1, P.gold[2]);
      drawEyes(layer, pose, [hx + 3, hx + 7], hy + 4, skin[3]);
      drawMouth(layer, pose, hx + 4, hy + 7, 2, skin[1], opts.mood === 'happy' ? 'happy' : 'cross');
      // GIANT slightly tilted oversized frost-silver crown with dark inner brow seam!
      if (!opts.hatOff) {
        layer.map([
          '.W....W.......',
          '.WW..WWW..W...',
          'WWcWWcWcWWWW..',
          'WcccWcccWcccw.',
          'Wbbbbbbbbbbbw.',
          '.WWWWWWWWWWWw.',
          '..kkkkkkkkkk..',
        ], INK, hx - 2, hy - 6);
      }
    },

    // Queen Sybil of the Marsh: tall eccentric marsh queen, flared purple velvet gown, lilypad shawl, crisp open-rim glasses, tall crooked spire crown with bright green frog!
    marsh(layer, pose, opts = {}) {
      const skin = P.skin;
      const drop = opts.ducking ? 7 : 0;
      const lean = opts.throwPose === 'windup' ? -2 : opts.throwPose === 'throw' ? 2 : 0;
      if (!opts.ducking) drawFeet(layer, pose, 19, 25, P.green[1], P.green[2]);
      // tall gracefully flared purple robe with mossy trim
      layer.rect(19, 31 + drop, 10, 9, P.purple[2]);
      layer.rect(19, 31 + drop, 3, 9, P.purple[3]);
      layer.rect(27, 31 + drop, 2, 9, P.purple[1]);
      if (!opts.ducking) {
        layer.rect(18, 39, 12, 5, P.purple[2]);
        layer.rect(18, 39, 3, 5, P.purple[3]);
        layer.rect(17, 44, 14, 4, P.purple[2]);
        layer.rect(17, 44, 4, 4, P.purple[3]);
        layer.rect(28, 44, 3, 4, P.purple[1]);
        layer.rect(17, 46, 14, 2, P.purple[1]);
        layer.rect(19, 39, 10, 1, P.gold[3]);
      }
      // scalloped lilypad shawl
      layer.map([
        '.llllllllllll.',
        'lLLlLLllLLlLLl',
        '.dd..dddd..dd.',
      ], INK, 17 + lean, 29 + drop);
      layer.rect(23 + lean, 31 + drop, 2, 2, P.gold[4]);
      // arm & pre-answered sealed scroll + quill
      if (opts.throwPose === 'windup') {
        layer.rect(14, 30 + drop, 4, 2, P.purple[3]);
        layer.rect(12, 29 + drop, 3, 2, skin[3]);
      } else if (opts.throwPose === 'throw') {
        layer.rect(30, 30 + drop, 5, 2, P.purple[3]);
        layer.rect(34, 29 + drop, 3, 2, skin[3]);
      } else if (!opts.ducking) {
        layer.rect(29, 34, 4, 2, P.purple[3]);
        layer.rect(32, 34, 2, 2, skin[3]);
        layer.map([
          '.....W',
          'ffffW.',
          'fRff..',
          'ffff..',
          'FFFF..',
        ], INK, 33, 30);
      }
      // rounded head + silver-grey wavy hair + clean open-rim glasses!
      const hx = 19 + lean;
      const hy = 20 + drop;
      layer.rect(hx - 1, hy + 2, 3, 8, P.stone[3]);
      layer.rect(hx - 1, hy + 2, 2, 7, P.stone[4]);
      layer.rect(hx + 9, hy + 2, 2, 7, P.stone[2]);
      layer.rect(hx + 1, hy + 1, 8, 9, skin[3]);
      layer.rect(hx, hy + 2, 10, 7, skin[3]);
      layer.rect(hx, hy + 2, 2, 6, skin[4]);
      layer.rect(hx + 8, hy + 2, 2, 6, skin[2]);
      // crisp thin gold glasses bridge & bottom rim (skin stays clear around eyes!)
      layer.rect(hx + 2, hy + 6, 3, 1, P.gold[2]);
      layer.rect(hx + 6, hy + 6, 3, 1, P.gold[2]);
      layer.dot(hx + 5, hy + 5, P.gold[2]);
      layer.dot(hx + 2, hy + 4, P.gold[3]);
      layer.dot(hx + 8, hy + 4, P.gold[3]);
      drawEyes(layer, pose, [hx + 3, hx + 7], hy + 4, skin[3]);
      drawMouth(layer, pose, hx + 4, hy + 8, 3, skin[1], opts.flustered ? 'cross' : (opts.mood ?? 'happy'));
      // tall crooked purple royal steeple-crown with bright green marsh frog on brim!
      if (!opts.hatOff) {
        layer.map([
          '........uu....',
          '......EuuuU...',
          '.....EuuuuU...',
          '....EuuuuUU...',
          '....EuuuUU....',
          '..W.YyyYyyY...',
          '.lklEuuuuuuUU.',
          'lDDlUUUUUUUUU.',
          '.ll...........',
        ], INK, hx - 2, hy - 7);
      }
    },
  };

  // ---- flying hats for the pillow war (one outlined sprite per ruler + king's crown)
  const HAT_ART = {
    hills: [
      '.AA...........',
      'Aal..YY...YY..',
      '..a.YyyY.YyyY.',
      '...YyyyyryyyyG',
      '...YYYYggggGGG',
    ],
    isle: [
      'H...Y...Y...H',
      '.Y..y..y...Y.',
      '..Y.yy.yy.Y..',
      '..YyyHyyHyyG.',
      '...YYYYggGG..',
    ],
    snow: [
      '.W....W....W..',
      '.WW..WWW..WW..',
      'WWcWWcWcWWcWw.',
      'WcccWcccWcccw.',
      'Wbbbbbbbbbbbw.',
      '.WWWWWWWWWWWw.',
    ],
    marsh: [
      '........uu....',
      '......EuuuU...',
      '.....EuuuuU...',
      '....EuuuuUU...',
      '....EuuuUU....',
      '...YyyYyyY....',
      '.llEuuuuuuUU..',
      'lDlkUUUUUUUUU.',
      '.ll...........',
    ],
    king: [
      'Y...Y...Y.',
      'yy.yyy.yy.',
      'Yyyyyyyyyg',
      'ybbyrrybbg',
      'yyyyyyyygg',
    ],
  };

  function buildHatLayer(id) {
    const rows = HAT_ART[id] ?? HAT_ART.king;
    const width = Math.max(...rows.map((row) => row.length)) + 2;
    const height = rows.length + 2;
    return outlinedThing(width, height, (part) => part.map(rows, INK, 1, 1));
  }

  // ---- messengers (in kingdom colours, holding an unrolled wax-sealed scroll)
  const ENVOY_STYLE = {
    hills: { coat: P.green, trim: P.white, seal: P.green[3], skin: 'light', hair: P.orange, hat: 'cap' },
    isle: { coat: P.rose, trim: P.gold, seal: P.rose[3], skin: 'tan', hair: P.black, hat: 'bandana' },
    snow: { coat: P.blue, trim: P.white, seal: P.blue[3], skin: 'light', hair: P.gold, hat: 'pom' },
    marsh: { coat: P.purple, trim: P.green, seal: P.purple[3], skin: 'light', hair: P.brown, hat: 'brim' },
  };

  function drawEnvoy(id, layer, pose) {
    const st = ENVOY_STYLE[id];
    const skin = skinPalette(st.skin);
    drawFeet(layer, pose, 19, 24, P.brown[1], P.brown[2]);
    // herald tunic in kingdom colours with rounded shoulders & vertical centre stripe
    layer.rect(19, 34, 9, 13, st.coat[2]);
    layer.rect(18, 35, 11, 12, st.coat[2]);
    layer.rect(18, 35, 3, 12, st.coat[3]);
    layer.rect(27, 35, 2, 12, st.coat[1]);
    layer.rect(22, 35, 3, 12, st.trim[3]);
    layer.rect(18, 42, 11, 1, P.brown[1]);
    layer.rect(20, 34, 7, 1, OUTLINE);
    // arm holding unrolled royal scroll with kingdom wax seal
    layer.rect(28, 37, 4, 2, st.coat[3]);
    layer.rect(31, 37, 2, 2, skin[3]);
    layer.rect(32, 30, 8, 11, P.plaster[4]);
    layer.rect(32, 30, 8, 1, P.wood[3]);
    layer.rect(32, 40, 8, 1, P.wood[2]);
    layer.rect(34, 32, 4, 1, P.stone[2]);
    layer.rect(34, 34, 5, 1, P.stone[2]);
    layer.rect(34, 36, 3, 1, P.stone[2]);
    layer.rect(36, 37, 2, 2, st.seal);
    // rounded head matching people.js proportions
    layer.rect(20, 26, 7, 8, skin[3]);
    layer.rect(19, 27, 9, 6, skin[3]);
    layer.rect(19, 27, 2, 5, skin[4]);
    layer.rect(26, 27, 2, 5, skin[2]);
    layer.rect(18, 26, 2, 5, st.hair[2]);
    drawEyes(layer, pose, [22, 25], 29, skin[3]);
    drawMouth(layer, pose, 23, 32, 2, skin[1], pose.smiling ? 'happy' : 'neutral');
    // kingdom messenger hat
    if (st.hat === 'cap') {
      layer.rect(18, 24, 11, 3, st.coat[2]);
      layer.rect(18, 24, 6, 1, st.coat[3]);
      layer.rect(26, 25, 4, 1, st.coat[1]);
      layer.rect(19, 21, 1, 3, st.trim[4]);
    } else if (st.hat === 'bandana') {
      layer.rect(18, 24, 11, 3, st.coat[2]);
      layer.rect(19, 24, 5, 1, st.coat[3]);
      layer.rect(16, 26, 2, 4, st.trim[3]);
      layer.dot(23, 25, st.trim[4]);
    } else if (st.hat === 'pom') {
      layer.rect(18, 23, 11, 4, st.coat[3]);
      layer.rect(18, 25, 11, 2, WHITE);
      layer.rect(22, 21, 3, 2, WHITE);
    } else {
      layer.rect(16, 25, 15, 2, st.trim[2]);
      layer.rect(19, 22, 9, 3, st.coat[2]);
      layer.rect(20, 22, 4, 1, st.coat[3]);
    }
  }

  // ---- bust renderer for the neighbour court window (32x30 canvas, blinks & talks!)
  const BUST_BG = {
    hills: [P.green[4], P.grass[3]],
    isle: [P.gold[4], P.rose[4]],
    snow: [P.white[4], P.blue[4]],
    marsh: [P.purple[4], P.green[3]],
  };

  function drawRulerBustLayer(id, { eyesClosed = false, mouthOpen = false, mood = 'neutral' } = {}) {
    const layer = new PixelLayer(34, 32);
    const [topColor, botColor] = BUST_BG[id];
    const paleTop = mixColors(topColor, WHITE, 0.45);
    const paleBot = mixColors(botColor, WHITE, 0.35);
    layer.rect(1, 0, 32, 32, OUTLINE);
    layer.rect(0, 1, 34, 30, OUTLINE);
    for (let y = 1; y < 31; y += 1) {
      for (let x = 1; x < 33; x += 1) {
        layer.dot(x, y, y > 16 + ditherAt(x, y) * 9 ? paleBot : paleTop);
      }
    }
    const full = new PixelLayer(SPRITE.width, SPRITE.height);
    const pose = { ...STANDING, eyesClosed, mouthOpen, smiling: mood === 'happy' };
    full.outlined((part) => RULER_DRAWERS[id](part, pose, { mood }));
    const cropY = id === 'snow' ? 16 : id === 'marsh' ? 10 : 12;
    layer.context.drawImage(full.canvas, 8, cropY, 32, 30, 1, 1, 32, 30);
    return layer;
  }

  // ---- pixel icons: heart, empty heart, thunder cloud, sealed letter
  const HEART_ROWS = ['.rr.rr.', 'rRrrRrr', 'rRRRRrr', 'rRRRRrr', '.rRRrr.', '..rrr..', '...r...'];
  const CLOUD_ROWS = ['..sss....', '.sSSss...', 'sSSSSss..', 'ssSSSSss.', '.ssssss..', '...yy....', '..yy.....', '...y.....'];
  const LETTER_ICON = ['pppppppppppp', 'pPppppppppPp', 'ppPppppppPpp', 'pppPprrpPppp', 'ppppprrppppp', 'pppppppppppp', 'pppppppppppp', 'PPPPPPPPPPPP'];

  ICONS.letter = {
    size: [16, 12],
    draw: (layer) => layer.outlined((part) => part.map(LETTER_ICON, { p: P.plaster[4], P: P.plaster[2], r: P.red[3] }, 2, 2)),
  };

  function makeIconImg(rows, colors, scale = 4) {
    const w = Math.max(...rows.map((r) => r.length)) + 2;
    const h = rows.length + 2;
    const layer = outlinedThing(w, h, (part) => part.map(rows, colors, 1, 1));
    const big = document.createElement('canvas');
    big.width = w * scale;
    big.height = h * scale;
    const ctx = big.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(layer.canvas, 0, 0, big.width, big.height);
    return big.toDataURL();
  }

  const METER_IMGS = {
    heart: makeIconImg(HEART_ROWS, { r: P.red[2], R: P.red[3] }, 4),
    heartGold: makeIconImg(HEART_ROWS, { r: P.gold[2], R: P.gold[4] }, 4),
    heartEmpty: makeIconImg(HEART_ROWS, { r: P.plaster[1], R: P.plaster[2] }, 4),
    cloud: makeIconImg(CLOUD_ROWS, { s: P.stone[1], S: P.stone[2], y: P.gold[4] }, 4),
  };

  // ---- best-friend flags in the hall (drawn on the upper wall under the ceiling beam)
  const HALL_FLAGS = {
    hills: { x: 73, colors: { a: P.green[2], b: P.green[3], c: WHITE, e: P.gold[3] }, emblem: ['..c..', '.ccc.', 'ccccc', '.c.c.'] },
    snow: { x: 98, colors: { a: P.blue[2], b: P.blue[3], c: WHITE, e: P.blue[4] }, emblem: ['c.c.c', '.ccc.', 'c.c.c', '..c..'] },
    isle: { x: 131, colors: { a: P.rose[2], b: P.rose[3], c: P.gold[3], e: P.gold[4] }, emblem: ['..e..', 'e.c.e', '.ccc.', 'e.c.e'] },
    marsh: { x: 164, colors: { a: P.purple[2], b: P.purple[3], c: P.green[3], e: P.gold[3] }, emblem: ['.c.c.', 'ccccc', '.ccc.', 'c...c'] },
  };

  function buildFlagFrames(id) {
    const { colors, emblem } = HALL_FLAGS[id];
    return [0, 1].map((wave) => {
      const layer = new PixelLayer(13, 19);
      layer.outlined((part) => {
        part.rect(1, 1, 11, 2, P.gold[3]);
        part.rect(1, 1, 6, 1, P.gold[4]);
        for (let y = 0; y < 12; y += 1) {
          const sway = y > 5 && wave ? 1 : 0;
          const trim = y >= 10 ? y - 9 : 0;
          part.rect(2 + sway + trim, 3 + y, 9 - trim * 2, 1, colors.a);
          part.rect(2 + sway + trim, 3 + y, 2, 1, colors.b);
        }
        part.map(emblem, colors, 4 + (wave ? 1 : 0), 5);
      });
      tintLayer(layer, 0.36);
      return layer;
    });
  }

  // ---- cute cross-neighbour mole mound in the hall corner
  function buildMoleFrames() {
    const colors = { d: P.dirt[2], D: P.dirt[3], k: P.brown[1], K: P.brown[2], n: P.rose[3], e: OUTLINE };
    return [
      outlinedThing(15, 11, (p) => p.map(['.....ddd.....', '...ddDDDdd...', '..dDDDDDDDd..', '.dDDDDDDDDDd.'], colors, 1, 6)),
      outlinedThing(15, 11, (p) => p.map(['....KKKKK....', '...KKkKkKK...', '...KKeKeKK...', '...KKKnKKK...', '...ddDDDdd...', '..dDDDDDDDd..', '.dDDDDDDDDDd.'], colors, 1, 3)),
    ];
  }

  // ---- the four kingdoms: personality, specialty, trades, silly letters, visits, 44 letters
  const KINGDOMS = {
    hills: {
      id: 'hills',
      title: 'The Hills',
      ruler: 'King Duncan',
      envoy: 'Gavin of the Hills',
      voice: { voice: 'woody', tone: -2.2, mark: 'sheep' },
      envoyVoice: { voice: 'gus', tone: 5.5, mark: 'scroll' },
      motto: 'Always looking for a nicer hill to park his castle on.',
      favourite: 'bread',
      specialty: 'wood',
      breakfast: 'warm oat porridge with heather honey',
      greetings: {
        cross: 'Your Majesty. My castle faces the other way today.',
        neutral: 'Good day, Your Majesty! Have you seen a flatter hill?',
        friend: 'My friend! I parked my castle facing your windows!',
      },
      presentReply: {
        fav: 'Warm bread! My movers can lift two towers after this!',
        plain: 'Very kind, Your Majesty! I shall pack it for our next move.',
      },
      tradeOffer(friendship) {
        const giveKey = friendship >= 2 ? 'bread' : 'gold';
        const giveAmt = friendship >= 4 ? 4 : friendship >= 2 ? 5 : friendship < 0 ? 8 : 6;
        const getAmt = friendship >= 4 ? 9 : friendship >= 2 ? 7 : friendship < 0 ? 4 : 6;
        return { give: { [giveKey]: giveAmt }, get: { wood: getAmt }, line: `Fresh highland timber: ${getAmt} wood for ${giveAmt} ${giveKey}.` };
      },
      sillyLetters: [
        { text: 'Have you tried putting your castle on a big sled?', mood: 1, reply: 'King Duncan tried a sled and slid into a sheep pond. He loved it!', gift: { wood: 3 } },
        { text: 'I saw an even greener hill three miles north.', mood: 1, reply: 'King Duncan packed his kitchen in four minutes and sent you spare planks.', gift: { wood: 4 } },
        { text: 'Your old hill looked better before you moved.', mood: -1, reply: 'King Duncan sniffed loudly and turned his porch around.' },
      ],
      morningGift: { change: { wood: 3, bread: 2 }, news: 'King Duncan sent a woolly sheep and three fine planks.', toast: 'Gift from The Hills: a sheep and timber!' },
      pranks: [
        { kind: 'bill', change: { gold: -3 }, news: 'King Duncan billed you 3 gold for looking at his old hill.', toast: 'Bill from The Hills: 3 gold for hill-gazing!' },
        { kind: 'joke', change: { bread: -1 }, news: 'King Duncan mailed you a single muddy pebble marked CASTLE.', toast: 'Prank from The Hills: a parcel with one pebble.' },
        { kind: 'mole', change: { bread: -2 }, news: 'Polite highland moles popped up in your garden.', toast: 'The Hills sent polite moles under your garden!' },
      ],
      visits: [
        {
          words: 'Your Majesty, I rolled my whole castle here for tea! May I park it on your lawn?',
          thanks: 'Splendid! Watch out for the porch steps.',
          sorry: 'Fair enough! I shall roll it behind the hedge.',
          change: { wood: 8, bread: -3 },
        },
        {
          words: 'Your Majesty, my sheep knitted you a woollen carpet! Will you swap it for five loaves?',
          thanks: 'Soft as a cloud! Only two burrs left in it.',
          sorry: 'Then the sheep will wear it as a very long coat.',
          change: { gold: 7, bread: -5 },
        },
      ],
      letters: [
        { words: 'Your Majesty, King Duncan moved his castle after a sheep sneezed. May we buy bread?', thanks: 'Splendid! Movers eat twice as much uphill.', sorry: 'Then we push the towers on empty stomachs.', change: { bread: -4, wood: 5 } },
        { words: 'Your Majesty, King Duncan slid halfway down a slope! May he swap five logs for gold?', thanks: 'Grand! He will buy wooden brakes at once.', sorry: 'Then he must wedge a sheep under the gate.', change: { gold: -4, wood: 5 } },
        { words: 'Your Majesty, our kitchen landed on another hill! May three folk help pass the soup?', thanks: 'Hurrah! Not a single pea shall spill.', sorry: 'Then King Duncan eats cold bread with a telescope.', change: { people: -3, wood: 6 } },
        { words: 'Your Majesty, the hill sheep wear aprons now. May we swap six fresh logs for bread?', thanks: 'Fine timber! Straight from the old porch.', sorry: 'The sheep fold their aprons with a sigh.', change: { bread: -4, wood: 6 } },
        { words: 'Your Majesty, King Duncan put wheels on his tower! Will you spare five gold for rope?', thanks: 'Tied down tight! The daisies are safe.', sorry: 'Then the tower rolls wherever the breeze blows.', change: { gold: -5, people: 4, wood: 3 } },
        { words: 'Your Majesty, King Duncan built a porch facing you! May we have wood for a flagpole?', thanks: 'Watch the hill! He waves with both hands.', sorry: 'Then he waves a soup ladle instead.', change: { wood: -3, gold: 7 } },
        { words: 'Your Majesty, a hill-goose nested on our roof! May we trade seven logs for biscuits?', thanks: 'Seven fine logs! The goose honks her thanks.', sorry: 'Then nobody moves until the goose decides.', change: { bread: -4, wood: 7 } },
        { words: 'Your Majesty, four goslings march behind King Duncan! May hill folk visit your hall?', thanks: 'They bring highland songs and spare logs!', sorry: 'Then they will march around the goose pond.', change: { bread: -3, people: 5, wood: 3 } },
        { words: 'Your Majesty, King Duncan found a flat sunny hill! May he buy four logs for the step?', thanks: 'At last! He swears he will stay all summer.', sorry: 'Then he hops over the puddle at his door.', change: { wood: -4, gold: 8 } },
      ],
      endGood: {
        words: 'Your Majesty, King Duncan built a grand bridge to your gate! Shall we hold a Hill Feast?',
        thanks: 'Best neighbours in the world! Logs and gold for you!',
        sorry: 'He leaves the timber gift by the bridge anyway.',
        change: { wood: 10, gold: 8 },
        news: 'King Duncan stopped moving house and built a bridge to you.',
      },
      endCross: {
        words: 'Your Majesty, King Duncan rolled away in a huff, went in a circle, and sends peace cake?',
        thanks: 'Ha! Even grumpy kings like warm cake and wood.',
        sorry: 'He parks two hills over and eats it himself.',
        change: { wood: 6, bread: 4 },
        news: 'King Duncan rolled in a big circle and parked next door again.',
      },
    },

    isle: {
      id: 'isle',
      title: 'The Isle',
      ruler: 'Queen Soraya',
      envoy: 'Nadia of the Isle',
      voice: { voice: 'hazel', tone: 3.1, mark: 'gull' },
      envoyVoice: { voice: 'tilda', tone: 4.5, mark: 'scroll' },
      motto: 'Collects rare breezes, polite thunder and sunshine in jars.',
      favourite: 'wood',
      specialty: 'gold',
      breakfast: 'salted honey toast and warm island figs',
      greetings: {
        cross: 'Your Majesty. My barometer says the air is frosty here.',
        neutral: 'Warm breezes, Your Majesty! Have you any unusual clouds?',
        friend: 'Dearest neighbour! I saved a jar of sea-breeze for you!',
      },
      presentReply: {
        fav: 'Dry planks for my weather shelves! You know my heart!',
        plain: 'Lovely! I shall seal it beside my favourite Tuesday fog.',
      },
      tradeOffer(friendship) {
        const giveKey = friendship >= 2 ? 'bread' : 'wood';
        const giveAmt = friendship >= 4 ? 4 : friendship >= 2 ? 5 : friendship < 0 ? 7 : 5;
        const getAmt = friendship >= 4 ? 11 : friendship >= 2 ? 9 : friendship < 0 ? 5 : 7;
        return { give: { [giveKey]: giveAmt }, get: { gold: getAmt }, line: `Island pearls: ${getAmt} gold for ${giveAmt} ${giveKey}.` };
      },
      sillyLetters: [
        { text: 'I trapped a polite hiccup in an empty jar for you.', mood: 1, reply: 'Queen Soraya put your hiccup jar on the top shelf and sent pearls!', gift: { gold: 4 } },
        { text: 'Does salt castle taste nice with butter?', mood: 1, reply: 'Queen Soraya laughed so hard she dropped three coins in the post boat.', gift: { gold: 3 } },
        { text: 'A jar of wind is just an empty jar.', mood: -1, reply: 'Queen Soraya sent back a very stiff gust that blew off your napkin.' },
      ],
      morningGift: { change: { gold: 4, people: 1 }, news: 'Queen Soraya sent a parrot that only says "yes".', toast: 'Gift from The Isle: a polite parrot and pearls!' },
      pranks: [
        { kind: 'bill', change: { gold: -3 }, news: 'Queen Soraya billed you 3 gold for borrowing her sea breeze.', toast: 'Bill from The Isle: 3 gold for sea-breeze rent!' },
        { kind: 'joke', change: { bread: -1 }, news: 'Queen Soraya sent a jar of ticklish drizzle into the hall.', toast: 'Prank from The Isle: an uncorked drizzle jar!' },
        { kind: 'mole', change: { wood: -2 }, news: 'Island crabs and moles pinched two boards off the fence.', toast: 'The Isle sent cheeky moles and crabs!' },
      ],
      visits: [
        {
          words: 'Your Majesty, your courtyard has rare Thursday sunlight! May I bottle one cup of it?',
          thanks: 'Golden! Here are nine island coins for the glow.',
          sorry: 'Pity! I shall paint it from memory instead.',
          change: { gold: 9, bread: -2 },
        },
        {
          words: 'Your Majesty, my palm trees need three planks for a treehouse! May I buy them from you?',
          thanks: 'A royal perch! The gulls are already jealous.',
          sorry: 'Then I shall climb with a very short ladder.',
          change: { wood: -3, gold: 10 },
        },
      ],
      letters: [
        { words: 'Your Majesty, Queen Soraya collects weather! May she bottle your morning breeze for gold?', thanks: 'Corked tight! It smells of fresh toast.', sorry: 'Then she sails home with an empty jar.', change: { gold: 6, bread: -2 } },
        { words: 'Your Majesty, your breeze made our palms hum! May we trade seven gold for four planks?', thanks: 'A fine weather shelf! Every cloud has a seat.', sorry: 'Then the jars must stack on the beach.', change: { wood: -4, gold: 7 } },
        { words: 'Your Majesty, a Tuesday fog escaped our shelf! Will you catch it in a bucket for gold?', thanks: 'Caught! It purred all the way back by boat.', sorry: 'Then it naps in your moat until Wednesday.', change: { gold: 6, people: -2 } },
        { words: 'Your Majesty, we caught a polite thunderclap! May we trade eight gold for five loaves?', thanks: 'The cloud-hunters cheer! The thunder knocks once.', sorry: 'Then they chew salted sea biscuits again.', change: { bread: -5, gold: 8 } },
        { words: 'Your Majesty, a drizzle jar spilled indoors! May three folk bail our hall with teacups?', thanks: 'Splendid work! They turned it into a regatta.', sorry: 'Then Queen Soraya rules from a floating chair.', change: { people: -3, gold: 8 } },
        { words: 'Your Majesty, saucer-sailing is all the rage! May we buy four planks for tiny masts?', thanks: 'Full steam ahead! Nine gold for your wood.', sorry: 'Then they must paddle with teaspoons.', change: { wood: -4, gold: 9 } },
        { words: 'Your Majesty, a rainbow fell into our pickle jar! Will you trade bread for glowing gold?', thanks: 'Purple pickles! Delicious, if a bit bright.', sorry: 'Then Queen Soraya eats glowing pickles alone.', change: { bread: -4, gold: 8 } },
        { words: 'Your Majesty, a jealous wind shook our lighthouse! May we buy five planks for the roof?', thanks: 'Safe and dry! Ten bright pearls for your timber.', sorry: 'Then we tie the roof down with fishing nets.', change: { wood: -5, gold: 10 } },
        { words: 'Your Majesty, our Jar of Four Seasons needs one royal laugh! Will you send five loaves?', thanks: 'The jar sparkles! Every sailor claps.', sorry: 'Then the jar waits for a funnier morning.', change: { bread: -5, gold: 7, people: 3 } },
      ],
      endGood: {
        words: 'Your Majesty, Queen Soraya named her finest jar after you! Will you accept her pearl chest?',
        thanks: 'Royal Sunshine! Bright skies to both our castles!',
        sorry: 'She leaves a jar of warm sea air on your sill.',
        change: { gold: 12, people: 4 },
        news: 'Queen Soraya named her brightest weather jar after you.',
      },
      endCross: {
        words: 'Your Majesty, Queen Soraya bottled your royal grumble and sold tickets! Want half the gold?',
        thanks: 'Fair is fair! Grumpy clouds fetch top prices.',
        sorry: 'She buys a bigger shelf for rare frowns.',
        change: { gold: 8, bread: 2 },
        news: 'Queen Soraya put your grumble in a jar. It sells well.',
      },
    },

    snow: {
      id: 'snow',
      title: 'The Snow',
      ruler: 'King Hugo',
      envoy: 'Soren of the Snow',
      voice: { voice: 'robin', tone: 6.3, mark: 'whistle' },
      envoyVoice: { voice: 'ambrose', tone: 4.6, mark: 'scroll' },
      motto: 'Six years old, very strict about bedtime and clean boots.',
      favourite: 'bread',
      specialty: 'people',
      breakfast: 'hot cocoa with extra marshmallows and toast',
      greetings: {
        cross: 'Your Majesty! Your crown is crooked. That is Rule Twelve.',
        neutral: 'Good morning, Your Majesty. Did you wipe your boots?',
        friend: 'Your Majesty! You get TWO gold stars on my chart today!',
      },
      presentReply: {
        fav: 'Warm loaves! I allow one extra biscuit before bedtime!',
        plain: 'Very orderly, Your Majesty! I shall log it in my big book.',
      },
      tradeOffer(friendship) {
        const giveKey = friendship >= 2 ? 'bread' : 'gold';
        const giveAmt = friendship >= 4 ? 4 : friendship >= 2 ? 5 : friendship < 0 ? 7 : 6;
        const getAmt = friendship >= 4 ? 8 : friendship >= 2 ? 6 : friendship < 0 ? 3 : 5;
        return { give: { [giveKey]: giveAmt }, get: { people: getAmt }, line: `Polite snow-folk: ${getAmt} people for ${giveAmt} ${giveKey}.` };
      },
      sillyLetters: [
        { text: 'I wiped both boots AND went to bed at seven!', mood: 1, reply: 'King Hugo stamped your letter with a huge gold star and sent cocoa coins!', gift: { gold: 3 } },
        { text: 'May I stay up until seven-ten on Fridays?', mood: 1, reply: 'King Hugo thought hard and granted seven-oh-five. Two tidy folk moved in!', gift: { people: 2 } },
        { text: 'I ate cake in bed while wearing my boots.', mood: -1, reply: 'King Hugo blew his whistle three times and wrote Rule 104 about crumbs.' },
      ],
      morningGift: { change: { bread: 3, people: 2 }, news: 'King Hugo sent crystal ice that kept your pantry fresh.', toast: 'Gift from The Snow: crystal ice and tidy guests!' },
      pranks: [
        { kind: 'bill', change: { gold: -3 }, news: 'King Hugo fined you 3 gold for untidy grass at the border.', toast: 'Fine from The Snow: 3 gold for tall grass!' },
        { kind: 'joke', change: { bread: -1 }, news: 'King Hugo sent a box of snowballs marked STRICTLY URGENT.', toast: 'Parcel from The Snow: urgent snowballs!' },
        { kind: 'mole', change: { bread: -2 }, news: 'Snow-moles dug neat square holes under your doorstep.', toast: 'The Snow sent very tidy square moles!' },
      ],
      visits: [
        {
          words: 'Your Majesty, I came to inspect your hall! If you share warm cocoa, may six folk stay?',
          thanks: 'Very neat floor! Four gold stars and six folk!',
          sorry: 'Hmph! I shall inspect the porch instead.',
          change: { bread: -3, people: 6 },
        },
        {
          words: 'Your Majesty, my royal sled needs two planks for brakes! Will you swap them for coins?',
          thanks: 'Safety first! That is Rule Thirty-Three.',
          sorry: 'Then I shall stop by steering into a snowdrift.',
          change: { wood: -2, gold: 7 },
        },
      ],
      letters: [
        { words: 'Your Majesty, King Hugo (age six) decrees bedtime at seven. Will you sign his treaty?', thanks: 'Orderly! He sends four very polite folk.', sorry: 'King Hugo stamps his tiny boot in disbelief.', change: { gold: -2, people: 4 } },
        { words: 'Your Majesty, your border grass is two inches tall! May five snow-folk trim it for bread?', thanks: 'Measured to the inch! They stay for supper.', sorry: 'Then King Hugo notes your lawn in red ink.', change: { bread: -4, people: 5 } },
        { words: 'Your Majesty, our cocoa stove went out! May we trade six tidy snow-folk for four logs?', thanks: 'Warm cocoa at last! Rule Forty-Eight is saved.', sorry: 'Then everyone drinks cold cocoa with mittens on.', change: { wood: -4, people: 6 } },
        { words: 'Your Majesty, someone threw a snowball without Form B! May we buy a whistle for five gold?', thanks: 'Tweet! Now every snowball has proper papers.', sorry: 'Then King Hugo shouts TWEET himself all day.', change: { gold: -5, people: 6 } },
        { words: 'Your Majesty, Tuesday is Mitten Inspection Day! May six neat folk visit for five loaves?', thanks: 'Every thumb counted! Six proud folk arrive.', sorry: "Then they inspect each other's mittens twice.", change: { bread: -5, people: 6 } },
        { words: 'Your Majesty, King Hugo slipped on a peel! May he buy three logs for throne carpet grips?', thanks: 'Bananas are banned by Rule Ninety-One! Seven gold.', sorry: 'Then his throne slides whenever he sneezes.', change: { wood: -3, gold: 7 } },
        { words: 'Your Majesty, King Hugo stayed up till seven-fifteen! May seven proud folk dine for bread?', thanks: 'So daring! They promise to brush their teeth.', sorry: 'Then everyone marches straight back to bed.', change: { bread: -5, people: 7 } },
        { words: 'Your Majesty, the royal teddy bear lost its crown! Will you send four gold for a new one?', thanks: 'Sir Fluff looks regal again! Six grateful folk.', sorry: 'Then Sir Fluff wears a paper napkin tonight.', change: { gold: -4, people: 6 } },
        { words: 'Your Majesty, Chapter Ten of the Rulebook is yours! Will you send four loaves for clerks?', thanks: 'Written in gold ink! Five snow-folk join you.', sorry: 'Then Chapter Ten says ONLY: Please be neat.', change: { bread: -4, people: 5, gold: 3 } },
      ],
      endGood: {
        words: 'Your Majesty, King Hugo awards you Three Gold Stars and late bedtime! Accept ten folk?',
        thanks: 'Bedtime is EIGHT for you! Ten proud folk march in!',
        sorry: 'He pins one gold star on your gatepost anyway.',
        change: { people: 10, gold: 4 },
        news: 'King Hugo gave you three gold stars and a late bedtime.',
      },
      endCross: {
        words: 'Your Majesty, King Hugo puts you in the tidy corner for five minutes, then shares cocoa?',
        thanks: 'Time is up! Six polite folk help sweep your hall.',
        sorry: 'He sips cocoa loudly from the border fence.',
        change: { people: 6, gold: 4 },
        news: 'King Hugo put you in the untidy corner, then shared his cocoa.',
      },
    },

    marsh: {
      id: 'marsh',
      title: 'The Marsh',
      ruler: 'Queen Sybil',
      envoy: 'Mirek of the Marsh',
      voice: { voice: 'mira', tone: -2.9, mark: 'frog-ask' },
      envoyVoice: { voice: 'quill', tone: -2.8, mark: 'scroll' },
      motto: 'Answers your letters two days before you even write them.',
      favourite: 'gold',
      specialty: 'bread',
      breakfast: 'warm lily-buns baked tomorrow morning',
      greetings: {
        cross: 'Your Majesty. I already forgave what you will say next.',
        neutral: 'Ah, Your Majesty! You were just about to visit me.',
        friend: 'Welcome! I poured your tea before you left the castle!',
      },
      presentReply: {
        fav: 'Shiny coins! Just what I wrote thank-you for yesterday!',
        plain: 'How thoughtful! I already cleared a spot on the shelf.',
      },
      tradeOffer(friendship) {
        const giveKey = friendship >= 2 ? 'gold' : 'wood';
        const giveAmt = friendship >= 4 ? 4 : friendship >= 2 ? 5 : friendship < 0 ? 6 : 4;
        const getAmt = friendship >= 4 ? 11 : friendship >= 2 ? 9 : friendship < 0 ? 5 : 7;
        return { give: { [giveKey]: giveAmt }, get: { bread: getAmt }, line: `Warm marsh loaves: ${getAmt} bread for ${giveAmt} ${giveKey}.` };
      },
      sillyLetters: [
        { text: 'Guess what word I am thinking of right now?', mood: 1, reply: 'Queen Sybil replied "Turnip!" before your messenger even knocked. She sent buns!', gift: { bread: 4 } },
        { text: 'Please do not answer this letter until yesterday.', mood: 1, reply: 'Queen Sybil stamped it LAST MONDAY and tucked three warm loaves inside.', gift: { bread: 3 } },
        { text: 'Nobody can really read letters before they arrive.', mood: -1, reply: 'Queen Sybil sent a frog carrying a note that said: "I knew you would say that."' },
      ],
      morningGift: { change: { bread: 4, gold: 1 }, news: 'Queen Sybil sent frog-cakes baked tomorrow. Still warm!', toast: 'Gift from The Marsh: tomorrow-baked frog-cakes!' },
      pranks: [
        { kind: 'bill', change: { gold: -3 }, news: 'Queen Sybil billed you 3 gold for a stamp you will buy Friday.', toast: 'Bill from The Marsh: 3 gold for Friday postage!' },
        { kind: 'joke', change: { bread: -1 }, news: 'Queen Sybil sent a reply to a joke you have not told yet.', toast: 'Prank from The Marsh: a pre-answered riddle!' },
        { kind: 'mole', change: { bread: -2 }, news: 'Marsh moles dug a neat shortcut to your pantry.', toast: 'The Marsh sent shortcut-digging moles!' },
      ],
      visits: [
        {
          words: 'Your Majesty, you are about to feel hungry! May I trade nine warm reed-buns for gold?',
          thanks: 'Right on time! Enjoy them while they steam.',
          sorry: 'You will wish you had said yes at three o clock!',
          change: { gold: -4, bread: 9 },
        },
        {
          words: 'Your Majesty, my stilt-porch will wobble on Friday! May I buy three logs today?',
          thanks: 'Steady as a frog on a pad! Eight gold for you.',
          sorry: 'Then I shall sit only on the left side on Friday.',
          change: { wood: -3, gold: 8 },
        },
      ],
      letters: [
        { words: 'Your Majesty, thanks for the letter you will send Tuesday! Swap four gold for six loaves?', thanks: "Fresh from tomorrow's oven! Still crisp.", sorry: 'No worry, I knew you would say no yesterday.', change: { gold: -4, bread: 6 } },
        { words: 'Your Majesty, Queen Sybil says YES to your next question! Trade three planks for cakes?', thanks: 'Seven marsh cakes! Ask the question anytime.', sorry: 'Then she files her YES under next month.', change: { wood: -3, bread: 7 } },
        { words: 'Your Majesty, a frog brought your reply from tomorrow! Swap four gold for lily-loaves?', thanks: 'Eight loaves! Your future self has fine taste.', sorry: 'The frog hops back to wait for tomorrow.', change: { gold: -4, bread: 8 } },
        { words: 'Your Majesty, sorry for stepping on your toe next Thursday! Trade three logs for loaves?', thanks: 'Seven loaves for the bridge and your poor toe!', sorry: 'Then wear thick boots on Thursday, dear friend.', change: { wood: -3, bread: 7 } },
        { words: "Your Majesty, our post-frog brought next winter's list! Swap four gold for sweet reed-buns?", thanks: 'Eight sweet buns! Winter will be cosy.', sorry: 'Then the frog eats the shopping list instead.', change: { gold: -4, bread: 8 } },
        { words: 'Your Majesty, Queen Sybil knitted socks before your rain! Trade four logs for a basket?', thanks: 'Six warm loaves and four coins! Dry toes too.', sorry: 'She hangs the socks on a tall cattail reed.', change: { wood: -4, bread: 6, gold: 4 } },
        { words: "Your Majesty, our frogs need help sorting tomorrow's mail! May three folk help for loaves?", thanks: 'Nine fresh loaves! The frogs bow in unison.', sorry: 'Then the frogs sort envelopes by splash size.', change: { people: -3, bread: 9 } },
        { words: "Your Majesty, the mist hid our stairs so we used yesterday's! Buy eight warm marsh loaves?", thanks: 'Eight steaming loaves! Mind the mossy step.', sorry: 'The frogs cheer and eat the crusts themselves.', change: { gold: -4, bread: 8 } },
        { words: 'Your Majesty, our kingdoms will share a picnic soon! Swap four planks for nine marsh pies?', thanks: 'Nine pies! We already packed the napkins.', sorry: 'Then we shall picnic on lilypads instead.', change: { wood: -4, bread: 9 } },
      ],
      endGood: {
        words: 'Your Majesty, Queen Sybil opened a ten-year-old note: BEST FRIENDS! Accept her pie barge?',
        thanks: 'Twelve loaves and six gold! She knew it all along!',
        sorry: 'The barge floats politely past with a tiny wave.',
        change: { bread: 12, gold: 6 },
        news: "Queen Sybil's ten-year-old letter came true at last.",
      },
      endCross: {
        words: 'Your Majesty, Queen Sybil pre-wrote a peace note for our tiny feud! Share eight frog-buns?',
        thanks: 'Buns and gold! Even feuds end well in the marsh.',
        sorry: 'She leaves a warm bun on the stepping stone.',
        change: { bread: 8, gold: 4 },
        news: 'Queen Sybil forgave you three days before you even argued.',
      },
    },
  };

  // ---- friendship labels
  function moodOf(score) {
    if (score >= 2) return 'happy';
    if (score <= -1) return 'cross';
    return 'neutral';
  }

  function friendshipLabel(score) {
    if (score >= 5) return 'Best friends';
    if (score >= 3) return 'Good friends';
    if (score >= 1) return 'Warm neighbours';
    if (score === 0) return 'Polite strangers';
    if (score === -1) return 'A bit grumpy';
    if (score === -2) return 'Quite cross';
    return 'Thunder-cloud cross';
  }

  // ---- main part
  class Neighbours {
    constructor() {
      const per = (val) => Object.fromEntries(NEIGHBOUR_IDS.map((id) => [id, val]));
      this.example = {
        isKnown: false,
        friendship: per(wholeFrom(-3, 5)),
        step: per(wholeFrom(0, 10)),
        ended: per(wholeFrom(0, 2)),
        actedOn: per(wholeFrom(0)),
        lastLetterDay: per(wholeFrom(0)),
        lastVisitDay: per(wholeFrom(0)),
        visitCount: per(wholeFrom(0)),
        lastGiftDay: per(wholeFrom(0)),
        lastPrankDay: per(wholeFrom(0)),
        prankCount: per(wholeFrom(0)),
        lastWarDay: wholeFrom(0),
        warsWon: wholeFrom(0),
        warsPlayed: wholeFrom(0),
        moleDay: wholeFrom(0),
        tradedOn: wholeFrom(0),
        pendingReply: listed(wholeFrom(0, 2)),
        history: per(['']),
        activeOpponent: '',
      };
      this.reset();
      this.time = 0;
      this.flagLayers = Object.fromEntries(NEIGHBOUR_IDS.map((id) => [id, buildFlagFrames(id)]));
      this.moleLayers = buildMoleFrames();
      this.hatLayers = Object.fromEntries([...NEIGHBOUR_IDS, 'king'].map((id) => [id, buildHatLayer(id)]));
      this.openId = null;
      this.bustTalkLeft = 0;
      this.bustLine = '';
      this.bustFrameKey = '';
      this.subPanel = null; // 'present' | 'letter' | null
    }

    reset() {
      const zero = () => Object.fromEntries(NEIGHBOUR_IDS.map((id) => [id, 0]));
      this.isKnown = false;
      this.friendship = zero();
      this.step = zero();
      this.ended = zero();
      this.actedOn = zero();
      this.lastLetterDay = zero();
      this.lastVisitDay = zero();
      this.visitCount = zero();
      this.lastGiftDay = zero();
      this.lastPrankDay = zero();
      this.prankCount = zero();
      this.lastWarDay = 0;
      this.warsWon = 0;
      this.warsPlayed = 0;
      this.moleDay = 0;
      this.tradedOn = 0; // one merchant's cart a day, for all the neighbours together
      this.pendingReply = {};
      this.history = Object.fromEntries(NEIGHBOUR_IDS.map((id) => [id, []]));
      this.activeOpponent = 'hills';
    }

    start() {
      this.window = new KingdomWindow({ id: 'neighbour-court', title: 'The Hills', className: 'neighbour-window' });
      this.window.onClose = () => {
        this.openId = null;
        this.subPanel = null;
      };
      this.buildQuickButton();
    }

    // Small seal button in the hall while a neighbour letter or ruler is before the king ("also reachable from the letters").
    buildQuickButton() {
      const button = document.createElement('button');
      button.type = 'button';
      button.id = 'neighbour-seal';
      button.className = 'answer neighbour-seal';
      button.hidden = true;
      button.innerHTML = `<span class="face">${iconPicture('letter')}<span class="seal-text"></span></span>`;
      button.addEventListener('click', () => {
        const id = this.currentHallNeighbour();
        if (id) this.open(id);
      });
      document.querySelector('.stage').append(button);
      this.quickButton = button;
    }

    currentHallNeighbour() {
      const { game, places } = kingdom;
      if (!game || places?.isAway || game.state !== 'asking') return null;
      const req = game.queue.first?.request;
      if (!req || !isSpecial(req) || specialKind(req) !== 'letter') return null;
      return req.neighbourId ?? null;
    }

    // ---- helpers used by places.js / map.js / pillows.js
    rulerOf(id) {
      return KINGDOMS[id] ?? KINGDOMS.hills;
    }

    drawRulerFigure(id, layer, pose, opts) {
      (RULER_DRAWERS[id] ?? RULER_DRAWERS.hills)(layer, pose, opts);
    }

    hatLayer(id) {
      return this.hatLayers[id] ?? this.hatLayers.king;
    }

    titleOf(id) {
      return KINGDOMS[id]?.title ?? id;
    }

    aboutOf(id) {
      const k = KINGDOMS[id];
      if (!k) return '';
      return `${k.ruler}: ${friendshipLabel(this.friendship[id])}. ${k.motto}`;
    }

    giftOf(id) {
      if (!this.isKnown || !kingdom.game) return null;
      if (this.actedOn[id] !== kingdom.day) return 'letter';
      return null;
    }

    addHistory(id, line) {
      const list = this.history[id];
      if (!list) return;
      list.unshift(line);
      if (list.length > 3) list.length = 3;
    }

    shiftFriendship(id, delta) {
      const before = this.friendship[id];
      const after = clamp(before + delta, -3, 5);
      this.friendship[id] = after;
      if (before < 5 && after === 5) {
        kingdom.learn(`friend-${id}`, `${KINGDOMS[id].title} flag now hangs in your hall!`);
        kingdom.places?.announce(`Best friends with ${KINGDOMS[id].title}! Their flag hangs in the hall.`);
      }
      return after;
    }

    reportDeed(deed, amount = 1) {
      kingdom.errands?.did(deed, amount);
      kingdom.tell('did', deed, amount);
    }

    // ---- SPECIALS.letter: messengers with 40+ serialized letters, plus visiting rulers when friendly
    nextSpecial(present, day) {
      const available = NEIGHBOUR_IDS.filter((id) => {
        const k = KINGDOMS[id];
        return !present.includes(k.ruler) && !present.includes(k.envoy);
      });
      if (available.length === 0) return null;
      // Pick whoever hasn't written recently, preferring unfinished stories
      const unfinished = available.filter((id) => this.step[id] < 10);
      const pool = unfinished.length > 0 ? unfinished : available.filter((id) => this.friendship[id] >= 2 && day >= this.lastVisitDay[id] + 6);
      if (pool.length === 0) return null;
      pool.sort((a, b) => (this.lastLetterDay[a] - this.lastLetterDay[b]) || (this.step[a] - this.step[b]));
      const id = pool[0];
      // Friendly rulers sometimes come in person!
      const canVisit = this.isKnown && this.friendship[id] >= 2 && day >= this.lastVisitDay[id] + 6 && (this.step[id] >= 10 || (this.step[id] >= 2 && this.step[id] % 3 === 2 && this.lastVisitDay[id] < this.lastLetterDay[id]));
      if (canVisit) {
        const idx = this.visitCount[id] % KINGDOMS[id].visits.length;
        return this.requestOf(`${id}-visit-${idx}`);
      }
      const step = this.step[id];
      if (step < 9) return this.requestOf(`${id}-l-${step}`);
      const end = this.friendship[id] >= 2 ? 'good' : 'cross';
      return this.requestOf(`${id}-end-${end}`);
    }

    requestOf(code) {
      const parts = String(code).split('-');
      const [id, kind, arg] = parts;
      const k = KINGDOMS[id];
      if (!k) return null;
      if (kind === 'visit') {
        const idx = Number(arg) || 0;
        const visit = k.visits[idx % k.visits.length];
        return {
          id: specialId('letter', code),
          neighbourId: id,
          neighbourKind: 'visit',
          name: k.ruler,
          rank: 'noble',
          ...k.voice,
          look: { id: `neighbour-ruler-${id}`, animal: (layer, pose) => RULER_DRAWERS[id](layer, pose, { mood: moodOf(this.friendship[id]) }) },
          words: visit.words,
          thanks: visit.thanks,
          sorry: visit.sorry,
          change: visit.change,
        };
      }
      const isEnd = kind === 'end';
      const letter = isEnd ? (arg === 'good' ? k.endGood : k.endCross) : k.letters[Number(arg) || 0];
      if (!letter) return null;
      return {
        id: specialId('letter', code),
        neighbourId: id,
        neighbourKind: isEnd ? `end-${arg}` : 'letter',
        letterIndex: isEnd ? 9 : Number(arg) || 0,
        name: k.envoy,
        rank: 'court',
        ...k.envoyVoice,
        look: { id: `neighbour-envoy-${id}`, animal: (layer, pose) => drawEnvoy(id, layer, pose) },
        words: letter.words,
        thanks: letter.thanks,
        sorry: letter.sorry,
        change: letter.change,
        isLast: isEnd,
        news: isEnd && letter.news ? { yes: letter.news } : undefined,
      };
    }

    answered(request, accepted) {
      if (!isSpecial(request) || specialKind(request) !== 'letter') return;
      const id = request.neighbourId;
      if (!id || !KINGDOMS[id]) return;
      if (!this.isKnown) {
        this.isKnown = true;
        kingdom.places?.announce('New on the map: The neighbours!');
      }
      this.reportDeed('letter', 1);
      const day = kingdom.day;
      const k = KINGDOMS[id];
      if (request.neighbourKind === 'visit') {
        this.lastVisitDay[id] = day;
        this.visitCount[id] += 1;
        this.shiftFriendship(id, accepted ? 1 : -1);
        this.addHistory(id, accepted ? `${k.ruler} visited your hall and left smiling.` : `${k.ruler} visited your hall; you kindly refused.`);
        return;
      }
      this.lastLetterDay[id] = day;
      if (request.letterIndex === this.step[id]) this.step[id] = Math.min(10, this.step[id] + 1);
      if (request.neighbourKind === 'end-good') this.ended[id] = 1;
      if (request.neighbourKind === 'end-cross') this.ended[id] = 2;
      this.shiftFriendship(id, accepted ? 1 : -1);
      this.addHistory(id, accepted ? `You said yes to letter ${request.letterIndex + 1} from ${k.title}.` : `You refused letter ${request.letterIndex + 1} from ${k.title}.`);
    }

    // ---- morning events: replies to silly letters, friendly gifts, cross bills/jokes/moles
    morning(day) {
      if (!this.isKnown) return;
      // 1. Answer silly letters written yesterday
      Object.entries(this.pendingReply).forEach(([id, idx]) => {
        const k = KINGDOMS[id];
        const entry = k?.sillyLetters[idx];
        if (!entry) return;
        this.shiftFriendship(id, entry.mood);
        if (entry.gift) kingdom.give(entry.gift, MORNING_WINDOW);
        this.addHistory(id, entry.reply);
        kingdom.storybook.news.push(entry.reply);
        kingdom.places?.announce(`Reply from ${k.title}: ${entry.reply}`);
      });
      this.pendingReply = {};

      // 2. Friendly morning gifts (every 4 mornings, at most one kingdom per morning so it stays lively)
      const friend = NEIGHBOUR_IDS.find((id) => this.friendship[id] >= 2 && day >= this.lastGiftDay[id] + 4 && (day + NEIGHBOUR_IDS.indexOf(id)) % 4 === 0);
      if (friend) {
        const k = KINGDOMS[friend];
        this.lastGiftDay[friend] = day;
        kingdom.give(k.morningGift.change, MORNING_WINDOW);
        kingdom.storybook.news.push(k.morningGift.news);
        kingdom.places?.announce(k.morningGift.toast);
        this.addHistory(friend, k.morningGift.news);
      }

      // 3. Cross neighbours send bills, jokes and moles
      const cross = NEIGHBOUR_IDS.find((id) => this.friendship[id] <= -1 && day >= this.lastPrankDay[id] + 3);
      if (cross) {
        const k = KINGDOMS[cross];
        const prank = k.pranks[this.prankCount[cross] % k.pranks.length];
        this.lastPrankDay[cross] = day;
        this.prankCount[cross] += 1;
        kingdom.give(prank.change, MORNING_WINDOW);
        kingdom.storybook.news.push(prank.news);
        kingdom.places?.announce(prank.toast);
        this.addHistory(cross, prank.news);
        if (prank.kind === 'mole') this.moleDay = day;
      }
    }

    // ---- pillow war outcome hook (called by rooms/pillows.js)
    canDeclareWar() {
      return this.lastWarDay === 0 || kingdom.day >= this.lastWarDay + WAR_COOLDOWN;
    }

    warCooldownLeft() {
      if (this.canDeclareWar()) return 0;
      return this.lastWarDay + WAR_COOLDOWN - kingdom.day;
    }

    startPillowWar(id) {
      if (!KINGDOMS[id] || !this.canDeclareWar() || this.actedOn[id] === kingdom.day) return;
      this.activeOpponent = id;
      this.window.dialog.classList.add('is-leaving');
      this.window.close();
      kingdom.places.go('pillows');
    }

    recordPillowWar(id, { playerHits, rivalHits, throwsCount }) {
      const k = KINGDOMS[id] ?? KINGDOMS.hills;
      const won = playerHits > rivalHits;
      const tied = playerHits === rivalHits;
      this.lastWarDay = kingdom.day;
      this.actedOn[id] = kingdom.day;
      this.warsPlayed += 1;
      if (won) this.warsWon += 1;
      // Win or lose, both are better friends when it was fun!
      const wasFun = throwsCount >= 2 || playerHits >= 1;
      const gain = wasFun ? (playerHits >= 4 ? 2 : 1) : 0;
      if (gain > 0) this.shiftFriendship(id, gain);
      // Rewards: 6 to 14 goods total (specialty + breakfast bread)
      const bonus = clamp(playerHits, 0, 4);
      const specAmt = won ? 6 + bonus : tied ? 5 + Math.min(bonus, 2) : 4;
      const breadAmt = won ? 4 : tied ? 3 : 2;
      const reward = k.specialty === 'bread'
        ? { bread: clamp(specAmt + 2, 6, 10), gold: clamp(breadAmt, 2, 4) }
        : { [k.specialty]: clamp(specAmt, 4, 10), bread: breadAmt };
      const summary = won
        ? `Won a pillow war! ${k.ruler} made ${k.breakfast}.`
        : tied
          ? `Tied a pillow war! You shared ${k.breakfast}.`
          : `Lost a pillow war and made breakfast for ${k.ruler}.`;
      this.addHistory(id, summary);
      kingdom.storybook.news.push(summary);
      return { won, tied, reward, friendshipGain: gain, summary };
    }

    // ---- neighbour court window (open(id))
    open(id = 'hills') {
      if (!KINGDOMS[id]) return;
      this.openId = id;
      this.subPanel = null;
      const k = KINGDOMS[id];
      const mood = moodOf(this.friendship[id]);
      this.bustLine = k.greetings[mood === 'happy' ? 'friend' : mood];
      this.bustTalkLeft = 1.6;
      this.renderWindow();
      if (!this.window.isOpen) this.window.open();
      sound.say(k.voice.voice, mood === 'cross' ? 'sad' : 'ask', 0.08, k.voice.tone);
    }

    renderWindow() {
      const id = this.openId;
      if (!id) return;
      const k = KINGDOMS[id];
      const score = this.friendship[id];
      const acted = this.actedOn[id] === kingdom.day;
      const trade = k.tradeOffer(score);
      const isCartOut = this.tradedOn === kingdom.day;
      const isMessengerOut = Object.keys(this.pendingReply).length > 0;
      const canTrade = !acted && !isCartOut && kingdom.canPay(trade.give);
      const canWar = !acted && this.canDeclareWar();

      this.window.title.textContent = `${k.title}: ${k.ruler}`;
      this.window.body.innerHTML = '';

      // Top neighbour switcher tabs (clean & compact)
      const switcher = document.createElement('nav');
      switcher.className = 'nb-tabs';
      switcher.setAttribute('aria-label', 'Neighbours');
      NEIGHBOUR_IDS.forEach((otherId) => {
        const tab = document.createElement('button');
        tab.type = 'button';
        tab.className = 'book-tab nb-tab';
        tab.textContent = KINGDOMS[otherId].title;
        tab.setAttribute('aria-pressed', String(otherId === id));
        if (this.actedOn[otherId] !== kingdom.day) tab.classList.add('has-news');
        tab.addEventListener('click', () => {
          sound.play('scroll', { volume: 0.3 });
          this.openId = otherId;
          this.subPanel = null;
          const ok = KINGDOMS[otherId];
          const om = moodOf(this.friendship[otherId]);
          this.bustLine = ok.greetings[om === 'happy' ? 'friend' : om];
          this.bustTalkLeft = 1.4;
          this.renderWindow();
          sound.say(ok.voice.voice, om === 'cross' ? 'sad' : 'ask', 0.05, ok.voice.tone);
        });
        switcher.append(tab);
      });
      this.window.body.append(switcher);

      // Main 2-column card: left = bust + speech + friendship, right = history + daily action
      const layout = document.createElement('div');
      layout.className = 'nb-layout';

      const hero = document.createElement('div');
      hero.className = 'nb-hero';

      const bustWrap = document.createElement('div');
      bustWrap.className = 'nb-bust-wrap';
      this.bustCanvas = document.createElement('canvas');
      this.bustCanvas.width = 34 * 6;
      this.bustCanvas.height = 32 * 6;
      this.bustCanvas.className = 'nb-bust';
      this.bustCanvas.setAttribute('role', 'img');
      this.bustCanvas.setAttribute('aria-label', `${k.ruler} portrait`);
      this.bustFrameKey = '';
      bustWrap.append(this.bustCanvas);

      const speech = document.createElement('p');
      speech.className = 'nb-speech';
      speech.textContent = this.bustLine;

      const meter = document.createElement('div');
      meter.className = 'nb-meter';
      meter.append(this.buildMeterIcons(score));
      const meterText = document.createElement('span');
      meterText.className = 'nb-meter-label';
      meterText.textContent = `${friendshipLabel(score)} (${score > 0 ? `+${score}` : score})`;
      meter.append(meterText);

      const storyStatus = document.createElement('p');
      storyStatus.className = 'nb-story-note';
      storyStatus.textContent = this.step[id] >= 10
        ? (this.ended[id] === 1 ? 'Story finished: Best Friends!' : 'Story finished: Friendly Rivals!')
        : `Letters exchanged: ${this.step[id]} of 10`;

      hero.append(bustWrap, speech, meter, storyStatus);

      // Right column: history + daily action
      const side = document.createElement('div');
      side.className = 'nb-side';

      const histBox = document.createElement('section');
      histBox.className = 'nb-box';
      histBox.innerHTML = '<h3>Recent news</h3>';
      const ul = document.createElement('ul');
      ul.className = 'nb-history';
      const items = this.history[id].length > 0 ? this.history[id] : [`No news with ${k.title} yet. Send word today!`];
      items.forEach((line) => {
        const li = document.createElement('li');
        li.textContent = line;
        ul.append(li);
      });
      histBox.append(ul);

      const actBox = document.createElement('section');
      actBox.className = 'nb-box nb-actions-box';
      actBox.innerHTML = `<h3>${acted ? 'Done for today' : 'One thing to do today'}</h3>`;

      if (acted) {
        const done = document.createElement('p');
        done.className = 'nb-done';
        done.textContent = id in this.pendingReply
          ? `Your silly letter is on its way to ${k.title}. ${k.ruler} will reply tomorrow morning!`
          : `You already sent word to ${k.title} today. Come back tomorrow!`;
        actBox.append(done);
      } else if (this.subPanel === 'present') {
        actBox.append(this.buildPresentPicker(id));
      } else if (this.subPanel === 'letter') {
        actBox.append(this.buildLetterPicker(id));
      } else {
        const grid = document.createElement('div');
        grid.className = 'nb-actions';

        // 1. Send a present
        grid.append(this.actionButton('Send a present', `Likes ${k.favourite} best`, false, () => {
          sound.play('button');
          this.subPanel = 'present';
          this.renderWindow();
        }));

        // 2. Propose a trade
        grid.append(this.actionButton('Propose a trade', isCartOut ? 'The royal cart is out until tomorrow.' : trade.line, !canTrade, () => {
          if (!kingdom.pay(trade.give, MORNING_WINDOW)) return;
          kingdom.give(trade.get, MORNING_WINDOW);
          this.actedOn[id] = kingdom.day;
          this.tradedOn = kingdom.day;
          this.shiftFriendship(id, 1);
          const giveStr = Object.entries(trade.give).map(([key, amt]) => `${amt} ${key}`).join('');
          const getStr = Object.entries(trade.get).map(([key, amt]) => `${amt} ${key}`).join('');
          this.addHistory(id, `Traded ${giveStr} for ${getStr} with ${k.title}.`);
          this.bustLine = `A fair bargain, Your Majesty! Enjoy the ${k.specialty}!`;
          this.bustTalkLeft = 1.8;
          sound.play('accept', { volume: 0.45 });
          sound.say(k.voice.voice, 'happy', 0.1, k.voice.tone);
          this.renderWindow();
        }));

        // 3. Write a silly letter
        grid.append(this.actionButton('Write a silly letter', isMessengerOut ? 'The messenger is out until tomorrow.' : 'Choose a line; reply arrives tomorrow', isMessengerOut, () => {
          sound.play('button');
          this.subPanel = 'letter';
          this.renderWindow();
        }));

        // 4. Declare a pillow war
        const warHint = this.canDeclareWar() ? '40 seconds of feathers! Loser makes breakfast.' : `Rest the pillows (${countOf(this.warCooldownLeft(), 'day')} left)`;
        grid.append(this.actionButton('Declare a pillow war!', warHint, !canWar, () => {
          sound.play('fanfare', { volume: 0.4 });
          this.startPillowWar(id);
        }, 'is-war'));

        actBox.append(grid);
      }

      side.append(histBox, actBox);
      layout.append(hero, side);
      this.window.body.append(layout);
      this.window.foot.replaceChildren();
      this.paintBust();
    }

    actionButton(title, subtitle, disabled, onClick, extra = '') {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `deal nb-action ${extra} ${disabled ? 'is-poor' : ''}`;
      btn.disabled = disabled;
      btn.innerHTML = `<span class="deal-face nb-action-face"><b></b><span></span></span>`;
      btn.querySelector('b').textContent = title;
      btn.querySelector('span span').textContent = subtitle;
      btn.addEventListener('click', onClick);
      return btn;
    }

    buildPresentPicker(id) {
      const k = KINGDOMS[id];
      const wrap = document.createElement('div');
      wrap.className = 'nb-sub';
      const choices = [
        { key: 'gold', amount: 5, label: '5 gold' },
        { key: 'bread', amount: 6, label: '6 bread' },
        { key: 'wood', amount: 4, label: '4 wood' },
      ];
      choices.forEach(({ key, amount, label }) => {
        const isFav = key === k.favourite;
        const can = kingdom.canPay({ [key]: amount });
        const btn = this.actionButton(
          `Gift ${label}`,
          isFav ? `Favourite! (+2 hearts)` : `Kind gift (+1 heart)`,
          !can,
          () => {
            if (!kingdom.pay({ [key]: amount }, MORNING_WINDOW)) return;
            this.actedOn[id] = kingdom.day;
            this.shiftFriendship(id, isFav ? 2 : 1);
            this.addHistory(id, `Sent ${label} as a present to ${k.ruler}.`);
            this.bustLine = isFav ? k.presentReply.fav : k.presentReply.plain;
            this.bustTalkLeft = 1.9;
            this.subPanel = null;
            sound.play('heart', { volume: 0.45 });
            sound.say(k.voice.voice, 'happy', 0.08, k.voice.tone);
            this.renderWindow();
          },
        );
        wrap.append(btn);
      });
      const back = document.createElement('button');
      back.type = 'button';
      back.className = 'answer nb-back';
      back.innerHTML = '<span class="face">Back</span>';
      back.addEventListener('click', () => {
        sound.play('button');
        this.subPanel = null;
        this.renderWindow();
      });
      wrap.append(back);
      return wrap;
    }

    buildLetterPicker(id) {
      const k = KINGDOMS[id];
      const wrap = document.createElement('div');
      wrap.className = 'nb-sub';
      k.sillyLetters.forEach(({ text }, idx) => {
        const btn = this.actionButton(`"${text}"`, 'Reply arrives tomorrow morning', false, () => {
          this.actedOn[id] = kingdom.day;
          this.pendingReply[id] = idx;
          this.lastLetterDay[id] = 0; // so the next letter comes from here
          this.addHistory(id, `Wrote to ${k.title}: "${text}"`);
          this.bustLine = 'Aha! My messenger will bring my answer in the morning!';
          this.bustTalkLeft = 1.6;
          this.subPanel = null;
          sound.play('scroll', { volume: 0.45 });
          sound.say(k.voice.voice, 'ask', 0.08, k.voice.tone);
          this.renderWindow();
        });
        wrap.append(btn);
      });
      const back = document.createElement('button');
      back.type = 'button';
      back.className = 'answer nb-back';
      back.innerHTML = '<span class="face">Back</span>';
      back.addEventListener('click', () => {
        sound.play('button');
        this.subPanel = null;
        this.renderWindow();
      });
      wrap.append(back);
      return wrap;
    }

    buildMeterIcons(score) {
      const span = document.createElement('span');
      span.className = 'nb-icons';
      if (score < 0) {
        for (let i = 0; i < Math.abs(score); i += 1) {
          const img = document.createElement('img');
          img.src = METER_IMGS.cloud;
          img.alt = '';
          span.append(img);
        }
        return span;
      }
      for (let i = 1; i <= 5; i += 1) {
        const img = document.createElement('img');
        img.src = i <= score ? (score === 5 ? METER_IMGS.heartGold : METER_IMGS.heart) : METER_IMGS.heartEmpty;
        img.alt = '';
        span.append(img);
      }
      return span;
    }

    paintBust() {
      if (!this.openId || !this.bustCanvas) return;
      const eyesClosed = !wantsLessMotion.matches && (this.time % 4.6 < 0.14);
      const mouthOpen = !wantsLessMotion.matches && this.bustTalkLeft > 0 && Math.floor(this.time * 8) % 2 === 0;
      const mood = moodOf(this.friendship[this.openId]);
      const key = `${this.openId}:${eyesClosed}:${mouthOpen}:${mood}`;
      if (key === this.bustFrameKey) return;
      this.bustFrameKey = key;
      const layer = drawRulerBustLayer(this.openId, { eyesClosed, mouthOpen, mood });
      const ctx = this.bustCanvas.getContext('2d');
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, this.bustCanvas.width, this.bustCanvas.height);
      ctx.drawImage(layer.canvas, 0, 0, this.bustCanvas.width, this.bustCanvas.height);
    }

    // ---- frame updates & drawing in the hall and on the map
    update(delta) {
      this.time += delta;
      if (this.bustTalkLeft > 0) this.bustTalkLeft = Math.max(0, this.bustTalkLeft - delta);
      if (this.window?.isOpen) this.paintBust();

      // Update the quick seal button while a neighbour letter or ruler is speaking
      const hallId = this.currentHallNeighbour();
      if (hallId && !this.isKnown) {
        this.isKnown = true;
        kingdom.places?.announce('New on the map: The neighbours!');
      }
      if (this.quickButton) {
        const show = Boolean(hallId) && !document.querySelector('dialog[open]');
        this.quickButton.hidden = !show;
        if (show) {
          this.quickButton.querySelector('.seal-text').textContent = `Court of ${KINGDOMS[hallId].title}`;
        }
      }
    }

    // Best friends' flags hang cleanly under the hall ceiling beam.
    drawOnWall(painter) {
      const wave = wantsLessMotion.matches ? 0 : Math.floor(this.time * 1.8) % 2;
      NEIGHBOUR_IDS.forEach((id) => {
        if (this.friendship[id] < 5) return;
        const { x } = HALL_FLAGS[id];
        painter.stamp(this.flagLayers[id][wave], x - 6, 10);
      });
    }

    // Cross neighbours' moles peek up near the floor corner on prank days.
    drawBehindPeople(painter) {
      if (!kingdom.game || this.moleDay !== kingdom.game.day) return;
      const peek = wantsLessMotion.matches ? 1 : (this.time % 5 < 2.2 ? 1 : 0);
      painter.stamp(this.moleLayers[peek], 188, 66);
    }

    // Tiny crisp pixel hearts or thunder clouds in clear sky beside/above each castle on the neighbours map side.
    drawOnMap(picture, sideName) {
      if (sideName !== 'neighbours') return;
      const places = { hills: [28, 3], snow: [110, 4], isle: [151, 13], marsh: [42, 35] };
      const miniHeart = ['.r.r.', 'rRrRr', '.rrr.', '..r..'];
      const miniCloud = ['.sss.', 'sSSss', '.sss.', '..y..'];
      NEIGHBOUR_IDS.forEach((id) => {
        const score = this.friendship[id];
        if (score === 0) return;
        const [cx, topY] = places[id];
        const isPos = score > 0;
        const count = Math.abs(score);
        const step = 6;
        const startX = clamp(Math.round(cx - (count * step) / 2), 2, MAP_SIZE.width - count * step - 2);
        const colors = isPos
          ? (score === 5 ? { r: P.gold[3], R: P.gold[4] } : { r: P.red[2], R: P.red[4] })
          : { s: P.stone[1], S: P.stone[3], y: P.gold[4] };
        const rows = isPos ? miniHeart : miniCloud;
        for (let i = 0; i < count; i += 1) {
          const sx = startX + i * step;
          // thin outline shadow behind each heart/cloud so it pops on bright snow & sky
          picture.rect(sx, topY, 5, 4, 'rgba(29, 18, 48, 0.25)');
          picture.map(rows, colors, sx, topY);
        }
      });
    }

    // ---- saving
    pack() {
      return {
        isKnown: this.isKnown,
        friendship: { ...this.friendship },
        step: { ...this.step },
        ended: { ...this.ended },
        actedOn: { ...this.actedOn },
        lastLetterDay: { ...this.lastLetterDay },
        lastVisitDay: { ...this.lastVisitDay },
        visitCount: { ...this.visitCount },
        lastGiftDay: { ...this.lastGiftDay },
        lastPrankDay: { ...this.lastPrankDay },
        prankCount: { ...this.prankCount },
        lastWarDay: this.lastWarDay,
        warsWon: this.warsWon,
        warsPlayed: this.warsPlayed,
        moleDay: this.moleDay,
        tradedOn: this.tradedOn,
        pendingReply: { ...this.pendingReply },
        history: Object.fromEntries(NEIGHBOUR_IDS.map((id) => [id, [...this.history[id]]])),
        activeOpponent: this.activeOpponent,
      };
    }

    unpack(saved) {
      this.isKnown = saved.isKnown;
      this.friendship = { ...saved.friendship };
      this.step = { ...saved.step };
      this.ended = { ...saved.ended };
      this.actedOn = { ...saved.actedOn };
      this.lastLetterDay = { ...saved.lastLetterDay };
      this.lastVisitDay = { ...saved.lastVisitDay };
      this.visitCount = { ...saved.visitCount };
      this.lastGiftDay = { ...saved.lastGiftDay };
      this.lastPrankDay = { ...saved.lastPrankDay };
      this.prankCount = { ...saved.prankCount };
      this.lastWarDay = saved.lastWarDay;
      this.warsWon = saved.warsWon;
      this.warsPlayed = saved.warsPlayed;
      this.moleDay = saved.moleDay;
      this.tradedOn = saved.tradedOn;
      this.pendingReply = { ...saved.pendingReply };
      this.history = Object.fromEntries(NEIGHBOUR_IDS.map((id) => [id, [...saved.history[id]]]));
      this.activeOpponent = saved.activeOpponent || 'hills';
    }
  }

  const neighbours = kingdom.add('neighbours', new Neighbours());
  SPECIALS.letter = {
    from: 6,
    every: 2,
    get isUrgent() { return !neighbours.isKnown; },
    next: (present, day) => neighbours.nextSpecial(present, day),
    requestOf: (code) => neighbours.requestOf(code),
  };
}
