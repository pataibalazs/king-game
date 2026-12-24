// Lays the rows of court/words/ over the requests, and shows on the two buttons what is at stake: small pictures of the goods with
// an arrow up or down, a double one when it is a lot. How much it is, the king has to guess. A liar's button shows what he promises.
const A_LOT = { gold: 8, bread: 8, wood: 8, people: 4, mood: 5 }; // in a hamlet
const PAID_GOODS = ['gold', 'bread', 'wood']; // without enough of them the king cannot say yes
const WITHOUT_ROW = { yes: 1, no: -2 }; // the mood after an answer that nobody has weighed

const SPOKEN_NUMBERS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
const SPOKEN_GOODS = { 'gold coins': 'gold', 'gold pieces': 'gold', gold: 'gold', coins: 'gold', loaves: 'bread', breads: 'bread', bread: 'bread', logs: 'wood', wood: 'wood', planks: 'wood', beams: 'wood', people: 'people' };
const SPOKEN_AMOUNT = new RegExp(`\\b(${SPOKEN_NUMBERS.slice(2).join('|')}|\\d+)((?: (?!of|or|and|for)[a-z]+)? )(${Object.keys(SPOKEN_GOODS).join('|')})\\b`, 'gi');
const SPOKEN_REACH = 2.5; // a number that is further away from the real one means something else

const courtScales = {
  rows: readWeights(COURT_TEXTS),

  // Somebody may have a row under another name than his own: "ben-the-carpenter#0" for a first visit.
  weigh(request, id = request?.id) {
    if (!request) return request;
    const row = this.rows.get(id);
    if (row) return Object.assign(request, this.layerOf(row, request));
    const hasPrice = [request.change, request.changeIfRefused].some((change) => Object.keys(change ?? {}).length > 0);
    if (!hasPrice || request.court) return request;
    const withMood = (change, mood) => ({ ...change, mood: change?.mood ?? mood });
    return Object.assign(request, { change: withMood(request.change, WITHOUT_ROW.yes), changeIfRefused: withMood(request.changeIfRefused, WITHOUT_ROW.no) });
  },

  // What stands under the words of a refused request stays: whoever comes back has other words then, see record() in stories.js.
  layerOf(row, request) {
    const { words, thanks, sorry } = row;
    const [yes, no] = [this.onTop(row.yes, request.change), this.onTop(row.no, request.changeIfRefused)];
    const promise = row.promise && { yes: this.onTop(row.promise.yes, request.change), no: this.onTop(row.promise.no, request.changeIfRefused) };
    return { court: { ...row, promise }, change: yes, changeIfRefused: no, words: words ?? request.words, thanks: thanks ?? request.thanks, sorry: sorry ?? request.sorry };
  },

  // A row with a "=" adds to what stands in the request, any other row takes its place.
  onTop({ isOnTop, ...change }, own) {
    return isOnTop ? { ...own, ...change } : change;
  },

  // The people of the stories are always the same objects, so they are weighed once.
  weighBook(book) {
    book.chapters.forEach((chapter) => this.weigh(chapter));
    book.regulars.filter(({ court: row }) => !row).forEach((regular) => this.weigh(regular));
  },

  // The jobs of the everyday villagers, before any of them comes.
  weighVillagers() {
    VILLAGER_REQUESTS.forEach((request) => this.weigh(request, `villager:${request.job}`));
  },

  // Everything grows with the kingdom, only who asks for one coin wants one coin.
  scaledFor(request, change) {
    return request.isExact ? { ...change } : court.scaled(change);
  },

  // What an answer moves in this kingdom.
  changeOf(request, accepted) {
    return this.scaledFor(request, accepted ? request.change : request.changeIfRefused);
  },

  // Many people name a number, and it has to be the one that moves: "five logs" are eight here, and fifty-six in a city.
  sized(text, request) {
    const { change = {}, changeIfRefused = {}, court: row } = request;
    const amountOf = (key) => Math.abs(row?.promise?.yes[key] ?? change?.[key] ?? changeIfRefused?.[key] ?? 0);
    return text.replace(SPOKEN_AMOUNT, (all, number, between, noun) => {
      const said = Number(number) || SPOKEN_NUMBERS.indexOf(number.toLowerCase());
      const real = amountOf(SPOKEN_GOODS[noun.toLowerCase()]);
      if (said < 2 || real === 0) return all;
      const isAboutIt = real <= said * SPOKEN_REACH && said <= real * SPOKEN_REACH;
      const wanted = (isAboutIt ? real : said) * court.size;
      const spoken = SPOKEN_NUMBERS[wanted] ?? String(wanted);
      return `${/[A-Z]/.test(number[0]) ? asSentence(spoken) : spoken}${between}${noun}`;
    });
  },

  // Which goods are missing for a yes, for example ['gold'].
  missingFor(request) {
    const change = this.changeOf(request, true);
    const promised = court.scaled(request.court?.promise?.yes);
    return PAID_GOODS.filter((key) => Math.min(change[key] ?? 0, promised[key] ?? 0) + stockBar.amountOf(key) < 0);
  },

  // [{ key, isGain, isMuch }] for one of the two buttons.
  stakesOf(request, accepted) {
    const promise = request.court?.promise?.[accepted ? 'yes' : 'no'];
    const change = (promise && Object.keys(promise).length > 0 ? promise : accepted ? request.change : request.changeIfRefused) ?? {};
    return STOCK_ITEMS.filter(({ key }) => change[key]).map(({ key, label }) => ({ key, label, isGain: change[key] > 0, isMuch: Math.abs(change[key]) >= A_LOT[key] }));
  },
};
courtScales.weighVillagers();

// ---- the pictures on the buttons
const ARROW = ['..x..', '.xxx.', 'xxxxx'];
const arrowPictures = new Map();
function arrowPicture(isGain, isMuch) {
  const name = `${isGain}${isMuch}`;
  if (!arrowPictures.has(name)) {
    const layer = new PixelLayer(7, isMuch ? 9 : 5);
    const rows = isGain ? ARROW : [...ARROW].reverse();
    const ramp = isGain ? PALETTE.green : PALETTE.red;
    layer.outlined((part) => {
      part.map(rows, { x: ramp[3] }, 1, 1);
      if (isMuch) part.map(rows, { x: ramp[2] }, 1, 5);
    }, isGain ? PALETTE.green[0] : PALETTE.red[0]);
    arrowPictures.set(name, pictureOf(layer));
  }
  return arrowPictures.get(name);
}

const stakesPicture = (stakes) => stakes.map(({ key, label, isGain, isMuch }) => (
  `<span class="stake ${isGain ? 'is-gain' : 'is-loss'}${isMuch ? ' is-much' : ''}">${iconPicture(key)}${arrowPicture(isGain, isMuch)}<span class="only-for-readers">, ${isGain ? 'more' : 'less'} ${label.toLowerCase()}</span></span>`)).join('');

// A button with long words or with three pictures gets smaller letters, so everything stays on one line.
const LETTERS_PER_STAKE = 4;
const LETTERS_THAT_FIT = 18;

// Called by the bubble whenever somebody asks. A yes that cannot be paid stays closed, and what is missing is marked.
function showStakes(answers, request) {
  const accept = answers.querySelector('.accept');
  const missing = courtScales.missingFor(request);
  accept.disabled = missing.length > 0;
  accept.title = missing.length > 0 ? `Not enough ${missing.join(' and ')}` : '';
  [[accept, true], [answers.querySelector('.refuse'), false]].forEach(([button, accepted]) => {
    const stakes = document.createElement('span');
    stakes.className = 'stakes';
    const list = courtScales.stakesOf(request, accepted);
    stakes.innerHTML = stakesPicture(list);
    const face = button.querySelector('.face');
    button.classList.toggle('is-tight', face.textContent.length + list.length * LETTERS_PER_STAKE >= LETTERS_THAT_FIT);
    face.append(stakes);
  });
  answers.querySelectorAll('.accept .stake').forEach((stake, i) => stake.classList.toggle('is-missing', missing.includes(courtScales.stakesOf(request, true)[i].key)));
}
