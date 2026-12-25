// Presents: whoever comes back because the king has kept a promise brings three parcels, and one of them is his. Two are
// open a bit, so he sees what is in them. The third one is a surprise: a bit better on average, or very silly.
// goods are shares of the worth; a silly present has its own small numbers, and a "thing" that is only an icon. "tool" is an icon: something that helps the king
// in a place, and "worth" what it is worth in logs. "from" is the smallest promise that brings it.
const PRESENTS = {
  jar: { title: 'A jar full of coins', line: 'Somebody counted them twice. Both times wrong.', goods: { gold: 1 } },
  sock: { title: 'A very heavy sock', line: 'Please do not ask whose sock it is.', goods: { gold: 1 } },
  piggy: { title: 'A royal piggy bank', line: 'It says oink when you count the money.', goods: { gold: 1 } },
  tower: { title: 'A tower of loaves', line: 'The top one is warm. The lowest one is flat.', goods: { bread: 1 } },
  rolls: { title: 'A bag of warm rolls', line: 'There were two more. It was a long walk.', goods: { bread: 1 } },
  logs: { title: 'A bundle of logs', line: 'With a ribbon! The squirrels are jealous.', goods: { wood: 1 } },
  tree: { title: 'A tree with a bow on it', line: 'It was very hard to wrap.', goods: { wood: 1 } },
  family: { title: 'A family with suitcases', line: 'They have heard that you keep your word.', goods: { people: 1 } },
  cousins: { title: 'A cart full of cousins', line: 'Nobody knew how many got in. Now we know.', goods: { people: 1 } },
  picnic: { title: 'A picnic basket', line: 'Open it slowly. Somebody sits in it.', goods: { bread: 0.5, people: 0.5 } },
  odds: { title: 'Odds and ends', line: 'All this was under one single sofa.', goods: { gold: 0.5, wood: 0.5 } },
  carpenter: { title: "A carpenter's family", line: 'They have brought their own planks.', goods: { wood: 0.6, people: 0.4 } },
  market: { title: 'A day at the market', line: 'Everything that was left, and the change.', goods: { gold: 0.5, bread: 0.5 } },
  worms: { title: 'A box of six worms', line: 'They wave. Six more tries at the harbour!', tool: 'worm', place: 'harbour', worth: 8 },
  pin: { title: 'A golden rolling pin', line: 'Your next round in the kitchen counts double.', tool: 'rollingPin', place: 'kitchen', worth: 10 },
  axe: { title: 'A very sharp axe', line: 'Your next round in the forest counts double.', tool: 'sharpAxe', place: 'forest', worth: 10 },
  deck: { title: 'A marked deck of cards', line: 'Your next round at the inn counts double. Shh!', tool: 'cards', place: 'inn', worth: 9 },
  wind: { title: 'A bag of fair wind', line: 'Your ships bring twice as much gold for some mornings.', tool: 'wind', place: 'harbour', worth: 8 },
  list: { title: 'A long guest list', line: 'Three more people come on each of three mornings.', tool: 'guestList', worth: 13, from: 'middle' },
  left: { title: 'A single left sock', line: 'There are fifteen coins in the toe.', thing: 'sock', goods: { gold: 15 }, isSilly: true },
  goose: { title: 'A goose that says no', line: 'She says it to everything. But she shares her bread.', thing: 'goose', goods: { bread: 4 }, isSilly: true, sound: 'goose-ask' },
  cheese: { title: 'A very old cheese', line: 'It walked here. Three people followed the smell.', thing: 'cheese', goods: { people: 3 }, isSilly: true, sound: 'sneeze' },
  spoon: { title: 'Your own spoon', line: 'It was gone for years. The log is an excuse.', thing: 'spoon', goods: { wood: 2 }, isSilly: true },
  boxes: { title: 'A box with a box in it', line: 'And a box in that one. They burn very well.', thing: 'boxes', goods: { wood: 4 }, isSilly: true },
  song: { title: 'A song about you', line: 'Nine verses! Two people came for the tenth.', thing: 'song', goods: { people: 2 }, isSilly: true, sound: 'lute' },
};
const PRESENT_WORTH = { small: 6, middle: 12, large: 25 }; // in loaves and logs, by the size of the promise
const PRICE_OF = { gold: 0.2, wood: 1, bread: 0.75, people: 1.5 }; // of one piece
const PLENTY = { gold: 250, bread: 45, wood: 45, people: 60 }; // with so much of it nobody is short of something
const PARCEL_LUCK = { needed: 0.78, tool: 0.62, silly: 0.3, better: 1.5 }; // chances, and how much more a surprise is worth
const WIND_MORNINGS = { small: 3, middle: 5, large: 7 };
const LEAST_GOLD = 20; // that comes along when a tool is worth less than the promise

const scarcest = (amounts) => Object.keys(PLENTY).reduce((least, key) => (amounts[key] / PLENTY[key] < amounts[least] / PLENTY[least] ? key : least));

// One parcel: { id, change, much }. "much" is how many worms, mornings or uses a tool has.
function packParcel(id, size, factor = 1) {
  const { goods, isSilly, tool, worth } = PRESENTS[id];
  const wanted = PRESENT_WORTH[size] * factor;
  if (!tool) return { id, change: isSilly ? { ...goods } : Object.fromEntries(Object.entries(goods).map(([key, share]) => [key, Math.round((wanted * share) / PRICE_OF[key])])), much: 0 };
  const much = { worm: 6, wind: WIND_MORNINGS[size], guestList: 3 }[tool] ?? 1;
  const gold = Math.round((wanted - worth) / PRICE_OF.gold);
  return { id, change: gold >= LEAST_GOLD ? { gold } : {}, much };
}

// The choice is a real one: what is short is likely to be there, next to something quite different.
function packPresents(size, amounts, isOpen) {
  const sizes = Object.keys(PRESENT_WORTH);
  const names = Object.keys(PRESENTS);
  const isOnly = (id, key) => PRESENTS[id].goods?.[key] === 1;
  const fits = (id) => (!PRESENTS[id].place || isOpen(PRESENTS[id].place)) && sizes.indexOf(PRESENTS[id].from ?? 'small') <= sizes.indexOf(size);
  const goods = names.filter((id) => PRESENTS[id].goods && !PRESENTS[id].isSilly);
  const tools = names.filter((id) => PRESENTS[id].tool && fits(id));
  const needed = scarcest(amounts);
  const isNeeded = Math.random() < PARCEL_LUCK.needed;
  const first = oneOf(goods.filter((id) => isOnly(id, needed) === isNeeded));
  const [firstKey] = Object.keys(PRESENTS[first].goods);
  const others = goods.filter((id) => id !== first && !isOnly(id, firstKey));
  const second = tools.length > 0 && Math.random() < PARCEL_LUCK.tool ? oneOf(tools) : oneOf(others);
  const third = Math.random() < PARCEL_LUCK.silly ? oneOf(names.filter((id) => PRESENTS[id].isSilly)) : oneOf([...goods, ...tools].filter((id) => id !== first && id !== second));
  const open = [first, second].sort(() => Math.random() - 0.5);
  return [...open.map((id) => packParcel(id, size)), packParcel(third, size, PARCEL_LUCK.better)];
}

// ---- pictures of the parcels. The contents stand between the back and the front.
const PARCEL = { width: 44, height: 36, mouth: 17 }; // squares; over the mouth something can look out
const QUESTION_MARK = ['.ppppp.', 'pp...pp', 'pp...pp', '....pp.', '...pp..', '..pp...', '..pp...', '.......', '..pp...', '..pp...'];

const PARCEL_DRAWINGS = {
  basket: {
    back(part) {
      const { wood } = PALETTE;
      for (let turn = 0; turn <= 40; turn += 1) {
        const angle = (turn / 40) * Math.PI;
        part.rect(21 - Math.cos(angle) * 15, 19 - Math.sin(angle) * 16, 2, 2, turn < 18 ? wood[4] : wood[3]);
      }
      part.rect(8, 17, 28, 4, wood[1]);
    },
    front(part) {
      const { wood } = PALETTE;
      for (let y = 20; y < 35; y += 1) {
        const inset = Math.floor((y - 20) / 5);
        for (let x = 7 + inset; x < 37 - inset; x += 1) {
          const isOver = (Math.floor(x / 3) + Math.floor((y - 20) / 3)) % 2 === 0;
          const isEdge = (y - 20) % 3 === 2;
          part.dot(x, y, wood[(isOver ? 3 : 2) - (isEdge || x > 32 ? 1 : 0)]);
        }
      }
      part.rect(5, 18, 34, 2, wood[4]);
      part.rect(5, 20, 34, 1, wood[2]);
    },
  },
  chest: {
    back(part) {
      const { wood, gold } = PALETTE;
      part.rect(8, 5, 28, 2, wood[4]);
      part.rect(6, 7, 32, 12, wood[3]);
      part.rect(8, 9, 28, 10, wood[0]);
      part.rect(10, 5, 3, 4, gold[3]);
      part.rect(31, 5, 3, 4, gold[2]);
    },
    front(part) {
      const { wood, gold } = PALETTE;
      part.rect(6, 19, 32, 16, wood[2]);
      [24, 29].forEach((y) => part.rect(6, y, 32, 1, wood[1]));
      part.rect(6, 19, 32, 2, gold[3]);
      part.rect(6, 21, 32, 1, gold[1]);
      part.rect(6, 34, 32, 1, wood[1]);
      [10, 31].forEach((x) => {
        part.rect(x, 19, 3, 16, gold[2]);
        part.rect(x, 19, 1, 16, gold[4]);
      });
      part.rect(19, 19, 6, 7, gold[3]);
      part.rect(19, 19, 6, 1, gold[4]);
      part.rect(21, 21, 2, 3, wood[0]);
    },
  },
  box: {
    back(part) {
      part.rect(8, 17, 28, 4, PALETTE.red[0]);
    },
    front(part) {
      const { red } = PALETTE;
      part.rect(8, 18, 28, 17, red[2]);
      part.rect(8, 18, 2, 17, red[3]);
      part.rect(33, 18, 3, 17, red[1]);
      part.rect(8, 33, 28, 2, red[1]);
      part.map(QUESTION_MARK, { p: PALETTE.plaster[4] }, 18, 22);
    },
    lid(part) {
      const { red, gold } = PALETTE;
      part.rect(6, 13, 32, 6, red[3]);
      part.rect(6, 13, 32, 1, red[4]);
      part.rect(6, 18, 32, 1, red[1]);
      part.rect(20, 13, 4, 6, gold[3]);
      part.rect(23, 13, 1, 6, gold[2]);
      part.map(['.ggg...ggg.', 'gGGgg.ggGGg', 'gG.Gg.gG.Gg', 'gGGgggggGGg', '.gg.ggg.gg.', '....gGg....'], { g: gold[3], G: gold[1] }, 17, 7);
      part.map(['.g', 'gg'], { g: gold[4] }, 17, 7);
    },
  },
};
const VESSELS = ['basket', 'chest', 'box']; // by their place in the window
const PEEKS = [[], [22], [14, 30], [12, 32, 22]]; // where the things stand that look out

const drawnParcels = new Map();
function parcelLayer(vessel, part) {
  const name = `${vessel}-${part}`;
  if (!drawnParcels.has(name)) {
    const layer = new PixelLayer(PARCEL.width, PARCEL.height);
    const draw = PARCEL_DRAWINGS[vessel][part];
    if (draw) layer.outlined(draw);
    drawnParcels.set(name, layer);
  }
  return drawnParcels.get(name);
}

// What is seen of a present: more icons for more goods, at most so many of them.
function iconsOf({ id, change, much }, most) {
  const { tool, thing } = PRESENTS[id];
  const goods = Object.entries(change).map(([key, amount]) => Array(clamp(Math.round(amount / 5), 1, most)).fill(key));
  const first = Array(tool === 'worm' ? Math.min(3, much) : 1).fill(tool ?? thing);
  const rows = [first, ...goods];
  const mixed = Array.from({ length: most }, (_, i) => rows.map((row) => row[i])).flat().filter(Boolean);
  return mixed.slice(0, most).map((kind) => drawIcon(kind));
}

function drawParcel(vessel, parcel) {
  const layer = new PixelLayer(PARCEL.width, PARCEL.height);
  layer.stamp(parcelLayer(vessel, 'back'));
  if (vessel !== 'box') {
    const icons = iconsOf(parcel, 3);
    icons.forEach((icon, i) => layer.stamp(icon, clamp(PEEKS[icons.length][i] - icon.width / 2, 7, 37 - icon.width), PARCEL.mouth + (i === 2 ? 3 : 1) - Math.round(icon.height * 0.62)));
  }
  layer.stamp(parcelLayer(vessel, 'front'));
  if (vessel === 'box') layer.stamp(parcelLayer(vessel, 'lid'));
  return layer;
}

// ---- the opening: the parcel shakes, the lid flies away, light and everything that was in it come out
const SHOW_SIZE = { width: 104, height: 57, left: 30, drawings: 12, icons: 5 }; // squares, drawings per second
const OPENING = { shake: 0.55, rise: 0.5, gap: 0.09, light: 0.45, lid: 0.7 }; // seconds
const BEAMS = { count: 9, speed: 0.45, reach: 60 }; // rad per second, squares

// Beams of even squares that get thinner towards their end and turn slowly.
function drawBeams(layer, middle, strength, time, [near, far] = [PALETTE.gold[4], PALETTE.plaster[3]]) {
  for (let y = 0; y < layer.height; y += 1) {
    for (let x = 0; x < layer.width; x += 1) {
      const [across, up] = [x + 0.5 - middle.x, y + 0.5 - middle.y];
      const beam = ((Math.atan2(up, across) + time * BEAMS.speed) / (2 * Math.PI)) * BEAMS.count;
      const distance = Math.hypot(across, up) / (BEAMS.reach * strength || 1);
      if (beam - Math.floor(beam) < 0.5 && distance + ditherAt(x, y) * 0.7 < 0.8) layer.dot(x, y, distance < 0.4 ? near : far);
    }
  }
}

class OpeningShow {
  constructor(vessel, parcel) {
    this.layer = new PixelLayer(SHOW_SIZE.width, SHOW_SIZE.height);
    this.vessel = vessel;
    this.icons = iconsOf(parcel, SHOW_SIZE.icons);
    this.time = wantsLessMotion.matches ? 9 : 0;
    this.drawn = null;
    this.draw();
  }

  get isOpen() {
    return this.time > OPENING.shake;
  }

  update(delta) {
    if (wantsLessMotion.matches) return;
    this.time += delta;
    const drawing = Math.floor(this.time * SHOW_SIZE.drawings);
    if (drawing !== this.drawn) this.draw();
    this.drawn = drawing;
  }

  draw() {
    const { layer, vessel, icons, time } = this;
    const top = SHOW_SIZE.height - PARCEL.height;
    const isShaking = time < OPENING.shake;
    const x = SHOW_SIZE.left + (isShaking ? [0, -1, 0, 1][Math.floor(time * 24) % 4] : 0);
    const since = time - OPENING.shake;
    layer.clear();
    if (!isShaking) drawBeams(layer, { x: SHOW_SIZE.width / 2, y: top + PARCEL.mouth }, shareOf(since, 0, OPENING.light), time);
    layer.stamp(parcelLayer(vessel, 'back'), x, top);
    icons.forEach((icon, i) => { if (this.riseOf(i, since) < 0.4) this.drawIcon(icon, i, since); });
    layer.stamp(parcelLayer(vessel, 'front'), x, top);
    icons.forEach((icon, i) => { if (this.riseOf(i, since) >= 0.4) this.drawIcon(icon, i, since); });
    if (vessel !== 'box' || since > OPENING.lid) return;
    const flight = Math.max(0, since) / OPENING.lid;
    layer.stamp(parcelLayer(vessel, 'lid'), x + flight * 46, top - (isShaking ? Math.floor(time * 24) % 2 : 0) - arch(flight * 0.62) * 34);
  }

  riseOf(i, since) {
    return shareOf(since, i * OPENING.gap, OPENING.rise);
  }

  // They rise to a bow over the parcel and float there.
  drawIcon(icon, i, since) {
    const rise = this.riseOf(i, since);
    if (rise === 0) return;
    const { length } = this.icons;
    const spread = Math.min(0.88, 0.32 * (length - 1));
    const angle = Math.PI * (0.5 + spread * (0.5 - (length > 1 ? i / (length - 1) : 0.5)));
    const middle = SHOW_SIZE.width / 2;
    const mouth = SHOW_SIZE.height - PARCEL.height + PARCEL.mouth;
    const height = overshoot(rise);
    const float = rise === 1 ? Math.round(Math.sin(this.time * 2.6 + i)) : 0;
    this.layer.stamp(icon, middle + Math.cos(angle) * 40 * slowDown(rise) - icon.width / 2, mouth + 6 - (13 + Math.sin(angle) * 20) * height - icon.height / 2 + float);
  }
}

// ---- windows that wait for the king: nobody can close them without looking, and the hall waits too
class GiftWindow {
  constructor(stage, kind) {
    this.dialog = document.createElement('dialog');
    this.dialog.className = `wardrobe gift-window ${kind}`;
    this.dialog.setAttribute('aria-labelledby', `${kind}-title`);
    this.dialog.innerHTML = `<header class="wardrobe-top"><h2 id="${kind}-title"></h2></header><div class="gift-body"></div>`;
    this.title = this.dialog.querySelector('h2');
    this.body = this.dialog.querySelector('.gift-body');
    stage.append(this.dialog);
    this.isWanted = false; // the browser closes a window with the second Escape, whatever we say
    this.dialog.addEventListener('cancel', (event) => {
      event.preventDefault();
      this.escape();
    });
    this.dialog.addEventListener('close', () => {
      if (!this.isWanted) return;
      this.dialog.showModal();
      this.body.querySelector('button').focus();
    });
  }

  get isOpen() {
    return this.isWanted;
  }

  escape() {}

  show(title) {
    this.title.textContent = title;
    this.isWanted = true;
    this.dialog.classList.remove('is-leaving');
    this.dialog.showModal();
    sound.play('panel');
  }

  // It fades first, then "then" goes on in the hall.
  leave(then) {
    if (!this.isWanted || this.isLeaving) return;
    const close = () => {
      this.isLeaving = false;
      this.isWanted = false;
      this.dialog.close();
      then?.();
    };
    sound.play('button');
    this.isLeaving = true;
    this.dialog.classList.add('is-leaving');
    if (wantsLessMotion.matches) close();
    else setTimeout(close, 200);
  }

  buildButton(text) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer accept';
    button.innerHTML = '<span class="face"></span>';
    button.firstElementChild.textContent = text;
    return button;
  }
}

const TOOL_BADGES = { worm: (much) => `+${much}`, wind: (much) => `${much} days`, guestList: (much) => `${much} days` };
const contentsList = ({ id, change, much }) => {
  const { tool } = PRESENTS[id];
  const badge = tool ? `<span class="good is-gain">${iconPicture(tool)}<b>${TOOL_BADGES[tool]?.(much) ?? 'x 2'}</b></span>` : '';
  return badge + goodsList(Object.entries(change).map(([key, difference]) => ({ key, difference })));
};

class PresentWindow extends GiftWindow {
  constructor(stage, { onChoice, onTaken }) {
    super(stage, 'presents');
    this.onChoice = onChoice; // at once, so nothing gets lost or comes twice when the page is closed
    this.onTaken = onTaken; // when the window is closed
    this.cards = [];
    this.opening = null;
    this.dialog.addEventListener('keydown', ({ key }) => this.moveFocus(key));
  }

  offer(giver, parcels) {
    this.opening = null;
    this.body.innerHTML = '<p class="gift-words">Three parcels, and one of them is yours. Which one?</p><div class="parcels"></div>';
    this.cards = parcels.map((parcel, i) => this.buildCard(parcel, VESSELS[i]));
    this.body.querySelector('.parcels').append(...this.cards);
    this.show(`A present from ${giver}`);
    this.cards[0].focus();
  }

  buildCard(parcel, vessel) {
    const card = document.createElement('button');
    const isSecret = vessel === 'box';
    card.type = 'button';
    card.className = 'seat-card parcel';
    card.innerHTML = `${pictureOf(drawParcel(vessel, parcel))}<span>${isSecret ? 'A surprise' : PRESENTS[parcel.id].title}</span><span class="goods-list">${isSecret ? '<i>Nobody says what it is.</i>' : contentsList(parcel)}</span>`;
    card.addEventListener('click', () => this.choose(parcel, vessel));
    return card;
  }

  // The arrows go from one parcel to the next.
  moveFocus(key) {
    const step = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[key];
    const { cards } = this;
    if (step && !this.opening) cards[(cards.indexOf(document.activeElement) + step + cards.length) % cards.length].focus();
  }

  choose(parcel, vessel) {
    if (this.opening) return;
    const { title, line, sound: voice } = PRESENTS[parcel.id];
    this.onChoice(parcel);
    this.opening = new OpeningShow(vessel, parcel);
    this.parcel = parcel;
    this.body.innerHTML = '<div class="unpacked"><p class="gift-name"></p><p class="gift-line"></p><p class="goods-list"></p></div>';
    const { canvas } = this.opening.layer;
    canvas.className = 'gift-show';
    canvas.setAttribute('aria-hidden', 'true');
    this.body.prepend(canvas);
    const unpacked = this.body.querySelector('.unpacked');
    unpacked.querySelector('.gift-name').textContent = title;
    unpacked.querySelector('.gift-line').textContent = line;
    unpacked.querySelector('.goods-list').innerHTML = contentsList(parcel);
    unpacked.setAttribute('role', 'status');
    const button = this.buildButton('Take it');
    button.addEventListener('click', () => this.take());
    this.body.append(button);
    button.focus();
    const wait = wantsLessMotion.matches ? 0 : OPENING.shake;
    sound.play('button-in');
    sound.play(vessel === 'chest' ? 'chest' : 'scroll', { volume: 0.5, delay: wait });
    sound.play('shimmer', { volume: 0.4, delay: wait });
    sound.play(voice ?? 'win', { volume: 0.4, delay: wait + 0.35 });
  }

  escape() {
    if (this.opening) this.take();
  }

  take() {
    const { parcel } = this;
    const { x, y } = goods.placeOf(this.opening.layer.canvas);
    this.leave(() => this.onTaken(parcel, { x, y: y - CEILING_HEIGHT }));
  }

  update(delta) {
    if (this.isOpen) this.opening?.update(delta);
  }
}
