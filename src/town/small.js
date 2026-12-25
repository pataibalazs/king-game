// The town as it lies on the map of the kingdom: twelve tiny houses behind a wall. They grow with the real ones, so the map
// shows how far the town is without a visit.
const SMALL_TOWN = {};
{
  const { stone, wood, plaster, red, blue, gold, purple } = PALETTE;
  const RUBBLE = stone.slice(1, 4);
  const HOUSES = [ // from the back to the front; (x, y) is the left end of the foot, counted from the foot of the whole town
    { id: 'windmill', x: -17, y: -17 }, { id: 'bakery', x: -8, y: -18 }, { id: 'stable', x: 2, y: -18 }, { id: 'stonemason', x: 11, y: -17 },
    { id: 'woodcutter', x: -19, y: -10 }, { id: 'market', x: -5, y: -10 }, { id: 'chapel', x: 11, y: -10 },
    { id: 'smithy', x: -17, y: -3 }, { id: 'tavern', x: -9, y: -3 }, { id: 'houses', x: 3, y: -3 }, { id: 'barracks', x: 12, y: -3 },
  ];
  const ROOFS = { windmill: red, bakery: red, stable: wood, stonemason: stone, woodcutter: wood, market: red, chapel: blue, smithy: stone, tavern: red, houses: blue, barracks: purple };
  const TOWERS = { back: [[-22, -21], [20, -21]], front: [[-22, 1], [20, 1], [-6, 1], [4, 1]] };

  function drawRubble(picture, x, y) {
    picture.rect(x, y - 1, 5, 1, RUBBLE[0]);
    picture.rect(x, y - 3, 2, 2, RUBBLE[1]);
    picture.rect(x + 4, y - 2, 1, 1, RUBBLE[2]);
    picture.rect(x + 3, y - 4, 1, 3, wood[1]);
  }

  // A hut of straw, a house with a coloured roof, and a high one with gold on its top.
  function drawHouse(picture, id, x, y, level) {
    if (level === 0) {
      drawRubble(picture, x, y);
      return;
    }
    const high = level + 1; // of the wall
    const roof = level === 1 ? [gold[1], gold[2]] : [ROOFS[id][2], ROOFS[id][3]];
    picture.rect(x - 1, y - high - 3, 8, high + 3, OUTLINE);
    picture.rect(x + 1, y - high - 4, 4, 1, OUTLINE);
    picture.rect(x, y - high, 6, high, level === 1 ? plaster[1] : plaster[3]);
    picture.rect(x, y - high - 2, 6, 2, roof[0]);
    picture.rect(x + 1, y - high - 3, 4, 1, roof[1]);
    picture.rect(x, y - high - 2, 3, 1, roof[1]);
    picture.rect(x + 2, y - 2, 1, 2, wood[0]);
    if (level > 1) picture.rect(x + 4, y - high + 1, 1, 1, blue[4]);
    if (level > 2) picture.rect(x + 2, y - high - 5, 2, 2, gold[3]);
  }

  function drawMarket(picture, x, y, level) {
    if (level === 0) {
      drawRubble(picture, x, y);
      drawRubble(picture, x + 6, y - 1);
      return;
    }
    [[0, red], [6, blue], [3, gold]].slice(0, level).forEach(([left, [, , dark, light]], i) => {
      const up = i === 2 ? 4 : 0;
      picture.rect(x + left - 1, y - 5 - up, 7, 5, OUTLINE);
      picture.rect(x + left, y - 2 - up, 5, 2, wood[3]);
      for (let stripe = 0; stripe < 5; stripe += 1) picture.rect(x + left + stripe, y - 4 - up, 1, 2, stripe % 2 ? plaster[4] : i === 0 ? light : dark);
    });
  }

  // Four short sails in two positions, only while somebody looks after the mill.
  function drawSails(picture, x, y, time) {
    const isCross = Math.floor(time * 3) % 2 === 0;
    const ways = isCross ? [[1, 0], [-1, 0], [0, 1], [0, -1]] : [[1, 1], [-1, 1], [1, -1], [-1, -1]];
    ways.forEach(([right, down]) => [1, 2, 3].slice(0, isCross ? 3 : 2).forEach((step) => picture.rect(x + right * step, y + down * step, 1, 1, plaster[4])));
    picture.rect(x, y, 1, 1, wood[1]);
  }

  // A piece of the wall from left to right; as a ruin it has holes and no battlements.
  function drawWall(picture, x, y, wide, level) {
    if (level === 0) {
      for (let left = 0; left < wide; left += 1) {
        const high = Math.floor(noiseAt(x + left + 60, 3) * 4) - 1;
        if (high > 0) picture.rect(x + left, y - high, 1, high, RUBBLE[(left + high) % 2]);
      }
      return;
    }
    const high = level === 1 ? 2 : 3;
    const [dark, light] = level === 1 ? [wood[1], wood[3]] : [stone[2], stone[4]];
    picture.rect(x, y - high - 1, wide, high + 1, OUTLINE);
    picture.rect(x, y - high, wide, high, dark);
    picture.rect(x, y - high, wide, 1, light);
    for (let left = 0; left < wide; left += 3) picture.rect(x + left, y - high - 1, level === 1 ? 1 : 2, 1, light);
  }

  function drawTower(picture, x, y, level) {
    if (level === 0) {
      picture.rect(x, y - 3, 3, 3, RUBBLE[0]);
      picture.rect(x, y - 4, 2, 1, RUBBLE[1]);
      return;
    }
    const high = 4 + level;
    const [dark, light] = level === 1 ? [wood[1], wood[3]] : [stone[2], stone[4]];
    picture.rect(x - 1, y - high - 1, 5, high + 1, OUTLINE);
    picture.rect(x, y - high, 3, high, dark);
    picture.rect(x, y - high, 1, high, light);
    if (level === 1) return;
    picture.rect(x - 1, y - high - 1, 5, 1, red[2]);
    picture.rect(x, y - high - 2, 3, 1, red[3]);
    if (level > 2) picture.rect(x + 1, y - high - 4, 1, 2, gold[3]);
  }

  // The land of the map lies between the houses, so only the roads are drawn.
  function drawRoads(picture, x, y) {
    [[-19, -9, 39, 2], [-19, -16, 39, 1], [-1, -20, 3, 22]].forEach(([left, up, wide, high]) => {
      picture.rect(x + left, y + up, wide, high, plaster[2]);
      picture.rect(x + left, y + up + high, wide, 1, plaster[1]);
    });
  }

  // (x, y) is the middle of its foot on the map.
  SMALL_TOWN.draw = (picture, x, y, time, levels) => {
    const levelOf = (id) => levels[id] ?? 0;
    const wall = levelOf('wall');
    drawRoads(picture, x, y);
    drawWall(picture, x - 20, y - 21, 41, wall);
    TOWERS.back.forEach(([left, up]) => drawTower(picture, x + left, y + up, wall));
    HOUSES.forEach(({ id, x: left, y: up }) => {
      const level = levelOf(id);
      if (id === 'market') drawMarket(picture, x + left, y + up, level);
      else drawHouse(picture, id, x + left, y + up, level);
      if (id === 'windmill' && level > 0) drawSails(picture, x + left + 3, y + up - level - 3, time);
    });
    drawWall(picture, x - 20, y + 1, 15, wall);
    drawWall(picture, x + 6, y + 1, 15, wall);
    TOWERS.front.forEach(([left, up]) => drawTower(picture, x + left, y + up, wall));
  };
}
