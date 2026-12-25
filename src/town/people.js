// Three people of the town who have a part in the stories: Theodora, who plans it and holds her plan upside down, the teacher, and
// the man with the hotel for geese. Those who come to build something are in data.js.
{
  Object.assign(HATS, {
    pencilBun(brush, look) {
      const hair = PALETTE[look.hair];
      brush(5, -4, 4, 1, hair[3]);
      brush(4, -3, 6, 2, hair[3]);
      brush(8, -3, 2, 2, hair[2]);
      brush(4, -1, 6, 1, hair[1]);
      [[2, -4], [3, -3], [10, -3], [11, -4]].forEach(([x, y]) => brush(x, y, 1, 1, PALETTE.gold[4])); // two pencils
      [[1, -4], [12, -4]].forEach(([x, y]) => brush(x, y, 1, 1, PALETTE.red[3]));
    },
  });

  const TOWN_PLAN = [ // the house hangs from the ground
    'cccccccccccc', 'cWWWWWWWWWWc', 'ccWbbWWWbWcc', 'ccWbbWWWbWcc', 'ccWbbbbbbWcc', 'cWWWWWWWWWWc', 'ccWbbbbbbWcc', 'cccWbbbbWccc', 'ccccWWWWcccc', 'cccccccccccc',
  ];
  Object.assign(ITEMS, {
    townPlan: (layer, x, y, side) => layer.map(TOWN_PLAN, { c: PALETTE.blue[2], b: PALETTE.blue[3], W: '#ffffff' }, side > 0 ? x - 1 : x - 10, y - 6),
  });

  Object.assign(NEW_PEOPLE, {
    theodora: { name: 'Theodora Topsy', voice: 'poppy', tone: -3, look: { hair: 'orange', skin: 'tan', top: 'teal', legs: 'black', hat: 'pencilBun', face: 'glasses', item: 'townPlan' } },
    edith: { name: 'Edith the Teacher', voice: 'tilda', tone: -5, look: { hair: 'brown', top: 'red', skirt: true, hat: 'bun', face: 'glasses', item: 'book' } },
    egon: { name: 'Egon the Hotel Keeper', voice: 'woody', tone: 4.6, look: { hair: 'white', skin: 'umber', top: 'red', legs: 'black', hat: 'tall', item: 'lantern' } },
  });
}
