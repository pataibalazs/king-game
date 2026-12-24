// What the kingdom eats and needs, so that no good is always enough and none is always missing:
//   the town has supper every evening and lights a fire when there is plenty of wood,
//   from a very full town some people leave to start a village,
//   the everyday visitors come a bit more often when they bring what is missing or take what lies around,
//   and in the kitchen, the forest and the inn only the first round of a day pays in full.
const SUPPER = { loaves: 2, perRoot: 0.55, perThing: 0.5, keep: 20, most: 0.5, plenty: 60, extra: 0.08 }; // the root is of the number of people, the things are those that stories leave in the castle, "most" is a share of what is over the last loaves, "extra" one of what is over the plenty
const FIRE = { from: 60, share: 0.07, perPerson: 0.0001, perThing: 0.002 }; // logs: a share of what is over 60, and a big town takes a bigger one
const SAVING = 0.34; // the part of the supper that is left when the king has promised to fill the pantry
const HUNGER = { bread: 10, from: 30, share: 0.03, most: 6 }; // with fewer loaves some people leave; the last thirty never do
const SETTLERS = { from: 250, least: 10, chance: 0.3, share: 0.2, plenty: 90, take: 0.6, send: 0.25 }; // some people leave a full town to start a village. They take logs along when there are plenty, or else they send some back
const LINES_KEPT = 10; // so many evenings bring other words
const ROUND_PAYS = [1, 0.5, 0.25]; // the rounds of a day, after that it is only for fun
const RESTING = 0.35; // the part of the everyday visitors that has just been here and does not come again yet

// "loaves", "logs" and "people" are written with their numbers. A line is at most 60 signs long.
const SUPPER_LINES = {
  loaves: [
    'The town ate {loaves} and one candle by mistake.',
    'Supper: {loaves}. The mayor says he only had a crumb.',
    'The town ate {loaves}. A goose took part.',
    '{loaves} for supper, and nobody ate the crusts. Again.',
    'The town ate {loaves} and blamed the dog.',
    'Supper was {loaves} and a very long story.',
    'The town ate {loaves}. Somebody buttered the table.',
    '{loaves} went out of the window and never came back.',
    'The town ate {loaves}. The soup asked for seconds.',
    'Supper: {loaves}, two songs and one hiccup.',
    'The town ate {loaves}. The baker counted twice.',
    '{loaves} for supper. A small boy hid one for his duck.',
  ],
  fire: [
    'The town ate {loaves}, burned {logs} and one shoe.',
    'Supper: {loaves} by a fire of {logs}. Very cosy.',
    '{loaves} and {logs} later, everybody fell asleep.',
    'The town ate {loaves}. {logs} kept the soup warm.',
    '{loaves} for the people, {logs} for the fire. No mix-up!',
    'Ghost stories: {logs}, {loaves}, no sleep.',
    'The town toasted {loaves} over {logs}. One got away.',
    '{logs} for the fire, {loaves} on forks. One beard singed.',
  ],
  saving: [
    'The town ate only {loaves}. A promise is a promise!',
    'Supper: {loaves}. The rest is for the echo.',
    '{loaves} for supper. Everybody helps to fill the pantry.',
    'The town ate {loaves} and put one back.',
  ],
  building: [
    '{people} left to start a village. They took {logs} along.',
    'Behind the hill {people} build a village out of {logs}.',
    'A village has your name now! It took {people} and {logs}.',
    'It was too loud for {people}. They left with {logs}.',
    'The town was full. {people} built a new one from {logs}.',
  ],
  village: [
    '{people} left for a new village. They sent back {logs}.',
    '{people} live in the woods now. They sent you {logs}.',
    'A new village has your name! {people} went, {logs} came.',
    '{people} moved out because of the snoring. {logs} for you!',
    'The town is full! {people} moved out. {logs} are over.',
  ],
  hungry: [
    'Only {loaves} for supper! {people} went to Grandma\'s.',
    'Supper was {loaves} and a song. {people} moved to a baker.',
    'The town shared {loaves}. {people} left to find more soup.',
    'The pantry said "echo". {people} went to see an aunt.',
    'Only {loaves}, cut very thin. {people} followed a pie cart.',
    '{people} packed a fork and left. Supper was {loaves}.',
  ],
};

// With what the stories have left in the castle: the id is the fact, see KEEPSAKE_GIFTS in outcome.js.
const LINES_WITH_THINGS = [
  { id: 'dragon-in-hall', text: 'The dragon lit {logs}, and the town toasted {loaves}.' },
  { id: 'giant-on-hill', text: 'Supper: {loaves}. The giant warmed one toe at {logs}.' },
  { id: 'circus-outside', text: 'Supper: {loaves}. The lion sat very close to {logs}.' },
  { id: 'ghost-in-hall', text: 'A ghost at the fire! {logs}, {loaves}, one loud scream.' },
  { id: 'snow-outside', text: 'Little Winter hid from {logs}. The town ate {loaves}.' },
  { id: 'cat-in-hall', text: 'The cat took the warm place at {logs}. Supper: {loaves}.' },
  { id: 'mouse-door', text: 'The mice roasted one crumb on {logs}. Supper: {loaves}.' },
  { id: 'train-outside', text: 'The kettle burned {logs}. The town ate {loaves} with tea.' },
  { id: 'giant-on-hill', text: 'Supper: {loaves}. The giant took his for a crumb.' },
  { id: 'statue-outside', text: 'Supper: {loaves}. Forty pigeons were very helpful.' },
  { id: 'ship-in-bottle', text: 'Supper: {loaves}, and one cut small enough for a bottle.' },
  { id: 'clock-in-hall', text: 'Supper: {loaves}. The clock told who had two. Cuckoo!' },
  { id: 'balloon-in-sky', text: 'Supper: {loaves}. One went up to the balloon on a string.' },
  { id: 'circus-outside', text: 'Supper: {loaves}. The lion used a knife and a fork.' },
];
const THINGS_TOLD = 0.45; // how often one of these is told instead of the usual ones

// What the king has now. A test can put its own numbers here.
const economy = { amounts: () => stockBar.amounts() };

const loavesOf = (count) => (count === 0 ? 'one crumb' : count === 1 ? '1 loaf' : `${count} loaves`);
const logsOf = (count) => (count === 1 ? '1 log' : `${count} logs`);
const peopleOf = (count) => (count === 1 ? 'one person' : `${count} people`);
const asSentence = (text) => text[0].toUpperCase() + text.slice(1);

class Household {
  constructor(audience) {
    this.audience = audience;
    this.supperOn = 0; // the last day with a supper, so nobody eats twice when the page is loaded again in the evening
    this.told = []; // the lines of the last evenings
    this.rounds = { day: 0, kitchen: 0, forest: 0, inn: 0 }; // of one day
  }

  // ---- the evening
  // What the stories have left in the castle. They bring something every morning, and in the evening they sit at the table.
  get things() {
    return Object.keys(KEEPSAKE_GIFTS).filter((fact) => this.audience.storybook.facts.has(fact));
  }

  // Whether the king has promised to put more of it into the store. Then the town holds back.
  isSaving(key) {
    return this.audience.errands.running.some(({ id }) => ERRANDS[id].goal.grows === key);
  }

  // Returns the change of the goods, or null when the town has eaten already.
  serve(day, { bread, wood, people }) {
    if (this.supperOn >= day) return null;
    this.supperOn = day;
    const things = this.things.length;
    const wanted = Math.round(bonuses.amount('supper', SUPPER.loaves + SUPPER.perRoot * Math.sqrt(people) + SUPPER.perThing * things + SUPPER.extra * Math.max(0, bread - SUPPER.plenty)));
    const isSaving = this.isSaving('bread');
    const loaves = Math.ceil(Math.min(wanted, Math.ceil(Math.max(0, bread - SUPPER.keep) * SUPPER.most)) * (isSaving ? SAVING : 1));
    const logs = this.isSaving('wood') ? 0 : Math.round((FIRE.share + FIRE.perPerson * people + FIRE.perThing * things) * Math.max(0, wood - FIRE.from));
    const isHungry = bread < HUNGER.bread && people > HUNGER.from;
    const away = isHungry ? clamp(Math.round((people - HUNGER.from) * HUNGER.share), 1, HUNGER.most) : 0;
    const settlers = isHungry ? 0 : this.settlersOf(people);
    if (settlers > 0) {
      const isBuilding = wood > SETTLERS.plenty;
      const share = Math.round(settlers * (isBuilding ? SETTLERS.take : SETTLERS.send));
      this.tell(isBuilding ? 'building' : 'village', { loaves, logs: share, people: settlers });
      return { ...(loaves > 0 && { bread: -loaves }), wood: isBuilding ? -share : share, people: -settlers };
    }
    if (loaves + logs + away === 0) return null;
    this.tell(isHungry ? 'hungry' : loaves === 0 ? null : isSaving ? 'saving' : logs > 0 ? 'fire' : 'loaves', { loaves, logs, people: away });
    return Object.fromEntries(Object.entries({ bread: -loaves, wood: -logs, people: -away }).filter(([, change]) => change < 0));
  }

  // How many people leave tonight for a village of their own. Nobody does while the king has promised to bring more.
  settlersOf(people) {
    const count = Math.round((people - SETTLERS.from) * SETTLERS.share);
    return count >= SETTLERS.least && !this.isSaving('people') && Math.random() < SETTLERS.chance ? count : 0;
  }

  tell(kind, { loaves, logs, people }) {
    if (!kind) return;
    const { id, text } = this.lineFor(kind);
    this.told = [...this.told, id].slice(-LINES_KEPT);
    const line = text.replace('{loaves}', loavesOf(loaves)).replace('{logs}', logsOf(logs)).replace('{people}', peopleOf(people));
    this.audience.storybook.news.push(asSentence(line));
  }

  // { id, text } of a line that was not told in the last evenings; when all of them were, the oldest one comes again.
  lineFor(kind) {
    const { things, told } = this;
    const isAboutFire = { fire: true, loaves: false }[kind];
    const withThings = LINES_WITH_THINGS.filter(({ id, text }) => things.includes(id) && !told.includes(id) && text.includes('{logs}') === isAboutFire);
    if (withThings.length > 0 && Math.random() < THINGS_TOLD) return oneOf(withThings);
    const lines = SUPPER_LINES[kind].map((text, i) => ({ id: `${kind}${i}`, text }));
    const fresh = lines.filter(({ id }) => !told.includes(id));
    return fresh.length > 0 ? oneOf(fresh) : lines.sort((one, other) => told.indexOf(one.id) - told.indexOf(other.id))[0];
  }

  // ---- the rounds of a day in the kitchen, the forest and the inn
  // "paidOn" is the last day with a gift; older saves only know that.
  roundsOn(day, place, paidOn = 0) {
    const played = this.rounds.day === day ? this.rounds[place] ?? 0 : 0;
    return Math.max(played, paidOn === day ? 1 : 0);
  }

  // Which part of the usual pay the next round brings.
  payOn(day, place, paidOn) {
    return ROUND_PAYS[this.roundsOn(day, place, paidOn)] ?? 0;
  }

  countRound(day, place, paidOn) {
    const played = this.roundsOn(day, place, paidOn);
    if (this.rounds.day !== day) this.rounds = { day, kitchen: 0, forest: 0, inn: 0 };
    this.rounds[place] = played + 1;
  }

  pack() {
    const { supperOn, told, rounds } = this;
    return { supperOn, told, rounds };
  }

  // Older saves know nothing about it.
  unpack(saved = {}) {
    Object.assign(this, saved);
  }
}

// Every audience has its own household. The game knows it as the supper, see serveSupper() in game.js.
Object.defineProperties(Audience.prototype, {
  household: { get() { return (this.ownHousehold ??= new Household(this)); } },
  supper: { get() { return this.household; } },
});

// ---- who comes next. Every wish has a level where it begins and one where it is as strong as it can be.
const WISHES = [
  { key: 'wood', sign: 1, from: 22, to: 6, chance: 0.92 }, { key: 'bread', sign: 1, from: 24, to: 8, chance: 0.8 }, { key: 'gold', sign: 1, from: 20, to: 4, chance: 0.6 },
  { key: 'bread', sign: -1, from: 55, to: 120, chance: 0.6 }, { key: 'wood', sign: -1, from: 110, to: 220, chance: 0.5 },
];

// The strongest wish of the moment, or null. It is not heard every time, so nobody can count on it.
function wishOfTheKingdom(amounts) {
  const strengths = WISHES.map(({ key, from, to, chance }) => clamp((amounts[key] - from) / (to - from), 0, 1) * chance);
  const strongest = strengths.indexOf(Math.max(...strengths));
  return Math.random() < strengths[strongest] ? WISHES[strongest] : null;
}

const ENOUGH = 4; // a visitor who moves less than this does not help
const helpsWith = ({ key, sign }) => ({ change = {} }) => (change[key] ?? 0) * sign >= ENOUGH;

// "inTurn" are the everyday visitors in the order of their turn, everybody of the first part can come. Those who were
// here last wait at the end of it.
Storybook.prototype.choose = function chooseWhatIsMissing(inTurn, isPossible) {
  const [usual] = inTurn.filter(isPossible);
  const wish = wishOfTheKingdom(economy.amounts());
  if (!wish) return usual;
  const rested = inTurn.slice(0, Math.ceil(inTurn.length * (1 - RESTING)));
  return rested.filter(isPossible).find(helpsWith(wish)) ?? usual;
};
