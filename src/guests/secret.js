// The twelve secret guests: extraordinary visitors drawn with the game's own squares, PALETTE and outlined().
// Loaded right after guests/seasons.js; secrets.js connects their triggers, visits, riddles and rare presents.
const SECRET_ART = (() => {
  const P = PALETTE;
  const WHITE = '#ffffff';
  const MOUTH = '#7a1f2e';
  const brushOf = (layer) => (x, y, width, height, color) => layer.rect(x, y, width, height, color);

  const INK = {
    k: OUTLINE, W: WHITE, w: P.white[2], v: P.white[1],
    r: P.red[3], R: P.red[2], Q: P.red[1], q: P.red[4],
    o: P.orange[3], O: P.orange[2], 0: P.orange[4],
    y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1],
    p: P.pink[3], P: P.pink[2],
    b: P.blue[3], B: P.blue[2], c: P.blue[4], C: P.blue[1],
    n: P.wood[4], N: P.wood[3], m: P.wood[2], M: P.wood[1],
    t: P.teal[2], T: P.teal[3], h: P.teal[1], H: P.teal[4],
    l: P.leaf[3], L: P.leaf[2], j: P.leaf[1], J: P.leaf[4],
    s: P.stone[3], S: P.stone[2], z: P.stone[4], x: P.stone[1],
    a: P.plaster[4], A: P.plaster[3], d: P.plaster[2], D: P.plaster[1],
    u: P.purple[3], U: P.purple[2], V: P.purple[1], I: P.purple[0],
    K: P.black[1], Z: P.black[2], X: P.black[0],
    e: P.green[3], E: P.green[2], f: P.green[1], F: P.green[4],
  };

  const paint = (brush, rows, left, top, own = {}) => brushRows(brush, rows, { ...INK, ...own }, left, top);
  const stepOf = ({ legs }) => ({ stride: 1, push: 1, pass: -1, reach: -1 }[legs] || 0);

  // Shaded ellipse in clean flat ramp bands, lit from top left.
  const ball = (brush, centerX, centerY, radiusX, radiusY, ramp, bias = 0) => {
    for (let y = Math.floor(centerY - radiusY); y <= centerY + radiusY; y += 1) {
      for (let x = Math.floor(centerX - radiusX); x <= centerX + radiusX; x += 1) {
        const nx = (x + 0.5 - centerX) / radiusX;
        const ny = (y + 0.5 - centerY) / radiusY;
        const distance = nx * nx + ny * ny;
        if (distance > 1) continue;
        const brightness = 0.44 - nx * 0.28 - ny * 0.36 + Math.sqrt(1 - distance) * 0.28 + bias;
        brush(x, y, 1, 1, ramp[clamp(Math.floor(brightness * ramp.length), 1, 4)]);
      }
    }
  };

  // ---- 1. Vesper of the Night Sky (a guest made of midnight sky, twinkling stars, crescent moon face)
  const drawVesper = (layer, pose) => {
    const brush = brushOf(layer);
    const sway = stepOf(pose);
    // Flowing starry cloak hem that drifts along the floor.
    const cloak = [
      '.......IIVVV.......',
      '.....IIVVVVUU......',
      '....IVVVVVVVUU.....',
      '...IVVVCCCCVVUU....',
      '...IVVCCCCCCVUU....',
      '..IVVCCCCCCCCVUU...',
      '..IVVCCXXXXCCVUU...',
      '..IVVCCXXXXCCVUU...',
      '..IVVCCXXXXCCVUU...',
      '..IVVCCCCCCCCVUU...',
      '...IVVVCCCCVVUU....',
      '...IVVVVVVVVVUU....',
      '..IIVVVCCVVVVVUU...',
      '..IVVVCCCCVVVVVUU..',
      '.IIVVVCCCCVVVVVUUU.',
      '.IVVVVVVVVVVVVVVUU.',
      '.IVVVVVVVVVVVVVVUU.',
      'IIVVVVVCCCCVVVVVUU.',
      'IVVVVVCCCCCCVVVVVUU',
      'IVVVVVVVVVVVVVVVVUU',
      'IVVVVVVVVVVVVVVVVUU',
      'IVVVVCCCCCCCCVVVVUU',
      'IVVVVVVVVVVVVVVVVUU',
      '.IIVVVVVVVVVVVVVUU.',
      '..IIVVV..VVVV..UU..',
      '...IIV....VV...U...',
    ];
    paint(brush, cloak, 14 + (sway > 0 ? 1 : 0), 22);
    // Glowing crescent moon face nestled inside the deep hood.
    brush(19, 26, 9, 8, P.black[0]);
    const moon = pose.eyesClosed ? [
      '..YYY..',
      '.YYyy..',
      'YYy....',
      'YYy....',
      '.YYyy..',
      '..YYY..',
    ] : [
      '..YYY..',
      '.YYyy..',
      'YYy.W..',
      'YYy....',
      '.YYyy..',
      '..YYY..',
    ];
    paint(brush, moon, 20, 27);
    if (pose.mouthOpen) brush(23, 31, 2, 1, P.gold[4]);
    if (pose.smiling) brush(22, 31, 2, 1, WHITE);
    // Crisp golden & white constellations pinned across the cloak (deterministic positions).
    const stars = [
      [18, 36, WHITE], [26, 35, P.gold[4]], [22, 39, P.gold[3]], [29, 41, WHITE],
      [17, 43, P.gold[4]], [24, 44, P.blue[4]], [20, 46, WHITE], [28, 46, P.gold[3]],
      [19, 25, P.gold[4]], [27, 25, WHITE],
    ];
    stars.forEach(([x, y, col]) => brush(x + (sway > 0 ? 1 : 0), y, 1, 1, col));
    // A tiny drifting comet lantern held out on the right side.
    paint(brush, [
      '..Y..',
      '.YWY.',
      'YWWWY',
      '.YWY.',
      '..y..',
    ], 33, 35 - Math.abs(sway));
    brush(30, 37, 3, 1, P.gold[3]);
    // Starry trail dots on the floor at y = 49.
    brush(15, 49, 17, 1, P.purple[0]);
    brush(18, 49, 2, 1, P.gold[3]);
    brush(26, 49, 2, 1, P.blue[3]);
  };
  LOWER_FEET['vesper-of-the-night-sky'] = 47;

  // ---- 2. Your Own Shadow (the king's own shadow stood up off the floor)
  const drawKingShadow = (layer, pose) => {
    const brush = brushOf(layer);
    const step = stepOf(pose);
    // Flat shadow puddle at the base on y = 48..49.
    brush(13, 48, 22, 2, P.black[0]);
    brush(16, 47, 16, 1, P.black[1]);
    // Shadow boots stepping out of the puddle.
    brush(19 - step, 43, 3, 6, P.black[1]);
    brush(25 + step, 43, 3, 6, P.black[1]);
    // Royal shadow robe & cape silhouette matching the king's wide shoulders.
    paint(brush, [
      '...ZZKKKKKKII...',
      '..ZZKKKKKKKKII..',
      '.ZZKKKKKKKKKKII.',
      '.ZKKKKKKKKKKKKI.',
      'ZZKKKKKKKKKKKKII',
      'ZKKKKKKKKKKKKKKI',
      'ZKKKKKKKKKKKKKKI',
      '.ZKKKKKKKKKKKKI.',
      '.ZZKKKKKKKKKKII.',
      '..ZKKKKKKKKKKI..',
      '..ZKKKKKKKKKKI..',
      '..ZZKKKKKKKKII..',
    ], 16, 33);
    // Shadow beard & head silhouette.
    paint(brush, [
      '..ZZKKKKKKII..',
      '.ZZKKKKKKKKII.',
      '.ZKKKKKKKKKKI.',
      '.ZKKKKKKKKKKI.',
      '.ZKKKKKKKKKKI.',
      '..ZKKKKKKKKI..',
      '..ZKKKKKKKKI..',
      '...ZKKKKKKI...',
      '....ZKKKKI....',
    ], 17, 25);
    // Crooked shadow crown perched on top, outlined with twilight purple highlight.
    paint(brush, [
      '.u....uu....u.',
      '.uK..uKKu..Ku.',
      '.uKKuKKKKuKKu.',
      '.uKKKKKKKKKKu.',
      '..UUUUUUUUUU..',
    ], 17, 20);
    // Glowing pale-gold pinprick eyes and talking glint.
    if (!pose.eyesClosed) {
      brush(22, 29, 2, 1, P.gold[4]);
      brush(26, 29, 2, 1, P.gold[4]);
    } else {
      brush(22, 29, 2, 1, P.purple[2]);
      brush(26, 29, 2, 1, P.purple[2]);
    }
    if (pose.mouthOpen) brush(24, 31, 3, 2, P.gold[3]);
    else if (pose.smiling) brush(23, 31, 4, 1, P.gold[4]);
    // Tiny shadow-sceptre held politely forward.
    brush(33, 31, 2, 11, P.black[1]);
    brush(32, 29, 4, 3, P.purple[2]);
    brush(33, 30, 2, 1, P.gold[4]);
  };
  LOWER_FEET['your-own-shadow'] = 47;

  // ---- 3. Cushion the Elder (somebody very small sitting on a grand velvet cushion)
  const drawCushionElder = (layer, pose) => {
    const brush = brushOf(layer);
    const bounce = pose.legs === 'stride' ? -1 : 0;
    // Four tiny wooden claw feet holding up the cushion on y = 48..49.
    brush(14, 48, 3, 2, P.gold[2]);
    brush(31, 48, 3, 2, P.gold[2]);
    // Plush royal crimson velvet cushion stays grounded while the tiny elder bobs on top.
    paint(brush, [
      '....qqrrrrrrrrrRR....',
      '..qqrrrrrrrrrrrrRRR..',
      '.qrrrrrrRRRRrrrrrrRR.',
      'qrrrrrrRRRRRRrrrrrrRQ',
      'rrrrrrrrrrrrrrrrrrrrQ',
      'gYYYYYYYYYYYYYYYYYYYg',
      'RRRRRRRRRRRRRRRRRRRRQ',
      '.RRRRRRRRRRRRRRRRRRQ.',
      '..QQQQQQQQQQQQQQQQQ..',
    ], 13, 40);
    // Four dangling golden tassels at the cushion corners.
    paint(brush, ['yY', 'yg', 'gG'], 11, 44);
    paint(brush, ['Yy', 'gy', 'Gg'], 34, 44);
    // The VERY SMALL elder perched cross-legged in the centre of the cushion!
    // Tiny royal teal robe & white beard.
    paint(brush, [
      '...TTTTtt...',
      '..TTtTTttt..',
      '..TTtTTttt..',
      '.TTTTttTTTT.',
      '.TTTtWWtTTT.',
    ], 18, 35 + bounce);
    // Tiny head with gold spectacles, warm pink cheeks and miniature velvet cap.
    paint(brush, [
      '....rrRR....',
      '...rqrrRR...',
      '..YYYYYYYY..',
      '..WSSSSSSw..',
      '..SgESgESw..',
      '..SSsSSsSS..',
      '...WWmmWW...',
      '....WWWW....',
    ], 19, 27 + bounce, {
      S: P.skin[3], s: P.pink[3], g: P.gold[3],
      E: pose.eyesClosed ? P.skin[3] : OUTLINE,
      m: pose.mouthOpen ? MOUTH : (pose.smiling ? P.red[3] : P.skin[1]),
    });
    // Miniature golden sceptre held upright in tiny right hand!
    brush(30, 30 + bounce, 1, 8, P.gold[3]);
    brush(29, 28 + bounce, 3, 3, P.gold[4]);
    brush(30, 29 + bounce, 1, 1, P.red[3]);
  };
  LOWER_FEET['cushion-the-elder'] = 47;

  // ---- 4. Dandelion Nod (a jubilant dandelion-puff sprite in an emerald leaf cape)
  const drawDandelion = (layer, pose) => {
    const brush = brushOf(layer);
    const step = stepOf(pose);
    // Delicate green stem legs with tiny leaf slippers touching y = 49.
    brush(21 - step, 42, 2, 7, P.leaf[2]);
    brush(25 + step, 42, 2, 7, P.leaf[2]);
    brush(19 - step, 48, 4, 2, P.leaf[3]);
    brush(25 + step, 48, 4, 2, P.leaf[3]);
    // Emerald scalloped leaf cloak.
    paint(brush, [
      '....JJllllLL....',
      '...JlllllllLL...',
      '..JlllleelllLL..',
      '.JlllleeeelllLL.',
      '.JllleeeeeellLL.',
      '..JllleeeellLL..',
      '...Jl..ll..LL...',
    ], 16, 36);
    // Big round sunlit dandelion-fluff head!
    ball(brush, 24, 28, 8.5, 8, P.white, 0.14);
    // Golden fluffy crown & floating seeds around the puff.
    const tufts = [
      [18, 19], [23, 18], [28, 19], [32, 23], [15, 24], [32, 30], [16, 31],
    ];
    tufts.forEach(([x, y]) => {
      brush(x, y, 2, 2, P.gold[4]);
      brush(x, y, 1, 1, WHITE);
    });
    // Cheerful face tucked right into the soft fluff.
    if (!pose.eyesClosed) {
      brush(22, 27, 1, 2, OUTLINE);
      brush(27, 27, 1, 2, OUTLINE);
    } else {
      brush(21, 28, 2, 1, OUTLINE);
      brush(27, 28, 2, 1, OUTLINE);
    }
    brush(20, 29, 2, 1, P.pink[3]);
    brush(28, 29, 2, 1, P.pink[3]);
    if (pose.mouthOpen) brush(24, 30, 3, 2, MOUTH);
    else brush(23, 30, 4, 1, pose.smiling ? P.red[3] : P.gold[2]);
    // One stray dandelion seed floating beside her hand.
    brush(34, 25, 1, 4, P.white[2]);
    brush(33, 24, 3, 1, WHITE);
    brush(34, 29, 1, 2, P.gold[2]);
  };
  LOWER_FEET['dandelion-nod'] = 46;

  // ---- 5. Saffron Loafcrown (a jolly warm-crust brioche bread spirit with butter crown)
  const drawSaffronLoaf = (layer, pose) => {
    const brush = brushOf(layer);
    const step = stepOf(pose);
    // Short toasted-crust boots on y = 48..49.
    brush(18 - step, 46, 4, 4, P.wood[2]);
    brush(25 + step, 46, 4, 4, P.wood[2]);
    brush(18 - step, 49, 5, 1, P.wood[1]);
    brush(25 + step, 49, 5, 1, P.wood[1]);
    // Plump golden-orange braided loaf body.
    ball(brush, 23.5, 37, 10, 9.5, P.orange, 0.08);
    // Warm cream braid score-lines across the loaf belly.
    brush(17, 37, 4, 1, P.plaster[4]);
    brush(21, 39, 5, 1, P.plaster[4]);
    brush(26, 37, 4, 1, P.plaster[4]);
    // Poppy-seed freckles and rosy oven cheeks.
    [[17, 32], [29, 31], [19, 34], [28, 35]].forEach(([x, y]) => brush(x, y, 1, 1, P.brown[0]));
    brush(19, 35, 2, 1, P.red[4]);
    brush(27, 35, 2, 1, P.red[4]);
    // Expressive eyes & mouth.
    if (!pose.eyesClosed) {
      brush(21, 33, 1, 2, OUTLINE);
      brush(26, 33, 1, 2, OUTLINE);
    } else {
      brush(21, 34, 2, 1, OUTLINE);
      brush(26, 34, 2, 1, OUTLINE);
    }
    if (pose.mouthOpen) brush(23, 36, 3, 2, MOUTH);
    else if (pose.smiling) brush(22, 36, 4, 1, P.red[2]);
    else brush(23, 36, 2, 1, P.wood[1]);
    // Melting golden butter-pat crown perched on top!
    paint(brush, [
      '..Y..YY..Y..',
      '..YYYYYYYY..',
      '.YYYYyyyyyy.',
      '..YY..Y..y..',
    ], 18, 24);
    // Soft white steam curls rising above the fresh loaf.
    paint(brush, ['.W..W.', 'W..W..', '.W..W.'], 21, 18);
    // Small wooden bread-peel held at the side.
    brush(34, 33, 2, 12, P.wood[3]);
    brush(33, 31, 4, 3, P.wood[4]);
  };
  LOWER_FEET['saffron-loafcrown'] = 46;

  // ---- 6. Mote of the Pantry (wee cupboard spirit in a copper thimble hat with lantern & empty bowl)
  const drawPantryMote = (layer, pose) => {
    const brush = brushOf(layer);
    const step = stepOf(pose);
    // Tiny dust-slipper feet on y = 48..49.
    brush(20 - step, 47, 3, 3, P.warm[2]);
    brush(25 + step, 47, 3, 3, P.warm[2]);
    // Cozy patched cobweb-cream cloak.
    paint(brush, [
      '...aaaaaaAA...',
      '..aaAAAAaAAA..',
      '.aaAAAddAAAAd.',
      '.aAAAdddAAAAd.',
      '.aAAAAAAAAAAd.',
      '.aAAAtttAAAAd.',
      '..aAAtttAAAd..',
      '..aaAAAAAAdd..',
      '...dddddddd...',
    ], 17, 39);
    // Round little face peeking under the huge thimble hat.
    ball(brush, 24, 35, 5, 4.5, P.plaster, 0.12);
    if (!pose.eyesClosed) {
      brush(22, 34, 1, 2, OUTLINE);
      brush(26, 34, 1, 2, OUTLINE);
    } else {
      brush(22, 35, 2, 1, OUTLINE);
      brush(26, 35, 2, 1, OUTLINE);
    }
    if (pose.mouthOpen) brush(24, 37, 2, 1, MOUTH);
    else if (pose.smiling) brush(23, 37, 3, 1, P.wood[2]);
    // Giant gleaming copper thimble hat with dimple dots!
    paint(brush, [
      '...0000oo...',
      '..00o0o0oo..',
      '.00oo0oo0oO.',
      '.0o0o0o0oOO.',
      '.0oo0o0ooOO.',
      '00o0o0o0ooOO',
      '00ooooooooOO',
      'gggggggggggg',
    ], 18, 25);
    // Glowing brass crumb-lantern held forward on the right!
    paint(brush, [
      '..gG..',
      '.gYYg.',
      'gYWWYg',
      'gYWWYg',
      '.gYYg.',
      '..GG..',
    ], 31, 37 - Math.abs(step));
    brush(29, 39, 3, 1, P.wood[2]);
    // Empty wooden bowl tucked on the left arm.
    paint(brush, ['nnnnnn', '.NNNN.', '..mm..'], 11, 41);
  };
  LOWER_FEET['mote-of-the-pantry'] = 47;

  // ---- 7. Soleman Deepstep (sea-cobbler dressed in a giant sea-boot, holding a matching pair)
  const drawSoleman = (layer, pose) => {
    const brush = brushOf(layer);
    const step = stepOf(pose);
    // Giant sturdy sea-boot coat standing on y = 49 (toe pointing right!).
    paint(brush, [
      '..nnnnnnnnmm..',
      '..nNNNNNNNmm..',
      '..nNNNNNNNmm..',
      '..nNnnnnNNmm..',
      '..nNNNNNNNmm..',
      '..nNNNNNNNmm..',
      '..nNNNNNNNmm..',
      '..nNNNNNNNNnm.',
      '..nNNNNNNNNNNm',
      '..nNNNNNNNNNNm',
      '..mMMMMMMMMMMm',
      '.MMMMMMMMMMMMM',
    ], 15 + step, 38);
    // Green barnacles and brass buckle on the giant boot coat.
    brush(22 + step, 41, 3, 2, P.gold[3]);
    brush(23 + step, 41, 1, 2, P.gold[4]);
    brush(18 + step, 45, 2, 2, P.teal[3]);
    brush(26 + step, 46, 2, 1, P.leaf[3]);
    // Jolly weathered sailor head with white beard.
    const headLook = { skin: 'tan', hair: 'white', beard: 'white', top: 'blue', legs: 'brown' };
    drawCastHead(layer, headLook, pose, castColors(headLook, pose), 18, 28, false);
    // Tiny ship-wheel & coral hat on top!
    paint(brush, [
      '....n..n....',
      '..n.nNNn.n..',
      '...nNYYNn...',
      '..nNYYYYNn..',
      '...nNYYNn...',
      '..nnnnnnnn..',
    ], 18, 22);
    // Matching pair of dripping sea-boots dangling from his right hand with seaweed laces!
    paint(brush, [
      '..ll..',
      '.l..l.',
      'nn..nn',
      'NNm.NNm',
      'MMM.MMM',
    ], 31, 36 - Math.abs(step));
  };
  LOWER_FEET['soleman-deepstep'] = 47;

  // ---- 8. Atlas Stride (clockwork compass traveller with folded-map cloak and winged boots)
  const drawAtlas = (layer, pose) => {
    const brush = brushOf(layer);
    const step = stepOf(pose);
    // Winged boots on y = 45..49.
    brush(19 - step, 44, 3, 6, P.wood[2]);
    brush(25 + step, 44, 3, 6, P.wood[2]);
    paint(brush, ['WW.', 'wWW'], 16 - step, 46);
    paint(brush, ['.WW', 'WWw'], 28 + step, 46);
    // Folded parchment map cloak with hills, blue river, and dotted red trail!
    paint(brush, [
      '..aaallllaaaa..',
      '.aaalllllaaaca.',
      '.aaaraaaaacbba.',
      '.aaaaraaacbbba.',
      '.aaallaaacbbba.',
      '.aalllaarccbaa.',
      '.aallaaaraaaaa.',
      '..aaaraaaaalla.',
      '..dddraaaadddd.',
    ], 16, 35);
    // Gleaming brass compass-rose head!
    ball(brush, 23.5, 27, 6.5, 6.5, P.gold, 0.08);
    ball(brush, 23.5, 27, 4.8, 4.8, P.plaster, 0.25);
    // Cardinal N/S/E/W ticks and clear compass needle beside friendly eyes.
    brush(23, 22, 2, 1, P.red[2]);
    brush(23, 31, 2, 1, P.blue[2]);
    brush(19, 27, 1, 1, OUTLINE);
    brush(28, 27, 1, 1, OUTLINE);
    if (!pose.eyesClosed) {
      brush(21, 26, 1, 2, OUTLINE);
      brush(26, 26, 1, 2, OUTLINE);
    } else {
      brush(21, 27, 2, 1, OUTLINE);
      brush(25, 27, 2, 1, OUTLINE);
    }
    // Red-and-blue diamond compass pointer in the centre.
    brush(23, 24, 2, 2, P.red[3]);
    brush(23, 28, 2, pose.mouthOpen ? 2 : 1, P.blue[3]);
    // Brass compass ring perched at the top like a watch loop.
    paint(brush, ['.YY.', 'Y..Y', '.gg.'], 22, 18);
  };
  LOWER_FEET['atlas-stride'] = 46;

  // ---- 9..12: Four extraordinary humanoid secret guests using drawCastPerson + bespoke hats, fronts & items!

  // 9. Baroness Naught (collector of 10 No's: crescent crimson bonnet + giant red NO wax stamp)
  HATS.secretNoBonnet = (brush) => {
    paint(brush, [
      '..QQrrrrrrQQ..',
      '.QrrrYYYYrrrQ.',
      'QrrRYWWWWYRrrQ',
      'QrrRYYYYYYRrrQ',
      '.QrrrrrrrrrrQ.',
      '..QQQQQQQQQQ..',
    ], -1, -5);
  };
  ITEMS.secretNoStamp = rowsItem(12, 6, INK, [
    '..gYYg..',
    '.gYYYYg.',
    '..gYYg..',
    '...NN...',
    '...NN...',
    '..nnnn..',
    '.QrrrrQ.',
    'QrrWWrrQ',
    'QrWrrWrQ',
    'QrrWWrrQ',
    '.QQQQQQ.',
  ]);

  // 10. Caspian Sevenfold (77 gold: towering stack of 7 gleaming gold rings + brass balance scale)
  HATS.secretSevenCrown = (brush) => {
    paint(brush, [
      '..gYYYYYYg..',
      '...gGGGGg...',
      '..gYYYYYYg..',
      '...gGGGGg...',
      '..gYYYYYYg..',
      '...gGGGGg...',
      '.gYYYYYYYYg.',
    ], 0, -6);
  };
  ITEMS.secretScale = rowsItem(12, 6, INK, [
    '....Y....',
    '.YYYYYYY.',
    '.y..Y..y.',
    'y...Y...y',
    'ggg.Y.ggg',
    '.g..Y..g.',
    '....Y....',
    '...gYg...',
  ]);

  // 11. Perrin Bounce (5 seat changes in a day: upside-down wooden footstool hat + coiled brass spring)
  HATS.secretStoolHat = (brush) => {
    paint(brush, [
      '.nn......nn.',
      '.nN......nN.',
      '.nN..YY..nN.',
      'nnnnnnnnnnnn',
      'nNNNNNNNNNNm',
      '.mmmmmmmmmm.',
    ], 0, -5);
  };
  ITEMS.secretSpring = rowsItem(12, 8, INK, [
    '.YYYYY.',
    'Y....g.',
    '.YYYY..',
    'g....Y.',
    '.YYYYY.',
    'Y....g.',
    '.ggggg.',
  ]);

  // 12. Jubilee Hundred (100th visitor: tall festive banner hat with stars + brass herald trumpet)
  HATS.secretJubileeHat = (brush) => {
    paint(brush, [
      'Y....r....Y.',
      '..rRRRRRRr..',
      '.rRYYYYYYRr.',
      '.rRYrYYrYRr.',
      '.rRYYYYYYRr.',
      'gYYYYYYYYYYg',
    ], 0, -5);
  };
  ITEMS.secretTrumpet = rowsItem(12, 9, INK, [
    '.......YY',
    '......YYg',
    'YYYYYYYYg',
    'ggggggYYg',
    '..rRr..YY',
    '..rYr....',
    '...r.....',
  ]);

  const LOOKS = {
    'nope-collector': {
      id: 'baroness-naught',
      skin: 'pale', hair: 'black', top: 'red', skirt: true,
      hat: 'secretNoBonnet', item: 'secretNoStamp',
      face(brush) {
        // Stern arched brow & gold monocle with chain.
        brush(3, 3, 3, 1, OUTLINE);
        brush(7, 3, 3, 1, OUTLINE);
        brush(7, 4, 3, 1, P.gold[3]);
        brush(9, 5, 1, 2, P.gold[3]);
        brush(7, 7, 3, 1, P.gold[3]);
        brush(10, 7, 1, 2, P.gold[2]);
      },
      front(brush) {
        // Cream lace collar & gold wax brooch.
        brush(3, 10, 6, 2, WHITE);
        brush(5, 11, 2, 2, P.gold[3]);
      },
    },
    'yes-chorus': { id: 'dandelion-nod', animal: drawDandelion },
    'bored-shadow': { id: 'your-own-shadow', animal: drawKingShadow },
    'seventy-seven': {
      id: 'caspian-sevenfold',
      skin: 'tan', hair: 'white', top: 'teal', legs: 'gold', beard: 'white',
      hat: 'secretSevenCrown', item: 'secretScale',
      face(brush) {
        brush(4, 4, 3, 1, P.gold[3]);
        brush(8, 4, 2, 1, P.gold[3]);
        brush(4, 7, 3, 1, P.gold[3]);
        brush(8, 7, 2, 1, P.gold[3]);
      },
      front(brush) {
        // Seven neat gold buttons down the coat.
        [11, 13, 15, 17].forEach((y) => brush(5, y, 2, 1, P.gold[4]));
      },
    },
    'loyal-seat': { id: 'cushion-the-elder', animal: drawCushionElder },
    'fidget-seat': {
      id: 'perrin-bounce',
      skin: 'light', hair: 'orange', top: 'blue', legs: 'brown', apron: true, apronColor: 'plaster',
      hat: 'secretStoolHat', item: 'secretSpring',
      front(brush) {
        // White fluff peeking from his apron pocket and shiny brass boot springs.
        brush(5, 14, 3, 2, WHITE);
        brush(3, 21, 3, 1, P.gold[4]);
        brush(7, 21, 3, 1, P.gold[4]);
      },
    },
    'empty-pockets': { id: 'mote-of-the-pantry', animal: drawPantryMote },
    'hundred-loaves': { id: 'saffron-loafcrown', animal: drawSaffronLoaf },
    'two-boots': { id: 'soleman-deepstep', animal: drawSoleman },
    'midnight-guest': { id: 'vesper-of-the-night-sky', animal: drawVesper },
    'grand-tour': { id: 'atlas-stride', animal: drawAtlas },
    'hundredth-guest': {
      id: 'jubilee-hundred',
      skin: 'brown', hair: 'black', style: 'curly', top: 'red', skirt: true,
      hat: 'secretJubileeHat', item: 'secretTrumpet',
      front(brush) {
        // Bright golden celebration sash across the chest.
        brush(3, 11, 2, 2, P.gold[4]);
        brush(5, 13, 2, 2, P.gold[4]);
        brush(7, 15, 2, 2, P.gold[4]);
      },
    },
  };

  return { LOOKS };
})();
