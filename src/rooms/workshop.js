// The workshop under the garden. The king puts two things into the hands of a machine called Gulp and pulls the lever. Gulp
// swallows both, shakes, whistles, coughs, stops... and then his door flies open. What comes out is an invention, or a warm
// lump. An invention can go into the machine again. Twice a day it costs nothing, one more time two logs.
//   1. the things   2. the inventions   3. what is said   4. the part of the kingdom that remembers everything
//   5. what the inventions do in the hall and outside   6. sounds   7. drawings   8. the place itself   9. the book
{
  const P = PALETTE;
  const INK = {
    k: OUTLINE, K: P.black[1], j: P.black[2], J: P.black[3], W: '#ffffff', w: P.white[2], v: P.white[1], V: P.white[0],
    r: P.red[3], R: P.red[2], q: P.red[1], y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1], o: P.orange[3], O: P.orange[2], a: P.orange[4], Q: P.orange[1],
    b: P.blue[3], B: P.blue[2], c: P.blue[4], C: P.blue[1], l: P.leaf[3], L: P.leaf[4], z: P.leaf[2], Z: P.leaf[1], n: P.wood[4], N: P.wood[3], m: P.wood[2], M: P.wood[1],
    s: P.stone[3], S: P.stone[4], x: P.stone[2], X: P.stone[1], p: P.pink[3], P: P.pink[2], i: P.pink[4], f: P.plaster[3], F: P.plaster[4], A: P.plaster[2], D: P.plaster[1],
    u: P.purple[3], U: P.purple[2], h: P.purple[4], H: P.purple[1], t: P.teal[3], T: P.teal[2], 1: P.skin[3], 2: P.skin[2], 3: P.skin[4], 4: P.brown[4], d: P.brown[3], e: P.brown[2], E: P.brown[1],
  };

  // A large wheel with four spokes, and small ones for many of the drawings. All of them get their outline from outlined().
  const wheelOn = (part, x, y, radius, [rim, dark, spoke, hub] = [P.wood[4], P.wood[2], P.wood[3], P.gold[3]]) => {
    for (let row = -Math.ceil(radius); row < radius; row += 1) {
      for (let column = -Math.ceil(radius); column < radius; column += 1) {
        const far = Math.hypot(column + 0.5, row + 0.5);
        if (far > radius) continue;
        const isSpoke = Math.abs(column + 0.5) < 1 || Math.abs(row + 0.5) < 1;
        part.rect(x + column, y + row, 1, 1, far > radius - 1.9 ? (column + row < 0 ? rim : dark) : far < 1.5 ? hub : isSpoke ? spoke : OUTLINE);
      }
    }
  };
  const SMALL_WHEELS = {
    5: ['.123.', '1kk43', '2k5k3', '34kk3', '.333.'],
    7: ['..112..', '.1...3.', '1..4..3', '1.454.3', '2..4..3', '.3...3.', '..333..'],
  };
  const METALS = { steel: [P.stone[4], P.stone[3], P.stone[2]], wood: [P.wood[4], P.wood[3], P.wood[2]], gold: [P.gold[4], P.gold[3], P.gold[1]] };
  const smallWheel = (part, x, y, size, metal = 'steel') => {
    const [light, middle, dark] = METALS[metal];
    part.map(SMALL_WHEELS[size], { 1: light, 2: middle, 3: dark, 4: middle, 5: metal === 'gold' ? P.red[3] : P.gold[3], k: OUTLINE }, x, y);
  };

  // ---- 1. the things. "riddle" is what Ida says about them in the hint of the day: "something round and something loud".
  // The first twelve lie there from the beginning, the others come from somewhere: "from" is a deed, see errands.js.
  const THINGS = {
    boot: { name: 'Boot', riddle: 'something that likes mud', rows: ['.4dddde...', '.4dddde...', '.EEEEEE...', '..4dde....', '..4dde....', '..4ddde...', '..4dddddd.', '..44dddddd', '..ddddddde', '..EEEEEEEE', '..EE...EE.'] },
    bread: { name: 'Bread', riddle: 'something from the oven', rows: ['...OOOOOO...', '..OaaaoooO..', '.OaaYooYooO.', 'OaaYooYooYoO', 'OaYooYooYooO', 'OaoooooooooO', 'OooooooooooQ', '.QOOOOOOOOQ.'] },
    clock: { name: 'Clock', riddle: 'something that ticks', rows: ['.yy.....gg.', 'yYyyyyyyygg', '.yyWWWWWgg.', '.yWWWkWWWg.', 'yWWWWkWWWWg', 'yWWWWkWWWWg', 'yWWWWkkkWWg', 'yWWWWWWWWwg', '.yWWWWWWwg.', '..ggWWWgg..', '...ggggg...', '..gg...gg..'] },
    umbrella: { name: 'Umbrella', riddle: 'something for wet days', rows: ['.....n.....', '...rrrRR...', '..rWWRRWq..', '.rWWWRRWWq.', 'rrWWWRRWWqq', 'r.WW.R.WW.q', '.....n.....', '.....n.....', '.....n.....', '.....N..N..', '.....NNNN..'] },
    candle: { name: 'Candle', riddle: 'something hot', rows: ['.....Y.....', '....Yo.....', '....ooo....', '.....r.....', '....FFf....', '....FfA....', '....FfA....', '....FfA....', '....FfA.gg.', '.yyyyyygg.g', '..gggggG.g.', '...GGGG....'] },
    spring: { name: 'Spring', riddle: 'something that bounces', rows: ['SSSSSSSS.', '.......ss', '.SSSSSSS.', 'ss.......', '.SSSSSSS.', '.......ss', '.SSSSSSS.', 'ss.......', '.SSSSSSS.', '.......ss', 'xsssssss.'] },
    feather: { name: 'Goose feather', riddle: 'something that a goose has lost', rows: ['.......WWW.', '.....WWWWWw', '....WWWWnWw', '...WWWWnWWw', '...WWWnWWw.', '..WWWnWWWw.', '..WWnWWWw..', '..WnWWw....', '..nWww.....', '.n.........', 'n..........'] },
    bucket: { name: 'Bucket', riddle: 'something that holds water', rows: ['...xxxxx...', '..x.....x..', '.x.......x.', 'nccccccccbm', 'nnNnNNnNNmm', 'sSSSssssxxx', '.nNnNNnNmm.', '.nNnNNnNmm.', '.sSSSsssxx.', '..NnNNnNm..', '..mmmmmmm..'] },
    cheese: { name: 'Cheese', riddle: 'something with holes', rows: ['.......YYy..', '.....YYYYYy.', '...YYYYYYYYy', '.YYYYYYYYYYy', 'yyyyyyyyyyyg', 'yyygyyyyyyyg', 'yGyyyyyggyyg', 'yyyyygyGGyyg', 'yyyyyGyyyyyg', 'gggggggggggG'] },
    trumpet: { name: 'Trumpet', riddle: 'something loud', rows: ['...........y', '..........Yy', '..W.W.W..YYg', '..g.g.g.YYyg', 'yYYYYYYYYyyg', '.yyyyyyyyygg', '..y.....gyyg', '..yyyyyyg.gg', '...ggggg...G'] },
    wheel: { name: 'Wheel', riddle: 'something round', size: [12, 12], draw: (part) => wheelOn(part, 6, 6, 6) },
    sock: { name: 'Sock', riddle: 'something that is always alone', rows: ['..FFFFf....', '..rrrRR....', '..FFFFf....', '..rrrRR....', '..FFFFf....', '..rrrRRR...', '..FFFFFff..', '..rrrrrRRR.', '..FFFFFFFff', '...rrrRRRRR', '....qqqqqq.'] },
    fish: { name: 'Fish', riddle: 'something wet', from: { deed: 'fish', place: 'harbour' }, rows: ['.....bbb....', '...bbbbBB...', 'b..ccbbbbB..', 'bb.cccbbbkb.', '.bbccccbbbbb', '.bbbccccbbbB', 'bb.WWWWWWWB.', 'B..wWWWWww..', '....wBBw....'] },
    pumpkin: { name: 'Pumpkin', riddle: 'something orange', from: { deed: 'harvest', place: 'garden' }, rows: ['.....zz....', '....zl.....', '..OoaoOoO..', '.OoaaoOooO.', 'OoaaooOoooQ', 'OoaaooOoooQ', 'OoaoooOoooQ', 'OooooOOooOQ', '.OoooOooOQ.', '..QQOQOQQ..'] },
    egg: { name: 'Egg', riddle: 'something that breaks', from: { deed: 'feed', place: 'stable' }, rows: ['...FFf...', '..FFFff..', '.FFFfffA.', '.FFffffA.', 'FFFfffffA', 'FFffffffA', 'FfffffffA', 'ffffffffA', 'ffffffAAD', '.fffAAAD.', '..AADDD..'] },
    bone: { name: 'Bone', riddle: 'something for a dog', from: { deed: 'dig', place: 'cellar' }, rows: ['.......FF..', '.......FFF.', '.......FFFf', '......FFFff', '.....FFff..', '....FFff...', '.FFFFff....', 'FFFFff.....', '.fFFf......', '..fff......', '...f.......'] },
    paint: { name: 'Paint', riddle: 'something that drips', from: { deed: 'painted', place: 'studio' }, rows: ['........nn.', '.......nn..', '.uuuuunnuu.', 'uhhhhhhhhuu', 'SuuuuuuuuUs', 'SSuuSuuSuss', 'SSSuSSuSSss', 'SSSuSSSSSss', 'SSSSSSSSsss', 'xsssssssssx', '.xxxxxxxxx.'] },
    bell: { name: 'Bell', riddle: 'something that rings', from: { deed: 'thanks', place: 'hall' }, rows: ['....mm.....', '...NNnm....', '...NNnm....', '....yy.....', '...yYyg....', '..yYyyyg...', '..yYyyyg...', '..yYyyyg...', '.yYyyyyyg..', '.yYyyyyyg..', 'gggggggggG.', '....GGG....'] },
  };
  const FOUND_WORDS = { // what the news says when one of them comes to the workshop
    fish: 'a wise old fish', pumpkin: 'a big pumpkin', egg: 'a warm egg', bone: 'an old bone', paint: 'purple paint', bell: 'a small bell',
  };

  // ---- 2. the inventions, in the order of the book. "of" are the two things, "gift" is what the first one of its kind
  // brings in a hamlet; it grows with the kingdom. Those with a "riddle" can go into the machine again. "does" is told in the book: it can be seen in the game.
  const INVENTIONS = {
    drywich: {
      of: ['bread', 'umbrella'], name: 'Sandwich that stays dry', joke: 'Two slices and a small roof. Ducks are jealous.', gift: { bread: 5 },
      rows: ['......n.......', '....rrrRR.....', '..rrWWRRWWq...', '.rrWWWRRWWWqq.', 'rrWWWWRRWWWWqq', 'r..W..n..W...q', '......n.......', '...aaanaaaa...', '.aaYaaaYaaaoO.', '.llLlLllLlLlz.', 'yyyyyyyyyyyyyy', '.OaaaaaaaaaoO.', '..OOOOOOOOOO..'],
    },
    toast: {
      of: ['bread', 'spring'], name: 'Toast that jumps', joke: 'It jumps when it is done. And when it is bored.', gift: { bread: 4 }, does: 'It jumps in the hall and brings a loaf every morning.',
      rows: ['....NaaaaN....', '....aFFFfa....', '....aFFfAa....', '....NaaaaN....', '.....SSSS.....', '....s.........', '.....SSSS.....', '..SSkkkkkkSs..', '.SSSSSSSSSSss.', '.SWWSSSrRSSsx.', '.SWSSSSRqSSsx.', '.SSSSSSSSSSsx.', '.sssssssssssx.', '..KK......KK..'],
    },
    cake: {
      of: ['bread', 'candle'], name: 'Cake for any birthday', joke: 'It is bread with a candle. Sing, and nobody will notice.', riddle: 'something for a birthday', gift: { bread: 4 },
      rows: ['......Y......', '......o......', '......W......', '......b......', '..iiiiWiiip..', '.iWWiiiiWipp.', '.iipiipiippP.', '.FFpFFpFFfpf.', '.FFFFFFFFFfA.', '.PPPPPPPPPPP.', '.FFFFFFFFFfA.', 'wwwwwwwwwwwwv', '.vvvvvvvvvvv.'],
    },
    sandwich: {
      of: ['bread', 'cheese'], name: 'Cheese sandwich', joke: 'It worked at once! The machine looks a bit sad about it.', riddle: 'something with two slices', gift: { bread: 5 },
      rows: ['...OaaaaaaO...', '..aaYaaYaaaO..', '.aaaaaaaYaaaO.', '.OOOOOOOOOOOO.', '.LlLLlLLlLLlz.', 'YYYYYYYYYYYYYy', '.yyygyyyyygyg.', '..gy..gyy..g..', '.OaaaaaaaaaoO.', '..OOOOOOOOOO..'],
    },
    loafers: {
      of: ['bread', 'boot'], name: 'Loaf shoes', joke: 'Baked on Monday, worn on Tuesday, eaten on Wednesday.', gift: { bread: 4 },
      rows: ['..aaaO........', '.aakkkO.......', '.aOkkkaO......', '.aaOOOaaooo...', '.aaaYaaYaaooO.', '.OaaaYaaYaaoOO', '.OoaaaaaaaaaoO', '.QOooooooooooQ', '..QQQQQQQQQQQ.', '..QQQ...QQQQ..'],
    },
    roll: {
      of: ['bread', 'wheel'], name: 'Bread roll', joke: 'It rolls. So it is a roll. At last somebody did it right.', gift: { bread: 5 },
      size: [14, 13],
      draw(part) {
        part.map(['....aaaaaa....', '..aaaaYaaooo..', '.aaYaaaYaaooO.', '.aaaYaaaYaaoO.', 'aaaaaaaaaaaooO', 'aooooooooooooO', 'OoooooooooooOQ', '.OOOOOOOOOOOQ.'], INK, 0, 0);
        smallWheel(part, 1, 8, 5, 'wood');
        smallWheel(part, 8, 8, 5, 'wood');
      },
    },
    flyer: {
      of: ['umbrella', 'feather'], name: 'Umbrella with wings', joke: 'It flies south when it rains. That was not the idea.', riddle: 'something with wings', gift: { people: 1 }, does: 'It flies past the windows of the hall.',
      rows: ['.......n.......', 'WW...rrrRR...WW', 'WWWrrWWRRWqqWWW', 'WWWWWWWRRWWWWWw', '.wWWWWWRRWWWWw.', '..wWW.WR.WWWw..', '.......n.......', '.......n.......', '.......n.......', '.......n.......', '.......N..N....', '.......NNNN....'],
    },
    lamp: {
      of: ['umbrella', 'candle'], name: 'Umbrella lamp', joke: 'It hangs upside down and catches its own wax.', gift: { people: 1 }, does: 'It hangs in the hall and shines at night.',
      rows: ['...Y...Y...Y...', '..YoY.YoY.YoY..', '...o...o...o...', '..FFf.FFf.FFf..', '..FfA.FfA.FfA..', 'rrrWWRRWRRWWqqq', '.rrWWRRWRRWWqq.', '.rrrWWRWRWWqqq.', '..rrWWRWRWWqq..', '....rrWWWqq....', '......rRq......', '.......y.......'],
    },
    carousel: {
      of: ['umbrella', 'wheel'], name: 'Merry-go-round for mice', joke: 'One ride costs one crumb. Long tails pay extra.', gift: { gold: 8 },
      rows: ['.......Y.......', '.....rrWRR.....', '...rrWWWRRRW...', '.rrWWWWWRRRWWq.', 'rrrWWWWWRRRWWWq', 'y.y.y.yyy.y.y.y', '...N...y...N...', '...N...y...N...', '..vvv..y..vvv..', '.kvvvv.y.kvvvv.', '.pvvv..y.pvvv..', '...N...y...N...', '.uuuuuuuuuuuuU.', 'hyhhyhhyhhyhhyU'],
    },
    weather: {
      of: ['umbrella', 'clock'], name: 'Weather clock', joke: 'It is five minutes to rain. Please hurry.', gift: { bread: 4 },
      rows: ['.....yyyyy.....', '...yyccvvvgg...', '..yccYcvVVvgg..', '.yccYYYvVVVVvg.', '.ycYYYYvVWVWVg.', 'yccYYYcvVVVVVVg', 'ycccYccrVVWVVVg', 'yccccccrrVVVWVg', 'yccccccckkVVVVg', '.yccWWcckVkVWg.', '.ycWWWWcVVVkVg.', '..yccccWVVVVg..', '...ggcccVVgg...', '.....ggggg.....'],
    },
    boat: {
      of: ['umbrella', 'bucket'], name: 'Boat for two ducks', joke: 'They can swim. But they have never travelled so well.', gift: { people: 1 },
      rows: ['...YY.....YY...', '..YYkoo..YYkoo.', '..YYY....YYY...', '...YY.....YY...', '.YYYYy..YYYYy..', '.yYYyy..yYYyy..', 'rrrrrrrrrrrrrrq', '.rWWWrrWrrWWWq.', '..rWWrrWrrWWq..', 'c..rrWrWrWqq..c', 'bccbbccbbccbbcb', '.BbbbBBbbbBBbB.'],
    },
    walkers: {
      of: ['spring', 'boot'], name: 'Boots that go alone', joke: 'They walk to work and back. Nobody is in them.', gift: { gold: 8 }, does: 'They walk through the hall now and then.',
      rows: ['........4dde..', '........4dde..', '.4dde...EEEE..', '.4dde...4de...', '.EEEE...4ddd..', '.4de....4dddd.', '.4ddd...dddddd', '.4dddd..EEEEEE', '.ddddde..SSS..', '.EEEEEE.....s.', '..SSS....SSS..', '.....s........', '..SSS.........'],
    },
    claps: {
      of: ['spring', 'sock'], name: 'Applause machine', joke: 'Two socks on springs. They think you are wonderful.', gift: { people: 2 }, does: 'It claps behind the throne after every yes.',
      rows: ['..rrr.....rrr..', '.FFFFF...FFFFF.', '.rrkrrr.rrrkrr.', '.FFFFFF.FFFFFF.', '.rrrRR...RRrrr.', '..FFf.....fFF..', '..SSs.....sSS..', '.s...........s.', '..SSs.....sSS..', '.s...........s.', '.yyyyyyyyyyyyg.', '.NNNNNNNNNNNNm.', '.NNkNkNkNkNNNm.', '.mmmmmmmmmmmmm.'],
    },
    hiccup: {
      of: ['spring', 'clock'], name: 'Clock with the hiccups', joke: 'Ten past... hic! ...three. Please do not scare it.', gift: { gold: 8 },
      rows: ['..yy.....gg..', '.yYyyyyyyygg.', '..yWWWWWWwg..', '.yWWkWWWkWWg.', '.yWWWkWkWWWg.', '.yWWWWkWWWWg.', '.yWWWWWWWWwg.', '..gWWkkkWwg..', '...gggggggg..', '.....SSSS....', '....s........', '.....SSSS....', '.........s...', '...xxxxxxxx..'],
    },
    surprise: {
      of: ['spring', 'bucket'], name: 'Bucket with a surprise', joke: 'It says BOO. It has practised in the dark all week.', gift: { people: 1 },
      rows: ['.....u..y......', '....uuuu.......', '...uuYuuU......', '..o33333o......', '..o3k3k3o......', '...33r33.......', '...3rrr3.......', '....333........', '.....SSS.......', '....s..........', '.nnNnkkkkmmm...', '.sSSSSsssxxx...', '..nNnNNnNmm....', '..nNnNNnNmm....', '..sSSSsssxx....', '...mmmmmmm.....'],
    },
    mouse: {
      of: ['spring', 'wheel'], name: 'Wind-up mouse', joke: 'The cat is not afraid. The cat just likes high shelves.', riddle: 'something with a key in its back', gift: { wood: 3 },
      rows: ['.........yy.yy.', '.........yg.yg.', '..vvv.....yg...', '.vpppv....x....', '.vppPvwwwwww...', '..vvvwwwwwwww..', '.wwwwwwwwwwwwv.', 'wwkwwwwwwwwwvv.', 'pwwwwwwwwwwwvvp', '.wwwwwwwwwwvv.p', '..vvvvvvvvvv.pp', '..nNm....nNm...', '..mmm....mmm...'],
    },
    timeflies: {
      of: ['feather', 'clock'], name: 'Time that flies', joke: 'You look away, and it is Thursday.', gift: { gold: 8 },
      rows: ['.WW........WW...', 'WWWW.yyyy.WWWW..', 'WWWWyWWWWgWWWWw.', 'wWWyWWkWWWgWWWw.', '.wWyWWkWWWgWWw..', '..wyWWkkkWgWw...', '.wWyWWWWWWgWWw..', '..w.gWWWwg.Ww...', '.....gggg.......', '....g....g......'],
    },
    helmet: {
      of: ['feather', 'bucket'], name: 'New helmet for the guard', joke: 'It is still wet inside. He says it keeps him awake.', gift: { wood: 4 }, does: 'The guard wears it, and he is proud.',
      rows: ['.........WWW...', '.......WWWWWw..', '......WWWnWWw..', '......WWnWWw...', '..mmmmmnWWw....', '.nnNnNNnNmmm...', '.sSSSSsssxxx...', '.nnNnNNnNNmm...', '.nnNnNNnNNmm...', '.nnkkkkkkkmm...', 'nnNnNNnNNnNmm..', 'sSSSSSssssxxx..', '.y.........g...', '..y.......g....', '...yyyyygg.....'],
    },
    pillow: {
      of: ['feather', 'sock'], name: 'Sock pillow', joke: 'Soft as a cloud. A cloud that has walked a lot.', riddle: 'something soft', gift: { people: 1 },
      rows: ['.F..........F.', 'FFrrFFFrrFFFFf', '.FrrFFFrrFFFf.', '.FrrFFFrrFFFf.', '.FRRFFFRRFFff.', '.FRRFFFRRFFff.', '.fRRfffRRfffA.', '.fRRfffRRffAA.', 'ffRRfffRRfAAAA', '.A..........A.'],
    },
    firebird: {
      of: ['feather', 'candle'], name: 'Very small firebird', joke: 'It sings. Please keep it away from the curtains.', riddle: 'something that burns and sings', gift: { gold: 10 },
      rows: ['.......Y......', '......Y.Y.....', '.....aoa......', '....aaooo.....', '.y..akaooo....', '.Yyyaaaooo....', '..o.aYYoor..r.', '.....YYoorr.rr', '..o.YYYooorrro', '.oooYYooorrRo.', '..ooooooorRR..', '...ooorrrRR...', '....y...y.....', '...yy..yy.....'],
    },
    rollcheese: {
      of: ['cheese', 'wheel'], name: 'Cheese that comes back', joke: 'You call, and it comes. Its name is Rolf.', gift: { bread: 4 },
      rows: ['.....yyyyy.....', '...yYYYYYYyy...', '..yYYYgYYYYyy..', '.yYYYYYYYYYYyg.', '.yYgGYYYYYgYyg.', 'yYYggYkYkYYYYyg', 'yYYYYYkYkYYYYyg', 'yYYYYYYYYYgGYyg', 'yYYgYYkkkYggYyg', '.yYYYYYYYYYYyg.', '.yyYYYYYgYYyyg.', '..yyYYYYYYyyg..', '...ggyyyyygg...', '.....ggggg.....'],
    },
    oldcheese: {
      of: ['cheese', 'clock'], name: 'Old cheese', joke: 'It was young a minute ago. Now it has a beard.', riddle: 'something very old', gift: { bread: 4 },
      rows: ['.......LLf...', '.....LLLfff..', '...ffLffffff.', '.ffffffffffff', 'AAAAAAAAAAAAD', 'AffkffffkfffD', 'AfffffAfffLlD', 'AffwwwwwwffLD', 'AfwwWWWWwwffD', 'AAwWWWWWWwAAD', '..wWWWWWWw...', '...wWWWWw....', '....wWWw.....'],
    },
    fondue: {
      of: ['cheese', 'candle'], name: 'Fondue', joke: 'One candle, one cheese, forty forks.', gift: { bread: 5 },
      rows: ['.s..........s..', '..s........s...', '...o..yy..o....', '...oYYYYYYo....', '..RYYYYyYYYyq..', 'qRrYyyyyyyYyRqq', '.qrRRyRRRyRRRq.', '..rrRyRRRRRRq..', '..rrRRRRRRRqq..', '...qRRRRRRqq...', '...x..Y...x....', '...x.Yoo..x....', '..xx.FFf..xx...', '..x..FfA...x...'],
    },
    weapon: {
      of: ['cheese', 'sock'], name: 'Secret weapon', joke: 'Open the window. Open ALL the windows!', gift: { gold: 10 },
      rows: ['....FFFFf......', '....yYyyg......', '....FFFFf......', '....yYggg......', '....FFFFf......', '....yYyyyg.....', '....FGFFFff....', '....yyyyygGg...', '....FFFFGFFff..', '.....yygyyyyg..', '......gggggg...'],
      loose: ['L.........L....', '.l.......l.....', 'l.........l....', '.L.......L.....', '...............', '..........l....', '...........L...', '..........l....'],
    },
    evening: {
      of: ['clock', 'candle'], name: 'Evening in a box', joke: 'Lift the lid, and everybody yawns.', riddle: 'something that makes you yawn', gift: { people: 1 },
      rows: ['..mNNNNNNNNNm..', '.mnNNNNNNNNNNm.', '.mmmmmmmmmmmmm.', '..CCCCCCCCCCC..', '..CCYCCCCCFCC..', '..CCCCCCCFFCC..', '..CCCCYCCFFFC..', '..BCCCCCCCFFF..', '..BBBCCYCCBBB..', '..BUUUBBBBUUB..', '.nNNNNNNNNNNNm.', '.nNNNNyyNNNNNm.', '.nNNNNygNNNNNm.', '.mmmmmmmmmmmmm.'],
    },
    rooster: {
      of: ['clock', 'trumpet'], name: 'Rooster without a rooster', joke: 'It wakes the whole town. The real one is on holiday.', gift: { people: 2 },
      rows: ['...rr.rr.......', '...rrrrr.....Yy', '..yyyyyyy...YYg', '.yWWWkWWWyyYYyg', 'yWWWWkWWWWYYyyg', 'yWWWWkkkWWyyyyg', 'yWWWWWWWWWggyyg', '.yWWWWWWWg..ggg', '..ggWWWgg.....G', '...rrggg.......', '...rr..........', '..oo...oo......', '.ooo..ooo......'],
    },
    shower: {
      of: ['bucket', 'trumpet'], name: 'Shower that sings', joke: 'It knows all the words. You only have to be wet.', riddle: 'something that sings in the bath', gift: { gold: 8 },
      rows: ['....nnNNmm....', '....nnNNmm....', '....sSSSxx....', '...yyyyyyyg...', '..yYYYYYYyyg..', '.yYYYYYYYyyyg.', '.gggggggggGGG.'],
      loose: ['..............', '..............', '..............', '..............', '..............', '..............', '..............', '..c..c..b..c..', '..c..c..b..c..', '...b..c..b..c.', '...b..c..b..c.', '.c..b..c..b..c', '.c..b..c..b..c'],
    },
    washer: {
      of: ['bucket', 'sock'], name: 'Washing machine', joke: 'Two socks go in. One comes out. Nobody knows why.', riddle: 'something that eats socks', gift: { people: 1 },
      rows: ['.WWWWWWWWWWWw.', '.WyWWWrWWccWw.', '.WWWWWWWWWWWw.', '.wwwwwwwwwwwv.', '.WWWWxxxxWWWw.', '.WWxxccccxxWw.', '.WWxcrrbbbxWw.', '.WxbbFFrbbbxw.', '.WxbbbFFrBBxw.', '.WWxbbbrrBxWw.', '.WWxxBBBBxxWw.', '.WWWWxxxxWWWw.', '.wwwwwwwwwwwv.', '..xx......xx..'],
    },
    skates: {
      of: ['boot', 'wheel'], name: 'Boots with wheels', joke: 'Very fast. The next model gets a brake.', gift: { wood: 4 },
      size: [14, 13],
      draw(part) {
        part.map(['..rrRRRq......', '..rrRRRq......', '..WWWWWw......', '...rrRR.......', '...rrRRR......', '...rrWRRRR....', '...rRRWRRRRq..', '...rRRRRRRRRq.', '...qqqqqqqqqq.'], INK, 0, 0);
        smallWheel(part, 2, 8, 5);
        smallWheel(part, 8, 8, 5);
      },
    },
    nighthorn: {
      of: ['trumpet', 'sock'], name: 'Trumpet for the night', joke: 'It plays into a sock. The neighbours send flowers.', gift: { people: 1 },
      rows: ['..........FFFf.', '..........rrRR.', '.........yFFFf.', '.W.W.W..YYrrRR.', '.g.g.g.YYyFFFf.', 'YYYYYYYYyyrrRR.', '.yyyyyyyyyFFFff', '..y....gyyrrrRR', '..yyyyyg.gFFFFf', '...ggggg...rRRR', '............qq.'],
    },
    bicycle: {
      of: ['wheel', 'wheel'], name: 'Bicycle', joke: 'Two wheels and nothing else. You only have to be brave.', riddle: 'something for brave people', gift: { wood: 4 },
      size: [15, 12],
      draw(part) {
        part.map(['...qqq....rr...', '....r.......r..', '....rrrrrrrrr..', '....r.r...r.r..', '...r...r.r..r..', '...r....y....r.', '...rrrrrr....r.'], INK, 0, 0);
        smallWheel(part, 0, 5, 7);
        smallWheel(part, 8, 5, 7);
      },
    },
    fastfood: {
      of: ['sandwich', 'wheel'], name: 'Fast food', joke: 'It was here a moment ago. Run!', gift: { bread: 5 },
      size: [16, 13],
      draw(part) {
        part.map(['.....aaaaaaaa...', '....aaYaaaYaaO..', '...aaaaaYaaaaaO.', '...LlLlLlLlLlLz.', '..yyyyyyyyyyyyyy', '....OaaaaaaaaaO.', '.....OOOOOOOOO..'], INK, 0, 0);
        smallWheel(part, 4, 7, 5);
        smallWheel(part, 10, 7, 5);
      },
      loose: ['............', 'w...........', '............', 'ww..........', '............', '.w..........', '............', '............', 'ww..........'],
    },
    party: {
      of: ['cake', 'trumpet'], name: 'Party in a box', joke: 'Open it and step back. Somebody is singing already.', gift: { people: 2 },
      rows: ['...............', '.....rr..bb....', '....rRRR.bBB...', '....RRRR.bBB...', '.....RR.yYy....', '......wYYyg....', '.....wYyyg.w...', '.uuuuuuyuuuuuU.', '.huuuYuuuuYuuU.', '..uuuuuuuuuuU..', '..huYuuuYuuuU..', '..huuuuuuuuUU..', '..UUUUUUUUUUU..'],
      loose: ['.r...Y...l...o.', '...b.........u.', '.Y..........Y..', '...............', '..l.........r..', '.u...........l.'],
    },
    veryold: {
      of: ['oldcheese', 'clock'], name: 'Very, very old cheese', joke: 'It knew your grandfather. He still owes it four gold.', gift: { gold: 12 },
      rows: ['.....sSSs....', '...sSSxxSs...', '..sS.LL.xS.t.', '...LLfffff.t.', '.fffffffffft.', 'AAAAAAAAAADN.', 'AyyfAyyffADN.', 'AyyAAyyffLDN.', 'AffffAfffLDN.', 'AfwwwwwwfADN.', 'AwWWWWWWwADN.', '.wWWWWWWw..N.', '.wWwWWwWw..N.', '..WwWWwW...N.', '...w..w....N.'],
    },
    snore: {
      of: ['pillow', 'trumpet'], name: 'Snoring pillow', joke: 'It snores for you, so that you can sleep quietly.', gift: { people: 2 },
      rows: ['...............', '...............', '...............', '...............', '...............', '............Yy.', '.F.........YYg.', 'FFbbFFFbbFFYyyg', '.FbbFkkbbkkFgyg', '.FBBFFFBBFFFFgg', '.fBBffpBBpffA..', '.fBBfffBBffAA..', 'ffBBfffBBfAAAA.', '.A..........A..'],
      loose: ['..WWWW.........', '....W...hhhh...', '...W......h....', '..WWWW...h.....', '........hhhh...'],
    },
    dream: {
      of: ['pillow', 'evening'], name: 'Dream to take away', joke: 'It is the one with the flying cow. Half price.', gift: { gold: 10 },
      rows: ['........WWW.....', '.......WWWWW....', '.n..n.WWWWWw....', '.WWWW.WWWwwkWWw.', '.kWkWWWkkwkkkWwk', '.WWWWWWkkkWkWWwk', '.pppppWWkWWWWWw.', '.pPpPpWWWWWWWWw.', '..ppp.WWwwwwWWw.', '......ww....ww..', '..cWWckkccccwkk.', '.WWWWWWccWWWWccc', 'ccWWcccccWWcccc.', '..BcccBBBccccB..'],
    },
    moon: {
      of: ['evening', 'cheese'], name: 'Small moon', joke: 'It is made of cheese after all! The mice always said so.', riddle: 'something from the night sky', gift: { gold: 10 }, does: 'It hangs in the night sky, next to the big one.',
      rows: ['.....yYYY......', '...yYYYg.......', '..yYYYY........', '.yYgGYY........', '.yYgyYY........', 'yYYYYYY........', 'yYYYkYYY.......', 'yYYYYYYYY......', 'yYYgYkYYYY....Y', '.yYYYkkYYYYYYy.', '.yYYYYYYgGYyg..', '..yyYYYYgyyg...', '...gyyyyygg....', '.....ggggg.....'],
    },
    sun: {
      of: ['moon', 'firebird'], name: 'Small sun', joke: 'The night is cancelled. The owls have written a letter.', riddle: 'something very bright', gift: { gold: 12 },
      rows: ['.......o.......', '..o....o....o..', '...o..ooo..o...', '....yYYYYYy....', '...yYYYYYYYy...', '..oYYkYYYkYYo..', '.ooYYkYYYkYYoo.', 'oooYiYYYYYiYooo', '.ooYYkYYYkYYoo.', '..oYYYkkkYYYo..', '...yYYYYYYYy...', '....yyYYYyy....', '...o..ooo..o...', '..o....o....o..', '.......o.......'],
    },
    holiday: {
      of: ['sun', 'umbrella'], name: 'Holiday in a box', joke: 'Sand, sun and a crab who says hello. It closes at five.', gift: { gold: 12 },
      rows: ['..YY...rrRR....', '.YYYY.rWWRRWq..', '.YYYYrrWWRRWqq.', '..YY.r..Wn..Wq.', '.........n.....', 'ccccccccnccccc.', 'cWccccWcnccccb.', 'bbbbbbbbnbbbbb.', '.fffffFFFfr.rf.', '.fFfffffff.rr..', 'nfffffffffrkrkr', 'nNNNNNNNNNNNNNm', 'nNNNNNNNNNNNNNm', 'mmmmmmmmmmmmmmm'],
    },
    machine: {
      of: ['bicycle', 'flyer'], name: 'Flying machine', joke: 'It flies! Nobody has thought about coming down yet.', gift: { people: 2 }, does: 'Ida flies past the windows of the hall with it.',
      size: [16, 17],
      draw(part) {
        part.map(['.......n........', 'WW...rrrRRR...WW', 'WWWrrWWRRWWqqWWW', '.WWWWWWRRWWWWWw.', '..wWW.WWRW.WWw..', '.......nn.......', '...qqq.nn.rr....', '....r..nn...r...', '....rrrrrrrrr...', '....r.r...r.r...', '...r...r.r..r...', '...r....y....r..', '...rrrrrr....r..'], INK, 0, 0);
        smallWheel(part, 0, 10, 7);
        smallWheel(part, 9, 10, 7);
      },
    },
    lostsock: {
      of: ['washer', 'sock'], name: 'The other sock', joke: 'So that is where it was! It will not tell us more.', riddle: 'something that we thought was lost', gift: { gold: 10 },
      rows: ['....fFFFF......', '....RRrrr......', '....fFFFF......', '....RRrrr......', '....fFFFF......', '...RRRrrr......', '..ffFFFFF......', '.RRRrrrrr......', 'ffFkFkFFF......', 'RRRrkrrr.......', '.qqqqqq........'],
      loose: ['...........Y...', '..........YWY..', '...........Y...', '...............', '..Y............', '.YWY..........W', '..Y.........Y..', '...........YWY.', '............Y..'],
    },
    pair: {
      of: ['lostsock', 'sock'], name: 'Two socks that match', joke: 'The rarest thing in the world. It gets a glass box.', gift: { gold: 15 },
      rows: ['.cccccccccccccc.', 'cW............cc', 'cW.FFF....FFF..c', 'c..rrR....Rrr..c', 'c..FFF....FFF..c', 'c..rrR....Rrr..c', 'c..FFFf..fFFF..c', 'c..rrrRR.Rrrr..c', 'c..FFFFffFFFF..c', 'c...qqqqqqqq...c', 'c.............Wc', 'bbbbbbbbbbbbbbbb', '.NNNNNyyyyNNNNm.', '.mmmmmmmmmmmmmm.'],
    },
    flyfish: {
      of: ['fish', 'feather'], name: 'Flying fish', joke: 'It looks for the sea. From up here it must be easy.', gift: { bread: 5 },
      rows: ['....WWW.........', '...WWWWW........', '...wWWWWW.......', '....wWWWWW......', '......wWWWWb....', 'b.....bWWWbbb...', 'bb..bbbbWbbbbb..', '.bbbcccbbbbbkbb.', '.bbccccccbbbbbbb', 'bb.bccccccbbbbB.', 'B...bWWWWWWBB...', '......wwwwB.....'],
    },
    lake: {
      of: ['fish', 'bucket'], name: 'The smallest lake', joke: 'With a view of the floor. Boats by the hour.', gift: { bread: 4 },
      rows: ['.......r.......', '.......rW......', '.......rWW.....', '......mmmmm....', '.LL..ccmmmcc...', '.Lccccccccccc..', 'nccWcccccccWccm', 'nnccccWWcccccmm', 'nnNnNNnNNnNNmmm', 'sSSSSSSsssssxxx', '.nNnNNnNNnNNmm.', '.nNnNNnNNnNNmm.', '.sSSSSSsssssxx.', '..mmmmmmmmmmm..'],
    },
    lantern: {
      of: ['pumpkin', 'candle'], name: 'Lantern with a smile', joke: 'It smiles all night. That is the scary part.', gift: { people: 1 },
      rows: ['......zz......', '.....zl.......', '...OoaooOoO...', '..OoaaoOoooO..', '.OoaYooOoYooO.', 'OoaaYYoOYYooOQ', 'OoaooooYoooooQ', 'OooooooOoooooQ', 'OoYYoYYoYYoYOQ', 'OooYYYYYYYYoOQ', '.OooYYoYYYooQ.', '..OoooOooooQ..', '...QQOOQOQQ...'],
    },
    coach: {
      of: ['pumpkin', 'wheel'], name: 'Coach until midnight', joke: 'Very elegant. After midnight it is soup.', gift: { gold: 10 },
      size: [16, 16],
      draw(part) {
        part.map(['.......zz.......', '......zl........', '...OoaaooOoo....', '..OoaaoooOoooO..', '.OoaBBcBoBBcoOO.', '.OoaBcBBoBcBooO.', '.OoaBBBBoBBBooQ.', '.OoaaooooOoooOQ.', '..OoaoyyyyoooQ..', '...OOoooOOOQQ...', 'yyyyyyyyyyyyyyyg'], INK, 0, 0);
        smallWheel(part, 0, 9, 7, 'gold');
        smallWheel(part, 9, 9, 7, 'gold');
      },
    },
    chick: {
      of: ['egg', 'feather'], name: 'A chick', joke: 'It thinks the machine is its mother. The machine blushed.', gift: { bread: 4 }, does: 'It lives in the workshop now.',
      rows: ['.....Y.......', '....YYYYy....', '...YYYYYYy...', '..YYkYYYYy...', 'ooYYkYYYYyy..', '.oYYYYYYYyyy.', '..YYYYYyyyyy.', '..YYYYyYYyyy.', '..yYYYYYYyyg.', '..Fyyyyyyygf.', '.FFfFyyyffFfA', '.fFFFfFFFfffA', '..fffffffAAA.', '...AAAAAAA...'],
    },
    friedegg: {
      of: ['egg', 'firebird'], name: 'Fried egg', joke: 'The firebird says sorry. It also says: a bit of salt.', gift: { bread: 5 },
      rows: ['................', '................', '....WWWWWW......', '.WWWWYYYWWW.....', '.WWWYYYYYWWw....', 'jWWWYYYYyWWwj...', 'jjWWWyyyWWwjjj..', '.jjwwWWwwwjjjnnN', '..jjjjjjjjjj.NNm', '...KKKKKKKK.....'],
      loose: ['...w....w.......', '....w....w......'],
    },
    sundayegg: {
      of: ['egg', 'paint'], name: 'Egg in its Sunday suit', joke: 'Now every egg wants one. The hens are very busy.', gift: { people: 1 },
      rows: ['....iipp....', '...iiiipp...', '..iiiiippP..', '..YyYyYyYy..', '.iiiiiiippP.', '.bcbbcbbcbB.', '.cbccbccbcB.', '.uuuuuuuuuU.', '.uYuuYuuYuU.', '.uuurruuuUU.', '..urrrruUU..', '..uurruuUU..', '...pPPPPP...'],
    },
    dino: {
      of: ['egg', 'bone'], name: 'A small dinosaur', joke: 'It was only late. About seventy million years.', gift: { people: 2 }, does: 'It lives in the workshop now.',
      rows: ['.FFFf...........', 'FFFf............', '.LLLLl..........', '.LkLLll.........', 'LLLLlll.........', 'zLLLllll......l.', '...lllll.....ll.', '...LLllllz..ll..', '...FLllllllll...', '..LFFlllllllz...', '...FFLlllllz....', '....FLllllz.....', '....ll..ll......', '...lll.lll......'],
    },
    dog: {
      of: ['bone', 'mouse'], name: 'Wind-up dog', joke: 'He brings back the stick. Then the tree. Then the fence.', gift: { wood: 6 },
      rows: ['..........yy.yy.', '..nnnn....yg.yg.', '.ennnnn....yg...', 'eennknnn....x...', 'eennnnnnnnnnnn.n', '.ekknnnnnnnnnnNn', 'WWFFFnnnnnnnnNN.', '.WWWnrrrnnnnnNN.', 'WW.WnnyrnnnnNNN.', '....nnnnnnnnNNN.', '....nnn....NNm..', '....nn......Nm..', '....nnn.....NNm.'],
    },
    rainbow: {
      of: ['paint', 'shower'], name: 'Rainbow from the tap', joke: 'Wash your left ear in green. It suits you.', gift: { gold: 10 },
      rows: ['................', '.yyyy...........', 'yYYYyrrrr.......', 'yYyyrrrrrrr.....', '.yg.oooorrrr....', '.yg.yyyoooorr...', '.....llyyyoorr..', '......llyyoorr..', '.......bblyyorr.', '..u....ubblyorr.', '........ublyorr.', '....WWWWublyorrW', '.W.WWWWWWWWWWWWW', 'WWWWWwWWWWWwWWWw', '.wwwwwwwwwwwwww.'],
    },
    secretbell: {
      of: ['bell', 'sock'], name: 'Bell for secrets', joke: 'It rings so softly that only you hear your guests.', gift: { people: 1 },
      rows: ['.....yyyy......', '....y....y.....', '.....yyyy......', '....FFFFf......', '....bbBBB......', '...FFFFFff.....', '...bbbBBBB.....', '..FFFFFFFff....', '..bbbbBBBBB....', '..FFFFFFFFf....', '.bbbbbBBBBBB...', '.CCCCCCCCCCC...', '.....ggG.......', '......G........'],
    },
    mousebell: {
      of: ['bell', 'cheese'], name: 'Dinner bell for mice', joke: 'One ring, and they sit in a row with tiny forks.', gift: { gold: 8 },
      rows: ['.....yyy.......', '....y...y......', '.....yyy.......', '....YYYyy......', '...YYYYYyg.....', '...YgYYYyg.....', '...YYYYGyg.....', '..YYYgYYyyg....', '..YYYYYYgyg.vv.', '.YYgYYYYYyygvpv', '.gggggggggggwww', '....ggG....kwkw', '...........wwpw', '.....v......ww.'],
    },
  };
  const PAIRS = new Map(); // "bread+umbrella" -> the id of the invention
  const pairOf = (a, b) => [a, b].sort().join('+');
  Object.entries(INVENTIONS).forEach(([id, { of }]) => PAIRS.set(pairOf(...of), id));
  const know = (id) => THINGS[id] ?? INVENTIONS[id];
  const INGREDIENTS = [...Object.keys(THINGS), ...Object.keys(INVENTIONS).filter((id) => INVENTIONS[id].riddle)];
  const usesOf = (id) => Object.keys(INVENTIONS).filter((other) => INVENTIONS[other].of.includes(id));

  // ---- 3. what is said. {a} and {b} are the two things.
  const LUMPS = [
    'It looks a bit like your uncle. We will not tell him.', 'It is warm, it is round, and it has no idea either.', 'Ida knocked on it. It knocked back.', 'It hums. We do not know the song.',
    'Gulp says it was on purpose.', 'Nobody needs it, so it is very free.', 'It smells of {a} and feels like {b}. Or the other way round.', 'It fell on a toe. The toe has given it a name.',
    'Good news: it is not hot. Bad news: it is looking at us.', 'The manual says: oh.', 'A beetle sat down on it and will not get up again.', 'It wobbled once, and now it is shy.',
    'It could hold a door open. If the door dares.', 'The {a} won. The {b} wants to try again.', 'Ida calls it modern.', 'It is exactly as big as a mistake.',
    'Somewhere in there is the {a}, and it is laughing.', 'It called the bellows "mum".', 'It would make a nice potato. It is not a potato.', 'Two good ideas met and did not talk.',
    'Keep it in your bed in winter. Do not ask it questions.', 'It passed the test. The test was: is it a lump?', 'Ida wrote it down, so that nobody does it again.', 'It has a left side. That is all we know.',
    'The {b} is somewhere in the middle and sends its love.', 'It rolled away, thought about it, and came back.', 'One like this once won a prize. For courage.', 'It is not broken. It never was anything.',
    'We asked the {a}. It does not want to talk about it.', 'Gulp burped, and here we are.', 'Close one eye, and it is a horse. Close both.', 'It is softer inside than outside. Like the guard.',
    'Nearly {a}. Nearly {b}. Completely lump.', 'Ida is proud of it. Somebody has to be.', 'It makes a nice noise when you pat it. Paff.', 'Every science needs its lumps.',
    'It has the colour of a long afternoon.', 'There is only one like it. Luckily.', 'It wanted to be a palace. It is still young.', 'The {a} went in first. You can taste it.',
  ];
  const TWINS = { boot: 'Two boots went in. The lump has two left feet.', sock: 'They did not match. They did not even say hello.', spring: 'It jumped over the hills. A second lump stayed here.', candle: 'Twice as much light, and now it is dark in there.', trumpet: 'It is a very quiet lump. That is a surprise.' };
  const LUMP_EATEN = 'The Great Lump ate it and gives you a log. He says it was family.';
  const HELLO = [
    'Gulp is awake and hungry. That is good for science and bad for spoons.', 'Stand here, Your Majesty. No, there. The floor here is new.', 'I had an idea in the night. It was too dark to read it.',
    'My eyebrows are back! Let us see how long.', 'Yesterday something came out that said thank you. We looked away.', 'The licence for this machine is burnt. So we have one!',
    'Gulp dreamt of a round thing. He was talking and dribbling.', 'I cleaned him behind the ears. I found a spoon and a small duke.',
  ];
  const FIRST_WORDS = 'This is Gulp. Put a thing into each of his hands and pull the lever. What can go wrong? Do not tell me.';
  const HAPPY = ['It was supposed to do that!', 'I knew it! I did not know it at all!', 'Write that down! No, not on my sleeve!', 'He did it! Good Gulp! Who is a good boiler?', 'Science! It tickles in the nose!', 'My hair stood up. More than usual!'];
  const SORRY = ['Ah. Let us call it a start.', 'It is a nice lump. Look at its little face.', 'Nothing exploded! That is progress.', 'My aunt has one of these. She waters it.', 'Do not look so sad, Gulp. It has your nose.', 'Hm. Perhaps upside down?'];
  const TIRED = 'He is full. Listen, he snores in C. Come again tomorrow!';
  const POOR = (logs) => `From now on he runs on wood, ${wordFor(logs)} logs each time. We need more logs.`;
  const TOLD = { lump: 'That was a lump last time. It would be a lump again.', known: (name, gold) => `We have one already: ${name}. I can sell a second one for ${gold} gold.` };
  const SOLD_LINES = ['Another one! A neighbour took it out of my hands.', 'The second one is always easier. It is sold already.', 'Somebody has paid for it. I did not ask what for.', 'Sold! It waved when it went out of the door.'];
  const READY = ['And now the lever! Hold on to your crown.', 'Oh! Oh! I would never have dared that. Pull!', 'My left ear itches. That means yes. Or bees.', 'He is smiling. Quick, the lever, before he thinks!', 'I will stand behind something. Pull!'];

  // ---- she comes and asks for the place under the garden
  Object.assign(HATS, {
    kaboom(brush) { // hair that has seen a lot of explosions, burnt at the tips
      const { rose, black, gold } = PALETTE;
      brush(0, -1, 12, 4, rose[2]);
      [[0, -3, 2], [2, -4, 3], [5, -3, 2], [7, -4, 2], [9, -3, 3]].forEach(([x, y, wide], i) => { brush(x, y, wide, 3, rose[i % 2 ? 2 : 3]); brush(x + (i % 2), y, 1, 1, i % 2 ? black[1] : rose[4]); });
      [[-2, -2], [-1, 0], [-2, 2], [12, -2], [13, 0], [12, 2]].forEach(([x, y], i) => { brush(x, y, 2, 2, rose[i < 3 ? 3 : 1]); });
      brush(-3, -3, 1, 1, black[1]);
      brush(14, -3, 1, 1, black[1]);
      brush(2, -1, 4, 1, rose[4]);
      brush(4, 2, 7, 1, gold[1]);
    },
  });
  FACES.bigLens = (brush) => { // one eye is much larger than the other one
    const { gold, blue, brown } = PALETTE;
    brush(1, 5, 2, 1, brown[0]);
    brush(3, 4, 4, 4, gold[1]);
    brush(4, 5, 2, 2, '#ffffff');
    brush(5, 5, 1, 1, OUTLINE);
    brush(7, 3, 5, 5, gold[3]);
    brush(8, 4, 3, 3, '#ffffff');
    brush(9, 5, 2, 2, OUTLINE);
    brush(9, 5, 1, 1, blue[4]);
  };
  ITEMS.bigSpanner = thing(['.SS.sS.', '.Ss..ss', '.Sss.ss', '..Sssss', '..Ssss.', '..Ss...', '..Ss...', '..Ss...', '..Ss...', '..Ss...', '..Rr...', '..Rr...', '..Rr...'], 0, 10);
  addBuilder({
    place: 'workshop', day: 9, fact: 'workshop-open',
    person: { name: 'Ida Kaboom', voice: 'hazel', tone: 4.8, look: { hair: 'rose', top: 'teal', legs: 'brown', hat: 'kaboom', face: 'bigLens', apron: true, item: 'bigSpanner' } },
    words: 'My machine ate my house, Your Majesty! It is very sorry. May it live under your garden?',
    wordsAgain: 'My machine ate my aunt\'s house, too. She laughed! May it live under your garden now?',
    thanks: 'He is called Gulp. Do not lean on him before noon.',
    sorry: 'Then we live in a tent. He has eaten one side already.',
    change: { gold: -40, wood: -4 }, news: 'Something under the garden went BOOM and then said sorry.',
  });
  const ida = ROOM_BUILDERS.find(({ place }) => place === 'workshop').person;

  // ---- 4. what the kingdom remembers about the workshop
  const TRIES = { free: 2, paid: 1, price: { wood: 2 } }; // a day
  const SOLD = { gold: 6 }; // for another one of what is invented already: less than a new idea may bring, but it is sure
  const BARK = { wood: 2 }; // of a lump that the Great Lump has eaten
  const LUMPS_WANTED = 10;
  const SAID_SIZE = 24;
  const isInvention = (id) => typeof id === 'string' && Object.hasOwn(INVENTIONS, id);
  const isIngredient = (id) => INGREDIENTS.includes(id);

  class WorkshopPart {
    constructor() {
      this.fields = {
        extras: [''], made: {}, tried: [''], lumps: wholeFrom(0), day: wholeFrom(0), used: wholeFrom(0), bonus: false, said: [''], isKnownToHim: false, hello: { day: wholeFrom(1), words: '' },
        hint: { day: wholeFrom(1), id: isInvention }, pending: { a: isIngredient, b: isIngredient, id: '', line: '' }, forHall: [''],
      };
      this.extras = []; // things that came from other places
      this.made = {}; // invention -> the day
      this.tried = []; // pairs that gave a lump
      this.lumps = 0; // in the crate
      this.day = 0; // "used" are the tries of this day
      this.used = 0;
      this.bonus = false; // the Great Lump came on a paid turn
      this.said = [];
      this.isKnownToHim = false; // the king has heard how it works
      this.hello = undefined;
      this.hint = undefined;
      this.pending = undefined; // what Gulp has in his belly. It is decided and paid already, so a reload changes nothing
      this.forHall = []; // facts of new things that the hall does not know yet
    }

    start() {
      dressGuard();
      this.forHall = this.forHall.filter((fact) => Object.hasOwn(KEEPSAKE_GIFTS, fact) && kingdom.has(fact));
      this.checkPromises();
    }

    get isOpen() {
      return kingdom.has('workshop-open');
    }

    get hasGreatLump() {
      return kingdom.has('great-lump');
    }

    // ---- the tries of a day
    get usedToday() {
      return this.day === kingdom.day ? this.used : 0;
    }

    get freeTries() {
      return TRIES.free + Number(this.hasGreatLump);
    }

    get freeLeft() {
      if (this.bonus && this.day === kingdom.day && this.hasGreatLump) return 1;
      return Math.max(0, this.freeTries - this.usedToday);
    }

    get triesLeft() {
      return Math.max(0, this.freeTries + TRIES.paid - this.usedToday);
    }

    get canPay() {
      return this.freeLeft > 0 || kingdom.canPay(this.price);
    }

    get price() {
      return grownChange(TRIES.price);
    }

    // ---- what lies on the bench. When it gets too full, the things that can do nothing new make room.
    hasThing(id) {
      return id in THINGS ? !THINGS[id].from || this.extras.includes(id) : id in this.made;
    }

    get things() {
      const all = INGREDIENTS.filter((id) => this.hasThing(id));
      while (all.length > BENCH_SIZE) {
        const done = all.findIndex((id) => this.ideasLeft(id) === 0);
        if (done < 0) break;
        all.splice(done, 1);
      }
      return all.slice(0, BENCH_SIZE);
    }

    ideasLeft(id) {
      return usesOf(id).filter((other) => !(other in this.made)).length;
    }

    resultOf(a, b) {
      const pair = pairOf(a, b);
      const id = PAIRS.get(pair);
      if (id in this.made) return 'known';
      return this.tried.includes(pair) ? 'lump' : 'new';
    }

    pick(lines) {
      const fresh = lines.filter((line) => !this.said.includes(line));
      const line = (fresh.length ? fresh : lines)[Math.floor(Math.random() * (fresh.length || lines.length))];
      this.said = [...this.said.filter((other) => other !== line), line].slice(-SAID_SIZE);
      return line;
    }

    // The lever. Everything is decided and written down now, the machine only shows it.
    pull(a, b, spot) {
      if (this.pending || this.triesLeft === 0 || this.resultOf(a, b) === 'lump') return false;
      if (this.freeLeft === 0 && !kingdom.pay(this.price, spot)) return false;
      this.bonus = false;
      this.used = this.usedToday + 1;
      this.day = kingdom.day;
      const id = PAIRS.get(pairOf(a, b)) ?? '';
      const lower = (thing) => know(thing).name.toLowerCase();
      const eats = !id && this.hasGreatLump;
      const line = id in this.made ? this.pick(SOLD_LINES) : id ? INVENTIONS[id].joke : eats ? LUMP_EATEN : (a === b && TWINS[a]) || this.pick(LUMPS).replace('{a}', lower(a)).replace('{b}', lower(b));
      this.pending = { a, b, id, line };
      return true;
    }

    // The door is open. Returns what came out: { a, b, id, line, change, isGreat }.
    take(spot, did) {
      const result = this.pending;
      if (!result) return null;
      this.pending = undefined;
      const { a, b, id } = result;
      result.isSold = id in this.made;
      result.change = grownChange(result.isSold ? SOLD : id ? INVENTIONS[id].gift : this.hasGreatLump ? BARK : {});
      kingdom.give(result.change, spot);
      if (result.isSold) did(`made-${id}`);
      else if (id) {
        this.made[id] = kingdom.day;
        did('invented');
        did(`made-${id}`);
        const fact = HALL_FACTS[id];
        if (fact) this.bringToHall(fact);
      } else {
        this.tried.push(pairOf(a, b));
        did('lump');
        if (!this.hasGreatLump) this.lumps += 1;
        if (this.lumps >= LUMPS_WANTED) {
          this.lumps = 0;
          this.bonus = this.usedToday > TRIES.free;
          this.bringToHall('great-lump');
          return { ...result, isGreat: true };
        }
      }
      return result;
    }

    bringToHall(fact) {
      kingdom.learn(fact);
      this.forHall.push(fact);
    }

    // ---- the hint of the day: something that he can make with what lies there
    get idea() {
      const { day } = kingdom;
      if (this.hint?.day === day) return this.hint.id;
      const here = this.things;
      const possible = Object.keys(INVENTIONS).filter((id) => !(id in this.made) && INVENTIONS[id].of.every((one) => here.includes(one)));
      if (possible.length === 0) return null;
      this.hint = { day, id: possible[Math.floor(Math.random() * possible.length)] };
      return this.hint.id;
    }

    get hintText() {
      const id = this.idea;
      if (!id) return 'Gulp has no idea today. New things come from the other places.';
      if (id in this.made) return 'You have solved the riddle of today. There is a new one tomorrow.';
      const [a, b] = INVENTIONS[id].of.map((one) => know(one).riddle);
      return `Gulp dreams of ${a} and ${a === b ? 'the same again' : b}.`;
    }

    get greeting() {
      const { day } = kingdom;
      if (this.hello?.day !== day) this.hello = { day, words: this.pick(HELLO) };
      return this.hello.words;
    }

    // ---- new things from the other places
    did(deed) {
      if (!this.isOpen) return;
      const id = Object.keys(THINGS).find((other) => THINGS[other].from?.deed === deed);
      if (id) this.find(id);
    }

    find(id) {
      if (this.extras.includes(id)) return;
      this.extras.push(id);
      kingdom.places.announce(`For the workshop: ${FOUND_WORDS[id]}`);
    }

    answered(request, accepted) {
      if (accepted && request.thanksFor && this.isOpen) this.find('bell');
      if (accepted && request.errand) this.checkPromises();
      if (accepted && 'claps' in this.made) hallShow.clap();
    }

    // The king can invent something while the person asking for it waits in the queue.
    checkPromises() {
      const { errands } = kingdom;
      for (const entry of errands.running) {
        if (entry.id === 'drysandwich' && 'drywich' in this.made) errands.did('made-drywich');
        if (entry.id === 'newideas') {
          const left = Object.keys(INVENTIONS).length - Object.keys(this.made).length;
          const needed = ERRANDS.newideas.goal.count - entry.count;
          if (left < needed) errands.did('invented', needed - left);
        }
      }
    }

    // The new things are hung up as soon as the king is back in the hall. The card comes with them, see outcome.js.
    update(delta) {
      const { game, places } = kingdom;
      hallShow.update(delta);
      if (this.forHall.length === 0 || places.isAway || places.veil.isActive || !places.isCalm || document.querySelector('dialog[open]')) return;
      if (!game.outcome.isWaiting && this.forHall.some((fact) => !game.outcome.seen.has(fact))) {
        game.outcome.isWaiting = true;
        return;
      }
      if (game.outcome.isWaiting) return;
      this.forHall = [];
      game.keepsakes.welcome();
    }

    drawBehindPeople(painter) { hallShow.drawClaps(painter); }
    drawInFront(painter) { hallShow.drawBoots(painter); }
    drawOverTown(painter) { hallShow.drawFlight(painter); }
    drawInNightSky(painter, darkness) { hallShow.drawMoon(painter, darkness); }

    pack() {
      return Object.fromEntries(Object.keys(this.fields).map((key) => [key, this[key]]));
    }

    unpack(saved) {
      Object.entries(this.fields).forEach(([key, example]) => {
        if (fits(saved[key], example)) this[key] = structuredClone(saved[key]);
      });
      this.extras = this.extras.filter((id) => THINGS[id]?.from);
      this.made = Object.fromEntries(Object.entries(this.made).filter(([id, day]) => isInvention(id) && wholeFrom(1)(day)));
      this.tried = this.tried.filter((pair) => !PAIRS.has(pair));
      if (this.pending) {
        const { a, b, id } = this.pending;
        if (id !== (PAIRS.get(pairOf(a, b)) ?? '') || this.resultOf(a, b) !== 'new' || !this.hasThing(a) || !this.hasThing(b)) this.pending = undefined;
      }
      this.lumps = Math.min(this.lumps, LUMPS_WANTED - 1);
    }
  }
  const BENCH_SIZE = 30;
  const HALL_FACTS = { lamp: 'lamp-in-hall', toast: 'toast-in-hall' };
  const workshop = new WorkshopPart();
  PLACES.workshop.giftNow = () => (workshop.freeLeft > 0 ? 'gear' : null);

  // ---- pictures of the things. "small" is without an outline of its own, for what is seen through the glass.
  const drawn = new Map();
  const drawingOf = (id) => {
    if (!drawn.has(id)) {
      const { rows, size, draw, loose } = id === 'lump' ? { rows: LUMP_ROWS } : know(id);
      const [width, height] = size ?? [rows[0].length, rows.length];
      const layer = new PixelLayer(width + 2, height + 2);
      layer.outlined((part) => {
        part.context.translate(1, 1);
        if (draw) draw(part);
        else part.map(rows, INK, 0, 0);
      });
      if (loose) layer.map(loose, INK, 1, 1);
      drawn.set(id, layer);
    }
    return drawn.get(id);
  };
  const LUMP_ROWS = ['....NNN....', '..nNnNNNm..', '.nnNNNoNNm.', '.nNoNNNNNmm', 'nNNNNNNNoNm', 'NNNoNNNNNmm', 'NNNNNNNoNmm', '.mNNoNNNmm.', '..mmmmmmm..'];
  const silhouettes = new Map();
  const silhouetteOf = (id) => {
    if (!silhouettes.has(id)) {
      const layer = new PixelLayer(drawingOf(id).width, drawingOf(id).height);
      layer.stamp(drawingOf(id));
      layer.context.globalCompositeOperation = 'source-in';
      layer.rect(0, 0, layer.width, layer.height, P.plaster[1]);
      silhouettes.set(id, layer);
    }
    return silhouettes.get(id);
  };
  const imageOf = (layer, className) => `<img src="${pictureOf(layer).match(/src="([^"]+)"/)[1]}" alt="" data-wide="${layer.width}" data-high="${layer.height}" class="${className}">`;

  // ---- 5. inventions that do something: in the hall, outside its windows, and on the guard's head
  Object.assign(HATS, {
    boiledHelmet(brush) { // a bucket upside down with a feather in it
      const { stone, red, blue } = PALETTE;
      brush(-1, -3, 14, 6, stone[3]);
      brush(-1, -3, 3, 6, stone[4]);
      brush(10, -3, 3, 6, stone[2]);
      brush(0, -4, 12, 1, stone[4]);
      brush(-2, 2, 16, 2, stone[2]);
      brush(-2, 2, 5, 1, stone[4]);
      brush(1, 0, 11, 1, red[3]);
      brush(12, -4, 2, 5, blue[3]);
      brush(13, -4, 1, 3, blue[4]);
      brush(14, -3, 1, 2, blue[2]);
    },
  });
  // The guard and the soldiers get their looks from this function. With the new helmet they get another hat.
  const dressGuard = () => {
    if (window.guardLookFor.isDressed) return;
    const issued = window.guardLookFor;
    window.guardLookFor = Object.assign((level) => ('helmet' in workshop.made ? { ...issued(level), hat: 'boiledHelmet' } : issued(level)), { isDressed: true });
  };

  const { Keepsake, pale, drawGlow, drawStar, unveil, UNVEIL_SECONDS } = Keepsakes.kit;
  const thingOf = (rows) => drawnThing({ rows });
  const drawnThing = ({ rows, size, draw }) => {
    const layer = new PixelLayer((size?.[0] ?? rows[0].length) + 2, (size?.[1] ?? rows.length) + 2);
    layer.outlined((part) => {
      part.context.translate(1, 1);
      if (draw) draw(part);
      else part.map(rows, INK, 0, 0);
    });
    return layer;
  };

  // Something new in the hall that does a small trick now and then.
  class Marvel extends Keepsake {
    constructor(wait, hall, every, show) {
      super(wait);
      Object.assign(this, { hall, every, show, arrivalSeconds: UNVEIL_SECONDS, time: randomBetween(0, 20), showTime: Infinity, untilShow: wait === null ? randomBetween(3, 10) : 1.5 });
    }

    update(delta, hall) {
      this.grow(delta, hall);
      if (!this.isHere || wantsLessMotion.matches) return;
      this.time += delta;
      this.showTime += delta;
      this.untilShow -= delta;
      if (this.untilShow > 0 || hall.isNight) return;
      this.untilShow = randomBetween(...this.every);
      this.showTime = 0;
      this.begin?.();
    }

    shown(painter, area, paint) {
      if (this.age < UNVEIL_SECONDS) unveil(painter, area, this.age, paint);
      else paint();
    }

    draw() {}
  }

  // ---- the umbrella lamp, over the king and a bit to the right
  const LAMP = { x: 79, y: -1 };
  const LAMP_ROWS = ['.......nn.......', '......n..n......', '......n.........', '.......n........', '.......n........', '..FF...n...FF...', '..Ff...n...Ff...', 'rrrWWWRnRWWWqqqq', 'rrrrWWRnRWWqqqq.', '.rrrWWRRRWWqqq..', '..rrrWWRRWqqq...', '....rrWRRqq.....', '......rrq.......', '.......y........'];
  class UmbrellaLamp extends Marvel {
    constructor(wait, hall) {
      super(wait, hall, [9, 20], 2.4);
      this.picture = thingOf(LAMP_ROWS);
      this.glow = drawGlow([22, 15, 8], '255, 214, 120', 0.13);
    }

    get sway() {
      return this.showTime < this.show ? Math.round(1.6 * Math.sin(this.showTime * 5) * (1 - this.showTime / this.show)) : 0;
    }

    draw(painter) {
      const { x, y } = LAMP;
      for (let row = -CEILING_HEIGHT; row < y; row += 1) painter.rect(x - 0.5 + (row % 2 ? 0 : 1), row, 1, 1, P.stone[3]);
      this.shown(painter, { x: x - 10, y: y - 1, width: 20, height: 18 }, () => {
        painter.stamp(this.picture, x - 9 + this.sway, y - 1);
        this.drawFlames(painter);
      });
    }

    drawFlames(painter) {
      const { x, y } = LAMP;
      [-6, 3].forEach((side, i) => {
        const isHigh = Math.floor(this.time * 5 + i * 1.7) % 3 > 0;
        painter.rect(x + side + this.sway, y + (isHigh ? 2 : 3), 2, isHigh ? 3 : 2, P.gold[3]);
        painter.rect(x + side + this.sway, y + 3, 1, 2, '#ffffff');
      });
    }

    drawNight(painter, darkness) {
      painter.faded(darkness, () => {
        painter.stamp(this.glow, LAMP.x - 22 + this.sway, LAMP.y - 14);
        painter.stamp(this.picture, LAMP.x - 9 + this.sway, LAMP.y - 1);
      });
      this.drawFlames(painter);
    }
  }

  // ---- the toaster on the floor: the bread jumps out, turns once and falls in again
  const TOASTER = { x: 120, y: 109 };
  const TOASTER_ROWS = ['.SSSSSSSSs.', 'SSssssssssx', 'SsssssssssG', 'SssrsssrssG', 'Sssssssssxx', 'Ssssrrrssxx', 'xsssssssxxx', '.jj.....jj.'];
  const SLICE_ROWS = [['.nnnn.', 'nFFFFN', 'nFFFFN', 'nFFFFN', 'nNNNNN'], ['.nn.', 'nFFN', 'nFFN', 'nFFN', 'nNNN'], ['nn', 'nN', 'nN', 'nN', 'nN']];
  class Toaster extends Marvel {
    constructor(wait, hall) {
      super(wait, hall, [8, 17], 1.5);
      this.body = thingOf(TOASTER_ROWS);
      this.slices = SLICE_ROWS.map(thingOf);
    }

    get y() {
      return TOASTER.y;
    }

    begin() {
      if (this.hall.isQuiet) sound.play('cast', { volume: 0.12, tone: 7 });
    }

    stand(painter) {
      const { x, y } = TOASTER;
      this.shown(painter, { x: x - 8, y: y - 16, width: 16, height: 18 }, () => {
        drawShadow(painter, x, y - 1, 7, 0.2);
        const share = this.showTime / this.show;
        const isUp = share < 1;
        const height = isUp ? 24 * 4 * share * (1 - share) : 0;
        const turn = isUp ? [0, 1, 2, 1][Math.floor(share * 12) % 4] : 0;
        const slice = this.slices[turn];
        painter.within(x - 10, y - 50, 20, 43, () => painter.stamp(slice, x - slice.width / 2, y - 12 - height));
        painter.stamp(this.body, x - 6, y - 9 + (isUp && share < 0.12 ? 1 : 0));
      });
    }
  }

  // ---- the Great Lump: ten warm lumps that wanted to be together. He looks around, blinks, and swallows a crumb now and then.
  const GREAT_ROWS = ['.......nNNNNN.......', '.....nnNNNNNNNNm....', '....nnNNNNNNNNNNm...', '...nnNNNNNNNNNNNmm..', '..nnNNNNNNNNNNNNNmm.', '..nNNNNNNNNNNNNNNmm.', '.nnNNNNNNNNNNNNNNNmm', '.nNNNNNNNNNNNNNNNNmm', 'nnNNNNNNNNNNNNNNNNmm', 'nNNNNNNNNNNNNNNNNNmm', 'nNNNNNNNNNNNNNNNNmmm', 'mNNNNNNNNNNNNNNNmmmm', '.mmNNNNNNNNNNmmmmmm.', '...mmmmmmmmmmmmmm...'];
  const greatLump = thingOf(GREAT_ROWS);
  const flatLump = thingOf(GREAT_ROWS.filter((row, i) => i !== 5).map((row) => `${row.slice(0, 8)}${row.slice(8, 10)}${row.slice(8)}`)); // when he breathes out: lower and wider
  // "mood": { blink, mouth, look } for the workshop, where he also eats
  const drawGreatLump = (painter, x, y, { isBlinking = false, isOpen = false, look = 0, isFlat = false } = {}) => {
    drawShadow(painter, x, y - 1, 11, 0.2);
    const top = y - 15 + (isFlat ? 1 : 0);
    painter.stamp(isFlat ? flatLump : greatLump, x - (isFlat ? 12 : 11), top);
    [-5, 2].forEach((side) => {
      painter.rect(x + side, top + 6, 4, 4, isBlinking ? P.wood[2] : '#ffffff');
      painter.rect(x + side + 1 + look, top + (isBlinking ? 8 : 7), 2, isBlinking ? 1 : 2, OUTLINE);
    });
    painter.rect(x - 2, top + 11, 5, isOpen ? 3 : 1, OUTLINE);
    if (isOpen) painter.rect(x - 1, top + 13, 3, 1, P.red[3]);
    painter.rect(x - 8, top + 9, 2, 1, P.pink[3]);
    painter.rect(x + 7, top + 9, 2, 1, P.pink[3]);
  };
  const GREAT = { x: 78, y: 111 };
  class GreatLump extends Marvel {
    constructor(wait, hall) {
      super(wait, hall, [7, 15], 1.6);
    }

    get y() {
      return GREAT.y;
    }

    begin() {
      if (this.hall.isQuiet) sound.play('bite', { volume: 0.05, tone: -9 });
    }

    stand(painter) {
      const { time, showTime, show } = this;
      const isBusy = showTime < show;
      this.shown(painter, { x: GREAT.x - 13, y: GREAT.y - 18, width: 26, height: 20 }, () => drawGreatLump(painter, GREAT.x, GREAT.y, {
        isBlinking: this.hall.isNight || time % 4.7 < 0.16, look: Math.round(1.2 * Math.sin(time * 0.6)), isOpen: isBusy && showTime % 0.5 < 0.28, isFlat: time % 2.6 < 1.3,
      }));
    }
  }

  Keepsakes.more.push(
    { fact: 'lamp-in-hall', layer: 'wall', shines: true, make: (wait, hall) => new UmbrellaLamp(wait, hall) },
    { fact: 'toast-in-hall', layer: 'floor', make: (wait, hall) => new Toaster(wait, hall) },
    { fact: 'great-lump', layer: 'floor', make: (wait, hall) => new GreatLump(wait, hall) },
  );
  const cardWith = (width, height, draw) => () => {
    const layer = new PixelLayer(width, height);
    draw(layer);
    return layer;
  };
  Object.assign(Keepsakes.cards, {
    'lamp-in-hall': cardWith(22, 20, (layer) => {
      layer.stamp(thingOf(LAMP_ROWS), 2, 2);
      [5, 14].forEach((x) => { layer.rect(x, 4, 2, 4, P.orange[3]); layer.rect(x, 6, 2, 2, P.gold[4]); });
    }),
    'toast-in-hall': cardWith(20, 24, (layer) => {
      layer.stamp(thingOf(SLICE_ROWS[0]), 6, 1);
      layer.stamp(thingOf(TOASTER_ROWS), 3, 12);
      [3, 16].forEach((x) => layer.rect(x, 5, 1, 4, P.gold[4]));
    }),
    'great-lump': cardWith(28, 20, (layer) => drawGreatLump({ stamp: (...all) => layer.stamp(...all), rect: (...all) => layer.rect(...all) }, 14, 18)),
  });
  Object.assign(KEEPSAKE_SPOTS, { 'lamp-in-hall': { x: 79, y: 14 }, 'toast-in-hall': { x: 120, y: 98 }, 'great-lump': { x: 78, y: 98 } });
  Object.assign(KEEPSAKE_GIFTS, {
    'lamp-in-hall': { name: 'An umbrella full of light', about: 'People come in to look up. Some of them stay.', gift: { people: 1 }, news: 'Somebody came in to look at the umbrella lamp and stayed.' },
    'toast-in-hall': { name: 'Toast that jumps', about: 'It makes breakfast. You only have to catch it.', gift: { bread: 1 }, news: 'The toast jumped out of the window. A baker caught it.' },
    'great-lump': { name: 'The Great Lump', about: 'Ten lumps, one heart. He finds wood and keeps the bark.', gift: { wood: 1 }, news: 'The Great Lump rolled over in the night. A log was under him.' },
  });

  // ---- shows without a place of their own: socks that clap, boots that walk, and what flies outside
  const SOCK_ROWS = [['..rrrrr.', '.rWWkWrr', 'rrrrrrrr', 'FFFFFrrr', 'rrrrrrr.', '..FFFF..', '..rrrr..', '..FFFF..'], ['.rrrrr..', 'rWWkWrrr', 'FFFFFFrr', '......rr', 'FFFFFrrr', 'rrrFFF..', '..rrrr..', '..FFFF..']];
  const BOOT_ROWS = ['ddde...', 'ddde...', 'dddE...', 'ddddde.', 'dddddde', 'EEEEEEE'];
  const CLAP = { seconds: 2.6, spots: [{ x: 30, y: 31 }, { x: 64, y: 31 }] }; // behind the back of the throne
  const WALK = { seconds: 15, first: [6, 16], every: [40, 80], y: 111 };
  const FLIGHT = { seconds: 13, first: [9, 22], every: [30, 60] };
  const hallShow = {
    clapTime: Infinity, walkTime: Infinity, untilWalk: randomBetween(...WALK.first), flightTime: Infinity, untilFlight: randomBetween(...FLIGHT.first), isMachine: false, time: 0,
    pictures: new Map(),

    pictureOf(name, make) {
      if (!this.pictures.has(name)) this.pictures.set(name, make());
      return this.pictures.get(name);
    },

    clap() {
      if (wantsLessMotion.matches) return;
      this.clapTime = -0.5;
      for (let i = 0; i < 7; i += 1) sound.play('row', { volume: 0.1, tone: 9 + (i % 2) * 2, delay: 0.72 + i * 0.22 });
    },

    update(delta) {
      const { made } = workshop;
      const { places, game } = kingdom;
      if (wantsLessMotion.matches) {
        this.clapTime = this.walkTime = this.flightTime = Infinity;
        return;
      }
      this.time += delta;
      this.clapTime += delta;
      this.walkTime += delta;
      this.flightTime += delta;
      if (places.isAway || game.state === 'night') return;
      if ('walkers' in made && this.walkTime > WALK.seconds) {
        this.untilWalk -= delta;
        if (this.untilWalk <= 0) {
          this.untilWalk = randomBetween(...WALK.every);
          this.walkTime = 0;
        }
      }
      if (('flyer' in made || 'machine' in made) && this.flightTime > FLIGHT.seconds) {
        this.untilFlight -= delta;
        if (this.untilFlight <= 0) {
          this.untilFlight = randomBetween(...FLIGHT.every);
          this.flightTime = 0;
          this.isMachine = 'machine' in made && (!('flyer' in made) || !this.isMachine);
        }
      }
    },

    drawClaps(painter) {
      const { clapTime } = this;
      if (clapTime < 0 || clapTime > CLAP.seconds) return;
      const up = slowDown(shareOf(clapTime, 0, 0.18)) * (1 - smooth(shareOf(clapTime, CLAP.seconds - 0.3, 0.3)));
      const isShut = Math.floor((clapTime - 0.1) / 0.11) % 2 === 1 && clapTime < 1.9;
      CLAP.spots.forEach(({ x, y }, i) => {
        const sock = this.pictureOf(`sock${Number(isShut)}${i}`, () => {
          const layer = thingOf(SOCK_ROWS[Number(isShut)]);
          return i === 0 ? Keepsakes.kit.mirrored(layer) : layer;
        });
        const bob = clapTime > 1.9 ? Math.round(Math.abs(Math.sin(clapTime * 9))) : 0;
        painter.within(x - 8, y - 16, 17, 20, () => {
          const top = y + 4 - up * 14 + bob;
          for (let row = 0; row < 14; row += 2) painter.rect(x - 1 + (row % 4 ? 1 : 0), top + 8 + row, 3, 1, P.stone[row % 4 ? 2 : 4]);
          painter.stamp(sock, x - 5, top);
        });
      });
    },

    // Left, right, left, right. In the middle they stop and look at the king, as far as boots can look.
    drawBoots(painter) {
      const { walkTime } = this;
      if (walkTime > WALK.seconds) return;
      const boot = this.pictureOf('boot', () => thingOf(BOOT_ROWS));
      const share = walkTime / WALK.seconds;
      const way = share < 0.45 ? share / 0.45 / 2 : share < 0.55 ? 0.5 : 0.5 + (share - 0.55) / 0.45 / 2;
      const isStill = share >= 0.45 && share < 0.55;
      const steps = way * 34;
      [1, 0].forEach((foot) => {
        const own = steps + foot;
        const swing = isStill ? 0 : own % 2;
        const x = -14 + (Math.floor(own / 2) * 2 + (swing < 1 ? smooth(swing) * 2 : 2)) * 6.8;
        const lift = isStill ? Math.round(Math.max(0, Math.sin(walkTime * 9 + foot * Math.PI)) * 1.4) : swing < 1 ? 5 * arch(swing) : 0;
        drawShadow(painter, x + 4, WALK.y, 4, 0.18);
        painter.stamp(boot, x, WALK.y - 7 - lift - foot);
        for (let i = 0; i < 3; i += 1) painter.rect(x + 1 + (i % 2), WALK.y - 9 - lift - foot - i * 2, 3, 1, P.stone[4 - (i % 2)]);
      });
    },

    drawFlight(painter) {
      const { flightTime, isMachine } = this;
      if (flightTime > FLIGHT.seconds) return;
      const picture = this.pictureOf(isMachine ? 'machine' : 'flyer', () => pale(drawnThing(INVENTIONS[isMachine ? 'machine' : 'flyer'])));
      const x = 214 - (flightTime / FLIGHT.seconds) * 170;
      const flap = Math.sin(flightTime * 9);
      painter.stamp(picture, x, 24 + 4 * Math.sin(flightTime * 1.3) + flap * 0.9);
    },

    drawMoon(painter, darkness) {
      if (!('moon' in workshop.made)) return;
      const moon = this.pictureOf('moon', () => {
        const { rows } = INVENTIONS.moon;
        const layer = new PixelLayer(rows[0].length, rows.length);
        layer.map(rows, INK, 0, 0);
        return layer;
      });
      painter.faded(clamp(darkness * 1.3, 0, 1), () => painter.stamp(moon, 141, 21 + Math.round(Math.sin(this.time * 0.5))));
    },
  };

  // ---- people who want something from Gulp
  const canMake = (id) => () => !kingdom.isReady || (workshop.isOpen && !(id in workshop.made));
  addErrands({
    drysandwich: {
      who: 'petunia', grade: 'middle', place: 'workshop', task: 'Invent bread that stays dry', goal: { deed: 'made-drywich', count: 1 }, when: canMake('drywich'), gift: { bread: 5, gold: 2 }, friends: 4,
      offer: ['Every time I have a picnic, it rains on my bread! Will you invent something against that?', 'It has to be bread, and it has to be under something.', 'Then I eat soup outside. The rain can help.', 'My sandwich swam away on Sunday, Your Majesty! Will you invent bread that stays dry?'],
      back: ['It rained all day, and I ate a DRY sandwich! I baked some more. Will you take it?', 'Hold it up while you eat. It is a bit windy.', 'Then I give it to the ducks. They like it wet.'],
      news: ['A princess ate a dry sandwich in the rain. She waved.', 'The ducks got royal bread. They made it wet at once.'],
    },
    newideas: {
      who: 'pippa', grade: 'middle', place: 'workshop', task: 'Make new inventions', goal: { deed: 'invented', count: 3 }, when: () => !kingdom.isReady || (workshop.isOpen && Object.keys(workshop.made).length < Object.keys(INVENTIONS).length - 8), gift: { gold: 5, wood: 2 }, friends: 5,
      offer: ['Ida says her machine has better ideas than I have! Will you make three new things?', 'I only want to look. And to measure. And to cry.', 'Then I invent something against machines. With a machine.', 'I asked my hammer for ideas, and it only said "bang"! Will you make three new things for me?'],
      back: ['Three new things, and one of them winked at me! I sold my notes. May I share the money?', 'I have an idea again! It is round. More tomorrow!', 'Then I buy a bigger notebook. This one is scared.'],
      news: ['An inventor has an idea again. The neighbours moved out.', 'A notebook was scared by three new inventions.'],
    },
    warmlumps: {
      who: 'mira', grade: 'small', place: 'workshop', task: 'Make warm lumps', goal: { deed: 'lump', count: 2 }, when: () => !kingdom.isReady || workshop.isOpen, gift: { bread: 4 }, friends: 4,
      offer: ['My sheep have cold feet, and I hear that you make warm lumps! Will you make two for them?', 'Nice ones, please. Sheep notice that.', 'Then I knit forty small socks. Again.', 'I knitted the socks, and the sheep ate them! Will you make two warm lumps for their beds?'],
      back: ['The sheep sleep on your lumps and snore in a choir! I made cheese for you. Will you try it?', 'It is a bit lumpy. In honour of you.', 'Then the sheep get it. Do not tell them who made it.'],
      news: ['Forty sheep sleep on two warm lumps. Nobody has cold feet.', 'The sheep ate their own cheese. They want the recipe.'],
    },
  });

  // ---- 6. one turn of the machine, in seconds from the pull of the lever, and what is heard in it
  const TIMES = { swing: 0.3, drop: 0.52, gulp: 0.82, shake: 0.95, whistle: 1.62, cough: [2.22, 2.44], quiet: 2.6, screw: 2.8, open: 2.98, land: 3.36, end: 3.9 };
  const HURRY = 2.6; // so much faster after a tap
  const CALM_TIMES = { open: 0.35, end: 0.9 }; // for those who want less motion

  // A whistle that climbs, and steam that is let go: made here, because the game has no such sounds.
  const playTone = ({ from, to, seconds, volume, type = 'sine', delay = 0, shake = 0 }) => {
    const { context } = sound;
    if (sound.isSilent || !context || !sound.knob) return;
    const at = context.currentTime + delay;
    const gain = context.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(volume, at + Math.min(0.05, seconds / 3));
    gain.gain.setValueAtTime(volume, at + seconds * 0.7);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + seconds);
    const voice = context.createOscillator();
    voice.type = type;
    voice.frequency.setValueAtTime(from, at);
    voice.frequency.exponentialRampToValueAtTime(to, at + seconds * 0.85);
    if (shake) {
      const flutter = context.createOscillator();
      const depth = context.createGain();
      flutter.frequency.value = 17;
      depth.gain.value = shake;
      flutter.connect(depth).connect(voice.frequency);
      flutter.onended = () => { flutter.disconnect(); depth.disconnect(); };
      flutter.start(at);
      flutter.stop(at + seconds);
    }
    voice.connect(gain).connect(sound.knob);
    voice.onended = () => { voice.disconnect(); gain.disconnect(); };
    voice.start(at);
    voice.stop(at + seconds + 0.02);
  };
  let steamNoise = null;
  const playSteam = (seconds, volume, tone = 2400, delay = 0) => {
    const { context } = sound;
    if (sound.isSilent || !context || !sound.knob) return;
    if (steamNoise?.sampleRate !== context.sampleRate) {
      steamNoise = context.createBuffer(1, Math.floor(context.sampleRate / 2), context.sampleRate);
      steamNoise.getChannelData(0).forEach((_, i, data) => { data[i] = noiseAt(i, 7, 9) * 2 - 1; });
    }
    const at = context.currentTime + delay;
    const source = context.createBufferSource();
    const band = context.createBiquadFilter();
    const gain = context.createGain();
    source.buffer = steamNoise;
    source.loop = true;
    band.type = 'bandpass';
    band.Q.value = 0.8;
    band.frequency.setValueAtTime(tone, at);
    band.frequency.exponentialRampToValueAtTime(tone * 0.5, at + seconds);
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(volume, at + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + seconds);
    source.connect(band).connect(gain).connect(sound.knob);
    source.onended = () => { source.disconnect(); band.disconnect(); gain.disconnect(); };
    source.start(at);
    source.stop(at + seconds + 0.02);
  };

  // { at, play(delay, pace) }. They are ordered a bit early, so that they are heard exactly with the picture.
  const noise = (name, at, volume, tone = 0) => ({ at, play: (delay) => sound.play(name, { volume, tone, delay }) });
  const SHAKES = 13;
  const shakeAt = (i) => TIMES.shake + 1.27 * (1 - (1 - i / SHAKES) ** 0.72); // the thumps come faster and faster
  const shakeTimes = Array.from({ length: SHAKES }, (_, i) => shakeAt(i));
  const TURN_SOUNDS = [
    noise('reload', 0.02, 0.5), noise('gears', 0.1, 0.35),
    noise('whoosh', TIMES.swing, 0.22, 2),
    noise('log1', TIMES.drop + 0.1, 0.3, 4), noise('log2', TIMES.drop + 0.17, 0.3, 1),
    noise('catch', TIMES.gulp, 0.35, -9), noise('bubble', TIMES.gulp + 0.35, 0.35, -3), noise('bite', TIMES.gulp + 0.03, 0.4, -7),
    ...Array.from({ length: SHAKES }, (_, i) => noise(i % 2 ? 'log2' : 'log1', shakeAt(i), 0.16 + i * 0.012, -8 + i * 0.7)),
    ...[0, 2, 4, 6, 8, 10, 12].map((i) => ({ at: shakeAt(i), play: (delay, pace) => playSteam(0.16 / pace, 0.05, 900 + i * 60, delay) })), // the bellows
    { at: TIMES.whistle, play: (delay, pace) => playTone({ from: 620, to: 1750, seconds: 0.6 / pace, volume: 0.08, shake: 26, delay }) },
    { at: TIMES.whistle, play: (delay, pace) => playSteam(0.62 / pace, 0.05, 5200, delay) },
    ...TIMES.cough.flatMap((at, i) => [noise('sneeze', at, 0.28, -9 + i * 2), noise('boot', at, 0.22, -4)]),
    noise('coin1', TIMES.screw, 0.12, 9), noise('coin1', TIMES.screw + 0.11, 0.07, 11),
  ];
  const NEW_SOUNDS = [
    noise('housepop', TIMES.open, 0.6, 1), noise('coinfinal', TIMES.open + 0.02, 0.24, 2), { at: TIMES.open, play: (delay) => playSteam(0.5, 0.09, 3000, delay) },
    noise('shimmer', TIMES.open + 0.06, 0.3, 2), noise('heart', TIMES.land, 0.3, 0), noise('win', TIMES.land + 0.04, 0.3, 2), noise('cheer', TIMES.land + 0.1, 0.14, 0),
  ];
  const LUMP_SOUNDS = [
    { at: TIMES.open, play: (delay) => playTone({ from: 190, to: 120, seconds: 0.26, volume: 0.05, type: 'sawtooth', shake: 30, delay }) }, noise('chopbad', TIMES.open + 0.02, 0.2, -3),
    noise('bang', TIMES.open + 0.02, 0.4), noise('boot', TIMES.land, 0.4, -7), noise('refuse', TIMES.land + 0.16, 0.2, -1),
  ];

  // ---- 7. pictures: Gulp in all his parts, the vault, the bellows, the crate and the light
  const COPPER = [P.brown[1], P.brown[2], P.brown[3], P.wood[3], P.wood[4], P.plaster[3]];
  const GULP = { x: 92, floor: 80, half: 26, height: 48 }; // his barrel stands on feet, 4 squares over the floor
  const HOPPER = { width: 30, height: 14 };
  const EYES = { side: 13, y: -38 }; // from the bottom of the barrel
  const DOOR = { y: -16, radius: 13 };
  const STRETCH = [-3, 4]; // the barrel is drawn once for each height

  // The barrel with a round top. "stretch": so many squares higher, and a bit narrower.
  const barrels = new Map();
  const barrelOf = (stretch) => {
    if (barrels.has(stretch)) return barrels.get(stretch);
    const layer = new PixelLayer(72, 64);
    const high = GULP.height + stretch;
    const half = GULP.half - stretch * 0.5;
    const [middle, bottom] = [36, 58];
    layer.outlined((part) => {
      for (let row = 0; row < high; row += 1) {
        const down = row / high;
        const wide = Math.round(half * (down < 0.26 ? 0.42 + 0.58 * Math.sqrt(1 - ((0.26 - down) / 0.26) ** 2) : down > 0.86 ? 0.78 + 0.22 * Math.sqrt(1 - ((down - 0.86) / 0.14) ** 2) : 1));
        for (let x = -wide; x < wide; x += 1) {
          const across = (x + 0.5) / wide;
          const base = across < -0.9 ? 2 : across < -0.7 ? 3 : across < -0.44 ? 4 : across < 0.3 ? 3 : across < 0.66 ? 2 : across < 0.92 ? 1 : 2;
          const tone = clamp(base + (down < 0.1 && across < 0.3 ? 1 : 0) - (down > 0.93 ? 1 : 0), 0, 5);
          part.rect(middle + x, bottom - high + row, 1, 1, COPPER[tone]);
        }
        if (down < 0.26 && down > 0.05) part.rect(middle - Math.round(wide * 0.62), bottom - high + row, 2, 1, COPPER[5]);
      }
      // two hoops of brass with rivets, and a seam with a patch that Ida is proud of
      [Math.round(bottom - high * 0.62), bottom - 6].forEach((y) => {
        const wide = Math.round(half);
        part.rect(middle - wide, y, wide * 2, 3, P.gold[1]);
        part.rect(middle - wide, y, wide * 2, 1, P.gold[2]);
        part.rect(middle - wide + 4, y, 7, 1, P.gold[4]);
        for (let x = -wide + 3; x < wide - 1; x += 6) part.rect(middle + x, y + 1, 1, 1, P.gold[4]);
      });
      part.rect(middle + 15, bottom - 22, 7, 8, COPPER[1]);
      part.rect(middle + 15, bottom - 22, 7, 1, COPPER[3]);
      [[15, -22], [21, -22], [15, -15], [21, -15]].forEach(([x, y]) => part.rect(middle + x, bottom + y, 1, 1, P.gold[4]));
      part.line(middle + 17, bottom - 19, middle + 19, bottom - 17, COPPER[0]);
      part.line(middle + 19, bottom - 19, middle + 17, bottom - 17, COPPER[0]);
    });
    // the feet of an old bathtub
    [-18, 13].forEach((x) => layer.outlined((part) => part.map(['.gyyyg.', 'gyYyygG', '.gyygG.', 'gYygygG', 'gg.gg.G'], { y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1] }, middle + x, bottom)));
    barrels.set(stretch, layer);
    return layer;
  };

  const hopperBack = outlinedThing(HOPPER.width + 2, 7, (part) => {
    part.rect(1, 1, HOPPER.width, 4, P.stone[1]);
    part.rect(3, 2, HOPPER.width - 4, 4, OUTLINE);
  });
  const hopperFront = outlinedThing(HOPPER.width + 2, HOPPER.height + 2, (part) => {
    for (let row = 0; row < HOPPER.height; row += 1) {
      const inset = row < 3 ? 0 : Math.round((row - 2) * 0.72);
      const wide = HOPPER.width - inset * 2;
      [[0, 1, 2], [0.12, 0.14, 4], [0.26, 0.44, 3], [0.7, 0.3, 2]].forEach(([from, share, tone]) => part.rect(1 + inset + Math.round(wide * from), 1 + row, Math.ceil(wide * share), 1, P.stone[row === 2 ? 1 : tone]));
    }
    part.rect(1, 1, HOPPER.width, 1, P.stone[4]);
  });
  const chimney = outlinedThing(11, 21, (part) => {
    [[1, 2], [2, 4], [4, 3], [6, 2], [8, 1]].forEach(([x, tone]) => part.rect(x, 3, 2, 17, P.stone[tone]));
    part.rect(1, 1, 9, 3, P.stone[3]);
    part.rect(1, 1, 9, 1, P.stone[4]);
    part.rect(1, 12, 9, 2, P.gold[2]);
    part.rect(2, 12, 2, 1, P.gold[4]);
  });
  const lids = [0, 1, 2, 3].map((tilt) => outlinedThing(15, 11, (part) => {
    part.line(2, 9, 11, 9 - tilt * 2, P.stone[4]);
    part.line(2, 10, 11, 10 - tilt * 2, P.stone[2]);
    part.rect(6, 7 - tilt, 2, 2, P.stone[3]);
  }));

  // One eye: a round window with a pupil that looks around and a lid of copper. lid: 0 open to 4 shut.
  const eyes = new Map();
  const eyeOf = (lid, across, down, isSmall = false) => {
    const key = `${lid}|${across}|${down}|${isSmall}`;
    if (!eyes.has(key)) {
      eyes.set(key, outlinedThing(17, 17, (part) => {
        const disc = (radius, color) => { for (let y = -radius; y <= radius; y += 1) { const half = Math.round(Math.sqrt((radius + 0.4) ** 2 - y * y)); part.rect(8 - half, 8 + y, half * 2 + 1, 1, color); } };
        disc(7, P.gold[2]);
        [[3, 4], [4, 3], [5, 2]].forEach(([x, y]) => part.rect(x, y, 2, 1, P.gold[4]));
        disc(5, OUTLINE);
        disc(4, '#ffffff');
        part.rect(5, 12, 7, 1, P.white[2]);
        const size = isSmall ? 2 : 4;
        part.rect(8 - size / 2 + across, 8 - size / 2 + down, size, size, OUTLINE);
        if (!isSmall) part.rect(6 + across, 6 + down, 2, 2, '#ffffff');
        for (let row = 0; row < [0, 3, 5, 7, 10][lid]; row += 1) {
          const y = row - 4;
          const half = Math.round(Math.sqrt(4.4 ** 2 - y * y)) || 0;
          if (Math.abs(y) <= 4) part.rect(8 - half, 8 + y, half * 2 + 1, 1, COPPER[row < 2 ? 4 : 3]);
        }
        if (lid > 0) part.rect(4, 4 + [0, 3, 5, 7, 8][lid], 9, 1, COPPER[0]);
      }));
    }
    return eyes.get(key);
  };

  const dialFace = outlinedThing(13, 13, (part) => {
    for (let y = -5; y <= 5; y += 1) { const half = Math.round(Math.sqrt(5.4 ** 2 - y * y)); part.rect(6 - half, 6 + y, half * 2 + 1, 1, P.gold[y < -2 ? 4 : 2]); }
    for (let y = -4; y <= 4; y += 1) { const half = Math.round(Math.sqrt(4.4 ** 2 - y * y)); part.rect(6 - half, 6 + y, half * 2 + 1, 1, P.plaster[4]); }
    [[2, 6], [3, 3], [6, 2]].forEach(([x, y]) => part.rect(x, y, 1, 1, P.black[2]));
    part.rect(8, 3, 2, 1, P.red[3]);
    part.rect(9, 4, 1, 3, P.red[2]);
  });

  // The round door in his belly, shut and open.
  const ring = (part, x, y, radius, thick, ramp) => {
    for (let row = -radius; row <= radius; row += 1) {
      const half = Math.round(Math.sqrt((radius + 0.4) ** 2 - row * row));
      for (let across = -half; across <= half; across += 1) {
        if (Math.hypot(across, row) <= radius - thick + 0.4) continue;
        const light = (-across - row) / radius;
        part.rect(x + across, y + row, 1, 1, ramp[light > 0.8 ? 3 : light > 0.1 ? 2 : light > -0.8 ? 1 : 0]);
      }
    }
  };
  const doorRing = outlinedThing(31, 31, (part) => {
    ring(part, 15, 15, DOOR.radius, 3, [P.gold[1], P.gold[2], P.gold[3], P.gold[4]]);
    [[15, 3], [27, 15], [15, 27], [3, 15], [6, 6], [24, 6], [6, 24], [24, 24]].forEach(([x, y]) => part.rect(x, y, 1, 1, P.gold[0]));
    part.rect(27, 13, 3, 4, P.stone[3]);
    part.rect(27, 13, 3, 1, P.stone[4]);
  });
  const openDoor = outlinedThing(13, 31, (part) => {
    for (let row = -DOOR.radius; row <= DOOR.radius; row += 1) {
      const half = Math.round(4.6 * Math.sqrt(1 - (row / (DOOR.radius + 0.6)) ** 2));
      part.rect(6 - half, 15 + row, half * 2 + 1, 1, P.gold[2]);
      part.rect(6 - half, 15 + row, 1, 1, P.gold[4]);
      if (Math.abs(row) < 10) part.rect(6 - Math.max(0, half - 2), 15 + row, Math.max(0, half - 2) * 2 + 1, 1, P.blue[4]);
    }
    part.rect(5, 8, 1, 8, '#ffffff');
  });
  const doorHole = new PixelLayer(29, 29);
  for (let y = -11; y <= 11; y += 1) { const half = Math.round(Math.sqrt(11.4 ** 2 - y * y)); doorHole.rect(14 - half, 14 + y, half * 2 + 1, 1, y > 6 ? P.purple[0] : OUTLINE); }

  // What whirls behind the glass: three arms of colour that turn round and round.
  const whirls = [0, 1, 2, 3, 4, 5].map((turn) => {
    const layer = new PixelLayer(29, 29);
    for (let y = -11; y <= 11; y += 1) {
      for (let x = -11; x <= 11; x += 1) {
        const far = Math.hypot(x, y);
        if (far > 11.2) continue;
        const arm = ((Math.atan2(y, x) / (Math.PI * 2) + far * 0.05 - turn / 18) * 3) % 1;
        const share = arm < 0 ? arm + 1 : arm;
        layer.rect(14 + x, 14 + y, 1, 1, share < 0.3 ? P.orange[3] : share < 0.45 ? P.gold[4] : share < 0.7 ? P.purple[2] : P.purple[1]);
      }
    }
    return layer;
  });
  const glassShine = new PixelLayer(29, 29);
  [[7, 9, 1, 4], [8, 7, 1, 4], [9, 6, 2, 1], [10, 5, 3, 1], [20, 19, 1, 3], [19, 21, 1, 2]].forEach(([x, y, w, h]) => glassShine.rect(x, y, w, h, 'rgba(255, 255, 255, .75)'));

  const claws = [false, true].map((isShut) => outlinedThing(13, 9, (part) => {
    part.rect(4, 5, 5, 3, P.gold[2]);
    part.rect(4, 5, 5, 1, P.gold[4]);
    [[isShut ? 3 : 1, 1], [isShut ? 8 : 10, 1]].forEach(([x, y]) => part.rect(x, y, 2, 4, P.stone[3]));
    part.rect(isShut ? 3 : 2, 4, isShut ? 7 : 9, 1, P.stone[4]);
  }));

  // The light when the door opens: beams that turn slowly, with soft ends.
  const BEAM_TURNS = 8;
  const BEAM_SIZE = 126;
  const beams = Array.from({ length: BEAM_TURNS }, (_, turn) => {
    const layer = new PixelLayer(BEAM_SIZE, BEAM_SIZE);
    for (let y = 0; y < BEAM_SIZE; y += 1) {
      for (let x = 0; x < BEAM_SIZE; x += 1) {
        const [across, up] = [x + 0.5 - BEAM_SIZE / 2, y + 0.5 - BEAM_SIZE / 2];
        const far = Math.hypot(across, up);
        if (far > BEAM_SIZE / 2 - 1) continue;
        const beam = (((Math.atan2(up, across) / (Math.PI * 2)) * 11 + turn / BEAM_TURNS + 20) % 1);
        if (beam < 0.5) layer.rect(x, y, 1, 1, far < 40 ? 'rgba(255, 241, 142, .95)' : far < 50 ? 'rgba(255, 236, 150, .7)' : 'rgba(255, 236, 150, .4)');
      }
    }
    return layer;
  });

  // ---- the vault under the garden
  const FLOOR = 74;
  const SHELVES = [{ x: 154, y: 46 }, { x: 178, y: 46 }, { x: 154, y: 22 }, { x: 178, y: 22 }]; // the newest thing gets the first one
  const buildVault = () => buildScene((part) => {
    part.rect(0, -CEILING_HEIGHT, VIEW.width, PLACE_HEIGHT, P.stone[0]);
    drawBricks(part, 0, -CEILING_HEIGHT, VIEW.width, FLOOR + CEILING_HEIGHT, [P.stone[0], P.stone[0], P.stone[1], P.stone[1], P.stone[1], P.stone[2]]);
    // earth and roots from above. The carrots belong to the garden.
    for (let x = 0; x < VIEW.width; x += 1) {
      const deep = Math.round(4 + 3 * Math.sin(x * 0.09) + 3 * noiseAt(Math.floor(x / 5), 3) + 7 * Math.max(0, 1 - Math.min(x, VIEW.width - x) / 26));
      part.rect(x, -CEILING_HEIGHT, 1, deep + CEILING_HEIGHT - 3, P.dirt[1]);
      part.rect(x, deep - 4, 1, 3, P.dirt[0]);
      if (noiseAt(x, 8) > 0.86) part.rect(x, deep - 7, 2, 2, P.dirt[3]);
    }
    [[30, 14], [71, 9], [116, 10], [149, 17], [202, 20]].forEach(([x, long], i) => {
      for (let row = 0; row < long; row += 1) part.rect(x + Math.round(1.6 * Math.sin(row * 0.5 + i * 2)), row, row < long * 0.5 ? 2 : 1, 1, P.dirt[row % 4 ? 3 : 2]);
    });
    [[22, 0], [127, 2], [193, 0]].forEach(([x, y]) => part.outlined((one) => {
      [5, 5, 4, 4, 3, 3, 2, 2, 1].forEach((wide, row) => one.rect(x + Math.floor((5 - wide) / 2), y + row, wide, 1, row % 3 === 2 ? P.orange[2] : P.orange[3]));
      one.rect(x + 1, y, 1, 5, P.orange[4]);
    }));
    // plans on the wall: he was drawn with a smile
    part.outlined((sheet) => {
      sheet.rect(22, 17, 22, 18, P.blue[2]);
      sheet.rect(22, 17, 22, 1, P.blue[3]);
      sheet.rect(40, 31, 4, 4, P.blue[1]);
    });
    [[12, 25, 9, 1], [11, 26, 1, 8], [21, 26, 1, 8], [12, 34, 9, 1], [14, 28, 1, 1], [18, 28, 1, 1], [14, 31, 1, 1], [15, 32, 3, 1], [18, 31, 1, 1], [15, 22, 3, 2], [7, 28, 3, 1], [23, 28, 3, 1], [8, 36, 5, 1]].forEach(([x, y, w, h]) => part.rect(x + 16, y - 3, w, h, P.blue[4]));
    // tools that hang on nails
    part.rect(3, 40, 25, 2, P.wood[1]);
    part.rect(3, 40, 25, 1, P.wood[2]);
    [[6, P.red[2], P.stone[3]], [13, P.blue[2], P.stone[4]], [20, P.gold[2], P.stone[3]]].forEach(([x, grip, metal], i) => part.outlined((tool) => {
      tool.rect(x + 1, 43, 2, 5, metal);
      tool.rect(x - (i === 1 ? 1 : 0), 42, i === 1 ? 6 : 4, 2, metal);
      tool.rect(x + 1, 48, 2, 5, grip);
    }));
    // the shelves for what came out last
    SHELVES.forEach(({ x, y }) => {
      part.rect(x - 1, y + 18, 24, 4, OUTLINE);
      part.rect(x, y + 18, 22, 1, P.wood[4]);
      part.rect(x, y + 19, 22, 2, P.wood[3]);
      [x + 2, x + 18].forEach((left) => { part.rect(left - 1, y + 22, 4, 4, OUTLINE); part.rect(left, y + 21, 2, 4, P.wood[2]); });
    });
    // the floor: planks with burns, because he is not always polite
    part.rect(0, FLOOR, VIEW.width, VIEW.height - FLOOR, P.wood[1]);
    for (let row = 0; row < 4; row += 1) {
      const y = FLOOR + 1 + row * 3 + Math.floor((row * row) / 2);
      part.rect(0, y, VIEW.width, 1, P.wood[row % 2 ? 2 : 1]);
      for (let x = (row * 37) % 50; x < VIEW.width; x += 50) part.rect(x, y, 1, 4, P.wood[0]);
    }
    part.rect(0, FLOOR, VIEW.width, 1, P.wood[3]);
    part.rect(0, FLOOR - 1, VIEW.width, 1, OUTLINE);
    [[63, 79, 9], [128, 77, 6], [104, 81, 13]].forEach(([x, y, wide]) => { part.rect(x, y, wide, 1, P.wood[0]); part.rect(x + 2, y + 1, wide - 3, 1, P.black[0]); });
  });

  // The bench at the front. On the phone the things lie under the picture, so tools lie here.
  const BENCH_TOP = 83;
  const buildBench = (isPhone) => {
    const scene = buildScene((part) => drawBench(part, isPhone));
    const layer = new PixelLayer(VIEW.width, VIEW.height - BENCH_TOP + 1);
    layer.stamp(scene, 0, -(BENCH_TOP - 1 + CEILING_HEIGHT));
    return layer;
  };
  const drawBench = (part, isPhone) => {
    part.rect(0, BENCH_TOP - 1, VIEW.width, 40, OUTLINE);
    part.rect(0, BENCH_TOP, VIEW.width, 40, P.wood[3]);
    part.rect(0, BENCH_TOP, VIEW.width, 1, P.plaster[2]);
    part.rect(0, BENCH_TOP + 1, VIEW.width, 1, P.wood[4]);
    for (let row = 0; row < 7; row += 1) {
      const y = BENCH_TOP + 5 + row * 4;
      for (let x = Math.round(noiseAt(row, 5) * 20) - 20; x < VIEW.width; x += 26 + Math.round(noiseAt(row, x) * 24)) part.rect(x, y, 9 + Math.round(noiseAt(x, row) * 16), 1, P.wood[2]);
    }
    part.rect(0, 108, VIEW.width, 1, OUTLINE);
    part.rect(0, 109, VIEW.width, 3, P.wood[2]);
    if (!isPhone) return;
    [[34, 90, 5], [139, 98, 4], [77, 103, 3]].forEach(([x, y, r]) => { part.rect(x - r, y, r * 2, 2, P.wood[1]); part.rect(x - r + 1, y - 1, r * 2 - 2, 4, P.wood[1]); }); // burns
    part.outlined((sheet) => { sheet.shape([[48, 89], [84, 87], [87, 104], [50, 106]], [P.blue[1], P.blue[1], P.blue[2], P.blue[2], P.blue[3]]); });
    [[55, 93, 14, 1], [55, 93, 1, 8], [68, 93, 1, 8], [55, 101, 14, 1], [59, 96, 2, 2], [64, 96, 2, 2], [72, 92, 8, 1], [72, 95, 6, 1], [72, 98, 9, 1]].forEach(([x, y, w, h]) => part.rect(x, y, w, h, P.blue[4]));
    part.outlined((tool) => { tool.map(['..SS......', '.SSss.....', 'SS.sss....', 'S...sssrrr', '....ssrrrR', '.....srRRR'], { S: P.stone[4], s: P.stone[3], r: P.red[3], R: P.red[2] }, 98, 92); });
    part.outlined((cup) => { cup.map(['.vVVv...', 'WWWWWWww', 'WWWWWw.w', 'WrWrWw.w', 'WWWWWwww', '.WWWww..'], { W: '#ffffff', w: P.white[2], r: P.red[3], v: P.dirt[1], V: P.dirt[2] }, 122, 89); });
    [[114, 102], [118, 104], [92, 104], [131, 103]].forEach(([x, y]) => part.outlined((screw) => { screw.rect(x, y, 2, 3, P.stone[3]); screw.rect(x - 1, y - 1, 4, 1, P.stone[4]); }));
  };

  // The bellows on which Ida jumps. "press": 0 full to 3 flat.
  const bellows = [0, 1, 2, 3].map((press) => outlinedThing(30, 17, (part) => {
    const high = 11 - press * 3;
    const top = 14 - high;
    for (let row = 0; row < high; row += 1) part.rect(4 + (row % 3 === 2 ? 1 : 0), top + row, 20 - (row % 3 === 2 ? 2 : 0), 1, P.red[row % 3 === 2 ? 1 : row % 3 ? 2 : 3]);
    part.rect(2, top - 1, 24, 2, P.wood[4]);
    part.rect(2, top, 24, 1, P.wood[3]);
    part.rect(2, 14, 24, 2, P.wood[3]);
    part.rect(2, 15, 24, 1, P.wood[2]);
  }));

  const crate = outlinedThing(26, 14, (part) => {
    part.rect(1, 1, 24, 12, P.wood[2]);
    [1, 5, 9].forEach((y) => { part.rect(1, y, 24, 3, P.wood[3]); part.rect(1, y, 24, 1, P.wood[4]); });
    [1, 22].forEach((x) => { part.rect(x, 1, 3, 12, P.wood[4]); part.rect(x + 2, 1, 1, 12, P.wood[2]); });
    part.rect(9, 4, 8, 5, P.plaster[3]);
    part.map(['.kk.', 'kkkk', 'kkkk'], { k: P.wood[2] }, 11, 5);
  });
  const smallLump = outlinedThing(9, 8, (part) => part.map(['..nNN..', '.nNNNN.', 'nNNoNNm', 'NNNNNNm', 'NNoNNmm', '.mmmmm.'], INK, 1, 1));
  const leverBase = outlinedThing(13, 9, (part) => {
    part.rect(1, 4, 11, 4, P.stone[2]);
    part.rect(1, 4, 11, 1, P.stone[4]);
    part.rect(3, 1, 7, 4, P.stone[3]);
    part.rect(3, 1, 7, 1, P.stone[4]);
    part.rect(5, 2, 3, 2, OUTLINE);
  });

  // ---- 8. the place itself. King on the left with the lever, Gulp in the middle, Ida on her bellows on the right.
  const BASE = GULP.floor - 5; // where his barrel ends and the feet begin
  const KING = { x: 41, y: 81 };
  const LEVER = { x: 62, y: 74, length: 19, up: -108, down: -150 };
  const IDA = { get x() { return isPhoneUpright.matches ? 136 : 141; }, bellows: 80 }; // the phone does not see as far
  const CRATE = { x: 1, y: 81 };
  const HOME = { x: 182, y: 82 }; // of the Great Lump
  const SHOW = { x: 92, y: 82 }; // here a new thing lands, twice as large
  const HANDS = { rest: { x: 30, y: 38 }, up: { x: 31, y: 22 }, over: { x: 13, y: 13 }, belly: { x: 23, y: 66 }, cheer: { x: 33, y: 14 }, hang: { x: 32, y: 66 } }; // x: to both sides of his middle
  const SHOULDER = { x: 24, y: 48 };
  const FLIGHT_SECONDS = 0.3;
  const WORD_SECONDS = { short: 4.5, long: 7 };
  const giftText = (change) => Object.entries(change).map(([key, amount]) => `+${amount} ${key}`).join(', ');
  const turned = new Map();
  const mirroredOf = (layer) => {
    if (!turned.has(layer)) turned.set(layer, Keepsakes.kit.mirrored(layer));
    return turned.get(layer);
  };

  class WorkshopPlace extends Place {
    constructor(tools) {
      super('workshop', tools);
      this.isPlaying = false;
      this.phase = 'idle'; // idle | run | show
      this.held = [null, null]; // what Gulp has in his hands
      this.reach = [0, 0]; // 0 the hand waits, 1 it holds something up
      this.armDots = Array.from({ length: 27 }, () => [0, 0]);
      this.runTime = 0;
      this.pace = 1;
      this.result = null; // what came out last and still stands there
      this.flights = [];
      this.eye = { x: 0, y: 0 };
      this.target = null; // where he looks
      this.wordsLeft = 0;
      this.giggle = 0;
      this.untilPuff = 1;
      this.jolt = 0; // seconds since the last thump
      this.vault = buildVault();
      this.benches = [false, true].map(buildBench);
      this.buildPage();
      this.book = new InventionBook(this);
    }

    // ---- the page: the things on the bench, the lever as a button, the words, and the door to the book
    buildPage() {
      this.sign = this.add('p', 'tally workshop-sign');
      this.desk = this.add('div', 'workshop-desk');
      this.shelf = document.createElement('div');
      this.shelf.className = 'workshop-things';
      this.shelf.setAttribute('role', 'group');
      this.shelf.setAttribute('aria-label', 'Things for the machine');
      this.pullButton = document.createElement('button');
      this.pullButton.type = 'button';
      this.pullButton.className = 'answer accept workshop-pull';
      this.pullButton.innerHTML = '<span class="face"><b></b><small></small></span>';
      this.pullButton.addEventListener('click', () => this.pull());
      this.desk.append(this.shelf, this.pullButton);
      this.startButton = this.pullButton;
      this.thingButtons = new Map();

      this.talk = this.add('section', 'panel workshop-talk');
      this.talk.innerHTML = `<span class="frame" aria-hidden="true"><i></i><i></i><i></i></span><p class="name"><span class="name-plate"><span class="name-text"></span></span></p><p class="words" aria-live="polite"></p><p class="workshop-gift"></p><span class="tail">${pixelSvg('tail')}</span>`;
      this.talkName = this.talk.querySelector('.name-text');
      this.talkWords = this.talk.querySelector('.words');
      this.talkGift = this.talk.querySelector('.workshop-gift');

      this.bookButton = this.add('button', 'answer workshop-door');
      this.bookButton.type = 'button';
      this.bookButton.innerHTML = '<span class="face"></span>';
      this.bookButton.addEventListener('click', () => this.phase !== 'run' && this.book.open());
    }

    buttonOf(id) {
      if (!this.thingButtons.has(id)) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'workshop-thing';
        writeInto(button, imageOf(drawingOf(id), 'thing-picture'));
        button.addEventListener('click', () => this.give(id));
        button.addEventListener('pointerenter', () => { this.target = this.spotOf(button); });
        this.thingButtons.set(id, button);
      }
      return this.thingButtons.get(id);
    }

    // The middle of a button in room squares.
    spotOf(button) {
      const room = kingdom.places.canvas.getBoundingClientRect();
      const box = button.getBoundingClientRect();
      return { x: ((box.left + box.width / 2 - room.left) / room.width) * VIEW.width, y: ((box.top + box.height / 2 - room.top) / room.height) * PLACE_HEIGHT - CEILING_HEIGHT };
    }

    refresh() {
      const [one] = this.held.filter(Boolean);
      const isOne = this.held.filter(Boolean).length === 1;
      const { things } = workshop;
      const buttons = things.map((id) => {
        const button = this.buttonOf(id);
        const { name } = know(id);
        const isDone = workshop.ideasLeft(id) === 0;
        const isTried = isOne && workshop.resultOf(one, id) !== 'new';
        button.classList.toggle('is-done', isDone || isTried);
        button.classList.toggle('is-held', this.held.includes(id));
        button.setAttribute('aria-label', `${name}${isTried ? `, already tried with ${know(one).name.toLowerCase()}` : isDone ? ', nothing new with it now' : ''}`);
        button.title = name;
        return button;
      });
      const old = [...this.shelf.children];
      if (old.length !== buttons.length || old.some((button, i) => button !== buttons[i])) {
        const { activeElement } = document;
        this.shelf.replaceChildren(...buttons);
        if (buttons.includes(activeElement)) activeElement.focus();
      }
      this.shelf.style.setProperty('--columns', Math.max(6, Math.ceil(things.length / 2)));
      this.root.style.setProperty('--rows', Math.ceil(things.length / 8));
      this.root.style.setProperty('--tablet-rows', Math.ceil(things.length / 10));
      this.shelf.style.setProperty('--size', things.length > 26 ? 0.64 : things.length > 20 ? 0.76 : 0.86);
      const { freeLeft, triesLeft } = workshop;
      const [face, small] = this.pullButton.firstElementChild.children;
      face.textContent = this.phase === 'run' ? 'Faster!' : 'Shake!';
      small.textContent = this.phase === 'run' ? '' : triesLeft === 0 ? 'tomorrow' : freeLeft > 0 ? `${freeLeft} free` : `${workshop.price.wood} wood`;
      this.pullButton.setAttribute('aria-label', this.phase === 'run' ? 'Faster!' : `Pull the lever. ${triesLeft === 0 ? 'Gulp is full for today.' : freeLeft > 0 ? `${countOf(freeLeft, 'free try').replace('trys', 'tries')} left today.` : `It costs ${workshop.price.wood} wood. ${countOf(triesLeft, 'try').replace('trys', 'tries')} left today.`}`);
      this.pullButton.classList.toggle('is-ready', this.phase !== 'run' && this.held.every(Boolean) && triesLeft > 0);
      this.pullButton.classList.toggle('is-asleep', triesLeft === 0 && this.phase !== 'run');
      const names = this.held.filter(Boolean).map((id) => know(id).name);
      this.sign.textContent = names.length === 2 ? names.join(' + ') : names.length === 1 ? `${names[0]} + ?` : '';
      this.sign.hidden = names.length === 0 || this.phase === 'run';
      this.bookButton.firstElementChild.textContent = `Inventions ${Object.keys(workshop.made).length} / ${Object.keys(INVENTIONS).length}`;
    }

    say(words, { name = ida.name, gift = '', seconds = WORD_SECONDS.short, isNews = false, mood = 'ask', isQuiet = false } = {}) {
      this.talkName.textContent = name;
      this.talkWords.textContent = words;
      this.talkGift.textContent = gift;
      this.talkGift.hidden = !gift;
      this.talk.classList.toggle('is-news', isNews);
      this.talk.classList.add('is-open');
      this.wordsLeft = seconds;
      if (isQuiet) return;
      sound.play('panel', { volume: 0.3 });
      this.speaksUntil = this.time + 1.5;
      sound.prepareVoice(ida);
      sound.say(ida.voice, mood, 0.1, ida.tone, 0.4);
    }

    enter() {
      this.sparks = [];
      this.flights = [];
      this.held = [null, null];
      this.reach = [0, 0];
      this.phase = 'idle';
      this.result = null;
      this.speaksUntil = 0;
      this.talk.classList.remove('is-open', 'is-news');
      this.wordsLeft = 0;
      this.greetAt = this.time + 0.5;
      this.hintAt = Infinity;
      if (workshop.pending) this.finishOld();
      this.refresh();
    }

    leave() {
      this.talk.classList.remove('is-open');
      this.phase = 'idle';
    }

    saveSoon() {
      kingdom.places.rooms.harbour.saveSoon?.();
    }

    greet() {
      this.greetAt = Infinity;
      if (this.phase !== 'idle' || this.held.some(Boolean)) return;
      if (!workshop.isKnownToHim) {
        workshop.isKnownToHim = true;
        this.say(FIRST_WORDS, { seconds: 14 });
      } else if (workshop.triesLeft === 0) this.say(TIRED, { seconds: WORD_SECONDS.long });
      else {
        this.say(workshop.greeting, { seconds: 5.5 });
        this.hintAt = this.time + 6;
      }
    }

    tellHint() {
      this.hintAt = Infinity;
      if (workshop.idea) this.say(workshop.hintText, { seconds: 9 });
    }

    // ---- the hands of Gulp
    give(id) {
      if (this.isBusy) { this.hurry(); return; }
      this.clearShow();
      this.greetAt = Infinity;
      this.hintAt = Infinity;
      const free = this.held.indexOf(null);
      const hand = free >= 0 ? free : 0;
      if (free < 0) this.held = [this.held[1], null];
      const place = free >= 0 ? hand : 1;
      this.held[place] = id;
      this.reach[place] = 0;
      if (free < 0) this.reach[0] = 1;
      const from = this.spotOf(this.buttonOf(id));
      const side = place === 0 ? -1 : 1;
      if (!wantsLessMotion.matches) this.fly(drawingOf(id), { x: from.x, y: from.y + 7 }, { x: GULP.x + side * HANDS.up.x, y: HANDS.up.y - 2 }, { hand: place, seconds: 0.26 });
      sound.play('hop', { volume: 0.22, tone: place * 3 });
      sound.play('catch', { volume: 0.2, tone: 2 + place * 2, delay: 0.22 });
      this.talk.classList.remove('is-news');
      if (this.held.every(Boolean)) {
        const known = workshop.resultOf(...this.held);
        if (known === 'known') this.say(TOLD.known(INVENTIONS[PAIRS.get(pairOf(...this.held))].name, grownChange(SOLD).gold));
        else if (known === 'lump') this.say(TOLD.lump, { mood: 'sad' });
        else if (workshop.triesLeft === 0) this.say(TIRED);
        else if (!this.wasReady) {
          this.wasReady = true;
          this.say(workshop.pick(READY), { seconds: 3.4 });
        } else this.hush();
      } else this.hush();
      this.refresh();
    }

    hush() {
      if (this.wordsLeft > 0) this.wordsLeft = Math.min(this.wordsLeft, 0.5);
    }

    takeBack(place) {
      if (this.phase === 'run' || !this.held[place]) return;
      this.held[place] = null;
      sound.play('hop', { volume: 0.18, tone: -3 });
      this.refresh();
    }

    fly(layer, from, to, more = {}) {
      this.flights.push({ layer, from, to, time: 0, seconds: FLIGHT_SECONDS, scale: [1, 1], ...more });
    }

    // ---- the lever
    pull() {
      if (this.isBusy) { this.hurry(); return; }
      if (!this.held.every(Boolean)) {
        this.clearShow();
        this.say(this.held.some(Boolean) ? 'One more thing for the other hand, please.' : 'He needs a thing in each hand. Look, he is waving!', { seconds: 3 });
        this.giggle = 0.5;
        this.refresh();
        return;
      }
      const known = workshop.resultOf(...this.held);
      if (known === 'lump' || workshop.triesLeft === 0 || !workshop.canPay) {
        const words = known === 'lump' ? TOLD.lump : workshop.triesLeft === 0 ? TIRED : POOR(workshop.price.wood);
        this.say(words, { mood: 'sad', seconds: WORD_SECONDS.long });
        sound.play('refuse', { volume: 0.25 });
        this.shakeHead = 0.7;
        return;
      }
      if (!workshop.pull(...this.held, { x: GULP.x, y: 60 })) return;
      this.saveSoon();
      this.start();
    }

    // Everything is decided already: see WorkshopPart.pull().
    start() {
      const { a, b, id } = workshop.pending;
      this.clearShow();
      this.talk.classList.remove('is-open');
      this.phase = 'run';
      this.isTold = false;
      this.pair = [a, b];
      this.pace = 1;
      this.runTime = 0;
      this.isNew = Boolean(id);
      this.flights = [];
      this.jolt = 9;
      const calm = wantsLessMotion.matches;
      this.sounds = [...(calm ? [] : TURN_SOUNDS), ...(id ? NEW_SOUNDS : LUMP_SOUNDS)].sort((one, other) => one.at - other.at);
      this.sights = calm ? [] : this.sightsOfTurn();
      if (calm) {
        this.runTime = TIMES.open - CALM_TIMES.open;
        this.reach = [0, 0];
      }
      this.refresh();
    }

    // A reload or a walk to the hall in the middle of a turn: the door opens as soon as the king is back.
    finishOld() {
      this.greetAt = Infinity;
      this.held = [workshop.pending.a, workshop.pending.b];
      this.start();
      if (!wantsLessMotion.matches) {
        this.runTime = 2;
        this.sounds = this.sounds.filter(({ at }) => at > 2);
        this.sights = this.sights.filter(({ at }) => at > 2);
      }
    }

    // While the machine works. As soon as the new thing stands there, the king can go on.
    get isBusy() {
      if (this.phase === 'run' && this.isTold) this.endTurn();
      return this.phase === 'run';
    }

    endTurn() {
      this.isTold = false;
      this.phase = 'show';
      this.refresh();
    }

    hurry() {
      if (this.pace > 1 || this.runTime > TIMES.open) return;
      this.pace = HURRY;
      sound.play('button', { volume: 0.2, tone: 6 });
    }

    sightsOfTurn() {
      const steam = P.white[2];
      const sights = [
        { at: TIMES.gulp, show: () => { this.jolt = 0; this.scatter(GULP.x, 14, P.stone, 5, 0.7); } },
        ...Array.from({ length: SHAKES }, (_, i) => ({ at: shakeAt(i), show: () => {
          this.jolt = 0;
          this.puff(112, 8, i > 7 ? steam : P.white[1], 1 + Math.floor(i / 5), { spread: 8, rise: 16, size: 3 + Math.floor(i / 5) });
          if (i % 3 === 1) this.scatter(GULP.x + (i % 2 ? -24 : 24), 72, P.dirt, 3, 0.6);
        } })),
        ...[0, 1, 2, 3, 4, 5].map((i) => ({ at: TIMES.whistle + i * 0.1, show: () => [-1, 1].forEach((side) => this.puff(GULP.x + side * 24, 40, steam, 1, { spread: 4, rise: 5, size: 3, seconds: 0.5 })) })),
        ...TIMES.cough.map((at) => ({ at, show: () => { this.jolt = 0; this.puff(112, 9, P.black[2], 6, { spread: 20, rise: 20, size: 5, seconds: 1.1 }); this.puff(GULP.x, 60, P.black[3], 3, { spread: 26, rise: 7, size: 4 }); } })),
        { at: TIMES.screw - 0.12, show: () => this.sparks.push({ x: 113, y: 44, speedX: 22, speedY: -26, color: P.gold[4], size: 2, left: 0.55 }) },
      ];
      return sights;
    }

    // The door springs open.
    reveal() {
      const result = workshop.take({ x: GULP.x, y: 62 }, (deed) => this.did?.(deed));
      this.saveSoon();
      this.held = [null, null];
      this.reach = [0, 0];
      this.result = { ...result, layer: result.id ? drawingOf(result.id) : drawingOf('lump') };
      this.shownAt = this.time;
      if (result.id) {
        this.scatter(GULP.x, 58, P.gold, 22, 1.6);
        this.scatter(GULP.x, 58, P.red, 8, 1.4);
        this.puff(GULP.x, 60, '#ffffff', 8, { spread: 44, rise: 10, size: 5 });
      } else this.puff(GULP.x, 62, P.black[3], 12, { spread: 40, rise: 8, size: 5, seconds: 1.1 });
    }

    tellResult() {
      const { id, line, change, isGreat, isSold } = this.result;
      if (isGreat) {
        this.say('Ten lumps! They roll together... and now they have a face! He likes you. He stays!', { name: 'The Great Lump', gift: 'One more free try every day', seconds: Infinity, isNews: true, isQuiet: true });
        sound.play('fanfare', { volume: 0.35 });
        return;
      }
      if (id) {
        const { name, does } = INVENTIONS[id];
        this.say(line, { name, gift: [giftText(change), isSold ? 'It is sold' : does].filter(Boolean).join('. ').replace(/\.$/, ''), seconds: Infinity, isNews: true, isQuiet: true });
        sound.say(ida.voice, 'happy', 0.25, ida.tone, 0.35);
        if (!isSold && (id in THINGS || INGREDIENTS.includes(id))) this.talkGift.textContent += '. You can use it again';
        return;
      }
      const count = workshop.hasGreatLump ? giftText(change) : `Lump ${workshop.lumps} of ${LUMPS_WANTED}`;
      this.say(line, { name: 'A warm lump', gift: count, seconds: Infinity, isNews: true, isQuiet: true });
      sound.say(ida.voice, 'sad', 0.25, ida.tone, 0.3);
    }

    // What stood there goes to its place: on the shelf, into the crate, or into the mouth of the Great Lump.
    clearShow() {
      if (!this.result) return;
      const { id, layer, isGreat } = this.result;
      const to = isGreat ? HOME : id ? { x: SHELVES[0].x + 11, y: SHELVES[0].y + 18 } : workshop.hasGreatLump ? { x: HOME.x, y: HOME.y - 4 } : { x: CRATE.x + 13, y: CRATE.y - 9 };
      if (!wantsLessMotion.matches) this.fly(isGreat ? greatLump : layer, { ...SHOW }, to, { scale: [2, 1], seconds: 0.45, isArrival: true });
      this.result = null;
      this.phase = 'idle';
      this.hush();
      this.talk.classList.remove('is-news');
    }

    // ---- taps and keys
    tap(x, y) {
      if (this.isBusy) { this.hurry(); return; }
      if (y > BENCH_TOP - 2) return;
      if (Math.abs(x - IDA.x) < 13 && y > 14) {
        if (this.result) this.say(workshop.pick(this.result.id || this.result.isGreat ? HAPPY : SORRY));
        else if (this.hintAt < Infinity || Math.random() < 0.5) this.tellHint();
        else this.say(workshop.pick(HELLO));
        return;
      }
      if (x < 68 && y > 30) { this.pull(); return; }
      const hand = [-1, 1].findIndex((side) => Math.abs(x - (GULP.x + side * HANDS.up.x)) < 10 && y < 26);
      if (hand >= 0 && this.held[hand]) { this.takeBack(hand); return; }
      if (Math.abs(x - GULP.x) < 28) {
        this.giggle = 0.7;
        this.clearShow();
        sound.play('bite', { volume: 0.2, tone: -8 });
        sound.play('bite', { volume: 0.15, tone: -6, delay: 0.14 });
        this.refresh();
      }
    }

    point(x, y) {
      this.target = { x, y };
    }

    press() {
      this.pull();
    }

    escape() {
      kingdom.places.go('hall');
    }

    // The arrow keys walk along the bench.
    hold(key, isDown) {
      const way = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: 'up', ArrowDown: 'down' }[key];
      if (!isDown || !way) return;
      const buttons = [...this.shelf.children];
      const now = buttons.indexOf(document.activeElement);
      const columns = Number(getComputedStyle(this.shelf).gridTemplateColumns.split(' ').length) || 1;
      const step = way === 'up' ? -columns : way === 'down' ? columns : way;
      const next = now < 0 ? 0 : clamp(now + step, 0, buttons.length - 1);
      buttons[next]?.focus();
    }

    // ---- every frame
    update(delta) {
      super.update(delta);
      this.jolt += delta;
      this.giggle = Math.max(0, this.giggle - delta);
      this.shakeHead = Math.max(0, (this.shakeHead ?? 0) - delta);
      this.reach = this.reach.map((share, i) => clamp(share + (this.held[i] ? delta * 7 : -delta * 5), 0, 1));
      this.flights.forEach((flight) => { flight.time += delta; });
      this.flights.filter(({ time, seconds, isArrival }) => isArrival && time >= seconds).forEach(({ to }) => {
        sound.play('catch', { volume: 0.2, tone: 1 });
        this.puff(to.x, to.y, P.plaster[2], 3, { size: 2, seconds: 0.4 });
      });
      this.flights = this.flights.filter(({ time, seconds }) => time < seconds);
      if (this.time > this.greetAt) this.greet();
      if (this.time > this.hintAt) this.tellHint();
      if (this.wordsLeft > 0 && this.phase !== 'run') {
        this.wordsLeft -= delta;
        if (this.wordsLeft <= 0) this.talk.classList.remove('is-open');
      }
      this.moveEyes(delta);
      if (this.phase === 'run') this.turn(delta);
      else this.breathe(delta);
    }

    turn(delta) {
      this.runTime += delta * this.pace;
      const { runTime, pace } = this;
      while (this.sounds.length > 0 && this.sounds[0].at <= runTime + SOUND_AHEAD * pace) {
        const { at, play } = this.sounds.shift();
        play(Math.max(0, (at - runTime) / pace), pace);
      }
      while (this.sights.length > 0 && this.sights[0].at <= runTime) this.sights.shift().show();
      if (runTime >= TIMES.open && !this.result) this.reveal();
      if (runTime >= TIMES.land && !this.isTold) {
        this.isTold = true;
        this.jolt = 0;
        this.pace = 1;
        this.tellResult();
        if (!this.isNew) this.scatter(GULP.x, 80, P.dirt, 8, 0.8);
      }
      if (runTime >= (wantsLessMotion.matches ? TIMES.open - CALM_TIMES.open + CALM_TIMES.end : TIMES.end)) this.endTurn();
    }

    breathe(delta) {
      this.untilPuff -= delta;
      if (this.untilPuff > 0) return;
      this.untilPuff = randomBetween(1.2, 2.4);
      this.lidOpen = this.time;
      this.puff(112, 8, workshop.triesLeft === 0 ? P.white[1] : P.white[2], 2, { spread: 5, rise: 13, size: 3, seconds: 1.2 });
    }

    moveEyes(delta) {
      const goal = this.phase === 'run' ? { x: 0, y: 0 } : this.result ? { x: 0, y: 2 } : this.target ? { x: clamp((this.target.x - GULP.x) / 28, -2, 2), y: clamp((this.target.y - 35) / 24, -2, 2) } : { x: 1.4 * Math.sin(this.time * 0.7), y: 1 };
      const share = Math.min(1, delta * 9);
      this.eye.x += (goal.x - this.eye.x) * share;
      this.eye.y += (goal.y - this.eye.y) * share;
    }

    // How Gulp stands in this moment.
    get pose() {
      const { runTime: at, time, phase } = this;
      const calm = wantsLessMotion.matches;
      const pose = { stretch: 0, x: 0, lids: [0, 0], isSmall: false, needle: 0.12, isWhirling: false, isOpen: false, hands: null, lid: calm ? 0 : this.time - (this.lidOpen ?? -9) < 0.25 ? 1 : 0, eye: this.eye };
      const isFull = workshop.triesLeft === 0;
      if (phase !== 'run') {
        if (!calm) pose.stretch = Math.sin(time * 1.9) > 0.55 ? 1 : 0;
        const isBlinking = time % 4.3 < BLINK_LENGTH;
        pose.lids = isBlinking ? [4, 4] : isFull && !this.result ? [4, 4] : [0, 0];
        if (this.giggle > 0) Object.assign(pose, { stretch: calm ? 0 : Math.round(1.5 * Math.sin(this.giggle * 40)), lids: [3, 3] });
        if (this.shakeHead > 0 && !calm) pose.x = Math.round(1.5 * Math.sin(this.shakeHead * 26));
        pose.isOpen = Boolean(this.result);
        if (this.result) pose.hands = this.result.id || this.result.isGreat ? 'cheer' : 'hang';
        if (this.result && !this.result.id && !this.result.isGreat && !isBlinking) pose.lids = [1, 1];
        return pose;
      }
      if (calm) return { ...pose, isOpen: at >= TIMES.open, hands: at >= TIMES.open ? 'cheer' : 'belly' };
      pose.isWhirling = at > TIMES.gulp && at < TIMES.quiet;
      if (at < TIMES.swing) pose.lids = [0, 0];
      else if (at < TIMES.gulp) Object.assign(pose, { stretch: at > TIMES.drop ? 2 : 1, eye: { x: 0, y: -2 } });
      else if (at < TIMES.shake) Object.assign(pose, { stretch: -3, lids: [4, 4] });
      else if (at < TIMES.cough[0]) {
        const heat = (at - TIMES.shake) / (TIMES.cough[0] - TIMES.shake);
        const kick = Math.max(0, 1 - this.jolt / 0.09);
        Object.assign(pose, { stretch: Math.round(-2.4 * kick + heat * 3 * (1 - kick)), x: Math.round((0.7 + heat * 1.8) * Math.sin(at * 62) * 2) / 2, needle: 0.12 + heat * 0.78 + 0.05 * Math.sin(at * 50), lids: heat > 0.55 ? [0, 0] : [3, 3], isSmall: heat > 0.55, eye: { x: Math.round(2 * Math.cos(at * 22)), y: Math.round(2 * Math.sin(at * 22)) }, lid: this.jolt < 0.08 ? 3 : 1 });
      } else if (at < TIMES.quiet) {
        const isIn = TIMES.cough.some((cough) => at >= cough && at < cough + 0.1);
        Object.assign(pose, { stretch: isIn ? -3 : 2, lids: isIn ? [4, 4] : [1, 1], needle: 0.7, lid: isIn ? 3 : 0 });
      } else if (at < TIMES.open) Object.assign(pose, { stretch: at > TIMES.open - 0.08 ? -2 : 0, needle: 0.5 - (at - TIMES.quiet), lids: at > TIMES.screw + 0.06 ? [0, 0] : [0, 2], eye: { x: at > TIMES.screw ? 2 : -2, y: at > TIMES.screw ? 1 : 0 } });
      else Object.assign(pose, { stretch: at < TIMES.open + 0.12 ? 4 : at < TIMES.land ? 1 : this.jolt < 0.1 ? -1 : 0, isOpen: true, isSmall: false, lids: this.isNew ? [0, 0] : at > TIMES.land ? [1, 1] : [0, 0], eye: { x: 0, y: 2 } });
      pose.hands = at < TIMES.swing ? 'up' : at < TIMES.gulp ? 'over' : at < TIMES.open ? 'belly' : this.isNew ? 'cheer' : 'hang';
      return pose;
    }

    // ---- drawing, from the back to the front
    draw() {
      const { painter } = this;
      const { pose } = this;
      painter.stamp(this.vault, 0, -CEILING_HEIGHT);
      this.drawShelves();
      this.drawCrate();
      const light = this.lightShare;
      if (light > 0) painter.faded(light, () => painter.stamp(beams[wantsLessMotion.matches ? 0 : Math.floor(this.time * 9) % BEAM_TURNS], GULP.x - BEAM_SIZE / 2, 50 - BEAM_SIZE / 2));
      this.drawKing();
      this.drawBellows();
      this.drawGulp(pose);
      this.drawIda();
      this.drawPets();
      if (this.result) this.drawResult();
      painter.stamp(this.benches[Number(isPhoneUpright.matches)], 0, BENCH_TOP - 1);
      this.drawSparks();
      this.drawFlights();
    }

    get lightShare() {
      if (!this.result || !(this.result.id || this.result.isGreat)) return 0;
      if (this.phase !== 'run') return 0.75;
      return Math.min(1, (this.runTime - TIMES.open) * 8) * 0.95;
    }

    drawShelves() {
      const { painter } = this;
      const made = Object.keys(workshop.made).slice(-SHELVES.length).reverse();
      const isOnItsWay = Boolean(this.result?.id) || this.flights.some(({ isArrival, scale }) => isArrival && scale[0] === 2);
      made.forEach((id, i) => {
        if (i === 0 && isOnItsWay) return;
        const layer = drawingOf(id);
        painter.stamp(layer, SHELVES[i].x + 11 - layer.width / 2, SHELVES[i].y + 18 - layer.height);
      });
    }

    drawCrate() {
      const { painter } = this;
      if (workshop.hasGreatLump) {
        const isAway = this.result?.isGreat || this.flights.some(({ layer }) => layer === greatLump);
        if (!isAway) drawGreatLump(painter, HOME.x, HOME.y, { isBlinking: this.time % 4.7 < 0.16, look: this.phase === 'run' ? -1 : 0, isFlat: !wantsLessMotion.matches && this.time % 2.6 < 1.3 });
        painter.stamp(crate, CRATE.x, CRATE.y - 13);
        return;
      }
      const count = Math.max(0, workshop.lumps - Number(Boolean(this.result) && !this.result.id));
      for (let i = 0; i < Math.min(count, 9); i += 1) {
        const row = i < 4 ? 0 : i < 7 ? 1 : 2;
        const place = i - [0, 4, 7][row];
        painter.stamp(smallLump, CRATE.x + 1 + row * 2.6 + place * 5.4, CRATE.y - 18 - row * 4);
      }
      painter.stamp(crate, CRATE.x, CRATE.y - 13);
    }

    drawKing() {
      const { painter, runTime: at, phase } = this;
      const isRunning = phase === 'run';
      const calm = wantsLessMotion.matches;
      const pulled = !isRunning ? 0 : at < 0.1 ? smooth(at / 0.1) : at < TIMES.shake ? 1 : 1 - smooth(shareOf(at, TIMES.shake, 0.4));
      const angle = ((LEVER.up + (LEVER.down - LEVER.up) * pulled) * Math.PI) / 180;
      const knob = { x: LEVER.x + LEVER.length * Math.cos(angle), y: LEVER.y + LEVER.length * Math.sin(angle) };
      const hasNews = Boolean(this.result);
      const isGlad = hasNews && Boolean(this.result.id || this.result.isGreat);
      const isScared = isRunning && at > TIMES.shake && at < TIMES.open;
      const hands = isGlad ? [[13, 14], [35, 14]] : hasNews ? [[15, 34], [33, 34]] : isScared ? [[14, 24], [34, 24]] : [[14, 41], [Math.round(24 + knob.x - KING.x), Math.round(SPRITE.footY + knob.y - KING.y)]];
      const sprite = actingKing(this.game.levels.gold, { hands, eyesClosed: this.time % 5.1 < BLINK_LENGTH || (isRunning && at > TIMES.quiet && at < TIMES.open), mouthOpen: isGlad || (isRunning && at > TIMES.whistle && at < TIMES.quiet) });
      const hop = isGlad && !calm && isRunning ? 4 * Math.abs(Math.sin((at - TIMES.open) * 8)) : 0;
      const tremble = isScared && !calm ? Math.round(Math.sin(at * 50)) * 0.4 : 0;
      drawShadow(painter, KING.x, KING.y, 11, 0.25);
      stampLeaning(painter, sprite, KING.x + tremble, KING.y, { lift: hop, sink: calm ? 0 : 0.3 * (1 - Math.cos(this.time * 2.2)), lean: pulled * -1 });
      painter.stamp(leverBase, LEVER.x - 6, LEVER.y - 1);
      for (let i = 0; i <= 12; i += 1) painter.rect(LEVER.x + ((knob.x - LEVER.x) * i) / 12 - 1.5, LEVER.y + ((knob.y - LEVER.y) * i) / 12 - 1.5, 4, 4, OUTLINE);
      for (let i = 0; i <= 12; i += 1) painter.rect(LEVER.x + ((knob.x - LEVER.x) * i) / 12 - 0.5, LEVER.y + ((knob.y - LEVER.y) * i) / 12 - 0.5, 2, 2, P.stone[i % 3 ? 3 : 4]);
      painter.rect(knob.x - 2.5, knob.y - 3.5, 6, 6, OUTLINE);
      painter.rect(knob.x - 1.5, knob.y - 2.5, 4, 4, P.red[2]);
      painter.rect(knob.x - 1.5, knob.y - 2.5, 2, 2, P.red[4]);
    }

    get pumped() {
      const { runTime: at, phase } = this;
      if (phase !== 'run' || wantsLessMotion.matches || at < TIMES.shake || at > TIMES.cough[0]) return { press: 0, lift: 0 };
      const next = shakeTimes.findIndex((moment) => moment > at);
      const [from, to] = next < 0 ? [shakeAt(SHAKES - 1), TIMES.cough[0]] : [next === 0 ? TIMES.shake : shakeAt(next - 1), shakeAt(next)];
      const share = clamp((at - from) / Math.max(0.03, to - from), 0, 1);
      return { press: share < 0.3 ? 3 : share < 0.5 ? 1 : 0, lift: 6 * arch(share) };
    }

    drawBellows() {
      const { painter } = this;
      const { press } = this.pumped;
      painter.rect(112, 75, 18, 4, OUTLINE);
      painter.rect(112, 76, 18, 2, P.stone[2]);
      [114, 118, 122, 126].forEach((x) => painter.rect(x, 76, 1, 2, P.stone[4]));
      drawShadow(painter, IDA.x, IDA.bellows + 1, 15, 0.25);
      painter.stamp(bellows[press], IDA.x - 14, IDA.bellows - 16);
    }

    drawIda() {
      const { painter, runTime: at, phase, time } = this;
      const { press, lift } = this.pumped;
      const calm = wantsLessMotion.matches;
      const y = IDA.bellows - 13 + press * 3;
      const isBlinking = time % 3.9 < BLINK_LENGTH;
      const isSpeaking = time < this.speaksUntil && Math.floor(time * 9) % 2 === 0;
      const isJumping = phase === 'run' && at > TIMES.shake && at < TIMES.cough[0];
      let pose = null;
      if (phase === 'run' && at >= TIMES.cough[0] && at < TIMES.open) pose = { hands: [[17, 31], [31, 31]], eyesClosed: at > TIMES.quiet };
      else if (isJumping) pose = { hands: [[13, 22], [35, 22]], mouthOpen: true, smiling: true };
      else if (this.result) pose = this.result.id || this.result.isGreat ? { hands: [[12, 18], [36, 18]], mouthOpen: isSpeaking, smiling: true, eyesClosed: isBlinking } : { hands: [[12, 34], [36, 34]], eyesClosed: isBlinking, mouthOpen: isSpeaking };
      const hop = this.result?.id && phase === 'run' && !calm ? 5 * Math.abs(Math.sin((at - TIMES.open) * 9)) : 0;
      const breath = calm ? 0 : 0.3 * (1 - Math.cos(time * 2.4));
      const sprite = pose ? actingPerson(ida.look, pose, true) : personSprite(ida.look, { ...STANDING, eyesClosed: isBlinking, mouthOpen: isSpeaking }, true, 1);
      stampLeaning(painter, sprite, IDA.x, y, { lift: (calm ? 0 : lift) + hop, sink: breath });
    }

    drawGulp(pose) {
      const { painter, runTime: at, phase } = this;
      const { stretch, x: shift } = pose;
      const x = GULP.x + shift;
      const body = clamp(stretch, ...STRETCH);
      const top = BASE - GULP.height - body;
      drawShadow(painter, GULP.x, GULP.floor + 1, 27, 0.3);
      // the chimney and its lid
      painter.stamp(chimney, x + 14, top - 12);
      painter.stamp(lids[pose.lid], x + 12, top - 21 - (pose.lid === 3 ? 1 : 0));
      // the funnel on his head, and what falls into it
      painter.stamp(hopperBack, x - 16, top - 12);
      if (phase === 'run' && at >= TIMES.drop && at < TIMES.gulp && !wantsLessMotion.matches) {
        const share = shareOf(at, TIMES.drop, TIMES.gulp - TIMES.drop - 0.06);
        painter.within(x - 20, -CEILING_HEIGHT, 40, top + 3 + CEILING_HEIGHT, () => this.pair.forEach((id, i) => {
          const layer = drawingOf(id);
          painter.stamp(layer, x + (i ? 1 : -1) * (HANDS.over.x - 9 * smooth(share)) - layer.width / 2, HANDS.over.y - 3 - layer.height + 28 * share * share);
        }));
      }
      painter.stamp(barrelOf(body), x - 36, BASE - 58);
      painter.stamp(hopperFront, x - 16, top - 9);
      // the face
      const lookX = Math.round(clamp(pose.eye.x, -2, 2));
      const lookY = Math.round(clamp(pose.eye.y, -2, 2));
      const eyeY = BASE + EYES.y - Math.round(body * 0.8);
      [-1, 1].forEach((side, i) => painter.stamp(eyeOf(pose.lids[i], lookX, lookY, pose.isSmall), x + side * EYES.side - 8, eyeY - 8));
      painter.stamp(dialFace, x - 6, eyeY - 4);
      const needle = Math.PI * (1.15 - 1.3 * clamp(pose.needle, 0, 1.05));
      for (let i = 0; i <= 4; i += 1) painter.rect(x + 0.2 + Math.cos(needle) * i * 0.9, eyeY + 2.2 - Math.sin(needle) * i * 0.9, 1, 1, i < 4 ? P.red[2] : P.red[1]);
      // the door
      const doorY = BASE + DOOR.y - Math.round(body * 0.3);
      if (pose.isOpen) {

        painter.stamp(doorRing, x - 15, doorY - 15);
        painter.stamp(doorHole, x - 14, doorY - 14);
        painter.stamp(openDoor, x + 11, doorY - 15);
      } else {
        painter.stamp(doorHole, x - 14, doorY - 14);
        if (pose.isWhirling) {
          painter.stamp(whirls[Math.floor(at * 16) % whirls.length], x - 14, doorY - 14);
          this.pair.forEach((id, i) => {
            const layer = drawingOf(id);
            const turn = at * 11 + i * Math.PI;
            painter.within(x - 9, doorY - 9, 19, 19, () => painter.stamp(layer, x + 5 * Math.cos(turn) - layer.width / 2, doorY + 5 * Math.sin(turn) - layer.height / 2));
          });
        } else if (phase !== 'run') this.drawInside(x, doorY);
        painter.stamp(glassShine, x - 14, doorY - 14);
        painter.stamp(doorRing, x - 15, doorY - 15);
      }
      this.drawArms(pose, x, body);
    }

    // Between the turns a small smile can be seen behind the glass. When he is full, he sleeps.
    drawInside(x, y) {
      const { painter } = this;
      const isFull = workshop.triesLeft === 0;
      if (isFull) {
        painter.rect(x - 3, y + 2, 6, 1, P.purple[3]);
        const share = (this.time * 0.5) % 1;
        if (!wantsLessMotion.matches) painter.faded(arch(share), () => { painter.rect(x + 20 + share * 5, 20 - share * 14, 4, 1, '#ffffff'); painter.rect(x + 22 + share * 5, 21 - share * 14, 1, 1, '#ffffff'); painter.rect(x + 21 + share * 5, 22 - share * 14, 1, 1, '#ffffff'); painter.rect(x + 20 + share * 5, 23 - share * 14, 4, 1, '#ffffff'); });
        return;
      }
      const isHungry = this.held.every(Boolean);
      [[-6, 0], [-5, 2], [-4, 3]].forEach(([side, down]) => [side, -side - 1].forEach((across) => painter.rect(x + across, y + down, 1, 2, P.gold[3])));
      painter.rect(x - 3, y + 5, 6, 1, P.gold[3]);
      if (isHungry) painter.rect(x - 3, y + 3, 6, 2, P.red[2]);
    }

    drawArms(pose, x, stretch) {
      const { painter, runTime: at, phase, time } = this;
      const calm = wantsLessMotion.matches;
      [-1, 1].forEach((side, i) => {
        let hand = HANDS.rest;
        if (pose.hands) hand = HANDS[pose.hands];
        else {
          const share = smooth(this.reach[i]);
          const wave = calm || workshop.triesLeft === 0 ? 0 : Math.sin(time * 3 + i * 1.4);
          const rest = workshop.triesLeft === 0 ? HANDS.hang : { x: HANDS.rest.x + wave * 0.8, y: HANDS.rest.y + wave * 1.5 };
          hand = { x: rest.x + (HANDS.up.x - rest.x) * share, y: rest.y + (HANDS.up.y - rest.y) * share };
        }
        if (phase === 'run' && !calm) {
          const blend = (from, to, start, length) => { const share = smooth(shareOf(at, start, length)); return { x: from.x + (to.x - from.x) * share, y: from.y + (to.y - from.y) * share - 6 * arch(share) }; };
          if (at < TIMES.swing) hand = blend(HANDS.up, { x: HANDS.up.x + 1, y: HANDS.up.y + 5 }, 0.08, 0.18);
          else if (at < TIMES.drop) hand = blend({ x: HANDS.up.x + 1, y: HANDS.up.y + 5 }, HANDS.over, TIMES.swing, TIMES.drop - TIMES.swing);
          else if (at < TIMES.shake) hand = blend(HANDS.over, HANDS.belly, TIMES.drop + 0.12, 0.26);
          else if (at >= TIMES.open) hand = blend(HANDS.belly, this.isNew ? HANDS.cheer : HANDS.hang, TIMES.open, 0.16);
        } else if (pose.hands === 'cheer' && !calm) hand = { x: hand.x, y: hand.y + 1.5 * Math.sin(time * 6 + i) };
        const end = { x: x + side * hand.x, y: hand.y - stretch * 0.4 };
        const start = { x: x + side * SHOULDER.x, y: SHOULDER.y - stretch * 0.5 };
        const [acrossX, acrossY] = [end.x - start.x, end.y - start.y];
        const far = Math.hypot(acrossX, acrossY) || 1;
        const bend = Math.sqrt(Math.max(0, 23 ** 2 - (Math.min(far, 46) / 2) ** 2));
        const outward = Math.sign(side * -acrossY) || 1;
        const elbow = { x: (start.x + end.x) / 2 + (-acrossY / far) * bend * side * outward * side, y: (start.y + end.y) / 2 + (acrossX / far) * bend * outward * side * side };
        if (Math.sign(elbow.x - (start.x + end.x) / 2) !== side) { elbow.x = start.x + end.x - elbow.x; elbow.y = start.y + end.y - elbow.y; }
        const dots = this.armDots;
        for (let step = 0; step <= 26; step += 1) {
          const share = step / 26;
          dots[step][0] = (1 - share) ** 2 * start.x + 2 * share * (1 - share) * elbow.x + share ** 2 * end.x;
          dots[step][1] = (1 - share) ** 2 * start.y + 2 * share * (1 - share) * elbow.y + share ** 2 * end.y;
        }
        dots.forEach(([left, top]) => painter.rect(left - 2, top - 2, 5, 5, OUTLINE));
        dots.forEach(([left, top], step) => painter.rect(left - 1, top - 1, 3, 3, P.stone[step % 3 ? 3 : 1]));
        painter.rect(start.x - 3, start.y - 3, 7, 7, OUTLINE);
        painter.rect(start.x - 2, start.y - 2, 5, 5, P.gold[2]);
        painter.rect(start.x - 2, start.y - 2, 3, 2, P.gold[4]);
        const isHolding = (phase === 'run' && at < TIMES.drop) || (phase !== 'run' && this.reach[i] > 0.6 && this.held[i]);
        const id = phase === 'run' ? (at < TIMES.drop && !calm ? this.pair[i] : null) : this.held[i];
        if (id && !this.flights.some((flight) => flight.hand === i)) {
          const layer = drawingOf(id);
          painter.stamp(layer, end.x - layer.width / 2, end.y - 2 - layer.height);
        }
        painter.stamp(claws[Number(Boolean(isHolding) || pose.hands === 'belly')], end.x - 6, end.y - 5);
      });
    }

    // The new thing flies out of the door, turns large and lands on the floor before him.
    drawResult() {
      const { painter, result, runTime: at, phase, time } = this;
      const calm = wantsLessMotion.matches;
      const layer = result.isGreat && phase !== 'run' ? greatLump : result.layer;
      const share = phase === 'run' && !calm ? shareOf(at, TIMES.open, TIMES.land - TIMES.open) : 1;
      const scale = Math.round(ROOM_SCALE * (1 + smooth(Math.min(1, share * 1.6))));
      const [wide, high] = [(layer.width * scale) / ROOM_SCALE, (layer.height * scale) / ROOM_SCALE];
      const lift = share < 1 ? 26 * 4 * share * (1 - share) + (1 - share) * 12 : calm || !result.id ? 0 : 2 * Math.abs(Math.sin(time * 3.2));
      if (share === 1) drawShadow(painter, SHOW.x, SHOW.y, Math.round(wide / 2), 0.35);
      painter.stamp(layer, SHOW.x - wide / 2, SHOW.y - high - lift, scale);
      if (result.isGreat && phase !== 'run') {
        const top = SHOW.y - high - lift;
        [-10, 4].forEach((side) => { painter.rect(SHOW.x + side, top + 12, 8, 8, '#ffffff'); painter.rect(SHOW.x + side + 2, top + 14, 4, 4, OUTLINE); });
        painter.rect(SHOW.x - 5, top + 23, 10, 2, OUTLINE);
      }
      if (!result.id && !calm && !result.isGreat) { // it is warm: two wisps
        [-6, 5].forEach((side, i) => { const rise = (time * 0.6 + i * 0.5) % 1; painter.faded(0.6 * arch(rise), () => [0, 1, 2].forEach((row) => painter.rect(SHOW.x + side + (row % 2), SHOW.y - high - 3 - rise * 9 - row * 2, 1, 2, '#ffffff'))); });
      }
      if (result.id && share === 1 && !calm) {
        for (let i = 0; i < 4; i += 1) {
          const age = (time * 0.8 + i / 4) % 1;
          drawStar(painter, SHOW.x + (noiseAt(i, Math.floor(time * 0.8 + i / 4)) - 0.5) * 54, SHOW.y - 34 + (noiseAt(Math.floor(time * 0.8 + i / 4), i, 3) - 0.5) * 44, age);
        }
      }
    }

    drawFlights() {
      const { painter } = this;
      this.flights.forEach(({ layer, from, to, time, seconds, scale: [first, last] }) => {
        const share = smooth(clamp(time / seconds, 0, 1));
        const size = Math.round(ROOM_SCALE * (first + (last - first) * share));
        const x = from.x + (to.x - from.x) * share;
        const y = from.y + (to.y - from.y) * share - 12 * arch(share);
        painter.stamp(layer, x - (layer.width * size) / ROOM_SCALE / 2, y - (layer.height * size) / ROOM_SCALE, size);
      });
    }

    // The chick and the small dinosaur live here. They hop up and down before the machine and hide when it shakes.
    drawPets() {
      const { painter, time, phase } = this;
      if (phase === 'run' || this.result) return;
      ['chick', 'dino'].filter((id) => id in workshop.made).forEach((id, i) => {
        const layer = drawingOf(id);
        const calm = wantsLessMotion.matches;
        const way = calm ? 0.12 + i * 0.26 : (time * 0.045 + i * 0.5) % 1;
        const isBack = way > 0.5;
        const walked = isBack ? 2 - way * 2 : way * 2;
        const steps = walked * 13;
        const isStill = calm || Math.floor(steps) % 4 === 3;
        const x = 70 + (isStill ? Math.floor(steps) : Math.floor(steps) + smooth(steps % 1)) * 3.6;
        const y = 82 + i;
        drawShadow(painter, x, y, Math.round(layer.width / 3), 0.25);
        painter.stamp(isBack ? mirroredOf(layer) : layer, x - layer.width / 2, y + 1 - layer.height - (isStill ? 0 : 3 * arch(steps % 1)));
      });
    }
  }

  // ---- the book of inventions: what is missing is only a shadow
  class InventionBook extends KingdomWindow {
    constructor(place) {
      super({ id: 'invention-book', title: 'Book of inventions', className: 'invention-book' });
      this.place = place;
      this.grid = document.createElement('div');
      this.grid.className = 'book-things';
      this.body.append(this.grid);
      this.foot.setAttribute('aria-live', 'polite');
      this.buttons = Object.keys(INVENTIONS).map((id) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'book-thing';
        button.addEventListener('click', () => { this.select(id); sound.play('button', { volume: 0.3 }); });
        this.grid.append(button);
        return [id, button];
      });
      this.onOpen = () => this.fill();
    }

    fill() {
      const { made, idea } = workshop;
      this.title.textContent = `Book of inventions: ${Object.keys(made).length} of ${Object.keys(INVENTIONS).length}`;
      this.buttons.forEach(([id, button]) => {
        const isMade = id in made;
        writeInto(button, imageOf(isMade ? drawingOf(id) : silhouetteOf(id), 'thing-picture'));
        button.classList.toggle('is-made', isMade);
        button.classList.toggle('is-idea', !isMade && id === idea);
        button.setAttribute('aria-label', isMade ? INVENTIONS[id].name : id === idea ? 'Missing. The idea of today' : 'Missing');
      });
      this.select(idea && !(idea in made) ? idea : Object.keys(made).at(-1) ?? null);
    }

    select(id) {
      this.buttons.forEach(([other, button]) => button.setAttribute('aria-pressed', String(other === id)));
      const line = (tag, className, text) => {
        const element = document.createElement(tag);
        element.className = className;
        element.textContent = text;
        return element;
      };
      const isMade = id in workshop.made;
      if (!id || !isMade) {
        const isIdea = Boolean(id) && id === workshop.idea;
        this.foot.replaceChildren(line('b', 'book-name', isIdea ? 'The idea of today' : 'Not invented yet'), line('p', 'book-words', isIdea || !id ? workshop.hintText : 'Gulp knows how, but his mouth is full.'));
        return;
      }
      const { of: parts, name, joke, does } = INVENTIONS[id];
      this.foot.replaceChildren(line('b', 'book-name', name), line('p', 'book-words', joke), line('p', 'book-recipe', `${parts.map((one) => know(one).name).join(' + ')}. Day ${workshop.made[id]}.${does ? ` ${does}` : ''}`));
    }
  }

  ROOMS.workshop = WorkshopPlace;
  kingdom.add('workshop', workshop);
}
