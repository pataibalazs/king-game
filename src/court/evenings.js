// Evenings out. All day long the king holds court: he may look at the map, but he stays on his throne. When the last visitor
// has gone and the window with the results is open, he may go out once: to one place, or to the window of the neighbours. He
// stays as long as he likes. Back on the throne the window is there again, and the only way on is to bed.
//
// Only his own choice asks here first: a tap on the map, and the buttons on the list of his promises. What the game opens by
// itself (a dream, the supper, the ball, a feast, a trouble) calls places.go() directly and is always allowed.
const EVENING_WORDS = {
  court: 'The court is open. This evening Your Majesty may go out.',
  soon: 'The last visitor has just left. One moment, Your Majesty!',
  choose: 'A free evening! Where would Your Majesty like to go?',
  neighbours: 'A free evening! Whom would Your Majesty like to visit?',
  away: 'One place is enough for one evening. The slippers are waiting at home.',
  back: 'Your Majesty was out this evening. Tomorrow is another one!',
  waiting: 'Somebody is still waiting for Your Majesty there. The others have gone to bed.',
};

class Evenings {
  constructor() {
    this.example = { outOn: wholeFrom(0) };
    this.outOn = 0; // the last day on which he went out in the evening
    this.isAtWindow = false; // he looks at the neighbours, and the results stand behind their window
  }

  start() {
    this.button = document.getElementById('go-out');
    this.button.addEventListener('click', () => {
      sound.play('button');
      kingdom.places.openMap();
    });
  }

  get wasOut() {
    return this.outOn >= kingdom.day;
  }

  // Somewhere to go: a place that is open, or the neighbours.
  get hasGoal() {
    const { places } = kingdom;
    return places.openPlaces.some((name) => name !== 'hall') || places.shownSides.includes('neighbours');
  }

  // Whether the king may choose a place now. Everything that calls him to the map asks this.
  get canGoOut() {
    const { game, places } = kingdom;
    return kingdom.isReady && !dailyKingdom && game.state === 'summary' && !places.isAway && !this.wasOut && this.hasGoal;
  }

  // The place where he has heard a question and then went home, or closed the page, before the round. There he may go once
  // more, see court/matters.js.
  get wayBack() {
    const { places } = kingdom;
    return kingdom.isReady && !places.isAway ? kingdom.part('place-matters')?.waitsIn ?? null : null;
  }

  // He has chosen. It is saved at once, so closing the page does not bring a second evening.
  goOut() {
    this.outOn = kingdom.day;
    kingdom.places.rooms.harbour.saveSoon?.();
  }

  visitWindow() {
    this.goOut();
    this.isAtWindow = true;
  }

  // What the map says while no place is touched, or when one is touched too early.
  hint(side) {
    const { game, places } = kingdom;
    if (this.canGoOut) return side === 'neighbours' ? EVENING_WORDS.neighbours : EVENING_WORDS.choose;
    if (this.wayBack) return EVENING_WORDS.waiting;
    if (places.isAway && this.wasOut) return EVENING_WORDS.away;
    if (this.wasOut) return EVENING_WORDS.back;
    return game.isDayOver ? EVENING_WORDS.soon : EVENING_WORDS.court;
  }

  // The same in two words, for the list of his promises.
  get when() {
    return this.wasOut ? 'Tomorrow evening' : 'This evening';
  }

  // The results are not needed out there. When he is back, they are counted again: he has brought something home.
  arrived() {
    const { game, places } = kingdom;
    if (game.state !== 'summary') return;
    if (places.isAway) game.summary.close();
    else game.openSummary();
  }

  update() {
    const { game, places } = kingdom;
    this.button.hidden = !this.canGoOut && !this.wayBack;
    if (!this.isAtWindow || document.querySelector('dialog[open]') || places.veil.isActive) return;
    this.isAtWindow = false;
    if (!places.isAway && game.state === 'summary') game.openSummary();
  }

  pack() {
    return { outOn: this.outOn };
  }

  unpack({ outOn }) {
    this.outOn = outOn;
  }
}

const evenings = kingdom.add('evenings', new Evenings());
