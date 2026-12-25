// What is seen of the three cells: the small door in the steps of the throne, the guard with somebody whom he has caught, the mark on
// a guest of whom a prisoner has told, and the window in which the king looks into the cells and listens. The rules are in
// court/cells.js, the drawings in court/cells-looks.js.
{
  const P = PALETTE;
  const cells = kingdom.part('cells');
  const { CELL, PICTURE, FLOOR, WINDOW, DOOR, HOLE, SPOTS } = CellLooks;
  const SCALE = 5; // dots of the canvas for one square, as for the night
  const NIGHT = kingdom.part('night-events');
  const READING = { page: 0.35, wordsAMinute: 900 }; // seconds until a tap counts, and how fast a mouth moves
  const WAY_OUT = 2.6; // seconds that somebody needs who may go

  // ================================================================ how they pass their day in there
  // act   what each of them does between two walks, see ACTS. Nobody does the same as his neighbour for long
  const HABITS = {
    jory: ['dances', 'sleeps'], balm: ['stirs', 'listens'], sprout: ['paints', 'stands'], expert: ['listens', 'scratches'], glove: ['stands', 'listens'], magpie: ['hops', 'stands'], flynn: ['scratches', 'sleeps'],
    lucian: ['stands', 'listens'], amos: ['sleeps', 'stands'], dot: ['paints', 'hops'], twins: ['stands', 'hops'], percival: ['stands', 'stands'], bertil: ['sings', 'scratches'], maud: ['sings', 'stirs'],
  };
  const ROUND = { walk: 2.6, act: 5.2 }; // seconds; one round has two of each
  const WAY = { left: 12, right: 33 }; // squares in a cell between which they walk
  const PLACE_OF = { scratches: 'left', paints: 'left', sleeps: 'left', listens: 'left' }; // the others stay where the window is
  const SHIFT = 3.4; // seconds between the rounds of two neighbours

  // Where he is and what he does now: { x, isRight, act, walked }.
  function momentOf(self, time) {
    const { walk, act } = ROUND;
    const [first, second] = HABITS[self.who];
    const now = (time + self.place * SHIFT + 1) % (2 * (walk + act));
    const spotOf = (name) => WAY[PLACE_OF[name] ?? 'right'];
    const [from, to] = [spotOf(second), spotOf(first)];
    const half = now < walk + act ? { start: from, end: to, act: first, since: now } : { start: to, end: from, act: second, since: now - walk - act };
    if (half.since >= walk || half.start === half.end) return { x: half.end, isRight: PLACE_OF[half.act] !== 'left', act: half.act, since: half.since };
    const share = smooth(half.since / walk);
    return { x: half.start + (half.end - half.start) * share, isRight: half.end > half.start, act: 'walks', left: Math.abs(half.end - half.start) * (1 - share), since: half.since };
  }

  // ================================================================ the picture
  class CellsPicture {
    constructor(canvas) {
      const context = canvas.getContext('2d');
      context.imageSmoothingEnabled = false;
      this.painter = new NIGHT.Painter(context);
      this.lying = new Map(); // look -> the whole person as one drawing
    }

    draw({ time, talking, isSpeaking, leaving }) {
      const { painter } = this;
      const isStill = wantsLessMotion.matches;
      const clock = isStill ? 0 : time;
      painter.stamp(CellLooks.house);
      this.drawMouse(clock, isStill);
      [1, 2].forEach((wall) => this.drawTorch(wall * (CELL.width + CELL.wall) + 1, CELL.top + 14, clock + wall));
      [0, 1, 2].forEach((place) => {
        const left = CellLooks.leftOf(place);
        painter.within(left, CELL.top, CELL.width, CELL.height, () => {
          this.drawRoom(left, place, clock);
          const gone = leaving?.self.place === place ? leaving : null;
          const self = cells.prisonerAt(place);
          const isCatHere = this.catPlace(talking) === place;
          if (isCatHere) this.drawCat(left, self, talking === place, clock);
          if (gone) this.drawLeaving(left, gone, isStill);
          else if (self) this.drawPrisoner(left, self, { clock, isStill, isTalking: talking === place, isSpeaking });
          this.drawShade(left, Boolean(self));
        });
      });
    }

    // ---- the cell
    drawRoom(left, place, time) {
      const { painter } = this;
      const { picture } = CellLooks;
      this.drawTorchLight(left, place, time + place);
      this.drawWindow(left + WINDOW.x, CELL.top + WINDOW.y, time);
      const self = cells.prisonerAt(place);
      const things = self ? this.thingsOf(self) : [cells.traces[place]].filter(Boolean);
      things.forEach((name) => this.drawThing(left, name, time));
      if (self) this.drawDays(left, kingdom.day - self.since);
      painter.stamp(picture('straw'), left + 1, FLOOR - 7);
      painter.stamp(picture('straw'), left + 9, FLOOR - 6);
      if (!things.includes('bowls') && !things.includes('chess')) painter.stamp(picture('bowl'), left + 26, FLOOR - 3);
    }

    // What he has made of the place himself, and everything that he has got from the king. Behind the picture of Flynn something begins.
    thingsOf({ who, said }) {
      const { own, things = {} } = CELL_PEOPLE[who];
      return [own, ...Object.entries(things).filter(([visit]) => said[visit]).map(([, name]) => name)];
    }

    drawThing(left, name, time) {
      const { painter } = this;
      const { x, y, up } = SPOTS[name];
      const layer = CellLooks.picture(name);
      const top = y === undefined ? FLOOR - layer.height - up : CELL.top + y;
      if (name === 'picture' && cells.prisonerCalled('flynn')?.said.spoon) painter.stamp(CellLooks.picture('hole'), left + x + 1, top + 6);
      painter.stamp(layer, left + x, top);
      if (name === 'lamp') painter.glow(left + x + 3, top + 4, 9 + Math.round(Math.sin(time * 5)), 0.36);
    }

    // The sky of the hour, a small cloud, and three bars.
    drawWindow(x, y, time) {
      const { painter } = this;
      const { width, height } = WINDOW;
      const isNight = kingdom.game.isDayOver;
      const { outside, ray } = daylight.now;
      const shaded = (color) => `rgb(${[1, 3, 5].map((at, i) => Math.round((parseInt(color.slice(at, at + 2), 16) * outside[i]) / 255)).join(', ')})`;
      painter.rect(x - 1, y - 1, width + 2, height + 2, OUTLINE);
      painter.rect(x, y, width, height, isNight ? P.blue[0] : shaded(P.blue[4]));
      if (isNight) [[2, 2], [7, 4], [4, 7], [9, 1]].forEach(([dx, dy], i) => painter.rect(x + dx, y + dy, 1, 1, Math.sin(time * 1.4 + i * 2) > -0.7 ? P.gold[4] : P.blue[2]));
      else {
        const cloud = Math.round((time * 0.7) % (width + 8)) - 6;
        painter.within(x, y, width, height, () => { painter.rect(x + cloud, y + 3, 5, 2, '#ffffff'); painter.rect(x + cloud + 1, y + 2, 2, 1, '#ffffff'); painter.rect(x, y + height - 2, width, 2, shaded(P.leaf[3])); });
      }
      [2, 5, 8].forEach((dx) => painter.rect(x + dx, y, 1, height, P.black[2]));
      painter.rect(x - 2, y + height + 1, width + 4, 1, P.stone[4]);
      if (isNight) return;
      // the light falls into the straw, one step to the left in every second row
      for (let row = 0; row < FLOOR - y - height - 2; row += 1) painter.rect(x - 1 - Math.floor(row * 0.62), y + height + 2 + row, width + 1, 1, `rgba(${ray.join(', ')}, .13)`);
    }

    // One scratch for every day, and a long one through every five.
    drawDays(left, days) {
      const { painter } = this;
      for (let day = 0; day < Math.min(days, 15); day += 1) {
        const group = Math.floor(day / 5);
        const [x, y] = [left + 3 + group * 11, CELL.top + 3];
        if (day % 5 === 4) painter.rect(x - 1, y + 2, 9, 1, '#ffffff');
        else painter.rect(x + (day % 5) * 2, y, 1, 5, '#ffffff');
      }
    }

    drawShade(left, isLivedIn) {
      const { painter } = this;
      const { top, width, height } = CELL;
      if (!isLivedIn) painter.rect(left, top, width, height, 'rgba(22, 14, 52, .3)');
      if (kingdom.game.isDayOver) painter.rect(left, top, width, height, 'rgba(22, 14, 72, .26)');
    }

    // On the two walls between the cells. Its light falls to both sides, see drawTorchLight().
    drawTorch(x, y, time) {
      const { painter } = this;
      const height = 3 + (Math.sin(time * 9) > 0 ? 1 : 0);
      painter.rect(x, y, 2, 6, P.wood[1]);
      painter.rect(x, y - height, 2, height, P.orange[3]);
      painter.rect(x, y - height + 1, Math.sin(time * 7) > 0 ? 1 : 2, height - 1, P.gold[4]);
    }

    drawTorchLight(left, place, time) {
      const radius = 13 + Math.round(Math.sin(time * 5) * 0.8);
      if (place > 0) this.painter.glow(left - 2, CELL.top + 13, radius, 0.2);
      if (place < 2) this.painter.glow(left + CELL.width + 2, CELL.top + 13, radius, 0.2);
    }

    // In the earth under the cells somebody else has a home.
    drawMouse(time, isStill) {
      const x = isStill ? 40 : Math.round(((time * 9) % (PICTURE.width + 60)) - 20);
      this.painter.rect(x, FLOOR + 4, 4, 2, P.black[3]);
      this.painter.rect(x + 4, FLOOR + 5, 1, 1, P.pink[3]);
      this.painter.rect(x - 3, FLOOR + 5, 3, 1, P.pink[2]);
    }

    // ---- the cat: beside the one who speaks, otherwise beside the first one who would like to, or where nobody is
    catPlace(talking) {
      if (talking !== null) return talking;
      const waiting = cells.canListen && cells.prisoners.find((self) => cells.waitingFrom(self));
      if (waiting) return waiting.place;
      return [0, 1, 2].find((place) => !cells.prisonerAt(place)) ?? 1;
    }

    drawCat(left, self, isTalking, time) {
      const isWaiting = self && cells.canListen && cells.waitingFrom(self);
      if (isTalking) this.isHonest = isWaiting ? cells.isHonest(self) : this.isHonest;
      const isTurned = self && (isTalking ? !this.isHonest : isWaiting && !cells.isHonest(self));
      const pose = isTurned ? 'turned' : !self ? 'sleeps' : time % 5 > 4.8 ? 'blinks' : 'lies';
      const layer = CellLooks.catPicture(pose);
      const x = self ? (isTurned ? 36 : 28) : 7;
      this.painter.stamp(layer, left + x, FLOOR - layer.height - (self ? 0 : 3));
    }

    // ---- whoever sits there
    lookOf({ who, isHalf }) {
      return CellLooks.lookOf(who, isHalf ? 'half' : 'cell');
    }

    drawPrisoner(left, self, { clock, isStill, isTalking, isSpeaking }) {
      const moment = momentOf(self, clock);
      const isWaiting = cells.canListen && cells.waitingFrom(self) !== null;
      const isAwake = isStill || isTalking || isWaiting || moment.act !== 'sleeps'; // whoever has a question does not sleep
      if (!isAwake) {
        this.drawSleeping(left, self, clock);
        return;
      }
      this.drawThing(left, 'folded', clock);
      const act = isStill || isTalking ? 'stands' : moment.act;
      const x = isTalking || isStill ? 21 : moment.x;
      const beat = Math.floor(clock * 4) % 2;
      const pose = {
        ...STANDING,
        legs: act === 'walks' ? walkingLegs(moment.left) : act === 'dances' && beat ? 'reach' : 'stand',
        mouthOpen: isTalking ? isSpeaking && Math.floor(clock / 0.13) % 2 === 0 : act === 'sings' && beat === 0,
        eyesClosed: !isStill && ((clock + self.place * 1.7) % 6 < 0.13 || act === 'sings'),
        headTurned: act === 'stands' && !isTalking && clock % 9 < 1.4,
      };
      const lift = act === 'dances' || act === 'hops' ? beat * 2 : 0;
      const headX = act === 'scratches' ? beat : 0;
      this.person(self, left + x, FLOOR - 1, pose, isTalking || isStill || moment.isRight, { lift, headX });
      if (act === 'sings') this.drawNotes(left + x + 8, FLOOR - 32, clock);
      if (act === 'scratches') this.drawDust(left + x - 9, FLOOR - 19, clock);
      if (act === 'paints') this.drawDrawing(left + 3, FLOOR - 21, moment.since - ROUND.walk);
      if (!isTalking && isWaiting) this.drawMark(left + x, FLOOR - 1 - figureOf(this.lookOf(self)).height - 9, clock);
    }

    person(self, x, y, pose, isRight, motion) {
      const look = this.lookOf(self);
      drawShadow(this.painter, Math.round(x), y, look.members ? 13 : 7);
      stampPerson(this.painter, personSprite(look, pose, !isRight, 0), Math.round(x), y, motion);
    }

    // On the straw, with the blanket up to the chin. Two brothers have one blanket.
    drawSleeping(left, self, time) {
      const { painter } = this;
      const look = CellLooks.lookOf(self.who, self.who === 'twins' ? 'half' : 'cell');
      if (!this.lying.has(look)) {
        const whole = new PixelLayer(SPRITE.width, SPRITE.height);
        Object.values(personSprite(look, { ...STANDING, eyesClosed: true }, false, 0)).forEach((part) => whole.stamp(part));
        this.lying.set(look, whole);
      }
      const breath = Math.sin(time * 2) > 0 ? 1 : 0;
      painter.turned(this.lying.get(look), left + 13, FLOOR - 9, -Math.PI / 2);
      painter.rect(left + 15, FLOOR - 15 - breath, 21, 10 + breath, OUTLINE);
      painter.rect(left + 16, FLOOR - 14 - breath, 19, 8 + breath, P.purple[2]);
      painter.rect(left + 16, FLOOR - 14 - breath, 19, 2, P.purple[3]);
      [19, 25, 31].forEach((x) => painter.rect(left + x, FLOOR - 11 - breath, 2, 2, P.purple[3]));
      [0, 1].forEach((i) => {
        const age = (time * 0.45 + i * 0.5) % 1;
        painter.faded(1 - age, () => this.drawLetterZ(left + 9 + Math.round(age * 6), FLOOR - 20 - Math.round(age * 12)));
      });
    }

    drawLetterZ(x, y) {
      [[0, 0, 4], [2, 1, 1], [1, 2, 1], [0, 3, 4]].forEach(([dx, dy, width]) => this.painter.rect(x + dx, y + dy, width, 1, '#ffffff'));
    }

    drawNotes(x, y, time) {
      [0, 1, 2].forEach((i) => {
        const age = (time * 0.5 + i / 3) % 1;
        const [left, top] = [Math.round(x + Math.sin(age * 7 + i) * 2 + age * 3), Math.round(y - age * 10)];
        this.painter.faded(1 - age, () => { this.painter.rect(left, top + 3, 2, 2, P.gold[4]); this.painter.rect(left + 2, top, 1, 4, P.gold[4]); });
      });
    }

    drawDust(x, y, time) {
      [0, 1, 2].forEach((i) => {
        const age = (time * 1.6 + i / 3) % 1;
        this.painter.faded(1 - age, () => this.painter.rect(Math.round(x + i - age * 2), Math.round(y + age * 14), 1, 1, P.stone[4]));
      });
    }

    // A sun, a house and a king grow on the wall, line by line.
    drawDrawing(x, y, since) {
      const strokes = [[0, 3, 5, 1, P.gold[4]], [2, 1, 1, 5, P.gold[4]], [0, 9, 6, 1, '#ffffff'], [0, 6, 1, 4, '#ffffff'], [5, 6, 1, 4, '#ffffff'], [1, 5, 4, 1, P.red[3]]];
      strokes.slice(0, Math.ceil(since * 1.6)).forEach(([dx, dy, width, height, color]) => this.painter.rect(x + dx, y + dy, width, height, color));
    }

    // He would like to say something.
    drawMark(x, y, time) {
      const top = Math.round(y - 1 + Math.sin(time * 3));
      const left = Math.round(x) - 5;
      this.painter.rect(left, top, 11, 7, OUTLINE);
      this.painter.rect(left + 1, top + 1, 9, 5, '#ffffff');
      this.painter.rect(left + 4, top + 7, 3, 1, OUTLINE);
      [2, 5, 8].forEach((dx) => this.painter.rect(left + dx, top + 3, 1, 1, P.red[2]));
    }

    drawLeaving(left, { self, time }, isStill) {
      if (isStill) return;
      const share = clamp((time - 0.9) / (WAY_OUT - 0.9), 0, 1);
      const x = 21 + share * 44;
      const pose = { ...STANDING, legs: share > 0 ? walkingLegs(44 * (1 - share)) : 'stand', smiling: true };
      this.person(self, left + x, FLOOR - 1, pose, true, {});
    }
  }

  // ================================================================ the window
  class CellsWindow {
    constructor() {
      this.window = new KingdomWindow({ id: 'cells', title: CELLS_WORDS.title, close: CELLS_WORDS.close, className: 'cells-window' });
      const { body, foot, dialog } = this.window;
      const spots = [0, 1, 2].map((place) => `<button class="cells-spot is-${place}" type="button"></button>`).join('');
      writeInto(body, `<div class="cells-picture"><canvas width="${PICTURE.width * SCALE}" height="${PICTURE.height * SCALE}" aria-hidden="true"></canvas>${spots}</div><div class="cells-said" aria-live="polite"><p class="cells-name"></p><p class="cells-words"></p><p class="cells-moves"></p><p class="why-not" hidden></p></div>`);
      writeInto(foot, '<button class="answer accept cells-yes" type="button" aria-keyshortcuts="A"><span class="face"></span></button><button class="answer refuse cells-no" type="button" aria-keyshortcuts="D"><span class="face"></span></button><button class="answer accept cells-on" type="button"><span class="face">Go on</span></button>');
      const part = (name, root = body) => root.querySelector(`.cells-${name}`);
      Object.assign(this, { name: part('name'), words: part('words'), moves: part('moves'), whyNot: body.querySelector('.why-not'), yes: part('yes', foot), no: part('no', foot), on: part('on', foot) });
      this.spots = [...body.querySelectorAll('.cells-spot')];
      this.spots.forEach((button, place) => button.addEventListener('click', () => this.listenTo(place)));
      this.picture = new CellsPicture(body.querySelector('canvas'));
      this.yes.addEventListener('click', () => this.answer(true));
      this.no.addEventListener('click', () => this.answer(false));
      this.on.addEventListener('click', () => this.goOn());
      dialog.addEventListener('keydown', (event) => this.pressKey(event));
      Object.assign(this, { time: 0, state: 'quiet', talking: null, leaving: null, talkLeft: 0 }); // quiet | told | asked | given
    }

    open() {
      Object.assign(this, { talking: null, leaving: null, state: 'quiet' });
      this.showQuiet();
      this.window.open();
      this.update(0);
    }

    get hint() {
      const { waits, heard, quiet, empty } = CELLS_WORDS.hint;
      if (cells.prisoners.length === 0) return empty;
      if (cells.isWaiting) return waits;
      return cells.canListen ? quiet : heard;
    }

    // Nobody speaks: one line says whether it is worth asking.
    showQuiet() {
      this.state = 'quiet';
      this.talking = null;
      this.say('', this.hint);
      this.showButtons();
      this.nameSpots();
    }

    nameSpots() {
      this.spots.forEach((button, place) => {
        const self = cells.prisonerAt(place);
        const label = self ? `${CELL_PEOPLE[self.who].name}, ${CELLS_WORDS.days(kingdom.day - self.since)}` : CELLS_WORDS.empty;
        button.setAttribute('aria-label', label);
        button.disabled = !self || this.state === 'given';
      });
    }

    say(name, words) {
      this.name.textContent = name;
      this.words.textContent = words;
      this.moves.replaceChildren();
      this.whyNot.hidden = true;
      this.since = 0;
      this.talkLeft = this.talking === null ? 0 : (words.length * 60) / READING.wordsAMinute;
      this.words.classList.toggle('is-quiet', name === '');
    }

    showButtons() {
      const { state } = this;
      this.yes.hidden = state !== 'asked';
      this.no.hidden = state !== 'asked';
      this.on.hidden = !['told', 'given'].includes(state);
    }

    // A tap on somebody. Before the answer the king may still go to another one.
    listenTo(place) {
      const self = cells.prisonerAt(place);
      if (!self || this.state === 'given' || (this.talking === place && this.state !== 'quiet')) return;
      const { name } = CELL_PEOPLE[self.who];
      this.talking = place;
      const visit = cells.canListen ? cells.waitingFrom(self) : null;
      if (!visit) {
        this.state = 'quiet';
        const { asleep } = CELLS_WORDS;
        this.say(`${name}, ${CELLS_WORDS.days(kingdom.day - self.since)}`, asleep[(kingdom.day + place) % asleep.length]);
        this.talkLeft = 0;
        this.showButtons();
        return;
      }
      this.self = self;
      this.request = courtScales.weigh(cells.requestOf(visit));
      this.pages = [...(talk.inTurn(this.request.rowId) ?? []).map(({ words }) => words), this.request.words];
      this.page = 0;
      this.showPage();
    }

    showPage() {
      const isLast = this.page === this.pages.length - 1;
      const { request } = this;
      this.state = isLast ? 'asked' : 'told';
      this.say(request.name, courtScales.sized(this.pages[this.page], request));
      sound.play('button', { volume: 0.2 });
      if (isLast) {
        this.yes.firstElementChild.textContent = request.answers.yes;
        this.no.firstElementChild.textContent = request.answers.no;
        const [missing] = courtScales.missingFor(request); // as in the hall: what is not there cannot be promised
        this.yes.setAttribute('aria-disabled', String(Boolean(missing)));
        if (missing) {
          this.whyNot.textContent = REALM_WORDS.blocked[missing];
          this.whyNot.hidden = false;
        }
      }
      this.showButtons();
      if (!isLast) this.on.focus({ focusVisible: false });
      else this.window.dialog.focus();
    }

    answer(accepted) {
      if (this.state !== 'asked' || this.since < READING.page || (accepted && this.yes.getAttribute('aria-disabled') === 'true')) return;
      const { self } = this;
      sound.answer(accepted);
      const { request, differences } = cells.answer(self, accepted, CellLooks.door);
      this.state = 'given';
      this.say(request.name, courtScales.sized(accepted ? request.thanks : request.sorry, request));
      writeInto(this.moves, differences.filter(({ difference }) => difference !== 0).map(({ key, difference }) => `<span class="${difference > 0 ? 'is-gain' : 'is-loss'}">${iconPicture(key)}<b>${signed(difference)}</b></span>`).join(''));
      if (!cells.prisoners.includes(self)) {
        this.leaving = { self, time: 0 };
        sound.play('armour', { volume: 0.4, delay: 0.8 });
      }
      this.showButtons();
      this.nameSpots();
      this.on.focus({ focusVisible: false });
    }

    goOn() {
      if (this.since < READING.page) return;
      if (this.state === 'told') {
        this.page += 1;
        this.showPage();
      } else if (this.state === 'given') {
        this.leaving = null;
        this.showQuiet();
        this.window.closeButton.focus({ focusVisible: false });
      }
    }

    // The keys of the hall.
    pressKey(event) {
      const { key, target, repeat } = event;
      if (repeat || event.ctrlKey || event.altKey || event.metaKey) return;
      const answer = { a: true, d: false }[key.toLowerCase()];
      if (answer !== undefined) this.answer(answer);
      if (!['Enter', ' '].includes(key) || target.closest('button')) return;
      event.preventDefault();
      this.goOn();
    }

    update(delta) {
      if (!this.window.isOpen) return;
      this.time += delta;
      this.since += delta;
      this.talkLeft -= delta;
      if (this.leaving) this.leaving.time += delta;
      this.picture.draw({ time: this.time, talking: this.talking, isSpeaking: this.talkLeft > 0 && !wantsLessMotion.matches, leaving: this.leaving });
    }
  }

  // ================================================================ in the hall
  const CROSS = ['#...#', '.#.#.', '..#..', '.#.#.', '#...#'];

  class CellsView {
    constructor() {
      this.time = 0;
      this.button = null;
      this.isGuardBusy = false;
    }

    // The button lies over the drawn door, and it is a little larger, for a finger.
    buildButton() {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'cells-door';
      button.hidden = true;
      button.addEventListener('click', () => {
        this.window ??= new CellsWindow();
        this.window.open();
      });
      document.querySelector('.stage').append(button);
      return button;
    }

    update(delta) {
      if (!kingdom.isReady) return;
      this.time += delta;
      this.button ??= this.buildButton();
      const { hasDoor } = cells;
      if (this.button.hidden === hasDoor) this.button.hidden = !hasDoor;
      const label = cells.isWaiting ? CELLS_WORDS.doorWaiting : CELLS_WORDS.door;
      if (this.label !== label) {
        this.label = label;
        this.button.setAttribute('aria-label', label);
      }
      this.moveGuard();
      this.window?.update(delta);
    }

    // While he stands before the king with somebody, his place beside the throne is empty.
    moveGuard() {
      const { guard, queue } = kingdom.game;
      const isBusy = queue.everyone().some(({ request }) => cells.isOwn(request) && request.name === 'Your guard');
      if (isBusy) guard.feeling = { ...CALM, isAway: true };
      else if (this.isGuardBusy) guard.feeling = CALM;
      this.isGuardBusy = isBusy;
    }

    // In front of the steps, and behind the stool and everybody else.
    get standing() {
      return cells.hasDoor ? [{ y: DOOR.y - 6, draw: (painter) => this.drawDoor(painter) }] : [];
    }

    drawDoor(painter) {
      const isStill = wantsLessMotion.matches;
      const { x, y } = DOOR;
      painter.stamp(CellLooks.doorPicture, x, y);
      const count = cells.prisoners.length;
      if (count === 0) return;
      const [left, top] = [x + HOLE.x, y + HOLE.y];
      painter.rect(left, top, HOLE.width, HOLE.height, P.gold[!isStill && Math.sin(this.time * 7) > 0.6 ? 2 : 3]);
      // a pair of eyes, and they blink
      const isBlinking = !isStill && this.time % 4.6 < 0.16;
      if (!isBlinking) [0, 3].forEach((dx) => painter.rect(left + dx, top + 1, 1, 1, OUTLINE));
      [1, 2].forEach((dx) => painter.rect(left + dx, top, 1, 1, P.orange[3]));
      if (cells.isWaiting) this.drawNote(painter, x - 1, y - 8 + (isStill ? 0 : Math.round(Math.sin(this.time * 3) * 0.7)));
    }

    // Somebody has pushed a note through the bars.
    drawNote(painter, x, y) {
      painter.rect(x, y, 9, 7, OUTLINE);
      painter.rect(x + 1, y + 1, 7, 5, '#ffffff');
      painter.rect(x + 3, y + 7, 3, 1, OUTLINE);
      [2, 4, 6].forEach((dx) => painter.rect(x + dx, y + 3, 1, 1, P.red[2]));
    }

    // Chalk on the coat of a guest. Nobody speaks of it.
    drawInFront(painter) {
      if (!cells.tip) return;
      const marked = kingdom.game.queue.visitors.find(({ request }) => cells.isMarked(request));
      if (!marked || marked.x > VIEW.width) return;
      const [left, top] = [Math.round(marked.x) - 2, Math.round(marked.y) - 17];
      CROSS.forEach((row, dy) => [...row].forEach((sign, dx) => { if (sign === '#') painter.rect(left + dx, top + dy, 1, 1, '#ffffff'); }));
    }
  }

  kingdom.add('cells-view', new CellsView());
}
