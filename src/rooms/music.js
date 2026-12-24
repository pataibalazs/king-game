// The music room: the king writes a tune, and the silliest orchestra of the world plays it, round and round.
// On top is the stage, below it the paper: sixteen steps from left to right, eight notes from high to low. Every note is
// the small head of whoever plays it. So there is only one rule: pick a musician, then tap the paper.
//   MusicLife    what is saved: three sheets, who has joined, the wish of the day, the tune of the hall (kingdom.part('music'))
//   Band         the voices, made with oscillators. Nothing here is a recorded sound.
//   Score        when which note is heard, by the clock of the loudspeaker. The pictures follow the same clock.
//   MusicRoom    the place itself
const musicKit = {}; // what the royal ball takes along, see rooms/ball.js
{
  const P = PALETTE;
  const WHITE = '#ffffff';
  const STEPS = 16;
  const ENOUGH_TO_BE_CHEERFUL = 30; // gold; after debts the band waits for this much
  const ROWS = 8;
  const CELL = 7;
  const PAPER = { x: 30, y: 49, width: STEPS * CELL, height: ROWS * CELL };
  const STAGE = { left: 22, right: 130, top: -5, back: 32, floor: 46 }; // back: where the higher row stands
  const BOX = { x: 131, width: 19, top: 9, rail: 32, bottom: 47 }; // the listener looks out of it

  // ---- the person who has kept the orchestra awake
  HATS.maestroHair = (brush) => {
    const { white, grey } = P;
    [[-2, 1, 3, 6], [-3, 3, 2, 3], [11, 1, 3, 6], [12, 3, 2, 3], [0, -2, 4, 4], [4, -1, 5, 2], [8, -2, 4, 4]].forEach(([x, y, width, height]) => brush(x, y, width, height, white[2]));
    [[-1, 1, 1, 4], [1, -2, 2, 2], [5, -1, 2, 1], [9, -2, 2, 2], [12, 1, 1, 2]].forEach(([x, y, width, height]) => brush(x, y, width, height, WHITE));
    [[-2, 6, 2, 1], [11, 6, 2, 1], [7, 0, 2, 1]].forEach(([x, y, width, height]) => brush(x, y, width, height, grey[3]));
  };
  ITEMS.maestroBaton = (layer, x, y, side) => {
    layer.line(x, y, x + 7 * side, y - 9, P.plaster[4]);
    layer.rect(side > 0 ? x : x - 1, y - 1, 2, 2, P.wood[2]);
  };
  const MAESTRO_LOOK = { hair: 'white', top: 'black', legs: 'black', hat: 'maestroHair', face: 'moustache', item: 'maestroBaton' };
  const MAESTRO = { name: 'Alfonso Upbeat', voice: 'quill', tone: -3.4, mark: 'row', rank: 'court', look: MAESTRO_LOOK };

  addBuilder({
    place: 'music', fact: 'music-open', day: 11, person: MAESTRO,
    words: 'My orchestra has waited thirty years for its first note, Your Majesty! May we have a room?',
    wordsAgain: 'The frog has started to hum, Your Majesty! I cannot hold him. May we have the room now?',
    thanks: 'Did you hear that croak? He is crying for joy.',
    sorry: 'We wait on, then. We are very good at it by now.',
    news: 'Alfonso Upbeat lifted his stick, and the frog fainted with joy.',
    change: { gold: -40, wood: -4 },
  });

  // ---- letters for the drawings
  const INK = {
    E: OUTLINE, W: WHITE, w: P.white[2], v: P.white[1], o: P.orange[3], O: P.orange[4], q: P.orange[2], Q: P.orange[1],
    y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1], n: P.green[3], N: P.green[4], m: P.green[2], M: P.green[1],
    r: P.red[3], R: P.red[2], k: P.red[1], s: P.stone[3], S: P.stone[4], d: P.stone[2], D: P.stone[1], t: P.brown[3], T: P.brown[4], u: P.brown[2], U: P.brown[1],
    z: P.purple[3], Z: P.purple[4], x: P.purple[2], X: P.purple[1], p: P.pink[3], P: P.pink[4], j: P.pink[2], b: P.blue[3], B: P.blue[4], c: P.blue[2], C: P.blue[1],
    f: P.plaster[4], F: P.plaster[3], e: P.plaster[2], a: P.wood[3], A: P.wood[4], h: P.wood[2], H: P.wood[1], i: P.skin[3], I: P.skin[2], l: P.black[2], L: P.black[1],
  };
  const drawn = (rows, more) => outlinedThing(Math.max(...rows.map((row) => row.length)) + 2, rows.length + 2, (part) => part.map(rows, more ? { ...INK, ...more } : INK, 1, 1));

  // ---- the small heads on the paper: five by five squares, and the outline
  const HEADS = {
    cat: ['o...o', 'ooooo', 'oEoEo', 'oWpWo', '.ooo.'],
    frog: ['nn.nn', 'WEnWE', 'nnnnn', 'MMMMM', '.nnn.'],
    duck: ['.YY..', 'YyEy.', 'yyyqq', 'yyyy.', '.gg..'],
    knight: ['..r..', '.SSs.', 'SSssd', 'sEEEE', '.ssd.'],
    clock: ['..bbb', '.bWEb', 'yybbb', '.bWWb', '..bc.'],
    spider: ['x.x.x', '.zZz.', 'xWzWx', '.zzz.', 'x.x.x'],
    door: ['.AAA.', 'Aaaah', 'Aaaah', 'Aaayh', 'Aaaah'],
    bear: ['t...t', 'ttttt', 'tEtEt', 'tfEft', '.ttu.'],
  };

  // ---- the musicians. Each of them has parts that move on their own.
  const ART = {
    cat: {
      body: drawn([
        '...oooooooo...', '...rRo..oRr...', '..OrRRrrRRro..', '..OorROORro...', '..OoWWWWWWoq..', '.oOoWWWWWWooq.', '.oqoWWWWWWoqq.', '.oOooWWWWoooq.', '.oqooWWWWooqq.', 'ooOoooWWooooqq',
        'oWWWooooooWWWq', '.WWWWqqqqWWWW.',
      ]),
      head: drawn([
        '.o..........o.', '.oo........oo.', '.opo.oooo.opo.', '.oooOqooqOooo.', 'ooOOoqooqoOooq', 'ooooEooooEoooq', 'ooooEooooEoooq', 'qooWWWppWWWooq', '.ooWWEWWEWWoo.', '..oWWWEEWWWo..', '...oooooooo...',
      ]),
      singing: drawn([
        '.o..........o.', '.oo........oo.', '.opo.oooo.opo.', '.oooOqooqOooo.', 'ooEOoqooqoOEoq', 'oooEEooooEEooq', 'ooooooppooooqq', 'qooWEEEEEEWooq', '.ooWERRRREWoo.', '..oWErpprEWo..', '..oWEppppEWo..', '...oWEEEEWo...', '....oooooo....',
      ]),
      tail: drawn(['..oo.', '.qoo.', '.oo..', 'qo...', 'oo...', 'oq...', '.oo..', '..oo.']),
    },
    frog: {
      body: drawn([
        '....nnnn......nnnn....', '...nNWWEn....nWWEnn...', '...nWWWEEnnnnWWWEEn...', '...nWWWEEnnnnWWWEEm...', '...nnWWEnnnnnnWWEnm...', '..nNNnnnnnnnnnnnnnnm..', '..nNnnnnnnnnnnnnnnnm..', '..nMMMMMMMMMMMMMMMMm..',
        '..nnMfffffffffffffMm..', '...nnffffffffffffnm...', '.nnnnffffffffffffnmmm.', 'nNNnnnffffffffffnnmnnm', 'nNnnnnnffffffffnnnmnnm', 'nnnnmnnnnnnnnnnnnmmnnm', '.nnnmmnn......mmmnnmm.', 'NNnNnNnn......NnNnnNnn',
      ]),
      hat: drawn(['.LlLLLL.', '.LlLLLL.', '.LlLLLL.', '.RrRRRR.', 'LLllLLLLL']),
    },
    duck: {
      body: drawn([
        '..................', 'g.......yyyyyyy...', 'yg.....yyyyyyyyy..', 'yyg..yyyyyyyyyyyy.', '.yyyyYYYyyyyyyyyy.', '.yyYYYyyyyyyyyyyg.', '..yyyyyyyyyyyyygg.', '...gyyyyyyyyygg...', '.....ggggggg......',
      ]),
      head: drawn(['...yyyyy...', '..yYYYyyy..', '..yYYyWEy..', '..yYyyEEyqo', '..yyyyyyooooo', '..yyyyyyyqqq.', '...yyyyyg....', '...BbBcb.....']),
      quacking: drawn(['...yyyyy..oo', '..yYYYyyyooo.', '..yYYyWEyoq..', '..yYyyEEykk..', '..yyyyyyykk..', '..yyyyyyyqoo.', '...yyyyyg.ooo', '...BbBcb.....']),
      wing: drawn(['gyyyy..', 'ggyyyyy', '.ggyyyy', '...gggy']),
      wingUp: drawn(['.y.y...', '.yyyy..', 'yyyyyy.', '.yyyyy.', '..yyyyg', '...ygg.']),
      feet: drawn(['.q..q..', '.o..o..', 'ooooooo']),
      feetInAir: drawn(['.q..q..', 'oo.oo..', 'o..o...']),
    },
    knight: {
      body: drawn([
        '..sSSssssssd..', '.sSSSsssssddd.', '.sSssrRRrssdd.', '.sSssrYyRssdd.', '.sSdsrYyRsdsd.', '.sSdsrrRRsdsd.', '.sSd.srRd.dsd.', '.WWd.ssdd.dWw.', '....sSssdd....', '....sSd.sd....', '....sSd.sd....', '....sSd.sd....', '...DDDd.DDDD..',
      ]),
      open: drawn([
        '.....rr.....', '....rRRr....', '....sSss....', '..ssSSssss..', '.sSSSsssssd.', '.sSSddddddd.', '.sSiiiiiiid.', '.sSiEiiEiid.', '.sSiEiiEiid.', '.sSiiiiIIid.', '..sdddddddd.', '...dddddd...',
      ]),
      shut: drawn([
        '.....rr.....', '....rRRr....', '....sSss....', '..ssSSssss..', '.sSSSsssssd.', '.sSSssssssd.', '.sSSEEEEEEd.', '.sSssssssdd.', '.sSsEsEsEsd.', '.sSssssssdd.', '..sEsEsEsd..', '...dddddd...',
      ]),
    },
    clock: {
      house: drawn([
        '........UU........', '......UUtuUU......', '....UUtttuuuUU....', '..UUtttttuuuuuUU..', 'UUttttHHHHHHuuuuUU', '.U.aaHLLLLLLHaa.U.', '...aaHLLLLLLHaa...', '...aaHLLLLLLHaa...', '...aaHLLLLLLHaa...', '...aaaHHHHHHaaa...',
        '...aaafffffffaa...', '...aafffffffffh...', '...aafffffffffh...', '...aafffffffffh...', '...aafffffffffh...', '...aafffffffffh...', '...aaafffffffhh...', '...hhhhhhhhhhhh...', '....UUUUUUUUUU....',
      ]),
      shutters: drawn(['AaahAaah', 'AaahAaah', 'AayhAyah', 'AaahAaah']),
      bird: drawn(['..bbbb..', '.bBBbbb.', '.bBWEbb.', 'yybEEbbb', '.bbbbbbb', '..WWWbbc', '...WWcc.']),
      cone: drawn(['.a.', 'aAh', 'hah', 'aAh', '.h.']),
    },
    spider: {
      body: drawn(['...LLLL...', '...LllL...', '..RrrRRR..', '.xzzzzzzx.', 'xzZZzzzzzx', 'zZWWEzWWEz', 'zZWWEzWWEz', 'zzzzzzzzzx', 'xzzEzzEzzx', '.xzzEEzzx.', '..xxxxxx..']),
      harp: drawn([
        '.ggg.............', 'gYYyg.........gg.', 'gYy.ygg.....ggYyg', 'gYy...yyggggyyyyg', 'gYy.....yyyyyyyg.', 'gYy............yg', 'gYy............yg', 'gYy...........yg.', 'gYy...........yg.', 'gYy..........yg..', 'gYy..........yg..', 'gYy.........yg...',
        'gYy.........yg...', 'gYy........yg....', 'gYy.......yg.....', 'gYy......yg......', 'gYy.....yg.......', 'gYy....yg........', 'gYy..yyg.........', 'gYyyyg...........', '.GGGGG...........', 'GGGGGGG..........',
      ]),
    },
    door: {
      frame: drawn([
        '.hhhhhhhhhhhhhh.', 'haaaaaaaaaaaaaah', 'haAAAAAAAAAAAAah', 'haALLLLLLLLLLAah', 'haALLLLLLLLLLAah', 'haALLLLLLLLLLAah', 'haALLLLLLLLLLAah', 'haALLLLLLLLLLAah', 'haALLLLLLLLLLAah', 'haALLLLLLLLLLAah', 'haALLLLLLLLLLAah', 'haALLLLLLLLLLAah',
        'haALLLLLLLLLLAah', 'haALLLLLLLLLLAah', 'haALLLLLLLLLLAah', 'haALLLLLLLLLLAah', 'haALLLLLLLLLLAah', 'haALLLLLLLLLLAah', 'haALLLLLLLLLLAah', 'haALLLLLLLLLLAah', 'haALLLLLLLLLLAah', 'haALLLLLLLLLLAah', 'haALLLLLLLLLLAah', 'hhhhhhhhhhhhhhhh',
      ]),
    },
    bear: {
      legs: drawn(['....ttttuuuttttu....', '..ttTTttuuutTTttuu..', '.tTTPPttu.ttTPPttuu.', '.tTTPPttu.ttTPPttuu.', '..ttttuu...tttuuu...']),
      body: drawn([
        '......tttttttt......', '....tTTTttttttuu....', '..ttTTffffffFttuu...', '..tTTffffffffFtuuu..', '.tTTfffffffffFFtuuu.', '.tTtfffffffffFFFtuu.', 'ttTtfffffffffFFFtuuu', 'ttTtffffffffFFFFtuuu', 'ttttffffffffFFFFtuuu', 'ttttFfffffFFFFFetuuu',
        '.ttttFFFFFFFFFettuu.', '.uttttFFFFFFeettuuu.', '..uttttttttttttuuu..', '....uuuuuuuuuuuu....',
      ]),
      head: drawn([
        '.ttt.........ttt.', 'tTPPt.......tPPtu', 'tTPttttttttttttuu', '.ttTTTTttttttttu.', '.tTTTttttttttttu.', '.tTTttEttttEtttu.', '.tTtttEttttEttuu.', '.ttttffffffftttu.', '..ttfffEEEfffuu..', '..utfffEEffffuu..', '...uffffffffuu...', '....RrrrRRrRR....', '....r..rR..RR....',
      ]),
      armUp: drawn(['.TTt..', 'TTttu.', 'TTttu.', '.tTttu', '..tttu', '...ttu', '...ttu']),
      armDown: drawn(['...ttu', '..tTtu', '.tTtuu', 'TTttu.', 'TTtu..', '.tu...']),
    },
    stool: drawn(['aAAAAAAAAAah', '.hhhhhhhhhh.', '..a......a..', '..a......a..', '..aHHHHHHa..', '.aa......aa.', '.a........a.']),
    paperSign: drawn(['fffffff', 'ffRRRff', 'fRffRff', 'fffRRff', 'ffRffff', 'fffffff', 'ffRffff', 'fffffff']),
  };

  // ---- the notes: C D E G A and again C D E, so everything that is written sounds friendly. The first row is the highest.
  const NOTES = [76, 74, 72, 69, 67, 64, 62, 60];
  const frequencyOf = (note) => 440 * 2 ** ((note - 69) / 12);
  const TEMPOS = [{ name: 'Stroll', speed: 3.4 }, { name: 'Trot', speed: 4.6 }, { name: 'Gallop', speed: 6 }]; // steps a second
  const SWING = 0.12; // every second step comes a little late: that is what makes them hop
  const heardAt = (step) => step + (step % 2 ? SWING : 0);
  const LONGEST = 3; // steps; the singers hold a note until their next one, but not longer than this

  // ---- one voice for each musician. "at" is when it begins, by the clock of the audio context, "long" how many seconds the
  // note may last. Every voice is loud at once, so the ear hears it exactly when the eye sees it.
  const halfTones = (count) => 2 ** (count / 12);
  function osc(context, type, frequency, at, until) {
    const source = context.createOscillator();
    source.type = type;
    source.frequency.setValueAtTime(frequency, at);
    source.start(at);
    source.stop(until);
    return source;
  }
  function knob(context, value = 0) {
    const gain = context.createGain();
    gain.gain.value = value;
    return gain;
  }
  function filter(context, type, frequency, quality = 0.7) {
    const node = context.createBiquadFilter();
    node.type = type;
    node.frequency.value = frequency;
    node.Q.value = quality;
    return node;
  }
  // Up within "attack" seconds, stays, and is gone at the end.
  function swell(param, at, long, peak, attack = 0.012, release = 0.06) {
    const end = at + Math.max(long, attack + release);
    param.setValueAtTime(0, at);
    param.linearRampToValueAtTime(peak, at + attack);
    param.setValueAtTime(peak * 0.86, end - release);
    param.linearRampToValueAtTime(0, end);
    return end;
  }
  // Loud at once, and then it dies away like a bell or a string.
  function strike(param, at, peak, seconds, attack = 0.003) {
    param.setValueAtTime(0, at);
    param.linearRampToValueAtTime(peak, at + attack);
    param.exponentialRampToValueAtTime(peak * 0.001, at + seconds);
    param.linearRampToValueAtTime(0, at + seconds + 0.02);
    return at + seconds + 0.02;
  }

  const hissBuffers = new WeakMap();
  function hiss(context, at, until) {
    if (!hissBuffers.has(context)) {
      const buffer = context.createBuffer(1, Math.floor(context.sampleRate / 2), context.sampleRate);
      buffer.getChannelData(0).forEach((_, i, data) => { data[i] = noiseAt(i, 3, 5) * 2 - 1; });
      hissBuffers.set(context, buffer);
    }
    const source = context.createBufferSource();
    source.buffer = hissBuffers.get(context);
    source.loop = true;
    source.start(at);
    source.stop(until);
    return source;
  }

  // Each returns the source that ends last.
  const VOICES_OF = {
    // m-i-a-o-w: the mouth opens and closes, the tone slides up into the note and hangs down at the end
    cat(context, out, frequency, at, long) {
      const length = Math.min(long * 0.94, 0.75);
      const gain = knob(context);
      const end = swell(gain.gain, at, length, 0.5, 0.018, 0.09);
      const throat = filter(context, 'lowpass', 700, 5);
      throat.frequency.setValueAtTime(700, at);
      throat.frequency.exponentialRampToValueAtTime(2300, at + length * 0.35);
      throat.frequency.exponentialRampToValueAtTime(650, end);
      const voice = osc(context, 'sawtooth', frequency * halfTones(-2.5), at, end + 0.02);
      const body = osc(context, 'triangle', frequency * halfTones(-2.5), at, end + 0.02);
      [voice, body].forEach((source) => {
        source.frequency.exponentialRampToValueAtTime(frequency, at + 0.055);
        source.frequency.setValueAtTime(frequency, end - 0.07);
        source.frequency.exponentialRampToValueAtTime(frequency * halfTones(-2), end);
      });
      if (length > 0.3) {
        const shake = osc(context, 'sine', 6.2, at + 0.12, end);
        const depth = knob(context, frequency * 0.011);
        shake.connect(depth);
        depth.connect(voice.frequency);
        depth.connect(body.frequency);
      }
      const edge = knob(context, 0.2);
      voice.connect(edge).connect(throat);
      body.connect(throat);
      throat.connect(gain).connect(out);
      return voice;
    },
    // A croak is a low tone that stutters.
    frog(context, out, frequency, at, long) {
      const length = clamp(long * 0.8, 0.14, 0.3);
      const low = frequency / 2;
      const gain = knob(context);
      const end = swell(gain.gain, at, length, 0.6, 0.008, 0.06);
      const belly = filter(context, 'lowpass', 900, 2.5);
      belly.frequency.setValueAtTime(1500, at);
      belly.frequency.exponentialRampToValueAtTime(420, end);
      const voice = osc(context, 'square', low, at, end + 0.02);
      const body = osc(context, 'triangle', low, at, end + 0.02);
      const stutter = knob(context, 0.62);
      const flutter = osc(context, 'square', 24, at, end + 0.02);
      const depth = knob(context, 0.34);
      flutter.connect(depth).connect(stutter.gain);
      const edge = knob(context, 0.3);
      voice.connect(edge).connect(belly);
      body.connect(belly);
      belly.connect(stutter).connect(gain).connect(out);
      return voice;
    },
    // Quack: a thin reed that falls off the note at the end.
    duck(context, out, frequency, at, long) {
      const length = clamp(long * 0.6, 0.11, 0.17);
      const gain = knob(context);
      const end = swell(gain.gain, at, length, 0.55, 0.006, 0.05);
      const beak = filter(context, 'bandpass', 1500, 1.6);
      beak.frequency.setValueAtTime(900, at);
      beak.frequency.exponentialRampToValueAtTime(2100, at + length * 0.3);
      beak.frequency.exponentialRampToValueAtTime(1000, end);
      const voice = osc(context, 'sawtooth', frequency * halfTones(1), at, end + 0.02);
      voice.frequency.exponentialRampToValueAtTime(frequency, at + 0.03);
      voice.frequency.setValueAtTime(frequency, at + length * 0.62);
      voice.frequency.exponentialRampToValueAtTime(frequency * halfTones(-3), end);
      const body = osc(context, 'triangle', frequency, at, end + 0.02);
      const soft = knob(context, 0.36);
      voice.connect(beak).connect(gain);
      body.connect(soft).connect(gain);
      gain.connect(out);
      return voice;
    },
    // A wooden spoon on a helmet: a bell with a dent.
    knight(context, out, frequency, at) {
      let last = null;
      [[2, 0.3, 0.62, 'triangle'], [5.52, 0.1, 0.24, 'sine'], [8.9, 0.05, 0.1, 'sine']].forEach(([times, peak, seconds, type]) => {
        const gain = knob(context);
        const end = strike(gain.gain, at, peak, seconds);
        const source = osc(context, type, frequency * times, at, end);
        source.connect(gain).connect(out);
        last ??= source;
      });
      const tap = knob(context);
      hiss(context, at, strike(tap.gain, at, 0.16, 0.03, 0.001)).connect(filter(context, 'bandpass', 2600, 1.2)).connect(tap).connect(out);
      return last;
    },
    // Cuck-oo: a little flute, a third too high at first.
    clock(context, out, frequency, at, long) {
      const length = clamp(long * 0.9, 0.16, 0.34);
      const gain = knob(context);
      const end = swell(gain.gain, at, length, 0.34, 0.014, 0.08);
      const pipe = osc(context, 'triangle', frequency * 2 * halfTones(3), at, end + 0.02);
      pipe.frequency.setValueAtTime(frequency * 2 * halfTones(3), at + 0.035);
      pipe.frequency.exponentialRampToValueAtTime(frequency * 2, at + 0.06);
      const air = knob(context);
      hiss(context, at, strike(air.gain, at, 0.05, 0.09, 0.002)).connect(filter(context, 'highpass', 2500)).connect(air).connect(out);
      pipe.connect(gain).connect(out);
      return pipe;
    },
    // A string of the harp.
    spider(context, out, frequency, at) {
      const gain = knob(context);
      const end = strike(gain.gain, at, 0.5, 0.95);
      const wood = filter(context, 'lowpass', 3200, 1);
      wood.frequency.setValueAtTime(4200, at);
      wood.frequency.exponentialRampToValueAtTime(700, at + 0.4);
      const string = osc(context, 'triangle', frequency, at, end);
      const bright = osc(context, 'square', frequency * 1.003, at, end);
      const edge = knob(context, 0.16);
      bright.connect(edge).connect(wood);
      string.connect(wood).connect(gain).connect(out);
      return string;
    },
    // A hinge that has always wanted to be a cello.
    door(context, out, frequency, at, long) {
      const length = Math.min(long * 0.96, 0.9);
      const low = frequency / 2;
      const gain = knob(context);
      const end = swell(gain.gain, at, length, 0.42, 0.02, 0.1);
      const wood = filter(context, 'lowpass', 1100, 3);
      wood.frequency.setValueAtTime(600, at);
      wood.frequency.linearRampToValueAtTime(1500, at + length * 0.6);
      wood.frequency.linearRampToValueAtTime(700, end);
      const hinge = osc(context, 'sawtooth', low * halfTones(-4), at, end + 0.02);
      hinge.frequency.exponentialRampToValueAtTime(low, at + 0.06);
      const second = osc(context, 'sawtooth', low * 1.006, at, end + 0.02);
      const grain = knob(context, 0.75);
      const rub = osc(context, 'triangle', 17, at, end + 0.02);
      const depth = knob(context, 0.22);
      rub.connect(depth).connect(grain.gain);
      const half = knob(context, 0.5);
      second.connect(half).connect(wood);
      hinge.connect(wood).connect(grain).connect(gain).connect(out);
      return hinge;
    },
    // Both paws on the belly.
    bear(context, out, frequency, at) {
      const low = frequency / 2;
      const gain = knob(context);
      const end = strike(gain.gain, at, 0.95, 0.42);
      const skin = osc(context, 'triangle', low * 2.6, at, end);
      skin.frequency.exponentialRampToValueAtTime(low, at + 0.05);
      const slap = knob(context);
      hiss(context, at, strike(slap.gain, at, 0.4, 0.07, 0.001)).connect(filter(context, 'lowpass', 900)).connect(slap).connect(out);
      skin.connect(gain).connect(out);
      return skin;
    },
  };

  // In the throne room nobody shouts: the same tune on softer things, so that the guests can still be understood.
  const softFlute = (times, peak) => (context, out, frequency, at, long) => {
    const gain = knob(context);
    const end = swell(gain.gain, at, Math.min(long * 0.92, 0.9), peak, 0.02, 0.12);
    const pipe = osc(context, 'triangle', frequency * times, at, end + 0.02);
    pipe.connect(gain).connect(out);
    return pipe;
  };
  const softString = (times, peak, seconds) => (context, out, frequency, at) => {
    const gain = knob(context);
    const end = strike(gain.gain, at, peak, seconds, 0.005);
    const string = osc(context, 'triangle', frequency * times, at, end);
    string.connect(gain).connect(out);
    return string;
  };
  const SOFT_VOICES = {
    cat: softFlute(1, 0.42), frog: softString(0.5, 0.62, 0.5), duck: softString(1, 0.5, 0.3), knight: softString(2, 0.26, 0.6),
    clock: softFlute(2, 0.2), spider: softString(1, 0.5, 0.9), door: softFlute(0.5, 0.42), bear: softString(0.5, 0.75, 0.32),
  };

  // Everybody has a place from left to right, for the ears as well. LOUDNESS makes them equal.
  const WIDTH = { frog: -0.45, cat: -0.2, duck: 0.12, knight: 0.4, bear: -0.3, spider: 0, door: 0.25, clock: 0.5 };
  const LOUDNESS = { cat: 0.78, frog: 0.88, duck: 1.9, knight: 1.9, clock: 1, spider: 1.27, door: 1.15, bear: 1.25 };
  const ECHO = { seconds: 0.23, back: 0.26 };

  // The voices, their places, a little echo and a soft limit. One band belongs to one audio context and is used until the
  // king leaves; what was ordered and not yet heard is dropped with it.
  class Band {
    constructor(context, { volume, echo, voices = VOICES_OF, dull = 0 }) {
      this.context = context;
      this.voices = voices;
      this.sounding = 0; // notes that are not over yet
      this.out = knob(context, 0);
      this.out.gain.setTargetAtTime(volume, context.currentTime, 0.05);
      const limit = context.createWaveShaper();
      limit.curve = Float32Array.from({ length: 257 }, (_, i) => Math.tanh(((i - 128) / 128) * 1.6) / 1.6);
      const sum = knob(context, 0.5);
      const delay = context.createDelay(1);
      delay.delayTime.value = ECHO.seconds;
      this.feedback = knob(context, ECHO.back);
      const wet = knob(context, echo);
      const dark = filter(context, 'lowpass', 1900);
      sum.connect(limit);
      sum.connect(delay).connect(dark).connect(wet).connect(limit);
      dark.connect(this.feedback).connect(delay);
      if (dull) limit.connect(filter(context, 'lowpass', dull)).connect(this.out);
      else limit.connect(this.out);
      this.out.connect(context.destination);
      this.places = Object.fromEntries(Object.keys(VOICES_OF).map((who) => {
        const place = context.createStereoPanner();
        place.pan.value = WIDTH[who];
        place.connect(sum);
        return [who, place];
      }));
    }

    play(who, note, at, long, loudness = 1, voices = this.voices) {
      const gain = knob(this.context, LOUDNESS[who] * loudness);
      gain.connect(this.places[who]);
      this.sounding += 1;
      voices[who](this.context, gain, frequencyOf(note), at, long).onended = () => {
        this.sounding -= 1;
        gain.disconnect();
      };
    }

    setVolume(volume) {
      this.out.gain.setTargetAtTime(volume, this.context.currentTime, 0.08);
    }

    close() {
      this.out.gain.setTargetAtTime(0, this.context.currentTime, 0.04);
      const { out, feedback } = this;
      feedback.disconnect();
      if (this.context.state === 'running') setTimeout(() => out.disconnect(), 400);
      else out.disconnect();
    }
  }

  // ---- a tune is a row of 128 letters: eight for each step from high to low, "." or the number of the musician.
  const ORDER = ['cat', 'frog', 'duck', 'knight', 'clock', 'spider', 'door', 'bear'];
  const EMPTY = '.'.repeat(STEPS * ROWS);
  const spotOf = (step, row) => step * ROWS + row;
  const isTune = (value) => typeof value === 'string' && value.length === EMPTY.length && /^[.1-8]*$/.test(value);

  // Written as one line for each musician: the row of his note on every step.
  function compose(lines) {
    const letters = [...EMPTY];
    Object.entries(lines).forEach(([who, line]) => line.split(' ').join('').split('').forEach((row, step) => {
      if (row !== '.') letters[spotOf(step, Number(row))] = String(ORDER.indexOf(who) + 1);
    }));
    return letters.join('');
  }

  // Songs that everybody at court knows. Those with musicians who have not come yet wait in the cupboard.
  const OLD_SONGS = [
    { seed: 41, tempo: 1, lines: { cat: '4.32 .34. 5.43 4...', frog: '7..7 4... 3..3 4.7.' } },
    { seed: 97, tempo: 2, lines: { cat: '2.23 4.5. 6.65 4.2.', frog: '7.4. 7.4. 6.4. 7.7.' } },
    { seed: 158, tempo: 0, lines: { cat: '0..1 2.3. 4.32 ....', frog: '7... 3... 4... 7.4.' } },
    { seed: 203, tempo: 1, lines: { cat: '4.42 .... 4.23 ....', duck: '.... 3.44 .... 4.55', frog: '7... 4.7. 7... 6.7.' } },
    { seed: 266, tempo: 0, needs: ['spider'], lines: { spider: '7.54 .2.4 3.5. 4.6.', cat: '..0. 1... ..2. 3...', frog: '.... .... 7... ..7.' } },
    { seed: 311, tempo: 2, needs: ['bear'], lines: { bear: '7... 7.7. 7... 7.7.', cat: '4.32 .... 4.32 1.2.', duck: '.... 5.55 .... ..5.', frog: '..4. .... ..4. 4...', spider: '.... 2.3. .... ....' } },
  ].map(({ seed, tempo, lines }) => ({ seed, tempo, notes: compose(lines), needs: Object.keys(lines) }));

  // ---- the title is there first, only the notes are missing. How it begins depends on the speed.
  const DANCES = [
    ['Lullaby', 'Waltz', 'Slow March', 'Ballad', 'Evening Song'],
    ['Song', 'March', 'Minuet', 'Dance', 'Ode'],
    ['Polka', 'Jig', 'Gallop', 'Wild Dance', 'Escape'],
  ];
  const KINDS_OF_THINGS = [
    'Damp', 'Lost', 'Second', 'Borrowed', 'Very Small', 'Unpaid', 'Royal', 'Wobbly', 'Cold', 'Left', 'Secret', 'Itchy', 'Runaway', 'Half-Eaten', 'Noisy', 'Forgotten', 'Lonely', 'Upside-Down', 'Proud', 'Suspicious',
  ];
  const THINGS = [
    'Sock', 'Turnip', 'Spoon', 'Goose', 'Pudding', 'Ladder', 'Beard', 'Umbrella', 'Cheese', 'Button', 'Moustache', 'Teapot', 'Cabbage', 'Wig', 'Bucket', 'Trousers', 'Dumpling', 'Wheelbarrow', 'Slipper', 'Potato', 'Elbow', 'Pillow', 'Snail',
  ];
  const oneOf = (list, seed, salt) => list[Math.floor(noiseAt(seed, salt, 11) * list.length)];
  const titleOf = ({ seed, tempo }) => `${oneOf(DANCES[tempo], seed, 1)} of the ${oneOf(KINDS_OF_THINGS, seed, 2)} ${oneOf(THINGS, seed, 3)}`;

  // ---- what there is to know about a tune
  function readTune(letters) {
    const steps = Array.from({ length: STEPS }, (_, step) => [...letters.slice(step * ROWS, (step + 1) * ROWS)]
      .flatMap((letter, row) => (letter === '.' ? [] : [{ step, row, who: ORDER[letter - 1] }])));
    const notes = steps.flat();
    const of = (who) => notes.filter((note) => note.who === who);
    return {
      steps, notes, of,
      count: notes.length,
      players: ORDER.filter((who) => of(who).length > 0),
      line: steps.filter((step) => step.length > 0).map(([highest]) => highest.row), // the highest note of every step
      isSilent: (from, to) => steps.slice(from - 1, to).every((step) => step.length === 0), // as people count, from 1
    };
  }
  // The longest row of notes in which every next one fits the one before.
  function longestRow(line, isNext) {
    let best = Math.min(1, line.length);
    line.reduce((length, row, i) => {
      const now = i > 0 && isNext(line[i - 1], row) ? length + 1 : 1;
      best = Math.max(best, now);
      return now;
    }, 0);
    return best;
  }

  // ---- the wishes of the listeners. Every wish has one to three parts, and each part has a tick of its own, so the king sees
  // what is still missing while he writes. part: [what stands there, test(tune), how far it is(tune)]
  const atLeast = (least) => [`${least} notes or more`, ({ count }) => count >= least, ({ count }) => `${count}`];
  const isHigh = ({ row }) => row < ROWS / 2;
  // gold: what he throws onto the stage in a hamlet, and one piece more for every musician above two.
  const PAID = { least: 10, most: 20 };
  const WISHES = {
    noDuck: { needs: ['duck'], gold: 10, words: 'Something without the duck, please. The duck knows why.', thanks: 'Lovely. Not one quack. It must have hurt him so.', parts: [['Nothing for the duck', ({ of }) => of('duck').length === 0], atLeast(8)] },
    high: { gold: 10, words: 'Only high notes, please. The low ones creep under my chair and tickle me.', thanks: 'Every note went straight into my ears!', parts: [['All in the upper half', ({ count, notes }) => count > 0 && notes.every(isHigh)], atLeast(6)] },
    low: { gold: 10, words: 'Only low notes, please. High ones wake my tooth, and it has just gone to sleep.', thanks: 'My tooth slept through all of it. Thank you both.', parts: [['All in the lower half', ({ count, notes }) => count > 0 && !notes.some(isHigh)], atLeast(6)] },
    short: { gold: 10, words: 'Three notes and then nothing. I have to go.', thanks: 'Perfect. I was already at the door.', parts: [['Exactly 3 notes', ({ count }) => count === 3, ({ count }) => `${count}`], ['Nothing after step 4', ({ isSilent }) => isSilent(5, 16)]] },
    stairs: { gold: 12, words: 'Play me a staircase that goes up! At home I only have a ladder.', thanks: 'I am out of breath, and I was sitting all the time!', parts: [['5 notes in a row, each one higher', ({ line }) => longestRow(line, (a, b) => b < a) >= 5, ({ line }) => `${longestRow(line, (a, b) => b < a)}`]] },
    slide: { gold: 12, words: 'I dropped a pea down the cellar stairs, and it sounded so good. Can you play that?', thanks: 'That is my pea! I would know it anywhere.', parts: [['5 notes in a row, each one lower', ({ line }) => longestRow(line, (a, b) => b > a) >= 5, ({ line }) => `${longestRow(line, (a, b) => b > a)}`]] },
    frogSolo: { gold: 12, words: 'Let the frog play alone for a while. Nobody ever lets him finish.', thanks: 'He finished! Look at his face. It is all mouth.', parts: [['A quarter with only the frog', ({ steps }) => [0, 4, 8, 12].some((from) => { const part = steps.slice(from, from + 4).flat(); return part.length >= 3 && part.every(({ who }) => who === 'frog'); })], ['3 notes for him there', ({ steps }) => [0, 4, 8, 12].some((from) => steps.slice(from, from + 4).flat().filter(({ who }) => who === 'frog').length >= 3)]] },
    cough: { gold: 12, words: 'Please leave a hole in the middle. I have a cough and do not want to disturb anybody.', thanks: 'Khm! Just in time. You are a very polite composer.', parts: [['Nothing from step 7 to step 10', ({ count, isSilent }) => count > 0 && isSilent(7, 10)], ['Notes before and after it', ({ isSilent }) => !isSilent(1, 6) && !isSilent(11, 16)], atLeast(6)] },
    wakeUp: { gold: 14, words: 'I always sleep at concerts. Could everybody be loud at once at the end, so I can clap?', thanks: 'WHAT? Oh! Bravo! I heard every single note!', parts: [['3 notes at once on step 15 or 16', ({ steps }) => steps[14].length >= 3 || steps[15].length >= 3], atLeast(6)] },
    four: { gold: 12, words: 'I can only count to four. Could there be a note every time I say one?', thanks: 'One! One! One! One! I got all of them!', parts: [['Notes on steps 1, 5, 9 and 13', ({ steps }) => [0, 4, 8, 12].every((step) => steps[step].length > 0), ({ steps }) => `${[0, 4, 8, 12].filter((step) => steps[step].length > 0).length} of 4`]] },
    twice: { gold: 14, words: 'I always come too late. Could the second half be the same as the first half?', thanks: 'I was late, and I have not missed anything. A miracle!', parts: [['Both halves are the same', ({ count, steps }) => count > 0 && steps.slice(0, 8).every((step, i) => step.map(({ row, who }) => row + who).join() === steps[i + 8].map(({ row, who }) => row + who).join())], atLeast(8)] },
    quarrel: { gold: 12, words: 'The cat and the frog both like me, so they quarrel. Never let them play at the same time!', thanks: 'Peace at last. The cat even nodded at him. Almost.', parts: [['Never both on one step', ({ steps }) => !steps.some((step) => step.some(({ who }) => who === 'cat') && step.some(({ who }) => who === 'frog'))], ['3 notes for the cat', ({ of }) => of('cat').length >= 3, ({ of }) => `${of('cat').length}`], ['3 notes for the frog', ({ of }) => of('frog').length >= 3, ({ of }) => `${of('frog').length}`]] },
    everybody: { needs: ['duck'], gold: 14, words: 'I have knitted a scarf for each musician. Nobody may sit there and do nothing!', thanks: 'All of them, and all in the scarf! I must sit down.', parts: [['Everybody has a note', ({ players }) => players.length >= musicLife.joined.length, ({ players }) => `${players.length} of ${musicLife.joined.length}`]] },
    alone: { gold: 12, words: 'I can only look at one thing at a time. One musician, please. The others may hold hands.', thanks: 'So clear! So simple! The others looked lovely too.', parts: [['Only one musician plays', ({ players }) => players.length === 1, ({ players }) => `${players.length}`], atLeast(7)] },
    fast: { gold: 10, words: 'Quickly, please! I have left my goose alone with the picnic.', thanks: 'Wonderful, thank you, goodbye! GERALD! PUT THAT DOWN!', parts: [['At a gallop', (tune, tempo) => tempo === 2], atLeast(8)] },
    slow: { gold: 10, words: 'Nice and slow, please. I have brought my snail, and he likes to follow.', thanks: 'He followed it! He is at step nine now. We shall wait.', parts: [['At a stroll', (tune, tempo) => tempo === 0], atLeast(6)] },
    noGaps: { gold: 14, words: 'I have paid for sixteen steps, and I want something on every one of them!', thanks: 'Sixteen! I counted with my fingers, and then with his.', parts: [['A note on every step', ({ steps }) => steps.every((step) => step.length > 0), ({ steps }) => `${steps.filter((step) => step.length > 0).length} of 16`]] },
    onlyOnce: { gold: 12, words: 'The very highest note, but only once! I want to look forward to it.', thanks: 'THERE it was! Did you see it? I waved.', parts: [['1 note on the top line', ({ notes }) => notes.filter(({ row }) => row === 0).length === 1, ({ notes }) => `${notes.filter(({ row }) => row === 0).length}`], atLeast(8)] },
    mole: { gold: 10, words: 'Nothing on the lowest line, please. That is where my mole lives, and he works at night.', thanks: 'Not a sound from below. He sends you a small heap.', parts: [['The lowest line is empty', ({ notes }) => !notes.some(({ row }) => row === ROWS - 1)], atLeast(8)] },
    moreCat: { gold: 12, words: 'More cat! I have come for the cat. The others can play, but politely.', thanks: 'MEOW! Sorry. I mean: bravo. She is my hero.', parts: [['More cat than all others together', ({ count, of }) => of('cat').length * 2 > count], ['Somebody else plays too', ({ players }) => players.length > 1 && players.includes('cat')], atLeast(8)] },
    again: { gold: 10, words: 'Could you play one note four times? I want to learn it by heart and take it home.', thanks: 'La, la, la, la. I have it! I will put it on the shelf.', parts: [['The same note 4 times in a row', ({ line }) => longestRow(line, (a, b) => a === b) >= 4, ({ line }) => `${longestRow(line, (a, b) => a === b)}`]] },
    jumps: { gold: 12, words: 'I like big jumps! From the cellar to the roof, twice, like my cat at midnight.', thanks: 'Hop! Hop! My stomach is still up there somewhere.', parts: [['2 jumps from the lowest 2 lines to the top 2', ({ line }) => countJumps(line) >= 2, ({ line }) => `${countJumps(line)}`]] },
    frame: { gold: 12, words: 'I make picture frames. One note at the start, one at the end, and very little between.', thanks: 'What a frame! I hardly noticed there was no picture.', parts: [['Notes on steps 1 and 16', ({ steps }) => steps[0].length > 0 && steps[15].length > 0], ['Not more than 5 notes', ({ count }) => count > 0 && count <= 5, ({ count }) => `${count}`]] },
    ten: { gold: 12, words: 'Exactly ten notes, please. One for each toe. I have taken off my shoes.', thanks: 'Ten! And now all of them are cold. Bravo!', parts: [['Exactly 10 notes', ({ count }) => count === 10, ({ count }) => `${count}`]] },
    dents: { needs: ['knight'], gold: 14, words: 'That knight has had my ladder since spring. I would like to hear his helmet. Often.', thanks: 'Ahh. That was for the ladder. Now we are friends.', parts: [['6 notes for the knight', ({ of }) => of('knight').length >= 6, ({ of }) => `${of('knight').length}`]] },
    drum: { needs: ['bear'], gold: 14, words: 'My feet never know when to begin. Could the bear tell them, on one, five, nine and thirteen?', thanks: 'Left! Right! Left! Other left! I am dancing!', parts: [['The bear on steps 1, 5, 9 and 13', ({ steps }) => [0, 4, 8, 12].every((step) => steps[step].some(({ who }) => who === 'bear')), ({ steps }) => `${[0, 4, 8, 12].filter((step) => steps[step].some(({ who }) => who === 'bear')).length} of 4`], ['Somebody else plays too', ({ players }) => players.length > 1]] },
    lateDoor: { needs: ['door'], gold: 14, words: 'Nobody goes through that door before the second half, please. There is a draught.', thanks: 'My hat stayed on for eight whole steps. A record!', parts: [['No door before step 9', ({ of }) => !of('door').some(({ step }) => step < 8)], ['2 notes for the door after that', ({ of }) => of('door').filter(({ step }) => step >= 8).length >= 2, ({ of }) => `${of('door').filter(({ step }) => step >= 8).length}`], atLeast(6)] },
    lunch: { needs: ['clock'], gold: 14, words: 'When the cuckoo calls, I go to lunch. So only at the very end, please, or I miss it all.', thanks: 'Cuckoo! Lunch! Best concert I have ever left.', parts: [['The cuckoo calls after step 12', ({ of }) => of('clock').some(({ step }) => step >= 12)], ['And not before', ({ of }) => of('clock').length > 0 && !of('clock').some(({ step }) => step < 12)], atLeast(6)] },
    shySpider: { needs: ['spider'], gold: 14, words: 'The spider is shy. If she begins all alone, nobody can say she was too late.', thanks: 'She waved at me! With four of them!', parts: [['The first 3 notes are hers alone', ({ steps }) => { const first = steps.filter((step) => step.length > 0).slice(0, 3); return first.length === 3 && first.every((step) => step.every(({ who }) => who === 'spider')); }], ['Then somebody else joins in', ({ players }) => players.length > 1 && players.includes('spider')]] },
    noTwoTogether: { gold: 12, words: 'One after the other, please, never two at once! We do it like that at home, with the bath.', thanks: 'Everybody waited his turn. My children should see this.', parts: [['Never 2 notes on one step', ({ count, steps }) => count > 0 && steps.every((step) => step.length < 2)], atLeast(9)] },
  };
  function countJumps(line) {
    return line.filter((row, i) => i > 0 && line[i - 1] >= ROWS - 2 && row < 2).length;
  }

  // ---- who plays, and how they come: some stand in the hall one day and ask, the others have heard a good concert
  const FIRST_PLAYERS = ['cat', 'frog'];
  const PLAYERS = {
    cat: { title: 'The cat', about: 'She sings everything with her eyes closed. It is all about fish.' },
    frog: { title: 'The frog', about: 'He sings the low part. It comes from very far down.' },
    duck: { title: 'The duck', after: 1, about: 'It cannot quack while it sits. We have tried.', chair: 'This chair is wet. Somebody has waited here for a really good concert.' },
    knight: { title: 'The knight', about: 'He hits his own helmet. It was his idea.', chair: 'There is a wooden spoon on this chair. Its owner may ask for you in the hall.' },
    clock: { title: 'The cuckoo', about: 'She is never on time, but always in time.', chair: 'A nail in the wall, and nothing on it. Tick, says the wall hopefully.' },
    spider: { title: 'The spider', after: 3, about: 'She has made the strings herself. Do not ask how.', chair: 'Somebody has spun a tiny ticket here. It says: after three good concerts.' },
    door: { title: 'The door', about: 'It creaks in tune since the wet autumn. Somebody lives behind it.', chair: 'There is a draught here. One day a man will bring something against it.' },
    bear: { title: 'The bear', after: 6, about: 'He is the drummer, and he is also the drum.', chair: 'This chair is broken. Somebody big sat here. He will come after six good concerts.' },
  };
  ITEMS.musicSpoon = (layer, x, y, side) => {
    const box = boxAt(layer, x, side);
    box(1, y - 6, 1, 9, P.wood[3]);
    box(0, y - 10, 3, 4, P.wood[4]);
    box(1, y - 9, 1, 2, P.wood[3]);
  };
  ITEMS.musicClock = thing(['....U....', '..UUtUU..', 'UUttttuUU', '.aaLLLaa.', '.aaybLaa.', '.aaaaaaa.', '.affffWa.', '.afEEffa.', '.affEffa.', '.aaaaaaa.', '..y...y..', '..y...y..'].map((row) => row.replaceAll('f', 'p').replaceAll('a', 't')), -1, 6);
  ITEMS.musicDoor = thing([
    'TTTTTTTTT', 'TttttttuT', 'TtuuuutuT', 'TtuttTtuT', 'TtuttTtuT', 'TtuttTtuT', 'TtTTTTtuT', 'TttttttuT', 'TttttgyuT', 'TttttttuT', 'TtuuuutuT', 'TtuttTtuT', 'TtuttTtuT', 'TtuttTtuT', 'TtTTTTtuT', 'TttttttuT', 'uuuuuuuuu',
  ], -1, 10);
  const APPLICANTS = {
    knight: {
      person: { name: 'Sir Dunstan Dent', voice: 'stranger', tone: -2.6, mark: 'armour', rank: 'noble', look: { hair: 'brown', top: 'stone', legs: 'stone', hat: 'helmet', tabard: true, item: 'musicSpoon' } },
      words: 'I hit my own helmet, Your Majesty, and it sounds lovely! May I do it in your orchestra?',
      wordsAgain: 'Clonk! I have practised, Your Majesty. The dent is deeper now! May I join the orchestra?',
      thanks: 'CLONK! Excuse me. I get excited.', sorry: 'Clonk. That was the sad one.',
      change: { gold: -10, people: 2 }, news: 'A knight with a wooden spoon moved into the music room.',
    },
    clock: {
      person: { name: 'Wilma Quarterpast', voice: 'tilda', tone: 2.2, mark: 'pair', look: { hair: 'brown', skin: 'tan', top: 'teal', skirt: true, hat: 'bun', face: 'glasses', item: 'musicClock' } },
      words: 'My cuckoo is always late, Your Majesty, but never out of tune! May she sing for you?',
      wordsAgain: 'My cuckoo sings at night now, Your Majesty. My husband too. May she move in with you?',
      thanks: 'She says thank you. She will say it again in an hour.', sorry: 'Home, then. She says it is already yesterday.',
      change: { gold: -20, people: 1 }, news: 'The cuckoo of Wilma Quarterpast now lives in the music room.',
    },
    door: {
      person: { name: 'Humbert Lintel', voice: 'basil', tone: 0.1, mark: 'sit', look: { hair: 'black', skin: 'umber', top: 'red', legs: 'brown', apron: true, hat: 'cap', capColor: 'green', item: 'musicDoor' } },
      words: 'My door creaks so well that my family claps, Your Majesty! May it play in your orchestra?',
      wordsAgain: 'I have oiled the door, Your Majesty. Now it creaks higher! Will your orchestra take it?',
      thanks: 'Goodbye, my door! Now I will climb in by the window.', sorry: 'Then I hang it up again. The cat is waiting inside.',
      change: { wood: -2, gold: 20 }, news: 'Humbert Lintel gave his front door to the orchestra. He sounds cold.',
    },
  };
  const APPLICANT_RESTS = 4; // days after a no

  SPECIALS.musician = {
    from: 13, every: 4,
    next: (present, day) => musicLife.nextApplicant(present, day),
    requestOf: (who) => (Object.hasOwn(APPLICANTS, who) ? musicLife.requestOf(who) : null),
  };

  // ---- the tune in the hall: softer, in other keys, and with rests, so that nobody gets tired of it.
  // Half tones for each round, null is a rest; once in a while the real orchestra can be heard from behind the wall.
  const HALL_ROUNDS = [0, 0, 5, 0, null, { shift: 0, isReal: true }, 5, 7, 0, null, null];
  const VOLUME = { hall: 0.27, room: 0.4 };
  const AHEAD = 0.18; // seconds; so early a note is ordered

  // Which note is heard when. "position" is what can be heard at this moment, in steps since the beginning. While there is sound
  // it follows the clock of the loudspeaker, otherwise that of the pictures.
  class Score {
    constructor({ tune, plan = () => ({ shift: 0 }), makeBand, onHit = () => {}, onStep = () => {}, onOrder = () => {} }) {
      Object.assign(this, { tune, plan, makeBand, onHit, onStep, onOrder });
      this.band = null;
      this.latency = null;
      this.begin(0);
    }

    begin(position) {
      this.position = position;
      this.next = Math.ceil(position); // the first step that has not been ordered
      this.orders = [];
      this.anchor = null;
      this.speed = TEMPOS[this.tune()?.tempo ?? 1].speed;
      this.lastStep = this.next - 1;
      this.hush();
    }

    hush() {
      this.band?.close();
      this.band = null;
    }

    static get isHeard() {
      return Boolean(sound.context) && !sound.isSilent && sound.context.state === 'running';
    }

    // Two pieces of the way are known, for the moment when the tempo changes.
    timeOf(position) {
      const { time, step, speed } = this.anchor;
      return time + (position - step) / speed;
    }

    pieceAt(time) {
      const { anchor } = this;
      return anchor.before && time < anchor.time ? anchor.before : anchor;
    }

    update(delta) {
      const { context } = sound;
      const { speed } = TEMPOS[this.tune().tempo];
      if (Score.isHeard) {
        const latency = context.outputLatency || context.baseLatency || 0;
        this.latency = this.latency === null ? latency : this.latency + (latency - this.latency) * Math.min(1, delta * 3);
        const now = context.currentTime + PICTURE_DELAY - this.latency; // what is heard when this picture is seen
        if (!this.band) {
          this.band = this.makeBand(context);
          this.anchor = { time: now, step: this.position, speed };
          this.next = this.lastStep + 1;
          this.orders = [];
        }
        if (speed !== this.anchor.speed) {
          const from = Math.max(this.next, this.position);
          this.anchor = { time: this.timeOf(from), step: from, speed, before: { ...this.anchor, before: null } };
        }
        const piece = this.pieceAt(now);
        const heard = piece.step + (now - piece.time) * piece.speed;
        const guess = this.position + delta * piece.speed;
        this.speed = piece.speed;
        const error = heard - guess;
        this.position = Math.abs(error) > speed * 0.05 ? heard : guess + error * 0.2; // the clock of the sound goes in small jumps
        while (this.timeOf(heardAt(this.next)) < context.currentTime + AHEAD) this.order(this.next, this.timeOf(heardAt(this.next)));
      } else {
        if (this.band) this.hush();
        this.speed = speed;
        this.position += delta * speed;
        while (heardAt(this.next) <= this.position) this.order(this.next, null);
      }
      this.tell();
    }

    // All notes of one step. Without a time nobody hears them.
    order(step, at) {
      this.next = step + 1;
      const round = Math.floor(step / STEPS);
      const plan = this.plan(round);
      const tune = this.tune();
      const isLate = at !== null && at < sound.context.currentTime - 0.02;
      if (plan && step >= 0) {
        for (let row = 0; row < ROWS; row += 1) {
          const letter = tune.notes[spotOf(modulo(step, STEPS), row)];
          if (letter === '.') continue;
          const who = ORDER[letter - 1];
          const steps = stepsUntilNext(tune.notes, modulo(step, STEPS), letter);
          const long = steps / TEMPOS[tune.tempo].speed;
          if (at !== null && !isLate) this.band.play(who, NOTES[row] + plan.shift, at, long, plan.loudness, plan.voices);
          this.orders.push({ who, row, step, position: heardAt(step), long });
        }
      }
      this.onOrder(step, isLate ? null : at);
      this.orders.push({ step, position: heardAt(step) });
    }

    // Now they are heard, so now they are seen.
    tell() {
      while (this.orders.length > 0 && this.orders[0].position <= this.position) {
        const order = this.orders.shift();
        if (order.who) this.onHit(order);
        else {
          this.lastStep = order.step;
          this.onStep(order.step);
        }
      }
    }
  }
  const modulo = (value, size) => ((value % size) + size) % size;
  function stepsUntilNext(notes, step, letter) {
    for (let steps = 1; steps < LONGEST; steps += 1) {
      const from = spotOf((step + steps) % STEPS, 0);
      if (notes.slice(from, from + ROWS).includes(letter)) return steps;
    }
    return LONGEST;
  }

  // ---- what is remembered
  const player = wholeFrom(0, ORDER.length - 1);
  const SHEET_EXAMPLE = { notes: isTune, tempo: wholeFrom(0, TEMPOS.length - 1), seed: wholeFrom(0) };
  const WIDEST_LISTENER = 24; // squares, or he does not fit into his box
  const JOY = { every: 4 }; // steps from one nod of the queue to the next

  class MusicLife {
    constructor() {
      this.example = {
        sheets: (value) => Array.isArray(value) && value.length === 3 && value.every((sheet) => fits(sheet, SHEET_EXAMPLE)),
        open: wholeFrom(0, 2), hall: wholeFrom(0, 3), players: [player], greeted: [player], concerts: wholeFrom(0), written: wholeFrom(0),
        refusedOn: listed(wholeFrom(0)), told: [''], wish: maybe({ day: wholeFrom(0), id: '', guest: '', isDone: false }),
      };
      const [first, second] = OLD_SONGS;
      this.sheets = [first, second].map(({ seed, tempo, notes }) => ({ seed, tempo, notes }));
      this.sheets.push({ seed: 5, tempo: 1, notes: EMPTY });
      this.open = 0;
      this.hall = 0; // 1 to 3: this sheet is played in the hall
      this.joined = [...FIRST_PLAYERS];
      this.greeted = [...FIRST_PLAYERS]; // the king has seen them come
      this.concerts = 0; // wishes that came true
      this.written = 0; // notes, until the paper needs no explanation any more
      this.refusedOn = {};
      this.told = []; // wishes that have been there
      this.wish = null;
      this.score = new Score({
        tune: () => this.hallSheet,
        plan: (round) => hallPlan(round),
        makeBand: (context) => new Band(context, { volume: VOLUME.hall, echo: 0.5, voices: SOFT_VOICES, dull: 2600 }),
      });
      this.isPlaying = false;
    }

    get sheet() {
      return this.sheets[this.open];
    }

    get hallSheet() {
      return this.hall > 0 ? this.sheets[this.hall - 1] : null;
    }

    get isOpen() {
      return kingdom.has('music-open');
    }

    has(who) {
      return this.joined.includes(who);
    }

    join(who) {
      if (!this.has(who)) this.joined.push(who);
    }

    // ---- those who ask in the hall
    nextApplicant(present, day) {
      if (!this.isOpen) return null;
      const who = Object.keys(APPLICANTS).find((name) => (
        !this.has(name) && !present.includes(APPLICANTS[name].person.name) && day >= (this.refusedOn[name] ?? -APPLICANT_RESTS) + APPLICANT_RESTS));
      return who ? this.requestOf(who) : null;
    }

    requestOf(who) {
      const { person, words, wordsAgain, news, ...request } = APPLICANTS[who];
      return { ...person, ...request, id: specialId('musician', who), words: who in this.refusedOn ? wordsAgain : words, news: { yes: news } };
    }

    answered(request, accepted) {
      if (!isSpecial(request) || specialKind(request) !== 'musician') return;
      const who = request.id.split(':')[2];
      if (accepted) this.join(who);
      else this.refusedOn[who] = kingdom.day;
    }

    // ---- the listener of the day: somebody who has been in the hall, and a wish that has not been there lately
    get today() {
      if (this.isOpen && this.wish?.day !== kingdom.day) this.wish = this.newWish(kingdom.day);
      return this.wish;
    }

    newWish(day) {
      const canBe = (id) => (WISHES[id].needs ?? []).every((who) => this.has(who));
      const possible = Object.keys(WISHES).filter(canBe);
      if (possible.every((id) => this.told.includes(id))) this.told = this.told.slice(-4);
      const fresh = possible.filter((id) => !this.told.includes(id));
      const id = this.concerts === 0 && fresh.includes('high') ? 'high' : fresh[Math.floor(noiseAt(day, this.told.length, 21) * fresh.length)];
      this.told.push(id);
      return { day, id, guest: this.chooseListener(day), isDone: false };
    }

    chooseListener(day) {
      const { people } = kingdom.part('chronicle');
      const names = Object.keys(people).filter((name) => name !== this.wish?.guest && listenerOf(name)).sort();
      const pool = names.length > 0 ? names : REQUESTS.map(({ name }) => idOf(name));
      const start = Math.floor(noiseAt(day, 4, 31) * pool.length);
      const fitsIn = (name) => {
        const { front, back, height } = figureOf(listenerOf(name).look);
        return front + back <= WIDEST_LISTENER && height <= 34;
      };
      return [...pool.slice(start), ...pool.slice(0, start)].find(fitsIn) ?? idOf(REQUESTS[0].name);
    }

    // The parts of the wish: { label, isDone, now }
    judge(sheet = this.sheet) {
      const tune = readTune(sheet.notes);
      return WISHES[this.today.id].parts.map(([label, test, now]) => ({ label, isDone: test(tune, sheet.tempo), now: now?.(tune) }));
    }

    // Pays at once, so that nobody can lose the coins or get them twice. Returns { gold, newcomer }.
    fulfil() {
      const { wish } = this;
      wish.isDone = true;
      this.concerts += 1;
      const many = readTune(this.sheet.notes).players.length;
      const newcomer = Object.keys(PLAYERS).find((who) => PLAYERS[who].after && PLAYERS[who].after <= this.concerts && !this.has(who)) ?? null;
      if (newcomer) this.join(newcomer);
      kingdom.storybook.news.push(`${listenerOf(wish.guest).name} clapped for the ${titleOf(this.sheet)}.`);
      return { ...grownChange({ gold: clamp(WISHES[wish.id].gold + Math.max(0, many - 2), PAID.least, PAID.most) }), newcomer };
    }

    // ---- in the hall
    morning() {
      this.score.begin(-2);
    }

    // Debts and unrest can be heard. It has to get really better before the band plays its cheerful tunes again.
    isTroubled() {
      const amounts = kingdom.stockBar.amounts();
      this.wasTroubled = amounts.gold < (this.wasTroubled ? ENOUGH_TO_BE_CHEERFUL : 0) || moodOf(amounts) === 'unrest';
      return this.wasTroubled;
    }

    update(delta) {
      const { places } = kingdom;
      const hasTune = this.isOpen && Boolean(this.hallSheet) && this.hallSheet.notes !== EMPTY;
      const wants = hasTune && !places.isAway && sound.time === 'day';
      sound.playForRank(court.rank, { isQuiet: hasTune, isWorried: this.isTroubled() });
      if (wants && !this.isPlaying) this.score.begin(-3);
      if (!wants && this.isPlaying) this.score.hush();
      this.isPlaying = wants;
      if (wants) this.score.update(delta);
    }

    // How deep somebody in the queue nods now, in squares. Some nod on the beat, some between two beats, and some do not hear anything.
    nodOf(visitor) {
      if (!this.isPlaying || visitor.isWalking || visitor.isTalking || visitor.reaction || visitor.isPartner) return 0;
      const { position } = this.score;
      if (position < 0 || !hallPlan(Math.floor(position / STEPS))) return 0;
      visitor.musicTaste ??= [...(visitor.request.name ?? '')].reduce((sum, letter) => noiseAt(sum * 100, letter.charCodeAt(0), 7), 0);
      const { musicTaste } = visitor;
      if (musicTaste < 0.25) return 0; // no ear for music
      const late = musicTaste > 0.72 ? 0.5 : (musicTaste - 0.25) / 4; // some nod between the beats, the others are a little late
      const share = modulo(position / JOY.every - late, 1);
      return (0.9 + musicTaste * 0.6) * Math.max(0, Math.cos(share * 2 * Math.PI)) ** 2;
    }

    pack() {
      const numbers = (list) => list.map((who) => ORDER.indexOf(who));
      return {
        sheets: this.sheets, open: this.open, hall: this.hall, players: numbers(this.joined), greeted: numbers(this.greeted), concerts: this.concerts, written: this.written,
        refusedOn: this.refusedOn, told: this.told, wish: this.wish ?? undefined,
      };
    }

    unpack({ sheets, open, hall, players, greeted, concerts, written, refusedOn, told, wish }) {
      const names = (list) => [...new Set([...FIRST_PLAYERS, ...list.map((index) => ORDER[index])])];
      this.sheets = sheets.map(({ notes, tempo, seed }) => ({ notes, tempo, seed }));
      Object.assign(this, { open, hall, concerts, written, refusedOn: { ...refusedOn }, joined: names(players), greeted: names(greeted), told: told.filter((id) => Object.hasOwn(WISHES, id)) });
      this.greeted = this.greeted.filter((who) => this.has(who));
      this.sheets.forEach((sheet) => {
        sheet.notes = sheet.notes.replace(/[1-8]/g, (letter) => this.has(ORDER[letter - 1]) ? letter : '.');
      });
      const known = wish && Object.hasOwn(WISHES, wish.id) && listenerOf(wish.guest);
      this.wish = known && (WISHES[wish.id].needs ?? []).every((who) => this.has(who)) ? { ...wish } : null;
    }
  }

  function hallPlan(round) {
    const entry = HALL_ROUNDS[modulo(round, HALL_ROUNDS.length)];
    if (entry === null) return null;
    return typeof entry === 'number' ? { shift: entry, loudness: 1 } : { shift: entry.shift, loudness: 0.5, voices: VOICES_OF };
  }

  // Name, looks and voice of somebody who has been in the hall.
  let peopleKnown = null;
  function listenerOf(id) {
    if (!peopleKnown) {
      const everybody = [...REQUESTS, ...Object.values(NEW_PEOPLE), ...CAST.map((guest) => ({ ...guest, ...CAST_VOICES[guest.id] }))];
      peopleKnown = new Map(everybody.filter(({ look, voice }) => look && voice).map((person) => [person.id ?? idOf(person.name), person]));
      REQUESTS.forEach((person) => peopleKnown.set(idOf(person.name), person));
      Object.values(NEW_PEOPLE).forEach((person) => peopleKnown.set(idOf(person.name), person));
    }
    return peopleKnown.get(id) ?? null;
  }

  const musicLife = kingdom.add('music', new MusicLife());
  PLACES.music.giftNow = () => (musicLife.today && !musicLife.today.isDone ? 'gold' : null);

  // ---- how they move. Every musician is drawn from what is known about his notes:
  //   age     seconds since his last note began      long   how long it lasts      high   0 (low) to 1
  //   ahead   seconds until the next one, so that he can take a breath or lift his spoon before it
  //   time    the time of the room                   isIdle   he has nothing to play in this tune
  const windUp = ({ ahead }, seconds) => (ahead < seconds ? smooth(1 - ahead / seconds) : 0);
  const after = ({ age }, seconds) => (age < seconds ? 1 - age / seconds : 0);
  const breathOf = ({ time }, phase) => (wantsLessMotion.matches ? 0 : 0.35 + 0.35 * Math.sin(time * 1.9 + phase));
  const isBlinking = ({ time, isIdle }, phase) => isIdle || (time + phase * 1.7) % 5.3 < 0.13;
  const drawLids = (painter, x, y, lids, color) => lids.forEach(([left, top, width, height]) => {
    painter.rect(x + left, y + top, width, height, color);
    painter.rect(x + left, y + top + height - 1, width, 1, OUTLINE);
  });

  // The bag under the frog's mouth, from small to very large.
  const FROG_BAG = Array.from({ length: 7 }, (_, size) => {
    const radiusX = 3.4 + size * 1.05;
    const radiusY = 2 + size * 0.95;
    const layer = new PixelLayer(24, 20);
    layer.outlined((part) => part.blob(12, 1 + radiusY, radiusX, radiusY, [P.pink[1], P.pink[2], P.pink[3], P.pink[4], WHITE], -0.02));
    return layer;
  });

  // The arm with the spoon in three places: at rest, up in the air, on the helmet. Between them it is drawn in small steps.
  const SPOON_AT = {
    rest: { hand: [20, 21], tip: [23, 11] }, up: { hand: [20, 13], tip: [25, 3] }, down: { hand: [20, 14], tip: [12, 8] },
  };
  const drawSpoonArm = (from, to, share) => {
    const between = (part, i) => SPOON_AT[from][part][i] + (SPOON_AT[to][part][i] - SPOON_AT[from][part][i]) * share;
    const [handX, handY, tipX, tipY] = [between('hand', 0), between('hand', 1), between('tip', 0), between('tip', 1)];
    const layer = new PixelLayer(32, 36);
    layer.outlined((part) => {
      part.line(16, 23, handX, handY + 1, P.stone[3]);
      part.line(17, 23, handX + 1, handY + 1, P.stone[2]);
      part.line(16, 22, handX, handY, P.stone[4]);
      part.line(handX + 0.5, handY, tipX, tipY, P.plaster[2]);
      part.rect(tipX - 2, tipY - 2, 4, 4, P.plaster[3]);
      part.rect(tipX - 2, tipY - 2, 2, 3, P.plaster[4]);
      part.rect(handX - 1, handY - 1, 3, 3, WHITE);
      part.rect(handX - 1, handY + 1, 3, 1, P.white[2]);
    });
    return layer;
  };
  const SPOON_LIFT = Array.from({ length: 6 }, (_, i) => drawSpoonArm('rest', 'up', i / 5));
  const SPOON_HIT = Array.from({ length: 6 }, (_, i) => drawSpoonArm('up', 'down', i / 5));
  const SPOON_BACK = Array.from({ length: 6 }, (_, i) => drawSpoonArm('down', 'rest', i / 5));
  const frameOf = (frames, share) => frames[clamp(Math.round(share * (frames.length - 1)), 0, frames.length - 1)];
  const STAR = drawn(['.Y.', 'YWY', '.Y.']);

  // Whoever happens to be behind the door this time.
  const BEHIND_THE_DOOR = [
    ['..........', '..........', '..WWW.WWW.', '..WEW.WEW.', '..WWW.WWW.'],
    ['..........', '..ss..ss..', '.sPPssPPs.', '..ssssss..', '..sEssEs..', '..ssssss..', '...sPPs...', '..dssssd..', '..ssssss..', '..ssSSss..', '..ssSSss..', '..s.ss.s..'],
    ['..........', '....rrr...', '...rRr....', '...WWWW...', '..WWWEWyy.', '..WWWWWyg.', '..WWWWrr..', '.WWWWWWW..', 'WWWWWWWWW.', 'WWWwwWWWW.', '.WWWWWWW..', '..WWWWW...', '...o..o...'],
    ['..........', '...bbbb...', '..bBBbbb..', '..iiiiii..', '..iEiiEi..', '..iiiiii..', '...iIIi...', '..WWWWWW..', '..WcWWcW..', '..WWWWWW..', '..WcWWcW..', '..WWWWWW..', '...i..i...'],
    ['..........', '....YY....', '...YyyY...', '...YyyY...', '....YY....', '....ff....', '....ff....', '....fF....', '...hhhh...'],
  ].map((rows) => {
    const layer = new PixelLayer(10, 20);
    layer.map(rows, INK, 0, 20 - rows.length - (rows.length < 7 ? 9 : 0));
    return layer;
  });
  // The leaf from closed to wide open. Its hinge is on the left.
  const DOOR_LEAF = [10, 9, 7, 5, 3, 2].map((width) => {
    const layer = new PixelLayer(width, 20);
    const ramp = P.wood;
    layer.rect(0, 0, width, 20, ramp[3]);
    layer.rect(0, 0, width, 1, ramp[4]);
    layer.rect(0, 0, 1, 20, ramp[4]);
    layer.rect(width - 1, 0, 1, 20, ramp[2]);
    if (width > 4) {
      [[3, 5], [11, 6]].forEach(([top, height]) => {
        layer.rect(2, top, width - 4, height, ramp[2]);
        layer.rect(2, top + height - 1, width - 4, 1, ramp[4]);
        if (width > 6) layer.rect(3, top + 1, width - 6, height - 2, ramp[3]);
      });
      layer.rect(width - 3, 9, 2, 1, P.gold[4]);
      layer.rect(width - 3, 10, 2, 1, P.gold[2]);
    }
    return layer;
  });

  const HARP = { x: -12, y: -23, strings: 8 };
  const stringSpot = (index) => ({ x: HARP.x + 5 + index * 1.35, top: HARP.y + [4, 5, 6, 6.6, 7, 7.2, 7, 6][index], bottom: HARP.y + [18, 17, 16, 14.6, 13, 11.6, 10, 8][index] });

  // Each of them is drawn with the feet at x, y.
  const DRAW = {
    cat(painter, x, y, move) {
      const { body, head, singing, tail } = ART.cat;
      const isSinging = move.age < move.long * 0.9;
      const breath = windUp(move, 0.16);
      const stretch = isSinging ? 1.4 + 2.4 * move.high * Math.min(1, move.age / 0.05) : 0;
      const quiver = isSinging && !wantsLessMotion.matches ? Math.sin(move.age * 39) * 0.22 : 0;
      painter.stamp(tail, x + 5 + Math.sin(move.time * 1.3) * 0.7, y - 10 - stretch * 0.5);
      painter.stamp(body, x - 8, y - 13 + breath * 0.5);
      const top = y - 23 - stretch + breath * 1.6 + breathOf(move, 0) + (move.isIdle ? 1 : 0);
      painter.stamp(isSinging ? singing : head, x - 8 + quiver, top);
      if (!isSinging && isBlinking(move, 0)) drawLids(painter, x - 7, top + 1, [[4, 5, 1, 2], [9, 5, 1, 2]], P.orange[3]);
    },

    frog(painter, x, y, move) {
      const { body, hat } = ART.frog;
      const isSinging = move.age < move.long * 0.85;
      const push = Math.min(1, move.age / 0.045);
      const flutter = Math.sin(move.age * 2 * Math.PI * 12) * 0.12;
      const air = isSinging ? push * (1 - 0.25 * (move.age / move.long)) + flutter : Math.max(0, 1 - (move.age - move.long * 0.85) / 0.16);
      const crouch = windUp(move, 0.12);
      const jump = wantsLessMotion.matches ? 0 : 5 * arch(shareOf(move.age, 0, Math.min(0.3, move.gap)));
      const rise = isSinging ? 0.8 : 0;
      painter.stamp(body, x - 12, y - 17 + crouch * 0.6 - rise);
      if (!isSinging && isBlinking(move, 2)) drawLids(painter, x - 11, y - 16 + crouch * 0.6, [[4, 1, 4, 4], [14, 1, 4, 4]], P.green[3]);
      if (air > 0.05) painter.stamp(FROG_BAG[clamp(Math.round(air * 6), 0, 6)], x - 12, y - 9 - rise);
      painter.stamp(hat, x - 5, y - 21 + breathOf(move, 2) * 0.6 + crouch - jump);
    },

    duck(painter, x, y, move) {
      const { body, head, quacking, wing, wingUp, feet, feetInAir } = ART.duck;
      const air = Math.min(0.34, move.gap * 0.92);
      const share = shareOf(move.age, 0, air);
      const isFlying = share < 1 && !wantsLessMotion.matches;
      const lift = isFlying ? (5 + 4 * move.high) * arch(share) : 0;
      const sink = Math.max(1.6 * windUp(move, 0.1), isFlying ? 0 : 1.3 * after({ age: move.age - air }, 0.12));
      const isQuacking = move.age < 0.17;
      const left = x - 10;
      painter.stamp(isFlying && lift > 1 ? feetInAir : feet, left + 7, y - 4 - lift * 0.8);
      painter.stamp(body, left, y - 12 - lift + sink);
      painter.stamp(isQuacking ? quacking : head, left + 8, y - 18 - lift + sink * 1.6 + (isFlying ? 0 : breathOf(move, 4) * 0.7) + (move.isIdle ? 2 : 0));
      if (!isQuacking && isBlinking(move, 4)) painter.rect(left + 14, y - 15 - lift + sink * 1.6 + breathOf(move, 4) * 0.7 + (move.isIdle ? 2 : 0), 2, 2, P.gold[2]);
      painter.stamp(isFlying && share < 0.55 ? wingUp : wing, left + 3, y - (isFlying && share < 0.55 ? 13 : 8) - lift + sink);
    },

    knight(painter, x, y, move) {
      const { body, open, shut } = ART.knight;
      const { ahead, age } = move;
      const lifting = 0.24;
      let arm = frameOf(SPOON_BACK, smooth(shareOf(age, 0.07, 0.24)));
      if (ahead < lifting) {
        const way = 1 - ahead / lifting;
        arm = way < 0.62 ? frameOf(SPOON_LIFT, smooth(way / 0.62)) : frameOf(SPOON_HIT, ((way - 0.62) / 0.38) ** 2);
      }
      const dent = wantsLessMotion.matches ? 0 : 2.2 * Math.exp(-age * 9);
      const wobble = wantsLessMotion.matches ? 0 : Math.sin(age * 34) * 1.1 * Math.exp(-age * 7);
      const isShut = age < 0.36 || move.isIdle;
      painter.stamp(body, x - 8, y - 14 + dent * 0.25);
      painter.stamp(isShut ? shut : open, x - 7 + wobble, y - 25 + dent + breathOf(move, 5) * 0.5);
      if (!isShut && isBlinking(move, 5)) drawLids(painter, x - 6, y - 24 + breathOf(move, 5) * 0.5, [[4, 7, 1, 2], [7, 7, 1, 2]], P.skin[3]);
      painter.stamp(arm, x - 11, y - 35 + (age < 0.07 ? dent * 0.5 : 0));
      if (age < 0.34 && !wantsLessMotion.matches) {
        [[-9, -5], [-2, -9], [7, -6]].forEach(([wayX, wayY], i) => {
          const share = age / 0.34;
          if (i < 2 || move.high > 0.4) painter.stamp(STAR, x - 2 + wayX * slowDown(share), y - 28 + wayY * slowDown(share) + 5 * share * share);
        });
      }
    },

    clock(painter, x, y, move) {
      const { house, shutters, bird, cone } = ART.clock;
      const beat = wantsLessMotion.matches ? 0 : Math.sin(move.position * (Math.PI / 4));
      [[-4, 1.6], [3, -1.6]].forEach(([side, way]) => {
        const length = 5 + way * beat;
        painter.rect(x + side, y - 1, 1, length, P.gold[2]);
        painter.stamp(cone, x + side - 2, y - 2 + length);
      });
      painter.stamp(house, x - 10, y - 20);
      const face = { x: x - 0.5, y: y - 6.5 };
      const hand = (turn, length) => [Math.round(Math.sin(turn) * length), -Math.round(Math.cos(turn) * length)];
      const minutes = move.count * 0.785;
      [[minutes, 3], [minutes / 12 + 2, 2]].forEach(([turn, length]) => {
        const [wayX, wayY] = hand(turn, length);
        for (let i = 0; i <= length; i += 1) painter.rect(Math.round(face.x + (wayX * i) / length), Math.round(face.y + (wayY * i) / length), 1, 1, P.brown[1]);
      });
      const stay = Math.max(0.15, move.long * 0.8);
      const out = move.age < stay ? overshoot(shareOf(move.age, 0, 0.09)) : 1 - smooth(shareOf(move.age, stay, 0.12));
      if (out <= 0.02) {
        painter.stamp(shutters, x - 5, y - 15);
        return;
      }
      painter.rect(x - 7, y - 14, 2, 4, P.wood[4]);
      painter.rect(x + 5, y - 14, 2, 4, P.wood[2]);
      painter.rect(x - 3 - 3 * out, y - 10.5, 3 + 3 * out, 1, P.stone[3]); // the spring it sits on
      painter.stamp(bird, x - 4 - 5.5 * out, y - 17.5 + 1.2 * out - (move.age < 0.1 ? 1 : 0));
      if (move.age < 0.16) painter.rect(x - 6 - 5.5 * out, y - 12 + 1.2 * out, 2, 1, P.gold[2]); // the beak is open
    },

    spider(painter, x, y, move) {
      const { body, harp } = ART.spider;
      const string = clamp(move.row, 0, 7);
      painter.stamp(harp, x + HARP.x - 1, y + HARP.y - 1);
      for (let i = 0; i < HARP.strings; i += 1) {
        const { x: across, top, bottom } = stringSpot(i);
        const shake = i === string && move.age < 0.7 ? Math.sin(move.age * 75) * 1.3 * Math.exp(-move.age * 6) : 0;
        painter.rect(x + across, y + top, 1, bottom - top, i === string && move.age < 0.25 ? WHITE : P.plaster[3]);
        if (shake) painter.rect(x + across + shake, y + top + 2, 1, bottom - top - 4, WHITE);
      }
      const swing = wantsLessMotion.matches ? 0 : Math.sin(move.time * 1.1) * 0.6;
      const pull = windUp(move, 0.12);
      const bounce = wantsLessMotion.matches ? 0 : -2.4 * Math.exp(-move.age * 5) * Math.cos(move.age * 14);
      const left = x + 1 + swing - pull * 1.2;
      const top = y - 20 + bounce + pull + (move.isIdle ? 3 : 0);
      painter.rect(left + 5, 5, 1, top - 4, P.purple[4]);
      const leg = (fromX, fromY, kneeX, kneeY, toX, toY) => {
        [[fromX, fromY, kneeX, kneeY], [kneeX, kneeY, toX, toY]].forEach(([startX, startY, endX, endY]) => {
          const count = Math.max(1, Math.round(Math.hypot(endX - startX, endY - startY) * 1.5));
          for (let i = 0; i <= count; i += 1) painter.rect(Math.round(startX + ((endX - startX) * i) / count), Math.round(startY + ((endY - startY) * i) / count), 1, 1, P.purple[0]);
        });
      };
      const middle = top + 7;
      [0, 1, 2].forEach((i) => leg(left + 10, middle + i, left + 13, middle - 3 + i * 2, left + 14.5, middle + 2 + i * 2.2 + Math.sin(move.time * 2 + i) * 0.4));
      leg(left + 2, middle + 2, left - 1.5, middle + 3, left - 1, middle + 6.4);
      const target = stringSpot(string);
      const reach = Math.max(pull, move.age < 0.09 ? 1 : 0);
      const fingerX = left - 1 + (x + target.x - left + 1 + pull * 1.6) * reach;
      const fingerY = middle + 1 + (y + (target.top + target.bottom) / 2 - middle - 1) * reach;
      leg(left + 1, middle, (left + fingerX) / 2 - 0.5, Math.min(middle, fingerY) - 3, fingerX, fingerY);
      painter.stamp(body, left, top);
      if (isBlinking(move, 6)) drawLids(painter, left + 1, top + 1, [[1, 5, 3, 2], [6, 5, 3, 2]], P.purple[3]);
    },

    door(painter, x, y, move) {
      const { frame } = ART.door;
      const stay = move.long * 0.92;
      const opening = move.age < stay ? overshoot(shareOf(move.age, 0, 0.11)) * (0.78 + 0.22 * shareOf(move.age, 0.1, stay)) : 1 - smooth(shareOf(move.age, stay, 0.16));
      const knock = windUp(move, 0.08) * 0.5;
      painter.stamp(frame, x - 9, y - 25);
      if (opening > 0.05) painter.stamp(BEHIND_THE_DOOR[move.count % BEHIND_THE_DOOR.length], x - 5, y - 21);
      painter.stamp(DOOR_LEAF[clamp(Math.round(opening * 5), 0, 5)], x - 5 + knock, y - 21);
      painter.stamp(DOOR_BOW, x - 4, y - 26);
    },

    bear(painter, x, y, move) {
      const { legs, body, head, armUp, armDown } = ART.bear;
      const lift = windUp(move, 0.2);
      const isUp = move.ahead < 0.17 && move.ahead > 0.02;
      const hit = wantsLessMotion.matches ? 0 : Math.exp(-move.age * 9);
      const wave = hit * Math.cos(move.age * 30);
      painter.stamp(legs, x - 11, y - 7);
      painter.stamp(body, x - 11, y - 18 + wave * 0.9 - lift * 0.6);
      const top = y - 28 - lift * 1.2 + wave * 1.8 + breathOf(move, 7) + (move.isIdle ? 1.5 : 0);
      painter.stamp(head, x - 9.5, top);
      if (isBlinking(move, 7) || move.age < 0.09) drawLids(painter, x - 8.5, top + 1, [[5, 5, 1, 2], [10, 5, 1, 2]], P.brown[3]);
      if (isUp) {
        painter.stamp(armUp, x - 15, y - 23);
        stampMirrored(painter, armUp, x + 8, y - 23);
      } else {
        const apart = move.age < 0.3 ? 0 : 1;
        painter.stamp(armDown, x - 13 - apart * 0.6, y - 16 + wave);
        stampMirrored(painter, armDown, x + 5 + apart * 0.6, y - 16 + wave);
      }
      if (hit > 0.35) {
        [[-7, -14], [6, -14]].forEach(([side, up]) => painter.rect(x + side, y + up - (1 - hit) * 4, 2, 1, P.plaster[4]));
      }
    },
  };
  const DOOR_BOW = drawn(['Rr....rR', 'RrrRRrrR', 'Rk.kk.kR']);
  const mirrored = new Map();
  function stampMirrored(painter, layer, x, y) {
    if (!mirrored.has(layer)) {
      const other = new PixelLayer(layer.width, layer.height);
      other.context.translate(layer.width, 0);
      other.context.scale(-1, 1);
      other.context.drawImage(layer.canvas, 0, 0);
      mirrored.set(layer, other);
    }
    painter.stamp(mirrored.get(layer), x, y);
  }

  // Where they are, in room squares: the feet, how far up they reach, and half of their width.
  const SEATS = {
    bear: { x: 61, y: 32, height: 28, half: 11 }, spider: { x: 86, y: 32, height: 24, half: 11 }, door: { x: 106, y: 32, height: 25, half: 9 }, clock: { x: 122, y: 27, height: 20, half: 8 },
    frog: { x: 57, y: 45, height: 20, half: 11 }, cat: { x: 76, y: 45, height: 22, half: 8 }, duck: { x: 95, y: 45, height: 18, half: 9 }, knight: { x: 113, y: 45, height: 26, half: 9 },
  };
  const BACK_ROW = ['bear', 'spider', 'door', 'clock'];
  const FRONT_ROW = ['frog', 'cat', 'duck', 'knight'];

  // The stick goes down exactly on the beat. 0: down, 1: up.
  const BATON_ARM = Array.from({ length: 6 }, (_, i) => {
    const share = i / 5;
    const layer = new PixelLayer(26, 30);
    const hand = { x: 11 + share * 0.6, y: 19 - share * 8 };
    layer.outlined((part) => {
      part.line(6, 19, hand.x - 1, hand.y + 1, P.black[2]);
      part.line(6, 18, hand.x - 1, hand.y, P.black[3]);
      part.line(6, 20, hand.x - 1, hand.y + 2, P.black[1]);
      part.line(hand.x + 1, hand.y, hand.x + 7 - share * 5, hand.y - 3 - share * 5, P.plaster[4]);
      part.rect(hand.x - 1, hand.y - 0.5, 3, 3, P.skin[3]);
    });
    return layer;
  });

  // ---- the room: a stage like in a small theatre, a box for the listener, and the paper on the front of the stage
  function drawFolds(part, x, y, width, height, ramp, fold = 6) {
    for (let i = 0; i < width; i += 1) {
      const share = (i % fold) / fold;
      part.rect(x + i, y, 1, height, ramp[share < 0.2 ? 1 : share < 0.55 ? 3 : 2]);
    }
  }

  function buildWalls() {
    const { stone, warm, wood, purple, gold } = P;
    return buildScene((layer) => {
      drawPlaster(layer, 0, -CEILING_HEIGHT, VIEW.width, 90);
      layer.rect(0, -CEILING_HEIGHT, VIEW.width, 3, wood[1]);
      layer.rect(0, -CEILING_HEIGHT + 3, VIEW.width, 1, wood[0]);
      // panels and the floor on both sides of the stage
      layer.rect(0, 74, VIEW.width, 28, warm[3]);
      layer.rect(0, 73, VIEW.width, 2, warm[4]);
      layer.rect(0, 75, VIEW.width, 1, warm[1]);
      for (let x = 3; x < VIEW.width; x += 15) {
        layer.rect(x, 79, 11, 17, warm[2]);
        layer.rect(x, 79, 11, 1, warm[1]);
        layer.rect(x, 79, 1, 17, warm[1]);
        layer.rect(x, 95, 11, 1, warm[4]);
      }
      drawPlanks(layer, 0, 101, VIEW.width, 11, 5);
      layer.rect(0, 100, VIEW.width, 1, warm[0]);
      // the one very long note, and the chair that has waited with it
      layer.outlined((part) => {
        part.rect(12, 41, 2, 48, stone[1]);
        part.blob(9, 90, 5, 3.6, [stone[0], stone[1], stone[1], stone[2], stone[3]], 0);
        part.rect(14, 41, 4, 2, stone[1]);
        part.rect(17, 43, 2, 6, stone[1]);
      });
      // a second curtain behind the paper of the orders
      layer.outlined((part) => {
        drawFolds(part, 152, 12, 54, 88, [purple[0], purple[1], purple[1], purple[2]], 7);
        part.rect(150, 9, 58, 3, gold[2]);
        part.rect(150, 9, 58, 1, gold[4]);
      });
      layer.outlined((part) => {
        for (let x = 153; x < 206; x += 7) part.rect(x, 11, 3, 3, gold[3]);
      });
    });
  }

  function buildStage() {
    const { wood, purple, red, gold, stone, warm } = P;
    const { left, right, back, floor } = STAGE;
    const width = right - left;
    // the curtain at the back is paler than the musicians in front of it
    const layer = buildScene((part) => {
      drawFolds(part, left, -CEILING_HEIGHT, width, back + 12, [warm[0], purple[1], stone[1], purple[2]], 8);
      part.rect(left, back - 3, width, 1, warm[0]);
      // two steps for the orchestra
      drawPlanks(part, left, back - 2, width, 6, 3);
      part.rect(left, back + 4, width, 5, wood[1]);
      part.rect(left, back + 4, width, 1, wood[0]);
      for (let x = left + 6; x < right; x += 16) part.rect(x, back + 5, 1, 4, wood[0]);
      drawPlanks(part, left, back + 9, width, floor - back - 7, 3);
    }, true, 0.5);
    const front = buildScene((part) => {
      // the front of the stage, on which the paper hangs
      part.rect(left - 1, floor + 2, BOX.x + BOX.width - left + 1, VIEW.height - floor - 2, wood[1]);
      for (let x = left - 1; x < BOX.x + BOX.width; x += 9) {
        part.rect(x, floor + 2, 1, VIEW.height, wood[0]);
        part.rect(x + 1, floor + 2, 1, VIEW.height, wood[2]);
      }
      part.rect(left - 1, 109, BOX.x + BOX.width - left + 1, 3, wood[0]);
    }, true, 0.3);
    layer.context.drawImage(front.canvas, 0, 0);
    // the edge of the stage
    layer.context.translate(0, CEILING_HEIGHT);
    layer.rect(left - 1, floor + 1, BOX.x - left + 1, 1, wood[4]);
    layer.rect(left - 1, floor + 2, BOX.x - left + 1, 1, OUTLINE);
    // red curtains: a heavy one on the left, a short one above
    const drapes = new PixelLayer(VIEW.width, PLACE_HEIGHT);
    drapes.outlined((part) => {
      drawFolds(part, left - 5, 0, 9, floor + 7, [red[0], red[0], red[1], red[2]], 5);
      drawFolds(part, left, 0, BOX.x - left, 5, [red[0], red[0], red[1], red[2]], 6);
      for (let x = left; x < BOX.x; x += 12) drawFolds(part, x + 1, 5, 10, 2, [red[0], red[0], red[1], red[2]], 6);
      for (let x = left; x < BOX.x; x += 12) part.rect(x + 3, 7, 6, 1, gold[3]);
      part.rect(left - 5, floor - 12, 9, 2, gold[3]);
      part.rect(left - 5, floor - 12, 9, 1, gold[4]);
      part.rect(left - 2, floor - 10, 2, 4, gold[2]);
    });
    tintLayer(drapes, 0.24);
    layer.context.drawImage(drapes.canvas, 0, -CEILING_HEIGHT);
    layer.context.setTransform(1, 0, 0, 1, 0, 0);
    return layer;
  }

  // The listener stands between the back and the front of the box.
  function buildBox() {
    const { red, gold, wood, purple } = P;
    const { x, width, top, rail, bottom } = BOX;
    const back = new PixelLayer(VIEW.width, PLACE_HEIGHT);
    back.context.translate(0, CEILING_HEIGHT);
    back.rect(x, top - 14, width, bottom - top + 14, OUTLINE);
    back.rect(x + 1, top - 14, width - 2, bottom - top + 13, purple[0]);
    for (let i = 0; i < width - 4; i += 4) back.rect(x + 2 + i, top + 2, 2, rail - top, purple[1]);
    const front = new PixelLayer(VIEW.width, PLACE_HEIGHT);
    const lines = new PixelLayer(VIEW.width, PLACE_HEIGHT);
    lines.outlined((part) => {
      part.context.translate(0, CEILING_HEIGHT);
      [x, x + width - 2].forEach((post) => {
        part.rect(post, top - 14, 2, bottom - top + 13, gold[2]);
        part.rect(post, top - 14, 1, bottom - top + 13, gold[4]);
      });
      drawFolds(part, x + 2, top - 14, width - 4, 17, [red[0], red[0], red[1], red[2]], 5);
      for (let i = 0; i < 3; i += 1) drawFolds(part, x + 2 + i * 5, top + 3, 5, 2, [red[0], red[0], red[1], red[2]], 5);
      part.rect(x + 2, top + 2, width - 4, 1, gold[3]);
      part.rect(x - 1, rail, width + 2, 3, gold[3]);
      part.rect(x - 1, rail, width + 2, 1, gold[4]);
      part.rect(x - 1, rail + 2, width + 2, 1, gold[2]);
      drawFolds(part, x + 1, rail + 3, width - 2, bottom - rail - 4, [red[0], red[0], red[1], red[2]], 5);
      part.rect(x + 1, bottom - 2, width - 2, 1, gold[3]);
      part.rect(x, bottom - 1, width, 3, wood[2]);
      part.context.setTransform(1, 0, 0, 1, 0, 0);
    });
    tintLayer(lines, 0.2);
    front.stamp(lines);
    return { back, front };
  }

  // The paper without notes. Light and dark quarters, so that the steps can be counted.
  function drawPaper(layer) {
    const { plaster, warm, red } = P;
    layer.outlined((part) => {
      part.rect(1, 1, PAPER.width + 6, PAPER.height + 4, plaster[4]);
      part.rect(1, PAPER.height + 4, PAPER.width + 6, 1, plaster[2]);
      part.rect(PAPER.width + 6, 1, 1, PAPER.height + 4, plaster[2]);
    });
    for (let step = 0; step < STEPS; step += 1) {
      for (let row = 0; row < ROWS; row += 1) drawCell(layer, step, row);
    }
    layer.rect(4, 3 + (ROWS / 2) * CELL - 1, PAPER.width, 1, red[4]); // here the upper half ends
    for (let quarter = 1; quarter < 4; quarter += 1) layer.rect(3 + quarter * 4 * CELL, 3, 1, PAPER.height, warm[4]);
  }
  const PAPER_EDGE = 4; // squares from the edge of its layer to the first cell; one less at the top
  function drawCell(layer, step, row) {
    const { plaster } = P;
    const x = PAPER_EDGE + step * CELL;
    const y = 3 + row * CELL;
    const isDark = Math.floor(step / 4) % 2 === 1;
    layer.rect(x, y, CELL, CELL, isDark ? mixColors(plaster[4], plaster[3], 0.75) : plaster[4]);
    layer.rect(x, y + CELL - 1, CELL, 1, isDark ? plaster[2] : mixColors(plaster[3], plaster[2], 0.35));
    if (step % 4) layer.rect(x, y, 1, CELL - 1, mixColors(plaster[4], plaster[2], isDark ? 0.75 : 0.42));
  }

  const HEAD_LAYERS = Object.fromEntries(Object.entries(HEADS).map(([who, rows]) => [who, drawn(rows)]));
  const LAMP = drawn(['.GGG.', 'GgggG', 'GGGGG']);
  const ALL_LAMPS = new PixelLayer(STEPS * CELL, LAMP.height);
  for (let step = 0; step < STEPS; step += 1) ALL_LAMPS.stamp(LAMP, step * CELL, 0);
  const LAMP_ON = drawn(['.YYY.', 'YWWWY', 'gyyyg']);
  const COIN = drawn(['.gyy.', 'gYYyg', 'gYygg', 'gyygg', '.ggg.']);
  const canHover = matchMedia('(hover: hover)');
  const ARROW = drawn(['WWWWWWW', 'wWWWWWw', '.wWWWw.', '..wWw..', '...w...']);

  const pad = (rows) => pictureOf(drawn(rows));
  const PICTURES = {
    slow: () => pad(['......rrr....', '..W..rRRRr...', '..W.rRrrrRr..', '..i.rRrRrRr..', '.iiirRrrRRr..', '.iEiirRRRri..', '.iiiiiiiiiiii', '..iiiiiiiiii.']),
    middle: () => pad(['.........t...', '........tttt.', '........tEttt', 't..ttttttt.tt', '.tttttttttt..', 't.ttttttttt..', '..tt.....tt..', '..t......t...', '..U......U...']),
    fast: () => pad(['..........vWW.', '.......vWWv...', '....s.sWW.....', 'v..sssssEs....', '..WsssssssP...', 'v..sssssss....', '..ss....ss....', '.ss......ss...', 'vv............']),
    fresh: () => pad(['fffffff..', 'fffffffF.', 'fffffffFF', 'ffffffffF', 'fffrfffFF', 'ffrrrffFF', 'fffrfffFF', 'fffffffFF', 'ffffffFFF', 'FFFFFFFFF']),
    undo: () => pad(['...rr......', '..rrr......', '.rrrrrrrr..', 'rrrrrrrrrr.', '.rrr....rrr', '..rr.....rr', '.........rr', '........rrr', '....rrrrrr.', '....rrrrr..']),
    old: () => pad(['cbbbbbbbbC', 'cbbbbbbbbC', 'cbbbyybbbC', 'cbbbybybbC', 'cbbbybbbbC', 'cbyyybbbbC', 'cbyyybbbbC', 'cbbbbbbbbC', 'cbbbbbbbbC', 'cfffffffFC']),
    hall: () => pad(['g...g...g', 'gg.ggg.gg', 'ggggggggg', 'gYYgggggg', 'gggrrrggg', 'ggggggggg', '.GGGGGGG.']),
  };

  const TIP = 'Pick a musician, then tap the paper.';
  const SAYINGS = [
    'Alfonso: Low notes first, then high ones on top. Like a house.', 'Alfonso: A hole in a tune is not a mistake. It is air.', 'Alfonso: Let it end on the lowest line. Then everybody knows it is over.',
    'Alfonso: For thirty years I conducted the soup. It never listened.', 'Alfonso: Play the same thing twice, and nobody calls it an accident.', 'Alfonso: The frog cried when you came in. It was his best note.',
  ];
  const MAESTRO_SPOT = { x: 33, y: 46 };
  const SHOW = { wait: 5, end: 17, clap: 1.2, coin: 0.13, flight: 0.62, pieces: 12 }; // steps before the first note and where the last chord is; seconds; so many coins are seen at most
  const LAST_CHORD = { cat: 2, frog: 7, duck: 4, knight: 2, clock: 5, spider: 0, door: 7, bear: 7 };

  class MusicRoom extends Place {
    constructor(tools) {
      super('music', tools);
      this.life = musicLife;
      this.chosen = 'cat';
      this.moves = Object.fromEntries(ORDER.map((who) => [who, { at: -99, row: 4, long: 0.3, count: ORDER.indexOf(who) }]));
      this.pops = new Map(); // spots on the paper whose note has just been written
      this.coins = [];
      this.show = null; // the concert: { time, isPaid }
      this.falls = {}; // who comes down onto the stage now: the seconds since then
      this.dimness = 0;
      this.nudge = { who: null, at: -9 }; // an empty chair that was touched
      this.cursor = null; // for the keys: { step, row }
      this.stroke = null;
      this.undo = null;
      this.songIndex = 0;
      this.lastSample = -9;
      this.score = new Score({
        tune: () => this.life.sheet,
        plan: (round) => (this.show && round > 0 ? null : { shift: 0 }),
        makeBand: (context) => new Band(context, { volume: VOLUME.room, echo: 0.26 }),
        onHit: (order) => this.hit(order),
        onStep: (step) => this.reach(step),
        onOrder: (step, at) => { if (this.show && step === SHOW.end) this.orderChord(at); },
      });
      this.maestro = blankPoseOf(MAESTRO_LOOK);
      this.buildLayers();
      this.buildDesk();
      this.buildSeats();
    }

    release() {
      this.stroke = null;
    }

    buildLayers() {
      const walls = buildWalls();
      walls.stamp(buildStage());
      const { back, front } = buildBox();
      walls.stamp(back);
      this.walls = walls;
      this.stool = new PixelLayer(14, 10);
      drawShadow(this.stool, 7, 8, 6, 0.25);
      this.stool.stamp(ART.stool);
      this.shadows = {};
      Object.values(SEATS).forEach(({ half }) => {
        if (this.shadows[half]) return;
        const layer = new PixelLayer(half * 2, 4);
        drawShadow(layer, half, 2, half - 1, 0.3);
        this.shadows[half] = layer;
      });
      this.boxFront = new PixelLayer(BOX.width + 6, PLACE_HEIGHT); // only the piece with something on it
      this.boxFront.stamp(front, 3 - BOX.x, 0);
      this.blank = new PixelLayer(PAPER.width + 8, PAPER.height + 7);
      drawPaper(this.blank);
      this.paper = new PixelLayer(this.blank.width, this.blank.height);
      this.refresh();
    }

    // ---- the desk with the wish, the three sheets and the tools
    buildDesk() {
      this.desk = this.add('div', 'music-desk');
      this.desk.addEventListener('pointerdown', (event) => event.stopPropagation()); // nothing behind it is touched
      const part = (parent, tag, className, text = '') => {
        const element = document.createElement(tag);
        element.className = className;
        element.textContent = text;
        parent.append(element);
        return element;
      };
      const button = (parent, className, action, picture = '') => {
        const element = part(parent, 'button', `music-button ${className}`);
        element.type = 'button';
        element.innerHTML = `<span class="music-face">${picture}<span class="music-label"></span></span>`;
        element.addEventListener('click', () => action(element));
        return element;
      };
      this.card = part(this.desk, 'section', 'music-wish');
      this.cardName = part(this.card, 'h3', 'music-name');
      this.cardWords = part(this.card, 'p', 'music-words');
      this.ticks = part(this.card, 'ul', 'music-ticks');
      this.showButton = part(this.card, 'button', 'answer accept music-show');
      this.showButton.type = 'button';
      this.showButton.innerHTML = '<span class="face">Give the concert</span>';
      this.showButton.addEventListener('click', () => this.offer());
      const sheets = part(this.desk, 'div', 'music-sheets');
      sheets.setAttribute('role', 'group');
      sheets.setAttribute('aria-label', 'Three sheets of music');
      this.sheetButtons = [0, 1, 2].map((index) => button(sheets, 'music-sheet', () => this.turnTo(index), `<b>${index + 1}</b>`));
      const tools = part(this.desk, 'div', 'music-tools');
      const speeds = part(tools, 'div', 'music-speeds');
      speeds.setAttribute('role', 'group');
      speeds.setAttribute('aria-label', 'Speed');
      this.speedButtons = TEMPOS.map(({ name }, tempo) => {
        const element = button(speeds, 'music-speed', () => this.setTempo(tempo), [PICTURES.slow, PICTURES.middle, PICTURES.fast][tempo]());
        element.setAttribute('aria-label', name);
        element.title = name;
        return element;
      });
      this.paperIcons = { fresh: PICTURES.fresh(), undo: PICTURES.undo() };
      this.freshButton = button(tools, 'music-fresh', () => this.takeFresh(), '<span class="music-fresh-picture"></span>');
      this.songButton = button(tools, 'music-old', () => this.takeSong(), PICTURES.old());
      this.songButton.querySelector('.music-label').textContent = 'Old song';
      this.hallButton = button(tools, 'music-hall', () => this.toggleHall(), PICTURES.hall());
      this.line = this.add('p', 'music-line');
      this.line.setAttribute('aria-live', 'polite');
    }

    // A button over everybody on the stage, and one for the paper, so that all of it works with keys.
    buildSeats() {
      this.seatButtons = Object.fromEntries([...BACK_ROW, ...FRONT_ROW, 'maestro'].map((who) => {
        const { x, y, height, half } = who === 'maestro' ? { ...MAESTRO_SPOT, height: 24, half: 8 } : SEATS[who];
        const button = this.add('button', 'music-seat');
        button.type = 'button';
        const top = BACK_ROW.includes(who) ? y - height : y - height;
        const bottom = BACK_ROW.includes(who) ? Math.min(y, 27) : y;
        this.put(button, x - half, top);
        button.style.width = `${((half * 2) / VIEW.width) * 100}%`;
        button.style.height = `${((bottom - top) / PLACE_HEIGHT) * 100}%`;
        button.addEventListener('click', () => (who === 'maestro' ? this.askMaestro() : this.touchSeat(who)));
        return [who, button];
      }));
      this.grid = this.add('div', 'music-grid');
      this.grid.tabIndex = 0;
      this.grid.setAttribute('role', 'application');
      this.grid.setAttribute('aria-label', 'The paper. The arrows move, the space bar writes a note or takes it away, 1 to 8 choose a musician.');
      this.put(this.grid, PAPER.x, PAPER.y);
      this.grid.style.width = `${(PAPER.width / VIEW.width) * 100}%`;
      this.grid.style.height = `${(PAPER.height / PLACE_HEIGHT) * 100}%`;
      this.grid.addEventListener('focus', () => { if (this.grid.matches(':focus-visible')) this.cursor ??= { step: 0, row: 4 }; });
      this.startButton = this.grid;
    }

    // ---- coming and going
    enter() {
      this.sparks = [];
      this.coins = [];
      this.show = null;
      this.stroke = null;
      this.cursor = null;
      this.dimness = 0;
      this.undo = null;
      this.isSettled = false; // no bells for what was ticked already
      const { today } = this.life;
      this.listener = today && new BoxGuest(listenerOf(today.guest));
      if (this.listener && !today.isDone) this.listener.greetIn = 0.9;
      this.refresh();
      this.showDesk();
      this.nameSeats();
      this.score.begin(-3);
      this.day = kingdom.day;
      this.newcomers = this.life.joined.filter((who) => !this.life.greeted.includes(who));
      this.nextArrival = 1.1;
      this.say(this.life.written < 4 ? TIP : PLAYERS[this.chosen].about);
    }

    leave() {
      if (this.show && !this.show.isPaid && this.day === kingdom.day) this.pay(false);
      this.show = null;
      this.score.hush();
    }

    say(text) {
      if (this.line.textContent !== text) this.line.textContent = text;
    }

    showDesk() {
      const { today, sheets, open, hall } = this.life;
      const { sheet } = this.life;
      this.sheetButtons.forEach((button, index) => {
        button.querySelector('.music-label').textContent = titleOf(sheets[index]);
        button.setAttribute('aria-pressed', String(index === open));
        button.classList.toggle('is-in-hall', hall === index + 1);
        button.classList.toggle('is-empty', sheets[index].notes === EMPTY);
        button.setAttribute('aria-label', `Sheet ${index + 1}: ${titleOf(sheets[index])}${sheets[index].notes === EMPTY ? ', still empty' : ''}${hall === index + 1 ? ', played in the hall' : ''}`);
      });
      this.speedButtons.forEach((button, tempo) => button.setAttribute('aria-pressed', String(tempo === sheet.tempo)));
      const paperIcon = this.undo ? 'undo' : 'fresh';
      if (this.paperIcon !== paperIcon) {
        this.paperIcon = paperIcon;
        this.freshButton.querySelector('.music-label').textContent = this.undo ? 'Undo' : 'New paper';
        this.freshButton.querySelector('.music-fresh-picture').innerHTML = this.paperIcons[paperIcon];
      }
      const isInHall = hall === open + 1;
      this.hallButton.setAttribute('aria-pressed', String(isInHall));
      this.hallButton.querySelector('.music-label').textContent = isInHall ? 'Playing in the hall' : 'Play in the hall';
      this.hallButton.setAttribute('aria-label', isInHall ? 'This tune is played in the hall. Stop it' : 'Play this tune in the hall');
      this.card.hidden = !today;
      if (today) this.showWish(today);
    }

    // The ticks change with every note.
    showWish({ id, guest, isDone }) {
      const { words, thanks } = WISHES[id];
      this.cardName.textContent = listenerOf(guest).name;
      this.cardWords.textContent = isDone ? thanks : words;
      this.card.classList.toggle('is-done', isDone);
      this.showButton.hidden = isDone || Boolean(this.show);
      this.ticks.hidden = isDone;
      if (isDone) return;
      const parts = this.life.judge();
      if (this.ticks.children.length !== parts.length) this.ticks.replaceChildren(...parts.map(() => document.createElement('li')));
      parts.forEach(({ label, isDone: isTicked, now }, i) => {
        const item = this.ticks.children[i];
        const text = isTicked || now === undefined ? label : `${label} (${now})`;
        if (item.textContent !== text) item.textContent = text;
        if (isTicked && item.classList.contains('is-ticked') === false && this.isSettled) {
          sound.play('row', { volume: 0.35, tone: 5 + i * 2 });
          this.bounce(item);
        }
        item.classList.toggle('is-ticked', isTicked);
        item.setAttribute('aria-label', `${text}: ${isTicked ? 'yes' : 'not yet'}`);
      });
      const isReady = parts.every((part) => part.isDone);
      if (isReady && this.isSettled && !this.show && !this.showButton.classList.contains('is-ready')) this.say('That is the tune! Now the concert can begin.');
      this.showButton.classList.toggle('is-ready', isReady);
      this.isSettled = true;
    }

    bounce(element, isBad = false) {
      if (wantsLessMotion.matches) return;
      element.animate(isBad ? { translate: ['0', '-.6em', '.5em', '-.3em', '0'] } : { scale: ['1', '1.12', '.97', '1'] }, { duration: 320, easing: 'ease-out' });
    }

    // ---- writing
    get letterOfChosen() {
      return String(ORDER.indexOf(this.chosen) + 1);
    }

    cellAt(x, y) {
      const step = Math.floor((x - PAPER.x) / CELL);
      const row = Math.floor((y - PAPER.y) / CELL);
      return step >= 0 && step < STEPS && row >= 0 && row < ROWS ? { step, row } : null;
    }

    tap(x, y) {
      const cell = this.cellAt(x, y);
      if (!cell || this.show) return;
      this.cursor = null;
      const isWiping = this.letterAt(cell) === this.letterOfChosen;
      this.stroke = { isWiping, last: cell };
      this.write(cell, isWiping, true);
    }

    point(x, y) {
      this.hover = this.cellAt(x, y);
      if (!this.stroke || this.show) return;
      const cell = this.cellAt(clamp(x, PAPER.x, PAPER.x + PAPER.width - 1), clamp(y, PAPER.y, PAPER.y + PAPER.height - 1));
      const { last, isWiping } = this.stroke;
      const count = Math.max(Math.abs(cell.step - last.step), Math.abs(cell.row - last.row));
      for (let i = 1; i <= count; i += 1) { // a quick finger jumps over some cells
        this.write({ step: Math.round(last.step + ((cell.step - last.step) * i) / count), row: Math.round(last.row + ((cell.row - last.row) * i) / count) }, isWiping, false);
      }
      this.stroke.last = cell;
    }

    letterAt({ step, row }) {
      return this.life.sheet.notes[spotOf(step, row)];
    }

    // The first tap may take the place of somebody else's note, painting on does not.
    write(cell, isWiping, isFirst) {
      const { sheet } = this.life;
      const before = this.letterAt(cell);
      const letter = isWiping ? '.' : this.letterOfChosen;
      if (before === letter || (!isWiping && !isFirst && before !== '.')) return;
      const spot = spotOf(cell.step, cell.row);
      sheet.notes = sheet.notes.slice(0, spot) + letter + sheet.notes.slice(spot + 1);
      this.undo = null;
      if (isWiping) {
        sound.play('step1', { volume: 0.2, tone: 6 - cell.row });
        this.scatter(PAPER.x + (cell.step + 0.5) * CELL, PAPER.y + (cell.row + 0.5) * CELL, P.plaster, 3, 0.5);
      } else {
        this.life.written += 1;
        this.pops.set(spot, this.time);
        this.sample(this.chosen, cell.row);
        if (this.life.written === 4) this.say('Higher lines play higher notes. An empty step is a rest.');
      }
      this.refresh();
      this.showDesk();
    }

    // Somebody plays one note at once, for the king who is just writing it.
    sample(who, row) {
      if (this.time - this.lastSample < 0.05) return;
      this.lastSample = this.time;
      const { band } = this.score;
      if (Score.isHeard && band) band.play(who, NOTES[row], sound.context.currentTime, 0.28);
      Object.assign(this.moves[who], { at: this.time, row, long: 0.28, count: this.moves[who].count + 1 });
    }

    refresh() {
      const { notes } = this.life.sheet;
      this.paper.clear();
      this.paper.stamp(this.blank);
      this.plays = Object.fromEntries(ORDER.map((who) => [who, []]));
      [...notes].forEach((letter, spot) => {
        if (letter === '.') return;
        const step = Math.floor(spot / ROWS);
        const who = ORDER[letter - 1];
        this.paper.stamp(HEAD_LAYERS[who], PAPER_EDGE + step * CELL, 3 + (spot % ROWS) * CELL);
        this.plays[who][step] = true;
      });
    }

    // ---- the tools
    changeSheet(change) {
      Object.assign(this.life.sheet, change);
      this.refresh();
      this.showDesk();
    }

    turnTo(index) {
      if (this.show || index === this.life.open) return;
      this.life.open = index;
      this.undo = null;
      sound.play('scroll', { volume: 0.35 });
      this.score.begin(-2);
      this.changeSheet({});
      this.say(this.life.sheet.notes === EMPTY ? 'The title is there already. Only the notes are missing.' : titleOf(this.life.sheet));
    }

    setTempo(tempo) {
      if (this.show) return;
      sound.play('button-in', { volume: 0.4, tone: tempo * 3 });
      this.changeSheet({ tempo });
      this.say(titleOf(this.life.sheet));
    }

    takeFresh() {
      if (this.show) return;
      const { sheet } = this.life;
      sound.play('scroll', { volume: 0.35, tone: this.undo ? -3 : 2 });
      if (this.undo) {
        const { undo } = this;
        this.undo = null;
        this.changeSheet(undo);
        return;
      }
      if (sheet.notes !== EMPTY) this.undo = { ...sheet };
      this.changeSheet({ notes: EMPTY, seed: (sheet.seed * 7 + this.life.written + 13) % 1000 });
      this.say('The title is there already. Only the notes are missing.');
    }

    // The songs that everybody knows, one after the other.
    takeSong() {
      if (this.show) return;
      const songs = OLD_SONGS.filter(({ needs }) => needs.every((who) => this.life.has(who)));
      const { sheet } = this.life;
      let song = songs[this.songIndex % songs.length];
      if (song.notes === sheet.notes) {
        this.songIndex += 1;
        song = songs[this.songIndex % songs.length];
      }
      this.songIndex += 1;
      this.undo ??= sheet.notes === EMPTY ? null : { ...sheet };
      sound.play('scroll', { volume: 0.35, tone: 4 });
      this.score.begin(-2);
      this.changeSheet({ notes: song.notes, tempo: song.tempo, seed: song.seed });
      this.say(titleOf(this.life.sheet));
    }

    toggleHall() {
      if (this.show) return;
      const { life } = this;
      const isOn = life.hall !== life.open + 1;
      if (isOn && life.sheet.notes === EMPTY) {
        sound.play('refuse', { volume: 0.2 });
        this.say('An empty paper is very quiet. The guests would only hear their own shoes.');
        return;
      }
      life.hall = isOn ? life.open + 1 : 0;
      sound.play(isOn ? 'pair' : 'button', { volume: 0.35 });
      this.showDesk();
      this.say(isOn ? `Now the hall hears the ${titleOf(life.sheet)}.` : 'The hall has its old music back.');
    }

    // ---- the musicians
    touchSeat(who) {
      if (this.show) return;
      if (this.life.has(who)) this.choose(who);
      else {
        this.nudge = { who, at: this.time };
        sound.play('step1', { volume: 0.25, tone: -3 });
        this.say(PLAYERS[who].chair);
      }
    }

    choose(who) {
      if (!this.life.has(who) || this.show) return;
      this.chosen = who;
      this.sample(who, 4);
      this.say(this.life.written < 4 ? TIP : `${PLAYERS[who].title}. ${PLAYERS[who].about}`);
      this.nameSeats();
    }

    nameSeats() {
      Object.entries(this.seatButtons).forEach(([who, button]) => {
        if (who === 'maestro') button.setAttribute('aria-label', 'Ask Alfonso Upbeat');
        else {
          button.setAttribute('aria-label', this.life.has(who) ? PLAYERS[who].title : 'An empty chair');
          button.setAttribute('aria-pressed', String(who === this.chosen));
        }
      });
    }

    askMaestro() {
      this.saying = (this.saying ?? -1) + 1;
      this.say(SAYINGS[this.saying % SAYINGS.length]);
      this.maestroTalks = this.time + 1.1;
      sound.say(MAESTRO.voice, 'happy', 0, MAESTRO.tone, 0.35);
    }

    hit({ who, row, long, position }) {
      const late = (this.score.position - position) / this.score.speed;
      const move = this.moves[who];
      Object.assign(move, { at: this.time - late, row, long, count: move.count + 1 });
    }

    // Seconds until somebody's next note.
    aheadOf(who) {
      const { position, speed } = this.score;
      const from = Math.floor(position);
      for (let step = Math.max(0, from); step <= from + 3; step += 1) {
        const isOver = this.show && step >= STEPS;
        const plays = isOver ? step === SHOW.end && this.life.has(who) : this.plays[who][modulo(step, STEPS)];
        if (plays && heardAt(step) > position) return (heardAt(step) - position) / speed;
      }
      return 9;
    }

    moveOf(who) {
      const { at, row, long, count } = this.moves[who];
      const age = this.time - at;
      const ahead = this.aheadOf(who);
      return { age, ahead, gap: age + ahead, long, row, count, high: 1 - row / (ROWS - 1), time: this.time, position: this.score.position, isIdle: !this.show && this.plays[who].length === 0 && age > 1.5 };
    }

    // ---- the concert
    offer() {
      const { today } = this.life;
      if (!today || today.isDone || this.show) return;
      const missing = this.life.judge().findIndex(({ isDone }) => !isDone);
      if (missing >= 0) {
        sound.play('refuse', { volume: 0.25 });
        this.bounce(this.ticks.children[missing], true);
        this.listener.doEmote('shake', 0.8);
        this.say(`Not yet: ${this.life.judge()[missing].label.toLowerCase()}.`);
        return;
      }
      document.activeElement?.blur();
      this.undo = null;
      this.show = { time: 0, isPaid: false, clapAt: null };
      this.score.begin(-SHOW.wait);
      this.say(`${titleOf(this.life.sheet)}, played for ${listenerOf(today.guest).name}`);
      this.showDesk();
      this.listener.isTalking = false;
    }

    // The light has come to a step.
    reach(step) {
      if (!this.show) return;
      if (step === -4 || step === -2) this.tapStick();
      if (step === SHOW.end + 1) this.show.clapAt = this.show.time;
    }

    tapStick() {
      this.stickAt = this.time;
      sound.play('step1', { volume: 0.5, tone: 9 });
    }

    // All together, once.
    orderChord(at) {
      const { score } = this;
      this.life.joined.forEach((who) => {
        const row = LAST_CHORD[who];
        if (at !== null) score.band.play(who, NOTES[row], at, 0.8, 0.7);
        score.orders.push({ who, row, step: SHOW.end, position: heardAt(SHOW.end), long: 0.8 });
      });
    }

    updateShow(delta) {
      const { show } = this;
      show.time += delta;
      if (show.clapAt === null) return;
      const since = show.time - show.clapAt;
      if (!show.isClapping) {
        show.isClapping = true;
        this.applaud();
      }
      if (since > SHOW.clap && !show.isPaid) this.pay();
      if (show.isPaid && this.coins.length === 0 && since > SHOW.clap + 1.2) this.endShow();
    }

    applaud() {
      clapping();
      sound.play('cheer', { volume: 0.4, delay: 0.1 });
      this.listener.react('happy');
      this.listener.reactionTime = -0.05;
    }

    // The coins fly from the box onto the stage. The kingdom has them from this moment on.
    pay(isHere = true) {
      const { gold, newcomer } = this.life.fulfil();
      const differences = this.stockBar.apply({ gold });
      this.show.isPaid = true;
      this.say(`${gold} pieces of gold, and all of them hit the stage!`);
      this.did?.('concert', 1);
      const spot = { x: 86, y: STAGE.floor - 2 };
      const isSeen = isHere && !wantsLessMotion.matches;
      const pieces = Math.min(gold, SHOW.pieces);
      const last = isSeen ? pieces * SHOW.coin + SHOW.flight + 0.5 : 0;
      if (isSeen) {
        for (let i = 0; i < pieces; i += 1) {
          const start = this.time + SOUND_AHEAD + i * SHOW.coin;
          this.coins.push({ start, from: { x: BOX.x + 6, y: BOX.rail - 6 }, to: { x: 58 + noiseAt(i, this.life.concerts, 3) * 58, y: STAGE.floor - 3 + noiseAt(i, 5) * 4 }, goneAt: this.time + last + FIRST_TOKEN + i * TOKEN_GAP });
          sound.play('coin1', { volume: 0.3, tone: noiseAt(i, 9) * 5 - 2, delay: start - this.time + SHOW.flight });
        }
      }
      if (isHere) this.goods.carry(differences, spot, false, last);
      else differences.forEach(({ key, difference }) => this.stockBar.move(key, difference));
      this.showWish(this.life.today);
      if (this.listener) this.listener.thankIn = 0.3;
      if (newcomer) {
        this.newcomers.push(newcomer);
        this.nextArrival = last + 1.4;
      } else if (this.life.concerts > 0) this.nextArrival = 1;
    }

    endShow() {
      this.show = null;
      this.score.begin(-3);
      this.showDesk();
      if (this.newcomers.length === 0) this.say('Tomorrow somebody else will sit in the box.');
    }

    // Somebody new comes down onto the chair, and the whole stage shakes a little.
    updateArrivals(delta) {
      Object.keys(this.falls).forEach((who) => { this.falls[who] += delta; });
      if (this.show || this.newcomers.length === 0) return;
      this.nextArrival -= delta;
      if (this.nextArrival > 0) return;
      const who = this.newcomers.shift();
      this.nextArrival = 1.8;
      this.falls[who] = 0;
      this.life.greeted.push(who);
      this.chosen = who;
      sound.play('whoosh', { volume: 0.25, tone: -4 });
      sound.play('housepop', { volume: 0.5, delay: FALL_SECONDS });
      sound.play('fanfare', { volume: 0.35, delay: FALL_SECONDS + 0.25 });
      this.showDesk();
      this.nameSeats();
      this.say(`${PLAYERS[who].title} has joined the orchestra!`);
    }

    // ---- keys: the arrows move on the paper, 1 to 8 choose
    hold(key, isDown) {
      if (!isDown || this.show) return;
      const way = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[key];
      if (way) {
        this.grid.focus({ focusVisible: true });
        const { step, row } = this.cursor ?? { step: way[0] < 0 ? 1 : -1 + Number(way[0] === 0), row: 4 - way[1] };
        this.cursor = { step: modulo(step + way[0], STEPS), row: clamp(row + way[1], 0, ROWS - 1) };
        const letter = this.letterAt(this.cursor);
        this.say(`Step ${this.cursor.step + 1}, line ${this.cursor.row + 1}${letter === '.' ? '' : `: ${PLAYERS[ORDER[letter - 1]].title.toLowerCase()}`}`);
      } else if (/^[1-8]$/.test(key)) this.touchSeat([...FRONT_ROW, ...BACK_ROW][key - 1]);
    }

    press() {
      if (this.show || !this.cursor) return;
      this.write(this.cursor, this.letterAt(this.cursor) === this.letterOfChosen, true);
    }

    // ---- every frame
    update(delta) {
      super.update(delta);
      if (this.day !== kingdom.day) this.enter(); // a new day has begun while he was here
      this.score.update(delta);
      if (this.show) this.updateShow(delta);
      this.updateArrivals(delta);
      this.listener?.update(delta);
      this.coins = this.coins.filter(({ goneAt }) => goneAt > this.time);
      this.dimness = clamp(this.dimness + (this.show ? delta : -delta) * 2.2, 0, 1);
    }

    draw() {
      const { painter } = this;
      painter.stamp(this.walls, 0, -CEILING_HEIGHT);
      this.drawChosenLight();
      [...BACK_ROW, ...FRONT_ROW].forEach((who) => this.drawPlayer(who));
      this.drawMaestro();
      this.drawBox();
      this.drawPaper();
      this.drawDark();
      this.drawCoins();
      this.drawArrow();
      this.drawSparks();
    }

    drawPlayer(who) {
      const { painter, life, falls } = this;
      const { x, y, half } = SEATS[who];
      const isThere = life.greeted.includes(who);
      if (!isThere) {
        this.drawChair(who, x, y);
        return;
      }
      const fall = falls[who];
      let lift = 0;
      if (fall !== undefined && fall < 1 && !wantsLessMotion.matches) {
        const share = shareOf(fall, 0, FALL_SECONDS);
        lift = share < 1 ? 60 * (1 - share * share) : 5 * arch(shareOf(fall, FALL_SECONDS, 0.26));
        if (share === 1 && !this.hasLanded?.[who]) {
          this.hasLanded = { ...this.hasLanded, [who]: true };
          this.puff(x - 5, y, P.plaster[3], 6, { spread: 26 });
          this.puff(x + 5, y, P.plaster[3], 6, { spread: 26 });
        }
      }
      if (who !== 'clock') {
        if (lift) drawShadow(painter, x, y, half - 1 - lift * 0.05, 0.3);
        else painter.stamp(this.shadows[half], x - half, y - 2);
      }
      DRAW[who](painter, x, y - lift, this.moveOf(who));
    }

    drawChair(who, x, y) {
      const { painter, nudge } = this;
      const since = this.time - nudge.at;
      const shake = nudge.who === who && since < 0.5 && !wantsLessMotion.matches ? Math.sin(since * 36) * 1.4 * (1 - since / 0.5) : 0;
      if (who === 'clock') {
        painter.stamp(ART.paperSign, x - 4 + shake, y - 14);
        return;
      }
      painter.stamp(this.stool, x - 7, y - 8);
      painter.stamp(ART.paperSign, x - 4 + shake, y - 17);
    }

    // The light on whoever is chosen.
    drawChosenLight() {
      const { painter } = this;
      const { x, y, half } = SEATS[this.chosen];
      if (this.show) return;
      const top = 6;
      for (let i = 0; i < 6; i += 1) {
        const from = top + ((y - top) * i) / 6;
        const reach = half * (0.45 + 0.13 * i);
        painter.rect(Math.round(x - reach), Math.round(from), Math.round(reach * 2), Math.round((y - top) / 6) + 1, 'rgba(255, 241, 142, .15)');
      }
      painter.rect(x - half - 1, y - 1, half * 2 + 2, 1, 'rgba(255, 241, 142, .4)');
      painter.rect(x - half - 2, y, half * 2 + 4, 1, 'rgba(255, 241, 142, .4)');
    }

    drawArrow() {
      if (this.show || this.falls[this.chosen] < 1) return;
      const { x, y, height } = SEATS[this.chosen];
      const bob = wantsLessMotion.matches ? 0 : Math.abs(Math.sin(this.time * 3.2)) * 1.6;
      this.painter.stamp(ARROW, x - 4, Math.max(-3, y - height - 10) - bob);
    }

    drawMaestro() {
      const { painter, score } = this;
      const { x, y } = MAESTRO_SPOT;
      const hasNotes = this.life.sheet.notes !== EMPTY;
      const isTapping = this.stickAt !== undefined && this.time - this.stickAt < 0.22;
      const beat = modulo(score.position / 4, 1);
      let up = 0.75 * Math.sin(Math.PI * beat) ** 0.8 + (beat > 0.5 ? 0.2 * (beat - 0.5) : 0);
      if (!hasNotes) up = 0;
      if (isTapping) up = 0.35 * arch(shareOf(this.time - this.stickAt, 0, 0.22));
      if (this.show?.clapAt) up = 0;
      const isTalking = this.time < (this.maestroTalks ?? 0);
      const sprite = this.maestro({ mouthOpen: isTalking && Math.floor(this.time / 0.13) % 2 === 0, headTurned: !hasNotes && this.time % 6 > 3, eyesClosed: this.time % 7 < 0.13, smiling: Boolean(this.show?.clapAt) });
      const nod = wantsLessMotion.matches || !hasNotes ? 0 : 1.1 * Math.max(0, Math.cos(beat * 2 * Math.PI)) ** 3;
      const bow = this.show?.clapAt ? 3 * smooth(arch(shareOf(this.show.time - this.show.clapAt, 0.3, 1.3))) : 0;
      drawShadow(painter, x, y, 7, 0.3);
      stampPerson(painter, sprite, x, y, { sink: bow * 0.4, headDrop: nod + bow });
      painter.stamp(BATON_ARM[clamp(Math.round(up * 5), 0, 5)], x - 2, y - 30 + bow * 0.4);
    }

    drawBox() {
      const { painter, listener } = this;
      if (listener) {
        painter.within(BOX.x + 1, BOX.top, BOX.width - 2, BOX.rail - BOX.top + 2, () => listener.draw(painter, { bread: 1 }, { dim: 0, lit: 0 }));
      }
      painter.stamp(this.boxFront, BOX.x - 3, -CEILING_HEIGHT);
    }

    drawPaper() {
      const { painter, score, life } = this;
      const { notes } = life.sheet;
      painter.stamp(this.paper, PAPER.x - PAPER_EDGE, PAPER.y - 3);
      const isRunning = score.position >= 0 && !(this.show && score.position >= STEPS);
      const now = isRunning ? modulo(score.lastStep, STEPS) : -1;
      painter.stamp(ALL_LAMPS, PAPER.x, PAPER.y - 6);
      if (now >= 0) painter.stamp(LAMP_ON, PAPER.x + now * CELL, PAPER.y - 6);
      if (now >= 0) {
        const x = PAPER.x + now * CELL;
        painter.rect(x, PAPER.y, CELL, PAPER.height, 'rgba(252, 203, 66, .42)');
        const share = shareOf((score.position - heardAt(score.lastStep)) / score.speed, 0, 0.2);
        const jump = wantsLessMotion.matches ? 0 : 2.4 * arch(share);
        for (let row = 0; row < ROWS; row += 1) {
          const letter = notes[spotOf(now, row)];
          if (letter !== '.') painter.stamp(HEAD_LAYERS[ORDER[letter - 1]], x, PAPER.y + row * CELL - jump);
        }
      }
      this.pops.forEach((at, spot) => {
        const age = this.time - at;
        if (age > 0.26 || notes[spot] === '.') {
          this.pops.delete(spot);
          return;
        }
        const step = Math.floor(spot / ROWS);
        if (!wantsLessMotion.matches && step !== now) painter.stamp(HEAD_LAYERS[ORDER[notes[spot] - 1]], PAPER.x + step * CELL, PAPER.y + (spot % ROWS) * CELL - 4 * arch(age / 0.26));
      });
      this.drawCursor();
    }

    // Where the next note would be: the chosen head, very pale, and a frame for the keys.
    drawCursor() {
      const { painter, show, cursor, stroke } = this;
      const cell = cursor ?? (canHover.matches ? this.hover : null);
      if (show || !cell || stroke) return;
      const x = PAPER.x + cell.step * CELL;
      const y = PAPER.y + cell.row * CELL;
      if (this.letterAt(cell) === '.') painter.faded(0.45, () => painter.stamp(HEAD_LAYERS[this.chosen], x, y));
      if (!cursor) return;
      [[-1, -1, CELL + 2, 1], [-1, CELL, CELL + 2, 1], [-1, 0, 1, CELL], [CELL, 0, 1, CELL]].forEach(([left, top, width, height]) => painter.rect(x + left, y + top, width, height, P.red[2]));
    }

    drawDark() {
      if (this.dimness === 0) return;
      const { painter } = this;
      const { left, floor } = STAGE;
      const dark = `rgba(24, 14, 46, ${(0.5 * smooth(this.dimness)).toFixed(2)})`;
      painter.rect(0, -CEILING_HEIGHT, left - 5, PLACE_HEIGHT, dark);
      painter.rect(BOX.x + BOX.width, -CEILING_HEIGHT, VIEW.width - BOX.x - BOX.width, PLACE_HEIGHT, dark);
      painter.rect(left - 5, PAPER.y, 4, VIEW.height - PAPER.y, dark);
      painter.rect(left - 1, PAPER.y, BOX.x + BOX.width - left + 1, VIEW.height - PAPER.y, `rgba(24, 14, 46, ${(0.22 * smooth(this.dimness)).toFixed(2)})`);
    }

    drawCoins() {
      const { painter } = this;
      this.coins.forEach(({ start, from, to }) => {
        const age = this.time - start;
        if (age < 0) return;
        const share = shareOf(age, 0, SHOW.flight);
        const bounce = 4 * arch(shareOf(age, SHOW.flight, 0.22));
        const x = from.x + (to.x - from.x) * share;
        const y = from.y + (to.y - from.y) * share - 16 * arch(share) - bounce;
        painter.stamp(COIN, x - 3, y - 6);
      });
    }
  }
  const FALL_SECONDS = 0.42;

  // Somebody in the box. He hears the tune, and only says something when he comes and when it is over.
  class BoxGuest extends Visitor {
    constructor(person) {
      super({ ...person, partner: null }, BOX.x + 9, 40);
      this.greetIn = null;
      this.thankIn = null;
      this.talkLeft = 0;
      sound.prepareVoice?.(person);
    }

    listenToSteps() {}

    speak(mood) {
      const { voice, tone = 0, volume } = this.request;
      this.talkLeft = sound.say(voice, mood, 0, tone, (volume ?? VOICE_VOLUME) * 0.8) ?? 1.4;
    }

    update(delta) {
      super.update(delta);
      if (this.greetIn !== null && (this.greetIn -= delta) <= 0) {
        this.greetIn = null;
        this.speak('ask');
      }
      if (this.thankIn !== null && (this.thankIn -= delta) <= 0) {
        this.thankIn = null;
        this.speak('happy');
      }
      this.talkLeft -= delta;
      this.isTalking = this.talkLeft > 0;
      if (this.reaction && this.reactionTime > 2.4) this.reaction = null;
    }
  }

  const blankPoseOf = (look) => (pose) => personSprite({ ...look, item: null }, { ...STANDING, ...pose }, false, 1);

  // Many hands: short bursts of noise, made once.
  let clapBuffer = null;
  function clapping() {
    if (!Score.isHeard) return;
    const { context } = sound;
    if (!clapBuffer) {
      const rate = context.sampleRate;
      clapBuffer = context.createBuffer(2, Math.floor(rate * 2.3), rate);
      for (let hand = 0; hand < 74; hand += 1) {
        const share = noiseAt(hand, 1, 8);
        const at = Math.floor((0.02 + share * 1.95) * rate);
        const loud = (0.35 + 0.65 * noiseAt(hand, 2, 8)) * (1 - 0.75 * share);
        const side = noiseAt(hand, 3, 8);
        const tone = 0.25 + 0.3 * noiseAt(hand, 4, 8);
        [0, 1].forEach((channel) => {
          const data = clapBuffer.getChannelData(channel);
          let smoothed = 0;
          for (let i = 0; i < rate * 0.03; i += 1) {
            smoothed += tone * ((noiseAt(i, hand, 9) * 2 - 1) - smoothed);
            data[at + i] += smoothed * loud * Math.exp(-i / (rate * 0.006)) * (channel ? side : 1 - side);
          }
        });
      }
    }
    const source = context.createBufferSource();
    const gain = knob(context, 0.55);
    source.buffer = clapBuffer;
    source.connect(gain).connect(sound.knob);
    source.onended = () => gain.disconnect();
    source.start();
  }

  Object.assign(musicKit, { STEPS, ROWS, TEMPOS, OLD_SONGS, LAST_CHORD, NOTES, VOLUME, DRAW, Score, Band, heardAt, spotOf, readTune, titleOf, listenerOf, drawn, osc, knob, filter, strike, hiss, clapping });
  ROOMS.music = MusicRoom;
}
