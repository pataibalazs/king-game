// The town that the king walks into: it is seen from the tower, in squares that are smaller than those of the hall, so the whole
// town fits into one picture. A tap on a house tells how large it is, what it brings and what the next level costs. What was built
// since the last visit is built in front of his eyes. On a phone the finger pulls the picture.
{
  const { width: WIDTH, height: HEIGHT } = TOWN_SIZE;
  const CAMERA = { least: -23.5, most: 59.5, start: 14 }; // room squares: a phone shows only a part of the town
  const IS_PHONE = window.matchMedia('(max-aspect-ratio: 1/1)');
  const DRAWINGS = { calm: 12, busy: 30 }; // in a second
  const GROW = { first: 0.9, gap: 0.8, hits: [0, 0.3, 0.6], swap: 0.85, land: 1.2, end: 1.5, each: 0.1, lift: 7 }; // seconds, squares
  const FOLK = { least: 3, most: 26, people: 9, each: 3, speed: 9, wait: 3 }; // nobody walks through a ruin
  const FOLK_COLORS = [PALETTE.red, PALETTE.blue, PALETTE.purple, PALETTE.green, PALETTE.orange, PALETTE.gold].map((ramp) => ramp[2]);
  const FOLK_HAIR = [PALETTE.brown[2], PALETTE.black[2], PALETTE.gold[3], PALETTE.orange[2], PALETTE.white[3]];
  const SAILS = { 1: { up: 20, length: 9 }, 2: { up: 27, length: 12 }, 3: { up: 34, length: 13 } }; // where they turn, above the foot of the mill
  const SAIL_STEPS = 10; // drawings for a quarter turn
  const SMOKE = { // id -> level -> chimneys, from the foot of the house
    bakery: { 1: [[4, -27]], 2: [[-6, -30]], 3: [[-6, -34], [11, -29]] },
    smithy: { 1: [[-3, -24]], 2: [[-13, -32]], 3: [[-13, -37], [-1, -34]] },
    tavern: { 2: [[8, -35]], 3: [[8, -45]] },
    houses: { 2: [[5, -27]], 3: [[5, -35]] },
  };
  const NO_SMOKE = [1, 3]; // these houses are out at work
  const numberWords = (count, one, many) => (count === 1 ? one : many.replace('{n}', count));

  const LINES = {
    ruin: 'Nobody lives here any more. But some people would like to. They will come to your hall.',
    today: 'The next harvest comes tomorrow',
    later: 'The next harvest comes in {n} days',
  };

  ICONS.hammer = {
    size: [14, 13],
    draw: (layer) => layer.outlined((part) => {
      part.rect(3, 2, 8, 4, PALETTE.stone[3]);
      part.rect(3, 2, 8, 1, PALETTE.stone[4]);
      part.rect(10, 3, 2, 2, PALETTE.stone[2]);
      part.rect(6, 6, 2, 6, PALETTE.wood[3]);
      part.rect(7, 6, 1, 6, PALETTE.wood[2]);
    }),
  };

  const sailDrawings = new Map();
  function sailsAt(level, step) {
    const key = `${level} ${step}`;
    if (!sailDrawings.has(key)) sailDrawings.set(key, drawSails(SAILS[level].length, step / SAIL_STEPS));
    return sailDrawings.get(key);
  }

  function drawSails(length, turn) {
    const { white, wood, plaster } = PALETTE;
    const middle = length + 3;
    return outlinedThing(middle * 2 + 1, middle * 2 + 1, (part) => {
      for (let arm = 0; arm < 4; arm += 1) {
        const angle = ((arm + turn) * Math.PI) / 2;
        const [across, down] = [Math.cos(angle), Math.sin(angle)];
        const at = (far, side) => [Math.floor(middle + 0.5 + across * far - down * side), Math.floor(middle + 0.5 + down * far + across * side)];
        for (let far = 3; far <= length; far += 0.5) for (let side = 0; side <= 2.5; side += 0.5) part.rect(...at(far, side), 1, 1, Math.floor(far) % 4 === 0 ? plaster[2] : white[4]);
        for (let far = 0; far <= length; far += 0.5) part.rect(...at(far, 0), 1, 1, wood[2]);
      }
      part.rect(middle - 1, middle - 1, 2, 2, PALETTE.gold[3]);
    });
  }

  // One building with everything that belongs to it, on a paper of its own, for the window: { canvas, width, height }.
  function portraitOf(id, level) {
    const drawing = new PixelLayer(TOWN_PAPER.width, TOWN_PAPER.height);
    drawing.stamp(TOWN_DRAWINGS.building(id, level, 0));
    if (id === 'windmill' && level > 0) {
      const sails = sailsAt(level, 3);
      drawing.stamp(sails, TOWN_PAPER.x - (sails.width - 1) / 2, TOWN_PAPER.y - SAILS[level].up - (sails.height - 1) / 2);
    }
    return cutHouse(drawing, boxAround(drawing));
  }

  // The wall has no house of its own, so its picture is a piece of the front with the gate.
  function wallPortrait(level) {
    const [left, top, width, height] = [102, 120, 76, 48];
    return cutHouse(TOWN_DRAWINGS.front(level), { left, top, width, height });
  }

  function cutHouse(layer, { left, top, width, height }) {
    const part = new PixelLayer(width, height);
    part.stamp(layer, -left, -top);
    part.canvas.setAttribute('aria-hidden', 'true');
    return part;
  }

  // The smallest box around everything that is drawn.
  const knownBounds = new WeakMap();
  function boxAround(layer) {
    if (knownBounds.has(layer)) return knownBounds.get(layer);
    const { width, height } = layer;
    const { data } = layer.context.getImageData(0, 0, width, height);
    let [left, top, right, bottom] = [width, height, 0, 0];
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        if (data[(y * width + x) * 4 + 3] === 0) continue;
        [left, right] = [Math.min(left, x), Math.max(right, x + 1)];
        [top, bottom] = [Math.min(top, y), Math.max(bottom, y + 1)];
      }
    }
    const box = { left, top, width: Math.max(1, right - left), height: Math.max(1, bottom - top) };
    knownBounds.set(layer, box);
    return box;
  }

  // ---- the people. They walk along the roads, to the end and back.
  const stepsOf = (road) => road.slice(1).flatMap(([x, y], i) => {
    const [fromX, fromY] = road[i];
    const count = Math.max(1, Math.round(Math.hypot(x - fromX, y - fromY)));
    return Array.from({ length: count }, (_, step) => ({ x: fromX + ((x - fromX) * step) / count, y: fromY + ((y - fromY) * step) / count }));
  });
  const WAYS = TOWN_DRAWINGS.roads.map(stepsOf);

  class TownFolk {
    constructor(number) {
      const pick = (salt) => noiseAt(number, salt, 23);
      this.way = WAYS[Math.floor(pick(1) * WAYS.length)];
      this.at = Math.floor(pick(2) * this.way.length);
      this.turn = pick(3) > 0.5 ? 1 : -1;
      this.side = Math.round(pick(4) * 5) - 2;
      this.speed = FOLK.speed * (0.7 + pick(5) * 0.7);
      this.color = FOLK_COLORS[number % FOLK_COLORS.length];
      this.hair = FOLK_HAIR[Math.floor(pick(6) * FOLK_HAIR.length)];
      this.wait = 0;
    }

    get spot() {
      const { x, y } = this.way[clamp(Math.floor(this.at), 0, this.way.length - 1)];
      return { x: Math.round(x), y: Math.round(y) + this.side + 1 };
    }

    update(delta) {
      this.wait -= delta;
      if (this.wait > 0) return;
      this.at += this.turn * this.speed * delta;
      if (this.at > 0 && this.at < this.way.length - 1) return;
      this.at = clamp(this.at, 0, this.way.length - 1);
      this.turn = -this.turn;
      this.wait = randomBetween(0.5, FOLK.wait);
    }

    draw(picture) {
      const { x, y } = this.spot;
      const step = this.wait > 0 ? 0 : Math.floor(this.at / 2) % 2;
      picture.rect(x, y - 6, 2, 8, OUTLINE);
      picture.rect(x - 1, y - 5, 4, 6, OUTLINE);
      picture.rect(x, y - 5, 2, 1, this.hair);
      picture.rect(x, y - 4, 2, 1, PALETTE.skin[3]);
      picture.rect(x, y - 3, 2, 2, this.color);
      picture.rect(x + step, y - 1, 1, 1, PALETTE.brown[2]);
    }
  }

  // ---- the place
  class TownPlace extends Place {
    constructor(tools) {
      super('town', tools);
      this.part = kingdom.part('town');
      this.picture = new PixelLayer(WIDTH, HEIGHT);
      this.shown = {}; // id -> the level that can be seen now, while something grows it is still the old one
      this.motions = {}; // id -> { time, to }
      this.folk = [];
      this.camera = 0;
      this.cameraGoal = 0;
      this.held = 0;
      this.drag = null;
      this.glitter = Array.from({ length: 400 }, (_, i) => ({ x: Math.floor(noiseAt(i, 1, 31) * WIDTH), y: Math.floor(noiseAt(i, 2, 31) * HEIGHT) })).filter(({ x, y }) => TOWN_DRAWINGS.isWater(x, y)).slice(0, 40);
      this.buildPage();
      IS_PHONE.addEventListener('change', () => this.settleCamera());
    }

    buildPage() {
      this.ground = this.add('div', 'town-ground');
      this.ground.append(this.picture.canvas);
      this.picture.canvas.setAttribute('aria-hidden', 'true');
      this.ground.addEventListener('pointerdown', () => this.grab());
      ['pointerup', 'pointercancel'].forEach((name) => document.addEventListener(name, () => { this.drag = null; }));
      const spots = [...TOWN_DRAWINGS.standing.filter(({ id }) => id !== 'castle'), { id: 'wall', number: 0 }];
      this.buttons = spots.map((spot) => ({ ...spot, button: this.createButton(spot) }));
      this.line = this.add('p', 'town-line');
      this.line.setAttribute('role', 'status');
      this.window = new KingdomWindow({ id: 'town-window', title: '', className: 'town-window' });
      this.window.onClose = () => this.showButtons();
      this.arrows = [-1, 1].map((side) => {
        const button = this.add('button', `answer accept town-arrow ${side < 0 ? 'is-left' : 'is-right'}`);
        button.type = 'button';
        button.setAttribute('aria-label', side < 0 ? 'Look to the left' : 'Look to the right');
        button.innerHTML = `<span class="face" aria-hidden="true">${side < 0 ? '&lt;' : '&gt;'}</span>`;
        button.addEventListener('click', () => this.lookTo(this.cameraGoal + side * 42));
        return button;
      });
    }

    // Every house is a button. Only the first of the five small ones has a name and can be reached with the keyboard.
    createButton({ id, number }) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `spot town-spot is-${id}`;
      if (number === 0) button.innerHTML = '<span class="spot-name"><b></b><i class="town-pips"><i></i><i></i><i></i></i></span>';
      else {
        button.tabIndex = -1;
        button.setAttribute('aria-hidden', 'true');
      }
      button.addEventListener('click', ({ detail }) => { // detail is 0 for a key
        if (!this.hasDragged || detail === 0) this.choose(id);
      });
      button.addEventListener('focus', () => { if (button.matches(':focus-visible')) this.lookTo(roomX(TOWN_PLACES[id]?.x ?? 160) - 86); });
      this.ground.append(button);
      return button;
    }

    // Where the king can tap, and how large everything is.
    showButtons() {
      this.buttons.forEach(({ id, number, x, y, button }) => {
        const level = this.shown[id] ?? 0;
        const box = id === 'wall' ? { left: 141, top: 134, width: 38, height: 30 } : boxOnPicture(boxAround(TOWN_DRAWINGS.building(id, level, number)), x, y);
        button.style.left = `${(box.left / WIDTH) * 100}%`;
        button.style.top = `${(box.top / HEIGHT) * 100}%`;
        button.style.width = `${(box.width / WIDTH) * 100}%`;
        button.style.height = `${(box.height / HEIGHT) * 100}%`;
        if (number > 0) return;
        const { title } = TOWN_BUILDINGS[id];
        const [label, pips] = button.firstElementChild.children;
        if (label.textContent !== title) label.textContent = title;
        [...pips.children].forEach((pip, i) => pip.classList.toggle('is-full', i < level));
        const canBuild = !this.motions[id] && this.part.obstacle(id) === null;
        button.classList.toggle('is-ruin', level === 0);
        button.classList.toggle('can-build', canBuild);
        button.setAttribute('aria-label', level === 0 ? `${title}, a ruin` : `${title}, level ${level}${canBuild ? '. It can be made larger' : ''}`);
      });
    }

    // For the keyboard: the first house that can be made larger.
    get startButton() {
      const own = this.buttons.filter(({ number }) => number === 0);
      return (own.find(({ id }) => this.part.obstacle(id) === null) ?? own.find(({ id }) => id === 'market')).button;
    }

    // ---- coming and going
    enter() {
      this.sparks = [];
      this.motions = {};
      this.shown = { ...this.part.seen };
      const { news } = this.part;
      news.forEach((id, i) => { this.motions[id] = { time: -GROW.first - i * GROW.gap, to: this.part.levelOf(id) }; });
      Object.keys(TOWN_BUILDINGS).filter((id) => !news.includes(id)).forEach((id) => { this.shown[id] = this.part.levelOf(id); });
      if (wantsLessMotion.matches) this.finishBuilding();
      this.part.hasSeen();
      this.fillRoads();
      this.settleCamera(true);
      this.showButtons();
      this.tellHarvest();
      this.drawnAt = null;
    }

    leave() {
      this.finishBuilding();
      this.drag = null;
    }

    finishBuilding() {
      Object.entries(this.motions).forEach(([id, { to }]) => { this.shown[id] = to; });
      this.motions = {};
    }

    fillRoads() {
      const count = Math.min(FOLK.least + Math.floor(this.stockBar.amountOf('people') / FOLK.people), this.part.count * FOLK.each, FOLK.most);
      this.folk = Array.from({ length: count }, (_, number) => new TownFolk(number));
    }

    // The line at the bottom: when the next harvest comes and what is in it.
    tellHarvest() {
      if (this.part.count === 0) {
        this.line.textContent = LINES.ruin;
        return;
      }
      const moves = this.part.movesOf(this.part.harvest().change);
      this.line.textContent = `${numberWords(this.part.daysToHarvest, LINES.today, LINES.later)}${moves ? `: ${moves}` : '.'}`;
    }

    // ---- a house
    choose(id) {
      if (this.motions[id]) return;
      sound.play('button');
      this.openHouse(id);
    }

    openHouse(id) {
      const { title, looks } = TOWN_BUILDINGS[id];
      const level = this.part.levelOf(id);
      const obstacle = this.part.obstacle(id);
      const body = document.createElement('div');
      body.className = 'town-house';
      const about = document.createElement('div');
      about.className = 'town-about';
      about.append(this.text('town-joke', looks[level]));
      if (id === 'barracks' && level > 0) about.append(this.soldiers());
      if (level > 0) about.append(this.effects(level < TOWN_TOP_LEVEL ? 'Now' : 'Every season', id, level));
      if (level > 0 && level < TOWN_TOP_LEVEL) about.append(this.effects(`Level ${level + 1}`, id, level + 1));
      if (level === 0) about.append(this.text('town-hint', 'A ruin. Somebody has to ask you for it first.'));
      if (obstacle === 'rank') about.append(this.text('town-hint', `For level ${level + 1} your ${court.title.toLowerCase()} has to become a ${COURT_RANKS[court.rank + 1].title.toLowerCase()}.`));
      body.append(this.frame(id, level), about);
      this.window.title.textContent = level > 0 ? `${title}, level ${level}` : title;
      this.window.body.replaceChildren(body);
      this.window.foot.replaceChildren(...(obstacle === null || obstacle === 'poor' ? this.offer(id, level + 1, obstacle) : []));
      this.window.open();
    }

    // Who lives in the barracks, and how they feel.
    soldiers() {
      const army = kingdom.part('army');
      const list = document.createElement('ul');
      list.className = 'town-soldiers';
      list.append(...army.list.map((line) => {
        const row = document.createElement('li');
        row.textContent = line;
        return row;
      }));
      if (army.squads.length > 0) list.append(this.text('town-mood', army.word));
      return list;
    }

    offer(id, level, obstacle) {
      const price = this.part.priceOf(id);
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'answer accept town-build';
      button.innerHTML = '<span class="face"></span>';
      button.firstElementChild.textContent = `Build level ${level}`;
      button.disabled = obstacle !== null;
      button.addEventListener('click', () => this.build(id));
      const cost = document.createElement('p');
      cost.className = 'town-cost';
      cost.append('It costs', this.tag(price, (key, amount) => ({ text: shortAmount(amount), isMissing: this.stockBar.amountOf(key) < amount })));
      return [cost, button];
    }

    build(id) {
      const price = this.part.priceOf(id);
      if (this.part.obstacle(id) !== null) return;
      this.window.close();
      const { x, y } = TOWN_PLACES[id] ?? { x: 160, y: 150 };
      this.move(Object.fromEntries(Object.entries(price).map(([key, amount]) => [key, -amount])), { x: roomX(x) - this.camera, y: roomY(y - 8) });
      this.part.raise(id);
      this.part.hasSeen();
      this.motions[id] = { time: -0.35, to: this.part.levelOf(id) };
      if (wantsLessMotion.matches) this.finishBuilding();
      this.showButtons();
      this.tellHarvest();
      if (typeof saveKingdom === 'function') saveKingdom();
    }

    text(className, words) {
      const line = document.createElement('p');
      line.className = className;
      line.textContent = words;
      return line;
    }

    frame(id, level) {
      const frame = document.createElement('div');
      frame.className = 'town-frame';
      const { canvas } = id === 'wall' ? wallPortrait(level) : portraitOf(id, level);
      canvas.style.setProperty('--wide', canvas.width);
      frame.append(canvas);
      return frame;
    }

    // "Every season" and the goods, or what a wall and the barracks are good for.
    effects(name, id, level) {
      const { goods, safe, cheaper } = this.part.broughtBy(id, level);
      const row = document.createElement('p');
      row.className = 'town-does';
      row.append(this.text('town-when', name));
      if (Object.keys(goods).length > 0) row.append(this.tag(goods, (key, amount) => ({ text: signed(amount), isMissing: false })));
      if (id === 'barracks') row.append(this.text('town-effect', `beds for ${kingdom.part('army').roomAt(level)} squads`));
      if (safe > 0) row.append(this.text('town-effect', `keeps ${safe} of 100 thieves out`));
      if (cheaper > 0) row.append(this.text('town-effect', `building costs ${cheaper}% less`));
      return row;
    }

    // Icons with amounts. "write" gives { text, isMissing } for each of them.
    tag(goods, write) {
      const tag = document.createElement('span');
      tag.className = 'town-price';
      Object.entries(goods).forEach(([key, amount]) => {
        const { text, isMissing } = write(key, amount);
        const part = document.createElement('span');
        part.innerHTML = iconPicture(key);
        part.append(text);
        part.title = key;
        part.classList.toggle('is-missing', isMissing);
        tag.append(part);
        tag.insertAdjacentHTML('beforeend', `<span class="only-for-readers">${key} </span>`);
      });
      return tag;
    }

    // ---- the camera of the phone
    grab() {
      this.hasDragged = false;
      if (IS_PHONE.matches) this.drag = { x: null, camera: this.camera };
    }

    tap(x, y) {
      this.grab();
      return [x, y];
    }

    point(x) {
      if (!this.drag) return;
      this.drag.x ??= x;
      const moved = this.drag.x - x;
      if (Math.abs(moved) > 3) this.hasDragged = true;
      this.cameraGoal = clamp(this.drag.camera + moved, CAMERA.least, CAMERA.most);
      this.camera = this.cameraGoal;
    }

    hold(key, isDown) {
      const side = { ArrowLeft: -1, ArrowRight: 1 }[key];
      if (side && IS_PHONE.matches) this.held = isDown ? side : 0;
    }

    settleCamera(isArriving = false) {
      const [first] = Object.keys(this.motions);
      const goal = !IS_PHONE.matches ? 0 : first ? clamp(roomX(TOWN_PLACES[first]?.x ?? 160) - 86, CAMERA.least, CAMERA.most) : CAMERA.start;
      this.cameraGoal = goal;
      this.camera = isArriving && IS_PHONE.matches && !wantsLessMotion.matches ? clamp(goal > 0 ? goal - 26 : goal + 26, CAMERA.least, CAMERA.most) : goal; // a short look around: there is more
    }

    lookTo(goal) {
      if (IS_PHONE.matches) this.cameraGoal = clamp(goal, CAMERA.least, CAMERA.most);
    }

    updateCamera(delta) {
      if (this.held) this.lookTo(this.cameraGoal + this.held * 70 * delta);
      this.camera += (this.cameraGoal - this.camera) * (wantsLessMotion.matches ? 1 : Math.min(1, delta * 5));
      if (Math.abs(this.cameraGoal - this.camera) < 0.04) this.camera = this.cameraGoal;
      const [least, most] = this.arrows;
      least.disabled = this.cameraGoal <= CAMERA.least;
      most.disabled = this.cameraGoal >= CAMERA.most;
      if (this.shownCamera === this.camera) return;
      this.shownCamera = this.camera;
      this.ground.style.transform = this.camera === 0 ? '' : `translateX(calc(${-this.camera} * var(--p)))`;
    }

    // ---- every frame
    update(delta) {
      super.update(delta);
      this.updateCamera(delta);
      this.folk.forEach((person) => person.update(delta));
      Object.entries(this.motions).forEach(([id, motion]) => this.updateBuilding(id, motion, delta));
    }

    updateBuilding(id, motion, delta) {
      const before = motion.time;
      motion.time += delta;
      const passes = (moment) => before < moment && motion.time >= moment;
      GROW.hits.forEach((moment) => {
        if (!passes(moment)) return;
        sound.play('hammer', { volume: 0.3, tone: randomBetween(-1, 2) });
        this.dustAround(id, 5);
      });
      if (passes(GROW.swap)) {
        this.shown[id] = motion.to;
        sound.play('housepop', { volume: 0.5 });
        this.showButtons();
      }
      if (passes(GROW.land)) this.dustAround(id, 9);
      if (motion.time < GROW.end + GROW.each * 5) return;
      delete this.motions[id];
      this.showButtons();
    }

    dustAround(id, count) {
      const feet = id === 'wall' ? [[96, 160], [160, 161], [222, 160]] : TOWN_DRAWINGS.standing.filter((one) => one.id === id).map(({ x, y }) => [x, y]);
      feet.forEach(([x, y]) => [-1, 1].forEach((side) => this.puff(x + side * 7, y - 2, PALETTE.white[side < 0 ? 4 : 3], count, { spread: 16, rise: 10, size: 4, seconds: 0.7 })));
    }

    // Everything here moves in whole squares, so it is drawn as seldom as the map.
    draw() {
      const isBusy = this.sparks.length > 0 || Object.keys(this.motions).length > 0;
      const drawing = wantsLessMotion.matches && !isBusy ? 0 : Math.floor(this.time * (isBusy ? DRAWINGS.busy : DRAWINGS.calm));
      if (drawing === this.drawnAt) return;
      this.drawnAt = wantsLessMotion.matches ? null : drawing;
      const { picture, shown } = this;
      const { wall = 0, windmill = 0 } = shown;
      picture.stamp(TOWN_DRAWINGS.back(windmill, wall));
      this.drawWater();
      const castle = TOWN_DRAWINGS.castleState(shown);
      const things = [
        ...TOWN_DRAWINGS.standing.map((spot) => ({ y: spot.y, draw: () => this.drawBuilding(spot, spot.id === 'castle' ? castle : shown[spot.id] ?? 0) })),
        ...this.folk.map((person) => ({ y: person.spot.y, draw: () => person.draw(picture) })),
      ];
      things.sort((one, other) => one.y - other.y).forEach((thing) => thing.draw());
      picture.stamp(TOWN_DRAWINGS.front(wall));
      this.sparks.forEach(({ x, y, size, color }) => picture.rect(x, y, size, size, color));
    }

    drawBuilding({ id, number, x, y }, level) {
      const { picture } = this;
      const time = this.motions[id] ? this.motions[id].time - number * GROW.each : -1;
      const lift = Math.round(GROW.lift * arch(shareOf(time, GROW.swap, GROW.land - GROW.swap)) + 1.6 * arch(shareOf(time, GROW.land, 0.2)));
      const shake = time > 0 && time < GROW.swap ? Math.round(Math.sin(time * 40) * 0.7) : 0;
      const foot = y - lift;
      picture.stamp(TOWN_DRAWINGS.building(id, level, number), x - TOWN_PAPER.x + shake, foot - TOWN_PAPER.y);
      if (id === 'castle') this.drawFlag(x, foot - (level === 2 ? 60 : 55));
      if (id === 'windmill' && level > 0) this.drawSails(x, foot, level);
      if (id === 'market') this.drawFountain(x, foot, level);
      if (id === 'houses' && NO_SMOKE.includes(number)) return;
      (SMOKE[id]?.[level] ?? []).forEach(([left, up], i) => this.drawSmoke(x + left, foot + up, i * 0.4 + number * 0.23));
    }

    drawSails(x, y, level) {
      const sails = sailsAt(level, wantsLessMotion.matches ? 3 : Math.floor(this.time * 7) % SAIL_STEPS);
      this.picture.stamp(sails, x - (sails.width - 1) / 2, y - SAILS[level].up - (sails.height - 1) / 2);
    }

    drawFlag(x, y) {
      const wave = [0, 1, 1, 0];
      this.picture.rect(x, y - 5, 1, 6, OUTLINE);
      for (let i = 0; i < 6; i += 1) {
        const down = wave[(Math.floor(this.time * 6) + 8 - i) % 4];
        this.picture.rect(x + 1 + i, y - 5 + down, 1, 4 - Math.floor(i / 2), i < 2 ? PALETTE.gold[3] : PALETTE.red[3]);
      }
    }

    drawSmoke(x, y, start) {
      for (let i = 0; i < 3; i += 1) {
        const age = (this.time * 0.3 + i / 3 + start) % 1;
        const puff = SMOKE_PUFFS[Math.round(2 * arch(0.12 + age * 0.76))];
        this.picture.map(puff, { w: PALETTE.white[3], g: PALETTE.white[1] }, x + Math.round(age * 6), y - 2 - Math.round(age * 14));
      }
    }

    // The well is dry until somebody sells something beside it.
    drawFountain(x, y, level) {
      if (level === 0) return;
      const beat = Math.floor(this.time * 5) % 3;
      [[-3, -19], [3, -18], [-4, -16], [4, -15]].forEach(([left, up], i) => { if ((i + beat) % 3) this.picture.rect(x + left, y + up + (beat === 1 ? 1 : 0), 1, 2, i % 2 ? '#ffffff' : PALETTE.blue[4]); });
    }

    drawWater() {
      this.glitter.forEach(({ x, y }, i) => {
        if (Math.floor(this.time * 1.2 + i * 0.7) % 5 < 2) this.picture.rect(x + (Math.floor(this.time * 1.2 + i) % 2), y, 2, 1, i % 3 ? PALETTE.blue[4] : '#ffffff');
      });
    }
  }

  // From the squares of the town to those of the room.
  function roomX(x) {
    return (x / WIDTH) * VIEW.width;
  }
  function roomY(y) {
    return (y / HEIGHT) * PLACE_HEIGHT - CEILING_HEIGHT;
  }
  function boxOnPicture({ left, top, width, height }, x, y) {
    return { left: x - TOWN_PAPER.x + left, top: y - TOWN_PAPER.y + top, width, height };
  }

  ROOMS.town = TownPlace;
  if (PLACES.town) PLACES.town.giftNow = () => (kingdom.part('town').news.length > 0 ? 'hammer' : null);
}
