// The four seasons of the kingdom: 24 days a year, 6 days each (Spring, Summer, Autumn, Winter).
// Changes the view outside, the light on the hall walls, small hall signs, the map, seasonal guests,
// bonuses in the places, morning season cards, and four seasonal feasts on day 5 of every season.
const SEASONS = ['spring', 'summer', 'autumn', 'winter'];
const seasonOf = (day) => SEASONS[Math.floor((day - 1) / 6) % 4];
const seasonNow = () => seasonOf(kingdom.game?.day ?? 1);

{
  const P = PALETTE;
  const W = '#ffffff';
  const DAYS_PER_SEASON = 6;
  const FEAST_DAY = 5;
  const GAME_GOODS = { least: 5, most: 14 };
  const dayInSeasonOf = (day) => ((day - 1) % DAYS_PER_SEASON) + 1;
  const prevSeasonOf = (season) => SEASONS[(SEASONS.indexOf(season) + SEASONS.length - 1) % SEASONS.length];

  const SEASON_INFO = {
    spring: {
      title: 'Spring',
      line: 'Spring is here. Warm rain wakes the garden: richer harvests.',
      feastName: 'The Day of Wrong Hats',
      eveNews: 'Tomorrow is the Day of Wrong Hats! Hide your favourite hat.',
      feastSetup: 'Everybody wears a wrong hat today. The baker has your crown on his head! What do you do?',
      choices: [
        {
          label: 'Let the baker rule today',
          ends: [
            { chance: 60, change: { bread: 8, mood: 8 }, news: 'The baker was king for a day. His only law was: warm bread for everybody.' },
            { chance: 40, change: { gold: -60, mood: 4 }, news: 'The baker was king for a day. He bought himself a new oven with your gold.' },
          ],
        },
        {
          label: 'I want my crown back',
          ends: [
            { chance: 60, change: { gold: 40, mood: -4 }, news: 'You took your crown back from the baker. He cried a little. There was gold dust in his hat.' },
            { chance: 40, change: { bread: -4, mood: 3 }, news: 'You took your crown back from the baker. There was dough in it. Everybody laughed, and you did, too.' },
          ],
        },
      ],
    },
    summer: {
      title: 'Summer',
      line: 'Summer is here. Long evenings fill the inn: more new folk.',
      feastName: 'The Longest Breakfast',
      eveNews: 'Tomorrow is the Longest Breakfast! Long tables are going up.',
      feastSetup: 'One long table goes from your door to the river. But the bread is not that long. Who may sit down first?',
      choices: [
        {
          label: 'The poor people',
          ends: [
            { chance: 100, change: { bread: -7, mood: 11, people: 1 }, news: 'The poor people sat down first. They ate everything, and they sang until the evening.' },
          ],
        },
        {
          label: 'The rich people',
          ends: [
            { chance: 100, change: { gold: 110, mood: -6 }, news: 'The rich people sat down first, and they paid well. The others looked at empty plates.' },
          ],
        },
      ],
    },
    autumn: {
      title: 'Autumn',
      line: 'Autumn is here. The kitchen smells of apples: more rolls.',
      feastName: 'The Pumpkin Regatta',
      eveNews: 'Tomorrow is the Pumpkin Regatta! Giant pumpkins roll to the pond.',
      feastSetup: 'People row across the pond in big pumpkins today. There is one for you, too. It has a small hole. Do you row?',
      choices: [
        {
          label: 'I row!',
          ends: [
            { chance: 50, change: { gold: 90, mood: 7 }, news: 'You rowed in a pumpkin, and you won! The mayor had put a lot of gold on the goose.' },
            { chance: 50, change: { gold: -30, mood: 9 }, news: 'You rowed in a pumpkin, and you sank. The town has never laughed so much. The doctor sent a bill.' },
          ],
        },
        {
          label: 'I only watch',
          ends: [
            { chance: 50, change: { gold: 50, mood: -2 }, news: 'You only watched the pumpkins. You put some gold on the goose, and the goose won.' },
            { chance: 50, change: { wood: -4, mood: 2 }, news: 'You only watched the pumpkins. One of them rowed right into your bridge.' },
          ],
        },
      ],
    },
    winter: {
      title: 'Winter',
      line: 'Winter is here. Cold hands slow the forest, but ships earn more gold.',
      feastName: 'The Night of Lanterns',
      eveNews: 'Tomorrow is the Night of Lanterns! Every window gets a candle.',
      feastSetup: 'Tonight is the night of lights. We have oil for all the small windows, or for one big light on your tower. Which one?',
      choices: [
        {
          label: 'The small windows',
          ends: [
            { chance: 100, change: { people: 2, mood: 7, gold: -20 }, news: 'There was a light in every window. Two people who were lost in the dark found the town, and stay.' },
          ],
        },
        {
          label: 'The big light',
          ends: [
            { chance: 55, change: { gold: 130, mood: -2 }, news: 'The big light shone on your tower. A ship full of merchants saw it, and came to trade.' },
            { chance: 45, change: { gold: -90, mood: -3 }, news: 'The big light shone on your tower. Thieves could see very well where your chest stands.' },
          ],
        },
      ],
    },
  };

  // What comes of a feast shows in the evening. A choice can end in more than one way.
  function endOf({ ends }) {
    let left = Math.random() * 100;
    return ends.find(({ chance }) => { left -= chance; return left < 0; }) ?? ends.at(-1);
  }

  // ---- bonuses in the places
  bonuses.add('garden', 'Spring rain', (amount) => (seasonNow() === 'spring' ? Math.max(amount + 1, Math.round(amount * 1.35)) : amount));
  bonuses.add('inn', 'Long summer evenings', (amount) => (seasonNow() === 'summer' ? Math.ceil(amount * 1.25) : amount));
  bonuses.add('kitchen', 'Autumn apple harvest', (amount) => (seasonNow() === 'autumn' ? Math.ceil(amount * 1.25) : amount));
  bonuses.add('forest', 'Winter frost', (amount) => (seasonNow() === 'winter' ? Math.max(1, Math.floor(amount * 0.8)) : amount));
  bonuses.add('ships', 'Winter trade', (amount) => (seasonNow() === 'winter' ? amount * 1.25 : amount));

  // ---- Day of Wrong Hats pool (curated hats that work cleanly on every humanoid visitor)
  const WRONG_HATS = [
    { hat: 'baker' },
    { hat: 'pointed', capColor: 'purple', stars: true },
    { hat: 'horned' },
    { hat: 'captain' },
    { hat: 'straw' },
    { hat: 'helmet' },
    { hat: 'tall' },
    { hat: 'wreath' },
    { hat: 'turban', capColor: 'gold' },
    { hat: 'oilskin' },
    { hat: 'beret', capColor: 'red' },
    { hat: 'goggles' },
  ];

  function hashText(text) {
    let h = 2166136261;
    for (let i = 0; i < text.length; i += 1) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  // ---- drawing helpers (same tone and outline rules as keepsakes.js)
  const DECOR_TINT = 0.4;
  const SOFT_OUTLINE = mixColors(OUTLINE, '#624c7c', 0.6);
  const decorLayer = (width, height, draw) => {
    const layer = new PixelLayer(width, height);
    layer.outlined(draw, OUTLINE);
    swapColors(layer, [[OUTLINE, SOFT_OUTLINE]]);
    tintLayer(layer, DECOR_TINT);
    return layer;
  };
  const outsideLayer = (width, height, draw) => {
    const layer = new PixelLayer(width, height);
    draw(layer);
    tintLayer(layer, TINT.view);
    return layer;
  };
  const drawGlow = (radii, color, light) => {
    const layer = new PixelLayer(radii[0] * 2 + 1, radii[0] * 2 + 1);
    layer.context.fillStyle = `rgba(${color}, ${light})`;
    radii.forEach((radius) => {
      for (let y = -radius; y <= radius; y += 1) {
        const half = Math.round(Math.sqrt((radius + 0.4) ** 2 - y * y));
        layer.context.fillRect(radii[0] - half, radii[0] + y, half * 2 + 1, 1);
      }
    });
    return layer;
  };

  // ---- pixel emblems for the HUD button and cards (11x11)
  function buildSeasonIcon(season) {
    const layer = new PixelLayer(11, 11);
    layer.outlined((part) => {
      if (season === 'spring') {
        part.map([
          '...pp...',
          '..pWWp..',
          'ppWYYWpp',
          'pWWYYWWp',
          '.ppWWpp.',
          '..p..p..',
          '...ll...',
        ], { p: P.pink[3], W: P.pink[4], Y: P.gold[4], l: P.leaf[3] }, 1, 2);
      } else if (season === 'summer') {
        part.map([
          '....Y....',
          '.Y.YYY.Y.',
          '..YYYYY..',
          'YYYYgYYYY',
          '..YYYYY..',
          '.Y.YYY.Y.',
          '....Y....',
        ], { Y: P.gold[4], g: P.orange[3] }, 1, 2);
      } else if (season === 'autumn') {
        part.map([
          '...rr....',
          '..rYYr...',
          'rrYYYYrr.',
          '.rYooYr..',
          '..roor...',
          '...mm....',
          '...m.....',
        ], { r: P.red[3], Y: P.gold[3], o: P.orange[3], m: P.wood[2] }, 1, 2);
      } else {
        part.map([
          '...W.....',
          '.W.W.W...',
          '..cWc....',
          'WWcWcWW..',
          '..cWc....',
          '.W.W.W...',
          '...W.....',
        ], { W, c: P.blue[4] }, 2, 2);
      }
    }, OUTLINE);
    return layer.canvas.toDataURL();
  }

  // ---- seasonal light on the hall walls (stepped pixel shafts + soft wash, drawn once per season)
  function buildWallLightLayer(season) {
    const layer = new PixelLayer(VIEW.width, VIEW.height);
    const ctx = layer.context;
    const spec = {
      spring: { wash: 'rgba(255, 244, 224, 0.045)', beam: 'rgba(255, 246, 214, 0.085)', lean: 0.32, reach: 11 },
      summer: { wash: 'rgba(255, 242, 198, 0.035)', beam: 'rgba(255, 238, 174, 0.075)', lean: 0.24, reach: 10 },
      autumn: { wash: 'rgba(232, 148, 56, 0.075)', beam: 'rgba(248, 178, 76, 0.115)', lean: 0.46, reach: 13 },
      winter: { wash: 'rgba(136, 174, 236, 0.095)', beam: 'rgba(216, 233, 253, 0.09)', lean: 0.36, reach: 11 },
    }[season];
    ctx.fillStyle = spec.wash;
    ctx.fillRect(0, 10, VIEW.width, VIEW.height - 10);
    // Stepped sunlit patches falling from the four main windows across the floor and lower wall.
    WINDOWS.slice(0, 4).forEach((win) => {
      ctx.fillStyle = spec.beam;
      for (let y = win.base; y < VIEW.height - 8; y += 1) {
        const down = y - win.base;
        const shift = Math.round(down * spec.lean);
        const half = Math.max(4, Math.round(spec.reach - down * 0.08));
        ctx.fillRect(win.x - half - shift, y, half * 2, 1);
      }
    });
    return layer;
  }

  // ---- small seasonal signs in the hall (positioned cleanly at x = 98, visible on desktop & phone)
  function buildHallSigns() {
    const { blue, plaster, pink, leaf, wood, gold, red, orange, black, green, stone } = P;
    const INK = {
      W, b: blue[2], B: blue[3], c: blue[4], p: pink[3], P: pink[4], q: pink[2],
      l: leaf[3], L: leaf[4], z: leaf[2], t: wood[3], T: wood[4], u: wood[2], U: wood[1],
      y: gold[3], Y: gold[4], r: red[3], R: red[2], o: orange[3], O: orange[4], a: orange[2],
      k: black[1], K: black[2], s: stone[3], S: stone[4], g: green[2], G: green[3], f: plaster[4],
    };

    // Spring: ceramic blossom vase on a little wooden stand (13x18)
    const springVase = decorLayer(15, 20, (part) => {
      part.map([
        '....pW..Pp...',
        '..pWWp.PWpp..',
        '.ppWWl.lWWpp.',
        '...llpWpzll..',
        '....l.u.l....',
        '.....u.u.....',
        '....cBBBb....',
        '.....cBb.....',
        '....cBBBb....',
        '...cBWWBBb...',
        '...cBBBBBb...',
        '...cBWWBBb...',
        '....cBBBb....',
        '....bbbbb....',
        '..TTTTTTTTT..',
        '..ttttttttt..',
        '...u.....u...',
        '...u.....u...',
      ], INK, 1, 1);
    });

    // Summer: sunlit daisy & poppy wreath hung on the pillar (13x13)
    const summerWreath = decorLayer(15, 16, (part) => {
      part.map([
        '....zLLlz....',
        '..zLLlYLLlz..',
        '.zLrLlLlWLLz.',
        '.LLRll.lWWLz.',
        'zLLll...llLLz',
        'zLYll...llrLz',
        'zLLll...llRLz',
        '.LLWll.llLLz.',
        '.zLWWlllLYLz.',
        '..zLLlrLLlz..',
        '....zrRrz....',
        '....rR.Rr....',
        '...rR...Rr...',
      ], INK, 1, 1);
    });

    // Autumn: plump ribbed pumpkin with wheat stalks & fallen leaves (15x13)
    const autumnPumpkin = decorLayer(17, 15, (part) => {
      part.map([
        'Y.......z....Y.',
        '.Y.....zz...Y..',
        '.y..aooOoa..y..',
        '..yaOOoOOOa.y..',
        '..aoOOoOOoaa...',
        '..aoOOoOOoaa...',
        '..aoOOoOOoaa...',
        '..aoOOoOOoaa...',
        '...aooOoooaa...',
        '....aaaaaa.....',
        'rr..........YY.',
      ], INK, 1, 2);
    });

    // Winter: wrought-iron fire bowl (15x14) + two flame frames + holly wreath (15x15)
    const winterBowl = decorLayer(15, 13, (part) => {
      part.map([
        '..KKKKKKKKK..',
        '.KsssssssssK.',
        '.KkssssssskK.',
        '..KkkkkkkkK..',
        '...KkkkkkK...',
        '....KKKKK....',
        '...K..K..K...',
        '..K...K...K..',
        '..K...K...K..',
      ], INK, 1, 3);
    });
    const winterFlames = [
      [
        '....Y....',
        '...oYo...',
        '..rOYYo..',
        '.roYYYOo.',
        '.rOYYYYr.',
      ],
      [
        '.....Y...',
        '...oYY...',
        '..roYYo..',
        '.rOYYYOo.',
        '.rOYYYYr.',
      ],
    ].map((rows) => {
      const layer = new PixelLayer(11, 7);
      layer.map(rows, INK, 1, 1);
      return layer;
    });
    const winterWreath = decorLayer(15, 15, (part) => {
      part.map([
        '....gGGgg....',
        '..gGGGrGGGg..',
        '.gGGgGGGgGGg.',
        '.GGrg...gGGg.',
        'gGGg.....gGGg',
        'gGGg.....grGg',
        'gGGg.....gGGg',
        '.GGg.....gGGg',
        '.gGGgrGrgGGg.',
        '..gGGRRRGGg..',
        '....rR.Rr....',
        '...rR...Rr...',
      ], INK, 1, 1);
    });

    // Feast hall props (at x = 98, replacing or joining the seasonal sign on feast day!)
    // Spring feast: hat stand with mismatched hats
    const hatRack = decorLayer(15, 21, (part) => {
      part.map([
        '....pPPpp....',
        '...ppPPPpp...',
        '..ttttttttt..',
        '......t...YYY',
        '.....ttt.yYYy',
        '..rr..t..yyyy',
        '.rRRr.t......',
        '..rr..t......',
        '......t......',
        '......t......',
        '......t......',
        '......t......',
        '......t......',
        '......t......',
        '......t......',
        '.....ttt.....',
        '...ttttt.....',
        '..uuu...uuu..',
      ], INK, 1, 1);
    });
    // Summer feast: breakfast table with pancakes, berries and teapot
    const breakfastTable = decorLayer(21, 16, (part) => {
      part.map([
        '.............bb....',
        '....rY......bBBb...',
        '...YYYY....bBWWBb..',
        '..yYYYYy...bBBBBbb.',
        '..YYYYYY....bbbb...',
        '.WWWWWWWWWWWWWWWWW.',
        '.fWfWfWfWfWfWfWfWf.',
        '.TTTTTTTTTTTTTTTTT.',
        '..ttttttttttttttt..',
        '..uu...........uu..',
        '..uu...........uu..',
        '..uu...........uu..',
        '..uu...........uu..',
      ], INK, 1, 2);
    });
    // Autumn feast: golden regatta oar & champion pumpkin
    const regattaStand = decorLayer(17, 20, (part) => {
      part.map([
        '...........YY..',
        '..........YYYY.',
        '..........YYYY.',
        '..........yyyy.',
        '...........tt..',
        '..........tt...',
        '.........tt....',
        '........tt.....',
        '.......tt......',
        '...z..tt.......',
        '.aooOott.......',
        'aoOOoOOa.......',
        'aoOOoOOa.......',
        'aoOOoOOa.......',
        '.aooooa........',
        'TTttttttTTT....',
      ], INK, 1, 2);
    });

    // Winter feast: warm glowing hall lanterns (3 colour variants)
    const lanternVariants = [P.red, P.gold, P.orange].map((ramp) => {
      const layer = new PixelLayer(9, 11);
      layer.outlined((part) => {
        part.rect(3, 1, 3, 1, P.wood[1]);
        part.rect(2, 2, 5, 5, ramp[3]);
        part.rect(3, 3, 3, 3, '#fff3c4');
        part.rect(2, 4, 5, 1, ramp[2]);
        part.rect(3, 7, 3, 1, P.wood[1]);
        part.rect(4, 8, 1, 2, ramp[3]);
      }, SOFT_OUTLINE);
      return layer;
    });

    // Outside feast props
    // Autumn Pumpkin Regatta boats (3 colourful giant pumpkins with tiny paddlers & flags!)
    const regattaBoats = [P.red, P.gold, P.blue].map((flag) => outsideLayer(15, 12, (part) => {
      // Flag mast & pennant
      part.rect(3, 1, 1, 5, P.wood[1]);
      part.rect(4, 1, 3, 2, flag[3]);
      // Tiny paddler
      part.rect(7, 3, 2, 2, P.skin[3]);
      part.rect(7, 5, 2, 2, flag[2]);
      part.line(9, 6, 12, 9, P.wood[3]); // oar
      // Giant hollowed orange pumpkin hull
      part.rect(2, 6, 10, 4, P.orange[3]);
      part.rect(3, 5, 8, 1, P.orange[4]);
      part.rect(4, 6, 1, 4, P.orange[2]);
      part.rect(8, 6, 1, 4, P.orange[2]);
      part.rect(3, 9, 8, 1, P.orange[2]);
    }));

    // Summer Longest Breakfast outdoor table section (18x9)
    const outdoorTable = outsideLayer(18, 9, (part) => {
      // Parasol & festive treats
      part.rect(8, 1, 1, 4, P.wood[2]);
      part.rect(4, 0, 9, 2, P.red[3]);
      part.rect(6, 0, 5, 1, P.gold[4]);
      // Tiny diners
      part.rect(3, 3, 2, 2, P.skin[3]);
      part.rect(12, 3, 2, 2, P.skin[3]);
      // Long white-cloth table
      part.rect(1, 5, 16, 2, '#ffffff');
      part.rect(1, 6, 16, 1, P.plaster[3]);
      part.dot(5, 4, P.gold[3]);
      part.dot(10, 4, P.orange[3]);
      part.rect(2, 7, 1, 2, P.wood[2]);
      part.rect(14, 7, 1, 2, P.wood[2]);
    });

    // Spring Wrong Hats outdoor pennant pole
    const springPole = outsideLayer(7, 9, (part) => {
      part.rect(1, 1, 1, 8, P.wood[2]);
      part.rect(2, 1, 4, 2, P.pink[3]);
      part.rect(2, 3, 3, 1, P.gold[4]);
    });

    return {
      springVase, summerWreath, autumnPumpkin, winterBowl, winterFlames, winterWreath,
      hatRack, breakfastTable, regattaStand, lanternVariants,
      regattaBoats, outdoorTable, springPole,
      fireGlow: drawGlow([14, 9, 5], '255, 166, 72', 0.16),
      lanternGlow: drawGlow([9, 6, 3], '255, 206, 108', 0.2),
      skyLanternGlow: drawGlow([4, 2], '255, 200, 96', 0.26),
    };
  }

  // ---- small panorama drawing for the Season Card and Feast Window (92x38 pixels)
  function drawSeasonCardArt(canvas, season, isFeast) {
    const W_ART = 92;
    const H_ART = 38;
    const layer = new PixelLayer(W_ART, H_ART);
    const stops = SEASON_SKIES[season];
    for (let y = 0; y < H_ART; y += 1) {
      for (let x = 0; x < W_ART; x += 1) layer.dot(x, y, toneAt(stops, y / H_ART, x, y, 1));
    }
    // Small cloud
    const [cl, cs] = CLOUD_TONES[season];
    [[18, 8, 9, 3], [64, 10, 10, 3]].forEach(([cx, cy, rx, ry]) => {
      for (let y = -ry; y <= ry; y += 1) {
        for (let x = -rx; x <= rx; x += 1) {
          if ((x / rx) ** 2 + (y / ry) ** 2 < 1) layer.dot(cx + x, cy + y, y < 0 ? cl : cs);
        }
      }
    });
    // Two rolling hills
    const { grass, gold, orange, wood, pink, red } = P;
    const farC = { spring: grass[3], summer: grass[3], autumn: mixColors(gold[2], orange[3], 0.3), winter: SNOW[3] }[season];
    const nearC = { spring: mixColors(grass[2], grass[3], 0.45), summer: grass[2], autumn: mixColors(wood[3], orange[2], 0.4), winter: SNOW[2] }[season];
    const topC = { spring: grass[4], summer: grass[3], autumn: gold[3], winter: SNOW[4] }[season];
    for (let x = 0; x < W_ART; x += 1) {
      const far = Math.round(23 - 3 * Math.sin(x / 16 + 0.6));
      const near = Math.round(30 - 2.5 * Math.sin(x / 20 + 3.2));
      layer.rect(x, far, 1, H_ART - far, farC);
      layer.rect(x, far, 1, 2, topC);
      layer.rect(x, near, 1, H_ART - near, nearC);
      layer.rect(x, near, 1, 1, topC);
    }
    // Cute cottage in the middle
    layer.rect(42, 19, 8, 5, P.plaster[4]);
    layer.rect(48, 19, 2, 5, P.plaster[2]);
    layer.rect(41, 18, 10, 1, P.roof[2]);
    layer.rect(42, 17, 8, 1, P.roof[3]);
    layer.rect(44, 16, 4, 1, P.roof[3]);
    if (season === 'winter') layer.rect(42, 16, 6, 2, SNOW[4]);
    layer.rect(45, 21, 2, 3, season === 'winter' ? P.gold[4] : P.wood[1]);
    // Trees flanking the cottage
    [[14, 28, 0, false], [28, 25, 1, true], [64, 26, 0, false], [78, 29, 1, false]].forEach(([x, y, v, fir]) => {
      drawSeasonTree(layer, x, y, season, v, fir, false);
    });
    // Drifting seasonal touches
    if (season === 'spring') {
      [[10, 14], [35, 10], [56, 15], [72, 9], [84, 18]].forEach(([x, y], i) => layer.dot(x, y, i % 2 ? pink[4] : W));
    } else if (season === 'autumn') {
      [[12, 12], [32, 16], [58, 11], [74, 15], [82, 9]].forEach(([x, y], i) => layer.rect(x, y, 2, 1, i % 2 ? gold[3] : red[3]));
    } else if (season === 'winter') {
      [[9, 9], [23, 14], [39, 8], [55, 13], [70, 7], [85, 15]].forEach(([x, y]) => layer.dot(x, y, W));
    }
    // Extra festive accent when showing a feast window
    if (isFeast) {
      if (season === 'spring') {
        // String of colourful hats/pennants across the sky
        for (let x = 6; x < W_ART - 6; x += 6) {
          const sag = Math.round(3 * Math.sin(((x - 6) / (W_ART - 12)) * Math.PI));
          layer.rect(x, 4 + sag, 3, 2, [red[3], gold[3], pink[3], P.blue[3]][(x / 6) % 4]);
        }
      } else if (season === 'summer') {
        layer.rect(22, 32, 48, 3, W);
        layer.rect(22, 34, 48, 1, P.plaster[3]);
        [28, 42, 56].forEach((x) => layer.rect(x, 30, 5, 2, P.orange[3]));
      } else if (season === 'autumn') {
        layer.rect(0, 33, W_ART, 5, P.blue[3]);
        [24, 46, 66].forEach((x, i) => {
          layer.rect(x, 31, 8, 4, orange[3]);
          layer.rect(x + 3, 28, 1, 3, wood[1]);
          layer.rect(x + 4, 28, 3, 2, [red[3], gold[4], P.blue[4]][i]);
        });
      } else if (season === 'winter') {
        layer.rect(0, 0, W_ART, H_ART, 'rgba(24, 18, 56, 0.42)');
        [[18, 12], [36, 9], [54, 14], [74, 10], [30, 29], [60, 30]].forEach(([x, y]) => {
          layer.rect(x - 1, y - 1, 4, 4, 'rgba(255, 208, 108, 0.35)');
          layer.rect(x, y, 2, 2, gold[4]);
        });
      }
    }
    canvas.width = W_ART;
    canvas.height = H_ART;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(layer.canvas, 0, 0);
  }

  // ---- winter Night of Lanterns gentle melody (lute + bell)
  function playLanternSong() {
    if (typeof sound !== 'object' || sound.isSilent) return;
    const notes = [[0, 0], [4, 0.28], [7, 0.56], [12, 0.88], [9, 1.2], [7, 1.52]];
    notes.forEach(([tone, delay]) => sound.play('lute', { volume: 0.14, tone, delay }));
    sound.play('bell', { volume: 0.12, tone: 7, delay: 0.88 });
    sound.play('bell', { volume: 0.1, tone: 12, delay: 1.56 });
  }

  // ---- main Seasons kingdom part
  class Seasons {
    constructor() {
      this.cardDay = 0;
      this.announcedDay = 0;
      this.feastDay = 0;
      this.feastChoice = 0;
      this.feastPaid = false;
      this.games = { best: {}, paidOn: 0, thing: '', thingOn: 0 }; // best: season -> the record. thing: the season of the thing in the hall
      this.time = 0;
      this.songPlayedDay = 0;
      this.icons = Object.fromEntries(SEASONS.map((s) => [s, buildSeasonIcon(s)]));
      this.wallLights = Object.fromEntries(SEASONS.map((s) => [s, buildWallLightLayer(s)]));
      this.signs = buildHallSigns();
      this.pill = null;
      this.cardWindow = null;
      this.feastWindow = null;
      this.hookedBook = false;
    }

    get day() {
      return kingdom.game?.day ?? 1;
    }

    get season() {
      return seasonOf(this.day);
    }

    get dayInSeason() {
      return dayInSeasonOf(this.day);
    }

    isFeastOn(day) {
      return dayInSeasonOf(day) === FEAST_DAY;
    }

    isNewOn(day) {
      return dayInSeasonOf(day) === 1;
    }

    get isFeastDay() {
      return this.dayInSeason === FEAST_DAY;
    }

    // Soft transition on the first day of a new season (except Day 1 of Year 1, which starts in full Spring).
    get transitionBlend() {
      if (this.day === 1 || this.dayInSeason > 1) return 1;
      const g = kingdom.game;
      const progress = g && g.decisionsWanted > 0 ? clamp(g.decisions / g.decisionsWanted, 0, 1) : 0;
      return 0.45 + 0.25 * progress;
    }

    start() {
      this.keepEveningFree();
      if (this.games.paidOn > this.day) Object.assign(this.games, { paidOn: 0, thing: '', thingOn: 0 });
      this.ensureWindows();
      this.ensureHudPill();
      this.hookGuestBook();
      this.syncFacts(this.day);
      this.syncTown();
      this.updateHud();
      // If loading an old save or mid-day, don't randomly pop a season card unless it's a fresh morning of a feast.
      if (this.cardDay === 0) this.cardDay = this.day;
      if (this.isFeastDay && this.feastDay !== this.day && !kingdom.game.isDayOver) {
        if (kingdom.game.decisions === 0) this.queueFeastWindow(this.day, 'calm');
      }
      if (this.isFeastDay && this.season === 'spring') this.applyWrongHats();
      if (this.canJoin && !this.isGamePaid) this.remindOfGame();
    }

    hookGuestBook() {
      const book = kingdom.audience?.guestBook;
      if (!book || this.hookedBook) return;
      this.hookedBook = true;
      const base = book.hasHappened;
      // When planning tomorrow (plannedDay + 1), seasonal guests follow tomorrow's season cleanly.
      book.hasHappened = (fact) => (fact.startsWith('season-') ? fact === `season-${seasonOf(book.plannedDay + 1)}` : base(fact));
    }

    syncFacts(day) {
      const facts = kingdom.storybook?.facts;
      if (!facts) return;
      const active = `season-${seasonOf(day)}`;
      SEASONS.forEach((s) => {
        const key = `season-${s}`;
        if (key === active) facts.add(key);
        else {
          facts.delete(key);
          kingdom.known?.delete(key);
        }
      });
    }

    syncTown() {
      const town = kingdom.game?.town;
      if (!town?.setSeason) return;
      const feastView = kingdom.part('feast-days')?.viewSeason; // at Christmas there is snow, whatever the kingdom's own year says
      const s = feastView ?? this.season;
      const blend = feastView ? 1 : this.transitionBlend;
      town.setSeason(s, blend, blend < 1 ? prevSeasonOf(s) : s);
      // Early winter lights: warm house lamps start glowing softly earlier in winter afternoon & Night of Lanterns.
      const g = kingdom.game;
      if (s === 'winter' && g) {
        const left = g.decisionsWanted - g.decisions;
        const afternoon = left <= 4 ? clamp((5 - left) / 4, 0, 1) * 0.75 : 0;
        town.earlyLights = this.isFeastDay ? Math.max(0.65, afternoon) : afternoon * blend;
      } else {
        town.earlyLights = 0;
      }
    }

    morning(day) {
      this.keepEveningFree();
      this.syncFacts(day);
      this.syncTown();
      this.updateHud();
      if (this.season !== 'spring' || !this.isFeastDay) this.restoreHats();
      if (this.isFeastDay && this.season === 'spring') this.applyWrongHats();

      // First morning of a new season: show the small season card once.
      if (day > 1 && dayInSeasonOf(day) === 1 && this.cardDay !== day && !dailyKingdom) {
        this.cardDay = day;
        const shownSeason = seasonOf(day);
        windowQueue.add('morning', () => this.openSeasonCard(shownSeason, day));
      }

      // Day 5 of every season: open the feast morning celebration choice.
      if (dayInSeasonOf(day) === FEAST_DAY && this.feastDay !== day && !dailyKingdom) {
        this.queueFeastWindow(day);
      }
    }

    answered() {
      this.syncTown();
      if (this.isFeastDay && this.season === 'spring') this.applyWrongHats();
      if (this.isFeastDay && this.season === 'winter' && this.songPlayedDay !== this.day && kingdom.game.decisions >= kingdom.game.decisionsWanted - 2) {
        this.songPlayedDay = this.day;
        playLanternSong();
      }
    }

    keepEveningFree() {
      if (!this.isFeastDay) return;
      for (const name of ['ball', 'dreams']) {
        const event = kingdom.part(name);
        if (event?.nextOn <= this.day) event.nextOn = this.day + 1;
      }
    }

    evening(day) {
      this.keepEveningFree();
      const inSeason = dayInSeasonOf(day);
      const s = seasonOf(day);
      // Announce tomorrow's feast on evening of day 4.
      if (inSeason === FEAST_DAY - 1 && this.announcedDay !== day && !dailyKingdom) {
        this.announcedDay = day;
        kingdom.storybook?.news.push(SEASON_INFO[s].eveNews);
      }
      // Deliver feast evening reward once.
      if (inSeason === FEAST_DAY && this.feastDay === day && this.feastChoice > 0 && !this.feastPaid) {
        this.feastPaid = true;
        const choice = SEASON_INFO[s].choices[this.feastChoice - 1];
        if (choice) {
          const end = endOf(choice);
          kingdom.give(court.scaled(end.change), MORNING_WINDOW);
          kingdom.storybook?.news.push(end.news);
          if (s === 'winter') playLanternSong();
          else sound.play('fanfare', { volume: 0.3 });
        }
      }
    }

    update(delta) {
      this.time += delta;
      if (this.isFeastDay && this.season === 'spring') this.applyWrongHats();
    }

    // ---- Day of Wrong Hats: every humanoid in the queue wears somebody else's hat (no owner files changed)
    applyWrongHats() {
      const queue = kingdom.game?.queue;
      if (!queue) return;
      const day = this.day;
      const dress = (visitor) => {
        if (!visitor || visitor.look.animal) return;
        if (visitor._wrongHatDay === day) return;
        const orig = visitor._origLook ?? visitor.look;
        visitor._origLook = orig;
        const h = hashText(`${visitor.request?.name ?? ''}:${day}`);
        let pick = WRONG_HATS[h % WRONG_HATS.length];
        if (pick.hat === orig.hat) pick = WRONG_HATS[(h + 1) % WRONG_HATS.length];
        const newId = orig.id ? `${orig.id}:wh:${pick.hat}` : undefined;
        visitor.look = { ...orig, ...pick, ...(newId ? { id: newId } : {}) };
        visitor._wrongHatDay = day;
      };
      queue.visitors.forEach((v) => { dress(v); if (v.partner) dress(v.partner); });
    }

    restoreHats() {
      const queue = kingdom.game?.queue;
      if (!queue) return;
      const undo = (visitor) => {
        if (!visitor || !visitor._origLook) return;
        visitor.look = visitor._origLook;
        delete visitor._origLook;
        delete visitor._wrongHatDay;
      };
      queue.everyone().forEach((v) => { undo(v); if (v.partner) undo(v.partner); });
    }

    // ---- HUD season pill (opens the season card anytime)
    ensureHudPill() {
      if (this.pill) return;
      const hud = document.querySelector('.hud');
      const dayEl = document.getElementById('day');
      if (!hud || !dayEl) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'season-pill';
      btn.innerHTML = '<img alt="" aria-hidden="true"><span class="season-pill-name"></span>';
      btn.addEventListener('click', () => {
        const isWaiting = this.isFeastOpen && this.feastDay !== this.day && !kingdom.places.isAway;
        if (isWaiting) this.openFeastWindow(this.day);
        else this.openSeasonCard(this.season, this.day);
      });
      dayEl.after(btn);
      this.pill = btn;
    }

    updateHud() {
      if (!this.pill) return;
      const s = this.season;
      const info = SEASON_INFO[s];
      this.pill.dataset.season = s;
      this.pill.classList.toggle('is-feast', this.isFeastDay);
      this.pill.querySelector('img').src = this.icons[s];
      this.pill.querySelector('.season-pill-name').textContent = info.title;
      this.pill.setAttribute('aria-label', `${info.title}, day ${this.dayInSeason} of ${DAYS_PER_SEASON}${this.isFeastDay ? `, ${info.feastName}` : ''}`);
      this.pill.title = this.isFeastDay ? `${info.title} - ${info.feastName}` : `${info.title} (Day ${this.dayInSeason} of ${DAYS_PER_SEASON})`;
    }

    // ---- the games outside, see rooms/feast-games.js
    feastNow() {
      const { season, day, feastChoice, games } = this;
      return { season, day, year: Math.floor((day - 1) / (DAYS_PER_SEASON * SEASONS.length)) + 1, choice: feastChoice, best: games.best[season] ?? 0 };
    }

    // Whoever has made his choice may join until the evening.
    get isFeastOpen() {
      return this.isFeastDay && !dailyKingdom && !kingdom.game.isDayOver && !NIGHT_STATES.includes(kingdom.game.state);
    }

    get canJoin() {
      return this.isFeastOpen && this.feastDay === this.day && this.season in FEAST_GAMES;
    }

    get isGamePaid() {
      return this.games.paidOn === this.day;
    }

    remindOfGame() {
      kingdom.places?.announce(`It is feast day! Press "${SEASON_INFO[this.season].title}" to play a little game: ${FEAST_GAMES[this.season].title.toLowerCase()}.`);
    }

    joinGame() {
      kingdom.places.go('feast');
    }

    // The reward is there once for every feast, the record can be beaten in every round.
    finishFeast(points) {
      const { season, day, best } = this.feastNow();
      const { goal, key, unit } = FEAST_GAMES[season];
      const isPaid = this.isGamePaid;
      const amount = isPaid ? 0 : GAME_GOODS.least + Math.round((GAME_GOODS.most - GAME_GOODS.least) * Math.min(1, points / goal));
      const differences = amount > 0 ? kingdom.stockBar.apply({ [key]: amount }) : [];
      this.games.best[season] = Math.max(best, points);
      if (!isPaid) Object.assign(this.games, { paidOn: day, thing: season, thingOn: day });
      let record = '';
      if (best > 0) record = points > best ? ` A new record! The old one was ${best}.` : ` Your record is still ${countOf(best, unit)}.`;
      return { differences, amount, key, record };
    }

    // What he brought home stands in the hall until the next feast.
    get gameThing() {
      const { thing, thingOn } = this.games;
      const days = this.day - thingOn;
      return days >= 0 && days < DAYS_PER_SEASON && SEASONS.includes(thing) ? FEAST_GAMES[thing].thing : null;
    }

    // ---- Season Card & Feast Morning Windows
    ensureWindows() {
      if (!this.cardWindow) {
        this.cardWindow = new KingdomWindow({ id: 'season-card', title: 'Spring', close: 'Onwards', className: 'season-window' });
      }
      if (!this.feastWindow) {
        this.feastWindow = new KingdomWindow({ id: 'season-feast', title: 'Feast', close: 'Close', className: 'season-window season-feast' });
        this.feastWindow.mustChoose = true;
      }
    }

    openSeasonCard(season, day) {
      const info = SEASON_INFO[season];
      const inSeason = dayInSeasonOf(day);
      const feastDayNum = day - inSeason + FEAST_DAY;
      const w = this.cardWindow;
      w.dialog.dataset.season = season;
      w.title.textContent = info.title;
      w.body.innerHTML = '';
      const art = document.createElement('canvas');
      art.className = 'season-art';
      art.setAttribute('aria-hidden', 'true');
      drawSeasonCardArt(art, season, inSeason === FEAST_DAY);

      const line = document.createElement('p');
      line.className = 'season-line';
      line.textContent = info.line;

      const meta = document.createElement('p');
      meta.className = 'season-meta';
      const feastNote = inSeason === FEAST_DAY
        ? `Today is ${info.feastName}!`
        : inSeason < FEAST_DAY
          ? `Feast on Day ${feastDayNum}: ${info.feastName}.`
          : `${info.feastName} has passed this season.`;
      meta.textContent = `Day ${inSeason} of ${DAYS_PER_SEASON}. ${feastNote}`;

      w.body.append(art, line, meta);
      w.foot.innerHTML = '';
      if (this.canJoin && kingdom.places.now !== 'feast') {
        const join = document.createElement('button');
        join.type = 'button';
        join.className = 'answer accept feast-join';
        join.innerHTML = '<span class="face"></span>';
        join.firstElementChild.textContent = `Go to ${FEAST_GAMES[season].title[0].toLowerCase()}${FEAST_GAMES[season].title.slice(1)}`;
        join.addEventListener('click', () => this.joinGame());
        w.foot.append(join);
      }
      w.open();
      if (season === 'winter' && inSeason === FEAST_DAY) playLanternSong();
      return w;
    }

    queueFeastWindow(day, moment = 'morning') {
      windowQueue.add(moment, () => {
        if (this.feastDay === day || this.day !== day) return null;
        return this.openFeastWindow(day);
      });
    }

    openFeastWindow(day) {
      const s = seasonOf(day);
      const info = SEASON_INFO[s];
      const w = this.feastWindow;
      w.dialog.dataset.season = s;
      w.title.textContent = info.feastName;
      w.body.innerHTML = '';

      const art = document.createElement('canvas');
      art.className = 'season-art';
      art.setAttribute('aria-hidden', 'true');
      drawSeasonCardArt(art, s, true);

      const setup = document.createElement('p');
      setup.className = 'season-line';
      setup.textContent = info.feastSetup;

      const choices = document.createElement('div');
      choices.className = 'feast-choices';
      info.choices.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `answer ${idx === 0 ? 'accept' : 'feast-alt'}`;
        const face = document.createElement('span');
        face.className = 'face feast-face';
        const main = document.createElement('b');
        main.textContent = opt.label;
        face.append(main);
        btn.append(face);
        btn.addEventListener('click', () => {
          if (this.feastDay === day) return;
          this.feastDay = day;
          this.feastChoice = idx + 1;
          this.feastPaid = false;
          if (s === 'winter') playLanternSong();
          else sound.play('fanfare', { volume: 0.32 });
          if (s in FEAST_GAMES) this.joinGame(); // the window closes when it is dark
          else {
            w.close();
            kingdom.places?.announce(`${info.feastName} has begun!`);
          }
        });
        choices.append(btn);
      });

      w.body.append(art, setup, choices);
      w.foot.innerHTML = '';
      w.open();
      return w;
    }

    // ---- Hall drawing hooks
    // 1) Seasonal light on the walls + wall wreaths + feast wall garlands
    drawOnWall(painter) {
      const g = kingdom.game;
      if (!g) return;
      const daylight = 1 - smooth(g.darkness);
      const s = this.season;
      const blend = this.transitionBlend;
      if (daylight > 0.02) {
        if (blend < 1) {
          const prev = prevSeasonOf(s);
          painter.faded(daylight * (1 - blend), () => painter.stamp(this.wallLights[prev]));
          painter.faded(daylight * blend, () => painter.stamp(this.wallLights[s]));
        } else {
          painter.faded(daylight, () => painter.stamp(this.wallLights[s]));
        }
      }
      // Wall wreaths on the clean pillar at x = 98 (visible on phone and desktop).
      if (s === 'summer' && !this.isFeastDay) painter.stamp(this.signs.summerWreath, 91, 32);
      if (s === 'winter') painter.stamp(this.signs.winterWreath, 91, 32);
      if (this.isFeastDay) this.drawFeastWall(painter, s);
      this.gameThing?.draw(painter, 68, 47, this.time); // on a shelf beside the throne
    }

    // 2) Small seasonal floor sign against the back wall at x = 98 (vase, pumpkin, fire bowl, or feast stand)
    drawBehindPeople(painter) {
      const s = this.season;
      const t = wantsLessMotion.matches ? 0 : this.time;
      if (this.isFeastDay) {
        if (s === 'spring') {
          painter.stamp(this.signs.hatRack, 91, 53);
          return;
        }
        if (s === 'summer') {
          painter.stamp(this.signs.breakfastTable, 88, 59);
          // Rising steam puffs from the teapot
          for (let i = 0; i < 3; i += 1) {
            const age = (t * 0.65 + i / 3) % 1;
            painter.faded(0.6 * (1 - age), () => painter.rect(103 + Math.sin(age * 5 + i) * 0.8, 59 - age * 5, 1, 1, W));
          }
          return;
        }
        if (s === 'autumn') {
          painter.stamp(this.signs.regattaStand, 90, 54);
          return;
        }
      }
      if (s === 'spring') {
        painter.stamp(this.signs.springVase, 91, 54);
      } else if (s === 'autumn') {
        painter.stamp(this.signs.autumnPumpkin, 90, 59);
      } else if (s === 'winter') {
        const flicker = wantsLessMotion.matches ? 0.9 : 0.82 + 0.18 * Math.sin(t * 7.3) * Math.sin(t * 3.1);
        painter.faded(flicker * 0.75, () => painter.stamp(this.signs.fireGlow, 98 - 14, 61 - 14));
        painter.stamp(this.signs.winterBowl, 91, 61);
        const frame = wantsLessMotion.matches ? 0 : Math.floor(t * 7) % 2;
        painter.stamp(this.signs.winterFlames[frame], 93, 59);
        // Tiny rising embers
        for (let i = 0; i < 2; i += 1) {
          const age = (t * 0.7 + i * 0.5) % 1;
          painter.faded(0.85 * (1 - age), () => painter.rect(97 + Math.sin(age * 6 + i * 3) * 1.5, 58 - age * 7, 1, 1, i ? P.gold[4] : P.orange[4]));
        }
      }
    }

    // 3) Warm glow in front for Winter's fire bowl & Night of Lanterns garlands
    drawInFront(painter) {
      const s = this.season;
      const t = wantsLessMotion.matches ? 0 : this.time;
      if (s === 'winter' && this.isFeastDay) {
        const spots = [[34, 13], [62, 15], [98, 13], [131, 15], [164, 13], [194, 15]];
        spots.forEach(([x, y], i) => {
          const sway = Math.sin(t * 1.1 + i * 1.3) * 0.6;
          const flicker = wantsLessMotion.matches ? 1 : 0.88 + 0.12 * Math.sin(t * 4.7 + i * 2);
          painter.faded(0.85 * flicker, () => painter.stamp(this.signs.lanternGlow, x - 9 + sway, y + 4 - 9));
          painter.stamp(this.signs.lanternVariants[i % 3], x - 4 + sway, y);
        });
      }
    }

    drawFeastWall(painter, season) {
      const sagAt = (x, from, to) => Math.round(3.5 * Math.sin(((x - from) / (to - from)) * Math.PI));
      const spans = [[66, 98], [98, 131], [131, 164], [164, 196]];
      if (season === 'spring' || season === 'summer') {
        const colors = season === 'spring'
          ? [P.pink[3], P.gold[4], P.blue[4], P.leaf[3]]
          : [P.gold[4], W, P.orange[3], P.gold[3]];
        spans.forEach(([from, to], si) => {
          for (let x = from; x <= to; x += 1) {
            const y = 13 + sagAt(x, from, to);
            painter.rect(x, y, 1, 1, SOFT_OUTLINE);
            if ((x - from) % 5 === 2 && x < to - 2) {
              const col = colors[(si + Math.floor((x - from) / 5)) % colors.length];
              painter.rect(x - 1, y + 1, 3, 2, col);
              painter.rect(x, y + 3, 1, 1, col);
            }
          }
        });
      } else if (season === 'autumn') {
        const leaves = [P.gold[3], P.orange[3], P.red[3], P.gold[4]];
        spans.forEach(([from, to], si) => {
          for (let x = from; x <= to; x += 2) {
            const y = 13 + sagAt(x, from, to);
            painter.rect(x, y, 2, 2, leaves[(si + (x >> 1)) % leaves.length]);
            if ((x - from) % 6 === 0) painter.rect(x, y + 2, 1, 1, P.red[2]);
          }
        });
      } else if (season === 'winter') {
        // Festive cord connecting the hanging hall lanterns at their exact tops
        const pts = [[12, 13], [34, 13], [62, 15], [98, 13], [131, 15], [164, 13], [194, 15], [207, 13]];
        for (let p = 0; p < pts.length - 1; p += 1) {
          const [[x0, y0], [x1, y1]] = [pts[p], pts[p + 1]];
          for (let x = x0; x <= x1; x += 1) {
            const share = (x - x0) / (x1 - x0);
            const y = Math.round(y0 + (y1 - y0) * share + 2.2 * Math.sin(share * Math.PI));
            painter.rect(x, y, 1, 1, SOFT_OUTLINE);
          }
        }
      }
    }

    // ---- Outside window feast sights
    drawOverTown(painter) {
      if (!this.isFeastDay) return;
      const s = this.season;
      const t = wantsLessMotion.matches ? 2 : this.time;
      if (s === 'spring') {
        // Fluttering spring pennants on the hills
        [77, 111, 144, 178].forEach((x, i) => {
          const y = nearHillTop(x) - 5;
          const wave = wantsLessMotion.matches ? 0 : (Math.floor(t * 4 + i) % 2);
          painter.stamp(this.signs.springPole, x, y + wave * 0.25);
        });
      } else if (s === 'summer') {
        // Long white-cloth banquet tables across the meadow
        [73, 106, 139, 172].forEach((x) => {
          painter.stamp(this.signs.outdoorTable, x, nearHillTop(x + 8) - 4);
        });
      } else if (s === 'autumn') {
        // Sparkling regatta creek & three giant racing pumpkin boats floating cleanly on the water
        for (let x = 0; x < VIEW.width; x += 1) {
          const y = nearHillTop(x) + 3;
          painter.rect(x, y, 1, FLOOR_Y - y, P.blue[3]);
          if ((x + Math.floor(t * 4)) % 9 === 0) painter.rect(x, y + 1, 2, 1, P.blue[4]);
        }
        this.signs.regattaBoats.forEach((boat, i) => {
          const speed = 5.4 + i * 0.9;
          const x = wantsLessMotion.matches ? 76 + i * 36 : -16 + ((t * speed + i * 68) % (VIEW.width + 24));
          const bob = wantsLessMotion.matches ? 0 : Math.sin(t * 3.4 + i * 2) * 0.4;
          const waterY = nearHillTop(Math.round(clamp(x + 7, 0, VIEW.width - 1))) + 3;
          painter.rect(x + 2, waterY + 3, 10, 1, P.blue[2]);
          painter.stamp(boat, x, waterY - 6 + bob);
          if (!wantsLessMotion.matches) painter.rect(x - 1, waterY + 2, 2, 1, W);
        });
      } else if (s === 'winter') {
        // Glowing snow lanterns along the hills & floating sky lanterns rising slowly
        [75, 88, 108, 121, 142, 155, 175, 186].forEach((x, i) => {
          const y = nearHillTop(x) + 2;
          const glow = wantsLessMotion.matches ? 0.9 : 0.8 + 0.2 * Math.sin(t * 3.2 + i);
          painter.faded(glow, () => {
            painter.stamp(this.signs.skyLanternGlow, x - 4, y - 4);
            painter.rect(x, y, 1, 2, P.gold[4]);
          });
        });
        this.drawSkyLanterns(painter, 0.92);
      }
    }

    drawInNightSky(painter, darkness) {
      if (this.isFeastDay && this.season === 'winter') {
        this.drawSkyLanterns(painter, clamp(darkness * 1.4, 0.35, 1));
      }
    }

    drawSkyLanterns(painter, strength) {
      const t = wantsLessMotion.matches ? 4 : this.time;
      WINDOWS.forEach((win, i) => {
        for (let k = 0; k < 2; k += 1) {
          const span = win.base - win.top - 4;
          const rise = (noiseAt(i, k, 51) * span + t * (1.8 + k * 0.6)) % span;
          const x = win.x - win.width / 2 + 3 + noiseAt(k, i, 53) * (win.width - 6) + Math.sin(t * 0.7 + i + k * 2) * 1.2;
          const y = win.base - 3 - rise;
          const fade = Math.min(1, rise / 5, (span - rise) / 5) * strength;
          if (fade <= 0.05) continue;
          painter.faded(fade, () => {
            painter.stamp(this.signs.skyLanternGlow, x - 3.5, y - 3.5);
            painter.rect(x, y, 2, 2, P.orange[3]);
            painter.rect(x, y, 1, 1, P.gold[4]);
          });
        }
      });
    }

    // ---- Map seasonal overlay (already called by MapSide.update in map.js!)
    drawOnMap(picture, side, time) {
      if (side !== 'kingdom' && side !== 'castle') return;
      const s = this.season;
      const t = wantsLessMotion.matches ? 0 : time;
      if (s === 'summer') return;
      // Seasonal specks on kingdom trees and rooftops
      if (side === 'kingdom') {
        const trees = [[44, 14], [92, 11], [141, 26], [136, 12], [50, 58], [89, 76], [15, 55], [131, 78], [137, 63], [73, 65], [67, 74]];
        const dotColor = { spring: P.pink[4], autumn: P.gold[3], winter: SNOW[4] }[s];
        const dotColor2 = { spring: W, autumn: P.red[3], winter: SNOW[3] }[s];
        trees.forEach(([x, y], i) => {
          picture.dot(x - 1, y - 7, i % 2 ? dotColor : dotColor2);
          picture.dot(x + 1, y - 6, i % 2 ? dotColor2 : dotColor);
          picture.dot(x, y - 8, dotColor);
        });
      }
      // Gentle drifting blossoms, leaves or snow across the map
      const colors = {
        spring: [P.pink[4], W, P.pink[3]],
        autumn: [P.gold[3], P.orange[3], P.red[3]],
        winter: [W, SNOW[4], SNOW[3]],
      }[s];
      for (let i = 0; i < 16; i += 1) {
        const x = Math.round((noiseAt(i, 1, 71) * MAP_SIZE.width + t * 2.2 + Math.sin(t + i) * 2) % MAP_SIZE.width);
        const y = Math.round((noiseAt(i, 2, 71) * MAP_SIZE.height + t * (s === 'winter' ? 2.6 : 3.2)) % MAP_SIZE.height);
        picture.dot(x, y, colors[i % 3]);
      }
    }

    // ---- Ready-to-use hook for forest, harbour, kitchen, inn (when called from Places.draw)
    drawSeasonOver(painter, place, time = this.time) {
      const s = this.season;
      const outdoor = ['forest', 'harbour', 'garden', 'square'].includes(place);
      const t = wantsLessMotion.matches ? 1 : time;
      if (!outdoor) {
        // Subtle seasonal light warmth/coolness indoors
        const tint = {
          spring: 'rgba(255, 246, 224, 0.04)',
          summer: null,
          autumn: 'rgba(232, 154, 62, 0.05)',
          winter: 'rgba(157, 188, 240, 0.07)',
        }[s];
        if (tint) painter.rect(0, -CEILING_HEIGHT, VIEW.width, VIEW.height + CEILING_HEIGHT, tint);
        return;
      }
      // Subtle outdoor atmospheric wash + drifting petals / leaves / snowflakes
      const wash = {
        spring: 'rgba(255, 240, 232, 0.04)',
        summer: null,
        autumn: 'rgba(236, 162, 72, 0.06)',
        winter: 'rgba(168, 200, 244, 0.09)',
      }[s];
      if (wash) painter.rect(0, -CEILING_HEIGHT, VIEW.width, VIEW.height + CEILING_HEIGHT, wash);
      if (s === 'summer') return;
      const colors = {
        spring: [W, P.pink[4], P.pink[3]],
        autumn: [P.gold[3], P.orange[3], P.red[3]],
        winter: [W, SNOW[4], SNOW[3]],
      }[s];
      painter.faded(0.8, () => {
        for (let i = 0; i < 14; i += 1) {
          const base = noiseAt(i, 3, 83) * VIEW.width;
          const x = (base + t * 2.5 + Math.sin(t * 0.9 + i * 2) * 2.4) % VIEW.width;
          const y = -CEILING_HEIGHT + ((noiseAt(i, 5, 83) * 117 + t * (s === 'winter' ? 4.2 : 4.8)) % 117);
          painter.rect(x, y, s === 'autumn' && i % 2 ? 2 : 1, 1, colors[i % 3]);
        }
      });
    }

    pack() {
      const { cardDay, announcedDay, feastDay, feastChoice, feastPaid, games } = this;
      return { cardDay, announcedDay, feastDay, feastChoice, feastPaid, games };
    }

    unpack(saved) {
      const isDay = wholeFrom(1);
      const isFeast = (day) => isDay(day) && dayInSeasonOf(day) === FEAST_DAY;
      if (isDay(saved.cardDay)) this.cardDay = saved.cardDay;
      if (isDay(saved.announcedDay)) this.announcedDay = saved.announcedDay;
      if (isFeast(saved.feastDay) && wholeFrom(1, 2)(saved.feastChoice)) {
        this.feastDay = saved.feastDay;
        this.feastChoice = saved.feastChoice;
        this.feastPaid = saved.feastPaid === true;
      }
      const { games } = saved;
      if (!games) return;
      for (const season of SEASONS) {
        const best = games.best?.[season];
        if (wholeFrom(0)(best)) this.games.best[season] = best;
      }
      // The prize and the thing on the shelf always came home together.
      const paidOn = isFeast(games.paidOn) ? games.paidOn : games.thingOn;
      if (isFeast(paidOn)) Object.assign(this.games, { paidOn, thing: seasonOf(paidOn), thingOn: paidOn });
    }
  }

  kingdom.add('seasons', new Seasons());
}
