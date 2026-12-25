// The queen from the other hill: two people who rule, and what becomes of it.
//
// Queen Judith comes every third or fourth day with one small question. Two things are counted, and nobody says so: how much she
// trusts the king (he kept his word, he said an honest no) and how much she likes him (he laughed with her, he gave what he needed
// himself). Flattery is worth less than nothing. In between comes Amos, who is eighty and carries her letters on foot. In the middle
// somebody opens one of them. There it can break, and Amos comes alone and asks whether the king is sorry.
//   thrones   she trusts him and she likes him, he would miss her, and he says yes when she asks him to marry her
//   friends   the same, and he likes it as it is, or he says no to her
//   hat       he has told her to marry Prince Emil
//   wall      nothing has become of it
//   enemies   she liked him, and she cannot trust him
//
// What stands in the hall tells how it goes: a goat at the window, a chess board on the steps on which one piece moves between her
// visits, her blue banner, a second cup, and at the end a throne or something else that stays.
//
// She lives beside the girl of court/child.js: only one long story is told on a day, see isOthersDay(), and the girl goes first. The
// words are in court/words/queen.js, the drawings in court/queen-looks.js.
{
  const FIRST = { from: 12, latest: 15 }; // days: she waits until no long tale goes on, but not for ever
  const PATIENCE = 3; // days that somebody may stand in the queue before the story goes on without him
  const CLOSE = { trust: 2, like: 2 }; // from here on she comes because she wants to
  const CLOSEST = { trust: 5, like: 5 }; // from here on she thinks about a second throne
  const FACT = 'queen-'; // before the name of an end
  const HERSELF = 'herself'; // the name of a request that nobody makes: her face for the news
  const LATE_VISITS = ['mend', 'day', 'suitor', 'miss']; // before the end, and only some of them

  // ================================================================ who they are
  const judith = (mood = 'calm') => () => ({ name: 'Queen Judith', voice: 'lilac', tone: -2, rank: 'noble', look: QueenLooks.judith(mood) });
  const amos = () => ({ name: 'Amos', voice: 'gus', tone: -2, look: QueenLooks.amos });
  const vane = () => kingdom.part('rival').requestOf('card'); // as he looks now, with everything that he has got
  const honey = () => ({ name: 'Sir Desmond Honey', voice: 'sly', tone: 1, rank: 'noble', look: QueenLooks.honey });

  // ================================================================ all the visits, in their order
  // after: how many days after the one before. It gets one or two more, because not every day has a place for a long story. needs(story): whether it comes at all. yes, no: what grows, [trust, like].
  // end: the story is over, and how. mark: what one hears when it begins.
  const has = (id, answer) => ({ said }) => said[id] === answer;
  const VISITS = {
    goat: { who: judith(), after: 0, mark: 'goat-ask', yes: [1, 0], no: [0, 1], answers: { yes: 'Pay for them', no: 'Keep your money' } },
    bridge: { who: judith(), after: 2, mark: 'hammer', yes: [0, 1], no: [1, 0], answers: { yes: 'I promise', no: 'No bridge' } },
    harvest: { who: amos, after: 2, mark: 'letterflap', needs: has('bridge', true), yes: [-2, 0], no: [2, 0], answers: { yes: 'They may stop', no: 'Finish the bridge' } },
    half: { who: amos, after: 2, mark: 'letterflap', needs: has('bridge', false), yes: [1, 1], no: [0, -1], answers: { yes: 'Build it', no: 'No' } },
    chess: { who: judith('chess'), after: 2, yes: [0, 1], no: [0, -1], answers: { yes: 'I play', no: 'No chess' } },
    advice: { who: judith(), after: 2, yes: [1, 0], no: [0, 1], answers: { yes: 'Send him away', no: 'Keep him' } },
    song: { who: judith('song'), after: 3, mark: 'lute', yes: [-2, 0], no: [2, 0], answers: { yes: 'It is good', no: 'It is bad' } },
    hail: { who: amos, after: 2, mark: 'letterflap', yes: [0, 2], no: [0, -2], answers: { yes: 'Send bread', no: 'We need it here' } },
    help: { who: judith(), after: 2, yes: [1, 1], no: [1, -1], answers: { yes: 'They may stay', no: 'No room' } },
    letter: { who: vane, after: 2, mark: 'paper', needs: ({ isVane, said }) => isVane && !('honey' in said), yes: [-2, 0], no: [2, 0], answers: { yes: 'Read it', no: 'Close it' } },
    honey: { who: honey, after: 2, mark: 'paper', needs: ({ isVane, said }) => !isVane && !('letter' in said), yes: [-2, 0], no: [2, 0], answers: { yes: 'Read it', no: 'Close it' } },
    opened: { who: judith('letter'), after: 2, needs: ({ hasRead }) => hasRead, yes: [2, 0], no: [-2, 0], answers: { yes: 'Yes, I did', no: 'No, never' } },
    closed: { who: judith('letter'), after: 2, needs: ({ hasRead }) => !hasRead, yes: [0, 1], no: [1, 0], answers: { yes: 'Let me read', no: 'Keep it closed' } },
    mend: { who: amos, after: 2, needs: ({ isClose }) => !isClose, yes: [2, 1], no: [0, 0], answers: { yes: 'I am sorry', no: 'I am not' } },
    day: { who: judith(), after: 3, needs: ({ isClose }) => isClose, yes: [0, 2], no: [1, 0], answers: { yes: 'I sleep', no: 'I rule' } },
    suitor: { who: judith(), after: 2, needs: ({ isClose }) => isClose, yes: [0, 0], no: [0, 1], answers: { yes: 'Marry him', no: 'Do not' } },
    miss: { who: amos, after: 2, mark: 'letterflap', needs: ({ isClose, said }) => isClose && said.suitor === false, yes: [0, 1], no: [0, 0], answers: { yes: 'Yes, I would', no: 'It is good as it is' } },
    hat: { who: judith('dance'), after: 2, mark: 'lute', needs: ({ isClose, said }) => isClose && said.suitor === true, end: 'hat', answers: { yes: 'I dance', no: 'I hold the hat' } },
    thrones: { who: judith('list'), after: 2, mark: 'fanfare', needs: ({ isClosest, said }) => isClosest && said.miss === true && !kingdom.audience.isMarried, end: { yes: 'thrones', no: 'friends' }, answers: { yes: 'Yes', no: 'No' } },
    friends: { who: judith('chess'), after: 2, needs: ({ isClose }) => isClose, end: 'friends', answers: { yes: 'Here', no: 'At your house' } },
    enemies: { who: judith('cross'), after: 2, needs: ({ said, trust, like }) => said.mend === false && like > trust, end: 'enemies', answers: { yes: 'I sign it', no: 'I do not' } },
    wall: { who: judith('cross'), after: 2, end: 'wall', answers: { yes: 'Build it', no: 'No wall' } },
  };
  const MOST_VISITS = 14;

  const visitOf = ({ id }) => String(id).split(':')[2];
  const isHers = (request) => isSpecial(request) && specialKind(request) === 'queen';
  const answerOf = (accepted) => (accepted ? 'yes' : 'no');

  // ================================================================ the story as a part of the kingdom
  class QueenStory {
    constructor() {
      this.example = { said: listed(false), dueOn: wholeFrom(0), called: '', calledOn: wholeFrom(0), isVane: false, end: '' };
      this.said = {}; // visit -> the answer, the oldest first
      this.dueOn = 0; // the day of the next visit
      this.called = ''; // the visit that stands in the queue
      this.calledOn = 0;
      this.isVane = false; // who has found the letter: Lucian Vane, or somebody else when he has gone already
      this.end = '';
      this.scene = new QueenLooks.Scene(this);
    }

    // On her days the tales of stories.js rest, as on the days of the girl, and none begins right before her.
    start() {
      const { storybook, audience } = kingdom;
      const { isRestDay, mayBegin } = storybook;
      storybook.isRestDay = () => isRestDay() || this.hasDay(audience.day);
      storybook.mayBegin = () => mayBegin() && !this.isNext(audience.day);
      kingsBook.addPage({ id: 'queen', title: 'The other hill', order: 2.7, isShown: () => Object.keys(this.said).length > 0, show: (page) => this.showPage(page) });
    }

    // ---- what is between them
    sumOf(which) {
      return Object.entries(this.said).reduce((sum, [id, accepted]) => sum + (VISITS[id][answerOf(accepted)]?.[which] ?? 0), 0);
    }

    get trust() {
      return this.sumOf(0);
    }

    get like() {
      return this.sumOf(1);
    }

    get isClose() {
      return this.trust >= CLOSE.trust && this.like >= CLOSE.like;
    }

    get isClosest() {
      return this.trust >= CLOSEST.trust && this.like >= CLOSEST.like;
    }

    get hasRead() {
      return this.said.letter ?? this.said.honey;
    }

    // It has come to the worst, and Amos has gone home without a sorry.
    get isBroken() {
      return this.said.mend === false || ['wall', 'enemies'].includes(this.end);
    }

    get lastVisit() {
      return Object.keys(this.said).at(-1);
    }

    // What can be seen in the hall now.
    get signs() {
      const { said, end } = this;
      const visits = Object.keys(said);
      return {
        goat: 'goat' in said, board: 'chess' in said, moves: visits.length - visits.indexOf('chess') - 1,
        banner: said.help === true && !this.isBroken, cups: ('opened' in said || 'closed' in said) && this.isClose ? 2 : 1, isDusty: this.isBroken, end,
      };
    }

    // ---- who comes next
    get nextVisit() {
      if (this.end) return null;
      return Object.keys(VISITS).find((id) => !(id in this.said) && this.canCome(id)) ?? null;
    }

    canCome(id) {
      return VISITS[id].needs?.(this) ?? true;
    }

    // The girl from the basket has her name before the queen comes, so nobody has to follow two beginnings.
    get isQuiet() {
      return kingdom.storybook.runningSagas === 0 && !['basket', 'name'].includes(kingdom.part('child')?.nextVisit);
    }

    isDue(day) {
      const { nextVisit } = this;
      if (!nextVisit || (this.called === nextVisit && day < this.calledOn + PATIENCE)) return false;
      if (nextVisit !== 'goat') return day >= this.dueOn;
      return day >= FIRST.latest || (day >= FIRST.from && this.isQuiet);
    }

    isNext(day) {
      return this.nextVisit === 'goat' && day >= FIRST.from - 1;
    }

    isOthersDay(day) {
      const child = kingdom.part('child');
      return Boolean(child?.hasDay(day)) || child?.tellsOn === day || kingdom.part('rival')?.calledOn === day;
    }

    // Whether this day belongs to her. Then no other long story is told on it.
    hasDay(day) {
      return !dailyKingdom && (this.calledOn === day || (this.isDue(day) && !this.isOthersDay(day)));
    }

    next(present, day) {
      if (dailyKingdom || !this.isDue(day) || this.isOthersDay(day)) return null;
      const request = this.requestOf(this.nextVisit);
      if (present.includes(request.name)) return null;
      Object.assign(this, { called: this.nextVisit, calledOn: day });
      kingdom.storybook.onTale(); // so the girl waits until tomorrow
      return request;
    }

    // The same request again, for a saved queue.
    requestOf(id) {
      const nothing = { words: '', thanks: '', sorry: '', change: {}, changeIfRefused: {}, news: {}, isExact: false };
      if (id === HERSELF) return { ...judith()(), ...nothing, id: specialId('queen', id) };
      if (!Object.hasOwn(VISITS, id)) return null;
      const { who, mark, answers, end } = VISITS[id];
      const { name, voice, tone, rank, look } = who();
      const fact = end && { yes: FACT + (end.yes ?? end), no: FACT + (end.no ?? end) };
      return { name, voice, tone, ...(rank && { rank }), look, ...(mark && { mark }), id: specialId('queen', id), answers, ...nothing, ...(end && { fact, isLast: true }) };
    }

    // The names in braces, wherever somebody says them, see courtScales.sized().
    named(text) {
      if (!text?.includes('{')) return text;
      const { before, told } = QUEEN_WORDS;
      const last = `${this.lastVisit}:${answerOf(this.said[this.lastVisit])}`;
      return text.replace('{before}', before[last] ?? 'It is me again.').replace(/ ?\{told\}/, told[last] ? ` ${told[last]}` : '');
    }

    // ---- what an answer leads to
    answered(request, accepted, differences = []) {
      if (!isHers(request)) {
        this.scene.forget();
        return;
      }
      const id = visitOf(request);
      if (this.called === id) this.called = '';
      const isTwice = id in this.said || (['letter', 'honey'].includes(id) && this.hasRead !== undefined); // it stood in the queue again
      if (!VISITS[id] || isTwice || this.end) return;
      this.said[id] = accepted;
      if (id === 'help') this.isVane = this.isVaneHere;
      const { end } = VISITS[id];
      if (end) this.finish(end[answerOf(accepted)] ?? end);
      else this.dueOn = kingdom.day + VISITS[this.nextVisit].after;
      this.gossipAbout(`${id}:${answerOf(accepted)}`);
      this.tell(request, accepted, differences);
    }

    get isVaneHere() {
      const rival = kingdom.part('rival');
      return Boolean(rival && 'card' in rival.said && !rival.end && !rival.reignFrom);
    }

    // What the others say about the two of them.
    gossipAbout(key) {
      const [days, change, news] = QUEEN_WORDS.gossip[key] ?? [];
      const child = kingdom.part('child');
      if (!news || (news.includes('{child}') && !['small', 'girl'].includes(child?.age))) return;
      const { id, name, look } = this.requestOf(HERSELF);
      court.expect({ id, name, look }, [{ days, chance: 100, change: readChange(change), news: child?.named(news) ?? news }]);
    }

    finish(end) {
      this.end = end;
      court.tales += 1;
    }

    // On the ribbon like a chapter of the other long stories, see tales.js.
    tell(request, accepted, differences) {
      const { end } = this;
      const { title, ends } = QUEEN_WORDS;
      const all = Object.keys(ends);
      const ending = end && { name: ends[end].name, isNew: foundEndings.add(FACT.replace('-', ':') + end), found: this.foundEnds.length, all: all.length };
      const { part, rest } = this.taleOf(request);
      kingdom.game.outcome.ribbon.tellTale?.({ title, part, rest: end ? 0 : rest, isGoingOn: !end, isLost: false, ending: ending || undefined }, { text: courtScales.sized(request.news[answerOf(accepted)], request), goods: differences });
    }

    get foundEnds() {
      return Object.keys(QUEEN_WORDS.ends).filter((end) => foundEndings.names.has(`queen:${end}`));
    }

    // Where the story stands while somebody asks, see tales.js. How long it gets depends on the king, so the last part is a guess.
    taleOf(request) {
      const heard = Object.keys(this.said);
      const at = heard.indexOf(visitOf(request));
      const part = at < 0 ? heard.length + 1 : at + 1;
      const isLast = Boolean(VISITS[visitOf(request)].end);
      return { first: 'queen', title: QUEEN_WORDS.title, part, rest: isLast ? 0 : Math.max(1, this.partsOnThisWay - part) };
    }

    get partsOnThisWay() {
      const isLate = 'opened' in this.said || 'closed' in this.said;
      if (!isLate) return MOST_VISITS;
      if (this.isClose) return MOST_VISITS + ('mend' in this.said ? 1 : 0) - (this.said.suitor === true ? 1 : 0);
      return MOST_VISITS - LATE_VISITS.length + 2; // only Amos, and the end
    }

    // What the king has answered in it, for the story so far.
    get heard() {
      return Object.entries(this.said).map(([id, accepted]) => ({ request: courtScales.weigh(this.requestOf(id)), answer: answerOf(accepted) }));
    }

    // ================================================================ on her own throne
    get isOnThrone() {
      return this.end === 'thrones' && kingdom.has(`${FACT}thrones`);
    }

    // One word about a guest, or ''. She says it to about every third of them, and a liar she seldom misses.
    asideFor(request) {
      if (!this.isOnThrone || isOfTheRealm(request) || request.isForced || request.trial || request.isStep || kingdom.part('stool')?.adviceFor(request)) return '';
      const { aside } = QUEEN_WORDS;
      const isLiar = Boolean(request.isLie || request.court?.promise);
      const luck = noiseAt(kingdom.day, kingdom.game.decisions, 47);
      if (luck > (isLiar ? 0.75 : 0.36)) return '';
      const [good] = courtScales.askedBy(request);
      const words = aside[isLiar ? 'liar' : request.court?.sort === 'gift' ? 'gift' : good ?? 'other'];
      return words[(kingdom.day + kingdom.game.decisions) % words.length];
    }

    // ================================================================ in the hall
    update(delta) {
      if (kingdom.isReady) this.scene.update(delta);
    }

    drawOverTown(painter) {
      if (kingdom.isReady) this.scene.drawOutside(painter);
    }

    drawOnWall(painter) {
      if (kingdom.isReady) this.scene.drawOnWall(painter);
    }

    drawBehindPeople(painter) {
      if (kingdom.isReady) this.scene.drawBehindPeople(painter);
    }

    get standing() {
      return kingdom.isReady ? this.scene.standing : [];
    }

    // ---- the page in the king's book
    showPage(page) {
      const { now, amos: thinks, ends } = QUEEN_WORDS;
      const { end, said } = this;
      const state = Object.keys(said).length < 2 ? 'first' : this.isBroken ? 'broken' : this.signs.cups > 1 ? 'close' : 'middle';
      const [isTrusted, isLiked] = [this.trust >= CLOSE.trust, this.like >= CLOSE.like];
      kingsBook.note.textContent = 'Queen Judith';
      this.addTo(page, end ? `The end: ${ends[end].name}` : 'Queen Judith', end ? ends[end][answerOf(said[this.lastVisit])] : now[state], judith()().look);
      if (!end && ('harvest' in said || 'half' in said)) this.addTo(page, 'Amos says', thinks[isTrusted && isLiked ? 'both' : isTrusted ? 'trust' : isLiked ? 'like' : 'none'], QueenLooks.amos);
      foundEndings.learn();
      const others = this.foundEnds.filter((other) => other !== end).map((other) => ends[other].name);
      if (others.length > 0) this.addTo(page, 'Also found', others.join(', '));
    }

    addTo(page, title, line, look) {
      const story = document.createElement('article');
      story.className = 'album-story';
      if (look) {
        const picture = document.createElement('div');
        picture.className = 'album-mini';
        const face = faceCanvas({ id: look.id, look }, true);
        const image = Object.assign(document.createElement('img'), { alt: '', src: face.toDataURL() });
        image.style.setProperty('--wide', face.width);
        picture.append(image);
        story.append(picture);
      }
      const text = document.createElement('div');
      text.append(Object.assign(document.createElement('h3'), { textContent: title }), Object.assign(document.createElement('p'), { textContent: line }));
      story.append(text);
      page.append(story);
    }

    // ---- the save
    // The admin panel has set another day. A day that is 0 has not come yet.
    moved(difference) {
      ['dueOn', 'calledOn'].filter((name) => this[name] > 0).forEach((name) => { this[name] = Math.max(1, this[name] + difference); });
    }

    pack() {
      const { said, dueOn, called, calledOn, isVane, end } = this;
      return { said, dueOn, called, calledOn, isVane, end };
    }

    unpack(saved) {
      Object.assign(this, saved, {
        said: Object.fromEntries(Object.entries(saved.said).filter(([id]) => Object.hasOwn(VISITS, id))),
        end: Object.hasOwn(QUEEN_WORDS.ends, saved.end) ? saved.end : '', called: Object.hasOwn(VISITS, saved.called) ? saved.called : '',
      });
    }
  }

  // ---- what stays, and brings something every morning
  Object.assign(KEEPSAKE_GIFTS, {
    'queen-thrones': { name: 'The second throne', about: 'Queen Judith sits there. In the morning she looks into the tax book.', gift: { gold: 5 }, news: 'Queen Judith has looked into the tax book before breakfast. There was gold in it.' },
    'queen-friends': { name: 'The bridge between the hills', about: 'It is a small one of wood. The real one brings the traders.', gift: { gold: 4 }, news: 'The first traders came over the bridge. Queen Judith says good morning.' },
    'queen-hat': { name: 'A very nice hat', about: 'It was the hat of Prince Emil. People come to see it, and some stay.', gift: { people: 1 }, news: 'Somebody came to see the hat of Prince Emil. He has moved in.' },
    'queen-wall': { name: 'A hole in the wall', about: 'It is a piece of the wall between the hills. The goat has made a hole in it.', gift: { bread: 4 }, news: 'The goat Pudding came through the wall. There was a cheese around his neck.' },
    'queen-enemies': { name: 'A box of angry letters', about: 'They come from Queen Judith, one every week. She always sends wood for your fire.', gift: { wood: 4 }, news: 'An angry letter came from Queen Judith. She sent wood, too. She says that you look cold.' },
  });

  // What happens in the hall, see happenings-plan.js.
  const does = (name, more) => ({ name, ...more });
  const scenes = {
    goat: { yes: does('toss', { what: 'coin', count: 7 }), no: does('rise', { what: 'heart', count: 1 }) }, song: { yes: does('rise', { what: 'note', count: 9 }) },
    hail: { yes: does('toss', { what: 'bun', count: 9 }) }, letter: { yes: does('toss', { what: 'page', count: 5 }) }, honey: { yes: does('toss', { what: 'page', count: 5 }) },
    mend: { yes: does('rise', { what: 'heart', count: 1 }) }, miss: { yes: does('rise', { what: 'heart', count: 3 }) },
    hat: { yes: does('fall', { what: 'confetti', count: 40 }) }, thrones: { yes: [does('fall', { what: 'confetti', count: 60 }), does('rise', { what: 'heart', count: 7 })] },
    friends: { yes: does('rise', { what: 'heart', count: 3 }), no: does('rise', { what: 'heart', count: 3 }) },
  };
  Object.entries(scenes).forEach(([id, scene]) => { CHAPTER_HAPPENINGS[specialId('queen', id)] = scene; });

  const story = kingdom.add('queen', new QueenStory());
  story.names = Object.keys(VISITS); // for tests and sheets
  SPECIALS.queen = { from: FIRST.from, every: 1, isUrgent: true, next: (present, day) => story.next(present, day), requestOf: (id) => story.requestOf(id) };
}
