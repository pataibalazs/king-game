// Lays the rows of court/words/ over the requests. The two buttons say nothing about what an answer costs or brings: the king
// has to hear it in the words, and he sees it when he has answered.

const SPOKEN_NUMBERS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
const SPOKEN_TENS = { twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 };
const spokenNumber = (word) => Number(word) || SPOKEN_TENS[word] || SPOKEN_NUMBERS.indexOf(word);
const wordFor = (number) => SPOKEN_NUMBERS[number] ?? Object.keys(SPOKEN_TENS).find((word) => SPOKEN_TENS[word] === number) ?? String(number);
const SPOKEN_GOODS = { 'gold coins': 'gold', 'gold pieces': 'gold', gold: 'gold', coins: 'gold', loaves: 'bread', breads: 'bread', bread: 'bread', logs: 'wood', wood: 'wood', planks: 'wood', boards: 'wood', beams: 'wood', people: 'people' };
const SPOKEN_AMOUNT = new RegExp(`(?<![-\\w])(${[...SPOKEN_NUMBERS.slice(2), ...Object.keys(SPOKEN_TENS)].join('|')}|\\d+)((?: (?!of|or|and|for)[a-z]+)? )(${Object.keys(SPOKEN_GOODS).join('|')})\\b`, 'gi');
const LEAST_PRICE = 10; // gold; a few coins stay a few coins
const SPOKEN_REACH = 2.5; // a number that is further away from the real one means something else

const courtScales = {
  rows: new Map([...readWeights(COURT_TEXTS), ...readWeights(EXACT_TEXTS, true)]),

  // Somebody may have a row under another name than his own: "ben-the-carpenter#0" for a first visit. "row" is this name in the
  // request itself.
  weigh(request, id = request?.row ?? request?.id) {
    if (!request) return request;
    request.rowId = id; // talk.js finds what he says first under it
    const row = this.rows.get(id);
    if (row) Object.assign(request, this.layerOf(row, request));
    return request;
  },

  // What stands under the words of a refused request stays: whoever comes back has other words then, see record() in stories.js.
  layerOf(row, request) {
    const { words, thanks, sorry, comesBack, atOnce } = row;
    // The prices of an exact row stay as they are, but what happens at once is worth more in a larger kingdom, as everywhere.
    const more = (answer) => (row.isExact ? court.scaled(atOnce[answer]?.change ?? {}) : atOnce[answer]?.change);
    const yes = this.sumOf(this.onTop(row.yes, request.change), more('yes'));
    const no = this.sumOf(this.onTop(row.no, request.changeIfRefused), more('no'));
    const promise = row.promise && { yes: this.onTop(row.promise.yes, request.change), no: this.onTop(row.promise.no, request.changeIfRefused) };
    const lines = Object.entries(atOnce).filter(([, { news }]) => news).map(([answer, { news }]) => [answer, news]);
    const news = lines.length > 0 && { news: { ...request.news, ...Object.fromEntries(lines) } };
    return { court: { ...row, promise }, change: yes, changeIfRefused: no, words: words ?? request.words, thanks: thanks ?? request.thanks, sorry: sorry ?? request.sorry, ...(comesBack && { comesBack }), ...news };
  },

  sumOf(change, more = {}) {
    const sum = { ...change };
    Object.entries(more).forEach(([key, amount]) => { sum[key] = (sum[key] ?? 0) + amount; });
    return sum;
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

  // Whoever has eaten soup asks for half, see court/pocket.js.
  scaledFor(request, change) {
    const whole = this.wholeFor(request, change);
    if (!this.isModest(request)) return whole;
    return Object.fromEntries(Object.entries(whole).map(([key, amount]) => [key, PRICE_GOODS.includes(key) && amount < 0 ? Math.floor(amount / 2) : amount]));
  },

  isModest: (request) => Boolean(kingdom.part('pocket')?.isModest(request)),

  // Whoever asks for gold has heard how full the chest is, except for those who name their price.
  wholeFor(request, change) {
    const scaled = court.scaled(change, this.sizeFor(request));
    if (court.greed === 1 || request.court?.isExact || request.isExact || isOfTheRealm(request) || !(scaled.gold <= -LEAST_PRICE)) return scaled;
    return { ...scaled, gold: Math.round((scaled.gold * court.greed) / 10) * 10 };
  },

  // The rows of our own people say what an answer does to the happiness. For the guests of the castle it follows from their role,
  // or from their own step.
  withHappiness(request, accepted, role, change) {
    const isGuest = role !== undefined;
    if (isOfTheRealm(request) || (!isGuest && 'happiness' in change)) return change;
    return { ...change, happiness: happinessOfAnswer(role, accepted, stockBar.amounts(), change.happiness) };
  },

  // What an answer moves in this kingdom.
  changeOf(request, accepted, written = accepted ? request.change : request.changeIfRefused) {
    const change = this.scaledFor(request, written);
    return this.withHappiness(request, accepted, kingdom.game?.audience.roleOf(request.id), change);
  },

  // Many people name a number, and it has to be the one that moves: "five logs" are eight here, and sixteen in a town.
  sized(written, request) {
    const named = kingdom.part('child')?.named(written) ?? written; // the girl of court/child.js has the name that the king gave her
    const known = kingdom.part('queen')?.named(named) ?? named; // and Queen Judith knows what he did the last time
    const heard = kingdom.part('rumours')?.named(known) ?? known; // and Mother Murmur calls the rumour by its name
    const met = kingdom.part('clubs')?.named(heard, request) ?? heard; // the members of the two clubs are people whom he has met
    const text = kingdom.part('war')?.named(met) ?? met; // and the captain knows who comes
    const { change = {}, changeIfRefused = {}, court: row } = request;
    if (row?.isExact && !this.isModest(request)) return text;
    const moves = (key) => row?.promise?.yes[key] ?? change?.[key] ?? changeIfRefused?.[key] ?? 0;
    return text.replace(SPOKEN_AMOUNT, (all, number, between, noun, at) => {
      const said = spokenNumber(number.toLowerCase());
      const key = SPOKEN_GOODS[noun.toLowerCase()];
      const real = Math.abs(moves(key));
      if (said < 2 || real === 0) return all;
      const isAboutIt = real <= said * SPOKEN_REACH && said <= real * SPOKEN_REACH;
      const { [key]: moved } = this.scaledFor(request, { [key]: isAboutIt ? moves(key) : said });
      const spoken = wordFor(Math.abs(moved));
      const isFirstWord = /[A-Z]/.test(number[0]) || /(^|[.!?] )$/.test(text.slice(0, at));
      return `${isFirstWord ? asSentence(spoken) : spoken}${between}${noun}`;
    });
  },

  // Which goods are missing for a yes, for example ['gold']. The king can have debts, but not without end, see realm-rules.js.
  // A liar gets what he asks for, so his promise counts as well.
  missingFor(request) {
    return PRICE_GOODS.filter((key) => this.isTooDear(request, key));
  },

  isTooDear(request, key) {
    return missingGoodFor({ [key]: this.priceOf(request, key) }, stockBar.amounts()) !== undefined;
  },

  // The most of one good that this answer can take: what he gives, or what he has said, see court/trials.js.
  priceOf(request, key) {
    const prices = [this.scaledFor(request, request.change), this.scaledFor(request, request.court?.promise?.yes)];
    return Math.min(...prices.map((price) => price[key] ?? 0));
  },

  // Only what cannot be paid: { gold: -240 }. The sentence beside the grey button speaks about it.
  tooDearIn(request) {
    return Object.fromEntries(this.missingFor(request).map((key) => [key, this.priceOf(request, key)]));
  },

  // The goods that somebody asks for, or says that he asks for: ['bread'].
  askedBy(request) {
    const { yes } = request.court?.promise ?? {};
    const change = yes && Object.keys(yes).length > 0 ? yes : request.change ?? {};
    return PRICE_GOODS.filter((key) => change[key] < 0);
  },
};
courtScales.weighVillagers();
