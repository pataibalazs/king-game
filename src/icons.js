// Icons built from the room's own squares and colours. Every drawer gets an empty layer; size is [width, height].
const ICON_BOX = { width: 28, height: 20 }; // every icon sits in the middle of the same box
const ICON_SCALE = 8; // icons are drawn large and shown smaller, so their squares stay even
const CROWN_MARK = ['o..oo..o', 'oo.oo.oo', 'oooooooo', 'oooooooo', '.oooooo.'];
const LOG_END = [
  '..lll..', '.lllll.', 'llmmmll', 'lmlllml', 'lmlmlml', 'lmlmlml',
  'lmlmlml', 'lmlllml', 'llmmmll', 'lllllll', '.lllll.', '..lll..',
];
const FARMER_LOOK = { hair: 'gold', top: 'blue', hat: 'straw' };
const LADY_LOOK = { hair: 'gold', top: 'purple' };
const GEAR_RADIUS = 8;
const GEAR_TEETH = 8;
const GEAR_HOLE = 2.6;

function drawCoin(part) {
  const { gold } = PALETTE;
  const radius = 8;
  for (let y = -radius; y < radius; y += 1) {
    for (let x = -radius; x < radius; x += 1) {
      const distance = Math.hypot(x + 0.5, y + 0.5);
      if (distance > radius) continue;
      const isRim = distance > radius - 1.3;
      const rimColor = x + y < -2 ? gold[4] : gold[2];
      const color = isRim ? rimColor : gold[3];
      part.dot(9 + x, 9 + y, color);
    }
  }
  part.map(CROWN_MARK, { o: gold[1] }, 5, 6);
}

function drawLoaf(part) {
  const light = PALETTE.gold[4];
  part.blob(10, 7.5, 9, 6.5, PALETTE.orange, 0.12);
  [5, 10, 15].forEach((x) => {
    part.rect(x, 3, 1, 3, light);
    part.rect(x - 1, 6, 1, 2, light);
  });
}

function drawLog(part) {
  const { wood } = PALETTE;
  part.rect(5, 1, 15, 12, wood[2]);
  part.rect(5, 1, 15, 2, wood[3]);
  part.rect(11, 5, 6, 1, wood[1]);
  part.rect(13, 9, 5, 1, wood[1]);
  part.map(LOG_END, { l: wood[4], m: wood[3] }, 1, 1);
}

function drawBust(part, look, left, top, flipped) {
  const pose = { ...STANDING, smiling: true };
  const colors = personColors(look, pose);
  const shoulders = TORSO_ROWS.slice(0, 5);
  part.map(shoulders, colors, left, top + 10, flipped);
  drawHead(part, look, pose, colors, left, top, flipped);
}

function drawGear(part) {
  const steel = PALETTE.stone;
  for (let y = -GEAR_RADIUS; y < GEAR_RADIUS; y += 1) {
    for (let x = -GEAR_RADIUS; x < GEAR_RADIUS; x += 1) {
      const distance = Math.hypot(x + 0.5, y + 0.5);
      const angle = Math.atan2(y + 0.5, x + 0.5);
      const isTooth = Math.cos(angle * GEAR_TEETH) > 0.05;
      const edge = isTooth ? GEAR_RADIUS : GEAR_RADIUS - 2.2;
      if (distance > edge || distance < GEAR_HOLE) continue;
      const light = -(x + y) / GEAR_RADIUS;
      const wantedTone = Math.round(3 + light * 0.9);
      const tone = clamp(wantedTone, 2, 4);
      part.dot(9 + x, 9 + y, steel[tone]);
    }
  }
}

// The mood of the town: a round face that smiles, looks straight ahead or is sad.
const FACE_ROWS = [
  '.....yyyyy......', '...yyyyyyyyy....', '..yyyyyyyyyyy...', '.yyyyyyyyyyyyy..', '.yyyxyyyyyxyygg.', 'yyyyxyyyyyxyyygg', 'yyyyxyyyyyxyyygg', 'yyyyyyyyyyyyyygg',
];
const FACE_CHIN = ['.yyyyyyyyyyyggg.', '..yyyyyyyyyggg..', '...yygggggggg...', '.....gggggg.....'];
const FACE_MOUTHS = {
  good: ['yrryyyyyyyyyrrgg', 'yrrxyyyyyyyxrrgg', 'yyyyxyyyyyxyyggg', '.yyyyxxxxxyyygg.'],
  fair: ['yyyyyyyyyyyyyygg', 'yyyyyyyyyyyyyygg', 'yyyyxxxxxxxyyggg', '.yyyyyyyyyyyygg.'],
  bad: ['yyyyyyyyyyyyyygg', 'yyyyyxxxxxyyyygg', 'yyyyxyyyyyxyyggg', '.yyxyyyyyyyxygg.'],
};
function drawFace(part, mood) {
  const { gold, orange, blue } = PALETTE;
  const ramp = { good: [gold[3], gold[2], gold[4]], fair: [gold[3], gold[2], gold[4]], bad: [blue[3], blue[2], blue[4]] }[mood];
  part.map([...FACE_ROWS, ...FACE_MOUTHS[mood], ...FACE_CHIN], { y: ramp[0], g: ramp[1], x: OUTLINE, r: orange[3] }, 1, 1);
  part.map(['.www', 'ww..', 'w...'], { w: ramp[2] }, 3, 3);
}

const SPEAKER_ROWS = ['....ll', '...lll', 'lllllm', 'lmmmmm', 'lmmmmm', 'lmmmmm', 'lmmmmm', 'lmmmmd', '...mmd', '....dd'];
const SOUND_WAVES = ['....l..', '.....l.', '.l....l', '..l...l', '..l...l', '..l...l', '..l...l', '.l....l', '.....l.', '....l..'];
const SOUND_CROSS = ['.......', '.......', '.l...l.', '..l.l..', '...l...', '...l...', '..l.l..', '.l...l.', '.......', '.......'];
const SOUND_VOICE = ['.......', '.lllll.', 'lllllll', 'l.l.l.l', 'lllllll', '.lllll.', '.ll....', '.l.....', '.......', '.......'];
function drawSpeaker(part, rows) {
  const steel = PALETTE.stone;
  const colors = { l: steel[4], m: steel[3], d: steel[2] };
  part.map(SPEAKER_ROWS, colors, 1, 1);
  part.map(rows, { l: steel[4] }, 8, 1);
}

// A sheet of paper with ticks and lines.
const LIST_ICON = ['ppppppppppP', 'pppppppppPP', 'pgppppppppp', 'gppllllllpp', 'ppppppppppp', 'pgppppppppp', 'gppllllllpp', 'ppppppppppp', 'prppppppppp', 'rppllllpppp', 'ppppppppppp', 'PPPPPPPPPPP'];

// Things that are not counted on the left edge: presents, see outcome.js, and what some guests of the castle bring.
const WORM_ICON = ['...lll.......ll.', '..lmmml.....lmXl', '.lmmmmml...lmmmm', '.mmd.mmml.lmmmd.', 'lmd...mmmlmmmd..', 'md.....dmmmmd...', 'd.......dddd....'];
const MOUSE_ICON = ['.........jj.....', '..lllll.jppjl...', '.lmmmmmmjjmmmm..', 'lmmmmmmmmmmXmmm.', 'mmmmmmmmmmmmmmmn', 'tmmmmmmmmmmmmm..', 't.dd.dd..dd.dd..', '.tttt...........'];
const ROLLING_PIN_ICON = ['....lllllllllll....', '....lgggggggggG....', 'WWWWlgggggggggGWWWW', 'wwwwgggggggggGGwwww', '....gggggggggGG....', '....GGGGGGGGGGG....'];
const AXE_ICON = [
  '..hh..ss....', '.shhssssw...', '.shhsssssw..', '.shhssssssw.', '.shhssssssw.', '.shhsssssw..', '.shhssssw...', '..hh..ss....', '..hH........', '..hH........', '..hH........', '..hH........', '..hH........', '..hH........',
];
const CARD_HEART = ['r.r', 'rrr', 'rrr', '.r.'];
const SACK_ICON = [
  '...b.......b...', '..bB..bbb..Bb..', '..B..bB.Bb..B..', '...b.B...B.b...', '....b.....b....', '....ppp.ppp....', '.....ppppp.....', '.....rrrrr.....', '....pppppqq....', '...ppppppppq...', '..ppppppppppq..', '..ppppppppppq..',
  '..ppppppppqqq..', '...qppppqqqq...', '....qqqqqqq....',
];
const SOCK_ICON = ['..wwwwww', '..rrrrrr', '..wwwwww', '..rrrrrr', '..wwwwwv', '..rrrrrq', '.wwwwwwv', 'rrrrrrrq', 'wwwwwwv.', '.rrrqq..'];
const GOOSE_ICON = ['..www......', '.wXwww.....', 'oowwww.....', '.oowww.....', '...www.....', '...www...ww', '...wwwwwwww', '..wwwwwwwww', '..wwwvvwwwv', '..vwwwwwwv.', '...vvvvvv..', '....o..o...', '...oo.oo...'];
const CHEESE_ICON = ['.......yyy...', '....yyyyyyyy.', '.yyyyyyyyyyyy', 'gggggggggggGG', 'gyggggoggggGG', 'ggggggggggoGG', 'googgggyggGGG', 'gggggGggggGG.', '.ggggggGGG...'];
const SPOON_ICON = ['.sss........', 'swwss.......', 'swssd.......', 'sssdd.......', '.sddsd......', '....dsd.....', '.....dsd....', '......dsd...', '.......dsd..', '........dss.', '.........ds.'];
const BOXES_ICON = ['cccccccccccc', 'cbbbbbbbbbbB', 'cb........bB', 'cb.gggggg.bB', 'cb.gr..rg.bB', 'cb.g.rr.g.bB', 'cb.g.rr.g.bB', 'cb.gggggg.bB', 'cbbbbbbbbbbB', 'cBBBBBBBBBBB'];
const SONG_ICON = ['....bbbbbbb', '....bbbbbbb', '....b.....b', '....b.....b', '....b.....b', '....b...bbb', '.bbbb..bbbb', 'bbbbb..bbb.', 'bbbb.......'];
const GUEST_LIST_ICON = ['PpppppppppppP', '.ppppppppppp.', '.phh..ppppp..', '.pss.lllllp..', '.ppppppppppp.', '.pgg.pppppp..', '.pss.llllpp..', '.ppppppppppp.', '.poo.pppppp..', '.pss.lllllp..', '.ppppppppppp.', 'PPPPPPPPPPPPP'];

const ICONS = {
  list: {
    size: [15, 16],
    draw: (layer) => layer.outlined((part) => part.map(LIST_ICON, { p: PALETTE.plaster[4], P: PALETTE.plaster[2], l: PALETTE.stone[1], g: PALETTE.green[2], r: PALETTE.red[3] }, 2, 2)),
  },
  gold: { size: [18, 18], draw: (layer) => layer.outlined(drawCoin) },
  bread: { size: [20, 15], draw: (layer) => layer.outlined(drawLoaf) },
  wood: { size: [21, 14], draw: (layer) => layer.outlined(drawLog) },
  people: {
    size: [24, 18],
    draw(layer) {
      layer.outlined((part) => drawBust(part, LADY_LOOK, 11, 1, true));
      layer.outlined((part) => drawBust(part, FARMER_LOOK, 1, 2, false));
    },
  },
  mood: { size: [18, 18], draw: (layer) => layer.outlined((part) => drawFace(part, 'good')) },
  moodFair: { size: [18, 18], draw: (layer) => layer.outlined((part) => drawFace(part, 'fair')) },
  moodBad: { size: [18, 18], draw: (layer) => layer.outlined((part) => drawFace(part, 'bad')) },
  gear: { size: [18, 18], draw: (layer) => layer.outlined(drawGear) },
  worm: { size: [18, 9], draw: (layer) => layer.outlined((part) => part.map(WORM_ICON, { l: PALETTE.pink[4], m: PALETTE.pink[3], d: PALETTE.pink[2], X: OUTLINE }, 1, 1)) },
  mouse: { size: [18, 10], draw: (layer) => layer.outlined((part) => part.map(MOUSE_ICON, { l: PALETTE.stone[4], m: PALETTE.stone[3], d: PALETTE.stone[2], j: PALETTE.stone[2], p: PALETTE.pink[3], n: PALETTE.pink[2], t: PALETTE.pink[2], X: OUTLINE }, 1, 1)) },
  rollingPin: { size: [21, 8], draw: (layer) => layer.outlined((part) => part.map(ROLLING_PIN_ICON, { l: PALETTE.gold[4], g: PALETTE.gold[3], G: PALETTE.gold[2], W: PALETTE.wood[4], w: PALETTE.wood[3] }, 1, 1)) },
  sharpAxe: { size: [14, 16], draw: (layer) => layer.outlined((part) => part.map(AXE_ICON, { h: PALETTE.wood[4], H: PALETTE.wood[3], s: PALETTE.stone[4], w: '#ffffff' }, 1, 1)) },
  cards: {
    size: [18, 17],
    draw(layer) {
      const card = (left, top, face, edge) => layer.outlined((part) => {
        part.rect(left, top, 9, 12, face);
        part.rect(left, top + 11, 9, 1, edge);
        part.rect(left + 8, top, 1, 12, edge);
      });
      card(8, 1, PALETTE.blue[2], PALETTE.blue[1]);
      layer.rect(10, 3, 5, 1, PALETTE.blue[4]);
      card(1, 4, PALETTE.white[4], PALETTE.white[2]);
      layer.map(CARD_HEART, { r: PALETTE.red[2] }, 4, 8);
      layer.dot(2, 5, PALETTE.red[2]);
    },
  },
  wind: { size: [17, 17], draw: (layer) => layer.outlined((part) => part.map(SACK_ICON, { p: PALETTE.plaster[3], q: PALETTE.plaster[1], r: PALETTE.red[2], b: PALETTE.blue[4], B: PALETTE.blue[3] }, 1, 1)) },
  guestList: {
    size: [15, 14],
    draw: (layer) => layer.outlined((part) => {
      part.rect(2, 2, 11, 10, PALETTE.plaster[4]);
      part.map(GUEST_LIST_ICON, { p: PALETTE.plaster[4], P: PALETTE.plaster[2], h: PALETTE.brown[2], g: PALETTE.gold[3], o: PALETTE.orange[2], s: PALETTE.skin[3], l: PALETTE.stone[1] }, 1, 1);
    }),
  },
  sock: { size: [10, 12], draw: (layer) => layer.outlined((part) => part.map(SOCK_ICON, { w: PALETTE.white[4], v: PALETTE.white[2], r: PALETTE.red[3], q: PALETTE.red[2] }, 1, 1)) },
  goose: { size: [13, 15], draw: (layer) => layer.outlined((part) => part.map(GOOSE_ICON, { w: PALETTE.white[4], v: PALETTE.white[2], o: PALETTE.orange[3], X: OUTLINE }, 1, 1)) },
  cheese: { size: [15, 11], draw: (layer) => layer.outlined((part) => part.map(CHEESE_ICON, { y: PALETTE.gold[4], g: PALETTE.gold[3], G: PALETTE.gold[2], o: PALETTE.gold[1] }, 1, 1)) },
  spoon: { size: [14, 13], draw: (layer) => layer.outlined((part) => part.map(SPOON_ICON, { s: PALETTE.stone[4], w: '#ffffff', d: PALETTE.stone[3] }, 1, 1)) },
  boxes: { size: [14, 12], draw: (layer) => layer.outlined((part) => part.map(BOXES_ICON, { c: PALETTE.wood[4], b: PALETTE.wood[3], B: PALETTE.wood[2], g: PALETTE.gold[3], r: PALETTE.red[2] }, 1, 1)) },
  song: { size: [13, 11], draw: (layer) => layer.outlined((part) => part.map(SONG_ICON, { b: PALETTE.purple[2] }, 1, 1)) },
  soundOn: { size: [16, 12], draw: (layer) => layer.outlined((part) => drawSpeaker(part, SOUND_WAVES)) },
  soundVoices: { size: [16, 12], draw: (layer) => layer.outlined((part) => drawSpeaker(part, SOUND_VOICE)) },
  soundOff: { size: [16, 12], draw: (layer) => layer.outlined((part) => drawSpeaker(part, SOUND_CROSS)) },
};

function pictureOf(layer) {
  const large = document.createElement('canvas');
  large.width = layer.width * ICON_SCALE;
  large.height = layer.height * ICON_SCALE;
  const context = large.getContext('2d');
  context.imageSmoothingEnabled = false;
  context.drawImage(layer.canvas, 0, 0, large.width, large.height);
  const address = large.toDataURL();
  return `<img src="${address}" alt="">`;
}

function drawIcon(name) {
  const { size, draw } = ICONS[name];
  const [width, height] = size;
  const layer = new PixelLayer(width, height);
  draw(layer);
  return layer;
}

const iconPictures = new Map(); // the same few are needed again and again
function iconPicture(name) {
  if (!iconPictures.has(name)) iconPictures.set(name, drawIconPicture(name));
  return iconPictures.get(name);
}

function drawIconPicture(name) {
  const icon = drawIcon(name);
  const box = new PixelLayer(ICON_BOX.width, ICON_BOX.height);
  const left = Math.floor((ICON_BOX.width - icon.width) / 2);
  const top = Math.floor((ICON_BOX.height - icon.height) / 2);
  box.stamp(icon, left, top);
  return pictureOf(box);
}

function gearPicture() {
  const gear = drawIcon('gear');
  return pictureOf(gear);
}

function soundPicture(name) {
  const speaker = drawIcon(name);
  const box = new PixelLayer(16, 16);
  box.stamp(speaker, 0, 2);
  return pictureOf(box);
}
