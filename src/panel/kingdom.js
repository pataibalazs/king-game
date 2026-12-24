// What the admin panel does to a kingdom: always with the game's own state, so the result is what play would have added.
// It only knows the kingdom of this browser. The window is in window.js.
const PANEL_LIMITS = { goods: 999999999, day: 9999 }; // what the left edge and the field on a phone have room for
// PANEL_COPY (account.js) holds the kingdom before the first change, for as long as the tab is open.

// As far as the game itself allows it, see realm-rules.js: debts have an end, and happiness depends on the people.
function panelLimitsOf(key, { people }) {
  const least = STOCK_LIMITS[key];
  if (key !== 'happiness') return { least, most: PANEL_LIMITS.goods };
  const mostHappiness = mostHappinessFor(people);
  return { least, most: Math.min(PANEL_LIMITS.goods, mostHappiness) };
}

const LAST_BEFORE_ANY_DAY = NEVER_SEEN + 1; // for somebody who has been here, however far the days move back

class PanelKingdom {
  constructor({ game, places, fleet, audience, stockBar }) {
    Object.assign(this, { game, places, fleet, audience, stockBar });
    this.guestBook = audience.guestBook;
    this.planner = this.guestBook.planner;
    this.storybook = audience.storybook;
    this.guests = this.guestBook.guests;
    this.hasNewThings = false; // the hall still looks as before
  }

  // ---- every change goes through here
  change(run) {
    this.keepCopy();
    run();
    this.sendImpossibleHome();
    this.refreshWaiting();
    kingdomSave.panelChanges += 1;
    this.hasNewThings = true;
    saveKingdom();
  }

  // ---- the way back. The copy keeps the mark that its kingdom had, so only an untouched one comes back without it.
  get copy() {
    if (kingdomSave.panelChanges === 0) return null; // it belongs to a kingdom that has been left
    try {
      const text = sessionStorage.getItem(PANEL_COPY);
      return JSON.parse(text);
    } catch {
      return null;
    }
  }

  keepCopy() {
    if (this.copy) return;
    const kingdom = packKingdom();
    const text = kingdomSave.textOf(kingdom);
    sessionStorage.setItem(PANEL_COPY, text); // when this fails nothing is changed, because nothing could be put back
  }

  // The page begins again with the copy. It counts as saved now, or the account would think that it is an old one.
  putBack() {
    const { copy } = this;
    if (!copy) return;
    const kingdom = { ...copy, savedAt: Date.now() };
    const text = JSON.stringify(kingdom);
    localStorage.setItem(SAVE_KEY, text);
    kingdomSave.isOff = true;
    sessionStorage.removeItem(PANEL_COPY);
    location.reload();
  }

  // ---- goods: the number on the left edge follows at once
  setGood(key, amount) {
    const difference = amount - this.stockBar.amountOf(key);
    const differences = this.stockBar.apply({ [key]: difference });
    differences.forEach((change) => {
      this.stockBar.move(change.key, change.difference);
      this.stockBar.showBadge(change.key, change.difference);
    });
  }

  // ---- how often the king has said yes to a guest. Lasting things, gifts and places all follow from it.
  yesCountOf(id) {
    return this.planner.history.get(id).visitsDone;
  }

  setYesCount(id, count) {
    const past = this.planner.history.get(id);
    const { visits, days } = this.guests.get(id);
    const before = past.visitsDone;
    past.visitsDone = count;
    past.isFinished = this.planner.isStoryTold(id, count);
    this.setNextDay(past, count > before, days);
    visits.forEach((visit, i) => {
      const had = before > i;
      const has = count > i;
      if (had !== has) this.switchVisit({ ...visit, id }, has);
    });
  }

  // As if the yes had been given yesterday, so what it brings is there at once and the next visit has its break.
  setNextDay(past, isMore, days) {
    const { day } = this.game;
    past.nextDay = isMore ? Math.max(1, day - 1 + days) : Math.min(past.nextDay, day);
  }

  // What the yes to one visit has added. The visit comes with the id of its guest, or nobody knows whose story it is.
  switchVisit(visit, isOn) {
    const { effect } = visit;
    const { fact } = this.audience.introduce(visit); // one of the first stories: Pip lives here
    const { facts } = this.storybook;
    if (fact?.yes && isOn) facts.add(fact.yes);
    if (fact?.yes && !isOn) facts.delete(fact.yes);
    if (MORNING_EFFECTS.includes(effect)) this.addMorningGift(effect, isOn ? 1 : -1);
    if (effect in PLACE_CHAPTERS && isOn) this.open(effect);
    if (effect in PLACE_CHAPTERS && !isOn) this.close(effect);
  }

  addMorningGift(key, difference) {
    const gifts = this.guestBook.morningGifts;
    const amount = (gifts[key] ?? 0) + difference;
    if (amount > 0) gifts[key] = amount;
    else delete gifts[key];
  }

  hasThing({ guest, visit }) {
    return this.yesCountOf(guest) >= visit;
  }

  // A guest's things come one after the other, so the earlier ones come along, and the later ones go away.
  switchThing({ guest, visit }, isOn) {
    const count = this.yesCountOf(guest);
    const wanted = isOn ? Math.max(count, visit) : Math.min(count, visit - 1);
    if (wanted !== count) this.setYesCount(guest, wanted);
  }

  // ---- places
  factOf(effect) {
    const { [effect]: chapterId } = PLACE_CHAPTERS;
    return this.storybook.chapters.get(chapterId).fact.yes;
  }

  isOpen(effect) {
    const fact = this.factOf(effect);
    return this.storybook.facts.has(fact);
  }

  // The yes of a guest that opens it: { guest, visit }
  giverOf(effect) {
    const isGiver = ({ visits }) => visits.some((visit) => visit.effect === effect);
    const { id, visits } = [...this.guests.values()].find(isGiver);
    const index = visits.findIndex((visit) => visit.effect === effect);
    return { guest: id, visit: index + 1 };
  }

  switchPlace(effect, isOn) {
    const giver = this.giverOf(effect);
    this.switchThing(giver, isOn);
    if (isOn) this.open(effect); // also when somebody had said yes before, and only the place was closed
    else this.close(effect);
  }

  // The evening tells what the king has done, not what the panel did, so its news stay as they were.
  open(effect) {
    const { storybook } = this;
    const { [effect]: chapterId } = PLACE_CHAPTERS;
    const newsBefore = [...storybook.news];
    storybook.settle(chapterId);
    storybook.news = newsBefore;
  }

  close(effect) {
    const fact = this.factOf(effect);
    const place = Object.keys(PLACES).find((name) => PLACES[name].fact === fact);
    this.storybook.facts.delete(fact);
    this.places.known.delete(fact);
    this.places.shown.delete(place);
    if (effect === 'pier') HARBOUR_EFFECTS.forEach((other) => this.switchPlace(other, false)); // no crane without a harbour
  }

  // Why a place cannot be opened or closed now, or an empty text.
  whyPlaceStays(effect) {
    const isHarbourThing = HARBOUR_EFFECTS.includes(effect);
    const fact = this.factOf(effect);
    const place = isHarbourThing ? 'harbour' : Object.keys(PLACES).find((name) => PLACES[name].fact === fact);
    if (this.places.now === place) return 'You are there now. Go back to the throne room first.';
    if (isHarbourThing && !this.isOpen('pier')) return 'It needs the harbour.';
    const wish = this.speaker?.effect;
    const isAskedFor = effect === 'pier' && HARBOUR_EFFECTS.includes(wish) && this.isOpen('pier');
    if (isAskedFor) return 'Somebody is asking for something in the harbour. Give an answer first.';
    return '';
  }

  // Nobody waits to ask for a crane when the harbour is gone. Somebody else takes the place.
  sendImpossibleHome() {
    const { planner, game, guestBook } = this;
    const { queue } = game;
    const isImpossible = ({ id }) => this.guests.has(id) && !planner.canBeOffered(id);
    const waiting = queue.visitors.slice(this.nextPlace).filter(({ request }) => isImpossible(request));
    waiting.forEach((visitor) => {
      const index = queue.visitors.indexOf(visitor);
      const day = this.dayOfPlace(index);
      const newId = this.standInFor(visitor.request.id, day);
      if (!newId) return;
      this.sendHome(visitor);
      queue.visitors[index] = this.newVisitor(newId);
    });
    if (waiting.length > 0) queue.stepForward();
    guestBook.requests = guestBook.requests.map((request) => {
      const newId = isImpossible(request) ? this.standInFor(request.id, guestBook.plannedDay) : null;
      return newId ? guestBook.requestOf(newId) : request;
    });
  }

  standInFor(id, day) {
    const { queue } = this.game;
    const inTheHall = queue.everyone().map(({ request }) => request.id);
    const expected = this.guestBook.requests.map((request) => request.id);
    const newId = this.planner.standIn(day, [...inTheHall, ...expected]);
    if (newId) this.planner.forget(id, day);
    return newId;
  }

  // ---- the fleet
  setShips(count) {
    const { fleet } = this;
    while (fleet.ships.length < count) fleet.buyShip();
    fleet.ships.length = count;
  }

  setUpgrade(name, level) {
    const { fleet } = this;
    while (fleet.levels[name] < level) fleet.improve(name);
    fleet.levels[name] = level;
  }

  // ---- the book of faces
  setFace(id, isMet) {
    const { faces } = album.records;
    if (isMet && !faces.has(id)) {
      const yes = Math.max(1, this.yesCountOf(id));
      faces.set(id, { day: this.game.day, yes, no: 0, isNew: true });
    }
    if (!isMet) faces.delete(id);
    album.sealWhatIsEarned();
    album.onChange();
  }

  // Such a seal would come back by itself.
  isSealEarned(id) {
    const { isEarned } = ROYAL_SEALS.find((seal) => seal.id === id);
    return isEarned(album, null);
  }

  setSeal(id, isGiven) {
    const { seals } = album.records;
    if (isGiven && !seals.has(id)) seals.set(id, { isNew: true });
    if (!isGiven) seals.delete(id);
    album.onChange();
  }

  // ---- the day. All that is planned moves along with it, so all breaks between two visits stay as they were.
  get isEvening() {
    const { state } = this.game;
    const isHallEmpty = state === 'waiting' || state === 'evening';
    return isHallEmpty || NIGHT_STATES.includes(state);
  }

  setDay(day) {
    const { game, planner, guestBook, audience, places, fleet } = this;
    const difference = day - game.day;
    const moved = (number, least) => Math.max(least, number + difference);
    planner.history.forEach((past, id) => {
      if (!planner.hasBeenHere(id)) return;
      past.nextDay = moved(past.nextDay, 1);
      if (past.lastPlanned > NEVER_SEEN) past.lastPlanned = moved(past.lastPlanned, LAST_BEFORE_ANY_DAY);
      if (past.lastBefore > NEVER_SEEN) past.lastBefore = moved(past.lastBefore, LAST_BEFORE_ANY_DAY);
    });
    planner.bigDays = planner.bigDays.map((bigDay) => bigDay + difference).filter((bigDay) => bigDay > 0);
    const counts = [...guestBook.guestCounts].map(([plannedDay, count]) => [plannedDay + difference, count]);
    guestBook.guestCounts = new Map(counts.filter(([plannedDay]) => plannedDay > 0));
    guestBook.plannedDay += difference;
    audience.day += difference;
    fleet.wormDay = moved(fleet.wormDay, 0);
    PLAYED_PLACES.forEach((name) => {
      places.paid[name] = moved(places.paid[name], 0);
      const room = places.rooms[name];
      if (room) room.paidOn = moved(room.paidOn, 0);
    });
    kingdom.moveDays(difference);
    game.day = day;
    game.showDay();
  }

  // ---- who comes next
  // Nobody speaks in the evening, so the first one of the queue is the first one of tomorrow.
  get nextPlace() {
    return this.isEvening ? 0 : 1;
  }

  dayOfPlace(index) {
    const { queue, state, day } = this.game;
    const isBeforeOpening = state === 'waiting' || state === 'morning';
    const isToday = index < queue.guestsLeft || isBeforeOpening;
    return isToday ? day : day + 1;
  }

  get speaker() {
    return this.isEvening ? null : this.game.queue.first.request;
  }

  get nextRequest() {
    const { request } = this.game.queue.visitors[this.nextPlace];
    return readyRequest(request, this.game.day, this.stockBar.amounts()); // with the numbers of now
  }

  // Why a visit cannot be heard now, or an empty text.
  whyNotNext(id, index) {
    const { effect } = this.guests.get(id).visits[index];
    if (this.speaker?.id === id) return 'This guest stands before the king already.';
    if (HARBOUR_EFFECTS.includes(effect) && !this.isOpen('pier')) return 'It needs the harbour.';
    return '';
  }

  // The guest takes the place of the next one in the queue, so a day never has more guests than before. Whoever stood
  // there gets the place that the guest had, or goes home and comes on another day.
  // Everybody who is not in the guest book stays and only steps back: the tax collector, the angry villagers, the court.
  callNext(id, index) {
    const { queue } = this.game;
    const { requests } = this.guestBook;
    const placeOf = (canLeave) => queue.visitors.findIndex(({ request }, i) => i >= this.nextPlace && canLeave(request));
    const guestPlace = placeOf((request) => this.guests.has(request.id));
    const place = guestPlace < 0 ? placeOf((request) => !isOfTheRealm(request)) : guestPlace;
    this.prepareVisit(id, index);
    const present = queue.visitors.findIndex(({ request }) => request.id === id);
    const planned = requests.findIndex((request) => request.id === id);
    const other = queue.visitors[place];
    if (present >= 0) {
      this.swapDays(id, other.request.id);
      queue.visitors[place] = queue.visitors[present];
      queue.visitors[present] = other;
    } else {
      if (planned >= 0) {
        this.swapDays(id, other.request.id);
        requests[planned] = other.request;
      } else this.takeDay(id, other.request.id, this.dayOfPlace(place));
      if (this.storybook.chapters.has(other.request.id)) this.storybook.waiting.unshift(other.request); // this story comes another day
      this.sendHome(other);
      queue.visitors[place] = this.newVisitor(id);
    }
    const [called] = queue.visitors.splice(place, 1);
    queue.visitors.splice(this.nextPlace, 0, called);
    queue.stepForward();
  }

  prepareVisit(id, index) {
    const past = this.planner.history.get(id);
    const { kind } = this.guests.get(id);
    const isGamble = kind === 'gamble' && index > 0; // chance decides between two ends
    this.setYesCount(id, isGamble ? 1 : index);
    if (isGamble) past.ending = index;
  }

  newVisitor(id) {
    const { queue } = this.game;
    const request = this.requestOf(id);
    queue.leaving = queue.leaving.filter((visitor) => visitor.request.id !== id);
    return new Visitor(request, QUEUE_ENTRANCE.x, QUEUE_ENTRANCE.y);
  }

  sendHome(visitor) {
    const { queue } = this.game;
    const wayOut = [{ x: QUEUE_ENTRANCE.x, y: QUEUE_ENTRANCE.y }];
    queue.leaving.push(visitor);
    visitor.walk(wayOut, { speed: EXIT_SPEED, onArrive: () => queue.removeLeaving(visitor) });
  }

  swapDays(id, otherId) {
    if (id === otherId || !this.guests.has(id) || !this.guests.has(otherId)) return;
    const past = this.planner.history.get(id);
    const otherPast = this.planner.history.get(otherId);
    const { lastPlanned } = past;
    past.lastPlanned = otherPast.lastPlanned;
    otherPast.lastPlanned = lastPlanned;
  }

  takeDay(id, otherId, day) {
    if (this.guests.has(otherId)) this.planner.forget(otherId, day); // the people of the stories and of the court have no plan
    this.planner.markPlanned(id, day);
  }

  // ---- the hall shows what is new. The window calls it when it is closed.
  showChanges() {
    if (!this.hasNewThings) return;
    this.hasNewThings = false;
    this.refreshSpeaker();
    this.refreshHall();
  }

  requestOf(id) {
    const request = this.guestBook.requestOf(id);
    return this.audience.introduce(request);
  }

  // Everybody who waits says what the guest book says now, also after an earlier or later visit was chosen.
  refreshWaiting() {
    const waiting = this.game.queue.visitors.slice(this.nextPlace);
    waiting.forEach((visitor) => this.refreshVisitor(visitor));
  }

  // Whoever speaks begins again, but not behind the open window. An answer that has been given stays as it was.
  refreshSpeaker() {
    const { state, queue } = this.game;
    const isAnswered = state === 'reacting';
    if (this.isEvening || isAnswered) return;
    const isNew = this.refreshVisitor(queue.first);
    if (isNew && state === 'asking') this.askAgain();
  }

  refreshVisitor(visitor) {
    const { id, words } = visitor.request;
    if (!this.guests.has(id)) return false;
    const request = this.requestOf(id);
    const isNew = request.words !== words;
    if (isNew) Object.assign(visitor, { request, look: request.look }); // some visits have clothes of their own
    return isNew;
  }

  askAgain() {
    this.game.startAsking();
    if (this.places.isAway) this.game.finishTalk();
  }

  // As if the page had just been opened, only without the goods: the hall grows with them in the morning.
  refreshHall() {
    const { game } = this;
    game.lasting = new Lasting(game);
    game.town.lasting = game.lasting;
    game.hen = null;
    game.welcomeHen();
    game.lasting.renew(game.day);
    game.room = game.buildRoom(game.room.levels);
    if (game.nextRoom) game.nextRoom = game.buildRoom(game.nextRoom.levels);
    game.summary.showSky(); // the usual sky, for a star that is gone
    if (this.places.now === 'trophies') this.places.room.enter();
    if (game.state === 'summary') game.openSummary(); // the results are new too
  }
}
