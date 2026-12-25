// "Who was it?" About every tenth day something has happened in the night: somebody has bitten the big cheese, or the old king has a
// moustache. The king solves it by listening. Somebody runs in with the news as the first guest of the day, three or four of the guests are
// suspects, one of them has seen something, and the last one brings all suspects back: the king points at one, or lets them all go.
// The words are in court/words/cases.js, the people in cases-people.js, and the slate and the row of suspects in cases-view.js.
//
// Such a day has as many guests as every other one, but all of them belong to the case. Whoever else was due comes a day later, as on the
// days of life/special-days.js. It never comes beside a feast, a trial, a hard time or while the town packs.
const CASE_RULES = {
  first: { from: 8, to: 9 }, // the day of the first one: the first week has the usual rules
  rest: { from: 7, to: 9 }, // days from one to the next one, and often some more, because a hard time or a journey holds it up
  keepsakeAfter: 3, thiefAfter: 5, // solved cases
  luck: 0.6, // how often a king without a picture points at the right one, see tools/balance/court.js
};
const CASE_HURTS = 3; // so many ways to be hurt

const cases = (() => {
  const isCase = (request) => isSpecial(request) && specialKind(request) === 'case';
  const anyBetween = ({ from, to }) => from + Math.floor(Math.random() * (to - from + 1));
  const inAnyOrder = (list) => list.map((one) => ({ one, turn: Math.random() })).sort((a, b) => a.turn - b.turn).map(({ one }) => one);
  const cellsOf = (text) => text.split('|').map((cell) => cell.trim());
  const suspectsOf = (kind) => [...CASES[kind].suspects, ...(CASES[kind].isCallerSuspect ? [CASES[kind].caller] : [])];
  const LAST_CHAPTER = Math.max(...Object.values(CASES).map(({ chapter = 0 }) => chapter));
  const NOBODY = ''; // this place of the day is for somebody who has nothing to do with it

  // ---- the requests. Each of them is known by its name alone, so a saved queue finds them again: "cheese~1" is the one with the news
  // when the second truth of the cheese is true, "cheese+gus~1" a suspect, "+saw" the witness, "+row" the evening, "+end-gus" the last
  // question of the culprit, "+seen-gus" how he is seen on the next morning, and "hurt-2~gus" an innocent one.
  function requestOf(name) {
    const [base, extra = '0'] = name.split('~');
    if (base.startsWith('hurt-')) return hurtRequest(base, extra);
    const [kind, role = 'call'] = base.split('+');
    const truth = Object.hasOwn(CASES, kind) ? CASES[kind].truths[Number(extra)] : null;
    if (!truth) return null;
    const [part, who] = role.split('-');
    const about = { kind, truth, index: Number(extra), who };
    if (part === 'row') return rowRequest(about);
    if (part === 'end' || part === 'seen') return Object.hasOwn(CASES[kind].culprits, who) ? { end: endRequest, seen: seenRequest }[part](about) : null;
    if (part === 'call') return asking(about, CASES[kind].caller, { row: kind, pages: cellsOf(truth.news) });
    if (part === 'saw') return witnessRequest(about);
    if (!Object.hasOwn(truth.clues, part)) return null;
    const [signs, words] = cellsOf(truth.clues[part]);
    return asking(about, part, { row: `${kind}+${part}`, pages: [words], signs: signs.split(' ') });
  }

  // Somebody with a row in COURT_TEXTS. "pages" are the bubbles before his question; the last of them is the clue.
  function asking({ index }, key, { row, pages, signs = [], item }) {
    const request = { ...casePeople.personOf(key, signs, item), id: specialId('case', `${row}~${index}`), clueAt: pages.length - 1 };
    return spoken(Object.assign(request, courtScales.layerOf(courtScales.rows.get(specialId('case', row)), request)), pages);
  }
  const spoken = (request, pages) => Object.assign(request, { dialogue: [...pages, request.words].map((words) => ({ side: 'left', words })) });

  // He says more when the king has promised something, and that is only known when he stands before the throne.
  function witnessRequest(about) {
    const { kind, truth } = about;
    const pages = [...cellsOf(truth.saw), ...(part.now?.isPromised ? [truth.more] : [])];
    const request = asking(about, CASES[kind].witness, { row: `${kind}+saw`, pages });
    request.atThrone = () => witnessRequest(about);
    return request;
  }

  // A mild and a strict answer look the same on the buttons, so his face says which one it was.
  function endRequest({ kind, index, who }) {
    const { why, buttons: [yes, no], speaker = who } = CASES[kind].culprits[who];
    const request = asking({ index }, speaker, { row: `${kind}+end-${who}`, pages: cellsOf(why), item: speaker === who ? casesView.thingOf(kind) : undefined });
    const isStrict = (request.court.yes.mood ?? 0) < (request.court.no.mood ?? 0);
    return Object.assign(request, { answers: { yes, no }, isStep: true, clueAt: undefined, moods: isStrict ? { yes: 'sad', no: 'happy' } : { yes: 'happy', no: 'sad' } });
  }

  function seenRequest({ kind, index, who }) {
    const { name, seen } = CASES[kind].culprits[who];
    const person = name ? { name, look: null } : casePeople.personOf(who, [], casesView.thingOf(kind));
    return { ...person, id: specialId('case', `${kind}+seen-${who}~${index}`), words: seen, change: {}, changeIfRefused: {} };
  }

  function hurtRequest(base, key) {
    const row = courtScales.rows.get(specialId('case', base));
    if (!row) return null;
    const person = casePeople.personOf(casePeople.has(key) ? key : 'poppy');
    const named = (outcome) => ({ ...outcome, news: outcome.news.replaceAll('{name}', person.name) });
    const request = { ...person, id: specialId('case', `${base}~${key}`), isStep: true, answers: { yes: 'Say sorry', no: 'Say nothing' } };
    return spoken(Object.assign(request, courtScales.layerOf({ ...row, later: { yes: row.later.yes, no: row.later.no.map(named) } }, request)), []);
  }

  // The last guest of the day. What an answer moves is only known when the king has pointed at somebody.
  function rowRequest({ kind, truth, index }) {
    const { captain, captainKnowsYou, known, witness, two, question, letAllGo } = CASE_WORDS;
    const greeting = part.solved >= CASE_RULES.keepsakeAfter ? captainKnowsYou : captain;
    const isPair = truth.who.includes(' ');
    const pages = [greeting, `${known} ${truth.sign}`, `${witness} ${truth.note}`, ...(isPair ? [two] : [])];
    const request = { ...casePeople.personOf('captain'), id: specialId('case', `${kind}+row~${index}`), words: question, change: {}, changeIfRefused: {}, answers: { yes: 'Point at one', no: letAllGo }, suspects: suspectsOf(kind) };
    request.follow = (accepted) => part.judge(request, { kind, truth, index }, accepted);
    return spoken(request, pages);
  }

  // ================================================================
  class Cases {
    constructor() {
      const known = (id) => Object.hasOwn(CASES, id);
      this.example = {
        now: maybe({ kind: known, truth: wholeFrom(0, 1), day: wholeFrom(1), order: [''], notes: [''], isPromised: false, isOver: false }),
        nextDay: wholeFrom(1), been: [{ kind: known, truth: wholeFrom(0, 1) }], solved: wholeFrom(0), chapter: wholeFrom(1),
      };
      this.now = undefined; // the last case, or the one of tomorrow: who comes in which order, and what stands on the slate
      this.nextDay = anyBetween(CASE_RULES.first);
      this.been = []; // all cases until now
      this.solved = 0;
      this.chapter = 1; // the next visit of the polite thief; after the last one he does not come any more
      this.pointedAt = undefined; // a name, as long as the suspects stand in the hall
    }

    // ---- when
    isOn(day) {
      return this.now?.day === day;
    }

    // The case of today, or null: { kind, index, title, truth ... }
    get today() {
      if (!kingdom.isReady || !this.isOn(kingdom.day)) return null;
      const { kind, truth } = this.now;
      return { ...CASES[kind], kind, index: truth, truth: CASES[kind].truths[truth] };
    }

    // Everybody of tomorrow joins the queue in the course of today, so it is known in the morning. The last case stays until then, because
    // the day after it has a plan of its own, see usualPlanOf() in audience.js.
    morning(day) {
      if (day + 1 >= this.nextDay && this.canBeginOn(day + 1)) this.begin(this.choose(), day + 1);
    }

    keepsRulersAway(day) {
      return this.isOn(day);
    }

    // A ruler who is only near waits a day, see keepsRulersAway(), and a king with debts can listen as well as a rich one.
    canBeginOn(day) {
      const hardTime = kingdom.part('hard-times');
      const isTaken = kingdom.part('special-days').isOn(day) || court.trial || kingdom.part('seasons')?.isFeastOn(day);
      const { audience } = kingdom;
      const isPlanned = audience.day >= day || audience.guestBook.plannedDay >= day || audience.guestBook.guestsOfDate();
      return !dailyKingdom && !kingdom.part('founders')?.isTooEarly('case', day) && !isTaken && !isPlanned && !hardTime.now && !court.isPacking && !hardTime.isTroubled && !kingdom.part('child')?.seat;
    }

    // Every case comes once before one comes again, and then it was somebody else. The thief comes between the others.
    choose() {
      const last = this.been.at(-1)?.kind;
      const isThiefDue = this.solved >= CASE_RULES.thiefAfter && this.chapter <= LAST_CHAPTER && !CASES[last]?.chapter;
      const usual = Object.keys(CASES).filter((kind) => !CASES[kind].chapter);
      const timesOf = (kind) => this.been.filter((one) => one.kind === kind).length;
      const least = Math.min(...usual.map(timesOf));
      const isEasy = (kind) => this.been.length >= (CASES[kind].from ?? (suspectsOf(kind).length > 3 ? 1 : 0));
      const fresh = usual.filter((kind) => timesOf(kind) === least && isEasy(kind) && kind !== last);
      const kind = isThiefDue ? Object.keys(CASES).find((one) => CASES[one].chapter === this.chapter) : oneOf(fresh);
      const before = this.been.findLast((one) => one.kind === kind);
      const count = CASES[kind].truths.length;
      return { kind, truth: before ? (before.truth + 1) % count : Math.floor(Math.random() * count) };
    }

    begin({ kind, truth }, day) {
      const { suspects } = CASES[kind];
      const between = inAnyOrder([...suspects, 'saw']);
      const strangers = Array(SPECIAL_DAY_GUESTS - 2 - between.length).fill(NOBODY);
      this.now = { kind, truth, day, order: ['call', ...between, ...strangers, 'row'], notes: [], isPromised: false, isOver: false };
      this.nextDay = day + anyBetween(CASE_RULES.rest);
      kingdom.part('feast-days')?.leaveDay(day);
    }

    // ---- who comes, see audience.js. "away" are the names in the hall. Whoever of them is due changes places with a later one.
    guestAt(place, away) {
      const { kind, truth, order } = this.now;
      const nameOf = (role) => (role === NOBODY ? '' : requestOf(`${kind}+${role}~${truth}`).name);
      const isMovable = (role) => role && !['call', 'row'].includes(role);
      if (isMovable(order[place]) && away.includes(nameOf(order[place]))) {
        const other = order.findIndex((role, i) => i > place && isMovable(role) && !away.includes(nameOf(role)));
        if (other > 0) [order[place], order[other]] = [order[other], order[place]];
      }
      if (order[place]) return requestOf(`${kind}+${order[place]}~${truth}`);
      return this.strangerAmong([...away, ...order.filter(Boolean).map(nameOf)]);
    }

    // The place that is free belongs to a long story when it is due, so the day of a case does not put it off.
    strangerAmong(names) {
      for (const story of ['child', 'queen']) {
        const request = kingdom.part(story)?.next(names, this.now.day);
        if (request) return courtScales.weigh(request);
      }
      return kingdom.storybook.next(names);
    }

    // ---- the slate. A clue stands on it as soon as the king has heard it: { key, face, text }
    note(role) {
      const { now } = this;
      if (!now || now.notes.includes(role) || !this.lineOf(role)) return false;
      now.notes.push(role);
      return true;
    }

    lineOf(role) {
      const { truth, caller, witness } = this.today ?? {};
      if (!truth) return null;
      if (role === 'call') return { key: caller, signs: [], text: truth.sign };
      if (role === 'saw') return { key: witness, signs: [], text: this.now.isPromised ? `${truth.note} ${truth.more}` : truth.note };
      if (!Object.hasOwn(truth.clues, role)) return null;
      const [signs, , text] = cellsOf(truth.clues[role]);
      return { key: role, signs: signs.split(' '), text };
    }

    get lines() {
      return this.today ? this.now.notes.map((role) => this.lineOf(role)) : [];
    }

    // What a request of this case is: 'call', 'saw', 'row' or the name of a suspect.
    roleOf(request) {
      if (!isCase(request) || !this.today) return '';
      const [, , name] = request.id.split(':');
      const [kind, role = 'call'] = name.split('~')[0].split('+');
      return kind === this.now.kind ? role : '';
    }

    // ---- the evening. The king has pointed at somebody, or let them all go. Returns the next question.
    judge(request, about, accepted) {
      const { kind, truth, index } = about;
      const { solved, wrong } = CASE_END;
      const key = accepted ? this.pointedAt ?? this.guess(kind, truth) : '';
      const isRight = accepted ? truth.who.split(' ').includes(key) : truth.who === '';
      const name = key && casePeople.personOf(key).name;
      const written = isRight ? readChange(solved) : accepted ? readChange(wrong) : {};
      const { right, rightNobody, wrong: wrongLine, unknown, unknownCard, forward, letGo, nobody } = CASE_WORDS;
      const line = accepted ? (isRight ? inTurn(right, this.solved) : wrongLine) : isRight ? rightNobody : CASES[kind].chapter ? unknownCard : unknown;
      this.pointedAt = undefined;
      Object.assign(request, { change: written, changeIfRefused: written, thanks: forward.replace('{name}', name), sorry: isRight ? nobody : letGo });
      request.news = { [accepted ? 'yes' : 'no']: line.replace('{name}', name) };
      request.verdict = { key, isRight };
      const hurt = accepted ? requestOf(`hurt-${1 + (this.been.length % CASE_HURTS)}~${key}`) : null;
      const next = isRight ? requestOf(`${kind}+end-${key || truth.by}~${index}`) : hurt;
      casesView.judged(accepted);
      return next;
    }

    // Nobody has shown him the row of suspects: that is a kingdom without a picture.
    guess(kind, truth) {
      const [culprit] = truth.who.split(' ');
      const others = suspectsOf(kind).filter((key) => !truth.who.split(' ').includes(key));
      return culprit && Math.random() < CASE_RULES.luck ? culprit : oneOf(others);
    }

    answered(request, accepted) {
      const role = this.roleOf(request);
      if (!role || !this.isOn(kingdom.day)) return;
      if (role === 'call') this.now.isPromised = accepted;
      if (role !== 'row') this.note(role);
      else if (request.verdict) this.close(request.verdict); // without it nobody was asked who it was, and the case is forgotten
    }

    // The thing for the ledge comes when the culprit has told everything and has got his answer.
    wentOn(request) {
      const { fact } = CASE_KEEPSAKE;
      if (isCase(request) && this.solved >= CASE_RULES.keepsakeAfter && !kingdom.has(fact)) kingdom.learn(fact, CASE_WORDS.longEar);
    }

    close({ key, isRight }) {
      const { kind, truth: index } = this.now;
      const { chapter, truths } = CASES[kind];
      const { who, by } = truths[index];
      this.now.isOver = true;
      this.been = [...this.been, { kind, truth: index }];
      if (isRight) this.solved += 1;
      if (chapter && (isRight || chapter < LAST_CHAPTER)) this.chapter = chapter + 1;
      if (isRight || !key) return;
      const { id, name, words } = requestOf(`${kind}+seen-${by ?? who.split(' ')[0]}~${index}`);
      court.expect({ id, name }, [{ days: 1, chance: 100, change: readChange(CASE_END.seen), news: words }]);
    }

    // ---- what is saved
    moved(difference) {
      this.nextDay = Math.max(1, this.nextDay + difference);
      if (!this.now) return;
      this.now.day += difference;
      if (this.now.day < 1) this.now = undefined;
    }

    pack() {
      const { now, nextDay, been, solved, chapter } = this;
      return { ...(now && { now }), nextDay, been, solved, chapter };
    }

    unpack(saved) {
      Object.assign(this, { now: undefined, ...structuredClone(saved) });
      if (this.now && !CASES[this.now.kind].truths[this.now.truth]) this.now = undefined;
    }

    start() {
      this.keepOthersAway();
      casesView.start();
    }

    // Nothing else begins on the day of a case.
    keepOthersAway() {
      const refuse = (other, method) => {
        const { [method]: usual } = other;
        other[method] = (day) => !this.isOn(day) && usual.call(other, day);
      };
      refuse(kingdom.part('hard-times'), 'canBegin');
      refuse(kingdom.part('special-days'), 'canBeginOn');
    }

    update(delta) {
      casesView.update(delta);
    }

    get standing() {
      return casesView.standing;
    }

    drawOnWall(painter) {
      casesView.drawOnWall(painter);
    }

    drawInFront(painter) {
      casesView.drawInFront(painter);
    }
  }

  const part = kingdom.add('cases', new Cases());
  Object.assign(part, { requestOf, suspectsOf, cellsOf });
  return part;
})();

SPECIALS.case = { from: 1, every: 1, next: () => null, requestOf: cases.requestOf }; // they have a day of their own
