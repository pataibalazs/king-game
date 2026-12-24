// The round tower on the map of the kingdom, next to the castle: see map.js for the others.
MAP_ROADS.trophies = [[84, 36], [94, 38], [100, 30]];

MAP_BUILDINGS.trophies = (part) => {
  const { stone, blue, gold, wood } = PALETTE;
  const { x, y } = PLOT;
  part.shape([[x - 7, y - 16], [x + 7, y - 16], [x + 7, y], [x - 7, y]], stone, 0.14);
  part.rect(x - 8, y - 2, 16, 2, stone[2]);
  part.rect(x - 8, y - 16, 16, 2, stone[4]); // the gallery under the roof
  part.rect(x - 8, y - 14, 16, 1, stone[2]);
  [[-5, -5], [2, -7], [-4, -11], [3, -3]].forEach(([left, up]) => part.rect(x + left, y + up, 3, 1, stone[2]));
  part.shape([[x - 10, y - 16], [x, y - 26], [x + 10, y - 16]], blue, 0.1);
  [[-4, -19], [1, -21], [4, -18]].forEach(([left, up]) => part.rect(x + left, y + up, 3, 1, blue[1]));
  part.rect(x - 1, y - 28, 2, 2, gold[3]);
  [x - 5, x + 3].forEach((left) => part.rect(left, y - 12, 2, 4, gold[4]));
  part.rect(x - 1, y - 13, 2, 5, gold[4]);
  part.rect(x - 2, y - 6, 5, 6, wood[1]);
  part.rect(x - 1, y - 5, 3, 5, wood[2]);
  part.dot(x + 1, y - 3, gold[3]);
};
