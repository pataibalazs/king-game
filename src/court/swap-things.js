// What can hang on the hook beside the throne in "The long swap" (court/swap.js). The letters are colours, see INK in court/swap-looks.js.
//   name     so it is called when somebody speaks of "the ..."
//   sound    what one hears when it arrives on the hook
//   rows     how it looks. A second drawing in "turns" lets it move: the horse walks, the cheese blinks, the door opens a little
const SWAP_THINGS = {
  button: { name: 'button', sound: 'coin1', rows: [
    '..ccccc..', '.cbbbbbb.', 'cbbbbbbbB', 'cbbkbkbbB', 'cbbbbbbbB', 'cbbkbkbbB', 'cbbbbbbbB', '.bBBBBBB.', '..BBBBB..'] },
  sock: { name: 'warm sock', sound: 'pillow', rows: [
    '.WWWWWw...', '.wwwwwv...', '.rrrrrR...', '.WWWWWw...', '.rrrrrR...', '.WWWWWw...', '.rrrrrR...', '.rrrrrrR..', '.rrrrrrrR.', '.WrrrrrrWw', '.WWrrrrrWW', '..WrrrrrWw'] },
  pickle: { name: 'old pickle', sound: 'bubble', rows: [
    '.SSSSSSSs.', '..ccccccb.', '.cWccccccb', '.cWllccLcb', '.cWlzcLlcb', '.cclzcLzcb', '.cWlzcLzcb', '.cWlzcLzcb', '.cclzcLzcb', '.cWlzczzcb', '.bccccccbb', '..bbbbbbb.'] },
  cheese: { name: 'living cheese', sound: 'giggle', rows: [
    '.........yyyy..', '......yyyYYYyy.', '...yyyYYYYYYYyy', '.yyYYYYYYYYYYYg', 'yyyyyyyyyyyyyyg', 'YYYkWYYYkWYYYyg', 'YggkkYYYkkYYggg', 'YggYYYYYYYYYggg', 'YYYYkkkkkYYYYyg', 'YYggYkrkYYYgYyg', 'ggggggggggggggG', '...n.....n.....', '..nn....nn.....'],
  turns: ['.........yyyy..', '......yyyYYYyy.', '...yyyYYYYYYYyy', '.yyYYYYYYYYYYYg', 'yyyyyyyyyyyyyyg', 'YYYYYYYYYYYYYyg', 'YggkkYYYkkYYggg', 'YggYYYYYYYYYggg', 'YYYYYYYYYYYYYyg', 'YYggkkkkYYYgYyg', 'ggggggggggggggG', '...n.....n.....', '...nn....nn....'] },
  umbrella: { name: 'good umbrella', sound: 'whoosh', rows: [
    '........n........', '.....ccbbbbb.....', '...bbcbbrbbbBB...', '..bcccbrrrbbBBB..', '.bcccbbrrrbbbBBB.', '.bccbbrrrrrbbbBB.', 'bccbbbrrrrrbbbbBB', 'bc.bbbrrrrrbbb.BB', 'b...b...n...b...B', '........n........', '........n........', '........n........', '.....n..n........', '.....n..n........', '......nn.........'] },
  goose: { name: 'goose that counts', sound: 'goose-ask', rows: [
    '.....WWWW.....', '....WWWWWW....', '....WWkWWoo...', '....WWWWWooO..', '.....WWW......', '.....WWW......', '.WW..WWWW.....', '.WWWWWWWWWW...', '..WWwwvWWWWW..', 'NnNnNnNnNnNnNn', 'nNnNnNnNnNnNnm', '.NnNnNnNnNnNm.', '..mmmmmmmmmm..'],
  turns: [
    '.....WWWW..o..', '....WWWWWWoo..', '....WWkWWR....', '....WWWWWooO..', '.....WWW..oo..', '.....WWW......', '.WW..WWWW.....', '.WWWWWWWWWW...', '..WWwwvWWWWW..', 'NnNnNnNnNnNnNn', 'nNnNnNnNnNnNnm', '.NnNnNnNnNnNm.', '..mmmmmmmmmm..'] },
  door: { name: 'door without a house', sound: 'log1', rows: [
    'mmmmmmmmmmm', 'mrrrrrrrrRM', 'mrRRRRRRrRM', 'mrRyyyyRrRM', 'mrRyYyyRrRM', 'mrRyyyyRrRM', 'mrRRRRRRrRM', 'mrrrrrrrrRM', 'mrRRRRRRYRM', 'mrRrrrrRyRM', 'mrRrrrrRrRM', 'mrRrrrrRrRM', 'mrRRRRRRrRM', 'mrrrrrrrrRM', 'NNNNNNNNNNN'],
  turns: ['mmmmmmmmmmm', 'mrrrrrrRjJM', 'mrRRRRrRjJM', 'mrRyyyrRjJM', 'mrRyYyrRjJM', 'mrRyyyrRjWM', 'mrRRRRrRjJM', 'mrrrrrrRjJM', 'mrRRRRYRjJM', 'mrRrrryRjJM', 'mrRrrrrRjJM', 'mrRrrrrRjJM', 'mrRRRRrRjJM', 'mrrrrrrRjJM', 'NNNNNNNNNNN'] },
  echo: { name: 'echo in a jar', sound: 'whoosh', rows: [
    '...nnnnn...', '...NNNNm...', '..cccccccb.', '.cWcccccccb', '.cWcdccdccb', '.ccdccdcccb', '.cWdcdccdcb', '.ccdcdcdccb', '.cWdcdccdcb', '.ccdccdcccb', '.cWcdccdccb', '.bccccccccb', '..bbbbbbbb.'],
  turns: [
    '...nnnnn...', '...NNNNm...', '..cccccccb.', '.cWcccccccb', '.cWcccdccdb', '.ccccdccdcb', '.cWccdcdccb', '.ccccdcdcdb', '.cWccdcdccb', '.ccccdccdcb', '.cWcccdccdb', '.bccccccccb', '..bbbbbbbb.'] },
  halfboat: { name: 'front half of a boat', sound: 'splash', rows: [
    '.....W..........', '.....WWW........', '.....WWWWW......', '.....WWWWWW.....', '.....n........nN', 'n....n.......nNN', '.n...n.....nnNm.', 'nnnnnnnnnnnnNm..', '.NNNNNNNNNWkm...', 'NNNNNNNNNNkkm...', '.rrrrrrrrrrm....', 'RRRRRRRRRm......', '.mmmmmmmm.......'] },
  backboat: { name: 'back half of a boat', sound: 'splash', rows: [
    'rrrr...........', 'rrrrr..........', 'nn.............', 'NNn...........n', '.NNn....nnn..n.', '.mNNnnnnNNnnnn.', '.mNNNNNNmmNNNNn', 'MMNNNNNNmmNNNN.', 'MMrrrrrrrrrrrrr', 'MM.RRRRRRRRRRR.', 'MM..mmmmmmmmmmm', '.M.............'] },
  violin: { name: 'violin', sound: 'lute', rows: [
    '....MM...', '...MMM...', '....M....', '...MMM...', '....M....', '....M....', '..nnMnn..', '.noNMNNm.', '.nNNMNNm.', '..nNMNm..', '..NkMkm..', '.nNkMkNm.', 'noNNMNNNm', 'nNNWWWNNm', 'nNNNkNNNm', '.nNNkNNm.', '..mmmmm..'] },
  tooth: { name: 'dragon tooth', sound: 'growl', rows: [
    '..RRRRR..', '.RrrrrrR.', '.FFFFFFf.', '.WFFFFfA.', '.WFFFFfA.', '.WFFFffA.', '.WFFFffA.', '..WFFfA..', '..WFFfA..', '..WFfA...', '...FfA...', '...FA....', '....A....'] },
  cloud: { name: 'cloud on a string', sound: 'icewind', rows: [
    '......WWWW.......', '....WWWWWWW.WW...', '...WWWWWWWWWWWW..', '.WWWWWWWWWWWWWWW.', 'WWWWWWWWWWWWWWWWw', 'WWWWWkWWWkWWWWWww', '.WwWWWkkkWWWWWww.', '..wwwwwwwwwwwww..', '...vvwwvvvwwvv...'] },
  map: { name: 'map of your cellar', sound: 'paper', rows: [
    'FFFFfFFFFfFFFFF', 'FnnnfFFFFfFrFrF', 'FnFnnnnFFfFFrFF', 'FnnnfFFnFfFrFrF', 'FFFFfFFnnnFFFFF', 'FbbFfnnnFfFnFFF', 'FbbFfnFFFfnnnFF', 'FFFFfnnnnnnFnFF', 'FzzFfFFFFfnnnFF', 'fffAfffffAfffff'] },
  horse: { name: 'horse that walks backwards', sound: 'gallop', rows: [
    '...N.M...........', '..NNNMM..........', '.NNkNNMM.........', 'NNNNNNMM.....MM..', 'mNNNNNNMnnNNNNMM.', '...NNNrrrrNNNN.MM', '...NNNrRRrNNNm..M', '...NNNrrrrNNNm..M', '....NNNNNNNNm....', '....Nm.Nm.NmNm...', '....Nm.Nm.NmNm...', '...Nm..Nm.Nm.Nm..', '...MM..MM.MM.MM..'],
  turns: [
    '...N.M...........', '..NNNMM..........', '.NNkNNMM.........', 'NNNNNNMM.....MM..', 'mNNNNNNMnnNNNNMM.', '...NNNrrrrNNNNM.M', '...NNNrRRrNNNm.MM', '...NNNrrrrNNNm...', '....NNNNNNNNm....', '....NmNm..NmNm...', '....NmNm..NmNm...', '....Nm.Nm.Nm.Nm..', '....MM.MM..MM.MM.'] },
  bell: { name: 'honest bell', sound: 'bell', rows: [
    '....gGg....', '....yyg....', '...yYyyg...', '..yYyyyyg..', '..yYyyyyg..', '..yYyyyyg..', '..yYyyyyg..', '.yYyyyyyyg.', 'yYyyyyyyyyg', 'gggggggggGG', '....GGG....', '....GG.....'] },
  title: { name: 'title of a baron', sound: 'seal', rows: [
    'nFFFFFFFFFFFn', 'NFFFgFgFgFFFN', '.FFFyyyyyFFA.', '.FFFgygygFFA.', '.FFFFFFFFFFA.', '.FkkkkkkkkFA.', '.FFFFFFFFFFA.', '.FkkkkkFFFFA.', '.FFFFFFFrrFA.', '.FkkkFFrrRrA.', '.FFFFFFrRRrA.', 'NFFFFFFFrrFFN', 'nAAAAAArArAAn', '.......r..r..'] },
  hour: { name: 'spare hour', sound: 'gears', rows: [
    '....ggg....', '....g.g....', '....yyy....', '..yyyyyyg..', '.yWWWkWWWg.', 'yWWWWkooWWg', 'yWWWWkoooWg', 'yWWWWkkkkWg', 'ykWWWWWWWkg', 'yWWWWWWWWWg', 'yWWWWWWWWWg', '.yWWWkWWWg.', '..ggggggg..'] },
  key: { name: 'key to nothing', sound: 'coin2', rows: [
    '..yyyy..', '.yYggyg.', 'yYg..gyg', 'yYg..gyg', '.yYggyg.', '..yyyg..', '...yg...', '...yg...', '...yg...', '...yg...', '...yg...', '...yyyg.', '...yg...', '...yyyyg', '...gG...'] },
  egg: { name: 'golden egg', sound: 'shimmer', rows: [
    '...yyyy...', '..yYYyyy..', '.yYYYyyyy.', '.yYYyyyyg.', 'yYYyyyyyyg', 'yYyyyyyygg', 'yYyyyyyygg', 'yyyyyyyygg', '.yyyyyygg.', '.gyyyyggG.', '..gggggG..'] },
  portrait: { name: 'uncle in a frame', sound: 'hammer', rows: [
    'ygygygygygygy', 'gGGGGGGGGGGGg', 'yGTTTvvvTTTGy', 'gGTTvvvvvTTGg', 'yGTThhhhhTTGy', 'gGTkkhhhkkTGg', 'yGTTWkhWkTTGy', 'gGTThhHhhTTGg', 'yGTvvvvvvvTGy', 'gGTvThhhTvTGg', 'yGTTKKWKKTTGy', 'gGTKKKrKKKTGg', 'yGTKKKrKKKTGy', 'gGGGGGGGGGGGg', 'ygygygygygygy'] },
  boot: { name: 'boot of a giant', sound: 'boot', rows: [
    '..mmmmmmm......', '.mNNNNNNNm.....', '.MmmmmmmmM.....', '.mnNNNNNmM.....', '.mnNNyNNmM.....', '.mnNNNNNmM.....', '.mnNNyNNmM.....', '.mnNNNNNmM.....', '.mnNNyNNNmm....', '.mnNNNNNNNNmm..', '.mnNNNNNNNNNNm.', '.mNNNNNNNNNNNNm', '.mNNNNNNNNNNNNm', 'MMMMMMMMMMMMMMM', 'MMMM...MMMMMMM.'] },
  snowball: { name: 'old snowball', sound: 'bubble', rows: [
    '...WWWWW...', '..WWWWWWW..', '.WWWWWWWww.', 'WWWWWWWWwwc', 'WWWWWwWWwwc', 'WWWWWWWwwwc', 'WWwWWWWwwcc', 'WWWWWWwwwcc', '.WWWwwwwcc.', '..wwwwccc..', '...ccccc...'] },
  lantern: { name: 'lantern with moonlight', sound: 'shimmer', rows: [
    '...XXX...', '..X...X..', '..XXXXX..', '.XxxxxxX.', '.XbbccbX.', '.XbcWWcX.', '.XcWWccX.', '.XcWWbbX.', '.XcWWccX.', '.XbcWWcX.', '.XbbccbX.', '.XxxxxxX.', '..XXXXX..'] },
  cuckoo: { name: 'cuckoo without a clock', sound: 'gears', rows: [
    '......SS......', '.....SS.......', '......SS......', '.....SS.......', '......SS......', '...bbbb.......', '..bbkbbb......', 'oobbbbbbbb....', '.Obbbccbbbbb..', '...bWcccbbbBB.', '...bWWccbbB.BB', '....bWWbbB...B', '.....oo.......'],
  turns: [
    '......SS......', '.....SS.......', '......SS......', '.....SS.......', '......SS......', 'o..bbbb.......', '.o.bbkbb......', '.rbbbbbbbb....', '.obbbccbbbbb..', 'o..bWcccbbbBB.', '...bWWccbbB.BB', '....bWWbbB...B', '.....oo.......'] },
  secret: { name: 'sealed secret', sound: 'paper', rows: [
    'FFFFFFFFFFFFF', 'FAFFFFFFFFFAF', 'FFAFFFFFFFAFf', 'FFFAFFFFFAFFf', 'FFFFArrrAFFFf', 'FFFFrRrRrFFFf', 'FFFFrrRrrFFFf', 'FFFFFrrrFFFFf', 'FFFFFFFFFFFFf', 'fffffffffffff'] },
  wig: { name: 'wig of the judge', sound: 'pillow', rows: [
    '...WWWWWWW...', '..WWWWWWWWW..', '.WWwwWWWwwWW.', '.WWWWwwwWWWW.', 'WwwWwVVVwWwwW', 'WWWwVVVVVwWWW', 'WwwWVVVVVWwwW', 'WWWwVVVVVwWWW', 'WwwWVVVVVWwwW', 'WWWw.....wWWW', 'WwwW.....WwwW', '.WW.......WW.'] },
  medal: { name: 'medal for brave men', sound: 'armour', rows: [
    'rrrrWWbbbb', 'rrrrWWbbbb', '.rrrWWbbb.', '..rrWWbb..', '....WW....', '....yy....', '..yYyyyg..', '.yYyrryyg.', '.yyrrrryg.', '.yyrrrryg.', '.yyyrryyg.', '..yyyygg..', '...gggg...'] },

  // ---- with these it ends
  ship: { name: 'ship', sound: 'shipbell', rows: [
    '.........rrr.......', '.........nrrr......', '....WWWWWn.........', '...WWWWWWnWWW......', '...WWWWWWnWWWWW....', '...WWbbWWnWWWWWW...', '...WWbbWWnWWWWWWW..', '...WWWWWWnWWWWWWWW.', '....WWWWWn.........', 'nn.......n.......nn', 'NNN......n......nNN', '.NNnnnnnnnnnnnnnNN.', '.mNNyNNyNNyNNyNNNm.', '..mNNNNNNNNNNNNNm..', '...mrrrrrrrrrrrm...', '....mmmmmmmmmmm....'] },
  island: { name: 'island', sound: 'wave', rows: [
    '......lLl..lLl.....', '....lLlllLlLllLl...', '...Ll..lLnnll..lL..', '..Ll...lnNl.l...Ll.', '..l...l.nN..l....l.', '.......nNo.........', '.......nN..........', '......nN....r......', '......nN....rr.....', '....YyyNyyyyyYy....', '..YyyyyyyyyyyyyYy..', 'cWyyyyyyyyyyyyyyyWc', 'bcWccWWcccWWccccWcb', '.bbcccbbbccccbbccb.', '...BBbbbBBbbbbBB...'] },
  dragon: { name: 'little drawing of your dragon', sound: 'growl', rows: [
    '...........z..z....', '...........llll....', '..........lWkllll..', '..........llllllkl.', '.zz.......lllrrrr..', 'zLLz......LlLl.....', 'zLLLz....lLLl......', 'zLzLLz..llLLl......', '.zLzLLzllLLLl......', '..zLLLlllLLLl......', '...lllllllLLl......', 'z..lllllllLLlo.....', 'lz.lllllllLl.......', '.lllllz.ll.ll......', '...ooo..oo.oo......'] },
  tower: { name: 'tower of cheese', sound: 'moo', rows: [
    '.......rr......', '.......nrr.....', '.....yyyyy.....', '....yYYgYYg....', '....yYYYYYg....', '...rrrrrrrrr...', '...rRRrRRRrq...', '..yYYYYgYYYYg..', '..yYgYYYYYgYg..', '..yYYYYYYYYYg..', '.FFFFFFFFFFFFf.', '.FFkFFFFFFkFFf.', '.fffffffffffff.', 'oOooooOooooOooO', 'oooOooooOoooooO', 'OOOOOOOOOOOOOOO'] },
  house: { name: 'swap house', sound: 'build', rows: [
    '....MMM............', '....mNM...rr.......', '....mNM..rRRr......', '....mNM.rRRRRr.....', '...mNNMrRRRRRRr....', '..rrrrrRRRRRRRRr...', '.rRRRRRRRRRRRRRRr..', 'rrrrrrrrrrrrrrrrrr.', '.FFFFFFFFFFFFFFFf..', '.FkkkFbbbFFFkkkFf..', '.FkykFbYbFFFkykFf..', '.FkkkFbbbFFFkkkFf..', '.FFFFFbbbFlLlLlFf..', '.nnnnnbbbnnnnnnnm..', '.ooooobbbooooooOO..', 'zlzLzlzlLzlzlzLzlz.'] },
  star: { name: 'star in a bucket', sound: 'shimmer', rows: [
    '.......Y.......', '......yYy......', '......yYy......', 'yyyyyyYYYyyyyyy', '.yYYYYYYYYYYYy.', '..yYYkYYYkYYy..', '...yYYYYYYYy...', 'x...yYkkkYy...x', 'xx..yYYYYYy..xx', '.xSSSSSSSSSSSx.', '.xsssssssssssx.', '..xSsssssssxx..', '..xssssssssxx..', '...xssssssxx...', '...xxxxxxxxx...'] },
};
