// Lays the rows of court/words/ over the requests, and shows on the two buttons what the king knows before he answers: the price
// in numbers, and small pictures with an arrow for the goods that he gets at once. How much that is, whether somebody will be
// happy about it, who moves in or away, and what comes of it later, he has to hear in the words. A liar's button shows what he
// promises.
const A_LOT = { gold: 50, bread: 8, wood: 8, people: 4 }; // in a hamlet
const NEVER_SHOWN = ['people', 'happiness'];

const SPOKEN_NUMBERS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
const SPOKEN_TENS = { twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 };
const spokenNumber = (word) => Number(word) || SPOKEN_TENS[word] || SPOKEN_NUMBERS.indexOf(word);
const wordFor = (number) => SPOKEN_NUMBERS[number] ?? Object.keys(SPOKEN_TENS).find((word) => SPOKEN_TENS[word] === number) ?? String(number);
const SPOKEN_GOODS = { 'gold coins': 'gold', 'gold pieces': 'gold', gold: 'gold', coins: 'gold', loaves: 'bread', breads: 'bread', bread: 'bread', logs: 'wood', wood: 'wood', planks: 'wood', beams: 'wood', people: 'people' };
const SPOKEN_AMOUNT = new RegExp(`\\b(${[...SPOKEN_NUMBERS.slice(2), ...Object.keys(SPOKEN_TENS)].join('|')}|\\d+)((?: (?!of|or|and|for)[a-z]+)? )(${Object.keys(SPOKEN_GOODS).join('|')})\\b`, 'gi');
const LEAST_PRICE = 10; // gold; a few coins stay a few coins
const SPOKEN_REACH = 2.5; // a number that is further away from the real one means something else

const courtScales = {
  rows: new Map([...readWeights(COURT_TEXTS), ...readWeights(EXACT_TEXTS, true)]),

  // Somebody may have a row under another name than his own: "ben-the-carpenter#0" for a first visit.
  weigh(request, id = request?.id) {
    if (!request) return request;
    request.rowId = id; // talk.js finds what he says first under it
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

  // Whoever asks for gold has heard how full the chest is, except for those who name their price.
  scaledFor(request, change) {
    const scaled = court.scaled(change, this.sizeFor(request));
    if (court.greed === 1 || request.court?.isExact || request.isExact || isOfTheRealm(request) || !(scaled.gold <= -LEAST_PRICE)) return scaled;
    return { ...scaled, gold: Math.round((scaled.gold * court.greed) / 10) * 10 };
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
    const written = (key) => row?.promise?.yes[key] ?? change?.[key] ?? changeIfRefused?.[key] ?? 0;
    return text.replace(SPOKEN_AMOUNT, (all, number, between, noun, at) => {
      const said = spokenNumber(number.toLowerCase());
      const key = SPOKEN_GOODS[noun.toLowerCase()];
      const real = Math.abs(written(key));
      if (said < 2 || real === 0) return all;
      const isAboutIt = real <= said * SPOKEN_REACH && said <= real * SPOKEN_REACH;
      const { [key]: moved } = this.scaledFor(request, { [key]: isAboutIt ? written(key) : said });
      const spoken = wordFor(Math.abs(moved));
      const isFirstWord = /[A-Z]/.test(number[0]) || /(^|[.!?] )$/.test(text.slice(0, at));
      return `${isFirstWord ? asSentence(spoken) : spoken}${between}${noun}`;
    });
  },

  // Which goods are missing for a yes, for example ['gold']. The king can have debts, but not without end, see realm-rules.js.
  // A liar gets what he asks for, so his promise counts as well.
  missingFor(request) {
    const amounts = stockBar.amounts();
    const prices = [this.scaledFor(request, request.change), this.scaledFor(request, request.court?.promise?.yes)];
    return PRICE_GOODS.filter((key) => prices.some((price) => missingGoodFor({ [key]: price[key] }, amounts)));
  },

  // [{ key, label, amount, isGain, isMuch }] for one of the two buttons.
  stakesOf(request, accepted) {
    const promise = request.court?.promise?.[accepted ? 'yes' : 'no'];
    const isPromised = promise && Object.keys(promise).length > 0;
    const change = this.changeOf(request, accepted, isPromised ? promise : undefined);
    const isShown = ({ key }) => change[key] && !NEVER_SHOWN.includes(key);
    return STOCK_ITEMS.filter(isShown).map(({ key, label }) => {
      const amount = Math.abs(change[key]);
      return { key, label, amount, isGain: change[key] > 0, isMuch: amount >= A_LOT[key] * court.size };
    });
  },
};
courtScales.weighVillagers();

// ---- the pictures on the buttons
const ARROW = ['..x..', '.xxx.', 'xxxxx'];
const arrowPictures = new Map();
function arrowPicture(isMuch) {
  if (!arrowPictures.has(isMuch)) {
    const layer = new PixelLayer(7, isMuch ? 9 : 5);
    const { green } = PALETTE;
    layer.outlined((part) => {
      part.map(ARROW, { x: green[3] }, 1, 1);
      if (isMuch) part.map(ARROW, { x: green[2] }, 1, 5);
    }, green[0]);
    arrowPictures.set(isMuch, pictureOf(layer));
  }
  return arrowPictures.get(isMuch);
}

const gainPicture = ({ key, label, isMuch }) => (
  `<span class="stake is-gain${isMuch ? ' is-much' : ''}">${iconPicture(key)}${arrowPicture(isMuch)}<span class="only-for-readers">, more ${label.toLowerCase()}</span></span>`);
const pricePicture = ({ key, label, amount }) => (
  `<span class="stake is-price">${iconPicture(key)}<b aria-hidden="true">${amount}</b><span class="only-for-readers">, costs ${amount} ${label.toLowerCase()}</span></span>`);
const stakesPicture = (stakes) => stakes.map((stake) => (stake.isGain ? gainPicture(stake) : pricePicture(stake))).join('');

// A button with long words, three pictures or a high price gets smaller letters, so everything stays on one line.
const LETTERS_THAT_FIT = 17;
const lettersOf = ({ isGain, amount }) => (isGain ? 4 : 3 + String(amount).length);

// Called by the bubble whenever somebody asks. What is missing for a yes is marked, and showChoice() in bubble.js says why.
function showStakes(answers, request) {
  const missing = courtScales.missingFor(request);
  [[answers.querySelector('.accept'), true], [answers.querySelector('.refuse'), false]].forEach(([button, accepted]) => {
    const stakes = document.createElement('span');
    stakes.className = 'stakes';
    const list = courtScales.stakesOf(request, accepted);
    stakes.innerHTML = stakesPicture(list);
    const face = button.querySelector('.face');
    button.classList.toggle('is-tight', list.reduce((letters, stake) => letters + lettersOf(stake), face.textContent.length) >= LETTERS_THAT_FIT);
    face.append(stakes);
  });
  answers.querySelectorAll('.accept .stake').forEach((stake, i) => stake.classList.toggle('is-missing', missing.includes(courtScales.stakesOf(request, true)[i].key)));
}
