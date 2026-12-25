// Everything that lives around the throne: the cellar, the seasons, the neighbours... Each of them is a part in a file of its
// own (rooms/, life/). A part hears what happens in the game, remembers what it needs and may draw in the hall. The parts do
// not know each other. What they share is in bonuses.js, specials.js and windows.js.
//
// A part is an object that kingdom.add() gives a name, usually of a class of its own. All of these are optional:
//   start()                                    once: everything stands, and a saved kingdom is back
//   morning(day)                               a new day begins
//   answered(request, accepted, differences)   the king has said yes or no. differences: [{ key, difference }]
//   wentOn(request, accepted, differences)     the same for every later question of somebody who goes on, see court/ways.js
//   evening(day)                               the last one of the day has got his answer
//   night(day)                                 the king falls asleep; whatever the next morning brings is decided now
//   moved(difference)                          the admin panel has set another day: the days that a part remembers move along
//   did(deed, amount)                          something was done in one of the places, the same deeds as in errands.js
//   visited(place, day)                        the king has arrived in a place
//   learned(fact)                              something lasting has happened, see "fact" in stories.js
//   update(delta)                              every frame, also while the king is away
//   drawBehindHills(painter), drawBehindTown(painter), drawOverTown(painter), drawInNightSky(painter, darkness)   outside
//   drawOnWall(painter), drawBehindPeople(painter), drawInFront(painter)   in the hall, from the back to the front
//   drawInDark(painter, darkness)              over the night in the hall: what shines
//   standing                                   things that stand among the people: [{ y, draw(painter, levels, light) }]
//   example, pack(), unpack(saved)             what is saved. "example" is like SAVE_EXAMPLE in save.js; what does not fit it
//                                              is left out, and the part begins again
// The page allows no style="…" inside of HTML, see vercel.json. So the numbers for the style sheet wait in data-wide, data-high
// and data-squares, and they are set here.
const NUMBERS_FOR_STYLE = ['wide', 'high', 'squares'];
function writeInto(element, html) {
  element.innerHTML = html;
  NUMBERS_FOR_STYLE.forEach((name) => element.querySelectorAll(`[data-${name}]`).forEach((part) => part.style.setProperty(`--${name}`, part.dataset[name])));
}

// Remembered days, name -> day, after the admin panel has set another one. None of them is before the first day.
const movedDays = (days, difference) => Object.fromEntries(Object.entries(days).map(([name, day]) => [name, Math.max(0, day + difference)]));

class Kingdom {
  constructor() {
    this.parts = new Map();
    this.isReady = false;
    this.told = null; // the last day of which the parts have heard the morning and the evening
    this.facts = 0; // how many are known already
  }

  add(name, part) {
    part.name = name;
    this.parts.set(name, part);
    return part;
  }

  part(name) {
    return this.parts.get(name);
  }

  // world: { game, audience, stockBar, goods, fleet, places, errands }
  connect(world) {
    Object.assign(this, world);
    this.known = new Set(this.storybook.facts);
    this.isReady = true;
    this.tell('start');
    this.catchUp();
  }

  // When the page was closed in the night, or before the last visitor had gone, the parts still have to hear of it.
  catchUp() {
    const { day, state } = this.game;
    const isEvening = state === 'evening';
    this.told ??= { morning: day, evening: isEvening ? day : day - 1 }; // an older save, or a new kingdom
    if (this.told.morning < day) this.tell('morning', day);
    if (isEvening && this.told.evening < day) this.tell('evening', day);
  }

  tell(event, ...details) {
    if (this.told && event in this.told) [this.told[event]] = details;
    this.parts.forEach((part) => part[event]?.(...details));
  }

  // Without it a part could wait for a day that never comes, or hear of the same morning twice after a reload.
  moveDays(difference) {
    this.told = movedDays(this.told, difference);
    this.tell('moved', difference);
  }

  get storybook() {
    return this.audience.storybook;
  }

  get day() {
    return this.game.day;
  }

  has(fact) {
    return this.storybook.facts.has(fact);
  }

  learn(fact, news = null) {
    this.storybook.facts.add(fact);
    if (news) this.storybook.news.push(news);
  }

  // Gains and prices go through the counters on the left edge. "spot" is in room squares, there the goods fly to and from.
  give(changes, spot = MORNING_WINDOW) {
    const differences = this.stockBar.apply(changes);
    this.goods.carry(differences, spot);
    return differences;
  }

  canPay(price) {
    return Object.entries(price).every(([key, amount]) => this.stockBar.amountOf(key) >= amount);
  }

  // Returns whether there was enough. The price is written as { gold: 5 }.
  pay(price, spot) {
    if (!this.canPay(price)) return false;
    this.give(Object.fromEntries(Object.entries(price).map(([key, amount]) => [key, -amount])), spot);
    return true;
  }

  update(delta) {
    this.storybook.facts.forEach((fact) => {
      if (this.known.has(fact)) return;
      this.known.add(fact);
      this.tell('learned', fact);
    });
    this.tell('update', delta);
  }

  // Whoever stands among the people in the hall.
  get standing() {
    return [...this.parts.values()].flatMap((part) => part.standing ?? []);
  }

  pack() {
    const entries = [...this.parts].filter(([, part]) => part.pack).map(([name, part]) => [name, part.pack()]);
    return { ...Object.fromEntries(entries), told: this.told };
  }

  unpack(saved = {}) {
    if (fits(saved.told, { morning: wholeFrom(1), evening: wholeFrom(0) })) this.told = saved.told;
    this.parts.forEach((part, name) => {
      if (part.unpack && name in saved && fits(saved[name], part.example ?? {})) part.unpack(saved[name]);
    });
  }
}

const kingdom = new Kingdom();

// What can be seen outside: the things of keepsakes.js and those of the parts, see Town.draw().
class OutsideView {
  constructor(keepsakes) {
    ['drawBehindHills', 'drawBehindTown', 'drawOverTown', 'drawInNightSky'].forEach((layer) => {
      this[layer] = (...details) => {
        keepsakes[layer](...details);
        kingdom.tell(layer, ...details);
      };
    });
  }
}
