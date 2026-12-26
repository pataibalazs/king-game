// The town as a part of the kingdom: what stands there, what it brings at the beginning of every season, and what it does in a
// bad night. The first level of a house comes with a visitor, see SPECIALS.town. The numbers and the words are in data.js, the
// picture that the king walks into is in place.js.
{
  const SEASON_LENGTH = 6; // days, as in life/seasons.js
  const BUILDER_WAITS = [4, 6, 9]; // days after the first no, the second, and every other one
  const ASKS_AGAIN = 3; // so many other ways to ask each of them has, see court/words/town.js
  const CHEAPER = { from: 3, share: 0.75 }; // the third time they can do with less
  const FIRST_DAY = 2; // of the first builder
  const HURRY = 3; // the town begins empty, so the first ones come day after day
  const GAP = 2; // days between the others
  const DEFENCES = ['barracks', 'wall'];
  const HARM_CHANCE = 0.35; // that a bad night takes a level of a house that is not a hut any more
  const GUARD_SHARE = 0.9; // even behind the best wall somebody finds a way in now and then
  const KEPT_OUT = { // what the town says in the evening when somebody has turned round at the wall
    thief: 'A thief tried the town wall in four places. Then he went home.',
    polite: 'Some polite robbers knocked at the town gate. The guard was polite, too. He did not open.',
    wolves: 'Wolves walked round the town wall all night. Now there is a path.',
    boars: 'Wild boars ran into the town wall. The wall is fine.',
    bull: 'A bull looked at the town gate. The gate looked back.',
    troll: 'A troll asked for the way into the town. Everybody pointed at the neighbours.',
  };
  const GOODS_WORDS = { gold: ['gold', 'gold'], bread: ['loaf', 'loaves'], wood: ['log', 'logs'], people: ['person', 'people'], happiness: ['smile', 'smiles'] };
  const ids = Object.keys(TOWN_BUILDINGS);
  const oneOf = (list) => list[Math.floor(Math.random() * list.length)];
  const isId = (id) => id in TOWN_BUILDINGS;
  const known = (record) => Object.fromEntries(Object.entries(record).filter(([id]) => isId(id)));

  function personOf(who) {
    const found = NEW_PEOPLE[who];
    if (found) return found;
    const { name, look } = CAST.find(({ id }) => id === who);
    return { name, look, ...CAST_VOICES[who] };
  }

  class TownOfTheKing {
    constructor() {
      this.example = { levels: listed(wholeFrom(1, TOWN_TOP_LEVEL)), seen: listed(wholeFrom(0, TOWN_TOP_LEVEL)), refusedOn: listed(wholeFrom(0)), harvestOf: wholeFrom(0), calls: wholeFrom(0), calledOn: wholeFrom(0), noes: maybe(listed(wholeFrom(1))) };
      this.levels = {}; // id -> 1 to 3; what is not in here is a ruin
      this.seen = {}; // the same as the king has seen it last
      this.refusedOn = {}; // id -> the day of the last no
      this.noes = {}; // id -> how many times the king has said no to this house
      this.harvestOf = 0; // the last day that has brought something
      this.calls = 0; // how many builders have come, and when the last one did
      this.calledOn = 0;
    }

    levelOf(id) {
      return this.levels[id] ?? 0;
    }

    // How many houses stand, from 0 to 12.
    get count() {
      return ids.filter((id) => this.levelOf(id) > 0).length;
    }

    // A hamlet has huts, a village may build in stone, and from a town on everything is possible.
    get highest() {
      return Math.min(TOWN_TOP_LEVEL, court.rank + 1);
    }

    // The sum of an effect that is not carried into the store: safe or cheaper.
    effect(name) {
      return ids.reduce((sum, id) => sum + (TOWN_BUILDINGS[id].brings[this.levelOf(id) - 1]?.[name] ?? 0), 0);
    }

    // ---- prices and gifts, written for a hamlet
    writtenPrice(id, level) {
      const share = 1 - this.effect('cheaper') / 100;
      return Object.fromEntries(Object.entries(TOWN_BUILDINGS[id].price[level - 1]).map(([key, amount]) => [key, Math.max(1, Math.round(amount * share))]));
    }

    priceOf(id, level = this.levelOf(id) + 1) {
      return court.scaled(this.writtenPrice(id, level));
    }

    // What one season brings, as large as this kingdom needs it: { goods, safe, cheaper }.
    broughtBy(id, level = this.levelOf(id)) {
      const { safe = 0, cheaper = 0, ...goods } = level > 0 ? TOWN_BUILDINGS[id].brings[level - 1] : {};
      return { goods: court.scaled(goods), safe, cheaper };
    }

    // Everything together. Those that need nothing come first, so the bread of the mill is there when the tavern opens. Whoever
    // cannot get what he needs stays shut for this season.
    harvest() {
      const change = {};
      const shut = [];
      const needs = (id) => Object.values(this.broughtBy(id).goods).some((amount) => amount < 0);
      ids.filter((id) => this.levelOf(id) > 0).sort((one, other) => needs(one) - needs(other)).forEach((id) => {
        const { goods } = this.broughtBy(id);
        const isShort = Object.entries(goods).some(([key, amount]) => amount < 0 && kingdom.stockBar.amountOf(key) + (change[key] ?? 0) + amount < 0);
        if (isShort) shut.push(id);
        else Object.entries(goods).forEach(([key, amount]) => { change[key] = (change[key] ?? 0) + amount; });
      });
      Object.keys(change).forEach((key) => { if (change[key] === 0) delete change[key]; });
      return { change, shut };
    }

    // For example "+20 gold, −3 loaves": first what comes, then what it needs. An amount and its word stay on one line.
    movesOf(change) {
      return Object.entries(GOODS_WORDS).filter(([key]) => change[key]).sort(([one], [other]) => (change[one] < 0) - (change[other] < 0))
        .map(([key, [one, many]]) => `${signed(change[key])}\u00a0${Math.abs(change[key]) === 1 ? one : many}`).join(', ');
    }

    // How many days until the next one: 1 to 6.
    get daysToHarvest() {
      return SEASON_LENGTH - ((kingdom.day - 1) % SEASON_LENGTH);
    }

    // ---- building
    // Why the king cannot build here now: 'ruin', 'top', 'rank', 'poor' or null.
    obstacle(id) {
      const level = this.levelOf(id);
      if (level === 0) return 'ruin';
      if (level === TOWN_TOP_LEVEL) return 'top';
      if (level >= this.highest) return 'rank';
      return kingdom.canPay(this.priceOf(id)) ? null : 'poor';
    }

    // What it costs is taken by whoever calls this.
    raise(id) {
      this.levels = { ...this.levels, [id]: Math.min(TOWN_TOP_LEVEL, this.levelOf(id) + 1) };
      kingdom.learn(`built-${id}`);
      kingdom.errands?.did('built', 1);
      kingdom.tell('did', 'built', 1);
    }

    hasSeen() {
      this.seen = { ...this.levels };
    }

    get news() {
      return ids.filter((id) => this.levelOf(id) > (this.seen[id] ?? 0));
    }

    // ---- the builders in the hall. On their day one of the guests gives his place to them, so no longer story has to wait.
    buildersOn(day) {
      const coming = TOWN_BUILDERS.filter(({ builds, after }) => this.levelOf(builds) === 0 && !(after && kingdom.part('founders')?.waitsFor(after)) && day >= this.waitsUntil(builds));
      const isHurry = ({ builds }) => DEFENCES.includes(builds) && kingdom.part('country-visitors')?.hasQuarrel;
      return [...coming.filter(isHurry), ...coming.filter((builder) => !isHurry(builder))]; // when a neighbour is angry the wall cannot wait
    }

    noesTo(id) {
      return this.noes[id] ?? (id in this.refusedOn ? 1 : 0);
    }

    // The more often the king has said no, the longer it takes until somebody asks for the same house again.
    waitsUntil(id) {
      const noes = this.noesTo(id);
      return noes === 0 ? 0 : this.refusedOn[id] + BUILDER_WAITS[Math.min(noes, BUILDER_WAITS.length) - 1];
    }

    isDue(day) {
      const next = this.calls === 0 ? FIRST_DAY : this.calledOn + (this.calls < HURRY ? 1 : GAP);
      return day >= next && this.buildersOn(day).length > 0;
    }

    placesIn(day, plan) {
      if (this.calledOn !== day && !this.isDue(day)) return plan;
      const at = plan.lastIndexOf(GUEST);
      return plan.map((kind, i) => (i === at ? 'town' : kind));
    }

    // A request or null, as in specials.js.
    visitorFor(present, day) {
      if (!this.isDue(day)) return null;
      const founders = kingdom.part('founders'); // most of the builders belong to them, and nobody comes twice on one day
      const builder = this.buildersOn(day).find(({ who }) => !present.includes(personOf(who).name) && !founders?.cameOn(day, personOf(who).name));
      if (!builder) return null;
      founders?.comes(day, personOf(builder.who).name);
      this.calls += 1;
      this.calledOn = day;
      return courtScales.weigh(this.requestOf(builder.builds));
    }

    requestOf(id) {
      const found = TOWN_BUILDERS.find(({ builds }) => builds === id);
      if (!found || this.levelOf(id) > 0) return null;
      const { who, mark, words, thanks, sorry, news } = found;
      const noes = this.noesTo(id);
      const share = noes + 1 >= CHEAPER.from ? CHEAPER.share : 1;
      const price = Object.fromEntries(Object.entries(this.writtenPrice(id, 1)).map(([key, amount]) => [key, -Math.round(amount * share)]));
      const turn = noes <= ASKS_AGAIN ? noes : 2 + (noes % 2); // whoever has said everything tells the last two in turn
      const row = turn > 0 && { row: `${specialId('town', id)}#${turn}` };
      return { ...personOf(who), ...(mark && { mark }), id: specialId('town', id), ...row, words, thanks, sorry, news: { yes: news }, change: price, isExact: true };
    }

    // ---- what the kingdom tells
    start() {
      ids.filter((id) => this.levelOf(id) > 0).forEach((id) => kingdom.learn(`built-${id}`)); // a town from an older save
    }

    answered(request, accepted) {
      if (!isSpecial(request) || specialKind(request) !== 'town') return;
      const id = String(request.id).split(':')[2];
      if (!isId(id)) return;
      if (accepted) {
        if (this.levelOf(id) === 0) this.raise(id);
        delete this.refusedOn[id];
        delete this.noes[id];
      } else {
        this.noes[id] = this.noesTo(id) + 1;
        this.refusedOn[id] = kingdom.day;
      }
    }

    morning(day) {
      if (day <= this.harvestOf || (day - 1) % SEASON_LENGTH !== 0) return;
      const isFirst = day === 1;
      this.harvestOf = day;
      if (isFirst || this.count === 0) return;
      const { change, shut } = this.harvest();
      const moves = this.movesOf(change);
      if (moves) {
        kingdom.give(change);
        kingdom.places.announce(`The town brings its harvest: ${moves}`);
      }
      if (shut.length > 0) kingdom.places.announce(TOWN_BUILDINGS[shut[0]].shut);
    }

    // Asked by court/nights.js: does the wall stop this one? See KEPT_OUT.
    keepsOut(event) {
      if (!(event in KEPT_OUT) || Math.random() >= (this.effect('safe') / 100) * GUARD_SHARE) return false;
      kingdom.storybook.news.push(KEPT_OUT[event]);
      return true;
    }

    // A bad night that nobody has stopped: returns the sentence about the house that has lost a level, or ''. A hut always stays.
    sufferFrom(event) {
      const inDanger = ids.filter((id) => this.levelOf(id) > 1 && TOWN_BUILDINGS[id].harmedBy?.includes(event));
      if (inDanger.length === 0 || Math.random() >= HARM_CHANCE) return '';
      const id = oneOf(inDanger);
      return `${TOWN_BUILDINGS[id].harm} It is back on level ${this.lower(id)}.`;
    }

    lower(id) {
      const level = this.levelOf(id) - 1;
      this.levels = { ...this.levels, [id]: level };
      if (level === 0) delete this.levels[id];
      this.seen = { ...this.seen, [id]: Math.min(level, this.seen[id] ?? 0) };
      return level;
    }

    // After a lost battle: one house loses a level, and this time a hut can become a ruin again. Returns the sentence about it, or ''.
    // The barracks and the wall are what the next battle needs, so they are the last ones.
    loseLevel() {
      const standing = ids.filter((id) => this.levelOf(id) > 0);
      const others = standing.filter((id) => !DEFENCES.includes(id));
      const id = oneOf(others.length > 0 ? others : standing);
      if (!id) return '';
      const level = this.lower(id);
      const { title } = TOWN_BUILDINGS[id];
      return level === 0 ? `${title}: a ruin again.` : `${title}: back on level ${level}.`;
    }

    moved(difference) {
      this.refusedOn = movedDays(this.refusedOn, difference);
      this.harvestOf = Math.max(0, this.harvestOf + difference);
      this.calledOn = Math.max(0, this.calledOn + difference);
    }

    pack() {
      const { levels, seen, refusedOn, harvestOf, calls, calledOn, noes } = this;
      return { levels, seen, refusedOn, harvestOf, calls, calledOn, noes };
    }

    unpack({ levels, seen, refusedOn, harvestOf, calls, calledOn, noes = {} }) {
      Object.assign(this, { levels: known(levels), seen: known(seen), refusedOn: known(refusedOn), harvestOf, calls, calledOn, noes: known(noes) });
    }
  }

  const town = kingdom.add('town', new TownOfTheKing());
  SPECIALS.town = { from: Infinity, every: 1, next: () => null, requestOf: (id) => town.requestOf(id) }; // their place in the day comes from placesIn()
}
