// The odd ones the owner asked for by name.
{
  const everyRow = (layer, rows, colors, left, top) => layer.map(rows, colors, left, top, false);
  const stepOf = (pose) => ({ stand: 0, stride: 1, pass: -1 }[pose.legs] || 0);

  // ---- a goldfish in a bowl on a little cart
  const BOWL = [
    '...OOOOOOOOOO...', '..WwwwwwwwwwwW..', '.WBBBBBBBBBBBBw.', 'WBBBBBBBBBBBBBBw', 'WBBBBBBBBBBBBBBw', 'WBBBBBBBBBBBBBBw',
    'WBBBBBBBBBBBBBBw', 'WBBBBBBBBBBBBBBw', 'WbBBBBBBBBBBBBbw', '.WbbBBBBBBBBbbw.', '..WbbbbbbbbbbW..', '...wwwwwwwwww...',
  ];
  const FISH = ['....LL....', 'l...LGGg..', 'LL.LGGGGg.', '.LLGGGGEGg', 'LL.GGGGGGg', 'l...gGGg..', '....gg....'];
  function goldfish(layer, pose) {
    const blue = PALETTE.blue;
    const teal = PALETTE.teal;
    const wood = PALETTE.wood;
    const orange = PALETTE.orange;
    everyRow(layer, BOWL, { O: '#ffffff', W: '#ffffff', w: teal[4], B: blue[4], b: blue[3] }, 16, 29);
    const fishColors = { L: PALETTE.gold[3], l: PALETTE.gold[4], G: orange[3], g: orange[2], E: pose.eyesClosed ? orange[2] : OUTLINE };
    everyRow(layer, FISH, fishColors, 19 + stepOf(pose), 32);
    layer.rect(18, 32, 1, 3, '#ffffff');
    layer.rect(14, 41, 20, 3, wood[3]);
    layer.rect(14, 41, 20, 1, wood[4]);
    layer.rect(14, 43, 20, 1, wood[2]);
    [16, 27].forEach((x) => {
      layer.rect(x + 1, 44, 3, 5, wood[1]);
      layer.rect(x, 45, 5, 3, wood[1]);
      layer.rect(x + 2, 46, 1, 1, PALETTE.gold[3]);
    });
  }
  addCharacter('special', {
    name: 'Goldie the Wish Fish', look: { animal: goldfish },
    quest: { words: 'Blub! I grant wishes, but I need fresh water. May I have a small wooden bucket?', thanks: 'Blub blub! Look under your throne. That was a big wish.', sorry: 'Blub... there goes your wish.', change: { gold: 250, wood: -5 } },
  });

  // ---- a tall blue keeper of the old forest: branches for antlers, a cloud of white hair, a cloak of leaves
  function forestKeeper(layer, pose) {
    const blue = PALETTE.blue;
    const leaf = PALETTE.leaf;
    const wood = PALETTE.wood;
    const left = 18;
    const top = 19;
    const base = personColors({ hair: 'white', top: 'leaf' }, pose);
    const colors = { ...base, H: '#ffffff', h: PALETTE.white[2], S: blue[4], s: blue[3], m: pose.mouthOpen ? '#7a1f2e' : blue[2] };
    const head = [...HEAD_ROWS];
    if (pose.eyesClosed) head[5] = head[5].replaceAll('E', 'S');
    if (pose.smiling) Object.assign(head, SMILE_ROWS);
    const step = stepOf(pose);
    layer.rect(left + 2 - step, 45, 3, 5, blue[3]); // bare blue feet
    layer.rect(left + 7 + step, 45, 3, 5, blue[2]);
    layer.rect(left + 1 - step, 48, 4, 2, blue[3]);
    layer.rect(left + 7 + step, 48, 4, 2, blue[2]);
    const cloakRows = [[1, 10], [0, 12], [-1, 14], [-2, 16], [-2, 16]];
    cloakRows.forEach(([x, width], row) => { // five layers of leaves, each with a ragged lower edge
      const y = top + 10 + row * 3;
      layer.rect(left + x, y, width, 3, leaf[row % 2 === 0 ? 2 : 3]);
      layer.rect(left + x, y, 3, 3, leaf[row % 2 === 0 ? 3 : 4]);
      for (let tip = x + 1; tip < x + width - 1; tip += 4) layer.rect(left + tip, y + 3, 2, 1, leaf[row % 2 === 0 ? 2 : 3]);
    });
    layer.rect(left + 11, top + 15, 3, 3, blue[3]); // a hand with an acorn
    layer.rect(left + 12, top + 12, 3, 3, PALETTE.orange[2]);
    layer.rect(left + 12, top + 11, 3, 1, wood[1]);
    layer.rect(left - 2, top + 1, 4, 9, PALETTE.white[2]); // the cloud of hair
    layer.rect(left - 2, top + 1, 3, 8, '#ffffff');
    layer.rect(left + 10, top + 1, 3, 7, PALETTE.white[2]);
    everyRow(layer, head, colors, left, top);
    [[2, -1], [9, 1]].forEach(([x, side]) => { // antlers made of branches
      layer.rect(left + x, top - 7, 2, 8, wood[side < 0 ? 3 : 2]);
      layer.rect(left + x + side * 3, top - 5, 3, 2, wood[side < 0 ? 3 : 2]);
      layer.rect(left + x + side * 4, top - 8, 2, 4, wood[side < 0 ? 3 : 2]);
      layer.rect(left + x, top - 9, 3, 2, leaf[3]);
    });
  }
  addCharacter('special', {
    name: 'Azura of the Woods', look: { animal: forestKeeper },
    quest: { words: 'Small king, the oldest tree is humming again. For a little of your gold the axes go home. Will you pay?', thanks: 'The tree will hum your name tonight.', sorry: 'Then I will hum to it, one last time.', change: { gold: -40 }, changeIfRefused: { wood: 15 } },
  });

  // ---- a dwarf who is mostly beard
  HATS.specialHorns = (brush) => {
    const steel = PALETTE.stone;
    brush(1, -2, 10, 6, steel[3]);
    brush(3, -3, 6, 1, steel[3]);
    brush(3, -2, 3, 2, steel[4]);
    brush(9, -1, 2, 5, steel[2]);
    brush(1, 3, 10, 1, PALETTE.gold[2]);
    [[-3, 0, 4, 2], [-4, -4, 2, 5], [11, 0, 4, 2], [14, -4, 2, 5]].forEach(([x, y, width, height]) => brush(x, y, width, height, PALETTE.plaster[4]));
  };
  ITEMS.specialMug = (layer, x, y, side) => {
    const left = side > 0 ? x : x - 6;
    const handle = side > 0 ? left + 6 : left - 2;
    layer.rect(handle, y - 3, 2, 4, PALETTE.wood[2]);
    layer.rect(left, y - 5, 6, 8, PALETTE.wood[3]);
    layer.rect(left, y - 2, 6, 1, PALETTE.stone[3]);
    layer.rect(left - 1, y - 7, 8, 3, '#ffffff');
  };
  const greatBeard = (brush, pose) => {
    const orange = PALETTE.orange;
    brush(1, 7, 11, 5, orange[3]);
    brush(0, 9, 13, 4, orange[3]);
    brush(1, 13, 11, 2, orange[2]);
    brush(3, 15, 7, 2, orange[2]);
    brush(5, 17, 3, 1, orange[1]);
    brush(3, 10, 1, 4, orange[2]);
    brush(8, 10, 1, 4, orange[2]);
    brush(5, 6, 4, 2, PALETTE.skin[2]);
    if (pose.mouthOpen) brush(5, 9, 3, 1, '#7a1f2e');
  };
  addCharacter('special', {
    name: 'Bomli Beardfoot',
    look: { build: 'child', hair: 'orange', top: 'blue', legs: 'black', hat: 'specialHorns', face: greatBeard, item: 'specialMug' },
    quest: { words: 'I dug a tunnel and came out under your throne! It glitters further left. May I have twelve logs?', thanks: 'Ha! If the floor shakes, just lift your feet.', sorry: 'Fine. Then who fills in the hole?', change: { gold: 150, wood: -12 }, changeIfRefused: { wood: -5 } },
  });

  // ---- an octopus
  const OCTOPUS = [
    '........LLLLLL........', '......LLLPPPPPPp......', '.....LLPPPPPPPPPp.....', '.....LPPPPPPPPPPp.....', '....LLPPPPPPPPPPPp....', '....LPPPPPPPPPPPPp....',
    '....LPPPPWWPPWWPPp....', '....LPPPPWEPPWEPPp....', '....LPPPPWEPPWEPPp....', '....LPPrPPPPPPPPrp....', '.....PPPPPmmmPPPp.....', '.....LPPPPPPPPPPp.....',
    '...LLPPPPPPPPPPPPpp...', '..LPPPPpPPPpPPPpPPpp..', '.LPPp.PPp.PPp.PPp.PPp.', 'LPPp.LPP..PPp..PPp.PPp', 'PPp..PPp..PPp..PPp..Pp', 'PPp..PPp..PPp..PPp..Pp',
  ];
  const OCTOPUS_FEET = {
    stand: ['.PPp.PPp..PPp..PPp.PPp', '..PP..PPp.PPPp..PPPPp.'],
    stride: ['PPp.PPp...PPp...PPp.Pp', 'PP..PPp...PPPp..PPPpPP'],
    pass: ['.PPp..PPp.PPp.PPp.PPp.', '..PPp.PP..PPp.PPp.PP..'],
  };
  function octopus(layer, pose) {
    const pink = PALETTE.pink;
    const purple = PALETTE.purple;
    const colors = { L: purple[4], P: purple[3], p: purple[2], W: '#ffffff', E: OUTLINE, r: pink[3], m: pose.mouthOpen ? '#7a1f2e' : purple[1] };
    if (pose.eyesClosed) Object.assign(colors, { W: purple[3], E: purple[1] });
    const feet = OCTOPUS_FEET[pose.legs] || OCTOPUS_FEET.stand;
    everyRow(layer, [...OCTOPUS, ...feet], colors, 13, 30);
  }
  addCharacter('special', {
    name: 'Professor Inky', look: { animal: octopus },
    quest: { words: 'It is so chilly at night, and I have eight cold hands! Eight mittens are forty gold. May I?', thanks: 'Eight warm handshakes for you!', sorry: 'Then I shall sit on them, all eight.', change: { gold: -40 } },
  });

  // ---- a pure black shape with no details at all, who talks complete nonsense
  function blackShape(layer, pose) {
    const black = '#000000';
    const legs = TROUSER_ROWS[pose.legs] || TROUSER_ROWS.stand;
    const drop = bodyDropOf(pose);
    const solid = (rows) => rows.map((row) => row.replace(/[^.]/g, 'X'));
    everyRow(layer, solid(legs), { X: black }, 18, 50 - legs.length);
    everyRow(layer, solid(TORSO_ROWS), { X: black }, 18, 36 + drop);
    everyRow(layer, solid(HEAD_ROWS), { X: black }, 18, 26 + headDropOf(pose));
  }
  addCharacter('special', {
    id: 'black-shape', name: '???', look: { animal: blackShape },
    quest: { words: '月魚豆腐!山山茶、七龍雨傘?門門門… 猫雲餅!', thanks: '餅餅!雨魚月!', sorry: '傘… 豆腐… 門。', change: { gold: 40 } },
  });
}
