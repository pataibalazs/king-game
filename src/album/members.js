// Everybody who has a page in the book of faces: the first eight and the cast. Only their ids, names and groups count
// here, so whatever else changes about a guest, the book stays the same.
const ALBUM_GROUPS = {
  village: { title: 'Villagers' },
  court: { title: 'Court' },
  crafts: { title: 'Crafts' },
  animals: { title: 'Animals' },
  special: { title: 'Curious ones' },
};
const RARE_GUESTS = ['paloma-daub', 'goldie-the-wish-fish', 'azura-of-the-woods', 'black-shape'];

// The first eight have no group of their own.
function albumGroupOf({ group, rank }) {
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
