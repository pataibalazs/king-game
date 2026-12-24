// The page of the admin panel that chooses who comes next: a search field, everybody by name, and the visits of one guest.
class PanelGuests {
  constructor(panel) {
    this.panel = panel;
    this.query = '';
    this.openId = null;
    const { guests } = panel.kingdom;
    this.guests = [...guests.values()].sort((one, other) => one.name.localeCompare(other.name));
  }

  build() {
    const { kingdom } = this.panel;
    const { name, words } = kingdom.nextRequest;
    const isTomorrow = kingdom.dayOfPlace(kingdom.nextPlace) > kingdom.game.day;
    const next = panelElement('p', 'panel-next');
    const when = isTomorrow ? 'First tomorrow: ' : 'Next in the hall: ';
    const field = panelElement('input', 'panel-field panel-search');
    next.append(when, panelElement('b', '', `${name}: `), `\u201c${words}\u201d`);
    next.setAttribute('role', 'status');
    this.list = panelElement('div', 'panel-guests');
    field.type = 'search';
    field.placeholder = 'Find a guest';
    field.setAttribute('aria-label', 'Find a guest');
    field.dataset.key = 'search';
    field.value = this.query;
    field.addEventListener('input', () => {
      this.query = field.value;
      this.showList();
    });
    this.showList();
    const note = 'The guest comes instead of the one who waits there now, so the day stays as long as it is. A guest who begins again with an earlier visit loses what the later ones brought.';
    const hint = panelElement('p', 'panel-hint', note);
    if (!isTomorrow) return [next, field, hint, this.list];
    const warning = panelElement('p', 'panel-hint panel-warning', 'In debt or unrest, the tax collector or the angry villagers may go first.');
    return [next, warning, field, hint, this.list];
  }

  get found() {
    const wanted = this.query.trim().toLowerCase();
    return this.guests.filter(({ name }) => name.toLowerCase().includes(wanted));
  }

  showList() {
    const rows = this.found.map((guest) => this.buildGuest(guest));
    const nobody = panelElement('p', 'panel-hint', 'Nobody has such a name.');
    this.list.replaceChildren(...(rows.length > 0 ? rows : [nobody]));
  }

  buildGuest(guest) {
    const { id, name, visits } = guest;
    const { kingdom } = this.panel;
    const isOpen = this.openId === id;
    const row = panelElement('div', isOpen ? 'panel-guest is-open' : 'panel-guest');
    const count = visits.length === 1 ? '1 visit' : `${visits.length} visits`;
    const button = panelButton(`guest-${id}`, '', () => this.toggle(id), 'panel-guest-name');
    button.setAttribute('aria-expanded', String(isOpen));
    button.append(panelElement('b', 'panel-name', name), panelElement('span', 'panel-note', count));
    row.append(button);
    if (!isOpen) return row;
    const picture = faceCanvas(guest, true);
    const list = panelElement('div', 'panel-visits');
    const nextIndex = kingdom.planner.visitIndexOf(id);
    list.append(...visits.map((visit, i) => this.buildVisit(guest, i, i === nextIndex)));
    const open = panelElement('div', 'panel-guest-more');
    open.append(panelPicture(picture), list);
    row.append(open);
    return row;
  }

  buildVisit({ id, name, visits }, index, isExpected) {
    const { kingdom } = this.panel;
    const { words } = visits[index];
    const reason = kingdom.whyNotNext(id, index);
    const call = () => this.panel.change(() => kingdom.callNext(id, index), `${name} comes next.`);
    const button = panelButton(`visit-${id}-${index}`, '', call, 'panel-visit');
    const title = isExpected ? `Visit ${index + 1}, to be heard next` : `Visit ${index + 1}`;
    button.disabled = reason !== '';
    button.append(panelElement('b', 'panel-name', title), panelElement('span', 'panel-note', words), panelElement('span', 'panel-note is-problem', reason));
    return button;
  }

  toggle(id) {
    this.openId = this.openId === id ? null : id;
    this.panel.showPage();
  }
}
