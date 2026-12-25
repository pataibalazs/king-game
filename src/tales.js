// The stories have names, and the long ones can end in different ways. After an answer that has led to something a
// ribbon unrolls at the king's feet: the news, what it brings and costs, and how the story goes on.
// The first chapter of a story -> its name.
const TALE_NAMES = {
  'saga-cat': 'The Queen of Cats', 'saga-bean': 'The Magic Bean', 'saga-egg': 'The Spotted Rock', 'saga-crown': 'The Sunday Crown', 'saga-balloon': 'Ninety Bedsheets',
  'saga-ghost': 'Nobody Stirs the Soup', 'saga-loud': 'The Loud King', 'saga-giant': 'The Round Hill', 'saga-light': 'The Darkest Week',
  'fair-mouse': 'The Mice in the Wall', 'fair-clock': 'The Rude Clock', 'fair-circus': 'The Silent Circus', 'fair-statue': 'The Royal Nose',
  'road-train': 'The Runaway Kettle', 'road-winter': 'Little Winter', 'road-map': 'Four Bits of a Map', 'road-rainbow': 'The Stuck Rainbow',
  'house-street': 'The New Street', 'hen-gang': 'Pip the Hen', 'map-sold': 'The Dusty Map', 'forest-boots': "The Squirrels' Forest", stranger: 'The Quiet Stranger', mira: 'Something Snores',
  tilda: 'The Windmill', 'festival-guests': 'The Flower Festival', 'bakery-line': 'The Long Bread Line', 'song-tour': 'Forty-Two Verses', 'song-short': 'Forty-Two Verses', 'harbour-plans': 'The Harbour',
  'scarlet-holes': 'The Buried Treasure', 'griselda-big': 'The Growing Loaf', 'pippa-fly': 'The Toast Machine', 'olaf-knit': 'The Kind Raiders', 'luna-star': 'The Royal Hat Trick',
  'dugg-tunnel': 'Something in the Chimney', 'petunia-ball': 'The Boring Ball', 'calla-answer': 'Twenty Families',
};
// The last chapters of the long stories: how it ends with a yes and with a no.
const ENDINGS = {
  'saga-cat-castle': { yes: 'Long Live the Cat' },
  'saga-cat-treaty': { yes: 'Peace, Signed in Jam', no: 'The Long Stare' },
  'saga-bean-cloud': { yes: 'Flour for the Upstairs', no: 'Thunder in the Kitchen' },
  'saga-bean-cut': { yes: 'Soup for Ever', no: 'POP!' },
  'saga-egg-hatch': { yes: 'Mama Is a King' },
  'saga-crown-three': { yes: 'Three Crowns, One Head', no: 'Honest Pirates' },
  'saga-crown-bow': { yes: 'It Was Me All the Time', no: 'The Sandwich Inspector' },
  'saga-crown-nine': { yes: 'A Crown for Beavers', no: 'Queen Goat' },
  'saga-balloon-pilot': { yes: 'Crumbs from Above', no: 'A Scarf and a Kiss' },
  'saga-balloon-sheets': { yes: 'Good Night, Ceiling', no: 'Ninety Flying Beds' },
  'saga-ghost-stay': { yes: 'Grandpa Stays for Dinner' },
  'saga-loud-flags': { yes: 'A Mile of Flags' },
  'saga-loud-letters': { yes: 'BOO! Yours, the King', no: 'The Tenth Letter' },
  'saga-giant-sweep': { yes: 'Nine Spoons and an Uncle', no: 'Three Hats Less' },
  'saga-giant-feet': { yes: 'Warm Toes' },
  'saga-light-small': { yes: 'The Smallest Light' },
  'fair-mouse-door': { yes: 'Please Knock Softly' },
  'fair-clock-stay': { yes: 'Ten Past Biscuit' },
  'fair-clock-late': { yes: 'Late by Law', no: 'Everybody, Munch!' },
  'fair-circus-cold': { yes: 'Loud Feet' },
  'fair-circus-clap': { yes: 'Married by Clapping' },
  'fair-statue-rest': { no: 'Nose with a Slide' },
  'fair-statue-sneeze': { yes: 'Bless You, Statue' },
  'road-train-yesterday': { yes: 'Nine Guests Twice', no: 'Home Last Week' },
  'road-train-abroad': { yes: 'Round and Round', no: 'The Other King' },
  'road-train-nap': { yes: 'A Village on Wheels', no: 'Shhh, Nap Is Asleep' },
  'road-winter-stay': { yes: 'Snow on Every Hat' },
  'road-winter-letter': { yes: 'A Dripping Letter', no: 'Cheers, Little Winter' },
  'road-map-cork': { yes: 'A Breath of Cow', no: 'Dry and Happy' },
  'road-rainbow-pot': { yes: 'One Bun, Please', no: 'Coins with Beaks' },
  'road-rainbow-clouds': { yes: 'Clouds on the Slide' },
};
const ENDINGS_KEY = 'king-game-endings'; // they belong to the player, so a new kingdom does not forget them

// Which endings have been seen in this browser, like "saga-loud-flags:yes".
const foundEndings = {
  names: new Set(),

  // The game can be open twice, so what was found in another window counts too.
  learn() {
    try {
      const saved = JSON.parse(localStorage.getItem(ENDINGS_KEY));
      if (Array.isArray(saved)) saved.forEach((name) => this.names.add(name));
    } catch {
      // nothing was found yet
    }
  },

  // Returns whether it is a new one.
  add(name) {
    this.learn();
    if (this.names.has(name)) return false;
    this.names.add(name);
    try {
      if (!kingdomSave.isOff) localStorage.setItem(ENDINGS_KEY, JSON.stringify([...this.names]));
    } catch {
      // without storage they are known until the page is closed
    }
    return true;
  },
};

// Knows which story a request belongs to and how far it has got.
class TaleBook {
  constructor(storybook) {
    this.storybook = storybook;
    this.firstOf = new Map(); // a chapter -> the first one of its story
    Object.keys(TALE_NAMES).forEach((first) => this.follow(first, first));
    const secondVisits = [...Object.values(STORY_STARTS), ...EVERYDAY, ...MORE_EVERYDAY].flatMap(({ then = {} }) => Object.values(then));
    this.withGuest = new Set(secondVisits.map((id) => this.firstOf.get(id))); // these begin with the answer to a guest, before the first chapter
  }

  follow(id, first) {
    if (this.firstOf.has(id) || !this.storybook.chapters.has(id)) return;
    this.firstOf.set(id, first);
    this.nextOf(id).forEach((next) => this.follow(next, first));
  }

  nextOf(id) {
    return Object.values(this.storybook.chapters.get(id)?.then ?? {});
  }

  // How many chapters there are on the longest way from this one to an end.
  longestFrom(id, way = []) {
    if (!id || way.includes(id)) return 0;
    return 1 + Math.max(0, ...this.nextOf(id).map((next) => this.longestFrom(next, [...way, id])));
  }

  // The same on the shortest way from the beginning. The harbour can open without its first chapter.
  stepsTo(id) {
    const first = this.firstOf.get(id);
    let steps = this.withGuest.has(first) ? 2 : 1;
    for (let row = [first]; !row.includes(id); row = row.flatMap((other) => this.nextOf(other))) steps += 1;
    return steps;
  }

  // How much of a story the king has heard. Some are told again after a long time.
  heardOf(first) {
    const { toldAt, chapters } = this.storybook;
    const begun = toldAt.get(chapters.get(first)) ?? 0;
    const told = [...toldAt].filter(([{ id }, at]) => this.firstOf.get(id) === first && at >= begun);
    return told.length + (this.withGuest.has(first) ? 1 : 0);
  }

  // What an answer means for its story, after the storybook has heard it. Null when it does not belong to one.
  read(request, accepted) {
    const { storybook, firstOf } = this;
    const answer = accepted ? 'yes' : 'no';
    const next = request.then?.[answer];
    const isChapter = firstOf.has(request.id);
    const first = firstOf.get(isChapter ? request.id : next);
    if (!first) return null;
    const isAskedAgain = !accepted && Boolean(request.comesBack);
    const isGoingOn = isAskedAgain || storybook.isExpected(storybook.chapters.get(next));
    const ending = ENDINGS[request.id]?.[answer];
    return {
      title: TALE_NAMES[first],
      part: isChapter ? Math.max(this.heardOf(first), this.stepsTo(request.id)) : 1,
      rest: isAskedAgain ? this.longestFrom(request.id) - 1 : this.longestFrom(isGoingOn ? next : null),
      isGoingOn,
      isLost: storybook.openers.includes(request), // nobody wanted to hear it, so it is offered again
      ending: ending && { name: ending, isNew: foundEndings.add(`${request.id}:${answer}`), ...this.countEndings(first) },
    };
  }

  // Where a story stands while somebody asks: { title, part, rest }. Null for everybody else, and for a story of one part.
  at(request) {
    const { id } = request;
    if (id.startsWith('special:rival:')) return kingdom.part('rival').taleOf(request);
    if (id.startsWith('special:child:')) return kingdom.part('child').taleOf(request);
    const joke = /^special:(swap|statue):/.exec(id)?.[1];
    if (joke) return kingdom.part(joke).taleOf(request);
    const first = this.firstOf.get(id);
    if (!first) return null;
    const { toldAt, chapters } = this.storybook;
    const heard = this.heardOf(first) + (toldAt.has(chapters.get(id)) ? 0 : 1); // this one is being told now
    const part = Math.max(heard, this.stepsTo(id));
    const rest = this.longestFrom(id) - 1;
    return part + rest > 1 ? { first, title: TALE_NAMES[first], part, rest } : null;
  }

  countEndings(first) {
    const names = Object.entries(ENDINGS).filter(([id]) => this.firstOf.get(id) === first).flatMap(([id, answers]) => Object.keys(answers).map((answer) => `${id}:${answer}`));
    return { found: names.filter((name) => foundEndings.names.has(name)).length, all: names.length };
  }

  // The stories that go on, those first that somebody comes for soon: { title, part, rest }.
  get running() {
    const { waiting, called, later, toldAt } = this.storybook;
    const sleeping = [...later].sort((one, other) => one.at - other.at).map(({ chapter }) => chapter);
    const tales = new Map();
    [...called, ...waiting, ...sleeping].forEach((chapter) => {
      const { id } = chapter;
      const first = this.firstOf.get(id);
      const isAskedAgain = toldAt.has(chapter);
      const part = first ? Math.max(this.heardOf(first), this.stepsTo(id) - (isAskedAgain ? 0 : 1)) : 0;
      if (part > 0 && !tales.has(first)) tales.set(first, { title: TALE_NAMES[first], part, rest: this.longestFrom(id) - (isAskedAgain ? 1 : 0) });
    });
    return [...tales.values()];
  }
}

// ---- the chapters as small squares: gold for those that were told, empty for the rest of the longest way
const CHAPTER_SQUARE = 4; // with the line to the next one

function drawChapters(part, rest) {
  const count = part + rest;
  const layer = new PixelLayer(count * CHAPTER_SQUARE + 1, CHAPTER_SQUARE + 1);
  layer.rect(0, 0, layer.width, layer.height, OUTLINE);
  for (let i = 0; i < count; i += 1) {
    const isTold = i < part;
    const left = i * CHAPTER_SQUARE + 1;
    layer.rect(left, 1, 3, 3, isTold ? PALETTE.gold[3] : PALETTE.warm[2]);
    layer.rect(left, 1, 3, 1, isTold ? PALETTE.gold[4] : PALETTE.warm[1]);
  }
  return layer;
}

const chapterSquares = ({ part, rest }) => `<span class="chapters" data-squares="${(part + rest) * CHAPTER_SQUARE + 1}">${pictureOf(drawChapters(part, rest))}</span>`;

// Goods with their numbers, large enough to be read at once: [{ key, difference, often }].
const goodsList = (goods) => goods.map(({ key, difference, often = '' }) => {
  const { label } = STOCK_ITEMS.find((item) => item.key === key);
  return `<span class="good ${difference > 0 ? 'is-gain' : 'is-loss'}">${iconPicture(key)}<b>${signed(difference)}</b><span class="only-for-readers">${label}</span>${often && `<i>${often}</i>`}</span>`;
}).join('');

// ---- the ribbon
const RIBBON = { wait: 0.75, least: 4.4, ahead: 1.9, letters: 13, close: 0.25 }; // seconds; so many letters are read in one

class Ribbon {
  constructor(stage) {
    this.root = document.createElement('div');
    this.root.className = 'ribbon';
    this.root.setAttribute('role', 'status');
    stage.append(this.root);
    this.next = null; // what it says, or will say in a moment
    this.time = 0;
  }

  get isBusy() {
    return this.next !== null;
  }

  // "name" is the plate on its edge (of a story, or of the guest whom the news are about), "sign" the one on the other side. A new one takes the place of the old one.
  tell({ text, goods = [], name = '', isPerson = false, sign = '', isGolden = false, wait = RIBBON.wait }) {
    this.close(true);
    this.next = { text, goods, name, isPerson, sign, isGolden };
    this.time = -wait;
    this.length = Math.max(RIBBON.least, RIBBON.ahead + (text.length + sign.length) / RIBBON.letters);
  }

  // The name of a story, its chapters, and whether there will be more.
  tellTale({ title, part, isGoingOn, isLost, ending, ...tale }, { text, goods }) {
    const usual = isLost ? 'Another time, perhaps.' : 'The end.';
    const last = ending ? `The end: ${ending.name}` : usual;
    const count = ending?.all > 1 ? ` <small>${ending.found} of ${ending.all}</small>` : '';
    this.tell({
      text, goods, name: `${title}, part ${part}${chapterSquares({ part, ...tale })}`, sign: isGoingOn ? 'To be continued...' : `${last}${count}`, isGolden: Boolean(ending?.isNew),
    });
  }

  update(delta) {
    if (!this.next) return;
    const isOpen = this.time >= 0;
    this.time += delta;
    if (this.time < 0) return;
    if (!isOpen) this.open();
    if (this.time >= this.length) this.close();
  }

  open() {
    const { root, next } = this;
    const { text, goods, name, isPerson, sign, isGolden } = next;
    writeInto(root, `<div class="ribbon-sheet"><p class="ribbon-top">${name && `<b class="plate${isPerson ? ' is-person' : ''}">${name}</b>`}${sign && `<b class="plate is-sign${isGolden ? ' is-golden' : ''}">${sign}</b>`}</p>
      <p class="ribbon-text"></p>${goods.length > 0 ? `<p class="goods-list">${goodsList(goods)}</p>` : ''}</div><i class="ribbon-roll"></i><i class="ribbon-roll is-right"></i>`);
    root.querySelector('.ribbon-text').textContent = text;
    root.classList.remove('is-leaving');
    root.style.setProperty('--half', `${root.offsetWidth / 2}px`);
    root.classList.add('is-open');
    sound.play('scroll', { volume: 0.32 });
    if (isGolden) sound.play('win', { volume: 0.3, delay: 0.35 });
  }

  close(isAtOnce = false) {
    this.next = null;
    this.root.classList.toggle('is-leaving', !isAtOnce && this.root.classList.contains('is-open'));
    this.root.classList.remove('is-open');
  }
}
