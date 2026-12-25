// What the kingdom eats and needs, so that no good is always enough and none is always missing:
//   the town has supper every evening and lights a fire. Without enough bread and wood nobody smiles, see realm-rules.js,
//   the everyday visitors come a bit more often when they bring what is missing or take what lies around,
//   and in the kitchen, the forest and the inn only the first round of an evening pays.
const SUPPER = { place: 2.5, person: 0.075, perThing: 0.25, plenty: 60, extra: 0.06 }; // loaves: for the size of the place, for everybody who lives there, for the things that stories leave in the castle, and a part of what is over the plenty
const FIRE = { place: 1, winter: 2, plenty: 60, extra: 0.06 }; // logs, in the same way
const SAVING = 0.34; // the part of the supper that is left when the king has promised to fill the pantry
const HUNGRY_FROM = 0.6; // with less than this part of the supper people are as hungry as in HAPPINESS_RULES
const COLD = { share: 0.025, least: 1 }; // of the happiness, without a fire
const LINES_KEPT = 10; // so many evenings bring other words
const ROUND_PAYS = [1]; // the rounds of an evening, after that it is only for fun
const ROUND_MOST = { bread: 14, wood: 14, people: 5 }; // so much a round brings at most in a hamlet, before a golden tool doubles it. It grows with the rank, see payFor() in place.js
const RESTING = 0.35; // the part of the everyday visitors that has just been here and does not come again yet

// "loaves" and "logs" are written with their numbers. A line is at most 60 signs long.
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
  cold: [
    'No wood, no fire. The town ate {loaves} with gloves on.',
    'No wood is left! The town ate {loaves}, and somebody burned a chair.',
    'No wood, so the fire went out. The town ate {loaves} very close together.',
    'No wood, no light! Supper was {loaves}, and nobody knows who ate them.',
  ],
  hungry: [
    'Only {loaves} for supper! Grandma\'s soup is famous now.',
    'Supper was {loaves} and a song. Nobody sang along.',
    'The town shared {loaves}. The dog got the smell.',
    'The pantry said "echo". Supper was {loaves}.',
    'Only {loaves}, cut very thin. You could read through it.',
    'Supper was {loaves}. Everybody looked at the baker.',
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
  serve(day, amounts) {
    if (this.supperOn >= day) return null;
    this.supperOn = day;
    const { people } = amounts;
    const [bread, wood] = [amounts.bread, amounts.wood].map((amount) => Math.max(0, amount)); // nobody eats a debt
    const { size } = court;
    const things = this.things.length;
    const over = (amount, { plenty, extra }) => Math.max(0, amount - plenty * size) * extra;
    const eaten = (SUPPER.place + SUPPER.perThing * things) * size + SUPPER.person * people;
    const wanted = Math.round(bonuses.amount('supper', eaten * (1 + court.lawsOn('supper')) + over(bread, SUPPER)));
    const isSaving = this.isSaving('bread');
    const loaves = Math.min(bread, Math.ceil(wanted * (isSaving ? SAVING : 1)));
    const needed = (seasonNow() === 'winter' ? FIRE.winter : FIRE.place) * size;
    const logs = Math.min(wood, Math.round(needed + (this.isSaving('wood') ? 0 : over(wood, FIRE))));
    const isHungry = !isSaving && loaves < wanted * HUNGRY_FROM;
    const isCold = logs < needed;
    const isInDebt = amounts.bread < 0; // then the morning brings the hunger, see amountsOfMorning()
    const hunger = isHungry && !isInDebt ? stepFor(people, HAPPINESS_RULES.hunger) : 0;
    const cold = isCold ? stepFor(people, COLD) : 0;
    this.tell(isHungry ? 'hungry' : isCold ? 'cold' : isSaving ? 'saving' : Math.random() < 0.5 ? 'fire' : 'loaves', { loaves, logs });
    return { bread: -loaves, wood: -logs, happiness: -hunger - cold };
  }

  tell(kind, { loaves, logs }) {
    if (!kind) return;
    this.isTrouble = ['hungry', 'cold'].includes(kind); // then everybody has to hear of it, see summary.js
    const { id, text } = this.lineFor(kind);
    this.told = [...this.told, id].slice(-LINES_KEPT);
    const line = text.replace('{loaves}', (this.menu?.countOf ?? loavesOf)(loaves)).replace('{logs}', logsOf(logs));
    this.audience.storybook.news.push(asSentence(line));
  }

  // Before the first bread there is something else on the table, see founders/potatoes.js.
  get menu() {
    return typeof kingdom === 'undefined' ? null : kingdom.part('potatoes')?.menu;
  }

  // { id, text } of a line that was not told in the last evenings; when all of them were, the oldest one comes again.
  lineFor(kind) {
    const { things, told, menu } = this;
    const isAboutFire = { fire: true, loaves: false }[kind];
    const withThings = LINES_WITH_THINGS.filter(({ id, text }) => things.includes(id) && !told.includes(id) && text.includes('{logs}') === isAboutFire);
    if (!menu && withThings.length > 0 && Math.random() < THINGS_TOLD) return oneOf(withThings);
    const lines = (menu?.lines ?? SUPPER_LINES)[kind].map((text, i) => ({ id: `${kind}${i}`, text }));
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
  { key: 'wood', sign: 1, from: 22, to: 6, chance: 0.92 }, { key: 'bread', sign: 1, from: 24, to: 8, chance: 0.8 }, { key: 'gold', sign: 1, from: 60, to: 0, chance: 0.6 },
  { key: 'bread', sign: -1, from: 55, to: 120, chance: 0.6 }, { key: 'wood', sign: -1, from: 110, to: 220, chance: 0.5 },
];

// The strongest wish of the moment, or null. It is not heard every time, so nobody can count on it.
function wishOfTheKingdom(amounts) {
  const strengths = WISHES.map(({ key, from, to, chance }) => clamp((amounts[key] - from) / (to - from), 0, 1) * chance);
  const strongest = strengths.indexOf(Math.max(...strengths));
  return Math.random() < strengths[strongest] ? WISHES[strongest] : null;
}

const HELPS_ENOUGH = { gold: 20, bread: 4, wood: 4 }; // a visitor who moves less than this does not help
const helpsWith = ({ key, sign }) => ({ change = {} }) => (change[key] ?? 0) * sign >= HELPS_ENOUGH[key];

// "inTurn" are the everyday visitors in the order of their turn, everybody of the first part can come. Those who were
// here last wait at the end of it.
Storybook.prototype.choose = function chooseWhatIsMissing(inTurn, isPossible) {
  const [usual] = inTurn.filter(isPossible);
  const wish = wishOfTheKingdom(economy.amounts());
  if (!wish) return usual;
  const rested = inTurn.slice(0, Math.ceil(inTurn.length * (1 - RESTING)));
  return rested.filter(isPossible).find(helpsWith(wish)) ?? usual;
};
