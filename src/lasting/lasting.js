// Shows in the game what the king's yeses have left behind. The game calls it in a few places, everything else is in the
// other files of this folder. New things appear with the new morning, like everything else in the hall.
class Lasting {
  constructor(game) {
    this.game = game;
    this.things = countKeepsakes(this.history);
    this.view = null; // what stands outside, on one layer
    this.residents = [];
    this.animals = []; // the names of those on the floor today
    this.parrot = null;
    this.lanternX = LANTERN_ROAD.evening;
  }

  get planner() {
    return this.game.audience.guestBook.planner;
  }

  get history() {
    return this.planner.history;
  }

  get isHenHere() {
    return this.animals.includes('hen');
  }

  // Pip can also have come with one of the old stories.
  livingAnimals(things) {
    const { facts } = this.game.storybook;
    const names = [...SLEEPERS, ...WAKING_ONES];
    const hasOldPip = facts.has('pip-lives-here');
    const isSold = (name) => kingdom.part('sold-things')?.isAway(name, this.game.audience); // see court/echoes.js
    return names.filter((name) => (things[name] >= 1 || (name === 'hen' && hasOldPip)) && !isSold(name));
  }

  chooseAnimals(day, things) {
    const living = this.livingAnimals(things);
    const newcomer = living.find((name) => saidYesOn(this.planner, KEEPSAKE_GIVERS[name], day - 1));
    this.animals = floorAnimalsOn(day, living, newcomer);
  }

  // Called in the morning, before the hall is built.
  renew(day) {
    const { game } = this;
    const things = keepsakesOfMorning(this.planner, day);
    this.things = things;
    this.view = buildKeepsakeView(things);
    this.chooseAnimals(day, things);
    const hasSleeper = SLEEPERS.some((name) => this.animals.includes(name));
    HEN_ROAD.from = hasSleeper ? HEN_ROAD_START.besideSleeper : HEN_ROAD_START.free; // nobody steps on a sleeping dog
    if (things.hen >= 1 && !game.hen) game.hen = new Hen();
    if (game.hen) game.hen.x = Math.max(game.hen.x, HEN_ROAD.from);
    if (things.parrot >= 2 && !this.parrot) this.parrot = new Parrot(game);
    this.residents = residentsFor(things, this.animals, game.hen);
    if (this.parrot) this.residents.push(this.parrot);
    game.king.hat = royalHatFor(things.hats, day);
    game.guard.hasSocks = things.scarf >= 3;
    this.lanternX = LANTERN_ROAD.evening;
  }

  // Somebody has bought one of the animals, and its place is empty at once.
  lose(name) {
    this.animals = this.animals.filter((other) => other !== name);
    this.residents = this.residents.filter((resident) => resident.guestId !== KEEPSAKE_GIVERS[name]);
  }

  furnish(hall) {
    furnishHall(hall, this.things);
  }

  // An animal is not at its place while it stands in front of the king, or while its owner has it in the hands.
  sendVisitorsAway() {
    const { visitors, leaving } = this.game.queue;
    const comingSoon = visitors.slice(0, SEEN_IN_QUEUE + 1); // the last one of these is still outside
    const people = [...comingSoon, ...leaving];
    const guestIds = people.map(({ request }) => request.id);
    this.residents.forEach((resident) => {
      resident.isAway = guestIds.includes(resident.guestId);
    });
  }

  update(delta) {
    this.sendVisitorsAway();
    this.residents.forEach((resident) => resident.update(delta));
    this.moveLantern(delta);
  }

  // In the evening the lantern is seen beside the results, at night in the big windows.
  moveLantern(delta) {
    const { state } = this.game;
    const isBehindResults = this.lanternX < 171 && this.lanternX > LANTERN_ROAD.night;
    if (state === 'night' && isBehindResults) this.lanternX = LANTERN_ROAD.night;
    if (NIGHT_STATES.includes(state)) this.lanternX -= LANTERN_ROAD.speed * delta;
    if (this.lanternX < -10) this.lanternX = VIEW.width;
  }

  drawView(painter) {
    const { first, count } = VIEW_ROWS;
    painter.stampRows(this.view, first, count);
  }

  // The lights outside. "brightness" goes up to 1 while it gets dark.
  drawLights(painter, brightness) {
    const { things } = this;
    painter.faded(brightness, () => {
      if (things.star >= 1) drawWindowStar(painter);
      if (things.pumpkins >= 2) drawPumpkinLight(painter);
      if (things.nightWatch >= 2) drawWatchman(painter, this.lanternX);
    });
  }

  // Called after an answer.
  tellNews(request, accepted) {
    if (!accepted) return;
    const things = countKeepsakes(this.history);
    const line = keepsakeNewsFor(request.id, things);
    if (line) this.game.storybook.news.push(line);
  }

  // The night sky behind the results of the day.
  showNightSky() {
    const things = countKeepsakes(this.history);
    if (things.star === 0) return;
    const sky = nightSkyAddress(drawStarOfTheKing);
    const isMoonBitten = things.star >= 3;
    const moon = isMoonBitten ? moonAddress(biteMoon) : moonAddress();
    this.game.summary.showSky(sky, moon);
  }
}
