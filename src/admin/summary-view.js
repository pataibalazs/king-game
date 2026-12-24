// Under the month: how often everybody comes, who never does, and the days that look unusual.
import { element } from './elements.js';
import { guestImage } from './guest-pictures.js';
import { longDate } from './plan-dates.js';
import { summaryOf } from './plan-summary.js';

export class SummaryView {
  constructor(root, { board, guests, mix, onDay }) {
    Object.assign(this, { root, board, guests, mix, onDay });
  }

  show(dates) {
    const summary = summaryOf(dates, this.board, this.guests, this.mix);
    const readyCount = dates.length - summary.emptyCount;
    const facts = [
      [readyCount, 'kész nap'], [summary.emptyCount, 'üres nap'], [summary.coming.length, 'vendég jön'],
      [summary.missing.length, 'nem jön'], [summary.unusual.length, 'szokatlan nap'],
    ];
    const factItems = facts.map(([count, text]) => element('li', {}, [element('b', { text: String(count) }), element('span', { text })]));
    const parts = [
      element('h2', { text: 'Összegzés erről a 30 napról' }),
      element('ul', { className: 'facts' }, factItems),
      this.unusualDays(summary),
      summary.coming.length > 0 && this.people('Ki hányszor jön', 'coming', summary.coming, summary.counts),
      summary.missing.length > 0 && this.people('Ki nem jön egyszer sem', 'missing', summary.missing, summary.counts),
    ];
    this.root.replaceChildren(...parts.filter(Boolean));
    return summary;
  }

  unusualDays({ unusual }) {
    if (unusual.length === 0) return element('p', { className: 'quiet', text: 'Minden kész napon 2 hétköznapi és 3 furcsa vendég jön. A 2 történetes vendéget a játék adja hozzá.' });
    const items = unusual.map(({ date, remarks }) => element('li', {}, [
      element('button', { type: 'button', className: 'link', text: longDate(date), onClick: () => this.onDay(date) }),
      element('span', { text: remarks.join(', ') }),
    ]));
    return element('div', { className: 'unusual' }, [element('h3', { text: 'Szokatlan napok' }), element('ul', {}, items)]);
  }

  people(title, name, guests, counts) {
    const items = guests.map((guest) => element('li', {}, [
      guestImage(guest),
      element('span', { text: guest.name }),
      counts.has(guest.id) && element('b', { text: `${counts.get(guest.id)}×` }),
    ]));
    return element('div', { className: `people is-${name}` }, [element('h3', { text: `${title} (${guests.length})` }), element('ul', {}, items)]);
  }
}
