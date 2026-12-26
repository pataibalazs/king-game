// Puts everything together: about seven people ask the king each day, then come the news, the summary, the night and a new morning.
const REACTION_SECONDS = 2.3;
const STEP_SECONDS = 2.8; // so long the last words stand there before somebody goes on with another question
const WISDOM_SECONDS = 5; // a second thought after the thanks is longer and wants to be read
const EVENING_SECONDS = 1.6; // the last person walks away before the summary opens
const DUSK_DARKNESS = 0.45;
const DARKENING_SPEED = 1.4; // per second
const NIGHT_SECONDS = 0.8; // how long it stays completely dark
const VIEW_AT_NIGHT = 0.8; // outside it never gets completely dark, so the lights of the town can be seen
const DAWN_DARKNESS = 0.5; // the hall waits in this light while new houses rise outside
const HURRY = 3.5; // how much faster the queue walks when the player does not want to wait
const RENEWAL_SECONDS = 1.35; // a richer hall and throne appear from left to right
const SEAT_FALL = { height: 11, seconds: 0.26, bounce: 1.4, bounceSeconds: 0.18 }; // a newly chosen seat drops into its place
// How many dots of the canvas one square takes. The king is 15% bigger than the rest, without uneven squares.
const ROOM_SCALE = 13;
const KING_SCALE = 15;
const CARPET_BOTTOM = 85 + FORWARD;
const STEP_OUTLINE = KING_SCALE / ROOM_SCALE;
const UNDER_BUBBLE = 29; // squares; the bubble goes up for somebody who is taller, like five hats or a child on the shoulders
const KING_PLACE = { x: 47, y: CARPET_BOTTOM - STEP_OUTLINE }; // his lowest step ends in one line with the carpet
const NIGHT_COLOR = '29, 18, 48';
const MORNING_WINDOW = { x: 89, y: 53 }; // the village outside, under the boards of a poor kingdom
const PEOPLE_NEEDED_FOR_GUARD = 50; // a small kingdom has no guard yet
const PLAN_PATIENCE = 3.2; // seconds; so long the doors stay closed when the guests of the date are not known yet

class Game {
  // "saved" is what pack() returned when the game was closed.
  constructor(canvas, { bubble, stock, goods, newsCards, summary, dayView, audience, saved = null }) {
    const { day, decisions, today = [], leastTown = 0 } = saved ?? { day: 1, decisions: 0 };
    const morning = { ...stock.amounts(), ...saved?.morning };
    canvas.width = VIEW.width * ROOM_SCALE;
    canvas.height = (VIEW.height + CEILING_HEIGHT) * ROOM_SCALE;
    this.output = canvas.getContext('2d');
    this.output.imageSmoothingEnabled = false;
    this.painter = new RoomPainter(this.output);
    this.ceiling = buildCeilingLayer();
    this.bubble = bubble;
    this.stock = stock;
    this.goods = goods;
    this.newsCards = newsCards;
    this.summary = summary;
    this.dayView = dayView;
    this.audience = audience;
    this.storybook = audience.storybook;
    this.onAnswer = () => {}; // (request, accepted), after everything about an answer is known
    this.onMorningNews = () => {}; // (text), a line about the night
    this.onLongVisit = () => {}; // before the first answer to somebody who may go on with more questions
    this.nextRequest = null; // what the one who has just got an answer asks next, see court/ways.js
    this.morningNews = null;
    this.shownChoice = null; // what the bubble says about the two answers now
    this.morningGoods = [];
    this.debtLine = null; // what this evening says about the first debt
    this.toldLines = []; // what the cards of this evening have said
    this.king = new King(THRONE.x, THRONE.y - 3);
    this.seat = royalSteps;
    this.seatFallTime = Infinity;
    this.guard = new Guard(10, 106);
    this.hen = null;
    this.keepsakes = new Keepsakes(this); // what the stories have left behind
    this.happenings = new Happenings(this); // what can be seen while somebody gets an answer
    this.outcome = new Outcome(this); // what an answer has led to, and the presents
    this.outside = new OutsideView(this.keepsakes);
    this.leastTown = leastTown; // the town never looks smaller than for so many people, see withTownPeople() in save.js
    this.town = new Town(this.townPeopleOf(morning));
    this.town.onRise = (building, stands) => sound.building(stands);
    audience.settle(day, decisions, audience.returning.length);
    const isNewDay = decisions === 0;
    const areDoorsClosed = isNewDay && audience.isExpectingPlan;
    const guestsLeft = areDoorsClosed ? 0 : audience.countOf(day) - decisions;
    this.queue = new Queue(audience, guestsLeft);
    this.queue.onFirstReady = () => this.greetFirst();
    this.state = 'arriving'; // waiting | arriving | asking | reacting | evening | news | summary | bedtime | night | morning
    this.timedState = this.state;
    this.timedSeconds = 0;
    this.reactionLeft = 0;
    this.wisdomLeft = null; // what the guest still wants to say after his thanks
    this.eveningLeft = 0;
    this.nightLeft = 0;
    this.patienceLeft = PLAN_PATIENCE;
    this.darkness = 0; // of the hall
    this.viewDarkness = 0; // of the town outside
    this.room = null;
    this.nextRoom = null; // the richer room that is just appearing
    this.renewalTime = 0;
    this.hasGuard = morning.people >= PEOPLE_NEEDED_FOR_GUARD;
    this.light = new HallLight(this);
    this.lasting = new Lasting(this); // what stays from the king's guests
    this.town.lasting = this.lasting;
    this.startDay(day, morning, decisions);
    this.today = today;
    if (this.isDayOver) this.startEvening();
    if (areDoorsClosed) this.state = 'waiting';
    else this.queue.stepForward();
  }

  // The room only changes in the morning, so nothing jumps while people are talking.
  startDay(day = this.day + 1, morning = this.stock.amounts(), decisions = 0) {
    this.day = day;
    this.decisions = decisions;
    this.today = []; // everybody who has got an answer today, see noteAnswer()
    this.decisionsWanted = this.audience.countOf(day);
    this.morningStock = morning;
    this.lasting.renew(day);
    this.audience.openPlacesOf(day);
    this.town.mood = moodOf(morning);
    const room = this.buildRoom(this.readLevels());
    const isRicher = this.room && ['gold', 'wood', 'bread'].some((key) => room.levels[key] > this.room.levels[key]);
    if (isRicher && !wantsLessMotion.matches) this.nextRoom = room;
    else this.room = room;
    this.renewalTime = 0;
    const townPeople = this.townPeopleOf(this.morningStock);
    this.town.plan(townPeople);
    this.welcomeGuard();
    this.welcomeHen();
    this.keepsakes.welcome();
    this.showDay();
  }

  townPeopleOf({ people }) {
    return Math.max(people, this.leastTown);
  }

  get isDayOver() {
    return this.decisions >= this.decisionsWanted;
  }

  // What has to be known to go on later. Until the king goes to sleep the day can still be added up.
  pack() {
    const { stock, morningStock, day, decisions, today, leastTown } = this;
    if (this.state !== 'night') return { day, decisions, today, leastTown, morning: morningStock, stock: stock.amounts() };
    return { day: day + 1, decisions: 0, leastTown, morning: stock.amounts(), stock: this.outcome.afterGifts(this.nextMorning) }; // as in wakeUp()
  }

  // What the kingdom has after this night, before the things in the castle bring their presents, see outcome.js: the taxes, and
  // what came of earlier answers. What guests bring was there in the evening already, see quests/effects.js.
  get nextMorning() {
    return amountsOfMorning(this.stock.amounts(), court.nextMorning);
  }

  // The requests that the king still has to answer.
  get openRequests() {
    const visitors = this.state === 'reacting' ? this.queue.visitors.slice(1) : this.queue.visitors;
    return visitors.map(({ request }) => request);
  }

  welcomeGuard() {
    const isNeeded = this.morningStock.people >= PEOPLE_NEEDED_FOR_GUARD;
    if (isNeeded && !this.hasGuard) this.guard.enter();
    this.hasGuard = isNeeded;
  }

  welcomeHen() {
    if (!this.hen && this.storybook.facts.has('pip-lives-here')) this.hen = new Hen();
  }

  get levels() {
    return this.room.levels;
  }

  // Changes what the king sits on. It can happen at any time, not only in the morning.
  chooseSeat(id) {
    this.seat = seatById(id);
    this.room = this.buildRoom(this.room.levels, this.room);
    if (this.nextRoom) this.nextRoom = this.buildRoom(this.nextRoom.levels, this.nextRoom);
  }

  // Shows the newly chosen seat when the window is closed.
  presentSeat() {
    if (wantsLessMotion.matches) return;
    this.seatFallTime = 0;
    sound.play('sit', { volume: 0.7, delay: SEAT_FALL.seconds });
  }

  // "known" is a room of the same levels, then only the seat is new.
  buildRoom(levels, known = null) {
    const room = known ? { ...known } : buildRoomFor(levels, (hall) => this.lasting.furnish(hall));
    room.seatLayers = buildSeatLayers(kingdom.part('special-days')?.seatInsteadOf(this.seat) ?? this.seat, levels.gold);
    room.shade = this.buildShade(room);
    return room;
  }

  // The night inside the hall: everything but the windows gets dark, and the view fades out just above the sills.
  buildShade({ hall, seatLayers }) {
    const shade = new PixelLayer(VIEW.width, VIEW.height);
    const { context } = shade;
    const growth = KING_SCALE / ROOM_SCALE;
    const { left, top } = this.kingCorner();
    shade.stamp(hall);
    context.imageSmoothingEnabled = false;
    [seatLayers.behind, seatLayers.front].forEach(({ canvas }) => {
      context.drawImage(canvas, left, top, canvas.width * growth, canvas.height * growth);
    });
    for (let y = 66; y < VIEW.height; y += 1) {
      shade.rect(0, y, VIEW.width, 1, `rgba(0, 0, 0, ${Math.min(1, (y - 65) / 5)})`);
    }
    context.globalCompositeOperation = 'source-in';
    shade.rect(0, 0, VIEW.width, VIEW.height, `rgb(${NIGHT_COLOR})`);
    return shade;
  }

  readLevels() {
    const levels = {};
    Object.keys(LEVEL_STARTS).forEach((key) => {
      levels[key] = levelOf(key, this.morningStock[key]);
    });
    return levels;
  }

  showDay() {
    this.dayView.show(this.day, this.decisions, this.decisionsWanted);
  }

  greetFirst() {
    if (this.state === 'arriving') this.startAsking();
  }

  startAsking() {
    const { first } = this.queue;
    first.request = readyRequest(first.request, this.day, this.stock.amounts());
    if (first.request.atThrone) {
      first.request = first.request.atThrone();
      first.look = first.request.look;
    }
    this.state = 'asking';
    this.timedState = null; // also when the same one asks again: the two buttons need a calm moment first, see hall-input.js
    this.bubble.root.style.setProperty('--raise', Math.max(0, figureOf(first.look).height - UNDER_BUBBLE)); // see motion.css
    this.bubble.showTale(this.outcome.tales.at(first.request), first.request);
    this.bubble.ask(first);
    this.shownChoice = null;
    this.showChoice();
  }

  // Which answers are possible now. Refusing always is, only the tax collector sometimes leaves no choice.
  get choice() {
    const { request } = this.queue.first;
    const isForChild = kingdom.part('child')?.whyNotKing(request); // she sits on the throne for this one, see court/child.js
    if (isForChild) return { canAccept: false, canRefuse: false, whyNot: isForChild };
    const canRefuse = !request.isForced;
    const whyNoYes = whyNotPayable(courtScales.tooDearIn(request), this.stock.amounts()) || (request.whyNoYes?.() ?? ''); // a request can have a reason of its own
    const whyNot = canRefuse ? whyNoYes : REALM_WORDS.forced;
    return { canAccept: whyNoYes === '', canRefuse, whyNot };
  }

  // Ships can bring gold while somebody is waiting for his answer.
  showChoice() {
    const { choice, shownChoice } = this;
    const isShown = shownChoice?.whyNot === choice.whyNot && shownChoice.canAccept === choice.canAccept && shownChoice.canRefuse === choice.canRefuse;
    if (isShown) return;
    this.shownChoice = choice;
    this.bubble.showChoice(choice);
  }

  answer(accepted) {
    if (this.state !== 'asking') return;
    const visitor = this.queue.first;
    const { request } = visitor;
    const { canAccept, canRefuse } = this.choice;
    const isPossible = accepted ? canAccept : canRefuse;
    if (!isPossible) {
      this.bubble.pointAtReason();
      return;
    }
    if (request.follow && !request.isStep) this.onLongVisit();
    this.state = 'reacting';
    this.nextRequest = request.follow?.(accepted) ?? null;
    if (!request.isStep) this.countAnswer(request, accepted, canRefuse);
    this.reactionLeft = REACTION_SECONDS;
    this.wisdomLeft = accepted ? request.wisdom ?? null : null;
    const isCaught = Boolean(request.court?.promise); // a liar who gets nothing does not even pretend to be sad
    visitor.react(accepted ? 'happy' : isCaught ? 'furious' : 'sad');
    sound.answer(accepted);
    if (accepted) this.king.nod();
    else this.king.shakeHead();
    const role = this.audience.roleOf(request.id);
    const written = accepted ? request.change : request.changeIfRefused;
    const paid = bonuses.amount('visitor', written ?? {}, { request, accepted });
    const change = courtScales.withHappiness(request, accepted, role, courtScales.scaledFor(request, paid));
    const { now, later } = request.isStep ? { now: change, later: null } : partsOfAnswer(request, accepted, change);
    const promise = accepted && !request.isStep ? promiseOf(request, later) : null;
    const differences = this.stock.apply(now);
    this.bubble.reply(accepted, REACTION_DELAY, promise);
    this.keepsakes.hear(accepted);
    this.goods.carry(differences, visitor.hands);
    if (!request.isStep) {
      const newsBefore = this.storybook.news.length;
      this.audience.effects.begin(request.id, later);
      if (accepted) this.audience.begin(request, this.day);
      this.audience.countMagic(request, accepted);
      this.audience.record(request, this.day, accepted, this.decisions);
      this.noteTax(request, accepted);
      this.onAnswer(request, accepted);
      this.lasting.tellNews(request, accepted);
      this.noteNews(request, accepted, differences, this.storybook.news.slice(newsBefore));
    }
    if (accepted && request.isLast) sound.play('storyend', { volume: 0.3, delay: 1 });
    const seconds = this.nextRequest || request.isStep ? 0 : this.happenings.start(request, accepted, visitor);
    this.outcome.show(request, accepted, differences);
    kingdom.tell(request.isStep ? 'wentOn' : 'answered', request, accepted, differences);
    this.reactionLeft = Math.max(this.nextRequest ? STEP_SECONDS : REACTION_SECONDS, seconds);
    this.sceneLeft = seconds;
  }

  // Whoever asks several times still takes only one place of the day, and his first answer is the one that counts.
  countAnswer(request, accepted, canRefuse) {
    const { id, name, look } = request;
    const answered = { id, accepted, ...(isVillager(request) && { name, look }) }; // nobody else knows this villager again
    if (!canRefuse) answered.isForced = true;
    this.decisions += 1;
    this.today.push(answered);
    this.showDay();
  }

  // Between the first and the last answer to one visitor. Nothing is saved then, so after a reload he begins again, and nothing
  // is paid twice.
  get isInLongVisit() {
    return Boolean(this.nextRequest || (this.state === 'asking' && this.queue.first.request.isStep));
  }

  // The same visitor stands there with another question.
  goOn() {
    const { first } = this.queue;
    Object.assign(first, { request: this.nextRequest, look: this.nextRequest.look, reaction: null });
    this.nextRequest = null;
    this.startAsking();
  }

  // For a bigger decision the evening also needs what the town says about it, and what it has changed, for example
  // { gold: -60, people: 4, happiness: 1 }. What was on the ribbon in the hall already is not said again.
  noteNews(request, accepted, differences, startedNews) {
    const { id } = request;
    const { audience } = this;
    const role = audience.roleOf(id);
    const isTold = Boolean(request.court?.atOnce?.[accepted ? 'yes' : 'no']?.news);
    const guest = audience.guestBook.guests.get(id);
    const visit = guest?.visits[Number(request.rowId?.split('#')[1])]; // our court has other words for the same visit, and lines of its own
    const asWritten = { ...request, words: visit?.words ?? request.words, news: visit?.news };
    if (!isBigDecision(asWritten, role)) return;
    const entries = differences.map(({ key, difference }) => [key, Math.round(difference)]);
    const line = newsLineFor(asWritten, accepted, guest, isTold ? [] : startedNews);
    const isOnRibbon = visit?.news && line === this.outcome.newsOf(request, accepted); // the guests of today bring one line, and the king has just read it
    Object.assign(this.today.at(-1), { news: isOnRibbon ? '' : line, change: Object.fromEntries(entries) });
  }

  noteTax(request, accepted) {
    if (!accepted || request.id !== TAX_COLLECTOR) return;
    const line = inTurn(REALM_WORDS.taxed, this.day);
    this.storybook.news.push(line);
  }

  // After the thanks some guests have one more thought, then they go.
  goOnAfterAnswer() {
    if (this.wisdomLeft === null) {
      this.finishReaction();
      return;
    }
    const wisdom = this.wisdomLeft;
    this.wisdomLeft = null;
    this.reactionLeft = WISDOM_SECONDS;
    this.bubble.sayMore(wisdom);
  }

  finishReaction() {
    if (this.outcome.holds()) return; // the king still looks at a present
    if (this.nextRequest) {
      this.goOn();
      return;
    }
    this.letGo();
  }

  // The one before the king leaves, with an answer or without one (see court/pocket.js), and the next one comes.
  letGo() {
    if (this.isDayOver) this.startEvening();
    else this.state = 'arriving';
    this.bubble.close();
    this.queue.sendFirstAway();
  }

  // A tap in the hall: a sentence stands there whole, and after an answer the next guest comes at once.
  // The day never ends faster than usual, and nobody gets an answer. What happens in the hall is seen to its end.
  hurry() {
    if (this.state === 'asking') this.finishTalk();
    if (this.state === 'reacting' && this.sceneLeft <= 0) this.goOnAfterAnswer();
    if (this.state === 'arriving') this.queue.hurry(HURRY);
  }

  // The whole sentence stands there. The voice goes on.
  finishTalk() {
    const { state, bubble } = this;
    const longEnough = 60;
    if (bubble.isInDialogue) {
      bubble.advanceDialogue();
      return;
    }
    if (state === 'asking' && bubble.whatIsNext) bubble.update(longEnough);
    if (!bubble.whatIsNext) bubble.update(longEnough);
  }

  startEvening() {
    this.state = 'evening';
    this.eveningLeft = EVENING_SECONDS;
    this.serveSupper();
    if (kingdom.isReady) kingdom.tell('evening', this.day);
  }

  // Every evening the town eats, see economy.js. The loaves leave through the window.
  serveSupper() {
    const newsBefore = this.storybook.news.length;
    const supper = this.audience.supper?.serve(this.day, this.stock.amounts());
    if (supper) this.goods.carry(this.stock.apply(supper), MORNING_WINDOW);
    this.outcome.hearSupper(this.storybook.news[newsBefore]);
  }

  // The day is over. First the news come up one after the other, then the results. Without news the results come at once.
  openNews() {
    this.receiveLateGifts();
    const cards = [...this.cardsOfToday(), ...this.cardsOfLuck(), ...this.cardOfArrivals()];
    this.toldLines = [];
    this.goods.finish();
    this.lasting.showNightSky();
    if (cards.length === 0) {
      this.openSummary();
      return;
    }
    this.state = 'news';
    this.newsCards.open(this.day, cards, this.summary.sky);
    this.noteToldLine();
  }

  // { name, look, accepted, words, changes: [{ key, label, difference }] } for every bigger decision of today.
  cardsOfToday() {
    const answers = newsOfDay(this.today);
    const known = answers.filter(({ id }) => this.audience.personOf(id));
    return known.map(({ id, accepted, news, change = {} }) => {
      const { name, look } = this.audience.personOf(id);
      return { name, look, accepted, words: news, changes: this.changesOf(change) };
    });
  }

  // What the guests of today and of earlier days bring this evening. When the page is opened again in the evening, it is there already.
  receiveLateGifts() {
    const amounts = this.stock.amounts();
    const afterGifts = this.audience.endDay(this.day, amounts);
    const differences = this.stock.changeTo(afterGifts);
    differences.forEach(({ key, difference }) => this.stock.move(key, difference));
  }

  // Whoever left something to luck comes back and tells how it went.
  cardsOfLuck() {
    const { arrived } = this.audience.effects;
    const known = arrived.filter(({ id, line }) => line && this.audience.personOf(id));
    return known.map(({ id, change, line }) => {
      const { name, look } = this.audience.personOf(id);
      return { name, look, accepted: true, words: line, changes: this.changesOf(change) };
    });
  }

  // One card for all the others, or none: { name, words, changes, arrivals: [{ name, look, accepted, evenings, changes }] }.
  cardOfArrivals() {
    const { arrived } = this.audience.effects;
    const known = arrived.filter(({ id, line }) => !line && this.audience.personOf(id));
    if (known.length === 0) return [];
    const largestFirst = heaviest(known, known.length);
    const arrivals = largestFirst.map(({ id, change, evenings }) => {
      const { name, look } = this.audience.personOf(id);
      return { name, look, accepted: true, evenings, changes: this.changesOf(change) };
    });
    return [{ name: '', words: ARRIVALS_TITLE, changes: [], arrivals }];
  }

  changesOf(change) {
    const changed = STOCK_ITEMS.filter(({ key }) => change[key]);
    return changed.map(({ key, label }) => ({ key, label, difference: change[key] }));
  }

  noteToldLine() {
    const { words } = this.newsCards.current;
    this.toldLines.push(words);
  }

  nextNews() {
    if (this.state !== 'news') return;
    if (this.newsCards.isLast) {
      this.skipNews();
      return;
    }
    this.newsCards.showNext();
    this.noteToldLine();
  }

  skipNews() {
    if (this.state !== 'news') return;
    this.newsCards.close();
    this.openSummary();
  }

  openSummary() {
    this.state = 'summary';
    this.goods.finish();
    this.lasting.showNightSky();
    const results = STOCK_ITEMS.map(({ key, label }) => {
      const amount = this.stock.amountOf(key);
      const difference = amount - this.morningStock[key];
      return { key, label, amount, difference };
    });
    const { news: startedNews, facts } = this.storybook;
    const startedToday = startedNews.filter((line) => !this.toldLines.includes(line)); // a card has just told the others
    this.debtLine = firstDebtLine(this.stock.amounts(), facts);
    const { news, ...rest } = this.outcome.evening(this.debtLine ? [...startedToday, this.debtLine] : startedToday);
    if (!news.includes(this.debtLine)) this.debtLine = null; // no room for it this evening, so it comes on the next one
    const guests = this.guestsOfToday();
    this.summary.open(this.day, results, guests, news, rest);
    sound.fallDusk();
  }

  // Everybody who was here today: { name, look, accepted, isForced }. In a day that an older version has begun some are not known,
  // then nobody is shown.
  guestsOfToday() {
    const everybody = this.today.map(({ id, name, look, accepted, isForced = false }) => ({ person: name ? { name, look } : this.audience.personOf(id), accepted, isForced }));
    const known = everybody.filter(({ person }) => person);
    if (known.length < this.decisions) return [];
    return known.map(({ person, accepted, isForced }) => {
      const { name, look } = person;
      return { name, look, accepted, isForced };
    });
  }

  goToSleep() {
    if (this.state !== 'summary') return;
    if (this.debtLine) this.storybook.facts.add(DEBT_IS_KNOWN); // not before he has had time to read it
    this.summary.close();
    this.state = 'bedtime';
    sound.play('button');
    this.updateBedtime();
  }

  // Whatever wants to be seen after the summary, like the end of a chapter, opens now. Then the king sleeps.
  updateBedtime() {
    if (windowQueue.holds('evening')) return;
    this.fallAsleep();
    sound.fallNight();
  }

  fallAsleep() {
    this.inviteForTomorrow();
    this.state = 'night';
    this.nightLeft = NIGHT_SECONDS;
    kingdom.tell('night', this.day);
    this.storybook.takeNews();
  }

  // Debts bring the tax collector and unrest brings angry villagers. They stand in the queue before it is saved as the one
  // of tomorrow, so nobody gets rid of them by closing the page.
  inviteForTomorrow() {
    const { audience, queue } = this;
    const tomorrow = this.day + 1;
    const visitors = realmVisitorsAfter(this.stock.amounts(), Math.random());
    const requests = queue.visitors.map(({ request }) => request);
    const guestCount = audience.countOf(tomorrow);
    const ofTomorrow = requests.slice(0, guestCount);
    const later = requests.slice(guestCount);
    const coming = audience.makeRoomFor(visitors, ofTomorrow, tomorrow);
    queue.replaceRequests([...coming, ...later]);
  }

  update(delta) {
    this.seatFallTime += delta;
    this.king.update(delta);
    this.guard.update(delta);
    if (this.lasting.isHenHere) this.hen?.update(delta);
    this.lasting.update(delta);
    this.keepsakes.update(delta);
    this.happenings.update(delta);
    this.outcome.update(delta);
    this.town.update(delta);
    this.queue.update(delta);
    this.light.update(delta);
    this.bubble.update(delta);
    this.goods.update(delta);
    this.newsCards.update(delta);
    this.summary.update(delta);
    this.updateDarkness(delta);
    if (this.state === 'asking') this.showChoice();
    if (this.state === 'waiting') this.updateWaiting(delta);
    if (this.state === 'reacting') this.updateReaction(delta);
    if (this.state === 'evening') this.updateEvening(delta);
    if (this.state === 'bedtime') this.updateBedtime();
    if (this.state === 'night' && this.darkness === 1) this.updateNight(delta);
    if (this.state === 'morning') this.updateMorning(delta);
    this.timeState(delta);
  }

  // How long this state has lasted, in seconds. It is new until the next picture is drawn.
  get stateTime() {
    return this.state === this.timedState ? this.timedSeconds : 0;
  }

  timeState(delta) {
    this.timedSeconds = this.stateTime + delta;
    this.timedState = this.state;
  }

  updateReaction(delta) {
    this.reactionLeft -= delta;
    this.sceneLeft -= delta;
    if (this.reactionLeft <= 0) this.goOnAfterAnswer();
  }

  updateEvening(delta) {
    this.eveningLeft -= delta;
    if (this.eveningLeft > 0 || this.outcome.ribbon.isBusy) return; // the last news of a day can be read too
    if (kingdom.part('journey')?.holds()) return; // he has not arrived yet
    if (kingdom.part('night-events')?.holds()) return; // what happens in the dark belongs to this day, see court/nights.js
    this.openNews();
  }

  updateNight(delta) {
    this.nightLeft -= delta;
    if (this.nightLeft <= 0) this.wakeUp();
  }

  wakeUp() {
    const evening = this.stock.amounts();
    const leavingCount = countOfLeaving(evening);
    const { nextMorning } = this;
    this.state = 'morning';
    this.startDay();
    this.morningGoods = this.stock.changeTo(nextMorning); // what came of earlier answers, who has come and who has left
    this.outcome.wakeUp();
    this.morningNews = leavingLine(leavingCount, this.day);
    sound.breakDay();
    kingdom.tell('morning', this.day);
  }

  // It gets light outside, new houses rise, then the hall lights up and shows what became richer.
  updateMorning(delta) {
    if (this.viewDarkness < Math.max(0.2, daylight.dusk + 0.1)) this.town.build(); // there are days on which it stays dark outside
    if (this.town.isGrowing) return;
    this.receiveGifts();
    if (this.darkness > 0) return;
    if (this.nextRoom) this.updateRenewal(delta);
    else if (!this.goods.isBusy && !this.keepsakes.isArriving && !windowQueue.holds('morning')) this.openDoors();
  }

  // The hall is empty, so nobody sees who is chosen now. On a slow connection the first guests wait a moment outside until
  // the guests of the date are known. Later in the day nobody is changed any more.
  openDoors() {
    const isWorthWaiting = this.patienceLeft > 0 && this.audience.isExpectingPlan;
    if (isWorthWaiting) {
      this.state = 'waiting';
      return;
    }
    this.inviteLate();
    kingdom.part('journey')?.setOff(); // on some days nobody comes, because the king is on the road, see court/journey.js
    this.state = 'arriving';
    this.queue.beginDay(this.decisionsWanted);
  }

  updateWaiting(delta) {
    this.patienceLeft -= delta;
    this.openDoors();
  }

  // The guests of the date can have come to be known after this day was planned.
  inviteLate() {
    const { audience, queue, day } = this;
    const requests = queue.visitors.map(({ request }) => request);
    const coming = audience.inviteLate(requests, day);
    if (coming === requests) return;
    queue.replaceRequests(coming);
    this.decisionsWanted = audience.countOf(day);
    this.showDay();
  }

  // Whoever comes or leaves in the night does it through the window with the first light.
  receiveGifts() {
    this.goods.carry(this.morningGoods, MORNING_WINDOW, true);
    this.outcome.bringGifts(this.morningGoods.length > 0);
    this.morningGoods = [];
    if (this.morningNews) this.onMorningNews(this.morningNews);
    this.morningNews = null;
  }

  updateRenewal(delta) {
    if (this.renewalTime === 0) sound.play('shimmer', { volume: 0.45 });
    this.renewalTime += delta;
    if (this.renewalTime < RENEWAL_SECONDS) return;
    this.room = this.nextRoom;
    this.nextRoom = null;
  }

  // How dark the hall and the town outside should be.
  targetDarkness() {
    if (this.state === 'night') return { hall: 1, view: VIEW_AT_NIGHT };
    if (['news', 'summary', 'bedtime'].includes(this.state)) return { hall: DUSK_DARKNESS, view: DUSK_DARKNESS };
    if (this.state === 'morning' && this.town.isGrowing) return { hall: DAWN_DARKNESS, view: daylight.dusk };
    return { hall: 0, view: daylight.dusk };
  }

  updateDarkness(delta) {
    const target = this.targetDarkness();
    const step = delta * DARKENING_SPEED;
    this.darkness += clamp(target.hall - this.darkness, -step, step);
    this.viewDarkness += clamp(target.view - this.viewDarkness, -step, step);
  }

  draw() {
    if (kingdom.part('journey')?.isOnRoad) {
      kingdom.part('journey').road.draw(this.painter);
      return;
    }
    this.happenings.startFrame(this.painter);
    this.town.draw(this.painter, smooth(this.viewDarkness), this.outside);
    this.happenings.drawOutside(this.painter, smooth(this.viewDarkness));
    if (this.nextRoom && this.renewalTime > 0) this.drawRenewal();
    else this.drawRoom(this.room);
  }

  drawRoom(room) {
    const { painter } = this;
    const darkness = smooth(this.darkness);
    this.light.draw(painter, room);
    kingdom.tell('drawInFront', painter);
    this.happenings.draw(painter);
    if (darkness > 0) {
      painter.faded(darkness, () => {
        painter.rect(0, -CEILING_HEIGHT, VIEW.width, CEILING_HEIGHT, `rgb(${NIGHT_COLOR})`);
        painter.stamp(room.shade);
      });
    }
    this.keepsakes.drawInDark(painter, darkness, room.shade);
    kingdom.tell('drawInDark', painter, darkness);
  }

  // The new room pushes the old one away behind a band of light, and leaves sparks.
  drawRenewal() {
    const { painter } = this;
    const width = VIEW.width + 40;
    const edge = Math.round(smooth(shareOf(this.renewalTime, 0, RENEWAL_SECONDS)) * width) - 8;
    const height = VIEW.height + CEILING_HEIGHT;
    painter.within(0, -CEILING_HEIGHT, Math.max(0, edge), height, () => this.drawRoom(this.nextRoom));
    painter.within(edge, -CEILING_HEIGHT, VIEW.width + 8, height, () => this.drawRoom(this.room));
    for (let i = 0; i < 9; i += 1) {
      painter.rect(edge - i, -CEILING_HEIGHT, 1, height, `rgba(255, 249, 214, ${0.62 * (1 - i / 9)})`);
    }
    for (let i = 0; i < 46; i += 1) {
      const x = Math.floor(noiseAt(i, 1, 9) * VIEW.width);
      const y = Math.floor(noiseAt(i, 2, 9) * VIEW.height);
      const age = (edge - x) / 34;
      if (age > 0 && age < 1) this.drawSpark(x, y, age);
    }
  }

  drawSpark(x, y, age) {
    const reach = Math.round(2.4 * arch(age));
    const color = age < 0.5 ? '#ffffff' : PALETTE.gold[4];
    this.painter.rect(x - reach, y, reach * 2 + 1, 1, color);
    this.painter.rect(x, y - reach, 1, reach * 2 + 1, color);
  }

  // The king's corner grows from the middle of its lowest step, so it stays on the floor.
  kingCorner() {
    const growth = KING_SCALE / ROOM_SCALE;
    return { left: KING_PLACE.x - THRONE.x * growth, top: KING_PLACE.y - SEAT_FLOOR * growth };
  }

  // "lit" is how much light falls on the king, from 0 to 1.
  drawKingCorner({ seatLayers, levels }, lit) {
    const { painter } = this;
    const { left, top } = this.kingCorner();
    const growth = KING_SCALE / ROOM_SCALE;
    const height = this.seatHeightNow();
    const stamp = (layer, x = 0, y = 0) => painter.stamp(layer, left + x * growth, top + y * growth - height, KING_SCALE);
    const stampSeat = (layer) => {
      stamp(layer);
      if (lit > 0) painter.faded(lit, () => stamp(litLayer(layer, SEAT_BEAM)));
    };
    this.king.y = seatLayers.kingY;
    stampSeat(seatLayers.behind);
    this.king.draw(stamp, levels);
    if (lit > 0) painter.faded(lit, () => this.king.draw(stamp, levels, true));
    stampSeat(seatLayers.front);
  }

  seatHeightNow() {
    const { height, seconds, bounce, bounceSeconds } = SEAT_FALL;
    const fall = shareOf(this.seatFallTime, 0, seconds);
    return height * (1 - fall * fall) + bounce * arch(shareOf(this.seatFallTime, seconds, bounceSeconds));
  }
}
