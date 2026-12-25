// Everybody who can be planned, with the words the page has for them.
export const GUEST_GROUPS = { village: 'Falu', court: 'Udvar', crafts: 'Mesteremberek', animals: 'Állatok', special: 'Különlegesek' };
export const ROLE_NAMES = { villager: 'falusi', funny: 'vicces', trade: 'döntős', lasting: 'maradandó' };
export const GUEST_CHANCES = { often: 'Gyakori', sometimes: 'Néha jön', rarely: 'Ritka', veryRarely: 'Nagyon ritka', soon: 'Amint jöhet' };

// The first eight have no group of their own in the game.
function groupOf({ group, rank }) {
  if (group in GUEST_GROUPS) return group;
  return rank ? 'court' : 'village';
}

export function plannableGuests() {
  const { guests } = new GuestBook();
  const needs = typeof GUEST_NEEDS === 'undefined' ? {} : GUEST_NEEDS; // who only comes when something has happened
  const ofToday = [...guests.values()].filter(({ comesToCourt }) => comesToCourt);
  const entries = ofToday.map((guest) => {
    const isAnimal = guest.isAnimal;
    const settings = { ...guest, group: groupOf(guest), isAnimal, needs: needs[guest.id] };
    return [guest.id, settings];
  });
  return new Map(entries);
}

// The words for a guest's role, also for one who adds something big.
export function roleText({ role, size }) {
  return size === 'big' ? `nagy ${ROLE_NAMES[role]}` : ROLE_NAMES[role];
}

// Without accents and capitals, for searching.
export const plainText = (text) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
