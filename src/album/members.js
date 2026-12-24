// Everybody who has a page in the book of faces: the first eight and the cast. Only their ids, names and groups count
// here, so whatever else changes about a guest, the book stays the same.
const ALBUM_GROUPS = {
  village: { title: 'Villagers' },
  court: { title: 'Court' },
  crafts: { title: 'Crafts' },
  animals: { title: 'Animals' },
  special: { title: 'Curious ones' },
  far: { title: 'From far away' }, // those of src/guests/
};
const RARE_GUESTS = ['paloma-daub', 'goldie-the-wish-fish', 'azura-of-the-woods', 'black-shape'];

// The first eight have no group of their own, and those who came later have one page together.
function albumGroupOf({ id, group, rank }) {
  if (LATER_GUESTS.has(id)) return 'far';
  if (group in ALBUM_GROUPS) return group;
  if (group !== 'today') return 'special';
  return rank ? 'court' : 'village';
}

function albumMembers() {
  const everybody = [...TODAYS_PEOPLE, ...CAST];
  return everybody.map((guest) => {
    const { id, name, rank, look } = guest;
    const group = albumGroupOf(guest);
    return { id, name, rank, look, group };
  });
}
