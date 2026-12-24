// The window for one place of a day: another guest from the pictures, an earlier or later turn, or nobody.
import { element } from './elements.js';
import { guestImage } from './guest-pictures.js';
import { GUEST_CHANCES, GUEST_GROUPS, GUEST_TYPES, plainText } from './guests.js';
import { addDays, longDate } from './plan-dates.js';

const ALL = 'all';

export class GuestPicker {
  // actions: { choose(date, index, id), move(date, from, to), remove(date, index) }; index is null for one guest more
  constructor(dialog, { board, guests, actions }) {
    Object.assign(this, { dialog, board, guests, actions });
    this.place = null; // { date, index }
    this.filter = { text: '', group: ALL, type: ALL, chance: ALL };
    this.visits = new Map(); // how often everybody comes this month
    this.build();
  }

  build() {
    this.title = element('h2', { id: 'picker-title' });
    this.current = element('div', { className: 'current' });
    this.search = element('input', { type: 'search', placeholder: 'Keresés név szerint', 'aria-label': 'Keresés név szerint', autocomplete: 'off' });
    this.groups = element('div', { className: 'chips', role: 'group', 'aria-label': 'Honnan jön' });
    this.type = this.select('Minden fajta', GUEST_TYPES, 'type');
    this.chance = this.select('Bármilyen ritka', GUEST_CHANCES, 'chance');
    this.cards = element('div', { className: 'cards' });
    this.nobody = element('p', { className: 'nobody', text: 'Nincs ilyen vendég. Próbálj kevesebb szűrőt.' });
    const close = element('button', { type: 'button', className: 'button', text: 'Bezárás', onClick: () => this.dialog.close() });
    const head = element('header', { className: 'picker-head' }, [this.title, close]);
    const filters = element('div', { className: 'filters' }, [this.search, this.type, this.chance, this.groups]);
    this.list = element('div', { className: 'card-list' }, [this.nobody, this.cards]);
    this.dialog.replaceChildren(head, this.current, filters, this.list);
    this.search.addEventListener('input', () => this.narrow({ text: this.search.value }));
    this.dialog.addEventListener('click', (event) => {
      const isBackdrop = event.target === this.dialog;
      if (isBackdrop) this.dialog.close();
    });
  }

  select(everything, choices, key) {
    const options = [element('option', { value: ALL, text: everything })];
    Object.entries(choices).forEach(([value, text]) => options.push(element('option', { value, text })));
    const select = element('select', { 'aria-label': everything }, options);
    select.addEventListener('change', () => this.narrow({ [key]: select.value }));
    return select;
  }

  open(date, index, visits) {
    this.place = { date, index };
    this.visits = visits;
    this.filter = { text: '', group: ALL, type: ALL, chance: ALL };
    this.search.value = '';
    this.type.value = ALL;
    this.chance.value = ALL;
    this.show();
    this.dialog.showModal();
    this.list.scrollTop = 0;
    const isTouch = window.matchMedia('(pointer: coarse)').matches; // there the keyboard would hide the pictures
    if (!isTouch) this.search.focus();
  }

  narrow(change) {
    Object.assign(this.filter, change);
    this.list.scrollTop = 0;
    this.showChips();
    this.showCards();
  }

  show() {
    const { date, index } = this.place;
    const isNew = index === null;
    this.title.textContent = isNew ? `Új vendég: ${longDate(date)}` : longDate(date);
    this.showCurrent();
    this.showChips();
    this.showCards();
  }

  showCurrent() {
    const { date, index } = this.place;
    this.current.hidden = index === null;
    if (index === null) return;
    const ids = this.board.guestsOn(date);
    const id = ids[index];
    const guest = this.guests.get(id);
    const step = (to) => {
      this.actions.move(date, index, to);
      this.place = { date, index: to };
      this.showCurrent();
    };
    const remove = () => {
      this.actions.remove(date, index);
      this.dialog.close();
    };
    const picture = guest && guestImage(guest);
    const words = element('p', {}, [
      element('b', { text: guest?.name ?? id }),
      element('span', { text: `${index + 1}. vendég a napon. Válassz helyette mást, vagy:` }),
    ]);
    const buttons = element('div', { className: 'current-buttons' }, [
      element('button', { type: 'button', className: 'button', text: 'Előbbre', disabled: index === 0, data: { action: 'earlier' }, onClick: () => step(index - 1) }),
      element('button', { type: 'button', className: 'button', text: 'Hátrébb', disabled: index === ids.length - 1, data: { action: 'later' }, onClick: () => step(index + 1) }),
      element('button', { type: 'button', className: 'button', text: 'Kivétel', data: { action: 'remove' }, onClick: remove }),
    ]);
    this.current.replaceChildren(...[picture, words, buttons].filter(Boolean));
  }

  showChips() {
    const choices = { [ALL]: 'Mindenki', ...GUEST_GROUPS };
    const chips = Object.entries(choices).map(([group, text]) => {
      const isChosen = this.filter.group === group;
      return element('button', { type: 'button', className: 'chip', text, 'aria-pressed': String(isChosen), data: { group }, onClick: () => this.narrow({ group }) });
    });
    this.groups.replaceChildren(...chips);
  }

  isWanted(guest) {
    const { text, group, type, chance } = this.filter;
    const wantedText = plainText(text.trim());
    const isNamed = plainText(guest.name).includes(wantedText);
    const isInGroup = group === ALL || guest.group === group;
    const isOfType = type === ALL || guest.type === type;
    const isAsRare = chance === ALL || guest.chance === chance;
    return isNamed && isInGroup && isOfType && isAsRare;
  }

  showCards() {
    const wanted = [...this.guests.values()].filter((guest) => this.isWanted(guest));
    wanted.sort((one, other) => one.name.localeCompare(other.name));
    const cards = wanted.map((guest) => this.card(guest));
    this.cards.replaceChildren(...cards);
    this.nobody.hidden = cards.length > 0;
  }

  card(guest) {
    const { date, index } = this.place;
    const { id, name, type, chance } = guest;
    const isHere = this.board.guestsOn(date).includes(id);
    const choose = () => {
      this.actions.choose(date, index, id);
      this.dialog.close();
    };
    return element('button', { type: 'button', className: 'card', disabled: isHere, data: { id }, onClick: choose }, [
      guestImage(guest),
      element('b', { text: name }),
      element('span', { text: `${GUEST_TYPES[type]}, ${GUEST_CHANCES[chance].toLowerCase()}` }),
      element('span', { className: 'when', text: this.visitText(id, isHere) }),
    ]);
  }

  visitText(id, isHere) {
    const { date } = this.place;
    const count = this.visits.get(id) ?? 0;
    if (isHere) return 'Már jön ezen a napon';
    if (this.board.guestsOn(addDays(date, -1)).includes(id)) return 'Előző nap is jön';
    if (this.board.guestsOn(addDays(date, 1)).includes(id)) return 'Másnap is jön';
    return count > 0 ? `A hónapban ${count}×` : 'Még nem jön';
  }
}
