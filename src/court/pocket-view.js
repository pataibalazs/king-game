// What is seen of the king's pocket (pocket.js): the three places beside the board, the window in which a new thing is shown or one is
// given away, and the small scenes in the hall. As long as nothing has ever been in the pocket there is nothing to see.
{
  const P = PALETTE;
  const pocket = kingdom.part('pocket');
  const LONG_PRESS = 450; // milliseconds: a finger that stays reads what the thing is
  const TIP_SECONDS = 3.2; // for the reason why something does not work now
  const HAND = { x: 60, y: 57 }; // of the king
  const EAR = { x: 55, y: 44 };
  const MIRROR = { x: 101, y: 80, width: 25, height: 31, pictures: 12 }; // its middle: between the king and his guest; so many pictures in a second
  const SLEEPER = { x: 96, y: 81 }; // there he stands until the next day
  const GUARD_STEPS = { from: 10, to: 92, y: 107, seconds: 1.6 };
  const LETTERS = {
    g: P.gold[3], G: P.gold[2], y: P.gold[4], d: P.gold[1], D: P.gold[0], b: P.blue[4], B: P.blue[3], w: '#ffffff', W: P.white[2], v: P.white[1], V: P.white[0], n: P.wood[3], N: P.wood[2], m: P.wood[4],
    f: P.green[3], F: P.green[2], e: P.green[1], h: P.green[4], k: OUTLINE, r: P.red[3], R: P.red[2], q: P.red[1], o: P.orange[3], O: P.orange[2], s: P.stone[3], S: P.stone[2], p: P.purple[3], u: P.purple[2], U: P.purple[4], t: P.brown[4], T: P.brown[3],
  };

  // ================================================================ the things, as small pictures
  const DRAWINGS = {
    mirror: ['....yygg....', '..yybbbbgG..', '.ybbwwbbbbG.', '.ybwwbbbbBG.', 'ybwwbbbbbBBG', 'ybwbbbbbbBBG', 'gbbbbbbbbBBG', 'gbbbbbbbBBBG', '.gbbbbbBBwG.', '.gBbbbBBwBG.', '..gGBBBBGG..', '....gGGd....', '.....yG.....', '.....yG.....', '.....yG.....', '....yygG....'],
    trumpet: ['..............ny', '...........nnmyy', '........nnmmmyDy', '.....nnmmmmnnDDy', 'yynnmmmmnnnnnDDy', 'ygmmmnnnnnnNNDDG', 'ygnnnnnnNNN.NDDG', 'ggNNNN.......NGG', '..............GG'],
    bell: ['.....yy.....', '....y..G....', '....yygG....', '...ygggGd...', '..yygggGGd..', '..yygggGGd..', '..yygggGGd..', '..yygggGGd..', '.yyggggGGGd.', '.yyggggGGGd.', 'yygggggGGGGd', 'dddddddddddd', '....dSSD....', '.....SS.....'],
    frog: ['..hh......hh..', '.hwwh....hwwh.', '.hkwf.hh.fwkf.', '.hfffhhhffffF.', 'hhffffffffffFF', 'hfkkffffffkkFF', 'hfffkkkkkkffFF', '.hyyyyyyyyyFF.', 'hhfyyyyyyyffFe', 'hffhfyyyyffFFe', 'hfFhffffffFFFe', '.eFFe.ee.eFFe.', 'eee.eeee.e.eee'],
    penny: ['...yyyyg....', '.yyggggggG..', '.yggdGGggG..', 'yggdggggGGG.', 'yggdgg.yyyyg', 'yggGdyyggggG', 'yggggyggdGgG', '.gggyggdggGG', '.gGgyggdggGG', '..GGyggGdgGG', '....yggggGG.', '.....GGGGG..'],
    powder: ['.....NN.....', '....nNNN....', '.....uu.....', '...UyyyyG...', '....puuu....', '...Uppuuu...', '..Uppppuuu..', '.Uppwwwpuuu.', '.Upppwppuuu.', '.Uppwpppuuu.', '.Uppwwwpuuu.', '.uppppppuuu.', '..uuuuuuuu..'],
    hat: ['..w....w....w..', '..wW..wwv..wv..', '.wwWv.wwWv.wWv.', '.wwWvwwwWvwwWv.', '.wwwwwwwwwwwWv.', '.wwwwrwwwrwwWv.', '.wwwrrwrwrrwWv.', '.wwwrrrrrrrwWv.', '.wwwwwwwwwwwWv.', 'wwwwwwwwwwwwwWv', 'vvvvvvvvvvvvvvv'],
    thread: ['.nmmmmmmmmN.', '.NnnnnnnnnN.', '...rrrrRR...', '..orrrrrRq..', '..RRRRRRqq..', '..orrrrrRq..', '..RRRRRRqq..', '..orrrrrRq..', '..RRRRRRqqr.', '..orrrrrRq.r', '...rrrrRR..r', '.nmmmmmmmmNr', '.NnnnnnnnnN.'],
    potato: ['....hhhff.....', '..hhhffffff...', '.hhkwfffkwff..', '.hhkkffffkkfF.', 'hhfffffffffFF.', 'hfffttfffffFF.', 'hfftttTffffFFe', '.fffttfkkffFFe', '.fFfffkffkFFe.', '..eFFffffFFe..', '....eeFFee....'],
  };
  const CRACKS = { mirror: [[3, 4], [4, 5], [5, 5], [6, 6], [6, 7], [7, 8], [5, 7], [4, 8]], trumpet: [[6, 4], [7, 5], [7, 6], [8, 4]] }; // after the first time

  // left: how often it still works. A used one has a mark.
  function drawThing(kind, left = pocket.uses[kind]) {
    const rows = DRAWINGS[kind];
    const layer = new PixelLayer(Math.max(...rows.map((row) => row.length)) + 2, rows.length + 2);
    layer.outlined((part) => part.map(rows, LETTERS, 1, 1));
    if (left < pocket.uses[kind]) CRACKS[kind]?.forEach(([x, y]) => layer.dot(x + 1, y + 1, OUTLINE));
    return layer;
  }
  const things = new Map();
  function thingLayer(kind, left) {
    const key = `${kind}-${left}`;
    if (!things.has(key)) things.set(key, drawThing(kind, left));
    return things.get(key);
  }

  // The same picture with rays behind it, for the windows.
  const CARD = { width: 69, height: 54, scale: 2 };
  function drawThingCard(kind) {
    const layer = new PixelLayer(CARD.width, CARD.height);
    layer.rect(0, 0, CARD.width, CARD.height, P.plaster[3]);
    drawBeams(layer, { x: CARD.width / 2, y: CARD.height / 2 }, 1, 0.2, [P.gold[4], P.plaster[4]]);
    const { canvas, width, height } = thingLayer(kind);
    layer.context.imageSmoothingEnabled = false;
    layer.context.drawImage(canvas, Math.round((CARD.width - width * CARD.scale) / 2), Math.round((CARD.height - height * CARD.scale) / 2), width * CARD.scale, height * CARD.scale);
    layer.context.strokeStyle = OUTLINE;
    layer.context.strokeRect(0.5, 0.5, CARD.width - 1, CARD.height - 1);
    return layer;
  }

  const POTATO_ROWS = DRAWINGS.potato;
  ITEMS.potatoFrog = (layer, x, y) => layer.map(POTATO_ROWS, LETTERS, x - 6, y - 7);

  // ================================================================ the windows
  class ThingWindow extends GiftWindow {
    constructor(stage) {
      super(stage, 'pocket-window');
      this.dialog.classList.add('new-thing');
    }

    present(kind, line, onTaken) {
      const { name, about } = POCKET_WORDS[kind];
      this.dialog.classList.remove('is-choice');
      this.body.innerHTML = `${pictureOf(drawThingCard(kind))}<div class="unpacked"><p class="pocket-line"></p><p class="gift-name"></p><p class="gift-line"></p></div>`;
      this.body.querySelector('.pocket-line').textContent = line;
      this.body.querySelector('.gift-name').textContent = name;
      this.body.querySelector('.gift-line').textContent = about;
      const button = this.buildButton(POCKET_WINDOW.take);
      const take = () => {
        const from = this.body.querySelector('img').getBoundingClientRect();
        this.leave(() => onTaken(from));
      };
      this.escape = take;
      button.addEventListener('click', take);
      this.body.append(button);
      this.show(POCKET_WINDOW.title);
      button.focus();
      sound.play('fanfare', { volume: 0.4 });
      sound.play('shimmer', { volume: 0.4, delay: 0.3 });
    }

    // Four things for three places: a tap on one of them gives it away.
    choose(kinds, line, onGiven) {
      this.escape = () => {};
      this.dialog.classList.add('is-choice');
      this.body.innerHTML = '<p class="pocket-line"></p><div class="pocket-cards"></div>';
      this.body.querySelector('.pocket-line').textContent = line;
      const cards = kinds.map((kind) => {
        const { name, about } = POCKET_WORDS[kind];
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'pocket-card';
        card.innerHTML = `${pictureOf(thingLayer(kind))}<b></b><span></span>`;
        card.querySelector('b').textContent = name;
        card.querySelector('span').textContent = about;
        card.addEventListener('click', () => this.leave(() => onGiven(kind)));
        return card;
      });
      this.body.querySelector('.pocket-cards').append(...cards);
      this.show(POCKET_WINDOW.full);
      cards[0].focus({ focusVisible: false });
    }
  }

  // ================================================================ the places beside the board
  class PocketSlots {
    constructor(stage) {
      this.root = document.createElement('div');
      this.root.className = 'pocket';
      this.root.hidden = true;
      this.root.setAttribute('role', 'group');
      this.root.setAttribute('aria-label', "The king's pocket");
      this.buttons = Array.from({ length: pocket.places }, (_, index) => this.buildSlot(index));
      this.tip = document.createElement('p');
      this.tip.className = 'pocket-tip';
      this.tip.hidden = true;
      this.tip.setAttribute('role', 'status');
      this.root.append(...this.buttons, this.tip);
      stage.append(this.root);
      this.shown = '';
      this.hiddenKind = ''; // it is still on its way
      this.tipLeft = 0; // seconds; a reason goes away by itself
      document.addEventListener('keydown', (event) => this.pressKey(event));
    }

    buildSlot(index) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'pocket-slot';
      button.setAttribute('aria-keyshortcuts', String(index + 1));
      let press = null;
      let wasLong = false;
      const letGo = () => clearTimeout(press);
      button.addEventListener('pointerdown', () => {
        wasLong = false;
        press = setTimeout(() => { wasLong = true; this.explain(index); }, LONG_PRESS);
      });
      ['pointerup', 'pointercancel', 'pointerleave'].forEach((event) => button.addEventListener(event, letGo));
      button.addEventListener('contextmenu', (event) => event.preventDefault()); // a long press only reads
      button.addEventListener('click', () => { if (!wasLong) this.use(index); wasLong = false; });
      button.addEventListener('pointerenter', ({ pointerType }) => { if (pointerType === 'mouse') this.explain(index); });
      button.addEventListener('pointerleave', () => this.hideTip());
      button.addEventListener('focus', () => { if (button.matches(':focus-visible')) this.explain(index); });
      button.addEventListener('blur', () => this.hideTip());
      return button;
    }

    pressKey(event) {
      const { key, target, repeat } = event;
      const index = ['1', '2', '3'].indexOf(key);
      const isElsewhere = target.closest?.('input, textarea, select, [contenteditable]') || event.ctrlKey || event.altKey || event.metaKey;
      if (index < 0 || repeat || isElsewhere || !pocket.things[index]) return;
      this.use(index);
    }

    use(index) {
      if (!pocket.things[index]) return;
      const reason = hallInput.isInHall ? pocket.use(index) : 'nobody';
      if (!reason) {
        this.hideTip();
        return;
      }
      this.showTip(POCKET_REFUSALS[reason], index);
      this.tipLeft = TIP_SECONDS;
      sound.play('refuse', { volume: 0.2 });
      if (!wantsLessMotion.matches) this.buttons[index].animate({ translate: ['0', '-6%', '6%', '-4%', '0'] }, 300);
    }

    explain(index) {
      const thing = pocket.things[index];
      if (!thing) return;
      const { name, about } = POCKET_WORDS[thing.kind];
      this.showTip(about, index, name);
      this.tipLeft = Infinity;
    }

    showTip(text, index, name = '') {
      this.tip.replaceChildren(...(name ? [Object.assign(document.createElement('b'), { textContent: name })] : []), text);
      this.tip.style.setProperty('--slot', index);
      this.tip.hidden = false;
    }

    hideTip() {
      this.tip.hidden = true;
    }

    update(delta) {
      this.tipLeft -= delta;
      if (this.tipLeft <= 0) this.hideTip();
      const isUsable = kingdom.game.state === 'asking' && !isTravelDay(kingdom.day);
      const { things: held } = pocket;
      const known = JSON.stringify([held, isUsable, this.hiddenKind]);
      if (known === this.shown) return;
      this.shown = known;
      this.root.hidden = held.every(({ kind }) => kind === this.hiddenKind) && !this.root.querySelector('.is-leaving');
      this.root.classList.toggle('is-usable', isUsable);
      this.buttons.forEach((button, index) => this.fill(button, held[index], isUsable));
    }

    fill(button, thing, isUsable) {
      button.classList.toggle('is-empty', !thing);
      button.disabled = !thing;
      if (!thing) {
        button.replaceChildren();
        button.removeAttribute('aria-label');
        return;
      }
      const { name, about } = POCKET_WORDS[thing.kind];
      button.innerHTML = pictureOf(thingLayer(thing.kind, thing.left));
      button.firstElementChild.classList.toggle('is-coming', thing.kind === this.hiddenKind);
      button.setAttribute('aria-label', `${name}. ${about}`);
      button.setAttribute('aria-disabled', String(!isUsable));
    }

    // A thing flies from a window into its place.
    welcome(kind, from) {
      const index = pocket.things.findIndex((thing) => thing.kind === kind);
      const picture = document.createElement('div');
      const land = () => {
        picture.remove();
        this.hiddenKind = '';
        this.shown = '';
        sound.play('pouch', { volume: 0.4 });
        if (!wantsLessMotion.matches) this.buttons[index]?.animate({ scale: ['1', '1.25', '.92', '1'] }, 380);
      };
      if (index < 0 || wantsLessMotion.matches) {
        land();
        return;
      }
      this.root.hidden = false;
      const to = this.buttons[index].getBoundingClientRect();
      picture.className = 'pocket-flight';
      picture.innerHTML = pictureOf(thingLayer(kind));
      document.querySelector('.stage').append(picture);
      const stage = picture.offsetParent.getBoundingClientRect();
      const middleOf = ({ left, top, width, height }) => `${left + width / 2 - stage.left}px ${top + height / 2 - stage.top}px`;
      sound.play('whoosh', { volume: 0.3 });
      picture.animate({ translate: [middleOf(from), middleOf(to)], scale: ['2.4', '1'] }, { duration: 650, easing: 'cubic-bezier(.5, 0, .3, 1)', fill: 'both' }).finished.then(land, land);
    }

    // The last time: it jumps out of its place, turns and falls apart.
    leave(kind, index) {
      if (wantsLessMotion.matches) return;
      const picture = document.createElement('div');
      picture.className = 'pocket-gone';
      picture.style.setProperty('--slot', index);
      picture.innerHTML = pictureOf(thingLayer(kind)).repeat(2); // two halves
      this.root.append(picture);
      setTimeout(() => { picture.remove(); this.shown = ''; }, 900);
    }
  }

  // ================================================================ the scenes in the hall
  const reach = (time, start, length) => smooth(shareOf(time, start, length));
  const between = (from, to, share) => from + (to - from) * share;
  const headOf = ({ x, y, look }) => ({ x: x - (look.animal ? figureOf(look).front - 6 : 0), y: y - figureOf(look).height });

  // The colours of a person as if he was made of stone.
  const KEPT_STATUES = 8; // villagers wear something else every time
  const statues = new Map();
  function statueOf(look) {
    const key = JSON.stringify(look);
    if (statues.has(key)) return statues.get(key);
    const { legs, body, head } = personSprite(look, { ...STANDING, eyesClosed: true }, true, 0);
    const layer = new PixelLayer(legs.width, legs.height);
    [legs, body, head].forEach((part) => layer.stamp(part));
    const picture = layer.context.getImageData(0, 0, layer.width, layer.height);
    const { data } = picture;
    const tones = P.stone.map((color) => [1, 3, 5].map((at) => parseInt(color.slice(at, at + 2), 16)));
    for (let i = 0; i < data.length; i += 4) {
      const light = (data[i] * 0.3 + data[i + 1] * 0.59 + data[i + 2] * 0.11) / 255;
      if (data[i + 3] === 0 || light < 0.12) continue; // the outline stays
      const tone = tones[Math.min(4, Math.max(1, Math.round(light * 4.4)))];
      [data[i], data[i + 1], data[i + 2]] = tone;
    }
    layer.context.putImageData(picture, 0, 0);
    if (statues.size >= KEPT_STATUES) statues.delete(statues.keys().next().value);
    statues.set(key, layer);
    return layer;
  }

  class PocketView {
    constructor() {
      this.shows = []; // { draw(painter, time, show), time, seconds, visitor }
      this.time = 0;
    }

    start() {
      const stage = document.querySelector('.stage');
      this.slots = new PocketSlots(stage);
      this.window = new ThingWindow(stage);
    }

    layerOf(kind, left) {
      return thingLayer(kind, left);
    }

    get isStill() {
      return wantsLessMotion.matches;
    }

    // ---- the windows
    present({ kind }) {
      this.slots.hiddenKind = kind;
      const { source, name } = pocket.giver;
      windowQueue.add('calm', () => {
        this.window.present(kind, POCKET_GIVERS[source].replace('{name}', name), (from) => this.slots.welcome(kind, from));
        return this.window;
      });
    }

    get friend() {
      return kingdom.game.hasGuard ? POCKET_WINDOW.guard : POCKET_WINDOW.cook;
    }

    chooseOne() {
      windowQueue.add('calm', () => {
        if (!pocket.waiting) return null;
        const kinds = [pocket.waiting, ...pocket.things.map(({ kind }) => kind)];
        this.window.choose(kinds, POCKET_WINDOW.choose.replace('{who}', this.friend), (kind) => pocket.giveAway(kind));
        return this.window;
      });
    }

    showGift(kind) {
      const thing = POCKET_WORDS[kind].name;
      pocket.tell(POCKET_WINDOW.given.replace('{who}', this.friend).replace('{thing}', `${thing[0].toLowerCase()}${thing.slice(1)}`));
      sound.play('giggle', { volume: 0.3 });
    }

    // ---- every frame
    update(delta) {
      this.time += delta;
      this.slots.update(delta);
      this.shows.forEach((show) => { show.time += delta; });
      this.shows = this.shows.filter((show) => (show.isOver ? !show.isOver(show) : show.time < show.seconds));
      this.wakeSleepers();
    }

    add(draw, details = {}) {
      const show = { draw, time: 0, seconds: 2, ...details };
      this.shows.push(show);
      return show;
    }

    // As long as this visitor has not heard everything, and always long enough to see it.
    whileTalking(visitor, least) {
      const { request } = visitor;
      return (show) => {
        const { game } = kingdom;
        const isTalking = game.state === 'asking' && game.queue.first === visitor && visitor.request === request && !game.bubble.waitsForAnswer;
        if (!show.endsAt && !isTalking) show.endsAt = Math.max(show.time, least) + 0.5;
        return Boolean(show.endsAt) && show.time > show.endsAt;
      };
    }

    showUse({ kind, left }, index, visitor) {
      if (left === 0) this.slots.leave(kind, index);
      const scenes = {
        mirror: () => this.showMirror(visitor, left), trumpet: () => this.showTrumpet(visitor), bell: () => this.ringBell(), frog: () => this.throwAt(visitor, 'frog'),
        penny: () => this.spinPenny(visitor), powder: () => this.blowPowder(visitor), hat: () => this.callGuard(visitor), potato: () => this.throwAt(visitor, 'potato'),
      };
      scenes[kind]?.();
    }

    // ---- the mirror
    showMirror(visitor, left) {
      sound.play('shimmer', { volume: 0.4 });
      const truth = pocket.truthOf(visitor.request);
      if (truth === 'lie') sound.play('liar', { volume: 0.4, delay: 1.2 });
      if (left === 0) sound.play('mirrorcrack', { volume: 0.4, delay: 0.6 });
      this.add((painter, time, show) => this.drawMirror(painter, time, show, truth, visitor.look, left), { isOver: this.whileTalking(visitor, 3) });
    }

    drawMirror(painter, time, show, truth, look, left) {
      const { x, y, width, height } = MIRROR;
      const opened = this.isStill ? 1 : reach(time, 0, 0.35) * (1 - (show.endsAt ? reach(time, show.endsAt - 0.35, 0.35) : 0));
      if (opened < 0.1) return;
      const picture = Math.floor(time * MIRROR.pictures);
      if (show.picture !== picture) Object.assign(show, { picture, layer: this.mirrorLayer(this.isStill ? 9 : time, truth, look, left) });
      const { canvas } = show.layer;
      const start = (x - (width / 2) * opened) * ROOM_SCALE; // it turns around itself
      painter.context.drawImage(canvas, Math.round(start), Math.round((y - height / 2 + CEILING_HEIGHT) * ROOM_SCALE), Math.round(canvas.width * opened) * ROOM_SCALE, canvas.height * ROOM_SCALE);
    }

    // With room on the right for a nose.
    mirrorLayer(time, truth, look, left) {
      const { width, height } = MIRROR;
      const layer = new PixelLayer(width + 24, height + 12);
      const glass = new PixelLayer(width, height);
      const dark = truth === 'dark' ? reach(time, 0.7, 1.2) : 0;
      const [middleX, middleY] = [width / 2, height / 2];
      const [stemX, stemY] = [Math.floor(middleX), height - 1];
      const isIn = (x, y, edge) => ((x + 0.5 - middleX) / (middleX - edge)) ** 2 + ((y + 0.5 - middleY) / (middleY - edge)) ** 2 < 1;
      const isDark = (x, y) => dark > 0 && dark > ditherAt(x, y) * 0.6 + (1 - Math.hypot(x - middleX, y - middleY) / middleY) * 0.35;
      for (let y = 0; y < height; y += 1) {
        for (let x = 0; x < width; x += 1) {
          if (!isIn(x, y, 3)) continue;
          const isGlint = (x + y) % 17 < 3 && x + y < 26;
          glass.dot(x, y, isDark(x, y) ? (noiseAt(x, y, Math.floor(time * 5)) > 0.8 ? P.purple[2] : P.purple[0]) : isGlint ? '#ffffff' : y > height * 0.65 ? P.blue[3] : P.blue[4]);
        }
      }
      if (truth !== 'nobody') this.drawFace(glass, look, truth, time, dark);
      const { context } = glass;
      const edgeOf = (x, y) => isIn(x, y, 0) && !isIn(x, y, 3);
      for (let y = 0; y < height; y += 1) {
        for (let x = 0; x < width; x += 1) {
          if (!isIn(x, y, 0)) context.clearRect(x, y, 1, 1);
          else if (edgeOf(x, y)) glass.dot(x, y, !isIn(x, y, 1) ? OUTLINE : x + y < middleX + middleY - 6 ? P.gold[4] : x + y < middleX + middleY + 8 ? P.gold[3] : P.gold[1]);
        }
      }
      layer.stamp(glass);
      layer.rect(stemX - 2, stemY, 5, 10, OUTLINE);
      [P.gold[4], P.gold[3], P.gold[1]].forEach((color, i) => layer.rect(stemX - 1 + i, stemY, 1, 9, color));
      if (truth === 'lie') this.drawNose(layer, time);
      if (truth === 'true' && time > 0.9 && time % 1.4 < 0.7) this.drawStar(layer, 18, 6);
      if (left === 0 && time > 0.6) [[12, 4], [12, 5], [13, 6], [12, 7], [11, 8], [11, 9], [10, 10], [13, 8], [14, 9], [15, 10], [15, 11], [9, 11], [8, 12], [16, 12], [17, 13]].forEach(([x, y]) => layer.dot(x, y, OUTLINE));
      return layer;
    }

    // Only the head, and it looks out of the mirror to the right, where its owner stands.
    drawFace(glass, look, truth, time, dark) {
      const pose = { ...STANDING, smiling: truth === 'true' || truth === 'lie', eyesClosed: truth === 'true' && time % 2.6 > 2.4 };
      if (truth === 'two') {
        const child = { build: 'child', skin: look.skin };
        this.stampHead(glass, { ...child, hair: 'orange', top: 'green' }, pose, -4, 4);
        this.stampHead(glass, { ...child, hair: 'brown', top: 'red' }, pose, 5, -6);
        return;
      }
      if (dark < 0.75) this.stampHead(glass, look, pose, 0, 0);
    }

    // The middle of a head lies above the feet of its figure.
    stampHead(glass, look, pose, x, y) {
      const { body, head } = personSprite({ ...look, item: null }, pose, false, 0);
      const { front, height } = figureOf(look);
      const middle = look.animal ? { x: SPRITE.footX + front - 11, y: SPRITE.footY - height + 9 } : { x: SPRITE.footX, y: SPRITE.footY - Math.min(height, 26) + 11 };
      const [left, top] = [Math.floor(MIRROR.width / 2) - middle.x + x, Math.floor(MIRROR.height / 2) - middle.y + y];
      glass.stamp(body, left, top);
      glass.stamp(head, left, top);
    }

    drawNose(layer, time) {
      const grown = Math.round(15 * reach(time, 1, 1.4));
      if (grown === 0) return;
      const skin = P.skin;
      const [x, y] = [Math.floor(MIRROR.width / 2) + 4, Math.floor(MIRROR.height / 2) - 1];
      layer.rect(x, y - 1, grown + 1, 4, OUTLINE);
      layer.rect(x, y, grown, 2, skin[3]);
      layer.rect(x, y + 1, grown, 1, skin[2]);
      layer.rect(x + Math.max(0, grown - 3), y, Math.min(3, grown), 2, P.red[3]);
    }

    drawStar(layer, x, y) {
      layer.rect(x - 2, y, 5, 1, '#ffffff');
      layer.rect(x, y - 2, 1, 5, '#ffffff');
    }

    // ---- the ear trumpet: the whisper comes in waves along the queue
    showTrumpet(visitor) {
      sound.play('hush', { volume: 0.4 });
      kingdom.game.queue.visitors[1]?.doEmote('glare', 1.2);
      this.add((painter, time) => {
        const thing = thingLayer('trumpet', pocket.uses.trumpet);
        const lift = this.isStill ? 0 : Math.round((1 - reach(time, 0, 0.4)) * 14);
        painter.stamp(thing, EAR.x + 1, EAR.y - 5 + lift);
        const beat = this.isStill ? 0 : (time * 14) % 12;
        for (let i = 0; i < 4; i += 1) {
          const at = EAR.x + 22 + i * 12 - beat + 12;
          if (at < EAR.x + 21 || at > EAR.x + 60) continue;
          const size = 2 + Math.round((at - EAR.x - 20) / 12);
          painter.rect(at, EAR.y - size, 1, size * 2, '#ffffff');
          painter.rect(at - 1, EAR.y - size - 1, 1, 1, '#ffffff');
          painter.rect(at - 1, EAR.y + size, 1, 1, '#ffffff');
        }
      }, { isOver: this.whileTalking(visitor, 2) });
    }

    // ---- the bell: soup comes with him on his way
    ringBell() {
      [0, 0.3, 0.6].forEach((delay) => sound.play('bell', { volume: 0.4, delay }));
      this.add((painter, time) => {
        const swing = this.isStill ? 0 : Math.round(Math.sin(time * 16) * 2);
        painter.stamp(thingLayer('bell'), HAND.x + swing, HAND.y - 14);
        [0, 1].forEach((side) => painter.rect(side ? HAND.x + 18 : HAND.x - 4, HAND.y - 8 + (swing > 0 ? 1 : 0), 2, 1, P.gold[4]));
      }, { seconds: 1.4 });
    }

    drawSoup(painter, visitor) {
      const { x, y } = visitor.hands;
      const top = Math.round(y) - 3;
      painter.rect(x - 5, top - 1, 11, 6, OUTLINE);
      painter.rect(x - 4, top, 9, 1, P.orange[3]);
      painter.rect(x - 4, top + 1, 9, 2, P.white[3]);
      painter.rect(x - 3, top + 3, 7, 1, P.white[2]);
      if (this.isStill) return;
      for (let i = 0; i < 3; i += 1) {
        const rise = (this.time * 5 + i * 3) % 8;
        painter.faded(1 - rise / 8, () => painter.rect(x - 3 + i * 3 + Math.round(Math.sin(this.time * 4 + i)), top - 3 - rise, 1, 2, '#ffffff'));
      }
    }

    drawNapkin(painter, { x, y, look, flipped }) {
      if (look.animal) return;
      const top = y - (look.build === 'child' ? 11 : 14);
      const left = Math.round(x) + (flipped ? -5 : -3);
      painter.rect(left - 1, top - 1, 10, 7, OUTLINE);
      painter.rect(left, top, 8, 5, '#ffffff');
      painter.rect(left, top + 4, 8, 1, P.white[2]);
      painter.rect(left + 2, top + 2, 2, 1, P.orange[3]); // a bit of soup
    }

    // ---- the frog, and what was sold as one
    throwAt(visitor, kind) {
      const isFrog = kind === 'frog';
      if (isFrog) kingdom.game.bubble.root.style.setProperty('--raise', Math.max(0, figureOf(visitor.look).height + thingLayer('frog').height - UNDER_BUBBLE)); // so that one sees who sits there
      sound.play('hop', { volume: 0.4 });
      sound.play(isFrog ? 'toadcroak' : 'boot', { volume: 0.5, delay: 0.55 });
      sound.play(isFrog ? 'gasp' : 'laughter', { volume: 0.4, delay: 0.8 });
      const isOver = isFrog ? ({ time }) => time > 9 || (time > 2 && visitor.x > VIEW.width + 10) : this.whileTalking(visitor, 3);
      const landsOn = (time) => (isFrog ? headOf(visitor) : { x: visitor.x - 17 + 3 * reach(time, 0.6, 0.3), y: visitor.y + 5 });
      this.add((painter, time) => {
        const share = this.isStill ? 1 : shareOf(time, 0, 0.6);
        const goal = landsOn(time);
        const thing = thingLayer(kind);
        const up = share < 1 ? Math.sin(share * Math.PI) * (isFrog ? 22 : 14) : !isFrog && time < 0.9 ? Math.sin(((time - 0.6) / 0.3) * Math.PI) * 4 : 0;
        const [x, y] = [between(HAND.x, goal.x, share), between(HAND.y, goal.y, share) - up];
        const hop = isFrog && share === 1 && !this.isStill && time % 0.7 < 0.2 ? 2 : 0;
        painter.stamp(thing, x - thing.width / 2, y - thing.height + 3 - hop);
        if (isFrog && share === 1 && hop) this.drawCroak(painter, x, y - thing.height + 2);
        if (!isFrog && share === 1 && time < 1.8) this.drawCrumbs(painter, goal, time - 0.6);
      }, { isOver });
    }

    drawCroak(painter, x, y) {
      [[-11, 4, 3, 1], [-9, 0, 2, 1], [8, 4, 3, 1], [7, 0, 2, 1], [-1, -4, 1, 3]].forEach(([dx, dy, width, height]) => painter.rect(x + dx, y + dy, width, height, '#ffffff'));
    }

    drawCrumbs(painter, { x, y }, time) {
      for (let i = 0; i < 6; i += 1) painter.rect(x + (i - 2.5) * 5 * Math.min(1, time * 3), y - 3 - Math.sin(Math.min(1, time) * Math.PI) * (3 + (i % 3) * 3), 1, 1, i % 2 ? P.green[3] : P.brown[4]);
    }

    // The rogue runs, and coins fall out of his pocket.
    chase(visitor) {
      Object.assign(visitor, { reaction: 'furious' });
      sound.play('coinfinal', { volume: 0.4, delay: 1 });
      this.runner = visitor;
    }

    // ---- the penny
    spinPenny(visitor) {
      sound.play('coin1', { volume: 0.5 });
      this.penny = this.add((painter, time) => {
        const [x, y] = [visitor.x - 21, visitor.y - 24 + (this.isStill ? 0 : Math.round(Math.sin(time * 3) * 2))];
        const rise = this.isStill ? 1 : reach(time, 0, 0.4);
        const wide = this.isStill ? 1 : Math.abs(Math.cos(time * 5));
        this.drawCoin(painter, between(HAND.x, x, rise), between(HAND.y, y, rise), wide);
      }, { isOver: () => pocket.spell.kind !== 'penny' });
    }

    drawCoin(painter, x, y, wide) {
      const radius = 6;
      for (let dy = -radius; dy <= radius; dy += 1) {
        const half = Math.round(Math.sqrt(radius ** 2 - dy ** 2 + 2) * wide);
        painter.rect(x - half - 1, y + dy, half * 2 + 3, 1, OUTLINE);
        if (Math.abs(dy) === radius) continue;
        painter.rect(x - half, y + dy, half * 2 + 1, 1, P.gold[3]);
        painter.rect(x - half, y + dy, Math.max(1, Math.round(half * 0.5)), 1, P.gold[4]);
        painter.rect(x + half, y + dy, 1, 1, P.gold[1]);
      }
      if (wide < 0.6) return;
      [-2, 2].forEach((stroke) => painter.rect(x + stroke, y - 3, 1, 7, P.gold[0])); // two strokes: it counts twice
    }

    dropPenny() {
      const { first: { x: guestX, y: guestY } } = kingdom.game.queue;
      ['coin1', 'coin2'].forEach((name, i) => sound.play(name, { volume: 0.5, delay: 0.5 + i * 0.2 }));
      this.add((painter, time) => {
        [-1, 1].forEach((side) => { // it falls apart into two halves
          const fall = this.isStill ? 1 : shareOf(time, 0, 0.5) ** 2;
          const [x, y] = [guestX - 21 + side * 5 * fall, between(guestY - 24, guestY + 4, fall)];
          painter.within(side < 0 ? x - 8 : x, y - 8, 8, 16, () => this.drawCoin(painter, x, y, 1));
        });
      }, { seconds: 1.8 });
    }

    // ---- the powder and the one who sleeps
    blowPowder(visitor) {
      sound.play('whoosh', { volume: 0.4 });
      sound.play('pillow', { volume: 0.4, delay: 0.5 });
      if (this.isStill) return;
      const from = { x: visitor.x, y: visitor.y };
      this.add((painter, time) => {
        const cloud = shareOf(time, 0, 0.7);
        for (let i = 0; i < 46; i += 1) {
          const lag = shareOf(cloud, noiseAt(i, 1) * 0.4, 0.6);
          if (lag === 0) continue;
          const x = between(HAND.x, from.x + (noiseAt(i, 2) - 0.5) * 34, lag);
          const y = between(HAND.y, from.y - 18 + (noiseAt(i, 3) - 0.5) * 38, lag) - Math.sin(lag * Math.PI) * 8 + time * 3;
          if (noiseAt(i, 4) > shareOf(time, 1, 0.9)) painter.rect(x, y, i % 3 === 0 ? 2 : 1, i % 3 === 0 ? 2 : 1, [P.purple[4], P.purple[3], '#ffffff'][i % 3]);
        }
      }, { seconds: 2 });
    }

    // He does not walk away. The guard has put him where he is in nobody's way.
    showSleeper(visitor) {
      const { queue } = kingdom.game;
      queue.leaving = queue.leaving.filter((other) => other !== visitor);
      sound.play('sit', { volume: 0.4, delay: 0.7 });
      this.slide = { from: { x: visitor.x, y: visitor.y }, start: this.time };
    }

    get sleepers() {
      return pocket.late.filter((entry) => entry.why === 'sleep' && !entry.isAwake);
    }

    // On the next day he wakes up when his turn comes near: he goes out, and comes in again as the last one.
    wakeSleepers() {
      const { game, audience, day } = kingdom;
      const { queue, state } = game;
      if (state !== 'arriving' && state !== 'asking') return;
      this.sleepers.filter((entry) => entry.day === day).forEach((entry) => {
        entry.request ??= pocket.requestAgain(audience, entry.guest);
        const stillToCome = game.decisionsWanted - game.decisions;
        if (stillToCome > QUEUE_LENGTH) return;
        entry.isAwake = true;
        if (stillToCome < QUEUE_LENGTH - 1) return; // the page was opened again, and he stands in the queue
        const visitor = new Visitor(entry.request, SLEEPER.x, SLEEPER.y);
        visitor.doEmote('hop', 0.7);
        visitor.walk([...EXIT_PATH, { x: EXIT_X + 14, y: EXIT_Y }], { speed: EXIT_SPEED, delay: 0.8, onArrive: () => queue.removeLeaving(visitor) });
        queue.leaving.push(visitor);
        sound.play('gasp', { volume: 0.3 });
      });
    }

    drawSleeper(painter, entry) {
      const look = entry.request?.look ?? (entry.request = pocket.requestAgain(kingdom.audience, entry.guest))?.look;
      if (!look) return;
      const share = this.slide && !this.isStill ? reach(this.time, this.slide.start + 0.5, 0.7) : 1;
      const from = this.slide?.from ?? SLEEPER;
      const [x, y] = [between(from.x, SLEEPER.x, share), between(from.y, SLEEPER.y, share)];
      const wide = look.animal ? 13 : 9;
      painter.rect(x - wide - 1, y - 1, wide * 2 + 2, 6, OUTLINE);
      painter.rect(x - wide, y, wide * 2, 1, P.stone[4]);
      painter.rect(x - wide, y + 1, wide * 2, 2, P.stone[3]);
      painter.rect(x - wide, y + 3, wide * 2, 1, P.stone[1]);
      painter.stamp(statueOf(look), x - SPRITE.footX, y - SPRITE.footY + 1);
      [0, 1].forEach((i) => this.drawLetterZ(painter, x - 13 - i * 5, y - figureOf(look).height - 1 - i * 5 - (this.isStill ? 0 : Math.round(Math.sin(this.time * 1.5 + i))), 3 + i));
    }

    drawLetterZ(painter, x, y, size) {
      painter.rect(x, y, size, 1, '#ffffff');
      for (let i = 1; i < size - 1; i += 1) painter.rect(x + size - 1 - i, y + i, 1, 1, '#ffffff');
      painter.rect(x, y + size - 1, size, 1, '#ffffff');
    }

    // ---- the paper hat
    callGuard(visitor) {
      sound.play('armour', { volume: 0.4 });
      sound.play('paper', { volume: 0.4, delay: 0.7 });
      sound.play('crown', { volume: 0.3, delay: 1.2 });
      this.stand = { time: 0, visitor, nod: null, leavesAt: Infinity };
    }

    guardAnswers(accepted) {
      if (!this.stand) return;
      Object.assign(this.stand, { nod: accepted ? 'yes' : 'no', nodAt: this.stand.time, leavesAt: this.stand.time + 2.4 });
    }

    get guardX() {
      const { time, leavesAt } = this.stand;
      const { from, to, seconds } = GUARD_STEPS;
      if (this.isStill) return time < leavesAt ? to : from;
      return between(from, to, reach(time, 0, seconds) - reach(time, leavesAt, seconds));
    }

    updateGuard(delta) {
      const { guard, state } = kingdom.game;
      const { stand } = this;
      if (!stand) return;
      stand.time += delta;
      if (stand.leavesAt === Infinity && state !== 'asking') stand.leavesAt = stand.time; // the page was changed under him
      const isBack = stand.time > stand.leavesAt + (this.isStill ? 0 : GUARD_STEPS.seconds);
      guard.feeling = isBack ? CALM : { ...CALM, isAway: true };
      if (isBack) this.stand = null;
    }

    drawGuard(painter, levels) {
      const { stand } = this;
      const { from, to, y } = GUARD_STEPS;
      const x = this.guardX;
      const isWalking = !this.isStill && x > from + 0.5 && x < to - 0.5;
      const isLeaving = stand.time > stand.leavesAt;
      const since = stand.nod ? stand.time - stand.nodAt : 9;
      const headDrop = stand.nod === 'yes' && since < 1.2 && !this.isStill ? Math.abs(Math.sin(since * 7)) * 2 : 0;
      const headX = stand.nod === 'no' && since < 1.2 && !this.isStill ? Math.sin(since * 14) * 1.5 : 0;
      const pose = { ...STANDING, legs: isWalking ? walkingLegs(to - x) : 'stand', smiling: stand.nod === 'yes' };
      const look = { ...guardLookFor(levels.gold), hat: null };
      drawShadow(painter, x, y, 7);
      stampPerson(painter, personSprite(look, pose, isLeaving, levels.bread), x, y, { ...CALM, headDrop, headX });
      const hat = thingLayer('hat');
      painter.stamp(hat, x - hat.width / 2 + headX, y - figureOf({ ...look, item: null }).height - 8 + headDrop);
    }

    // ---- the red thread: from the hand of the king out of the door
    pullThread() {
      sound.play('whoosh', { volume: 0.35 });
      sound.play('shipbell', { volume: 0.2, delay: 1 });
      this.add((painter, time) => {
        const [grown, gone] = this.isStill ? [1, 0] : [reach(time, 0, 0.9), reach(time, 2, 0.8)];
        const end = VIEW.width + 4;
        let above = null; // where it was one square before, so that it has no holes where it is steep
        for (let x = between(HAND.x, end, gone); x < between(HAND.x, end, grown); x += 1) {
          const share = (x - HAND.x) / (end - HAND.x);
          const tug = this.isStill ? 0 : Math.sin(time * 9 - share * 14) * 2.5 * (1 - shareOf(time, 0.9, 1));
          const y = between(HAND.y, 103, Math.min(1, share * 3.2) ** 0.6) + tug;
          const from = Math.min(above ?? y, y);
          painter.rect(x, from - 1, 1, y - from + 3, P.red[0]);
          painter.rect(x, from, 1, y - from + 1, P.red[3]);
          above = y;
        }
      }, { seconds: 2.9 });
    }

    drawAnkle(painter, { x, y }) {
      painter.rect(x - 5, y - 3, 10, 3, P.red[0]);
      painter.rect(x - 4, y - 2, 8, 1, P.red[3]);
      for (let i = 0; i < 26; i += 1) painter.rect(x + 5 + i, y - 1 + Math.round(Math.sin(i * 0.5)), 1, 1, P.red[2]);
    }

    // ================================================================ drawing
    // What somebody wears because of the pocket, over his own picture.
    drawInFront(painter) {
      const { queue } = kingdom.game;
      const known = pocket.late.filter((entry) => entry.request && !entry.isAwake);
      queue.visitors.forEach((visitor) => {
        if (visitor.x > VIEW.width) return;
        const entry = known.find(({ request, isServed }) => isServed && request === visitor.request);
        if (entry?.why === 'soup') this.drawNapkin(painter, visitor);
        if (entry?.why === 'thread') this.drawAnkle(painter, visitor);
      });
      queue.leaving.filter(({ request, reaction }) => !reaction && known.some((entry) => entry.why === 'soup' && entry.request === request)).forEach((visitor) => this.drawSoup(painter, visitor));
      this.shows.forEach((show) => show.draw(painter, show.time, show));
    }

    // The guard with what he has got from the king.
    drawGift(painter) {
      const { game } = kingdom;
      if (!pocket.guard || !game.hasGuard || game.guard.feeling.isAway || game.guard.distanceLeft > 0) return;
      const thing = thingLayer(pocket.guard);
      painter.stamp(thing, game.guard.x + 5, game.guard.y - 11 - Math.round(thing.height / 2));
    }

    get standing() {
      const sleepers = this.sleepers.map((entry) => ({ y: SLEEPER.y, draw: (painter) => this.drawSleeper(painter, entry) }));
      const guard = this.stand ? [{ y: GUARD_STEPS.y, draw: (painter, levels) => this.drawGuard(painter, levels) }] : [];
      return [...sleepers, ...guard, { y: 106.5, draw: (painter) => this.drawGift(painter) }];
    }
  }

  // The logic knows the view, but it does not need it.
  const pocketView = new PocketView();
  pocket.view = pocketView;
  kingdom.add('pocket-view', {
    get standing() { return kingdom.isReady && !pocket.isOff ? pocketView.standing : []; },
    drawInFront(painter) { if (!pocket.isOff) pocketView.drawInFront(painter); },
    update(delta) { if (kingdom.isReady && !pocket.isOff) pocketView.updateGuard(delta); },
  });
}
