// Lays the rows of court/words/ over the requests, and shows on the two buttons what is at stake: small pictures of the goods with
// an arrow up or down, a double one when it is a lot. How much it is, the king has to guess. A liar's button shows what he promises.
const A_LOT = { gold: 50, bread: 8, wood: 8, people: 4 }; // in a hamlet
const MANY_SMILES = { share: 0.05, least: 3 }; // so much happiness is a lot, see stepFor() in realm-rules.js

const SPOKEN_NUMBERS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
const SPOKEN_TENS = { twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 };
const spokenNumber = (word) => Number(word) || SPOKEN_TENS[word] || SPOKEN_NUMBERS.indexOf(word);
const wordFor = (number) => SPOKEN_NUMBERS[number] ?? Object.keys(SPOKEN_TENS).find((word) => SPOKEN_TENS[word] === number) ?? String(number);
const SPOKEN_GOODS = { 'gold coins': 'gold', 'gold pieces': 'gold', gold: 'gold', coins: 'gold', loaves: 'bread', breads: 'bread', bread: 'bread', logs: 'wood', wood: 'wood', planks: 'wood', beams: 'wood', people: 'people' };
const SPOKEN_AMOUNT = new RegExp(`\\b(${[...SPOKEN_NUMBERS.slice(2), ...Object.keys(SPOKEN_TENS)].join('|')}|\\d+)((?: (?!of|or|and|for)[a-z]+)? )(${Object.keys(SPOKEN_GOODS).join('|')})\\b`, 'gi');
const SPOKEN_REACH = 2.5; // a number that is further away from the real one means something else

const courtScales = {
  rows: new Map([...readWeights(COURT_TEXTS), ...readWeights(EXACT_TEXTS, true)]),

  // Somebody may have a row under another name than his own: "ben-the-carpenter#0" for a first visit.
  weigh(request, id = request?.id) {
    if (!request) return request;
    const row = this.rows.get(id);
    if (row) Object.assign(request, this.layerOf(row, request));
    return request;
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

  // Everything grows with the kingdom, only the prices of the guests stay as they are, and so do the two of realm-rules.js.
  sizeFor(request) {
    return request.court?.isExact || isOfTheRealm(request) ? 1 : court.size;
  },

  scaledFor(request, change) {
    return court.scaled(change, this.sizeFor(request));
  },

  // The rows of our own people say what an answer does to the happiness. For everybody else it follows from their role.
  withHappiness(request, accepted, role, change) {
    if ('happiness' in change || isOfTheRealm(request)) return change;
    return { ...change, happiness: happinessOfAnswer(role, accepted, stockBar.amounts()) };
  },

  // What an answer moves in this kingdom.
  changeOf(request, accepted, written = accepted ? request.change : request.changeIfRefused) {
    const change = this.scaledFor(request, written);
    return this.withHappiness(request, accepted, kingdom.game?.audience.roleOf(request.id), change);
  },

  // Many people name a number, and it has to be the one that moves: "five logs" are eight here, and sixteen in a town.
  sized(text, request) {
    const { change = {}, changeIfRefused = {}, court: row } = request;
    if (row?.isExact) return text;
    const amountOf = (key) => Math.abs(row?.promise?.yes[key] ?? change?.[key] ?? changeIfRefused?.[key] ?? 0);
    return text.replace(SPOKEN_AMOUNT, (all, number, between, noun) => {
      const said = spokenNumber(number.toLowerCase());
      const key = SPOKEN_GOODS[noun.toLowerCase()];
      const real = amountOf(key);
      if (said < 2 || real === 0) return all;
      const isAboutIt = real <= said * SPOKEN_REACH && said <= real * SPOKEN_REACH;
      const spoken = wordFor(grown(key, isAboutIt ? real : said, this.sizeFor(request)));
      return `${/[A-Z]/.test(number[0]) ? asSentence(spoken) : spoken}${between}${noun}`;
    });
  },

  // Which goods are missing for a yes, for example ['gold']. The king can have debts, but not without end, see realm-rules.js.
  // A liar gets what he asks for, so his promise counts as well.
  missingFor(request) {
    const amounts = stockBar.amounts();
    const prices = [this.scaledFor(request, request.change), this.scaledFor(request, request.court?.promise?.yes)];
    return PRICE_GOODS.filter((key) => prices.some((price) => missingGoodFor({ [key]: price[key] }, amounts)));
  },

  // [{ key, isGain, isMuch }] for one of the two buttons.
  stakesOf(request, accepted) {
    const promise = request.court?.promise?.[accepted ? 'yes' : 'no'];
    const isPromised = promise && Object.keys(promise).length > 0;
    const change = this.changeOf(request, accepted, isPromised ? promise : undefined);
    const least = { happiness: stepFor(stockBar.amountOf('people'), MANY_SMILES) };
    const isMuch = (key) => Math.abs(change[key]) >= (least[key] ?? A_LOT[key] * court.size);
    return STOCK_ITEMS.filter(({ key }) => change[key]).map(({ key, label }) => ({ key, label, isGain: change[key] > 0, isMuch: isMuch(key) }));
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

// Called by the bubble whenever somebody asks. What is missing for a yes is marked, and showChoice() in bubble.js says why.
function showStakes(answers, request) {
  const missing = courtScales.missingFor(request);
  [[answers.querySelector('.accept'), true], [answers.querySelector('.refuse'), false]].forEach(([button, accepted]) => {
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
