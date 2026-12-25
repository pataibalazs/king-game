// The evening of a small case: all suspects stand in a row before the king, and he points at one of them. A tap on somebody, on his face
// in the bubble, or the arrow keys choose; the answer button says whom the king has chosen, and "Let them all go" is the other button.
// Whoever is chosen steps before the throne, the advisor makes room for him, and the others go home when all is told.
const LINEUP = {
  y: 109, // before everybody else
  places: { 3: [97, 115, 133], 4: [92, 108, 124, 140] }, // all of them can be seen on a phone
  door: 226, aside: { x: 145, y: 92 }, // where the advisor waits meanwhile
  wait: 0.3, // seconds between two who come in
  shade: 0.35, // the king has to see the mud on their boots, so they stand less in the shade than others
  reach: { side: 9, top: 32, bottom: 4 }, // squares around the feet that belong to somebody
};
const TITLES_BEFORE_NAMES = ['Big', 'Farmer', 'Sir', 'Brother', 'Sister', 'Lady', 'Duchess', 'Dame', 'Maestro', 'Madame', 'Bishop', 'Princess', 'Count', 'Chancellor'];

class CaseLineup {
  constructor(request, people) {
    this.request = request;
    this.people = people.map(({ key, name, look }, i) => ({ key, name, visitor: new Visitor({ name, look }, LINEUP.door + i * 8, LINEUP.y) }));
    this.chosen = null; // one of the people
    this.sinceChoice = 0; // seconds since he can choose, or since he has chosen
    this.stage = 'choosing'; // choosing | pointed | told | leaving
    this.time = 0;
    this.advisor = null; // as soon as somebody else stands in his place
    this.comeIn();
    this.buildFaces();
  }

  static shortName(name) {
    const [first, second] = name.split(' ');
    return TITLES_BEFORE_NAMES.includes(first) ? `${first} ${second}` : first;
  }

  comeIn() {
    const { [this.people.length]: places } = LINEUP.places;
    this.people.forEach(({ visitor }, i) => {
      const spot = { x: places[i], y: LINEUP.y };
      if (wantsLessMotion.matches) visitor.placeAt(spot.x);
      else visitor.walk([spot], { delay: i * LINEUP.wait });
    });
    sound.play('tiptoe', { volume: 0.4 });
  }

  // The same choice in the bubble: big enough for a finger, and with names for a reader.
  buildFaces() {
    this.faces = document.createElement('div');
    this.faces.className = 'case-faces';
    this.faces.setAttribute('role', 'group');
    this.faces.setAttribute('aria-label', CASE_WORDS.slate);
    this.people.forEach((person) => {
      const button = document.createElement('button');
      button.type = 'button';
      writeInto(button, `${pictureOf(drawGiver(person.visitor.look))}<span></span>`);
      button.lastElementChild.textContent = CaseLineup.shortName(person.name);
      button.addEventListener('click', () => this.choose(person));
      person.button = button;
      this.faces.append(button);
    });
    this.faces.hidden = true;
    const { bubble } = kingdom.game;
    bubble.answers.before(this.faces);
  }

  get isChoosing() {
    const { state, bubble } = kingdom.game;
    return this.stage === 'choosing' && state === 'asking' && !bubble.answers.hidden;
  }

  choose(person) {
    if (!this.isChoosing || this.chosen === person) return;
    this.chosen = person;
    this.sinceChoice = 0;
    this.people.forEach((one) => {
      one.button.setAttribute('aria-pressed', String(one === person));
      one.visitor.turnTo(true);
    });
    cases.pointedAt = person.key;
    kingdom.game.bubble.acceptButton.querySelector('.face').textContent = CASE_WORDS.itWas.replace('{name}', CaseLineup.shortName(person.name));
    person.visitor.doEmote('hop', 0.5);
    sound.play('row', { volume: 0.3, tone: this.people.indexOf(person) * 2 });
  }

  move(step) {
    const count = this.people.length;
    const from = this.chosen ? this.people.indexOf(this.chosen) : step > 0 ? -1 : 0;
    this.choose(this.people[(from + step + count) % count]);
  }

  // A yes without a name is no answer yet. Returns whether the king may say it.
  mayPoint() {
    if (this.chosen) return true;
    sound.play('refuse', { volume: 0.2 });
    if (!wantsLessMotion.matches) this.faces.animate({ translate: ['0', '-1.5%', '1.5%', '-1%', '0'] }, 300);
    return false;
  }

  personAt({ x, y }) {
    const { side, top, bottom } = LINEUP.reach;
    const near = this.people.filter(({ visitor }) => Math.abs(visitor.x - x) <= side && y > visitor.y - top && y < visitor.y + bottom);
    return near.sort((a, b) => Math.abs(a.visitor.x - x) - Math.abs(b.visitor.x - x))[0];
  }

  // The king has answered: the chosen one and the advisor change places, or everybody may go.
  answered(accepted) {
    this.stage = 'pointed';
    this.faces.remove();
    if (!accepted) {
      this.leave();
      return;
    }
    const { first } = kingdom.game.queue;
    if (!this.chosen || wantsLessMotion.matches) return;
    first.walk([LINEUP.aside]);
    this.chosen.visitor.walk([{ x: QUEUE_PLACES[0].x, y: QUEUE_Y }]);
  }

  // The one in front of the king is not the advisor any more, but the one he has pointed at. Both go on where they stood.
  takeOver() {
    const { first } = kingdom.game.queue;
    if (this.stage !== 'pointed' || !this.chosen || first.request === this.request || !first.request.isStep) return;
    this.stage = 'told';
    this.advisor = new Visitor(this.request, LINEUP.aside.x, LINEUP.aside.y);
    first.path = [];
    first.placeAt(QUEUE_PLACES[0].x, QUEUE_Y);
    this.people = this.people.filter((person) => person !== this.chosen);
  }

  leave() {
    if (this.stage === 'leaving') return;
    this.stage = 'leaving';
    this.faces.remove();
    this.everyone.forEach((visitor, i) => visitor.walk([{ x: LINEUP.door, y: LINEUP.y }], { delay: (this.everyone.length - i) * 0.12 }));
  }

  get everyone() {
    return [...this.people.map(({ visitor }) => visitor), ...(this.advisor ? [this.advisor] : [])];
  }

  get isGone() {
    return this.stage === 'leaving' && this.everyone.every(({ path }) => path.length === 0);
  }

  update(delta) {
    this.time += delta;
    this.sinceChoice += delta;
    this.everyone.forEach((visitor) => visitor.update(delta));
    this.faces.hidden = !this.isChoosing;
  }

  // The chosen one stands in the light.
  get standing() {
    const isLit = (visitor) => this.stage === 'choosing' && visitor === this.chosen?.visitor;
    return this.everyone.map((visitor) => ({
      y: visitor.y,
      draw: (painter, levels, { dim = 0 }) => visitor.draw(painter, levels, isLit(visitor) ? { lit: 0.7 } : { dim: dim * LINEUP.shade }),
    }));
  }

  // A small golden arrow over the chosen one.
  drawArrow(painter) {
    if (!this.isChoosing || !this.chosen) return;
    const { visitor } = this.chosen;
    const hop = wantsLessMotion.matches ? 0 : Math.round(Math.abs(Math.sin(this.time * 4)) * 2);
    const layer = CaseLineup.arrow();
    painter.stamp(layer, Math.round(visitor.x - layer.width / 2), visitor.y - figureOf(visitor.look).height - layer.height - 4 - hop);
  }
}
CaseLineup.arrow = hardKit.picture(['..YYy..', '..Yyg..', '..Yyg..', 'YYyyygg', '.Yyygg.', '..ygg..', '...g...']);
