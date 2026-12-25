// The battle as the player sees it: four pages over the hall, all on the same field.
//   stakes    who has come, how it looks for us, and what is on the table
//   placing   everybody already stands well, and may be put somewhere else
//   fight     the film from battle/story.js, or its last picture after "Skip"
//   end       what it has cost. The words come from whoever has opened the battle
//
//   battleView.open(battle, onEnd)   a promise, it is done when the player is back in the hall
//   onEnd(result)                    is called once, as soon as the fight begins: nobody gets a second try by opening the page again.
//                                    Returns { title, lines } for the last page
Object.assign(BACKGROUND, { battle: { 'music-danger': 0.24, evening: 0.3 } }); // what can be heard there, see sound.js

const battleView = (() => { // not only a block: its functions would be known everywhere
  const WHO = { militia: 'people with forks', spear: 'men with spears', archer: 'archers', sword: 'men with swords', rider: 'riders', sheep: 'sheep', dragon: 'a dragon' };
  const GOOD_AT = {
    militia: 'Good at standing in the way.',
    spear: 'Good against horses.',
    archer: 'Good from far away. Better from high up.',
    sword: 'Good against everybody, and they know it.',
    rider: 'Fast. They do not like stakes.',
    sheep: 'Good at standing there.',
    dragon: 'Good at breathing out.',
  };
  const DRAG_FROM = 6; // a finger that moves less than this many dots only taps
  const WALK = 0.32; // seconds, when somebody goes to his new square

  // "7 archers from the Woods", "Edgar and 11 men with swords"
  function whoIs({ unit, men, name, country, from }) {
    const land = from === 'ally' && COUNTRIES[country] ? ` from ${COUNTRIES[country].title.replace('The ', 'the ')}` : '';
    if (unit === 'dragon') return name ?? 'A dragon';
    if (!name) return `${men} ${WHO[unit]}${land}`;
    return men > 1 ? `${name} and ${men - 1} ${WHO[unit]}${land}` : `${name}${land}`;
  }

  // Nobody has seen where the others really stand. So their shadows wait in a row at the far edge.
  function shadowPlaces(battle, field) {
    const rows = [2, 3, 1, 4, 0, 5];
    const free = [8, 9, 7].flatMap((x) => rows.map((y) => ({ x, y }))).filter(({ x, y }) => field.squares[y][x] !== 'water');
    return battle.theirs.map((_, i) => free[i]);
  }

  const make = (tag, className, text = '') => {
    const part = document.createElement(tag);
    if (className) part.className = className;
    part.textContent = text;
    return part;
  };
  const makeButton = (text, act, className = '') => {
    const button = make('button', `answer accept ${className}`);
    button.type = 'button';
    button.append(make('span', 'face', text));
    button.addEventListener('click', act);
    return button;
  };
  const listOf = (lines) => {
    const list = make('ul');
    lines.forEach((line) => list.append(make('li', '', line)));
    return list;
  };

  class BattleView {
    constructor() {
      this.window = null;
      this.page = null;
    }

    get isOpen() {
      return this.window?.isOpen ?? false;
    }

    // Only one window can be open. When another one is, the battle waits until it is closed.
    async open(battle, onEnd) {
      for (let other = document.querySelector('dialog[open]'); other; other = document.querySelector('dialog[open]')) {
        await new Promise((resolve) => { other.addEventListener('close', resolve, { once: true }); });
      }
      this.prepare();
      this.field = makeField(battle);
      this.battle = placeSquads(battle, this.field);
      this.onEnd = onEnd;
      this.hasScouts = (battle.perks?.ours ?? []).includes('quiet-scouts');
      this.starts = this.hasScouts ? null : shadowPlaces(battle, this.field);
      this.scene = new BattleScene(this.battle, this.field, { starts: this.starts, isKnown: this.hasScouts });
      Object.assign(this, { story: null, result: null, chosen: null, aim: null, drag: null, clock: 0, time: 0, stillAt: 0, isBeginning: false });
      this.colorSides();
      this.showStakes();
      const before = sound.time;
      this.window.open();
      sound.time = 'battle';
      this.fit();
      this.isRunning = true;
      this.last = null;
      this.frame = requestAnimationFrame((now) => this.tick(now));
      await new Promise((resolve) => { this.window.onClose = resolve; });
      this.isRunning = false;
      cancelAnimationFrame(this.frame);
      if (sound.time === 'battle') sound.time = before;
      this.page = null;
    }

    // The window is made for the first battle, most kings never see one.
    prepare() {
      if (this.window) return;
      this.window = new KingdomWindow({ id: 'battle', title: 'The battle', className: 'battle-window' });
      this.window.mustChoose = true;
      this.canvas = make('canvas', 'battle-field');
      this.canvas.tabIndex = 0;
      this.canvas.setAttribute('role', 'application');
      this.canvas.setAttribute('aria-label', 'The battlefield. Arrows and Enter move our squads.');
      this.context = this.canvas.getContext('2d', { alpha: false });
      this.top = make('div', 'battle-top');
      this.meters = Object.fromEntries(['ours', 'theirs'].map((side) => {
        const meter = make('p', `battle-meter is-${side}`);
        const parts = { name: make('span', 'battle-side'), count: make('b'), bar: make('i', 'battle-bar') };
        meter.append(parts.name, parts.bar, parts.count);
        this.top.append(meter);
        return [side, { ...parts, meter }];
      }));
      this.card = make('section', 'battle-card');
      this.window.body.append(this.canvas, this.top, this.card);
      this.line = make('p', 'battle-line');
      this.line.setAttribute('aria-live', 'polite');
      this.go = makeButton('Begin', () => this.goOn(), 'battle-go');
      this.window.foot.append(this.line, this.go);
      this.canvas.addEventListener('pointerdown', (event) => this.press(event));
      this.canvas.addEventListener('pointermove', (event) => this.pull(event));
      this.canvas.addEventListener('pointerup', (event) => this.release(event));
      this.canvas.addEventListener('pointercancel', () => { this.drag = null; });
      this.canvas.addEventListener('keydown', (event) => this.key(event));
      window.addEventListener('resize', () => { if (this.isOpen) this.fit(); });
    }

    colorSides() {
      const [, theirs] = countryColors(this.battle.with);
      this.meters.ours.name.textContent = 'Ours';
      this.meters.theirs.name.textContent = COUNTRIES[this.battle.with].short;
      this.meters.ours.meter.style.setProperty('--side', PALETTE.red[3]);
      this.meters.theirs.meter.style.setProperty('--side', theirs);
    }

    turnTo(page) {
      this.page = page;
      this.window.dialog.dataset.page = page;
    }

    // ---- the size of the picture: the largest squares with which all of the field can be seen
    fit() {
      const dots = window.devicePixelRatio || 1;
      const { clientWidth, clientHeight } = this.window.dialog;
      const [wide, high] = [Math.round(clientWidth * dots), Math.round(clientHeight * dots)];
      const isUpright = high > wide;
      const least = battleGround.least(isUpright);
      this.scale = Math.max(1, Math.floor(Math.min(wide / least.width, high / least.height)));
      this.dots = dots;
      this.canvas.width = wide;
      this.canvas.height = high;
      const squares = (part) => Math.ceil((part.offsetHeight * dots) / this.scale);
      this.scene.fit(Math.ceil(wide / this.scale), Math.ceil(high / this.scale), isUpright, { top: squares(this.top), bottom: squares(this.window.foot) });
      this.paint();
    }

    tick(now) {
      if (!this.isRunning) return;
      const delta = Math.min(0.1, this.last === null ? 0 : (now - this.last) / 1000);
      this.last = now;
      this.clock += delta;
      if (this.isBeginning && this.clock >= this.stillAt) this.beginFight();
      else if (this.page === 'fight') this.playOn(delta);
      else if (this.page === 'end') this.time += delta; // they still cheer behind the card
      this.paint();
      this.frame = requestAnimationFrame((next) => this.tick(next));
    }

    paint() {
      const isCalm = wantsLessMotion.matches;
      const options = { isCalm, clock: this.clock };
      if (this.story) {
        this.scene.draw(this.context, this.scale, this.story.at(this.time), options);
        return;
      }
      if (this.page === 'placing') {
        const squad = this.battle.ours[this.chosen];
        options.lit = squad ? this.squaresFor(squad) : [];
        options.chosen = squad && !this.drag?.isMoving ? squad : null;
        options.aim = this.aim;
        if (this.drag?.isMoving) options.lifted = { track: this.chosen, left: this.drag.left, foot: this.drag.foot };
      }
      this.scene.draw(this.context, this.scale, this.clock, options);
    }

    // ---- page 1: what is on the table
    showStakes() {
      const { says = {}, ours, theirs } = this.battle;
      this.turnTo('stakes');
      this.window.title.textContent = says.title ?? 'The battle';
      const head = make('header', 'battle-head');
      const words = make('div');
      words.append(make('h3', '', says.title ?? ''), make('p', '', says.odds ?? ''));
      head.append(this.portrait('calm'), words);
      const rows = make('div', 'battle-rows');
      rows.append(this.lineUp(ours, true), this.lineUp(theirs, false));
      const table = make('div', 'battle-table');
      [['If we win', says.win, 'is-good'], ['If we lose', says.lose, 'is-bad']].forEach(([title, lines, className]) => {
        const half = make('div', className);
        half.append(make('h4', '', title), listOf(lines ?? []));
        table.append(half);
      });
      this.card.className = 'battle-card is-stakes';
      this.card.replaceChildren(head, rows, table, makeButton('To the wall!', () => this.showPlacing()));
    }

    portrait(mood) {
      const face = roundTable.drawRuler(this.battle.with, { mood }).canvas;
      const picture = make('canvas', 'battle-face');
      [picture.width, picture.height] = [face.width, face.height];
      picture.getContext('2d').drawImage(face, 0, 0);
      picture.setAttribute('role', 'img');
      picture.setAttribute('aria-label', COUNTRIES[this.battle.with].ruler);
      return picture;
    }

    // One figure for every squad, with the number of all men beside it. Of the others we only know the shadows.
    lineUp(squads, isOurs) {
      const men = squads.reduce((sum, squad) => sum + (squad.unit === 'sheep' ? 0 : squad.men), 0);
      const wide = squads.map(({ unit }) => (unit === 'dragon' ? 42 : 17)); // squares for each figure
      const leftOf = (i) => wide.slice(0, i).reduce((sum, one) => sum + one, 0) + (wide[i] > 17 ? 21 : 8);
      const layer = new PixelLayer(wide.reduce((sum, one) => sum + one, 14), 30);
      squads.forEach((squad, i) => {
        const look = battleFigures.lookOf(squad, isOurs, i);
        const figure = isOurs || this.hasScouts ? battleFigures.frame(look, 'idle0', 'side') : battleFigures.shadow(look, 'idle0', 'side');
        layer.context.save();
        layer.context.translate(leftOf(i), 28);
        if (!isOurs) layer.context.scale(-1, 1);
        layer.context.drawImage(figure.canvas, -FIGURE_PAPER.x, -FIGURE_PAPER.y);
        layer.context.restore();
      });
      layer.canvas.style.setProperty('--wide', layer.width);
      const row = make('p', isOurs ? 'is-ours' : 'is-theirs');
      const count = squads.length === 1 ? '1 squad' : `${squads.length} squads`;
      row.append(layer.canvas, make('span', '', `${isOurs ? 'We are' : 'They are'} ${count}, ${isOurs || this.hasScouts ? '' : 'about '}${isOurs || this.hasScouts ? men : Math.round(men / 10) * 10} men.`));
      return row;
    }

    // ---- page 2: who stands where
    showPlacing() {
      this.turnTo('placing');
      this.card.replaceChildren();
      this.say('Everybody has a place. Tap a squad to change it.');
      this.go.firstElementChild.textContent = 'Begin';
      this.count(-1);
      const first = this.battle.ours.find((squad) => this.squaresFor(squad).length > 0);
      this.home = first ? { x: first.x, y: first.y } : { x: 0, y: 0 };
      this.canvas.focus({ focusVisible: false, preventScroll: true });
    }

    say(text) {
      if (this.line.textContent !== text) this.line.textContent = text;
    }

    squaresFor(squad) {
      const all = Array.from({ length: FIELD.ours * FIELD.height }, (_, i) => ({ x: i % FIELD.ours, y: Math.floor(i / FIELD.ours) }));
      return all.filter(({ x, y }) => canStand(this.battle, this.field, squad, x, y));
    }

    choose(i) {
      this.chosen = i;
      if (i === null) return;
      const squad = this.battle.ours[i];
      sound.play(squad.unit === 'sheep' ? 'sheep' : squad.unit === 'rider' ? 'hop' : 'armour', { volume: 0.25 });
      this.say(`${whoIs(squad)}. ${isLate(this.battle, squad) ? 'They come in the second round.' : GOOD_AT[squad.unit]}`);
    }

    // Somebody of the others, when his square is touched.
    tellOf(i) {
      const { unit, men } = this.battle.theirs[i];
      this.choose(null);
      if (this.hasScouts) this.say(`${men} ${WHO[unit]}. Our scouts have counted them twice.`);
      else this.say(`${WHO[unit][0].toUpperCase()}${WHO[unit].slice(1)}, we think. Nobody has seen where they stand.`);
    }

    // Puts the chosen squad on a square. Whoever stands there takes the old one.
    put(i, { x, y }) {
      const squad = this.battle.ours[i];
      if (!canStand(this.battle, this.field, squad, x, y)) return false;
      if (squad.x === x && squad.y === y) return true;
      const j = this.battle.ours.findIndex((other) => other.x === x && other.y === y);
      const from = { x: squad.x, y: squad.y };
      if (j >= 0) this.walk(j, from);
      this.walk(i, { x, y });
      return true;
    }

    walk(i, { x, y }) {
      const squad = this.battle.ours[i];
      const track = this.scene.squads.ours[i];
      const isHeld = this.drag?.isMoving && i === this.chosen; // he is already there, in the hand of the player
      track.moves = [{ t: this.clock, end: this.clock + (isHeld ? 0.001 : WALK), path: [[squad.x, squad.y], [x, y]] }];
      Object.assign(squad, { x, y });
      this.stillAt = this.clock + WALK + 0.2;
      sound.play('step1', { volume: 0.4 });
      sound.play('step1', { volume: 0.3, tone: 2, delay: 0.14 });
    }

    // Which square, and who stands there: { x, y, ours, theirs } with numbers of squads, or -1.
    lookAt(event) {
      const box = this.canvas.getBoundingClientRect();
      const [left, top] = [((event.clientX - box.left) * this.dots) / this.scale, ((event.clientY - box.top) * this.dots) / this.scale];
      const at = this.scene.layout.fieldAt(left, top);
      let [x, y] = [Math.floor(at.x), Math.floor(at.y)];
      const isThere = (track) => {
        const place = placeAt(track, Infinity);
        return Math.round(place.x) === x && Math.round(place.y) === y;
      };
      // Archers on a tower stand over the wall, one square further than the field says.
      const isTower = this.field.walls.some((wall) => wall.hasTower && wall.x === x && (wall.y === y || wall.y === y + 1));
      if (isTower && x === FIELD.wall) {
        const row = this.field.walls.find((wall) => wall.hasTower && (wall.y === y || wall.y === y + 1)).y;
        if (this.battle.ours.some((squad) => squad.unit === 'archer' && squad.x === x - 1 && squad.y === row)) [x, y] = [x - 1, row];
      }
      return { x, y, left, top, ours: this.scene.squads.ours.findIndex(isThere), theirs: this.scene.squads.theirs.findIndex(isThere) };
    }

    press(event) {
      if (this.page !== 'placing' || this.isBeginning || !event.isPrimary || event.button > 0) return;
      const place = this.lookAt(event);
      this.aim = null;
      this.home = isOnField(place.x, place.y) && place.x < FIELD.ours ? { x: place.x, y: place.y } : this.home;
      if (place.ours >= 0) {
        this.choose(place.ours);
        const squad = this.battle.ours[place.ours];
        if (this.squaresFor(squad).length > 0) this.drag = { startX: event.clientX, startY: event.clientY, isMoving: false };
        this.canvas.setPointerCapture?.(event.pointerId);
      } else if (this.chosen !== null && this.put(this.chosen, place)) this.chosen = null;
      else if (place.theirs >= 0) this.tellOf(place.theirs);
      else this.choose(null);
    }

    pull(event) {
      const { drag } = this;
      if (!drag) return;
      if (!drag.isMoving && Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) < DRAG_FROM) return;
      const place = this.lookAt(event);
      Object.assign(drag, { isMoving: true, left: place.left, foot: place.top + 8 });
      const at = this.dropSquare(place);
      this.aim = at && canStand(this.battle, this.field, this.battle.ours[this.chosen], at.x, at.y) ? at : null;
    }

    // The feet of a squad are under the finger, so its square is where the finger is.
    dropSquare({ x, y }) {
      return isOnField(x, y) ? { x, y } : null;
    }

    release(event) {
      const { drag } = this;
      if (!drag) return;
      if (drag.isMoving) {
        const at = this.dropSquare(this.lookAt(event));
        if (at) this.put(this.chosen, at);
        this.chosen = null;
      }
      this.drag = null;
      this.aim = null;
    }

    key(event) {
      if (this.page !== 'placing' || this.isBeginning) return;
      const ways = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
      const way = ways[event.key];
      if (way) {
        event.preventDefault();
        if (!this.aim) this.aim = { ...this.home };
        else {
          const [right, down] = this.scene.layout.isUpright ? [-way[1], way[0]] : way; // there the enemy is at the top
          this.aim = { x: clamp(this.aim.x + right, 0, FIELD.ours - 1), y: clamp(this.aim.y + down, 0, FIELD.height - 1) };
        }
        const there = this.battle.ours.find((squad) => squad.x === this.aim.x && squad.y === this.aim.y);
        if (this.chosen === null && there) this.say(`${whoIs(there)}. ${GOOD_AT[there.unit]}`);
        return;
      }
      if (event.key === 'Escape') this.chosen = null;
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      if (!this.aim) this.aim = { ...this.home };
      const i = this.battle.ours.findIndex((squad) => squad.x === this.aim.x && squad.y === this.aim.y);
      if (this.chosen === null) {
        if (i >= 0) this.choose(i);
      } else if (i === this.chosen || this.put(this.chosen, this.aim)) this.chosen = null;
    }

    // The button under the field: "Begin" and later "Skip".
    goOn() {
      if (this.page === 'placing' && !this.isBeginning) {
        Object.assign(this, { chosen: null, aim: null, drag: null, isBeginning: true });
        if (this.clock >= this.stillAt) this.beginFight();
      } else if (this.page === 'fight') this.finish();
    }

    // ---- page 3: the fight
    beginFight() {
      this.isBeginning = false;
      this.result = fight(this.battle, this.field);
      this.ending = this.onEnd?.(this.result);
      this.story = battleStory(this.battle, this.field, this.result, { starts: this.starts, isCalm: wantsLessMotion.matches });
      this.time = 0;
      this.scene.play(this.story);
      this.turnTo('fight');
      this.go.firstElementChild.textContent = 'Skip';
      this.playOn(0);
    }

    playOn(delta) {
      const { story } = this;
      const before = delta === 0 ? -1 : story.at(this.time);
      this.time = Math.min(story.length, this.time + delta);
      const now = story.at(this.time);
      const isNew = ({ t }) => t > before && t <= now;
      story.sounds.filter(isNew).slice(0, 4).forEach(({ name, volume, tone }) => sound.play(name, { volume, tone }));
      const news = story.news.findLast(isNew);
      if (news) this.say(news.text);
      this.count(now);
      if (this.time >= story.length) this.finish();
    }

    // The two bars at the top.
    count(t) {
      Object.entries(this.scene.squads).forEach(([side, tracks]) => {
        const all = tracks.reduce((sum, { unit, began }) => sum + (unit === 'sheep' ? 0 : began), 0);
        const men = this.story ? menAt(tracks, t) : all;
        const { count, bar, meter } = this.meters[side];
        if (count.textContent === String(men)) return;
        count.textContent = men;
        bar.style.setProperty('--share', men / Math.max(1, all));
        meter.classList.toggle('is-few', men <= all / 2);
      });
    }

    // ---- page 4: what is left. Also after "Skip": then the film jumps to its last picture.
    finish() {
      if (this.page !== 'fight') return;
      const wasSkipped = this.time < this.story.length;
      this.time = this.story.length;
      this.count(this.story.at(this.time));
      const { isWon } = this.result;
      const { title, lines = [] } = this.ending ?? { title: isWon ? 'We are still here' : 'They were more' };
      this.turnTo('end');
      sound.time = 'day';
      if (wasSkipped) sound.play(isWon ? 'farcheer' : 'downfall', { volume: 0.4 });
      this.window.title.textContent = title;
      const head = make('header', 'battle-head');
      const words = make('div');
      words.append(make('h3', '', title));
      head.append(this.portrait(isWon ? 'grim' : 'happy'), words);
      this.card.className = `battle-card is-end ${isWon ? 'is-won' : 'is-lost'}`;
      const back = makeButton('Back to the hall', () => this.window.close());
      this.card.replaceChildren(head, listOf(lines), back);
      back.focus({ focusVisible: false });
    }
  }

  return new BattleView();
})();
