// The king's pocket: rewards that are things. He uses them later, at a moment that he chooses himself, while somebody stands before
// him. Each of them works once or twice, then it breaks. Nothing takes back an answer or a damage.
//   mirror    shows whether a guest tells the truth
//   trumpet   lets the king hear what the queue whispers about him
//   bell      he eats soup, comes back as the last one of the day and asks for half
//   frog      jumps on his head: a rogue runs and loses his purse, anybody else is hurt. It is a no
//   penny     whatever comes of the next answer comes twice
//   powder    he sleeps until tomorrow and stands in the hall like a statue
//   hat       the guard gives the answer
//   thread    brings back tomorrow the last guest whom the king has sent away
//   potato    is sold as a frog
// All words stand in words/pocket.js. What is seen of it is in pocket-view.js, and nothing here needs a picture, so the simulator can
// play without one.
//
// Somebody who comes back is remembered in "late": { why: 'soup' | 'sleep' | 'thread', from, day, guest, isServed, isDone }. On "day" he takes one
// of the last places. They stay in the list until that day is over, so the number of its guests never changes.
{
  const PLACES = 3;
  const USES = { mirror: 2, trumpet: 2, bell: 1, frog: 1, penny: 1, powder: 1, hat: 1, thread: 1, potato: 1 };
  const FALSE_ONES = ['potato']; // nobody ever wins them
  const FIRST_ONES = ['mirror', 'trumpet', 'bell']; // easy to understand
  const DAYS = { first: 6, friendly: 7, sure: 7, between: 4, guest: 8, peddler: 9 }; // the first thing comes on one of the first three; so many days lie between two things, and a longer time until a guest leaves one without any reason
  const REMEMBERED = 3; // things that he has had lately do not come again so soon
  const GUEST_LUCK = 0.25;
  const GUARD_NOTICES = { lie: 0.85, dark: 0.7 }; // how often he does
  const PURSE = { gold: 15 }; // a rogue loses it, in a hamlet
  const HURT = { mood: -1 };
  const LAUGHTER = { mood: 1 };
  const PEDDLER = 'peddler';
  const NOT_FOR_TOYS = ['rival', 'trial', 'case']; // too serious, and the mirror would call a thief honest
  const FOR_ONE = ['mirror', 'trumpet', 'bell', 'frog', 'powder']; // not for a pair
  const SENDS_AWAY = ['bell', 'powder'];
  const ONLY_TODAY = ['journey', 'feast', 'hard']; // whoever comes because of this day cannot come later
  const PEDDLER_LOOK = { hair: 'brown', hat: 'cap', top: 'green', bottom: 'brown', item: 'potatoFrog' };

  const answerOf = (accepted) => (accepted ? 'yes' : 'no');
  const isLie = (request) => Boolean(request.isLie || request.court?.promise);
  const isAnimal = (request) => Boolean(request.look?.animal);
  const lineFor = (lines, day) => lines[day % lines.length];
  const sumOf = (change) => Object.values(change).reduce((sum, amount) => sum + amount, 0);
  const isChance = (share, ...seed) => noiseAt(kingdom.day, ...seed) < share; // never Math.random(): the pocket must not change what else happens

  // What there is to know about somebody, always true:
  //   nobody   he plays somebody else        two    two children in one coat     lie   he does not tell the truth
  //   dark     he tells it, but his wish is a bad idea                           true
  function truthOf(request) {
    if (request.runs) return 'nobody';
    if (request.id.startsWith(specialId('way', 'long-'))) return 'two';
    if (isLie(request)) return 'lie';
    return ['trap', 'tempt'].includes(request.court?.sort) ? 'dark' : 'true';
  }

  // One sentence about him from what the game knows, the most useful one first.
  function whisperAbout(request) {
    const truth = truthOf(request);
    if (truth !== 'true') return truth;
    const { sort, later = { yes: [], no: [] } } = request.court ?? {};
    const isSure = (outcomes, isWanted) => outcomes.length > 0 && outcomes.every(({ change }) => isWanted(sumOf(change))) && sumOf(outcomes.map(({ chance }) => chance)) >= 50;
    if (isSure(later.yes, (sum) => sum > 0)) return 'paysBack';
    if (isSure(later.no, (sum) => sum < 0)) return 'angry';
    if (talk.refused.includes(request.rowId ?? request.id)) return 'refused';
    if (sort === 'gift' || sort === 'risk' || sort === 'both') return sort;
    const visits = kingdom.audience.guestBook.guests.has(request.id) ? kingdom.audience.guestBook.planner.history.get(request.id).visitsDone : 0;
    return visits > 0 && !talk.refused.some((name) => name.startsWith(`${request.id}#`)) ? 'again' : 'ask';
  }

  class Pocket {
    constructor() {
      const isKind = (kind) => Object.hasOwn(USES, kind);
      const isKindOrNothing = (kind) => kind === '' || isKind(kind);
      this.example = {
        things: [{ kind: isKind, left: wholeFrom(1, 3) }], waiting: isKindOrNothing, giver: { source: '', name: '' }, lastWin: wholeFrom(0), won: [isKind], guard: isKindOrNothing, spell: { kind: '', key: '' },
        late: [{ why: '', from: wholeFrom(0), day: wholeFrom(0), guest: isWaiting, isDone: false, isServed: false }], refused: maybe({ rowId: '', name: '' }), isSold: false,
      };
      this.things = []; // in the pocket: { kind, left: so often it can still be used }
      this.waiting = ''; // the pocket was full: the king has to give one away first
      this.giver = { source: '', name: '' }; // of the last one
      this.lastWin = 0; // day
      this.won = []; // kinds, the last one at the end
      this.guard = ''; // what the guard has got from the king
      this.spell = { kind: '', key: '' }; // the penny or the hat, and for whom
      this.late = [];
      this.refused = null; // the last guest whom the thread can bring back: { rowId, name }
      this.isSold = false; // the peddler has been here
      this.borrowed = null; // what a request has only got for a moment
      this.lines = []; // for the ribbon
      this.view = null; // pocket-view.js puts itself here
    }

    // Everybody has the same day in #daily.
    get isOff() {
      return Boolean(dailyKingdom);
    }

    start() {
      if (this.isOff) return;
      this.known = this.countReasons();
      const { storybook, game: { queue } } = kingdom;
      this.late.filter(({ isDone }) => !isDone).forEach((entry) => {
        const chapter = storybook.chapters.get(entry.guest.id);
        if (chapter) storybook.called.add(chapter); // or he would come a second time
        const visitor = queue.visitors.find(({ request }) => this.isGuestOf(entry, request));
        if (visitor && entry.isServed) this.dress(visitor.request, entry);
      });
      this.view?.start();
      if (this.waiting) this.view?.chooseOne();
    }

    keyOf({ id, name }) {
      return `${id}|${name}`;
    }

    isGuestOf({ guest }, request) {
      return guest.id === request.id && (!isVillager(request) || guest.name === request.name);
    }

    // ================================================================ where the things come from
    countReasons() {
      const { reached = 0 } = kingdom.part('royal-tasks') ?? {};
      const { wins = 0 } = kingdom.part('bets') ?? {};
      return { story: court.tales, wager: wins, task: reached };
    }

    get canWin() {
      const { day } = kingdom;
      return !this.isOff && !this.waiting && !isTravelDay(day) && day >= DAYS.first && (this.won.length === 0 || day - this.lastWin >= DAYS.between);
    }

    // Why the king has earned something with this answer, or null.
    reasonFor(request, accepted) {
      const before = this.known;
      this.known = this.countReasons();
      const found = Object.keys(before).find((reason) => this.known[reason] > before[reason]);
      if (found) return found;
      if (!accepted) return this.isFirstDue ? 'found' : null;
      if (request.thanksFor) return 'promise';
      const isFriend = truthOf(request) === 'true' && ['ask', 'gift'].includes(request.court?.sort) && !isAnimal(request);
      const { day } = kingdom;
      if (isFriend && this.won.length === 0) return day >= DAYS.friendly ? 'guest' : null;
      if (isFriend && day - this.lastWin >= DAYS.guest && isChance(GUEST_LUCK, kingdom.game.decisions, 71)) return 'guest';
      return this.isFirstDue ? 'found' : null;
    }

    get isFirstDue() {
      return this.won.length === 0 && kingdom.day >= DAYS.sure;
    }

    // In the morning somebody says thanks for an earlier answer.
    morning(day) {
      this.late = this.late.filter((entry) => entry.day >= day);
      if (!this.canWin) return;
      const thankful = court.report?.news.find(({ name, change }) => name && Object.values(change).length > 0 && Object.values(change).every((amount) => amount > 0));
      if (thankful) this.win('thanks', thankful.name);
    }

    // Everything counts at once, what is seen comes later.
    win(source, name = '') {
      if (!this.canWin) return null;
      const kind = this.choose();
      this.lastWin = kingdom.day;
      this.won = [...this.won, kind].slice(-REMEMBERED);
      this.add(kind, { source, name });
      return kind;
    }

    choose() {
      const all = this.won.length === 0 ? FIRST_ONES : Object.keys(USES).filter((kind) => !FALSE_ONES.includes(kind));
      const isNew = (kind) => !this.things.some((thing) => thing.kind === kind) && !this.won.includes(kind) && (kind !== 'hat' || kingdom.game.hasGuard);
      const kinds = all.filter(isNew);
      return kinds[Math.floor(noiseAt(kingdom.day, court.amountOf('gold'), court.yeses) * kinds.length)];
    }

    add(kind, giver) {
      this.giver = giver;
      if (this.things.length < PLACES) {
        this.things.push({ kind, left: USES[kind] });
        this.view?.present(this.things.at(-1));
      } else {
        this.waiting = kind;
        this.view?.chooseOne();
      }
    }

    // The pocket was full. The king keeps three of the four, and the guard gets the other one.
    giveAway(kind) {
      if (!this.waiting) return;
      const waiting = { kind: this.waiting, left: USES[this.waiting] };
      const isNewOne = kind === this.waiting;
      const at = this.things.findIndex((thing) => thing.kind === kind);
      if (!isNewOne && at < 0) return;
      if (!isNewOne) this.things.splice(at, 1, waiting);
      Object.assign(this, { waiting: '', guard: kind });
      this.view?.showGift(kind, isNewOne ? null : waiting);
    }

    // ================================================================ using a thing
    // Returns why a thing cannot be used now, a name in POCKET_REFUSALS, or null.
    whyNot(kind) {
      const { game } = kingdom;
      const isAsked = game.state === 'asking';
      if (!isAsked || this.isOff) return 'nobody';
      if (isTravelDay(kingdom.day)) return 'road';
      const { request } = game.queue.first;
      if (this.spell.kind) return 'spinning';
      if (kingdom.part('child')?.whyNotKing(request)) return 'hers';
      if (isOfTheRealm(request) || request.isForced) return 'realm';
      if (request.trial || request.suspects || (isSpecial(request) && NOT_FOR_TOYS.includes(specialKind(request)))) return 'ruler';
      if (request.isWager) return 'wager';
      if (request.partner && FOR_ONE.includes(kind)) return 'pair';
      if (SENDS_AWAY.includes(kind) && (request.errand || request.thanksFor || request.isStep || this.lateEntryOf(request))) return 'promise';
      if (SENDS_AWAY.includes(kind) && this.isOnlyToday(request)) return 'today';
      if (SENDS_AWAY.includes(kind) && kingdom.part('bets')?.isWaitingFor(game)) return 'wager';
      if (kind === 'thread' && !this.refused) return 'thread';
      if (kind === 'hat' && !game.hasGuard) return 'guard';
      return null;
    }

    isOnlyToday(request) {
      return isSpecialDay(kingdom.day) || (isSpecial(request) && ONLY_TODAY.includes(specialKind(request)));
    }

    // Returns null when it has worked, otherwise why not.
    use(index) {
      const thing = this.things[index];
      if (!thing) return 'nobody';
      const reason = this.whyNot(thing.kind);
      if (reason) return reason;
      const { first: visitor } = kingdom.game.queue;
      thing.left -= 1;
      if (thing.left === 0) this.things.splice(index, 1);
      this.view?.showUse(thing, index, visitor);
      this[thing.kind](visitor);
      return null;
    }

    // What the guest says about it, and what the thing itself has to tell. Then he goes on where he was.
    speak(visitor, kind, pages) {
      const { game } = kingdom;
      const { bubble } = game;
      const { request } = visitor;
      const said = POCKET_WORDS[kind].guest?.[isLie(request) || request.runs ? 'liar' : 'honest'];
      const remark = said && !isAnimal(request) ? [{ side: 'left', words: lineFor(said, kingdom.day) }] : [];
      const rest = bubble.dialogue?.slice(bubble.lineIndex) ?? [{ side: 'left', words: request.words }];
      const { dialogue } = request;
      request.dialogue = [...remark, ...pages.map((page) => ({ side: 'left', ...page })), ...rest];
      game.startAsking(); // the bubble keeps the pages, so the request can have its own ones back
      if (dialogue) request.dialogue = dialogue;
      else delete request.dialogue;
    }

    tell(text, goods = []) {
      this.lines.push({ text, goods });
    }

    newsOf(kind, name) {
      const { news } = POCKET_WORDS[kind];
      return news.replace('{name}', name);
    }

    mirror(visitor) {
      const { name, told } = POCKET_WORDS.mirror;
      this.speak(visitor, 'mirror', [{ name, words: told[truthOf(visitor.request)] }]);
    }

    trumpet(visitor) {
      const { whisper, told } = POCKET_WORDS.trumpet;
      const { queue } = kingdom.game;
      const next = queue.guestsLeft > 1 ? queue.visitors[1]?.request : null;
      const teller = next && !isAnimal(next) && !next.partner ? whisper.known.replace('{name}', next.name) : whisper.unknown;
      this.speak(visitor, 'trumpet', [{ name: teller, words: told[whisperAbout(visitor.request)] }]);
    }

    potato(visitor) {
      const { told } = POCKET_WORDS.potato;
      kingdom.give(court.scaled(LAUGHTER), visitor.hands);
      this.speak(visitor, 'potato', [{ name: 'The potato', words: told }]);
    }

    // ---- the frog: a no in its own way
    frog(visitor) {
      const { request } = visitor;
      const isRogue = isLie(request) || Boolean(request.runs);
      const mood = isRogue ? 'liar' : 'honest';
      const { sorry, news } = POCKET_WORDS.frog;
      this.borrow(request, { sorry: isAnimal(request) ? sorry.animal : sorry[mood], follow: undefined, moods: { ...request.moods, no: isRogue ? 'furious' : 'sad' } });
      kingdom.game.answer(false);
      const change = isRogue ? PURSE : HURT;
      const differences = kingdom.give(court.scaled(change), visitor.hands);
      this.addToEvening(differences);
      this.tell(news[mood].replace('{name}', request.name), differences);
      if (isRogue) this.view?.chase(visitor);
    }

    // Changes a request until this visitor has gone.
    borrow(request, changes) {
      const kept = Object.fromEntries(Object.keys(changes).map((key) => [key, request[key]]));
      this.borrowed = { request, kept };
      Object.assign(request, changes);
    }

    giveBack() {
      const { request, kept } = this.borrowed;
      Object.entries(kept).forEach(([key, value]) => {
        if (value === undefined) delete request[key];
        else request[key] = value;
      });
      this.borrowed = null;
    }

    // ---- the penny: it spins until he has got his answer
    penny(visitor) {
      const { name, told } = POCKET_WORDS.penny;
      this.spell = { kind: 'penny', key: this.keyOf(visitor.request) };
      this.speak(visitor, 'penny', [{ name, words: told }]);
    }

    doubleAnswer(request, accepted, differences) {
      const change = Object.fromEntries(differences.map(({ key, difference }) => [key, difference]));
      const again = differences.length > 0 ? kingdom.give(change, kingdom.game.queue.first.hands) : [];
      const outcomes = request.court?.later?.[answerOf(accepted)] ?? [];
      const last = court.later.at(-1);
      const isOfThis = last?.id === request.id && outcomes.some(({ news, days }) => news === last.news && kingdom.day + days === last.day);
      if (isOfThis) last.change = Object.fromEntries(Object.entries(last.change).map(([key, amount]) => [key, amount * 2]));
      this.addToEvening(again);
      this.spell = { kind: '', key: '' };
      const { twice, nothing } = POCKET_WORDS.penny.news;
      this.tell(again.length > 0 || isOfThis ? twice : nothing, again);
      this.view?.dropPenny();
    }

    // The evening shows with every guest what he has moved.
    addToEvening(differences) {
      const { moved } = answersOfDay.list.at(-1) ?? { moved: {} };
      differences.forEach(({ key, difference }) => { moved[key] = (moved[key] ?? 0) + difference; });
    }

    // ---- the hat: the guard says what he thinks, and that is the answer
    hat(visitor) {
      const { guard } = POCKET_WORDS.hat;
      const accepted = this.guardSays(visitor.request);
      this.spell = { kind: accepted ? 'hat-yes' : 'hat-no', key: this.keyOf(visitor.request) };
      this.speak(visitor, 'hat', [{ name: guard.name, words: guard.first }]);
      const { dialogue } = kingdom.game.bubble;
      dialogue.push({ side: 'left', name: guard.name, words: guard[answerOf(accepted)] });
    }

    // He is kind, and he often notices when something is wrong.
    guardSays(request) {
      const truth = truthOf(request);
      const share = { true: 0, dark: GUARD_NOTICES.dark }[truth] ?? GUARD_NOTICES.lie;
      const { canAccept, canRefuse } = kingdom.game.choice;
      const isNo = isChance(share, kingdom.game.decisions, 72);
      return !canRefuse || (canAccept && !isNo);
    }

    answerAsGuard() {
      const accepted = this.spell.kind === 'hat-yes' && kingdom.game.choice.canAccept;
      this.spell = { kind: '', key: '' };
      kingdom.game.answer(accepted);
      this.tell(POCKET_WORDS.hat.news);
      this.view?.guardAnswers(accepted);
    }

    // ================================================================ those who come back later
    lateEntryOf(request) {
      return this.late.find((entry) => !entry.isDone && this.isGuestOf(entry, request));
    }

    // How many more, or fewer, come on a day.
    extraPlaces(day) {
      const coming = this.late.filter((entry) => entry.day === day && entry.from !== day).length;
      return coming - this.late.filter(({ why, from }) => why === 'sleep' && from === day).length;
    }

    // How many of a day were sent away before they had an answer, see placeInPlan in audience.js.
    freedOn(day) {
      return this.late.filter(({ why, from }) => (why === 'soup' || why === 'sleep') && from === day).length;
    }

    lateOnes(day) {
      return this.late.filter((entry) => entry.day === day);
    }

    callerAt(audience, day, place, count) {
      const late = this.lateOnes(day);
      const entry = late[place - (count - late.length)];
      if (!entry) return null;
      entry.request ??= this.requestAgain(audience, entry.guest);
      return entry.request && this.dress(entry.request, entry);
    }

    // After a reload only the name is known.
    requestAgain(audience, guest) {
      const { storybook } = audience;
      if (isVillager(guest)) return guest;
      if (isSpecial(guest)) return specials.requestOf(guest);
      if (audience.guestBook.guests.has(guest.id)) return audience.introduce(audience.guestBook.requestOf(guest.id));
      return storybook.chapters.get(guest.id) ?? storybook.regulars.find(({ id }) => id === guest.id) ?? null;
    }

    // What he says first when he stands before the king again.
    dress(request, entry) {
      const kind = { soup: 'bell', sleep: 'powder', thread: 'thread' }[entry.why];
      const { back } = POCKET_WORDS[kind];
      const asks = courtScales.askedBy(request).length > 0;
      const words = isAnimal(request) ? back.animal : asks ? back.asks : back.other ?? back.asks;
      const pages = request.dialogue?.length ? request.dialogue.filter((page) => !page.isBack) : [{ side: 'left', words: request.words }];
      request.dialogue = [{ side: 'left', words, isBack: true }, ...pages];
      Object.assign(entry, { request, isServed: true });
      return request;
    }

    undress(entry) {
      const { request } = entry;
      const pages = request?.dialogue?.filter((page) => !page.isBack) ?? [];
      if (pages.length > 1) request.dialogue = pages;
      else if (request) delete request.dialogue;
      entry.isDone = true;
    }

    // Soup makes modest: see scaledFor() in scales.js.
    isModest(request) {
      return this.late.some((entry) => entry.why === 'soup' && !entry.isDone && this.isGuestOf(entry, request));
    }

    // One place of the day is free again, because nobody has got an answer.
    freePlace() {
      const { audience, day } = kingdom;
      if (audience.day === day) audience.place -= 1;
    }

    bell(visitor) {
      const { game, audience, day } = kingdom;
      const { request } = visitor;
      const { queue } = game;
      const entry = { why: 'soup', from: day, day, guest: packWaiting(request), isDone: false, isServed: false, request };
      this.late.push(entry);
      this.freePlace();
      queue.guestsLeft += 1; // he still belongs to today
      if (audience.day > day) this.standLast(entry, game.decisionsWanted - game.decisions);
      this.tell(this.newsOf('bell', request.name));
      game.letGo();
    }

    // People of tomorrow stand behind the last one of today already. The last of them goes out again for a moment.
    standLast(entry, at) {
      const { queue } = kingdom.game;
      const tomorrow = queue.visitors.pop();
      kingdom.audience.returning.unshift(tomorrow.request);
      queue.visitors.splice(at, 0, new Visitor(entry.request, QUEUE_ENTRANCE.x, QUEUE_ENTRANCE.y));
      this.dress(entry.request, entry);
    }

    powder(visitor) {
      const { game, audience, day } = kingdom;
      const { request } = visitor;
      this.late.push({ why: 'sleep', from: day, day: day + 1, guest: packWaiting(request), isDone: false, isServed: false, request });
      this.freePlace();
      game.decisionsWanted = audience.countOf(day);
      game.showDay();
      this.tell(this.newsOf('powder', request.name));
      game.letGo();
      this.view?.showSleeper(visitor);
    }

    // The next one after him may stand in the queue of tomorrow already, but his place is the last one of that day.
    thread(visitor) {
      const { rowId, name } = this.refused;
      this.refused = null;
      const { day } = kingdom;
      this.late.push({ why: 'thread', from: day, day: day + 1, guest: { id: specialId('pocket', `again~${rowId}`) }, isDone: false, isServed: false });
      this.tell(this.newsOf('thread', name));
      this.view?.pullThread(visitor);
    }

    // The same visit of somebody from the guest book once more, without touching what the book knows about him.
    requestOf(name) {
      const [, rowId = ''] = name.split('~');
      const [id, number] = rowId.split('#');
      const { guests } = kingdom.audience.guestBook;
      const visit = guests.get(id)?.visits[Number(number)];
      if (!visit) return null;
      const { name: person, rank, look, givesItem } = guests.get(id);
      const request = { ...visit, id, name: person, rank, look, givesItem: givesItem && Number(number) === 0, ...CAST_VOICES[id] };
      courtScales.weigh(request, rowId);
      return { ...request, id: specialId('pocket', name) };
    }

    // Only somebody whose visit stands alone can ask again: no promise, no story and nothing that a yes would build.
    canReturn(request) {
      const { guests } = kingdom.audience.guestBook;
      return guests.has(request.id) && Boolean(request.rowId) && !['effect', 'errand', 'then', 'fact', 'follow', 'thanksFor', 'isForced', 'partner'].some((key) => request[key]);
    }

    // ================================================================ what happens in the hall
    answered(request, accepted, differences) {
      if (this.isOff) return;
      const entry = this.lateEntryOf(request);
      if (entry) this.undress(entry);
      if (this.spell.kind === 'penny') this.doubleAnswer(request, accepted, differences);
      if (!accepted && this.canReturn(request)) this.refused = { rowId: request.rowId, name: request.name };
      if (accepted && this.refused?.rowId === request.rowId) this.refused = null;
      if (request.id === specialId(PEDDLER, 'frog')) this.meetPeddler(accepted);
      const reason = this.reasonFor(request, accepted);
      if (reason && this.canWin) this.win(reason, reason === 'guest' ? request.name : '');
    }

    wentOn(request, accepted, differences) {
      if (this.spell.kind === 'penny') this.doubleAnswer(request, accepted, differences);
    }

    // ---- the man with the frog
    peddlerOn(present, day) {
      const isWelcome = !this.isOff && !this.isSold && this.won.length > 0 && !this.waiting && day >= DAYS.peddler;
      return isWelcome ? this.peddler() : null;
    }

    peddler() {
      return { id: specialId(PEDDLER, 'frog'), name: 'Silas Sprout', voice: 'gus', tone: 1, look: PEDDLER_LOOK, isLie: true };
    }

    meetPeddler(accepted) {
      this.isSold = true;
      if (accepted && !this.waiting) this.add('potato', { source: 'bought', name: '' });
    }

    // ---- every frame
    update(delta) {
      if (!kingdom.isReady || this.isOff) return;
      const { game } = kingdom;
      if (this.borrowed && game.state !== 'reacting') this.giveBack();
      if (this.spell.kind) this.watchSpell(game);
      this.tellNext(game);
      this.view?.update(delta);
    }

    // After a reload the same one asks again, and the penny still spins. For anybody else it is over.
    watchSpell(game) {
      if (game.state !== 'asking') return;
      const { request } = game.queue.first;
      if (this.spell.key !== this.keyOf(request)) this.spell = { kind: '', key: '' };
      else if (this.spell.kind !== 'penny' && game.bubble.waitsForAnswer) this.answerAsGuard();
    }

    // One line after the other, and never over the news of a story.
    tellNext(game) {
      if (game.state === 'summary') this.lines = [];
      if (this.lines.length === 0 || game.outcome.ribbon.isBusy) return;
      game.outcome.ribbon.tell({ name: '', ...this.lines.shift() });
    }

    // ================================================================ what is saved
    moved(difference) {
      const shifted = (day) => Math.max(0, day + difference);
      this.lastWin = shifted(this.lastWin);
      this.late = [];
    }

    pack() {
      const { things, waiting, giver, lastWin, won, guard, spell, refused, isSold } = this;
      const late = this.late.map(({ why, from, day, guest, isDone, isServed }) => ({ why, from, day, guest, isDone, isServed }));
      return { things: things.map((thing) => ({ ...thing })), waiting, giver, lastWin, won, guard, spell, late, ...(refused && { refused }), isSold };
    }

    unpack({ things, waiting, giver, lastWin, won, guard, spell, late, refused = null, isSold }) {
      Object.assign(this, { things: things.slice(0, PLACES).map((thing) => ({ ...thing })), waiting, giver, lastWin, won, guard, spell, refused, isSold, late: late.map((entry) => ({ ...entry })) });
    }
  }

  const pocket = kingdom.add('pocket', new Pocket());
  Object.assign(pocket, { truthOf, whisperAbout, kinds: Object.keys(USES), uses: USES, places: PLACES }); // for the view and the tests
  SPECIALS.pocket = { from: Infinity, every: 1, next: () => null, requestOf: (name) => pocket.requestOf(name) }; // they only take the last places of a day, see callerAt()
  SPECIALS[PEDDLER] = { from: DAYS.peddler, every: 3, next: (present, day) => pocket.peddlerOn(present, day), requestOf: (name) => (name === 'frog' ? pocket.peddler() : null) };
}
