// The drawings of the things on the shelves, with the dark shapes of those that nobody has brought yet.
const TROPHY_SIZE = { width: 22, height: 20, floor: 18 }; // floor: the first row under the thing
const TROPHY_SHAPE_COLOR = '#4b3a58'; // as in the book of faces

const TROPHY_INKS = {
  k: OUTLINE, d: PALETTE.stone[1], s: PALETTE.stone[2], D: PALETTE.stone[3], S: PALETTE.stone[4],
  w: PALETTE.white[2], W: PALETTE.white[4], v: PALETTE.white[1], q: PALETTE.plaster[2], p: PALETTE.plaster[3], P: PALETTE.plaster[4],
  u: PALETTE.wood[1], t: PALETTE.wood[2], T: PALETTE.wood[3], U: PALETTE.wood[4],
  r: PALETTE.red[1], c: PALETTE.red[2], R: PALETTE.red[3], o: PALETTE.orange[2], O: PALETTE.orange[3], f: PALETTE.orange[4],
  e: PALETTE.gold[1], g: PALETTE.gold[2], G: PALETTE.gold[3], y: PALETTE.gold[4],
  n: PALETTE.blue[2], N: PALETTE.blue[3], m: PALETTE.blue[4], h: PALETTE.green[2], i: PALETTE.leaf[2], I: PALETTE.leaf[3], L: PALETTE.leaf[4],
  C: PALETTE.skin[3], x: PALETTE.rose[3], X: PALETTE.rose[4],
};

const TROPHY_ROWS = {
  honey: ['..tTTTTTt...', '..tUUUUTt...', '...yGGGg....', '..yGGGGGg...', '.yGyGGGGGg..', '.yGyGGGGGg..', '.PPPPWWPPP..', '.PPkGkGPPP..', '.PPPPPPPPP..', '.yGGGGGGGg..', '..ggggggg...'],
  pumpkin: ['.....II.....', '....iiI.....', '..ooOOOOoo..', '.oOOfOOfOOo.', 'oOOfOOOfOOOo', 'oOOfOOOfOOOo', 'oOOfOOOfOOOo', 'oOOoOOOoOOOo', '.ooOOOOOOoo.', '..oooooooo..'],
  cheese: ['.....yyyyy..', '...yyyyyyyy.', '..yyGyyGyyyy', '.yyyyyyGyyyG', 'yyyyGGyyyyGG', 'GGGGGGGGGGGG', 'GGgGGGGGgGGG', 'GGGGgGGGGGGG', 'GGGgGGGGGGgG', 'gggggggggggg'],
  key: ['..yyyyy.......', '.yG...Gg......', 'yG.....Gg.....', 'yG.....GyyyyyG', 'yG.....GgGGgGg', '.yG...Gg.Gg.Gg', '..ggggg..Gg.g.'],
  mug: ['..WWWWW.....', '.WWWWWWW....', 'WWwwwwwWW...', '.yTTTTTTy...', '.TUUUUuTTgg.', '.TUUUUuTT.g.', '.gggggggggg.', '.TUUUUuTT.g.', '.TUUUUuTTgg.', '.tuuuuuut...', '..uuuuuu....'],
  egg: ['....PPP.....', '...PWWPP....', '..PWWPPPq...', '..PWPPPPq...', '.PPPPPPPPq..', '.PPPPPPPqq..', '.PPPPPPPqq..', '..PPPPPqq...', '...qqqqq....'],
  painting: ['yyyyyyyyyyyy', 'yGggggggggGy', 'yGnnnnnnnnGy', 'yGnnCCCCCnGy', 'yGnnCkCkCnGy', 'yGnnCCCCCnGy', 'yGnRRRRRRnGy', 'yGnRrrrrRnGy', 'yGnRrrrrRnGy', 'yGggggggggGy', 'yeeeeeeeeeey'],
  spoon: ['.........SSS..', '........SWWSS.', '........SWSSD.', '........SSSSD.', '.......DSSDD..', '......SDDD....', '.....SD.......', '....SD........', '...SD.........', '.SSD..........', '.DD...........'],
  helmet: ['.....RR.....', '....RRRr....', '....RRr.....', '...SSSSDD...', '..SWSSSSDD..', '.SWSSSdSSDD.', '.SWSSSsdSDD.', '.kkkkkkkkkD.', '.SSSkSkSkSD.', '.SWSkSkSkSD.', '..SSSSSSDD..', '..ssssssss..'],
  flower: ['....RRxR....', '...RxxRRR...', '...RRRRrR...', '....rRRr....', '.....II.....', '..II.II.II..', '...IIIIII...', '.....II.....', '...ttttTt...', '....tttT....', '....ttTT....'],
  chest: ['..yyyyyyyy..', '.yTTTTTTTTy.', 'yTttttttttTy', 'yyyyyyyyyyyy', 'yTttGkkGttTy', 'yTttGyyGttTy', 'yTtttGGtttTy', 'yuuuuuuuuuuy', '.eeeeeeeeee.'],
  slippers: ['..WWWW.k.WWWW..', '.WxxxxWkWxxxxW.', '.WxxxxWkWxxxxW.', '.WxXXxWkWxXXxW.', '.WWWWWWkWWWWWW.', 'WWWWWWWkWWWWWWW', 'WWwWWWwkWWwWWWw', 'WWWWwWWkWWWWwWW', '.wwwwwwkwwwwww.'],
  house: ['.....rr.uu..', '....rRRruu..', '...rRRRRr...', '..rRRRRRRr..', '.rRRRRRRRRr.', '..pppppppp..', '..pNNpTTpp..', '..pNNpTupp..', '..ppppTTpp..', '..uuuuuuuu..'],
  fish: ['......nn....', '..n.nnNNnn..', '.nNnNmmNNNn.', 'nNNNmmNNkNNn', '.nNNNNNNNNn.', '..n.WWWWww..', '.....nnnn...', 'TTTTTTTTTTTT', 'tuuuuuuuuuut'],
  daisy: ['...W........', '...WW.......', '....GGG.....', '....GGGW....', '.....I......', '.....I.I....', '.....III....', '...mmImmm...', '....mIWm....', '...mNNNNn...', '...mNNNNn...', '....nnnn....'],
  bun: ['....y.y.y...', '...yyyyyyy..', '..ooOOOOoo..', '.oOOfOOfOOo.', 'oOOkOOOkOOOo', 'oOOOoOOoOOOo', 'oOOOoooOOOOo', '.oOOOOOOOOo.', '..oooooooo..'],
  map: ['TT..........', 'TppppppppppT', 'TpPpppppPpPT', 'TppRpppppPpT', 'TpppRppRRppT', 'TppppRRppRpT', 'TpppppppRppT', 'TpqppppqqpqT', 'TTqqqqqqqqTT'],
  star: ['......yy......', '......yy......', '.....yWWy.....', '.....yWWy.....', 'yyyyyyWWyyyyyG', '.GyyyyWyyyyyG.', '...GyyyyyyG...', '...GyyyyyyG...', '...yyyG.yyy...', '..yyG.....yG..', '..G........G..'],
  pot: ['.....y......', '....yGg.....', '...yGGGg....', '..yGyyGGgg..', '.yGGGGGGg.g.', 'yyGGGGGGg.g.', '.yGGGGGGgg..', '..yGGGGg....', '...gggg.....', '..yGGGGg....'],
  sock: ['....RRRRRR..', '....WWWWWW..', '....nNNNNn..', '....nmNNNn..', '....RRRRRR..', '....nNNNNn..', '...nNNNNNn..', '.RRNNNNNNn..', 'RRRNNNNNn...', 'RRRNNNNn....', '.rrnnnn.....'],
  wheat: ['.yG..yG..yG.', 'yGyGyGyGyGyG', 'GyGyGyGyGyGy', '.GyGyGyGyGg.', '..GgGGgGGg..', '...RRRRRR...', '...gGGgGg...', '..gGgGGgGg..', '.gG.gG.gGgG.'],
  blanket: ['..WWW.WWW.WW..', '.WWWWWWWWWWWw.', '.WWvWWWvWWWww.', '.wwwwwwwwwwww.', '..vvvvvvvvvv..', '.WWWWWWWWWWWw.', '.WWWvWWWvWWww.', '.wwwwwwwwwwww.', '..vvvvvvvvvv..'],
  mushrooms: ['..RRR.......', '.RWRRR..RR..', 'RRRRWRRRWRR.', '..PPp.RRRRRR', '..PPp...Pp..', '..PPp...Pp..', '.ITTTTTTTTI.', '.TtuTTTutTT.', '.TtuTTTutTTI', '.TtuTTTutTT.', 'iTuuttuuttTi'],
  nest: ['....WW..W...', '...WPPWWPW..', '....PP..P...', '.tTttTttTtt.', 'tTttTttTttTt', 'utTuutTuutTu', '.uuttuuttuu.', '..uuuuuuuu..'],
  biscuit: ['...fffff.....', '..fOOOOO.....', '.fOOtOOOO....', '.fOOOOOO.....', 'fOOOOOtO.....', 'fOtOOOOOO....', 'fOOOOOOO.....', '.fOOtOOO.....', '.oOOOOOtO....', '..oOOOOO.....', '...ooooo.....'],
  fur: ['..W......W....', '..WW.WW.WW.W..', '.WWWWWWWWWWW..', '.WWwWWWWWWwWW.', 'WWWWWwWWWWWWW.', '.WWWWWWWwWWWWW', 'WWwWWWWWWWWwW.', '.wWWWwWWWwWww.', '..wwvwwwvwww..'],
};

const trophyDrawings = new Map(); // "<drawing> found" or "<drawing> missing" -> a layer, drawn once

function drawTrophy(name) {
  const rows = TROPHY_ROWS[name];
  const { width, height, floor } = TROPHY_SIZE;
  const widths = rows.map((row) => row.length);
  const wide = Math.max(...widths);
  const left = Math.floor((width - wide) / 2);
  const top = floor - rows.length;
  const layer = new PixelLayer(width, height);
  layer.outlined((part) => part.map(rows, TROPHY_INKS, left, top));
  return layer;
}

// Only its dark shape: it tells nothing about who brings it, or when.
function trophyShape(drawing) {
  const shape = new PixelLayer(drawing.width, drawing.height);
  const { context } = shape;
  shape.stamp(drawing);
  context.globalCompositeOperation = 'source-in';
  context.fillStyle = TROPHY_SHAPE_COLOR;
  context.fillRect(0, 0, shape.width, shape.height);
  return shape;
}

function trophyLayer({ drawing }, isFound) {
  const key = `${drawing} ${isFound ? 'found' : 'missing'}`;
  if (!trophyDrawings.has(key)) {
    const finished = drawTrophy(drawing);
    const layer = isFound ? finished : trophyShape(finished);
    trophyDrawings.set(key, layer);
  }
  return trophyDrawings.get(key);
}

function drawTrophyCushion(rampName) {
  const ramp = PALETTE[rampName];
  const { gold } = PALETTE;
  return outlinedThing(24, 8, (part) => {
    part.rect(4, 2, 16, 4, ramp[2]);
    part.rect(5, 1, 14, 2, ramp[3]);
    part.rect(4, 5, 16, 1, ramp[1]);
    [2, 20].forEach((x) => {
      part.rect(x, 3, 2, 3, gold[2]);
      part.dot(x, 3, gold[3]);
    });
  });
}

// ---- the royal seals behind their glass. The place of a missing one is a hollow in the velvet.
function drawSealHollow({ title }) {
  const seed = title.length; // as in drawSeal(), so the hollow has the shape of its seal
  const { width, height, x: middleX, y: middleY } = SEAL_SIZE;
  const { purple } = PALETTE;
  const layer = new PixelLayer(width, height);
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (!isInWax(x, y, seed)) continue;
      const isEdge = !isInWax(x, y, seed, 1.2);
      const isTopLeft = x + y < middleX + middleY;
      const edgeColor = isTopLeft ? purple[0] : purple[2];
      layer.dot(x, y, isEdge ? edgeColor : '#3a1a5a');
    }
  }
  return layer;
}

function sealLayer(seal, isEarned) {
  if (!isEarned) return drawSealHollow(seal);
  const layer = new PixelLayer(SEAL_SIZE.width, SEAL_SIZE.height);
  const canvas = drawSeal(seal);
  layer.stamp({ canvas });
  return layer;
}
