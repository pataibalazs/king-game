// A war from the declaration to the peace. Only the others attack, we defend our town. It goes like this:
//
//   day 0      somebody has said no to the last question of a neighbour, see declareWar() in relations.js
//   day 1      the captain asks whether she may call the people of the town                    step 'call'
//   day 2      somebody whom the king has treated well wants to help, or a hole wants logs     step 'help'
//   day 3      they are here. The king comes up on the wall, or the captain does it alone      step 'battle', then 'fight'
//   won        the next day they ask for peace. After a no they come again                     step 'won'
//   lost       they take what they came for and go home, and the war is over
//
// What everybody says is in army-words.js, the rules of the fight are in battle/rules.js, and how it looks is in battle/view.js.
// What a battle has cost is decided at its beginning and saved at once, so nobody gets a second try by opening the page again.
{
  const WAR = {
    steps: ['call', 'help', 'battle'], // on three days in a row
    comesAgainIn: 2, // days after a no to the peace
    waitsUntil: 36, // the day from which they come in any case
    asksAgain: 2, // days, for somebody who got lost on his way to the hall
    squads: { least: 3, most: 8, strength: 15, rank: 0.7, fewer: 1 }, // of the enemy: his strength through this number, and something for every rank of ours. The first army that a king sees is smaller
    most: 9, allies: { usual: 2, close: 3, closeFrom: 85, most: 3 }, helpers: 2, // squads of ours on the field
    peopleForSquad: 30, // of the town, for one squad of them
    alone: 10, // morale that is missing when the king stays in bed
    usualMorale: 60, tavern: 5, sad: { under: 50, by: 10 },
    laterGold: 0.5, // of the gold every time they come again: they have less and less with them
    dead: { share: 0.4, chapel: 0.1, most: 0.25 }, // of those who fell and are ours; less for every level of the chapel; and never more of our people than this part
    rests: 12, // days that a helper stays at home after he was beaten
    fields: { most: 3, bread: 6 }, // from one country; loaves in a season for a hamlet
    mood: { won: 6, lost: -8 }, cheers: { won: 10, lost: -15 }, // of the town, and of the soldiers
  };
  const ENVY = { from: 12, relation: -50, why: 'your potatoes' }; // once in a reign, for a king who has never seen a war
  const ENEMY_SQUADS = { // who comes first when there are few of them. Nobody has swords while we are a village
    hills: ['archer', 'spear', 'spear', 'archer', 'sword', 'spear', 'archer', 'sword'],
    isle: ['sword', 'archer', 'spear', 'sword', 'archer', 'spear', 'sword', 'archer'],
    snow: ['spear', 'spear', 'militia', 'sword', 'spear', 'archer', 'sword', 'spear'],
    marsh: ['spear', 'archer', 'militia', 'spear', 'archer', 'sword', 'spear', 'archer'],
    woods: ['archer', 'spear', 'archer', 'spear', 'sword', 'archer', 'spear', 'sword'],
    dunes: ['rider', 'spear', 'rider', 'archer', 'rider', 'sword', 'rider', 'spear'],
  };
  const SWORDS_FROM_RANK = 2;
  const town = () => kingdom.part('town');
  const army = () => kingdom.part('army');
  const regular = (who) => kingdom.part('regulars')?.people[who] ?? { yeses: 0, seen: [], said: false };

  // Whom we can call: only somebody who has got something from us. The first who can come comes first.
  const HELPERS = {
    smoulder: { name: 'Smoulder', unit: 'dragon', isReady: () => regular('smoulder').yeses >= 2 },
    bramble: { name: 'Colonel Bramble', unit: 'rider', gift: { attack: 1 }, isReady: () => regular('bramble').yeses >= 2 },
    bruna: { name: 'Bruna', unit: 'sword', gift: { attack: 1 }, isReady: () => town().levelOf('smithy') > 0 },
    hazel: { name: 'Hazel', unit: 'archer', gift: { range: 1 }, isReady: () => town().levelOf('woodcutter') > 0 },
    button: { name: 'Sir Button', unit: 'spear', gift: { defence: 1 }, isReady: () => regular('button').said },
    mira: { name: 'Harold and his flock', unit: 'sheep', isReady: () => true },
  };

  const ODDS_WORDS = [{ from: 0.85, word: 'We are stronger.' }, { from: 0.6, word: 'It looks good for us.' }, { from: 0.4, word: 'Nobody knows how this ends.' }, { from: 0.15, word: 'They are stronger.' }, { from: 0, word: 'They are a lot stronger.' }];
  const howMany = (count, one, many) => (count === 1 ? one : `${count} ${many}`);

  class War {
    constructor() {
      this.example = {
        now: maybe({ id: isCountry, step: isStep, on: wholeFrom(0), battles: wholeFrom(0), isCalled: false, holes: wholeFrom(0), helpers: [''], seed: wholeFrom(0) }),
        last: maybe(isCountry), land: listed(wholeFrom(0, WAR.fields.most)), fallen: wholeFrom(0), fought: wholeFrom(0), rests: listed(wholeFrom(0)),
        after: [{ name: '', on: wholeFrom(0) }], told: listed(wholeFrom(0)), envied: wholeFrom(0), owed: maybe({ change: (change) => isChange(change), isWon: false, text: '' }),
      };
      this.now = undefined; // the war that goes on
      this.last = undefined; // who has attacked us the last time
      this.land = {}; // id -> how many fields we have won from there
      this.fallen = 0; // people of ours who did not come home, in the whole reign
      this.fought = 0; // battles
      this.rests = {}; // helper -> the day from which he can come again
      this.after = []; // who still comes because of the last battle
      this.told = {}; // name of one of them -> the day when he was here
      this.envied = 0; // the day on which a neighbour has heard of the potatoes
      this.owed = undefined; // what the last battle has brought or taken, until the king has seen its end
    }

    // The war as countries knows it, with our side of it. Kingdoms from before the battle begin here, too.
    get current() {
      const { enemy } = countries;
      if (!enemy) this.now = undefined;
      else if (this.now?.id !== enemy) {
        this.now = { id: enemy, step: 'call', on: kingdom.day + 1, battles: 0, isCalled: false, holes: 0, helpers: [], seed: 0 };
        this.last = enemy;
      }
      return this.now;
    }

    // Nobody attacks a king who never had the chance to get a soldier, at least not for a while.
    canBegin(day) {
      return army().wasOffered || day >= WAR.waitsUntil;
    }

    goTo(step, on) {
      Object.assign(this.now, { step, on });
    }

    // ---- who comes to the hall because of it, see pressing() in visitors.js
    visits(day) {
      const { current } = this;
      const steps = current && day >= current.on ? this.stepVisits(current, day) : [];
      const others = this.after.filter(({ on }) => day >= on).map(({ name }) => name);
      return [...steps, ...others].map((name) => [name, WAR.asksAgain]);
    }

    stepVisits({ step, battles }, day) {
      if (step === 'call') return [this.fallen > 0 ? 'war-call-again' : 'war-call'];
      if (step === 'battle') return [battles > 0 ? 'war-battle-again' : 'war-battle'];
      return step === 'help' ? this.helpNames(day) : [];
    }

    // One of our friends, or the man with the hole. Who has never helped comes first.
    helpNames(day) {
      const { helpers, holes } = this.now;
      const isFree = (who) => HELPERS[who].isReady() && !helpers.includes(who) && day >= (this.rests[who] ?? 0) && !kingdom.part('cells')?.isAway(who);
      const friends = helpers.length < WAR.helpers ? Object.keys(HELPERS).filter(isFree).map((who) => `war-help-${who}`) : [];
      const digs = town().levelOf('wall') > 0 && holes === 0 ? ['war-dig'] : [];
      const all = friends.length > 1 ? [...friends.slice(0, -1), ...digs, ...friends.slice(-1)] : [...digs, ...friends];
      return all.sort((one, other) => (this.told[one] ?? 0) - (this.told[other] ?? 0));
    }

    wantsPeace(day) {
      const { current } = this;
      return current?.step === 'won' && day >= current.on;
    }

    // ---- the answers
    hear(name, deeds, accepted) {
      const [kind, step] = name.split('-');
      const { day } = kingdom;
      this.told[name] = day;
      if (kind === 'army') army().hear(name, accepted);
      if (kind === 'after') this.after = this.after.filter((one) => one.name !== name);
      deeds.forEach(([deed, what]) => this.does(deed, what));
      if (kind !== 'war' || !this.current || step === 'battle') return;
      const next = step === 'call' ? 'help' : 'battle';
      if (WAR.steps.indexOf(next) > WAR.steps.indexOf(this.now.step)) this.goTo(next, day + 1);
    }

    // What the lines with "&" say, see army-words.js.
    does(deed, what) {
      if (deed === 'morale') army().cheer(Number(what));
      else if (deed === 'recruit') army().recruit(what);
      else if (!this.current) return;
      else if (deed === 'call') this.now.isCalled = true;
      else if (deed === 'dig') this.now.holes += 1;
      else if (deed === 'help') this.now.helpers = [...this.now.helpers, what];
      else if (deed === 'fight' || deed === 'alone') this.begin(deed === 'alone');
    }

    // The peace of visitors.js was refused.
    goesOn() {
      if (!this.current) return;
      this.now.battles += 1;
      this.now.isCalled = false;
      this.goTo('call', kingdom.day + WAR.comesAgainIn);
    }

    // ---- the battle
    begin(isAlone) {
      this.now.seed = Math.floor(Math.random() * 2 ** 31);
      this.goTo('fight', kingdom.day);
      if (isAlone) this.fightAlone(true);
      this.show();
    }

    // The window opens as soon as nothing else happens. When there is nothing to look at, only the end is told.
    show() {
      windowQueue.add('calm', () => {
        if (this.owed) {
          this.settle();
          return null;
        }
        if (this.current?.step !== 'fight') return null;
        battleView.open(this.battle(), (result) => this.finish(result)).then(() => this.settle());
        return battleView;
      });
    }

    fightAlone(isWithoutKing) {
      this.finish(fight(this.battle(isWithoutKing)));
    }

    // Everything that battle/rules.js needs to know.
    battle(isWithoutKing = false) {
      const { id, seed, helpers, holes, isCalled } = this.current;
      const { strength, perk } = countries.traits[id];
      const ground = borderlandWith(countries.realm, id);
      const allies = Object.keys(countries.pacts);
      const effect = (name) => countries.allyEffect(name) ?? 0;
      const morale = army().mood + WAR.tavern * town().levelOf('tavern') + effect('morale') - (court.mood < WAR.sad.under ? WAR.sad.by : 0) - (isWithoutKing ? WAR.alone : 0);
      const battle = {
        seed, with: id, isCoast: !ground.isShared, land: { hill: this.shareOf(ground.hill), tree: this.shareOf(ground.tree), water: this.shareOf(ground.water) / 2 },
        town: {
          wall: Math.min(TOWN_TOP_LEVEL, town().levelOf('wall') + (effect('defenceAtHome') > 0 ? 1 : 0)), stakes: Math.min(3, town().levelOf('woodcutter') + holes),
          equipment: Math.min(3, town().levelOf('smithy') + effect('equipment')), stable: town().levelOf('stable'),
        },
        ours: this.oursFor({ helpers, isCalled, allies }), theirs: this.theirsFor(id, strength),
        morale: { ours: clamp(morale, 0, 100), theirs: WAR.usualMorale + (COUNTRY_PERKS[perk].effect.morale ?? 0) },
        perks: { ours: allies.map((ally) => countries.traits[ally].perk), theirs: [perk] },
      };
      return { ...battle, says: this.saysBefore(id, battle) };
    }

    // The map counts things near the border, the field wants a part of its squares.
    shareOf(count) {
      return Math.min(0.2, 0.03 + count * 0.02);
    }

    oursFor({ helpers, isCalled, allies }) {
      const squadsOf = (id) => (countries.relation[id] >= WAR.allies.closeFrom ? WAR.allies.close : WAR.allies.usual);
      const unitOf = (id) => countries.effectOf(id, 'unit') ?? 'spear';
      const own = army().all.map(({ unit, men, at }) => ({ unit, men, at, from: 'army' }));
      const friends = helpers.map((who) => { const { name, unit, gift } = HELPERS[who]; return { unit, men: UNITS[unit].men, who, name, from: 'called', ...(gift && { gift }) }; });
      const allied = allies.flatMap((id) => Array.from({ length: squadsOf(id) }, () => ({ unit: unitOf(id), men: UNITS[unitOf(id)].men, country: id, from: 'ally' }))).slice(0, WAR.allies.most);
      const people = Array.from({ length: isCalled ? this.squadsOfPeople : 0 }, () => ({ unit: 'militia', men: UNITS.militia.men, from: 'people' }));
      return [...own, ...friends, ...allied, ...people].slice(0, WAR.most);
    }

    get squadsOfPeople() {
      return Math.max(1, Math.min(town().levelOf('houses'), Math.floor(court.amountOf('people') / WAR.peopleForSquad)));
    }

    theirsFor(id, strength) {
      const { least, most, strength: forOne, rank, fewer } = WAR.squads;
      const count = clamp(Math.round(strength / forOne + court.rank * rank) - (this.fought === 0 ? fewer : 0), least, most) - this.now.battles;
      return Array.from({ length: Math.max(2, count) }, (_, i) => {
        const wanted = ENEMY_SQUADS[id][i];
        const unit = wanted === 'sword' && court.rank < SWORDS_FROM_RANK ? 'spear' : wanted;
        return { unit, men: UNITS[unit].men, country: id, from: 'enemy' };
      });
    }

    // What can be won and lost, as numbers. The gold that we can lose is a part of what is there now.
    stakes(id) {
      const { win } = countries.wars[id].stakes;
      const { lose } = stakesOf(countries.traits[id].strength, court.size);
      const isFirst = this.now.battles === 0;
      return {
        win: { gold: Math.round((win.gold * WAR.laterGold ** this.now.battles) / 10) * 10, land: Math.min(win.land, WAR.fields.most - (this.land[id] ?? 0)), thanks: isFirst ? win.thanks : 0 },
        lose: { gold: Math.max(0, Math.round((court.amountOf('gold') * lose.gold) / 10) * 10), people: Math.round(court.amountOf('people') * lose.people), building: lose.building },
      };
    }

    // The page before a battle. It is the only place in the game where an answer has numbers before it is given.
    saysBefore(id, battle) {
      const { win, lose } = this.stakes(id);
      const chance = oddsOf(battle);
      return {
        title: `${COUNTRIES[id].title} at your wall`, odds: ODDS_WORDS.find(({ from }) => chance >= from).word,
        win: [`${win.gold} gold`, ...(win.land > 0 ? [howMany(win.land, 'A new field at the border', 'new fields at the border')] : []), ...(win.thanks > 0 ? [`${COUNTRIES[this.friendOf(id)].title} will like you more`] : [])],
        lose: [...(lose.gold > 0 ? [`${lose.gold} gold`] : []), 'One house in the town loses a level', 'People die, and not only soldiers'],
      };
    }

    // Whoever does not like our enemy.
    friendOf(id) {
      return COUNTRY_IDS.find((other) => COUNTRIES[other].grudge === id && other !== id) ?? COUNTRIES[id].grudge;
    }

    // ---- after it
    // Some of those who fell get up again, and some never do.
    deadOf({ ours }) {
      const { share, chapel, most } = WAR.dead;
      const fell = ours.filter(({ from }) => ['army', 'people'].includes(from)).reduce((sum, squad) => sum + squad.fell, 0);
      const saved = countries.allyEffect('saved') ?? 0;
      const dead = fell * share * (1 - chapel * town().levelOf('chapel')) * (1 - saved) * court.size;
      return Math.min(Math.round(dead), Math.floor(court.amountOf('people') * most));
    }

    // Called once, when the fight is decided. Everything is counted now, and what it brings or takes is seen later, see settle().
    // Returns what stands on the last page.
    finish(result) {
      const { id } = this.current;
      const { isWon } = result;
      const { win, lose } = this.stakes(id);
      const dead = this.deadOf(result);
      const others = isWon ? 0 : lose.people;
      this.fought += 1;
      this.fallen += dead + others;
      army().comeHome(result.ours.filter(({ at }) => at !== undefined));
      army().cheer(isWon ? WAR.cheers.won : WAR.cheers.lost);
      result.ours.filter(({ who, men }) => who && men === 0).forEach(({ who }) => { this.rests[who] = kingdom.day + WAR.rests; });
      const lines = isWon ? this.win(id, win) : this.lose(id, lose);
      const change = { gold: isWon ? win.gold : -lose.gold, people: -(dead + others), mood: isWon ? WAR.mood.won : WAR.mood.lost };
      const deadLine = dead + others === 0 ? 'Everybody came home.' : howMany(dead + others, 'One of our people is dead.', 'of our people are dead.');
      this.owed = { change, isWon, text: `${isWon ? `You have won against ${this.enemyName(id)}.` : `${this.enemyName(id, true)} took what they wanted, and went home.`} ${deadLine}` };
      this.expect({ isWon, dead, hasFled: result.ours.some(({ hasFled, from }) => hasFled && from === 'people'), hasLand: isWon && win.land > 0 });
      return { title: isWon ? 'They go home' : 'They are in the town', lines: [...lines, deadLine] };
    }

    win(id, { gold, land, thanks }) {
      if (land > 0) this.land = { ...this.land, [id]: (this.land[id] ?? 0) + land };
      if (thanks > 0) countries.change(this.friendOf(id), thanks, `our battle against ${this.enemyName(id)}`);
      this.goTo('won', kingdom.day + 1);
      return [`They left ${gold} gold behind.`, ...(land > 0 ? [howMany(land, 'One field at the border is ours now.', 'fields at the border are ours now.')] : [])];
    }

    lose(id, { gold }) {
      const house = town().loseLevel();
      countries.endWar(id);
      kingdom.part('country-visitors').calmDown(id);
      this.now = undefined;
      return [...(gold > 0 ? [`They took ${gold} gold.`] : []), ...(house ? [house] : [])];
    }

    enemyName(id, isFirstWord = false) {
      const { title } = COUNTRIES[id];
      return isFirstWord ? title : title.replace(/^The/, 'the');
    }

    // Now it is really paid, and the king sees it.
    settle() {
      if (!this.owed) return;
      const { change, isWon, text } = this.owed;
      this.owed = undefined;
      const goods = kingdom.give(withoutPoints(change, court.amountOf('people')));
      kingdom.game.outcome.ribbon.tell({ text, goods, name: isWon ? 'After the battle' : 'After the defeat', isGolden: isWon });
      kingdom.storybook.news.push(text);
    }

    // Who comes in the next days: somebody who has lost somebody, and somebody else. Who has not been here for the longest time first.
    expect({ isWon, dead, hasFled, hasLand }) {
      const first = (names) => [...names].sort((one, other) => (this.told[one] ?? 0) - (this.told[other] ?? 0))[0];
      const mourning = dead > 0 ? [first(['after-widow', 'after-boots'])] : [];
      const names = isWon
        ? [...mourning, first(['after-prisoner', 'after-vaunt']), ...(hasLand ? ['after-fields'] : []), ...(dead > 0 ? ['after-stone'] : [])]
        : ['after-roof', ...(hasFled ? ['after-boy'] : mourning), ...(dead > 0 ? ['after-stone'] : [])];
      const from = kingdom.day + (isWon ? 2 : 1);
      this.after = names.slice(0, 3).map((name, i) => ({ name, on: from + i * 2 }));
    }

    // ---- the days
    start() {
      if (this.owed || this.current?.step === 'fight') this.show(); // the page was closed in the middle of it
    }

    morning(day) {
      if (this.owed) this.settle();
      const hasSeenWar = COUNTRY_IDS.some((id) => kingdom.has(`war-${id}`));
      if (this.envied > 0 || hasSeenWar || day < ENVY.from || court.rank < VISITORS_FROM_RANK.country || !kingdom.part('neighbours').isKnown) return;
      const [id] = COUNTRY_IDS.filter((one) => !countries.isAllied(one)).sort((one, other) => countries.relation[one] - countries.relation[other]);
      if (!id) return;
      this.envied = day;
      if (countries.relation[id] <= ENVY.relation) return;
      countries.change(id, ENVY.relation - countries.relation[id], ENVY.why);
      kingdom.storybook.news.push(`${COUNTRIES[id].ruler} has heard about your potatoes. All of them.`);
    }

    // Nobody goes to bed in the middle of a battle.
    night() {
      if (this.current?.step === 'fight') this.fightAlone(false);
      this.settle();
    }

    // The bread of the fields that we have won, for the morning in army.js.
    harvest() {
      const fields = Object.values(this.land).reduce((sum, count) => sum + count, 0);
      return court.scaled({ bread: fields * WAR.fields.bread });
    }

    // For the card of the country on the map.
    get word() {
      const { current } = this;
      if (!current) return '';
      if (current.step === 'won') return 'They have lost the battle.';
      const left = WAR.steps.length - 1 - WAR.steps.indexOf(current.step) + Math.max(0, current.on - kingdom.day);
      if (current.step === 'fight' || left === 0) return 'They are here.';
      return `They will be here ${left === 1 ? 'tomorrow' : `in ${left} days`}.`;
    }

    // The names in braces, wherever somebody says them, see courtScales.sized().
    named(text) {
      if (!text.includes('{')) return text;
      const id = countries.enemy ?? this.last ?? COUNTRY_IDS[0];
      return text.replaceAll('{Enemy}', this.enemyName(id, true)).replaceAll('{enemy}', this.enemyName(id)).replaceAll('{ruler}', COUNTRIES[id].ruler);
    }

    moved(difference) {
      const later = (day) => Math.max(0, day + difference);
      if (this.now) this.now.on = later(this.now.on);
      this.after = this.after.map(({ name, on }) => ({ name, on: later(on) }));
      this.rests = movedDays(this.rests, difference);
      this.told = movedDays(this.told, difference);
      if (this.envied > 0) this.envied = Math.max(1, later(this.envied));
    }

    // ---- saving
    pack() {
      const { now, last, land, fallen, fought, rests, after, told, envied, owed } = this;
      return { ...(now && { now: { ...now, helpers: [...now.helpers] } }), ...(last && { last }), land: { ...land }, fallen, fought, rests: { ...rests }, after: after.map((one) => ({ ...one })), told: { ...told }, envied, ...(owed && { owed }) };
    }

    unpack({ now, last, land, fallen, fought, rests, after, told, envied, owed }) {
      const known = Object.fromEntries(Object.entries(land).filter(([id]) => isCountry(id)));
      const helpers = now?.helpers.filter((who) => who in HELPERS);
      Object.assign(this, { now: now && { ...now, helpers }, last, land: known, fallen, fought, rests: { ...rests }, after: after.map((one) => ({ ...one })), told: { ...told }, envied, owed });
    }
  }
  const isCountry = (id) => id in COUNTRIES;
  const isStep = (step) => [...WAR.steps, 'fight', 'won'].includes(step);

  kingdom.add('war', new War());
}
