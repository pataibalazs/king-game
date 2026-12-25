// The admin panel: a window in the look of the book of faces. account.js loads it for admins only, but it could not do any
// harm to others: it knows nothing but the kingdom of this browser, see kingdom.js.
const PANEL_STYLE = 'panel.css';
const PANEL_GOODS_STEPS = [10, 100, 1000];
const PANEL_DAY_STEPS = [1, 7];
const PANEL_SURE = { from: 400, to: 6000 }; // milliseconds in which the second tap counts

class AdminPanel {
  static async open() {
    AdminPanel.only ??= new AdminPanel();
    await AdminPanel.only.show();
  }

  constructor() {
    this.kingdom = new PanelKingdom({ game, places, fleet, audience, stockBar });
    this.guests = new PanelGuests(this);
    this.pages = {
      kingdom: { title: 'Kingdom', build: () => this.buildKingdom() },
      guests: { title: 'Next guest', build: () => this.guests.build() },
      places: { title: 'Places', build: () => this.buildPlaces() },
      lasting: { title: 'Lasting things', build: () => this.buildLasting() },
      gifts: { title: 'Gifts', build: () => this.buildGifts() },
      faces: { title: 'Faces, seals', build: () => this.buildFaces() },
    };
    this.page = 'kingdom';
    this.askedAt = 0; // when "Put everything back" was tapped for the first time
    this.buildWindow();
  }

  // ---- the window
  loadStyle() {
    return new Promise((resolve, reject) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = PANEL_STYLE;
      link.addEventListener('load', resolve);
      link.addEventListener('error', () => {
        link.remove();
        reject(new Error('no style'));
      });
      document.head.append(link);
    });
  }

  buildWindow() {
    const dialog = panelElement('dialog', 'wardrobe album admin-panel');
    const top = panelElement('header', 'wardrobe-top album-top');
    const title = panelElement('h2', '', 'Admin panel');
    const closeButton = panelElement('button', 'answer');
    const tabs = panelElement('nav', 'album-tabs');
    this.dialog = dialog;
    this.pageElement = panelElement('div', 'album-page panel-page');
    this.foot = panelElement('footer', 'panel-foot');
    this.status = panelElement('p', 'panel-status');
    this.backButton = panelButton('back', '', () => this.askToPutBack());
    this.status.setAttribute('role', 'status');
    this.foot.append(this.status, this.backButton);
    title.id = 'panel-title';
    dialog.setAttribute('aria-labelledby', title.id);
    closeButton.type = 'button';
    closeButton.id = 'panel-close';
    closeButton.append(panelElement('span', 'face', 'Close'));
    closeButton.addEventListener('click', () => dialog.close());
    this.tabs = Object.entries(this.pages).map(([name, page]) => this.buildTab(name, page));
    tabs.append(...this.tabs);
    top.append(title, closeButton);
    dialog.append(top, tabs, this.foot, this.pageElement);
    dialog.addEventListener('close', () => this.putAway());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close(); // a tap on the dark area around the window
    });
    document.querySelector('.stage').append(dialog);
  }

  buildTab(name, { title }) {
    const button = panelButton(`tab-${name}`, '', () => this.turnTo(name), 'album-tab');
    button.dataset.panelPage = name;
    button.append(panelElement('span', 'album-tab-name', title));
    return button;
  }

  async show() {
    if (this.dialog.open) return;
    if (!this.hasStyle) await this.loadStyle();
    this.hasStyle = true;
    this.say('');
    this.showPage();
    this.dialog.showModal();
    this.pageElement.scrollTop = 0;
    this.tabs.find(({ dataset }) => dataset.panelPage === this.page).focus({ focusVisible: false });
    sound.play('panel');
  }

  putAway() {
    this.kingdom.showChanges();
    sound.play('button');
  }

  turnTo(name) {
    this.page = name;
    this.say('');
    this.showPage();
    this.pageElement.scrollTop = 0;
    sound.play('button-in');
  }

  // Writes the open page again. The place in the list and the focus stay.
  showPage() {
    const { scrollTop } = this.pageElement;
    const focusedKey = document.activeElement?.dataset.key;
    const controls = this.pages[this.page].build();
    this.pageElement.dataset.panel = this.page;
    this.pageElement.replaceChildren(...controls);
    this.pageElement.scrollTop = scrollTop;
    this.tabs.forEach((tab) => {
      const isOpen = tab.dataset.panelPage === this.page;
      if (isOpen) tab.setAttribute('aria-current', 'page');
      else tab.removeAttribute('aria-current');
    });
    this.showWayBack();
    const focused = focusedKey && [...this.pageElement.querySelectorAll('[data-key]')].find(({ dataset }) => dataset.key === focusedKey);
    if (focused) focused.focus({ preventScroll: true });
  }

  // ---- changing something
  change(run, words = '') {
    try {
      this.kingdom.change(run);
      this.say(words);
    } catch (problem) {
      console.error(problem);
      this.say('That did not work.');
    }
    this.showPage();
    sound.play('button');
  }

  say(words) {
    this.words = words;
  }

  // ---- the way back
  showWayBack() {
    const { copy } = this.kingdom;
    const isMarked = kingdomSave.panelChanges > 0;
    const story = isMarked ? 'The copy from before is gone, because its tab was closed.' : 'Nothing is changed yet.';
    this.askedAt = 0;
    this.status.textContent = this.words || (copy ? 'Changed with the panel.' : story);
    this.backButton.hidden = !copy;
    this.backButton.textContent = 'Put everything back';
    if (copy) this.backButton.title = `Back to day ${copy.day}, as it was before the first change`;
  }

  // What was played since then goes too, so it takes two taps.
  askToPutBack() {
    const { copy } = this.kingdom;
    const since = performance.now() - this.askedAt;
    const isSecondTap = this.askedAt > 0 && since < PANEL_SURE.to;
    if (isSecondTap && since < PANEL_SURE.from) return; // a double tap is only one
    if (isSecondTap) {
      this.kingdom.putBack();
      return;
    }
    this.askedAt = performance.now();
    this.status.textContent = `Back to day ${copy.day}. What you played since then goes too.`;
    this.backButton.textContent = 'Yes, put it back';
  }

  // ---- the pages
  buildKingdom() {
    const { kingdom } = this;
    const goodsRows = STOCK_ITEMS.map((item) => this.goodRow(item));
    const dayRow = panelAmount({
      key: 'day', title: 'Day', amount: game.day, steps: PANEL_DAY_STEPS, limits: { least: 1, most: PANEL_LIMITS.day },
      onSet: (day) => this.change(() => kingdom.setDay(day)),
    });
    return [
      panelSection({ title: 'Goods', note: 'The hall and the village grow with them in the morning.' }, goodsRows),
      panelSection({ title: 'Day', note: 'The guests who are planned move along with it.' }, [dayRow]),
    ];
  }

  goodRow({ key, label }) {
    const amounts = stockBar.amounts();
    const limits = panelLimitsOf(key);
    const note = key === 'happiness' ? `From ${limits.least} to ${limits.most}. ${HAPPINESS_RULES.average} is average.` : '';
    return panelAmount({
      key, title: label, note, icon: key, amount: amounts[key], steps: PANEL_GOODS_STEPS, limits,
      onSet: (amount) => this.change(() => this.kingdom.setGood(key, amount)),
    });
  }

  switchAll(things, isOn) {
    this.change(() => things.forEach((thing) => this.kingdom.switchThing(thing, isOn)));
  }

  thingSwitch(thing, source = null) {
    const { kingdom } = this;
    const { guest, visit, title } = thing;
    const { name } = kingdom.guests.get(guest);
    return panelSwitch({
      key: `${guest}-${visit}`, title, note: name, source, isOn: kingdom.hasThing(thing),
      onChange: (isOn) => this.change(() => kingdom.switchThing(thing, isOn)),
    });
  }

  buildLasting() {
    const hint = panelElement('p', 'panel-hint', 'Things of the same guest come one after the other: a later one brings the earlier ones along. Animals take turns, so not all of them are seen on every day.');
    const sections = Object.entries(PANEL_LASTING).map(([title, things]) => {
      const switches = things.map((thing) => this.thingSwitch(thing));
      return panelSection({ key: title, title, onAll: (isOn) => this.switchAll(things, isOn) }, switches);
    });
    return [hint, ...sections];
  }

  buildGifts() {
    const switches = TROPHY_GIFTS.map((gift) => {
      const isFound = this.kingdom.hasThing(gift);
      const { canvas } = trophyLayer(gift, isFound);
      return this.thingSwitch(gift, canvas);
    });
    const note = 'A gift belongs to one yes of its guest, so what else that yes brings comes along.';
    return [panelSection({ key: 'gifts', title: 'On the shelves', note, onAll: (isOn) => this.switchAll(TROPHY_GIFTS, isOn) }, switches)];
  }

  // ---- places and the harbour
  placeSwitch({ effect, title }) {
    const { kingdom } = this;
    const { guest } = kingdom.giverOf(effect);
    const { name } = kingdom.guests.get(guest);
    const reason = kingdom.whyPlaceStays(effect);
    const isSaidAbove = HARBOUR_EFFECTS.includes(effect) && places.now === 'harbour';
    return panelSwitch({
      key: effect, title, note: isSaidAbove ? name : reason || name, isOn: kingdom.isOpen(effect), isResting: reason !== '',
      onChange: (isOn) => this.change(() => kingdom.switchPlace(effect, isOn)),
    });
  }

  // The harbour comes first, so what needs it can follow.
  switchPlaces(list, isOn) {
    const { kingdom } = this;
    const free = () => list.filter(({ effect }) => kingdom.whyPlaceStays(effect) === '');
    this.change(() => free().forEach(({ effect }) => kingdom.switchPlace(effect, isOn)));
  }

  buildPlaces() {
    const { kingdom } = this;
    const isInHarbour = places.now === 'harbour';
    const reason = isInHarbour ? 'You are in the harbour now. Go back to the throne room first.' : '';
    const rooms = PANEL_PLACES.map((place) => this.placeSwitch(place));
    const trophies = panelSwitch({ key: 'trophies', title: 'Trophy room', isOn: true, note: 'It is always open.', isResting: true, onChange: () => {} });
    const buildings = PANEL_HARBOUR.map((building) => this.placeSwitch(building));
    const master = panelSwitch({
      key: 'master', title: 'Harbour master', note: 'He carries the gold to the castle', isOn: fleet.hasMaster, isResting: isInHarbour,
      onChange: (isOn) => this.change(() => { fleet.hasMaster = isOn; }),
    });
    const shipNumbers = SHIP_KINDS.map((_, i) => i + 1);
    const { name: lastShip } = fleet.ships.at(-1)?.kind ?? {};
    const ships = panelChoice({
      key: 'ships', title: 'Ships', note: `With the ${lastShip}`, numbers: shipNumbers, chosen: fleet.ships.length, isResting: isInHarbour,
      onChoose: (count) => this.change(() => kingdom.setShips(count)),
    });
    const upgrades = Object.entries(PANEL_UPGRADES).map(([name, title]) => this.upgradeChoice(name, title, isInHarbour));
    return [
      panelSection({ key: 'places', title: 'On the map', onAll: (isOn) => this.switchPlaces(PANEL_PLACES, isOn) }, [...rooms, trophies]),
      panelSection({ key: 'harbour', title: 'In the harbour', onAll: (isOn) => this.switchHarbour(isOn), reason }, [...buildings, master, ships, ...upgrades]),
    ];
  }

  upgradeChoice(name, title, isResting) {
    const { most } = UPGRADES[name];
    const numbers = Array.from({ length: most + 1 }, (_, level) => level);
    return panelChoice({
      key: name, title, numbers, chosen: fleet.levels[name], isResting,
      onChoose: (level) => this.change(() => this.kingdom.setUpgrade(name, level)),
    });
  }

  switchHarbour(isOn) {
    const { kingdom } = this;
    this.change(() => {
      if (kingdom.isOpen('pier')) PANEL_HARBOUR.forEach(({ effect }) => kingdom.switchPlace(effect, isOn));
      kingdom.setShips(isOn ? SHIP_KINDS.length : 1);
      Object.keys(PANEL_UPGRADES).forEach((name) => kingdom.setUpgrade(name, isOn ? UPGRADES[name].most : 0));
      fleet.hasMaster = isOn;
    });
  }

  // ---- the book of faces
  buildFaces() {
    const { kingdom } = this;
    const groups = Object.entries(ALBUM_GROUPS).map(([group, { title }]) => {
      const members = album.membersOf(group);
      const switches = members.map((member) => this.faceSwitch(member));
      const onAll = (isOn) => this.change(() => members.forEach(({ id }) => kingdom.setFace(id, isOn)));
      return panelSection({ key: group, title, onAll }, switches);
    });
    const onAllSeals = (isOn) => this.change(() => this.changeableSeals().forEach(({ id }) => kingdom.setSeal(id, isOn)));
    const seals = panelSection({ key: 'seals', title: 'Royal seals', note: 'The faces below bring some of them along.', onAll: onAllSeals }, ROYAL_SEALS.map((seal) => this.sealSwitch(seal)));
    return [seals, ...groups];
  }

  faceSwitch(member) {
    const { id, name } = member;
    const isMet = album.faceOf(id) !== null;
    return panelSwitch({
      key: `face-${id}`, title: name, source: faceCanvas(member, isMet), isOn: isMet,
      onChange: (isOn) => this.change(() => this.kingdom.setFace(id, isOn)),
    });
  }

  changeableSeals() {
    return ROYAL_SEALS.filter(({ id }) => !this.kingdom.isSealEarned(id));
  }

  sealSwitch(seal) {
    const { id, title } = seal;
    const isGiven = album.sealOf(id) !== null;
    const isResting = isGiven && this.kingdom.isSealEarned(id);
    const note = isResting ? 'Earned, so it would come back by itself.' : '';
    return panelSwitch({
      key: `seal-${id}`, title, source: sealCanvas(seal, isGiven), isOn: isGiven, note, isResting,
      onChange: (isOn) => this.change(() => this.kingdom.setSeal(id, isOn)),
    });
  }
}
