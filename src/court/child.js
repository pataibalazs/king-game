// The basket on the steps: a girl whom somebody has left at the castle, and who grows up beside the throne.
//
// Every third or fourth day there is one small question about her, and later she asks herself. There is no right answer. Each one makes
// her a bit more brave, kind, clever or wild (SIDES), and on some mornings one hears what she has done by herself. After about 35 days
// she is grown up and wants to go, as what she has become. If the king has said no nearly every time, she goes without asking.
// Whoever sends the basket away meets the girl again: she grows up at the mill, and comes four times.
//
// She is one long story among the others, and only one of them is told on a day: on her days the tales of stories.js rest, see
// hasDay(), and before the basket comes no new one begins. The words are in court/words/child.js, the drawings in court/child-looks.js.
{
  const SIDES = ['brave', 'kind', 'clever', 'wild'];
  const FIRST = { from: 7, latest: 9 }; // days: the basket waits until no long tale goes on, but not for ever
  const PATIENCE = 3; // days that somebody may stand in the queue before the story goes on without him
  const OFTEN_NO = 6; // so many times no, of eight, and she does not ask any more
  const THE_NAME = 'name'; // what she is called teaches her nothing
  const FACT = 'child-'; // before the name of an end

  // ================================================================ who they are
  const person = (name, voice, look, more) => ({ name, voice, look, ...more });
  const bartle = (item) => () => person('Bartle the Guard', 'ben', ChildLooks.bartle(item), { rank: 'court' });
  const clement = () => person('Clement', 'gus', ChildLooks.clement);
  const herself = (story) => person(story.childName, 'child', story.lookAt('small'), { tone: 1 });
  const grown = (story) => person(story.childName, 'child', story.lookAt('girl'));
  const thistle = (isGrown, hasGoose = false) => () => person('Thistle', 'child', ChildLooks.thistle(isGrown, hasGoose), { tone: 1 });

  // ================================================================ all the visits, in their order
  // after: how many days after the one before. mark: what one hears when it begins. age: what she looks like in the hall from then on. yes, no: the side that grows.
  // needs(story): whether it comes at all. end(accepted): the story is over, and how.
  const VISITS = {
    basket: { who: bartle('childBasket'), after: 0, mark: 'babycry', answers: { yes: 'She stays', no: 'To the miller' } },
    name: { who: bartle('childSpoon'), after: 2, mark: 'babygiggle', age: 'cradle', answers: { yes: 'Wren!', no: 'Not Wren' } },
    gate: { who: bartle('childSpoon'), after: 3, age: 'crawl', yes: 'clever', no: 'wild', answers: { yes: 'Build a gate', no: 'No gate' } },
    supper: { who: herself, after: 4, age: 'small', yes: 'kind', no: 'wild', answers: { yes: 'Give it to him', no: 'I eat it' } },
    sword: { who: herself, after: 3, age: 'small', yes: 'brave', no: 'clever', answers: { yes: 'A wooden sword', no: 'No sword' } },
    window: { who: herself, after: 3, age: 'small', yes: 'wild', no: 'brave', answers: { yes: 'I believe you', no: 'It was you' } },
    toad: { who: herself, after: 3, mark: 'toadcroak', age: 'small', yes: 'kind', no: 'wild', needs: ({ said }) => said.supper, answers: { yes: 'He may', no: 'Not in the bed' } },
    lessons: { who: herself, after: 3, age: 'small', yes: 'wild', no: 'clever', needs: ({ said }) => !said.supper, answers: { yes: 'You may stop', no: 'Go on learning' } },
    afraid: { who: herself, after: 3, age: 'small', yes: 'brave', no: 'kind', answers: { yes: 'Yes, often', no: 'Never' } },
    throne: { who: grown, after: 3, age: 'girl', yes: 'wild', no: 'kind', answers: { yes: 'Sit down', no: 'Not my throne' } },
    father: { who: clement, after: 4, age: 'girl', yes: 'kind', no: 'brave', needs: ({ isFather }) => isFather, answers: { yes: 'I believe you', no: 'I do not' } },
    liar: { who: clement, after: 4, age: 'girl', yes: 'clever', no: 'brave', needs: ({ isFather }) => !isFather, answers: { yes: 'I believe you', no: 'I do not' } },
    letter: { who: bartle('childLetter'), after: 4, needs: ({ refusals }) => refusals >= OFTEN_NO, end: 'letter', answers: { yes: 'Ride!', no: 'Let her go' } },
    captain: { who: grown, after: 4, age: 'girl', needs: ({ side }) => side === 'brave', end: 'captain', answers: { yes: 'Go', no: 'Stay here' } },
    doctor: { who: grown, after: 4, age: 'girl', needs: ({ side }) => side === 'kind', end: 'doctor', answers: { yes: 'Go', no: 'Stay here' } },
    builder: { who: grown, after: 4, age: 'girl', needs: ({ side }) => side === 'clever', end: 'builder', answers: { yes: 'Go', no: 'Stay here' } },
    sailor: { who: grown, after: 4, age: 'girl', needs: ({ side }) => side === 'wild', end: 'sailor', answers: { yes: 'Go', no: 'Stay here' } },
  };
  const AT_THE_MILL = {
    hello: { who: thistle(false), after: 7, answers: { yes: 'Look around', no: 'Not today' } },
    hat: { who: thistle(false, true), after: 7, answers: { yes: 'I pay', no: 'Your goose' } },
    roof: { who: thistle(false), after: 7, answers: { yes: 'Take my wood', no: 'No wood' } },
    work: { who: thistle(true), after: 8, end: { yes: 'castle', no: 'mill' }, answers: { yes: 'Come in', no: 'Keep the mill' } },
  };
  const ALL = { ...VISITS, ...AT_THE_MILL };
  const PARTS = { castle: 11, mill: 5 }; // how many visits each way has
  const WITH_DOINGS = ['sword', 'window', 'toad', 'lessons', 'afraid', 'father', 'liar']; // on the morning after these she has done something by herself
  const QUIET = { least: 25, more: 35 }; // seconds
  const HALL_STATES = ['arriving', 'asking', 'reacting'];
  const HERSELF = 'herself'; // the name of a request that nobody makes: her face for the news

  const visitOf = ({ id }) => String(id).split(':')[2];
  const isHers = (request) => isSpecial(request) && specialKind(request) === 'child';
  const answerOf = (accepted) => (accepted ? 'yes' : 'no');
  const filledIn = (text, words) => text.replace(/\{(\w+)\}/g, (all, name) => words[name] ?? all);

  // ================================================================ the story as a part of the kingdom
  class ChildStory {
    constructor() {
      this.example = {
        said: listed(false), dueOn: wholeFrom(0), called: '', calledOn: wholeFrom(0), tellsOn: wholeFrom(0), isFather: false, end: '', seat: '', judged: maybe({ name: '', yes: false }), done: listed(wholeFrom(0)),
      };
      this.said = {}; // visit -> the answer, the oldest first
      this.dueOn = 0; // the day of the next visit
      this.called = ''; // the visit that stands in the queue
      this.calledOn = 0;
      this.tellsOn = 0; // the last day on which another long story was told
      this.isFather = Math.random() < 0.5; // whether Clement has left the basket. His words are different, and the basket is known.
      this.end = '';
      this.seat = ''; // 'hers' as long as the throne waits for the guest whom she answers
      this.judged = undefined; // whom she has answered there: { name, yes }
      this.done = {}; // side -> how much she has done by herself from it
      this.time = 0;
      this.scene = null; // while she answers somebody
      this.quietFor = QUIET.least; // seconds until one hears her again
    }

    start() {
      const { storybook, audience } = kingdom;
      storybook.isRestDay = () => this.hasDay(audience.day);
      storybook.mayBegin = () => !this.isNext(audience.day);
      storybook.onTale = () => { this.tellsOn = audience.day; };
      kingsBook.addPage({ id: 'child', title: 'The basket', order: 2.6, isShown: () => Object.keys(this.said).length > 0, show: (page) => this.showPage(page) });
    }

    // ---- what is known of her
    get isAtMill() {
      return this.said.basket === false;
    }

    get childName() {
      if (this.isAtMill) return 'Thistle';
      return this.said.name === false ? 'Pickle' : 'Wren';
    }

    // How often each side was fed: { brave: 2, kind: 0... }.
    get points() {
      const points = Object.fromEntries(SIDES.map((side) => [side, 0]));
      this.taught.forEach(({ side }) => { points[side] += 1; });
      return points;
    }

    get taught() {
      return Object.entries(this.said).map(([id, accepted]) => ({ side: VISITS[id]?.[answerOf(accepted)], key: `${id}:${answerOf(accepted)}` })).filter(({ side }) => side);
    }

    // The strongest side. When two are the same, the one that the king has fed last.
    get side() {
      const { points } = this;
      const most = Math.max(...Object.values(points));
      return this.taught.map(({ side }) => side).findLast((side) => points[side] === most) ?? 'wild';
    }

    get refusals() {
      return this.taught.filter(({ key }) => key.endsWith(':no')).length;
    }

    // What she looks like in the hall, or '' when she is not there. She has grown on the morning before she comes with it.
    get age() {
      if (this.isAtMill || this.said.basket !== true) return '';
      if (this.end) return this.isGone ? '' : 'girl';
      const last = Object.keys(this.said).map((id) => ALL[id].age).findLast(Boolean) ?? 'cradle';
      const next = VISITS[this.nextVisit]?.age;
      return next && kingdom.day >= this.dueOn - 1 ? next : last;
    }

    get isGone() {
      return this.end === 'letter' || (Boolean(this.end) && this.said[this.lastVisit] === true) || (this.nextVisit === 'letter' && kingdom.day >= this.dueOn);
    }

    get lastVisit() {
      return Object.keys(this.said).at(-1);
    }

    lookAt(age) {
      if (age === 'girl') return ChildLooks.girl(this.side);
      const { sword, toad } = this.said;
      return ChildLooks.small({ item: { true: 'childWoodenSword', false: 'childBook' }[sword] ?? '', hasToad: toad === true });
    }

    // ---- who comes next
    get nextVisit() {
      if (this.end) return null;
      if (!('basket' in this.said)) return 'basket';
      const order = this.isAtMill ? AT_THE_MILL : VISITS;
      return Object.keys(order).find((id) => !(id in this.said) && (order[id].needs?.(this) ?? true)) ?? null;
    }

    isDue(day) {
      const { nextVisit } = this;
      if (!nextVisit || (this.called === nextVisit && day < this.calledOn + PATIENCE)) return false;
      if (nextVisit !== 'basket') return day >= this.dueOn;
      return day >= FIRST.latest || (day >= FIRST.from && kingdom.storybook.runningSagas === 0);
    }

    // The basket is the next long story that begins.
    isNext(day) {
      return this.nextVisit === 'basket' && day >= FIRST.from - 1;
    }

    // Whether this day belongs to her. Then no other long story is told on it.
    hasDay(day) {
      return this.calledOn === day || (this.isDue(day) && this.tellsOn !== day);
    }

    next(present, day) {
      const isOthersDay = this.tellsOn === day || kingdom.part('rival').calledOn === day;
      if (dailyKingdom || isOthersDay || !this.isDue(day)) return null;
      const request = this.requestOf(this.nextVisit);
      if (present.includes(request.name)) return null;
      Object.assign(this, { called: this.nextVisit, calledOn: day });
      return request;
    }

    // The same request again, for a saved queue.
    requestOf(id) {
      if (id === HERSELF) return { ...grown(this), look: this.lookAt(this.age === 'girl' ? 'girl' : 'small'), id: specialId('child', id), words: '', thanks: '', sorry: '', change: {} };
      if (!Object.hasOwn(ALL, id)) return null;
      const { who, mark, answers, end } = ALL[id];
      const fact = end && { yes: FACT + (end.yes ?? end), no: FACT + (end.no ?? end) };
      return { ...who(this), mark, id: specialId('child', id), answers, words: '', thanks: '', sorry: '', change: {}, changeIfRefused: {}, news: {}, isExact: false, ...(id === 'liar' && { isLie: true }), ...(end && { fact, isLast: true }) };
    }

    // The names in braces, wherever somebody says them, see courtScales.sized().
    named(text) {
      if (!text?.includes('{')) return text;
      const last = Object.entries(this.said).findLast(([id, accepted]) => CHILD_WORDS.last[`${id}:${answerOf(accepted)}`]);
      const whole = last ? filledIn(text, { last: CHILD_WORDS.last[`${last[0]}:${answerOf(last[1])}`] }) : text;
      return filledIn(whole, { child: this.childName, guest: this.judged?.name ?? 'somebody' });
    }

    // ---- what an answer leads to
    answered(request, accepted, differences = []) {
      if (!isHers(request)) {
        if (this.isForHer(request)) this.leaveThrone(request, accepted);
        return;
      }
      const id = visitOf(request);
      const visit = ALL[id];
      if (this.called === id) this.called = '';
      if (!visit || id in this.said || this.end) return; // it stood twice in a queue
      this.said[id] = accepted;
      if (id === 'throne' && accepted) this.seat = 'hers';
      if (WITH_DOINGS.includes(id)) this.doSomething();
      if (visit.end) this.finish(visit.end[answerOf(accepted)] ?? visit.end);
      else this.dueOn = kingdom.day + ALL[this.nextVisit].after;
      this.tell(request, accepted, differences);
    }

    // Tomorrow the town talks about her.
    doSomething() {
      const { side } = this;
      const count = this.done[side] ?? 0;
      const doing = CHILD_WORDS.doings[side][count];
      if (!doing) return;
      this.done = { ...this.done, [side]: count + 1 };
      this.expect(doing[0], doing[1], 1);
    }

    expect(change, news, days) {
      const { id, name, look } = this.requestOf(HERSELF);
      court.expect({ id, name, look }, [{ days, chance: 100, change: readChange(change), news: this.named(news) }]);
    }

    finish(end) {
      this.end = end;
      this.seat = '';
      court.tales += 1;
    }

    // On the ribbon like a chapter of the other long stories, see tales.js.
    tell(request, accepted, differences) {
      const { end } = this;
      const { title, ends } = CHILD_WORDS;
      const all = Object.keys(ends);
      const ending = end && { name: ends[end].name, isNew: foundEndings.add(`child:${end}`), found: all.filter((other) => foundEndings.names.has(`child:${other}`)).length, all: all.length };
      const { part, rest } = this.taleOf(request);
      kingdom.game.outcome.ribbon.tellTale?.({ title, part, rest: end ? 0 : rest, isGoingOn: !end, isLost: false, ending: ending || undefined }, { text: courtScales.sized(request.news[answerOf(accepted)], request), goods: differences });
    }

    // Where the story stands while somebody asks, see tales.js.
    taleOf(request) {
      const heard = Object.keys(this.said);
      const at = heard.indexOf(visitOf(request));
      const part = at < 0 ? heard.length + 1 : at + 1;
      return { first: 'child', title: CHILD_WORDS.title, part, rest: Math.max(0, (this.isAtMill ? PARTS.mill : PARTS.castle) - part) };
    }

    // What the king has answered in it, for the story so far.
    get heard() {
      return Object.entries(this.said).map(([id, accepted]) => ({ request: courtScales.weigh(this.requestOf(id)), answer: answerOf(accepted) }));
    }

    // ================================================================ one guest for her
    // She only takes somebody from the town with a small wish: no tax collector, no ruler, and nobody from a story.
    isForHer(request) {
      if (this.seat !== 'hers' || !request) return false;
      const { id, isForced, partner, dialogue, thanksFor, errand, effect, trial, follow } = request;
      const isFromTown = isVillager(request) || kingdom.audience.guestBook.guests.has(id);
      return isFromTown && !isOfTheRealm(request) && !isForced && !partner && !dialogue && !thanksFor && !errand && !effect && !trial && !follow;
    }

    // What she says is what she is: the kind one says yes, the brave one sends away whoever lies, the clever one counts, and the wild
    // one does what is more fun. Without the gold for it even she has to say no.
    judge(request) {
      const { side } = this;
      if (courtScales.missingFor(request).length > 0) return { yes: false, words: CHILD_WORDS.throne.poor };
      const isShady = Boolean(request.isLie || request.court?.promise) || ['tempt', 'trap'].includes(request.court?.sort);
      const yes = { brave: () => !isShady, kind: () => true, clever: () => this.worthOf(request, true) > this.worthOf(request, false), wild: () => isShady || request.court?.sort === 'risk' || request.words.length % 2 === 0 }[side]();
      return { yes, words: CHILD_WORDS.throne[side][answerOf(yes)] };
    }

    // In gold, with what comes of it later.
    worthOf(request, accepted) {
      const worth = { gold: 1, bread: 4, wood: 4, people: 7, mood: 5, happiness: 5 };
      const sum = (change) => Object.entries(change).reduce((all, [key, amount]) => all + amount * (worth[key] ?? 0), 0);
      const later = request.court?.later?.[answerOf(accepted)] ?? [];
      return sum(courtScales.changeOf(request, accepted)) + later.reduce((all, { change, chance }) => all + (sum(court.scaled(change)) * chance) / 100, 0);
    }

    leaveThrone({ name }, accepted) {
      Object.assign(this, { seat: '', judged: { name, yes: accepted } });
      this.expect(accepted ? 'm3' : 'm2', CHILD_WORDS.throne.later[answerOf(accepted)], 2);
    }

    // The king cannot press a button as long as she decides, see choice() in game.js. A line that says why, or ''.
    whyNotKing(request) {
      return this.scene?.isAnswering || !this.isForHer(request) ? '' : this.named(CHILD_WORDS.throne.whose);
    }

    // Everybody in the hall waits until the guest has said it all. Then she says what she thinks, and presses the button herself.
    updateThrone(delta) {
      const { game } = kingdom;
      const { bubble } = game;
      const request = game.state === 'asking' ? game.queue.first?.request : null;
      if (!request || !this.isForHer(request)) {
        if (this.scene && game.state !== 'reacting') this.leaveScene();
        return;
      }
      if (kingdom.places.isAway || document.querySelector('dialog[open]')) return; // the king looks at something else
      if (!this.scene) {
        this.scene = { time: 0, step: 'listens' };
        bubble.root.classList.add('is-judged');
      }
      const { scene } = this;
      if (scene.step === 'listens') {
        const hasHeardAll = bubble.hasSaidAll && !bubble.isInDialogue;
        scene.time = hasHeardAll ? scene.time + delta : 0;
        if (scene.time > THRONE_SECONDS.thinks) this.speak(request);
      } else if (bubble.hasSaidAll) {
        scene.time += delta;
        if (scene.time > THRONE_SECONDS.read) this.pressButton(request);
      }
    }

    // Also when the guest has gone before she could answer him.
    leaveScene() {
      this.scene = null;
      kingdom.game.bubble.root.classList.remove('is-judged', 'is-hers');
    }

    speak(request) {
      const { bubble } = kingdom.game;
      const { yes, words } = this.judge(request);
      Object.assign(this.scene, { step: 'speaks', time: 0, yes });
      bubble.resized(() => {
        bubble.root.classList.add('is-hers');
        bubble.name.textContent = this.childName;
        bubble.showRank('noble');
        bubble.say(words, 'ask', 0.1, { name: this.childName, voice: 'child', tone: 1 }, {});
      });
      sound.play('panel', { volume: 0.3 });
    }

    pressButton(request) {
      const { game } = kingdom;
      const { root, name } = game.bubble;
      this.scene.isAnswering = true;
      root.classList.remove('is-judged');
      game.answer(this.scene.yes);
      const goOn = game.bubble.whatIsNext;
      game.bubble.whatIsNext = () => {
        root.classList.remove('is-hers');
        name.textContent = request.name;
        game.bubble.showRank(request.rank);
        goOn?.();
      };
    }

    // ================================================================ in the hall
    update(delta) {
      if (!kingdom.isReady) return;
      this.time += delta;
      if (this.seat || this.scene) this.updateThrone(delta);
      this.updateNoise(delta);
    }

    // Now and then one hears her: in the basket she giggles, and later her chalk scratches on the floor.
    updateNoise(delta) {
      const noise = { cradle: 'babygiggle', crawl: 'babygiggle', small: 'chalkdraw' }[this.age];
      if (!noise || this.isVisiting || !HALL_STATES.includes(kingdom.game.state) || kingdom.places?.now !== 'hall') return;
      this.quietFor -= delta;
      if (this.quietFor > 0) return;
      this.quietFor = QUIET.least + Math.random() * QUIET.more;
      sound.play(noise, { volume: 0.14 });
    }

    // She sits there from the moment when she may until her guest goes away. On a day of its own nobody comes whom she could answer.
    get isOnThrone() {
      return (this.seat === 'hers' || Boolean(this.scene)) && !isSpecialDay(kingdom.day) && !this.isVisiting && !NIGHT_STATES.includes(kingdom.game.state);
    }

    // Whoever stands before the king is not beside him.
    get isVisiting() {
      const isSeen = ({ request, x }) => x < VIEW.width + SPRITE.width / 2 && isHers(request) && request.name === this.childName;
      return kingdom.game.queue.everyone().some(isSeen);
    }

    // The king is drawn right after this, and everybody else before drawInFront(). So she is the king only for that moment.
    drawBehindPeople() {
      if (!kingdom.isReady || !this.isOnThrone) return;
      const { king } = kingdom.game;
      this.before = { feeling: king.feeling, hat: king.hat };
      Object.assign(king, { hat: null, feeling: { ...CALM, sprite: ChildLooks.seatedSprite(king.time % 5 < 0.14, this.side, Boolean(kingdom.part('villains')?.isPaper)) } });
    }

    drawInFront() {
      if (this.before) Object.assign(kingdom.game.king, this.before);
      this.before = null;
    }

    get standing() {
      if (!kingdom.isReady) return [];
      const { game } = kingdom;
      const things = ChildLooks.left.filter((fact) => kingdom.has(fact) && game.outcome.seen.has(fact)).map((fact) => ({ y: ChildLooks.leftAt.y, draw: (painter, levels, { dim = 0 }) => ChildLooks.drawLeft(painter, fact, dim) }));
      if (this.isOnThrone) return [...things, { y: ChildLooks.places.king.y, draw: (painter, levels, light) => ChildLooks.drawKing(painter, this.time, levels, light) }];
      const { age } = this;
      if (!age || this.isVisiting) return things;
      const look = this.lookAt(age);
      return [...things, { y: ChildLooks.floorOf(age), draw: (painter, levels, light) => ChildLooks.draw(painter, age, this.time, { look, levels, light }) }];
    }

    // ---- the page in the king's book
    showPage(page) {
      const add = (title, lines, look) => {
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
        text.append(Object.assign(document.createElement('h3'), { textContent: title }), ...lines.map((line) => Object.assign(document.createElement('p'), { textContent: this.named(line) })));
        story.append(text);
        page.append(story);
      };
      const { end, taught, age } = this;
      const { ends, sides, taught: lessons } = CHILD_WORDS;
      const isNamed = this.isAtMill || THE_NAME in this.said;
      const look = this.isAtMill ? ChildLooks.thistle(Boolean(end)) : ['small', 'girl'].includes(age) || end ? this.lookAt(end ? 'girl' : age) : ChildLooks.baby;
      kingsBook.note.textContent = isNamed ? this.childName : 'She has no name yet';
      const now = end ? ends[end][answerOf(this.said[this.lastVisit])] : this.isAtMill ? 'She lives at the mill. You sent her there.' : isNamed ? '{child} lives in your castle.' : 'She came in a basket. Nobody knows from where.';
      add(end ? `The end: ${ends[end].name}` : isNamed ? this.childName : 'The girl from the basket', [now], look);
      SIDES.filter((side) => taught.some((one) => one.side === side)).forEach((side) => {
        const learned = taught.filter((one) => one.side === side).map(({ key }) => lessons[key]);
        add(sides[side], [`You taught her ${learned.length > 1 ? `${learned.slice(0, -1).join(', ')} and ${learned.at(-1)}` : learned[0]}.`]);
      });
      foundEndings.learn();
      const names = Object.keys(ends).filter((other) => other !== end && foundEndings.names.has(`child:${other}`)).map((other) => ends[other].name);
      if (names.length > 0) add('Also found', [names.join(', ')]);
    }

    // ---- the save
    // The admin panel has set another day. A day that is 0 has not come yet.
    moved(difference) {
      ['dueOn', 'calledOn', 'tellsOn'].filter((name) => this[name] > 0).forEach((name) => { this[name] = Math.max(1, this[name] + difference); });
    }

    pack() {
      const { said, dueOn, called, calledOn, tellsOn, isFather, end, seat, judged, done } = this;
      return { said, dueOn, called, calledOn, tellsOn, isFather, end, seat, ...(judged && { judged }), done };
    }

    unpack(saved) {
      Object.assign(this, saved, {
        said: Object.fromEntries(Object.entries(saved.said).filter(([id]) => Object.hasOwn(ALL, id))), judged: saved.judged,
        end: Object.hasOwn(CHILD_WORDS.ends, saved.end) ? saved.end : '', called: Object.hasOwn(ALL, saved.called) ? saved.called : '', seat: saved.seat === 'hers' ? 'hers' : '',
      });
    }
  }
  const THRONE_SECONDS = { thinks: 1.3, read: 2.2 }; // after his last word, and after hers

  // ---- what stays, and brings something every morning
  Object.assign(KEEPSAKE_GIFTS, {
    'child-captain': { name: 'The first sword', about: 'It is made of wood. No robber comes near it. The roads are safe.', gift: { gold: 4 }, news: 'The roads are safe. A trader left some gold beside the wooden sword.' },
    'child-doctor': { name: 'Norman, now a doctor', about: 'Norman is her toad. He looks at the sick, and he says nothing. Most of them get well.', gift: { people: 1 }, news: 'Somebody came to see Norman the toad. He is well now, and he stays.' },
    'child-builder': { name: 'Something that hums', about: 'Nobody knows what it is. In the morning there is wood in it.', gift: { wood: 4 }, news: 'The humming thing went ping. There was wood in it, cut and dry.' },
    'child-sailor': { name: 'The wheel of a ship', about: 'It turns by itself. Then something good comes from the sea.', gift: { gold: 4 }, news: 'The wheel turned by itself. In the evening a sailor brought you gold.' },
    'child-letter': { name: 'A letter in a frame', about: 'People read it, and then they are nice to their children.', gift: { gold: 2 }, news: 'Somebody read the letter in the frame. He left a coin and went home early.' },
    'child-castle': { name: 'A chair with flour on it', about: 'Thistle sits here when she counts the sacks. No sack gets lost.', gift: { bread: 4 }, news: 'Thistle has counted the sacks. There is more bread than anybody thought.' },
    'child-mill': { name: 'A sack from the mill', about: 'There is a small basket on it. The mill sends you a new one every day.', gift: { bread: 3 }, news: 'A sack of flour came from Thistle. The card says: for the king who sent me away.' },
  });

  // What happens in the hall, see happenings-plan.js.
  const does = (name, more) => ({ name, ...more });
  const hearts = does('rise', { what: 'heart', count: 5 });
  const scenes = {
    basket: { yes: hearts }, name: { yes: does('shout', { size: 'big' }), no: hearts }, supper: { yes: does('rise', { what: 'heart', count: 1 }) },
    throne: { yes: does('sparkle', { color: 'gold' }) }, captain: { yes: does('fall', { what: 'confetti', count: 46 }), no: hearts }, doctor: { yes: does('rise', { what: 'heart', count: 9 }), no: hearts },
    builder: { yes: does('toss', { what: 'page', count: 16 }), no: hearts }, sailor: { yes: does('toss', { what: 'coin', count: 14 }), no: hearts }, work: { yes: does('rise', { what: 'heart', count: 9 }) },
  };
  Object.entries(scenes).forEach(([id, scene]) => { CHAPTER_HAPPENINGS[specialId('child', id)] = scene; });

  const story = kingdom.add('child', new ChildStory());
  story.names = Object.keys(ALL); // for tests and sheets
  SPECIALS.child = { from: FIRST.from, every: 1, isUrgent: true, next: (present, day) => story.next(present, day), requestOf: (id) => story.requestOf(id) };
}
