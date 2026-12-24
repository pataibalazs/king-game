// Puts the page together: who is here, the month that is shown, the buttons and saving.
import { CalendarView } from './calendar-view.js';
import { element, icon } from './elements.js';
import { GuestPicker } from './guest-picker.js';
import { plannableGuests } from './guests.js';
import { PlanBoard } from './plan-board.js';
import { addDays, datesFrom, dateToday, daysBetween, longDate, shortDate } from './plan-dates.js';
import { generatePlan } from './plan-generator.js';
import { createService, DemoService } from './plan-service.js';
import { countVisits } from './plan-summary.js';
import { SummaryView } from './summary-view.js';

const PAGE_DAYS = 30;
const DAYS_BEFORE = 31; // the generator looks back this far; together with the page the 62 days that the server gives at once
const LOCKS_KEY = 'king-game-admin-locks';
const NOTICE_SECONDS = 6;

const byId = (id) => document.getElementById(id);
const newSeed = () => crypto.getRandomValues(new Uint32Array(1))[0];

// Locked days are only a help for whoever plans, so this browser remembers them and not the server.
const locks = {
  read(today) {
    try {
      const dates = JSON.parse(localStorage.getItem(LOCKS_KEY)) ?? [];
      return dates.filter((date) => date >= today);
    } catch {
      return [];
    }
  },
  write(dates) {
    try {
      localStorage.setItem(LOCKS_KEY, JSON.stringify([...dates]));
    } catch {
      // then they last until the page is closed
    }
  },
};

class AdminPage {
  constructor(service) {
    this.service = service;
    this.today = dateToday();
    this.first = this.today; // of the 30 days that are shown
    this.guests = plannableGuests();
    this.mix = { ...GUESTS_A_DAY };
    this.board = new PlanBoard(locks.read(this.today));
    this.isSaving = false;
    const { board, guests, mix } = this;
    this.calendar = new CalendarView(byId('calendar'), { board, guests, mix, actions: this.dayActions() });
    this.picker = new GuestPicker(byId('picker'), { board, guests, actions: this.guestActions() });
    this.summary = new SummaryView(byId('summary'), { board, guests, mix, onDay: (date) => this.goToDay(date) });
    this.prepareButtons();
  }

  get dates() {
    return datesFrom(this.first, PAGE_DAYS);
  }

  // ---- what the buttons do
  dayActions() {
    const { board } = this;
    return {
      roll: (date) => this.roll([date]),
      clear: (date) => this.change({ [date]: [] }),
      lock: (date) => {
        board.toggleLock(date);
        locks.write(board.locked);
        this.show();
        this.focusButton(date, 'lock');
      },
      open: (date, index) => this.picker.open(date, index, countVisits(this.dates, board)),
      add: (date) => this.picker.open(date, null, countVisits(this.dates, board)),
      move: (date, from, to) => {
        board.move(date, from, to);
        this.show();
      },
    };
  }

  guestActions() {
    const { board } = this;
    const andShow = (act) => (...details) => {
      act(...details);
      this.show();
    };
    return {
      choose: andShow((date, index, id) => (index === null ? board.add(date, id) : board.swap(date, index, id))),
      move: andShow((date, from, to) => board.move(date, from, to)),
      remove: andShow((date, index) => board.remove(date, index)),
    };
  }

  prepareButtons() {
    byId('earlier').append(icon('left'));
    byId('later').append(icon('right'));
    byId('undo').prepend(icon('undo'));
    byId('roll-all').prepend(icon('dice'));
    byId('earlier').addEventListener('click', () => this.goTo(addDays(this.first, -PAGE_DAYS)));
    byId('later').addEventListener('click', () => this.goTo(addDays(this.first, PAGE_DAYS)));
    byId('to-today').addEventListener('click', () => this.goTo(this.today));
    byId('roll-all').addEventListener('click', () => this.rollMonth(() => true));
    byId('roll-empty').addEventListener('click', () => this.rollMonth((date) => this.board.isEmpty(date)));
    byId('undo').addEventListener('click', () => this.undo());
    byId('save').addEventListener('click', () => this.save());
    window.addEventListener('beforeunload', (event) => {
      if (this.board.changedDates.length === 0) return;
      event.preventDefault();
      event.returnValue = ''; // older browsers
    });
  }

  rollMonth(isWanted) {
    const open = this.dates.filter((date) => date >= this.today && !this.board.isLocked(date));
    const dates = open.filter(isWanted);
    if (dates.length === 0) {
      this.say('Nincs mit sorsolni: minden nap kész vagy zárva van.');
      return;
    }
    this.roll(dates);
    this.say(`${dates.length} nap vendégeit kisorsoltuk. Ha nem tetszik: Visszavonás.`);
  }

  roll(dates) {
    const { guests, mix, board } = this;
    const plan = generatePlan({ guests, mix, days: board.days, dates, seed: newSeed() });
    this.change(plan);
    if (dates.length === 1) this.focusButton(dates[0], 'roll');
  }

  change(days) {
    this.board.change(days);
    this.show();
  }

  undo() {
    const dates = this.board.undo();
    this.show();
    const [date] = dates;
    const isSeen = dates.some((changed) => this.dates.includes(changed));
    if (!isSeen && date) this.say(`Visszavonva: ${longDate(date)}. Ez a nap most nem látszik.`);
  }

  async save() {
    const { board, service } = this;
    if (this.isSaving) return;
    this.isSaving = true;
    this.showSaving();
    try {
      await service.save(board.toSave, (saved) => board.markSaved(saved));
      this.say('Elmentve. A játékosok ezt kapják.');
    } catch (error) {
      this.say(sentenceFor(error), true);
    }
    this.isSaving = false;
    this.show();
  }

  // ---- what is seen
  // Only days that have come from the server are shown, so nothing is overwritten that nobody has seen.
  async goTo(first) {
    const from = addDays(first, -DAYS_BEFORE);
    const to = addDays(first, PAGE_DAYS);
    this.setBusy(true);
    try {
      const days = await this.service.load(from, to);
      const complete = Object.fromEntries(datesFrom(from, daysBetween(from, to) + 1).map((date) => [date, days[date] ?? []]));
      this.board.receive(complete);
      this.first = first;
      this.show();
      return true;
    } catch (error) {
      this.say(sentenceFor(error), true);
      return false;
    } finally {
      this.setBusy(false);
    }
  }

  setBusy(isBusy) {
    byId('earlier').disabled = isBusy;
    byId('later').disabled = isBusy;
  }

  show() {
    const { dates, today } = this;
    const lastDate = dates.at(-1);
    const isAllPast = lastDate < today;
    this.calendar.show(dates, today);
    this.summary.show(dates);
    byId('period').textContent = `${shortDate(dates[0])} – ${shortDate(lastDate)}`;
    byId('to-today').disabled = this.first === today;
    byId('roll-all').disabled = isAllPast;
    byId('roll-empty').disabled = isAllPast;
    byId('undo').disabled = !this.board.canUndo;
    const isNothingPlanned = !isAllPast && dates.every((date) => this.board.isEmpty(date));
    byId('roll-all').classList.toggle('is-main', isNothingPlanned); // the first thing to do
    this.showSaving();
  }

  showSaving() {
    const count = this.board.changedDates.length;
    const isWaiting = count > 0 && !this.isSaving;
    byId('saving').classList.toggle('is-waiting', isWaiting);
    byId('save').disabled = !isWaiting;
    byId('save').textContent = this.isSaving ? 'Mentés…' : 'Mentés';
    byId('save-state').textContent = count > 0 ? `${count} nap nincs elmentve` : 'Minden el van mentve';
  }

  say(text, isProblem = false) {
    const notice = byId('notice');
    clearTimeout(this.noticeTimer);
    notice.textContent = text;
    notice.classList.toggle('is-problem', isProblem);
    notice.hidden = false;
    if (!isProblem) this.noticeTimer = setTimeout(() => { notice.hidden = true; }, NOTICE_SECONDS * 1000);
  }

  // The cards are built anew after every change, so the button that was used gets the focus back.
  focusButton(date, action) {
    const button = this.calendar.root.querySelector(`[data-date="${date}"] [data-action="${action}"]`);
    button?.focus({ preventScroll: true });
  }

  goToDay(date) {
    const card = this.calendar.root.querySelector(`[data-date="${date}"]`);
    card.scrollIntoView({ block: 'center', behavior: 'smooth' });
    card.classList.add('is-found');
    setTimeout(() => card.classList.remove('is-found'), 1600);
  }
}

function sentenceFor({ status }) {
  if (status === 401) return 'Közben kiléptél. Lépj be újra egy másik lapon, aztán próbáld meg még egyszer. Itt minden megmarad.';
  if (status === 403) return 'Ezzel a fiókkal nem lehet szerkeszteni.';
  return 'Most nem érjük el a szervert. Itt minden megmarad, próbáld meg újra egy kicsit később.';
}

// ---- the gate: only an admin sees the calendar. The server checks this again for every request.
function showGate(title, text, button = null) {
  byId('gate').replaceChildren(...[element('h2', { text: title }), element('p', { text }), button].filter(Boolean));
}

const linkButton = (text, href) => element('a', { className: 'button is-main', text, href });
const againButton = () => element('button', { type: 'button', className: 'button is-main', text: 'Újra', onClick: () => location.reload() });

async function logOut() {
  await fetch('/api/auth/logout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' });
  location.reload();
}

async function openPage() {
  const service = createService();
  byId('demo-note').hidden = !(service instanceof DemoService);
  let me;
  try {
    me = await service.me();
  } catch {
    showGate('Most nem érjük el a szervert', 'Próbáld meg újra egy kicsit később.', againButton());
    return;
  }
  const { loginReady, user } = me;
  if (!user && !loginReady) {
    showGate('A belépés még nincs bekapcsolva', 'A szerveren be kell állítani a Google-belépést, utána itt lehet belépni.');
    return;
  }
  if (!user) {
    showGate('Lépj be a szerkesztéshez', 'A naptárt csak az látja, akinek engedélye van hozzá.', linkButton('Belépés Google-fiókkal', '/api/auth/google?from=admin'));
    return;
  }
  if (!user.isAdmin) {
    const button = element('button', { type: 'button', className: 'button is-main', text: 'Kilépés, másik fiók', onClick: logOut });
    showGate('Ez a fiók nem szerkesztheti a naptárt', `${user.name} néven vagy belépve. Játszani ugyanúgy tudsz, de a naptárhoz másik fiók kell.`, button);
    return;
  }
  byId('user').textContent = user.name;
  const page = new AdminPage(service);
  const isLoaded = await page.goTo(page.today);
  if (!isLoaded) {
    showGate('Nem sikerült betölteni a naptárt', 'Próbáld meg újra egy kicsit később.', againButton());
    return;
  }
  byId('gate').hidden = true;
  byId('workshop').hidden = false;
}

openPage();
