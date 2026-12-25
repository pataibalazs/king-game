// What the six countries think of us: one number for each of them, from -100 to +100. This is the only place where it is kept.
// The hearts of life/neighbours.js, the letters, the map and the visitors all read it here, and everything that moves it goes
// through countries.change(). What it means is in RELATION_STATES. An alliance and a war are not numbers: they are agreed or
// declared, so they are kept beside it, and they come before the number, see stateOf().
const RELATION = { least: -100, most: 100 };
const RELATION_STATES = [ // from the best to the worst; "from" is the smallest number of a state
  { id: 'ally-ready', from: 50, word: 'Trusted', color: PALETTE.leaf[3] }, // their ruler may come and offer an alliance
  { id: 'friendly', from: 25, word: 'Friendly', color: PALETTE.leaf[3] },
  { id: 'neutral', from: -11, word: 'Neutral', color: PALETTE.stone[4] },
  { id: 'cool', from: -34, word: 'Cool', color: PALETTE.gold[3] },
  { id: 'tense', from: -69, word: 'Tense', color: PALETTE.orange[3] }, // from here on messengers come with bad news
  { id: 'war-danger', from: RELATION.least, word: 'War danger', color: PALETTE.red[3] }, // the last question before a war
];
const ALLIED = { id: 'allied', word: 'Allied', color: PALETTE.blue[4] };
const AT_WAR = { id: 'war', word: 'At war', color: PALETTE.red[4] };

// One answer moves between 10 and 20. So three of them make a friend and four or five an ally, when no other one is in the way.
const RELATION_STEPS = {
  letterYes: 12, letterNo: -8, visitYes: 10, visitNo: -8, // life/neighbours.js
  trade: 5, present: 6, favourite: 10, sillyLetter: 6, // in the evening, in the window of a neighbour
  giftsUpTo: 40, // but nobody buys an ally: above this trades and presents move nothing any more
  trialLiked: 5, trialDisliked: -4, // the hard cases of court/trials.js please one ruler of the Round Table and annoy another
  heart: 20, // points for one heart, also in the kingdoms from before the map
  allyFrom: 65, // an alliance lifts the relation at least up to here
  allyRests: 40, // and it does not cool down below this by itself
  allyBreaks: 30, // but whoever hurts an ally so much loses him
  grudge: -8, // the country that does not like our new ally
  war: -85, // where the relation stands on the day of a declaration
  peace: -45, // and after the peace: still tense
  driftEvery: 3, // days; then every relation goes one step back to 0
  remembers: 4, // reasons
};

// What a war is about, for the battle that is not there yet. "size" is court.size: 1 for a hamlet, 3 for a city.
// win: gold, land (fields on the map), fame, and how much the enemies of the enemy like it. lose: a part of the soldiers, how many
// levels a building loses, and morale. A strong country is worth more, and it costs more.
function stakesOf(strength, size) {
  return {
    win: { gold: Math.round((strength * 2 * size) / 10) * 10, land: strength >= 60 ? 2 : 1, fame: Math.round(strength / 10), thanks: 10 },
    lose: { soldiers: strength >= 60 ? 0.5 : 0.35, building: 1, morale: 10 + Math.round(strength / 5) },
  };
}

class Countries {
  constructor() {
    const per = (example) => Object.fromEntries(COUNTRY_IDS.map((id) => [id, example]));
    this.example = {
      seed: wholeFrom(0, 2 ** 32 - 1), maker: wholeFrom(1, REALM.maker),
      relation: per(wholeFrom(RELATION.least, RELATION.most)),
      history: per([{ day: wholeFrom(0), by: wholeFrom(-200, 200), why: '' }]),
      pacts: listed({ since: wholeFrom(0) }),
      wars: listed({ since: wholeFrom(0), reason: '', stakes: { win: listed(0), lose: listed(0) } }),
    };
    this.relation = per(0);
    this.history = Object.fromEntries(COUNTRY_IDS.map((id) => [id, []])); // the newest first: { day, by, why }
    this.pacts = {}; // id -> { since }
    this.wars = {}; // id -> { since, reason, stakes }
    this.moves = {}; // what has moved and was not shown yet: id -> how much
  }

  // ---- the map. Chance gives every kingdom its seed when it is needed for the first time, and then it stays. The ground is only
  // made when somebody looks at it.
  get seed() {
    this.ownSeed ??= Math.floor(Math.random() * 2 ** 32);
    return this.ownSeed;
  }

  set seed(seed) {
    this.ownSeed = seed;
  }

  get realm() {
    if (this.made?.seed !== this.seed) this.made = makeRealm(this.seed);
    return this.made;
  }

  get traits() {
    if (this.known?.seed !== this.seed) this.known = { seed: this.seed, of: traitsOf(this.seed) };
    return this.known.of;
  }

  perkOf(id) {
    return COUNTRY_PERKS[this.traits[id].perk];
  }

  // What a country is good at, when it is good at just this: effectOf('hills', 'trade') is 1.3 or undefined.
  effectOf(id, name) {
    return this.perkOf(id).effect[name];
  }

  // The same for the ally who has it, if there is one.
  allyEffect(name) {
    const ally = Object.keys(this.pacts).find((id) => this.effectOf(id, name) !== undefined);
    return ally && this.effectOf(ally, name);
  }

  // ---- the relation
  stateOf(id) {
    if (this.isAtWar(id)) return AT_WAR;
    if (this.isAllied(id)) return ALLIED;
    return RELATION_STATES.find(({ from }) => this.relation[id] >= from);
  }

  // From -3 to 5, as the window of the neighbours shows it.
  heartsOf(id) {
    return clamp(Math.round(this.relation[id] / RELATION_STEPS.heart) || 0, -3, 5); // never -0
  }

  isAllied(id) {
    return Object.hasOwn(this.pacts, id);
  }

  isAtWar(id) {
    return Object.hasOwn(this.wars, id);
  }

  get enemy() {
    return Object.keys(this.wars)[0] ?? null; // one war at a time
  }

  // The one way to move a relation. "why" is a few words for the memory of that country: 'the road over our hill'.
  // Returns how much has really moved.
  change(id, by, why) {
    if (!(id in this.relation) || !by) return 0;
    const cooler = by < 0 ? this.effectOf(id, 'anger') ?? 1 : 1;
    const before = this.relation[id];
    this.relation[id] = clamp(before + (Math.round(by * cooler) || Math.sign(by)), RELATION.least, RELATION.most);
    const moved = this.relation[id] - before;
    this.moves[id] = (this.moves[id] ?? 0) + moved;
    this.note(id, why, moved);
    if (this.isAllied(id) && this.relation[id] < RELATION_STEPS.allyBreaks) this.breakPact(id);
    return moved;
  }

  // Something to remember that has moved nothing.
  note(id, why, by = 0) {
    if (why) this.history[id] = [{ day: kingdom.isReady ? kingdom.day : 0, by, why }, ...this.history[id]].slice(0, RELATION_STEPS.remembers);
  }

  // ---- what is agreed and what is declared
  makePact(id) {
    const { allyFrom, grudge } = RELATION_STEPS;
    this.pacts[id] = { since: kingdom.day };
    this.change(id, Math.max(0, allyFrom - this.relation[id]), 'our alliance');
    const { grudge: other, title } = COUNTRIES[id];
    if (!this.isAllied(other)) this.change(other, grudge, `our alliance with ${title}`);
    kingdom.learn(`ally-${id}`);
  }

  breakPact(id) {
    delete this.pacts[id];
    this.note(id, 'the end of our alliance');
    kingdom.storybook.news.push(`${COUNTRIES[id].ruler} has sent our flag back. It was folded very neatly.`);
  }

  // The hook for the battle: it finds the war and its stakes here. Until then a war only cuts the roads, and ends with a peace.
  declareWar(id, reason) {
    if (this.enemy) return false;
    delete this.pacts[id];
    this.wars[id] = { since: kingdom.day, reason, stakes: stakesOf(this.traits[id].strength, court.size) };
    this.change(id, Math.min(0, RELATION_STEPS.war - this.relation[id]), reason);
    kingdom.learn(`war-${id}`);
    return true;
  }

  endWar(id) {
    delete this.wars[id];
    this.change(id, Math.max(0, RELATION_STEPS.peace - this.relation[id]), 'the peace');
  }

  // ---- the days
  // Nobody stays angry or grateful for ever. A war does not cool down by itself.
  morning(day) {
    if (day % RELATION_STEPS.driftEvery !== 0) return;
    COUNTRY_IDS.filter((id) => !this.isAtWar(id)).forEach((id) => {
      const rest = this.isAllied(id) ? RELATION_STEPS.allyRests : 0;
      const isResting = this.isAllied(id) ? this.relation[id] <= rest : this.relation[id] === 0;
      if (!isResting) this.relation[id] -= Math.sign(this.relation[id] - rest);
    });
  }

  // The hard cases of the court have a side that a ruler likes, see court/trials.js.
  answered(request, accepted) {
    const likes = COURT_TRIALS[request.trial]?.likes;
    if (!likes || !kingdom.part('neighbours').isKnown) return;
    const about = COURT_TRIALS[request.trial].title;
    const [glad, cross] = accepted ? [likes.yes, likes.no] : [likes.no, likes.yes];
    if (glad in COUNTRIES) this.change(glad, RELATION_STEPS.trialLiked, about);
    if (cross in COUNTRIES) this.change(cross, RELATION_STEPS.trialDisliked, about);
  }

  moved(difference) {
    const later = (kept) => Object.fromEntries(Object.entries(kept).map(([id, one]) => [id, { ...one, since: Math.max(0, one.since + difference) }]));
    this.pacts = later(this.pacts);
    this.wars = later(this.wars);
    COUNTRY_IDS.forEach((id) => { this.history[id] = this.history[id].map((one) => ({ ...one, day: Math.max(0, one.day + difference) })); });
  }

  // After an answer the king sees what it has moved, and nothing before: "The Hills +12 (Friendly) · The Isle -8".
  update() {
    const moves = Object.entries(this.moves).filter(([, by]) => by !== 0);
    this.moves = {};
    if (moves.length === 0) return;
    const line = moves.sort(([, one], [, other]) => other - one).map(([id, by]) => `${COUNTRIES[id].title} ${by > 0 ? '+' : '−'}${Math.abs(by)} (${this.stateOf(id).word})`).join(' · ');
    kingdom.places?.announce(line);
  }

  // ---- saving
  // The hearts from before the map become points, with the words that stood beside them.
  adopt(id, hearts, lines) {
    this.relation[id] = hearts * RELATION_STEPS.heart;
    this.history[id] = lines.slice(0, RELATION_STEPS.remembers).map((why) => ({ day: 0, by: 0, why }));
  }

  pack() {
    const { seed, relation, history, pacts, wars } = this;
    return { seed, maker: REALM.maker, relation: { ...relation }, history: Object.fromEntries(COUNTRY_IDS.map((id) => [id, [...history[id]]])), pacts: { ...pacts }, wars: { ...wars } };
  }

  unpack({ seed, relation, history, pacts, wars }) {
    const known = (kept) => Object.fromEntries(Object.entries(kept).filter(([id]) => id in COUNTRIES));
    Object.assign(this, { seed, relation: { ...relation }, history: { ...history }, pacts: known(pacts), wars: known(wars) });
  }
}

const countries = kingdom.add('countries', new Countries());

// What an ally shares with us already. The other perks wait for the battle, see COUNTRY_PERKS.
bonuses.add('supper', 'The barns of an ally', (amount) => Math.round(amount * (countries.allyEffect('supper') ?? 1)));
bonuses.add('ships', 'The ships of an ally', (amount) => amount * (countries.allyEffect('shipGold') ?? 1));
