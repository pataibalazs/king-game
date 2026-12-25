// What an answer has led to: the ribbon with the news (tales.js), the presents of those whose promise was kept (presents.js),
// and a card for everything that a story leaves in the castle. Those things bring something every morning, one after the
// other from where they are. In the evening the best moment of the day is remembered.
// The facts that stay, in the order of the morning. gift: what comes every morning, extra: what is only seen or helps
// elsewhere, news: the line of the first time, isFar: it comes in through a window. "instead" is a fact that takes its place.
const KEEPSAKE_GIFTS = {
  'cat-in-hall': { name: 'A cat with royal manners', about: 'She brings a coin. And a mouse that nobody wants.', gift: { gold: 1 }, extra: 'mouse', news: 'The cat brings a gold coin. And a mouse. Nobody wants it.' },
  'mouse-door': { name: 'The parliament of the mice', about: 'They bring back coins from under the floor.', gift: { gold: 1 }, news: 'The mice found a lost coin and slid it under the door.' },
  'clock-in-hall': { name: 'A rude cuckoo clock', about: 'It always knows where somebody has lost a coin.', gift: { gold: 1 }, news: 'The clock told a man where his coin was. He shared it.' },
  'flags-in-hall': { name: 'A mile of flags', about: 'Traders see them from far away and come in.', gift: { gold: 2 }, news: 'Traders saw the flags of two kingdoms and came in.' },
  'ship-in-bottle': { name: 'A ship in a bottle', about: 'The crew pays rent: a coin, and a worm to fish with.', gift: { gold: 1 }, extra: 'worm', news: 'The crew in the bottle pays rent: a coin and a worm.' },
  'egg-in-hall': { name: 'A warm, spotted egg', about: 'It is so warm that a loaf bakes next to it.', gift: { bread: 1 }, instead: 'dragon-in-hall', news: 'The warm egg baked a loaf in the night.' },
  'dragon-in-hall': { name: 'A small dragon', about: 'He fetches logs. Some of them come back toasted.', gift: { wood: 2 }, news: 'The small dragon fetched two logs. One is a bit burnt.' },
  'ghost-in-hall': { name: 'A royal ghost', about: 'He cooks at night, so the town eats less bread.', gift: { bread: 2 }, news: 'The ghost cooked all night. Two loaves are left over.' },
  'bean-1': { name: 'A bean with big plans', about: 'It drops a bean a day. Each is as big as a loaf.', gift: { bread: 1 }, news: 'The bean has dropped a bean. It is as big as a loaf.' },
  'lanterns-in-hall': { name: 'A hundred small lights', about: 'Somebody always finds the way home by them.', gift: { people: 1 }, news: 'Somebody followed the lanterns and found a home.' },
  'balloon-in-sky': { name: 'A balloon in the sky', about: 'Every morning somebody gets off and stays.', gift: { people: 1 }, isFar: true, news: 'Somebody jumped out of the balloon and likes it here.' },
  'giant-on-hill': { name: 'A giant behind the hill', about: 'He puts a tree at your gate. He calls it a flower.', gift: { wood: 3 }, isFar: true, news: 'The giant put a tree at the gate. He said good morning.' },
  'statue-outside': { name: 'A statue of you. Nearly.', about: 'Its pigeons collect wood, and always too much.', gift: { wood: 1 }, isFar: true, news: 'The pigeons build a nest on the statue. One log too many.' },
  'circus-outside': { name: 'A circus that stays', about: 'You get a part of the tickets. The lion counts.', gift: { gold: 2 }, isFar: true, news: 'The circus shares its tickets. The lion counted them.' },
  'train-outside': { name: 'A kettle on wheels', about: 'It always loses a guest and a coin behind the town.', gift: { gold: 1, people: 1 }, isFar: true, news: 'The train lost a traveller and a coin. Both stay.' },
  'snow-outside': { name: 'Little Winter', about: 'He shakes the trees for you, and wood falls down.', gift: { wood: 1 }, isFar: true, news: 'Little Winter shook a tree. A log fell off. Sorry!' },
  'rainbow-outside': { name: 'A stuck rainbow', about: 'There is a coin at its end. Every single morning.', gift: { gold: 1 }, isFar: true, news: 'There is one coin at the end of the rainbow. Every day!' },
};
const MORNING_SHOW = { seconds: 2.2, lineWait: 0.5 }; // for all the gifts together, and until the line for the one that is new
const GUEST_LIST_PEOPLE = 3; // every morning
const MORNING_WISH = 'every morning';
const LASTING_GOODS = ['gold', 'bread', 'wood', 'people']; // effects of the guest book, see EFFECT_NEWS in audience.js
const MOMENT_WORTH = { keepsake: 100, ending: 80, promise: 60, tale: 50, news: 40, most: 30 }; // of an answer, to find the best one of a day

const ROYAL_CHEST = 'royal-chest'; // instead of the name of a promise

class Outcome {
  constructor(game) {
    const stage = document.querySelector('.stage');
    this.game = game;
    this.storybook = game.storybook;
    this.tales = new TaleBook(game.storybook);
    this.ribbon = new Ribbon(stage);
    this.presents = new PresentWindow(stage, { onChoice: (parcel) => this.accept(parcel), onTaken: (parcel, spot) => this.bringHome(parcel, spot) });
    this.card = new KeepsakeCard(stage);
    this.present = null; // what has not been chosen yet: { id, parcels }, the id of the promise
    this.tools = { kitchen: 0, forest: 0, inn: 0 }; // rounds there that count double
    this.guestDays = 0; // mornings with a guest list
    this.seen = new Set(this.standing); // things of the castle that had their card
    this.thanked = new Set(); // things that were named in the morning when they brought something
    this.moment = null; // the best one of the day
    this.supper = null; // what the town ate: { day, text }
    this.gifts = []; // of this morning, until they are shown
    this.newcomer = null; // the one of them that comes for the first time
    this.time = 0;
  }

  // The facts of the things that are there, or will be there tomorrow.
  get standing() {
    const { facts } = this.storybook;
    return Object.keys(KEEPSAKE_GIFTS).filter((fact) => facts.has(fact));
  }

  // ---- after an answer. "changes" is what it has really changed: [{ key, difference }].
  show(request, accepted, changes) {
    const { hands, request: { name, look } } = this.game.queue.first;
    const tale = this.tales.read(request, accepted);
    const news = this.newsOf(request, accepted);
    const text = news && courtScales.sized(news, request); // the same words as in the list of the evening, with the name of the girl in them
    const isLasting = accepted && LASTING_GOODS.includes(request.effect);
    const wanted = isLasting ? [...changes, { key: request.effect, difference: 1, often: MORNING_WISH }] : changes;
    if (request.thanksFor && accepted) this.preparePresent(request.thanksFor);
    if (request.errand && accepted) this.ribbon.tell({ text: `${ERRANDS[request.errand].task}: 0 / ${ERRANDS[request.errand].goal.count}. It is on your list now.`, name: 'A new promise' });
    else if (tale && text) this.ribbon.tellTale(tale, { text, goods: wanted });
    else if (text) this.ribbon.tell({ text, goods: wanted, ...(request.thanksFor ? { name: 'A kept promise' } : { name, isPerson: true }) });
    else {
      this.ribbon.close();
      this.game.goods.announce(changes, hands);
    }
    this.rememberMoment({ request, name, look, tale, changes, text: text ?? `"${courtScales.sized(accepted ? request.thanks : request.sorry, request)}"`, isNews: Boolean(text) });
  }

  newsOf(request, accepted) {
    if (accepted && request.effect === 'pier') return this.storybook.chapters.get('harbour-plans').news.yes; // see openHarbour() in stories.js
    return request.news?.[accepted ? 'yes' : 'no'] ?? (accepted ? EFFECT_NEWS[request.effect] : undefined);
  }

  // Whether the king still has something to look at. The visitor waits so long.
  holds() {
    if (this.presents.isOpen || this.card.isOpen || kingdom.part('statue')?.isFalling) return true;
    const thing = this.standing.find((fact) => !this.seen.has(fact));
    if (!thing && !this.present) return false;
    if (document.querySelector('dialog[open]')) return true; // the map, for example
    if (thing) this.showCard(thing);
    else this.offerPresent();
    return true;
  }

  // ---- presents
  preparePresent(id) {
    const isOpen = (place) => this.storybook.facts.has(`${place}-open`);
    const parcels = packPresents(ERRANDS[id].grade, this.game.stock.amounts(), isOpen).map((parcel) => ({ ...parcel, change: court.scaled(parcel.change) }));
    this.present = { id, parcels };
  }

  // A row of answers can bring a chest, see court/tasks.js. It is opened as soon as the present visitor has gone.
  bringChest(grade) {
    if (this.present) return false;
    const isOpen = (place) => this.storybook.facts.has(`${place}-open`);
    const parcels = packPresents(grade, this.game.stock.amounts(), isOpen).map((parcel) => ({ ...parcel, change: court.scaled(parcel.change) }));
    this.present = { id: ROYAL_CHEST, parcels };
    this.isWaiting = true;
    return true;
  }

  offerPresent() {
    const { id, parcels } = this.present;
    this.presents.offer(id === ROYAL_CHEST ? 'your treasurer' : personNamed(ERRANDS[id].who).name, parcels);
  }

  // The king has chosen. Everything counts now, what is seen comes later.
  accept(parcel) {
    const { tool, place } = PRESENTS[parcel.id];
    this.present = null;
    this.changes = this.game.stock.apply(parcel.change);
    if (tool === 'worm') fleet.worms += parcel.much;
    else if (tool === 'wind') fleet.wind += parcel.much * 60;
    else if (tool === 'guestList') this.guestDays += parcel.much;
    else if (tool) this.tools[place] += parcel.much;
  }

  // The goods fly to their numbers, and a tool to the map, because it is needed out there.
  bringHome(parcel, spot) {
    const { tool, place } = PRESENTS[parcel.id];
    const { goods } = this.game;
    goods.carry(this.changes, spot);
    goods.announce(this.changes, spot);
    if (place) goods.bringOneByOne([{ spot, goods: [], extras: [{ kind: tool, to: this.mapSpot }] }], 1);
  }

  get mapSpot() {
    return this.game.goods.placeOf(document.getElementById('map-button'));
  }

  // For the places: whether something helps in this round. It is used up then.
  useTool(place) {
    if (!this.tools[place]) return false;
    this.tools[place] -= 1;
    return true;
  }

  toolIn(place) {
    return this.tools[place] ? Object.values(PRESENTS).find((other) => other.place === place).title : null;
  }

  // ---- the things that stay
  showCard(fact) {
    this.seen.add(fact);
    this.card.present(fact);
  }

  // What comes in a morning besides the gifts of the guest book: { spot, goods, extras, isFromAfar, fact }.
  giftsOfMorning() {
    const { standing, seen } = this;
    const isHere = (fact) => seen.has(fact) && !standing.includes(KEEPSAKE_GIFTS[fact].instead);
    const gifts = standing.filter(isHere).map((fact) => {
      const { gift, extra, isFar } = KEEPSAKE_GIFTS[fact];
      return { fact, spot: KEEPSAKE_SPOTS[fact], change: gift, extra, isFromAfar: Boolean(isFar) };
    });
    if (this.guestDays > 0) gifts.push({ spot: MORNING_WINDOW, change: { people: GUEST_LIST_PEOPLE }, isFromAfar: true });
    return gifts;
  }

  // The amounts of the next morning are saved already while the king sleeps, see pack() in game.js. One gift after the other, as
  // in wakeUp(): a larger kingdom gets more of each, and two halves of a coin are not one coin.
  afterGifts(amounts) {
    return this.giftsOfMorning().reduce((sum, { change }) => amountsAfter(sum, court.scaled(change)), amounts);
  }

  wakeUp() {
    this.moment = null;
    this.gifts = this.giftsOfMorning().map((gift) => ({ ...gift, goods: this.game.stock.apply(court.scaled(gift.change)) }));
    this.guestDays = Math.max(0, this.guestDays - 1);
  }

  // With the first light, one after the other. Who brings something for the first time is the last one, as soon as everything
  // new has found its place, and everybody hears of it. This is asked in every frame of the morning.
  bringGifts(hasOthers) {
    const { goods, king, keepsakes } = this.game;
    const targets = { worm: fleet.isOpen ? this.mapSpot : null, mouse: { x: king.x, y: king.y + CEILING_HEIGHT } };
    if (this.gifts.length > 0) {
      const gifts = this.gifts.map((gift) => ({ ...gift, extras: targets[gift.extra] ? [{ kind: gift.extra, to: targets[gift.extra] }] : [] }));
      const wait = hasOthers ? FIRST_TOKEN : 0;
      this.newcomer = gifts.find(({ fact }) => fact && !this.thanked.has(fact)) ?? null;
      const usual = gifts.filter((gift) => gift !== this.newcomer);
      if (usual.length > 0) goods.bringOneByOne(usual, MORNING_SHOW.seconds, wait);
      this.newcomerAt = this.time + (usual.length > 0 ? wait + Math.min(MORNING_SHOW.seconds, usual.length * MORNING_GAP) : 0);
      this.gifts = [];
    }
    if (this.newcomer && !keepsakes.isArriving) this.welcomeGift(this.newcomer, Math.max(0, this.newcomerAt - this.time));
  }

  welcomeGift(gift, wait) {
    const { name, news } = KEEPSAKE_GIFTS[gift.fact];
    this.newcomer = null;
    this.thanked.add(gift.fact);
    this.game.goods.bringOneByOne([gift], 1, wait);
    this.ribbon.tell({ text: news, name, goods: gift.goods.map((change) => ({ ...change, often: MORNING_WISH })), wait: wait + MORNING_SHOW.lineWait });
  }

  // ---- the evening
  rememberMoment({ request, name, look, tale, changes, text, isNews }) {
    const { facts } = this.storybook;
    const { keepsake, ending, promise, tale: chapter, news, most } = MOMENT_WORTH;
    const isKeepsake = Object.values(request.fact ?? {}).some((fact) => fact in KEEPSAKE_GIFTS && facts.has(fact) && !this.seen.has(fact));
    const size = Math.min(most, changes.reduce((sum, { difference }) => sum + Math.abs(difference), 0));
    const kinds = [[isKeepsake, keepsake], [tale?.ending, ending], [request.thanksFor, promise], [tale, chapter], [isNews, news]];
    const worth = (kinds.find(([isTrue]) => isTrue)?.[1] ?? 0) + size;
    if (this.moment?.day === this.game.day && this.moment.worth >= worth) return;
    this.moment = { day: this.game.day, worth, id: request.id, name, text, look: look.animal ? {} : look };
    if (look.animal && GUEST_LEADS[request.id]) this.moment.lookId = look.id;
  }

  // An animal cannot be saved as it looks, only by its name.
  lookOf({ id, look, lookId }) {
    if (Object.keys(look).length > 0) return look;
    const changed = lookId && GUEST_LEADS[id]?.find?.((visit) => visit?.look?.id === lookId);
    if (changed) return changed.look;
    const { chapters, regulars } = this.storybook;
    return chapters.get(id)?.look ?? this.game.audience.guestBook.guests.get(id)?.look ?? regulars.find((other) => other.id === id)?.look ?? null;
  }

  hearSupper(text) {
    if (text) this.supper = { day: this.game.day, text };
  }

  // For the window at the end of the day: { news, moment, verdict, tales }. The rules of the news are in eveningNews(). The best moment
  // takes the room of two lines, the supper is only told when it was bad or when there is nothing else, and what the town thinks of a
  // calm day and the stories that go on come when there is still room.
  evening(todaysNews) {
    const { game: { day, morningStock, stock, audience } } = this;
    const amounts = stock.amounts();
    const supper = this.supper?.day === day ? this.supper.text : null;
    const isTrouble = supper && audience.household?.isTrouble;
    const taxes = todaysNews.filter((text) => REALM_WORDS.taxed.includes(text));
    const isHardDay = taxes.length > 0 || isTrouble || moodOf(amounts) === 'unrest'; // then the bad news needs all the room
    const moment = this.moment?.day === day && !isHardDay ? { ...this.moment, look: this.lookOf(this.moment) } : null;
    const others = todaysNews.filter((text) => text !== supper && text !== moment?.text && !taxes.includes(text));
    const wanted = isTrouble || (supper && !moment && others.length === 0) ? [...others, supper] : others;
    const room = (moment ? 1 : EVENING_LINES.usual) - taxes.length;
    const lines = [...(room > 0 ? wanted.slice(-room) : []), ...taxes];
    const news = eveningNews(morningStock, amounts, day, lines);
    const roomLeft = EVENING_LINES.usual - news.length - (moment ? 2 : 0);
    const isCalm = moodOf(amounts) === 'calm' && news.length === lines.length;
    const verdict = isCalm && roomLeft > 0 ? court.verdict(day) : null;
    const tales = roomLeft - (verdict ? 1 : 0) >= 0 ? this.tales.running : [];
    return { news, moment, verdict, tales, tellers: this.storybook.tellers };
  }

  // ---- every frame in the hall
  update(delta) {
    const { state } = this.game;
    this.time += delta;
    this.presents.update(delta);
    if (state === 'summary' && this.ribbon.isBusy) this.ribbon.close();
    this.ribbon.update(delta);
    if (this.isWaiting && (state === 'arriving' || state === 'asking')) this.isWaiting = this.holds(); // left over from the last time
  }

  pack() {
    const { present, tools, guestDays, seen, thanked, moment, supper } = this;
    const isNight = this.game.state === 'night'; // then the next morning has been saved
    return {
      tools, seen: [...seen], thanked: [...thanked], guestDays: Math.max(0, guestDays - (isNight ? 1 : 0)),
      ...(present && { present }), ...(moment && { moment }), ...(supper && { supper }),
    };
  }

  // Older saves know nothing about it: what is in the castle already needs no card then.
  unpack({ present = null, tools, guestDays, seen, thanked, moment = null, supper = null }) {
    const isKnown = present && (present.id in ERRANDS || present.id === ROYAL_CHEST) && present.parcels.length === VESSELS.length && present.parcels.every(({ id }) => id in PRESENTS);
    Object.assign(this, { tools, guestDays, moment, seen: new Set(seen), thanked: new Set(thanked), present: isKnown ? present : null, supper: this.supper ?? supper });
    this.isWaiting = true;
  }
}

// ---- something new in the castle
const CARD_SIZE = { width: 44, height: 34 };

function drawCardOf(fact) {
  const picture = drawKeepsakeCard(fact);
  const layer = new PixelLayer(CARD_SIZE.width + 2, CARD_SIZE.height + 2);
  layer.rect(0, 0, layer.width, layer.height, PALETTE.plaster[3]);
  drawBeams(layer, { x: layer.width / 2, y: layer.height / 2 }, 1, 0.2, [PALETTE.gold[4], PALETTE.plaster[4]]);
  if (picture) layer.stamp(picture, 1 + Math.floor((CARD_SIZE.width - picture.width) / 2), 1 + Math.floor((CARD_SIZE.height - picture.height) / 2));
  layer.context.strokeStyle = OUTLINE;
  layer.context.strokeRect(0.5, 0.5, layer.width - 1, layer.height - 1);
  return layer;
}

class KeepsakeCard extends GiftWindow {
  constructor(stage) {
    super(stage, 'new-thing');
  }

  present(fact) {
    const { name, about, gift, extra } = KEEPSAKE_GIFTS[fact];
    const goods = Object.entries(gift).map(([key, difference]) => ({ key, difference }));
    const extras = extra ? `<span class="good is-gain">${iconPicture(extra)}<b>+1</b></span>` : '';
    this.body.innerHTML = `${pictureOf(drawCardOf(fact))}<div class="unpacked"><p class="gift-name"></p><p class="gift-line"></p><p class="goods-list">${goodsList(goods)}${extras}<i>${MORNING_WISH}, from tomorrow on</i></p></div>`;
    this.body.querySelector('.gift-name').textContent = name;
    this.body.querySelector('.gift-line').textContent = about;
    const button = this.buildButton('How nice!');
    button.addEventListener('click', () => this.leave());
    this.body.append(button);
    this.show('New in your castle');
    button.focus();
    sound.play('fanfare', { volume: 0.4 });
    sound.play('shimmer', { volume: 0.4, delay: 0.3 });
  }

  escape() {
    this.leave();
  }
}
