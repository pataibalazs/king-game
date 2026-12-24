// The month: one card for every day, with its guests in the order in which they come.
import { element, icon, iconButton } from './elements.js';
import { guestImage, pictureOf } from './guest-pictures.js';
import { roleText } from './guests.js';
import { MOST_GUESTS } from './plan-board.js';
import { longDate, partsOf, weekdayOf } from './plan-dates.js';
import { remarksOn } from './plan-summary.js';

export class CalendarView {
  // actions: { roll(date), clear(date), lock(date), open(date, index), add(date), move(date, from, to) }
  constructor(root, { board, guests, mix, actions }) {
    Object.assign(this, { root, board, guests, mix, actions });
    this.dragged = null; // { date, index }
  }

  show(dates, today) {
    const [first] = dates;
    const cards = dates.map((date) => this.card(date, today));
    cards[0].style.setProperty('--first-column', weekdayOf(first) + 1);
    this.root.replaceChildren(...cards);
  }

  card(date, today) {
    const { board } = this;
    const isPast = date < today;
    const isLocked = board.isLocked(date);
    const isChanged = board.isChanged(date);
    const states = { 'is-past': isPast, 'is-today': date === today, 'is-locked': isLocked, 'is-changed': isChanged, 'is-empty': board.isEmpty(date) };
    const classes = Object.keys(states).filter((name) => states[name]);
    const isFixed = isPast || isLocked;
    const remarks = remarksOn(date, board, this.guests, this.mix);
    const remarkLines = remarks.map((text) => element('p', { className: 'remark', text }));
    return element('article', { className: ['day', ...classes].join(' '), data: { date }, 'aria-label': longDate(date) }, [
      this.head(date, { today, isPast, isLocked, isChanged }),
      board.isEmpty(date) ? this.emptyDay(date, isFixed) : this.guestList(date, isFixed),
      ...remarkLines,
    ]);
  }

  head(date, { today, isPast, isLocked, isChanged }) {
    const { actions, board } = this;
    const { shortMonth, day, weekday } = partsOf(date);
    const name = element('h2', { className: 'day-name' }, [
      element('b', { text: String(day) }),
      element('span', { text: `${shortMonth} ${weekday}` }),
    ]);
    const marks = element('p', { className: 'marks' }, [
      date === today && element('span', { className: 'mark is-today-mark', text: 'Ma' }),
      isChanged && element('span', { className: 'only-for-readers', text: 'Nincs mentve' }),
    ]);
    const lockTitle = isLocked ? 'Zárva: a sorsolás nem nyúl hozzá. Kattints a feloldáshoz.' : 'Nap lezárása: a sorsolás ne nyúljon hozzá';
    const buttons = isPast ? [] : [
      !isLocked && iconButton('dice', board.isEmpty(date) ? 'Vendégek sorsolása erre a napra' : 'Új vendégek sorsolása erre a napra', () => actions.roll(date), { data: { action: 'roll' } }),
      !isLocked && !board.isEmpty(date) && iconButton('clear', 'Nap kiürítése', () => actions.clear(date), { data: { action: 'clear' } }),
      iconButton(isLocked ? 'locked' : 'open', lockTitle, () => actions.lock(date), { data: { action: 'lock' }, 'aria-pressed': String(isLocked) }),
    ];
    return element('header', { className: 'day-head', title: isChanged ? 'Ez a nap még nincs elmentve' : '' }, [name, marks, element('div', { className: 'day-buttons' }, buttons)]);
  }

  emptyDay(date, isFixed) {
    const text = element('p', { text: 'Üres nap' });
    const add = !isFixed && element('button', { type: 'button', className: 'link', text: 'Vendég hozzáadása', data: { action: 'add' }, onClick: () => this.actions.add(date) });
    return element('div', { className: 'empty' }, [text, add]);
  }

  guestList(date, isFixed) {
    const ids = this.board.guestsOn(date);
    const rows = ids.map((id, index) => this.guestRow(date, id, index, isFixed));
    const hasRoom = !isFixed && ids.length < MOST_GUESTS;
    const add = hasRoom && element('li', { className: 'add' }, [
      element('button', { type: 'button', className: 'add-button', title: 'Még egy vendég', 'aria-label': 'Még egy vendég', data: { action: 'add' }, onClick: () => this.actions.add(date) }, [icon('plus')]),
    ]);
    const heights = ids.filter((id) => this.guests.has(id)).map((id) => pictureOf(this.guests.get(id)).height);
    const list = element('ol', { className: 'guests' }, [...rows, add]);
    list.style.setProperty('--tallest', Math.max(0, ...heights)); // side by side everybody stands on one line
    return list;
  }

  guestRow(date, id, index, isFixed) {
    const guest = this.guests.get(id);
    const words = element('span', { className: 'guest-words' }, [
      element('span', { className: 'guest-name', text: guest?.name ?? id }),
      guest && element('span', { className: 'guest-role', text: roleText(guest) }),
    ]);
    const picture = guest ? guestImage(guest) : element('span', { className: 'picture is-unknown', text: '?' });
    const button = element('button', {
      type: 'button', className: 'guest', disabled: isFixed, title: isFixed ? '' : 'Csere, sorrend vagy kivétel', data: { id },
      onClick: () => this.actions.open(date, index),
    }, [picture, words]);
    const row = element('li', { draggable: isFixed ? 'false' : 'true' }, [button]);
    if (!isFixed) this.makeDraggable(row, date, index);
    return row;
  }

  // Dragging changes the order within a day. On a phone the window of the guest has buttons for it.
  makeDraggable(row, date, index) {
    const isHere = () => this.dragged?.date === date && this.dragged.index !== index;
    row.addEventListener('dragstart', (event) => {
      this.dragged = { date, index };
      event.dataTransfer.effectAllowed = 'move';
      event.dataTransfer.setData('text/plain', '');
      row.classList.add('is-dragged');
    });
    row.addEventListener('dragend', () => {
      this.dragged = null;
      row.classList.remove('is-dragged');
    });
    row.addEventListener('dragover', (event) => {
      if (!isHere()) return;
      event.preventDefault();
      row.classList.add('is-target');
    });
    row.addEventListener('dragleave', () => row.classList.remove('is-target'));
    row.addEventListener('drop', (event) => {
      if (!isHere()) return;
      event.preventDefault();
      this.actions.move(date, this.dragged.index, index);
    });
  }
}
