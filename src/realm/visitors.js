// Who comes to the throne because of the six countries: their messengers, our own people from the border, rulers who offer an
// alliance, allies who want something, neighbours who are angry, and at last the one who asks for peace. What they say and what
// it does stands in realm/words.js, what the countries think of us in realm/relations.js. Here is only who comes when.
// They have a place of their own every second day, and every day while somebody is waiting for an answer, see placesIn(). The
// messengers with the letters of life/neighbours.js share it with them. Those who come because of a war or of the army stand in
// realm/army-words.js. When they come is decided in war.js and army.js, but this is their place in the day, too.
{
  const COMES = {
    peace: { again: 5 }, // days until somebody asks for peace once more
    tension: { again: 3 }, // days between two bad messages of the same country
    pact: { again: 8 }, // after a no
    ally: { every: 6, again: 24 }, // days between two wishes of an ally, and a year until he comes with the same one
    general: { again: 48 }, // two years
  };
  const PLACE = { from: 6, every: 2, letterAfter: 6 }; // the first day, the days between two of them, and the days until it is the turn of a letter again
  const CALM_FROM = -11; // back here a quarrel is forgotten, and it begins again with the first message
  const LAST_STEP = 3; // the third message is the last question before a war

  // The messengers of the four who write letters are known already. These two only come here.
  const NEW_ENVOYS = {
    woods: { name: 'Linden of the Woods', voice: 'alder', tone: 3.5, mark: 'scroll' },
    dunes: { name: 'Idris of the Dunes', voice: 'zahir', tone: 1.5, mark: 'scroll' },
  };
  const envoyOf = (id) => ({ rank: 'court', ...(NEW_ENVOYS[id] ?? neighbours().envoyOf(id)), look: neighbours().envoyLook(id) });
  const rulerOf = (id) => ({ name: COUNTRIES[id].ruler, rank: 'noble', ...RULER_VOICES[id], look: { id: `ruler-${id}`, animal: (layer, pose) => roundTable.drawFigure(id, layer, pose) } });
  const neighbours = () => kingdom.part('neighbours');
  // Somebody of court/regulars.js or of the guest book comes because of a war: he looks and sounds as always.
  const REGULAR_VISITS = { smoulder: 'bed', bramble: 'flag', button: 'giant' };
  const regularOf = (who) => {
    const { name, voice, tone, rank, mark, look } = specials.requestOf({ id: `special:regular:${who}-${REGULAR_VISITS[who]}` });
    return { name, voice, tone, ...(rank && { rank }), ...(mark && { mark }), look };
  };
  const guestOf = (who) => {
    const { name, look } = CAST.find(({ id }) => id === who);
    return { name, look, ...CAST_VOICES[who] };
  };

  // Visits that were here before the map, and are about one of the countries: what a yes and a no do, and what is remembered.
  const OLDER_VISITS = {
    'moira-the-moat#2': { about: 'his moat', yes: { hills: 10 }, no: { hills: -8 } },
    'lodger-moira-stays': { about: 'his moat', yes: { hills: 8 }, no: { hills: -5 } },
    'place-street-castle': { about: 'the wind machine', yes: { hills: -10 }, no: { hills: 8 } },
    'place-day-gift': { about: 'his second Saturday', yes: { snow: 10 }, no: { snow: -6 } },
    'old-bedtime#2': { about: 'his bedtime', yes: { snow: 8 }, no: { snow: -6 } },
  };

  // ---- the rows with "@": id -> { who, about, yes: { hills: 12 }, no, answers }, and with "&" deeds: { yes: [['morale', '8']], no }
  const ENEMY = 'enemy'; // whoever we are at war with, or were the last time
  const partsOf = (text) => (text ?? '').split(',').map((part) => part.trim()).filter((part) => part && part !== '-');
  const readEffect = (text) => Object.fromEntries(partsOf(text).map((part) => {
    const [, id, by] = /^([a-z]+) (-?\d+)$/.exec(part) ?? [];
    if (!(id in COUNTRIES) && id !== ENEMY) throw new Error(`No country: "${part}"`);
    return [id, Number(by)];
  }));
  const readDeeds = (text) => partsOf(text).map((part) => part.split(' '));
  function readCountryRows(texts) {
    const rows = new Map();
    let name = null;
    texts.flatMap((text) => text.split('\n')).forEach((line) => {
      if (line.startsWith('# ')) [, name] = /^# special:country:(\S+)/.exec(line);
      if (line.startsWith('& ')) rows.get(name).deeds = Object.fromEntries(line.slice(2).split('|').map((cell, i) => [i === 0 ? 'yes' : 'no', readDeeds(cell)]));
      if (!line.startsWith('@ ')) return;
      const [who, about, yes, no, buttons] = line.slice(2).split('|').map((cell) => cell.trim());
      const [yesWord, noWord] = buttons?.split(' / ') ?? [];
      rows.set(name, { name, who, about, yes: readEffect(yes), no: readEffect(no), ...(buttons && { answers: { yes: yesWord, no: noWord } }) });
    });
    return rows;
  }
  const ROWS = readCountryRows([...COUNTRY_TEXTS, ...ARMY_TEXTS]);
  const CHAINS = /^(pact|ally|tension|peace|war|after|army)-/;
  const GENERAL = [...ROWS.keys()].filter((name) => !CHAINS.test(name));
  const chainOf = (name) => { const [kind, id, step] = name.split('-'); return CHAINS.test(name) ? { kind, id, step: Number(step) || 0 } : { kind: 'general' }; };

  const war = () => kingdom.part('war');

  class CountryVisitors {
    constructor() {
      const per = (example) => Object.fromEntries(COUNTRY_IDS.map((id) => [id, example]));
      this.example = { calledOn: wholeFrom(0), letterOn: wholeFrom(0), asked: listed(wholeFrom(0)), quarrel: per(wholeFrom(0, LAST_STEP)), quarrelOn: per(wholeFrom(0)), allyOn: per(wholeFrom(0)) };
      this.calledOn = 0; // the last day on which one of them had the place
      this.letterOn = 0; // and the last one on which it was a letter
      this.asked = {}; // name of a request -> the day when it was asked last
      this.quarrel = per(0); // how many bad messages have come from there
      this.quarrelOn = per(0); // the day of the last one
      this.allyOn = per(0); // the day of the last wish of an ally
      this.rows = ROWS; // for the tests
    }

    // ---- their place in the day
    // A guest gives his place away, as for the clubs: the regulars and the special visitors have long stories that must not wait.
    // The place stays theirs until the day is over, so the day never changes while it goes on.
    placesIn(day, places) {
      if (this.calledOn !== day && (!this.isDue(day) || this.canWait(day, places))) return places;
      const at = places.lastIndexOf(GUEST);
      return places.map((kind, i) => (i === at ? 'country' : kind));
    }

    // Whoever builds in the town goes first. So the two take turns, and no day loses two of its guests to them.
    canWait(day, places) {
      return places.includes('town') && neighbours().isKnown && this.pressing(day).length === 0;
    }

    isDue(day) {
      if (court.rank < VISITORS_FROM_RANK.country || day < PLACE.from || this.calledOn >= day) return false;
      return day >= this.calledOn + PLACE.every || (neighbours().isKnown && this.pressing(day).length > 0);
    }

    // Whoever has this place today, or null. The first one always brings a letter: with it the countries come on the map.
    visitorFor(present, day) {
      if (!this.isDue(day)) return null;
      const isTurnOfLetter = !neighbours().isKnown || (this.pressing(day).length === 0 && day >= this.letterOn + PLACE.letterAfter);
      const letter = isTurnOfLetter ? neighbours().nextSpecial(present, day) : null;
      const request = letter ?? this.next(present, day);
      if (!request) return null;
      this.calledOn = day;
      if (letter) this.letterOn = day;
      return courtScales.weigh(request);
    }

    // ---- who comes next
    rested(name, days, day) {
      return !(name in this.asked) || day >= this.asked[name] + days;
    }

    personOf({ who }) {
      const [kind, id] = who.split(' ');
      if (kind === 'envoy') return envoyOf(id);
      if (kind === 'ruler') return rulerOf(id);
      if (kind === 'regular') return regularOf(id);
      return { rank: 'court', ...(personNamed(kind) ?? guestOf(kind)) };
    }

    // Nobody asks for peace before there was a battle.
    peace(day) {
      const { enemy } = countries;
      return enemy && war().wantsPeace(day) ? [[`peace-${enemy}`, COMES.peace.again]] : [];
    }

    // The angriest one first. The last question comes only from somebody who is ready for a war, and only one war at a time.
    tension(day) {
      const isReady = (id) => {
        const from = this.quarrel[id] < LAST_STEP - 1 ? 'tense' : 'war-danger';
        const isAngry = countries.relation[id] < RELATION_STATES[RELATION_STATES.findIndex((state) => state.id === from) - 1].from;
        return isAngry && !countries.isAtWar(id) && !(from === 'war-danger' && (countries.enemy || !war().canBegin(day))) && day >= this.quarrelOn[id] + COMES.tension.again;
      };
      const angry = COUNTRY_IDS.filter(isReady).sort((one, other) => countries.relation[one] - countries.relation[other]);
      return angry.map((id) => [`tension-${id}-${Math.min(LAST_STEP, this.quarrel[id] + 1)}`, COMES.tension.again]);
    }

    pact() {
      return COUNTRY_IDS.filter((id) => countries.stateOf(id).id === 'ally-ready').map((id) => [`pact-${id}`, COMES.pact.again]);
    }

    ally(day) {
      return Object.keys(countries.pacts).filter((id) => day >= this.allyOn[id] + COMES.ally.every).flatMap((id) => [1, 2].map((turn) => [`ally-${id}-${turn}`, COMES.ally.again]));
    }

    // What the soldiers want, and the recruits. It can wait a day, so it is not among the pressing ones, as long as nobody is angry.
    army(day) {
      return kingdom.part('army').wishes(day).map((name) => [name, 1]);
    }

    recruits(day) {
      return this.hasQuarrel && !countries.enemy ? kingdom.part('army').recruits(day).slice(0, 1).map((name) => [name, 2]) : [];
    }

    get hasQuarrel() {
      return COUNTRY_IDS.some((id) => this.quarrel[id] > 0);
    }

    // Nobody asks for something that is about a country with which we are at war. Every second time it is about the country that
    // feels the most for us, good or bad: so something grows out of the answers.
    general() {
      const about = (name) => Object.keys({ ...ROWS.get(name).yes, ...ROWS.get(name).no });
      const names = GENERAL.filter((name) => !about(name).some((id) => countries.isAtWar(id)));
      const at = Math.floor(Math.random() * names.length);
      const mixed = [...names.slice(at), ...names.slice(0, at)];
      const [closest] = [...COUNTRY_IDS].sort((one, other) => Math.abs(countries.relation[other]) - Math.abs(countries.relation[one]));
      const isFirst = (name) => about(name)[0] === closest;
      const order = Math.random() < 0.5 ? [...mixed.filter(isFirst), ...mixed.filter((name) => !isFirst(name))] : mixed;
      return order.map((name) => [name, COMES.general.again]);
    }

    pressing(day) {
      return [...war().visits(day), ...this.peace(day), ...this.tension(day), ...this.recruits(day), ...this.pact(), ...this.ally(day)].filter(([name, again]) => this.rested(name, again, day));
    }

    next(present, day) {
      if (!neighbours().isKnown) return null;
      const wishes = [...this.pressing(day), ...this.army(day), ...this.general().filter(([name, again]) => this.rested(name, again, day))];
      const [name] = wishes.find(([one]) => !present.includes(this.personOf(ROWS.get(one)).name)) ?? [];
      if (!name) return null;
      this.asked[name] = day;
      return this.requestOf(name);
    }

    requestOf(name) {
      const row = ROWS.get(name);
      if (!row) return null;
      return { id: specialId('country', name), countryRow: name, ...this.personOf(row), words: '', thanks: '', sorry: '', change: {}, ...(row.answers && { answers: row.answers }) };
    }

    // ---- what comes of it
    answered(request, accepted) {
      const older = OLDER_VISITS[request.rowId];
      if (older) this.tell(older, accepted);
      if (request.countryRow) this.hear(request.countryRow, accepted);
    }

    // The one door for every decision that moves a relation.
    tell(row, accepted) {
      Object.entries(accepted ? row.yes : row.no).forEach(([id, by]) => countries.change(id === ENEMY ? war().last : id, by, row.about));
    }

    hear(name, accepted) {
      const { kind, id, step } = chainOf(name);
      const row = ROWS.get(name);
      this.tell(row, accepted);
      if (['war', 'after', 'army'].includes(kind)) war().hear(name, row.deeds?.[accepted ? 'yes' : 'no'] ?? [], accepted);
      if (kind === 'pact' && accepted) {
        countries.makePact(id);
        this.allyOn[id] = kingdom.day;
      } else if (kind === 'ally') this.allyOn[id] = kingdom.day;
      else if (kind === 'peace' && accepted) {
        countries.endWar(id);
        this.calmDown(id);
      } else if (kind === 'peace') war().goesOn();
      else if (kind === 'tension') {
        this.quarrelOn[id] = kingdom.day;
        this.quarrel[id] = step < LAST_STEP ? step : 1; // whoever gave in has only won some time
        if (step === LAST_STEP && !accepted) countries.declareWar(id, row.about);
      }
    }

    // After a war a quarrel begins again with its first message.
    calmDown(id) {
      this.quarrel[id] = 0;
      this.quarrelOn[id] = kingdom.day;
    }

    morning() {
      COUNTRY_IDS.filter((id) => countries.relation[id] >= CALM_FROM).forEach((id) => { this.quarrel[id] = 0; });
    }

    moved(difference) {
      ['asked', 'quarrelOn', 'allyOn'].forEach((days) => { this[days] = movedDays(this[days], difference); });
      Object.assign(this, movedDays({ calledOn: this.calledOn, letterOn: this.letterOn }, difference));
    }

    // ---- saving
    pack() {
      const { calledOn, letterOn, asked, quarrel, quarrelOn, allyOn } = this;
      return { calledOn, letterOn, asked: { ...asked }, quarrel: { ...quarrel }, quarrelOn: { ...quarrelOn }, allyOn: { ...allyOn } };
    }

    unpack({ calledOn, letterOn, asked, quarrel, quarrelOn, allyOn }) {
      this.asked = Object.fromEntries(Object.entries(asked).filter(([name]) => ROWS.has(name)));
      Object.assign(this, { calledOn, letterOn, quarrel: { ...quarrel }, quarrelOn: { ...quarrelOn }, allyOn: { ...allyOn } });
    }
  }

  const visitors = kingdom.add('country-visitors', new CountryVisitors());
  SPECIALS.country = { from: Infinity, every: 1, next: () => null, requestOf: (name) => visitors.requestOf(name) }; // their place in the day comes from placesIn()
}
