// The small people of the battle: settled people with forks, spears, archers, swords, riders, sheep and one dragon, in the colours of their
// country. Every pose is drawn once with the brushes of pixels.js and then kept. Who takes which pose when stands in battle/story.js.
//
//   battleFigures.frame(look, pose, view)   a layer, its foot is at FIGURE_PAPER.x and .y
//   battleFigures.lookOf(squad, isOurs, number)
//
// view: 'side' looks to the right and can be flipped, 'back' goes away from us, 'front' comes towards us.
const FIGURE_PAPER = { width: 46, height: 46, x: 21, y: 36 };
const battleFigures = {};
(() => { // not only a block: its functions would be known everywhere
  const { stone, wood, plaster, dirt, grass, leaf, red, blue, gold, green, orange, purple, brown, black, white, skin } = PALETTE;
  const STEEL = [stone[2], stone[4], white[4]];
  const COATS = [[brown[2], brown[3], brown[1]], [wood[1], wood[2], wood[0]], [stone[3], stone[4], stone[1]]]; // of the horses: dark, light, mane
  const HAIR = [brown[1], gold[2], brown[2], black[2]];
  const FOLK_CLOTHES = [[green[1], green[2], green[3]], [brown[2], brown[3], brown[4]], [blue[1], blue[2], blue[3]], [plaster[0], plaster[1], plaster[2]]];

  // What they wear on their heads. "top" is the row above the face, "back" and "front" are the ends of the head.
  const HATS = {
    straw(part, view, [dark, light]) {
      part.rect(-4, -11, 9, 1, light);
      part.rect(-2, -13, 5, 2, light);
      part.rect(-2, -12, 5, 1, dark);
    },
    cap(part, view, [dark, light]) {
      part.rect(-2, -13, 5, 2, light);
      part.rect(-2, -12, 1, 2, dark);
      if (view === 'side') part.rect(3, -11, 1, 1, dark);
    },
    // ours: a round hat of iron with a rim
    kettle(part) {
      part.rect(-1, -14, 3, 1, STEEL[1]);
      part.rect(-2, -13, 5, 2, STEEL[1]);
      part.rect(-1, -13, 1, 1, STEEL[2]);
      part.rect(2, -13, 1, 2, STEEL[0]);
      part.rect(-3, -11, 7, 1, STEEL[0]);
    },
    // the Hills: a flat green bonnet with a feather
    bonnet(part, view, [dark, light]) {
      part.rect(-3, -12, 7, 1, dark);
      part.rect(-3, -13, 6, 1, light);
      part.rect(-2, -14, 4, 1, light);
      part.rect(-3, -16, 1, 3, orange[3]);
      part.rect(-2, -17, 1, 2, orange[4]);
    },
    // the Isle: a pink scarf with a knot that hangs down
    scarf(part, view, [dark, light]) {
      part.rect(-2, -13, 5, 2, light);
      part.rect(-2, -11, 5, 1, dark);
      if (view !== 'front') part.rect(view === 'back' ? 0 : -4, -11, 2, view === 'back' ? 4 : 1, light);
      if (view === 'side') part.rect(-4, -10, 1, 3, dark);
      part.rect(view === 'side' ? 0 : 2, -10, 1, 1, gold[3]);
    },
    // the Snow: a cap with a thick rim of fur
    fur(part, view, [dark, light]) {
      part.rect(-2, -14, 5, 2, light);
      part.rect(-2, -14, 1, 2, dark);
      part.rect(-3, -12, 7, 2, white[3]);
      part.rect(-3, -11, 7, 1, white[1]);
      if (view === 'side') part.rect(-3, -10, 1, 2, white[2]);
      else [-3, 3].forEach((x) => part.rect(x, -10, 1, 2, white[2]));
    },
    // the Marsh: a pointed green hood
    hood(part, view, [dark, light]) {
      part.rect(-2, -14, 3, 1, light);
      part.rect(-3, -13, 5, 1, light);
      part.rect(-3, -12, 6, 1, light);
      part.rect(-3, -11, 1, 4, dark);
      part.rect(-4, -15, 2, 1, dark);
      if (view !== 'side') part.rect(3, -11, 1, 4, dark);
    },
    // the Woods: a brown hood with leaves on it
    leaves(part, view, [dark, light]) {
      HATS.hood(part, view, [dark, light]);
      part.rect(-1, -15, 2, 1, leaf[3]);
      part.rect(1, -14, 2, 1, leaf[4]);
      part.rect(-4, -13, 1, 2, leaf[3]);
    },
    // the Dunes: a turban with a stone in it
    turban(part, view, [dark, light]) {
      part.rect(-3, -12, 7, 2, light);
      part.rect(-2, -14, 5, 2, light);
      part.rect(-3, -11, 7, 1, dark);
      if (view === 'back') part.rect(-1, -13, 3, 1, dark);
      if (view !== 'back') part.rect(view === 'side' ? 2 : 0, -12, 1, 1, red[3]);
      if (view === 'side') part.rect(-4, -10, 1, 4, light);
    },
    // a helmet with a plume, for swords
    helmet(part, view, [dark, light]) {
      part.rect(-2, -13, 5, 3, STEEL[1]);
      part.rect(-1, -13, 2, 1, STEEL[2]);
      part.rect(-2, -13, 1, 5, STEEL[0]);
      if (view !== 'side') part.rect(2, -13, 1, 5, STEEL[0]);
      part.rect(-1, -15, 2, 2, light);
      part.rect(-3, -15, 2, 1, light);
      part.rect(-4, -14, 1, 2, dark);
    },
  };
  const HAT_OF = {
    hills: ['bonnet', [green[1], green[3]]], isle: ['scarf', ['#e0679a', '#ffb3cf']], snow: ['fur', [brown[1], brown[3]]],
    marsh: ['hood', [green[1], green[2]]], woods: ['leaves', [brown[1], brown[3]]], dunes: ['turban', [plaster[2], plaster[4]]],
  };

  // ---- who is it
  // { key, unit, ramp: [dark, middle, light], hat: [name, colours], hair, skin, isNamed, coat }
  battleFigures.lookOf = (squad, isOurs, number) => {
    const { unit, from, name, country } = squad;
    const isFolk = isOurs && from === 'people';
    const home = country ?? (isOurs ? OUR_COUNTRY : 'hills');
    const isNamed = Boolean(name) && number === 0;
    const key = [unit, isFolk ? 'folk' : home, isNamed ? 'named' : number].join();
    let ramp = countryColors(home);
    let hat = HAT_OF[home] ?? ['kettle', []];
    if (home === OUR_COUNTRY) ramp = [red[1], red[2], red[3]];
    if (unit === 'sword' && !['dunes', 'snow'].includes(home)) hat = ['helmet', home === OUR_COUNTRY ? [gold[2], gold[3]] : [ramp[0], ramp[2]]];
    if (unit === 'archer' && home === OUR_COUNTRY) hat = ['hood', [red[1], red[3]]];
    if (unit === 'militia' && home === OUR_COUNTRY) hat = [['straw', [gold[1], gold[3]]], ['cap', [brown[1], brown[3]]], ['straw', [plaster[0], plaster[2]]], ['cap', [stone[1], stone[3]]]][number % 4];
    if (isFolk || (unit === 'militia' && home === OUR_COUNTRY)) ramp = FOLK_CLOTHES[number % 4];
    if (isNamed && unit !== 'archer') hat = ['helmet', [gold[2], gold[4]]];
    return { key, unit, ramp, hat, isNamed, hair: HAIR[number % 4], skin: home === 'dunes' || (home === 'isle' && number % 2) ? [skin[0], skin[1]] : [skin[2], skin[3]], coat: COATS[number % 3], hasShield: unit === 'sword' };
  };

  // ---- the poses. All numbers are squares.
  //   legs: [front leg, back leg] steps to the front; lift: the leg that is in the air
  //   lean: the body goes to the front (or to the back), the head a bit further; sink: he goes down on his knees; up: he is in the air
  //   weapon: 'up' | 'wind' | 'strike' | 'after' | 'high' | 'none'
  const POSES = {
    idle0: { weapon: 'up' },
    idle1: { weapon: 'up', breath: 1 },
    walk0: { legs: [2, -2], weapon: 'up', lean: 1 },
    walk1: { legs: [0, 0], lift: 1, up: 1, weapon: 'up', lean: 1 },
    walk2: { legs: [-2, 2], weapon: 'up', lean: 1 },
    walk3: { legs: [0, 0], lift: 0, up: 1, weapon: 'up', lean: 1 },
    run0: { legs: [3, -3], weapon: 'none', lean: 2, arms: 1 },
    run1: { legs: [0, 0], lift: 1, up: 1, weapon: 'none', lean: 2, arms: 0 },
    run2: { legs: [-3, 3], weapon: 'none', lean: 2, arms: -1 },
    run3: { legs: [0, 0], lift: 0, up: 1, weapon: 'none', lean: 2, arms: 0 },
    wind: { legs: [1, -2], lean: -2, sink: 1, weapon: 'wind' },
    strike: { legs: [3, -2], lean: 3, weapon: 'strike' },
    after: { legs: [2, -1], lean: 1, sink: 1, weapon: 'after' },
    hurt: { legs: [1, -1], lean: -2, weapon: 'wind', isBlinking: true },
    cheer0: { weapon: 'high', sink: 1 },
    cheer1: { legs: [1, -1], weapon: 'high', arms: 1 },
  };

  // Squares along the way he looks and across it, from his hand. So a weapon points where it hits, from every side.
  const turned = { side: ([along, across]) => [along, across], back: ([along, across]) => [across, -along], front: ([along, across]) => [-across, along] };

  const stick = (part, [x, y], [right, down], back, front, color) => part.line(x - right * back, y - down * back, x + right * front, y + down * front, color);

  function drawWeapon(part, look, view, pose, hand) {
    const { weapon } = pose;
    const turn = turned[view];
    const ahead = turn([1, 0]);
    const [x, y] = hand;
    const isUp = weapon === 'up' || weapon === 'high';
    if (weapon === 'none') return;
    if (look.unit === 'spear' || look.unit === 'militia' || look.unit === 'rider') {
      const isFork = look.unit === 'militia';
      const reach = { spear: 11, militia: 8, rider: 12 }[look.unit];
      const slant = turn([0.94, view === 'side' ? -0.3 : 0.12]);
      const way = isUp ? [0, -1] : weapon === 'after' ? slant : ahead;
      const [back, front] = isUp ? [look.unit === 'rider' ? 2 : 5, reach + (weapon === 'high' ? 1 : 0)] : weapon === 'wind' ? [8, reach - 5] : [4, reach];
      stick(part, hand, way, back, front, wood[3]);
      const [tipX, tipY] = [x + way[0] * front, y + way[1] * front];
      if (isFork) {
        const across = [way[1], -way[0]];
        [-1, 0, 1].forEach((side) => stick(part, [tipX + across[0] * side, tipY + across[1] * side], way, 0, side === 0 ? 0 : 2, stone[3]));
      } else {
        stick(part, [tipX, tipY], way, 0, 2, STEEL[1]);
        if (look.unit === 'rider' && isUp) part.rect(x + 1, y - front + 1, 3, 2, look.ramp[2]); // a small pennon
      }
      return;
    }
    if (look.unit === 'sword') {
      const way = { up: view === 'side' ? [0.5, -0.86] : [0.3, -0.95], high: [0.1, -1], wind: view === 'side' ? [-0.75, -0.66] : [0.8, -0.6], strike: ahead, after: turn([0.75, 0.66]) }[weapon];
      stick(part, hand, way, 0, 8, STEEL[1]);
      stick(part, [x + way[0] * 2, y + way[1] * 2], way, 0, 4, STEEL[2]);
      part.rect(x - Math.abs(way[1]) + way[0], y - Math.abs(way[0]) + way[1], 1 + Math.abs(way[1]) * 2, 1 + Math.abs(way[0]) * 2, gold[3]);
      return;
    }
    // The bow: an arc with a string. While he aims the string is pulled and an arrow lies on it.
    const isAiming = weapon === 'wind';
    const middle = isUp || view === 'side' ? hand : [x, y - 1];
    const isLying = !isUp && view !== 'side';
    const forward = isLying ? ahead : [1, 0];
    const at = (along, across) => (isLying ? [middle[0] + across, middle[1] + forward[1] * along] : [middle[0] + along, middle[1] + across]);
    [[-5, -1], [-4, 0], [-3, 1], [-2, 1], [-1, 2], [0, 2], [1, 2], [2, 1], [3, 1], [4, 0], [5, -1]].forEach(([across, along]) => part.dot(...at(along, across).map(Math.round), wood[Math.abs(across) < 2 ? 4 : 3]));
    const pull = isAiming ? -4 : -1;
    [-1, 1].forEach((side) => part.line(...at(-1, 4 * side), ...at(pull, 0), white[2]));
    if (isAiming) {
      part.line(...at(-4, 0), ...at(4, 0), wood[4]);
      part.dot(...at(5, 0).map(Math.round), STEEL[2]);
    }
  }

  function drawHead(part, look, view, pose, x, y) {
    const { hair } = look;
    part.context.translate(x, y);
    part.rect(-2, -11, 5, 4, look.skin[1]);
    part.rect(view === 'side' ? -2 : 2, -11, 1, 4, look.skin[0]);
    if (view === 'side') {
      part.rect(-2, -11, 2, 3, hair);
      part.dot(2, -9, pose.isBlinking ? look.skin[0] : OUTLINE);
    } else if (view === 'front') {
      part.rect(-2, -11, 5, 1, hair);
      [-1, 1].forEach((eye) => part.dot(eye, -9, pose.isBlinking ? look.skin[0] : OUTLINE));
    } else part.rect(-2, -11, 5, 3, hair);
    const [name, colors] = look.hat;
    HATS[name](part, view, colors);
    part.context.translate(-x, -y);
  }

  // Somebody on his own feet, or the upper half of a rider: then "seat" lifts him, and he has no legs.
  function drawFighter(part, look, view, pose, seat = null) {
    const { legs = [0, 0], lift = null, lean = 0, sink = 0, up = 0, breath = 0, arms = 0 } = pose;
    const [dark, middle, light] = look.ramp;
    const base = seat ?? { x: 0, y: -up };
    const isSide = view === 'side';
    const way = isSide ? 1 : 0;
    const forward = view === 'front' ? 1 : view === 'back' ? -1 : 0; // on the picture he leans up or down then
    if (!seat) {
      [[-2, legs[1], 1], [1, legs[0], 0]].forEach(([x, step, number]) => {
        const left = x + (isSide ? step : 0) - (number === 1 ? 1 : 0);
        const high = (lift === number ? 1 : 0) + (isSide ? 0 : Math.max(0, step * forward === 0 ? 0 : -step * forward > 0 ? 1 : 0));
        part.rect(left, base.y - 3 - high + sink, 2, 2 - sink, number === 1 ? brown[1] : brown[2]);
        part.rect(left, base.y - 1 - high, isSide ? 3 : 2, 1, black[1]);
      });
    }
    const x = base.x + Math.round(lean * 0.5) * way;
    const y = base.y + sink + Math.round(lean * 0.4) * forward;
    const isIron = look.unit === 'sword' || (look.unit === 'rider' && look.key.includes('ours'));
    part.rect(x - 3, y - 7, 6, 4, middle);
    part.rect(x - 3, y - 7, 2, 3, light);
    part.rect(x + 2, y - 7, 1, 4, dark);
    if (isIron) {
      part.rect(x - 2, y - 7, 4, 2, STEEL[1]);
      part.rect(x - 2, y - 7, 1, 1, STEEL[2]);
    }
    part.rect(x - 3, y - 4, 6, 1, look.unit === 'militia' ? dirt[2] : dark);
    if (look.isNamed && view !== 'front') part.rect(x - 4, y - 7, 2, 5, gold[2]); // a cape
    if (view === 'back' && look.unit === 'archer') { // the quiver
      part.rect(x + 1, y - 7, 2, 4, wood[2]);
      part.rect(x + 1, y - 9, 2, 2, white[3]);
    } else if (isSide && look.unit === 'archer') {
      part.rect(x - 4, y - 7, 2, 4, wood[2]);
      part.rect(x - 4, y - 9, 2, 2, white[3]);
    }

    const headX = base.x + lean * way;
    const headY = y - breath + Math.round(lean * 0.3) * forward;
    const { weapon } = pose;
    const reach = { up: [4, -5], wind: [0, -6], strike: [4, -6], after: [3, -4], high: [4, -9], none: [2, -5] }[weapon];
    const hand = isSide ? [x + reach[0] + (weapon === 'none' ? arms * 2 : 0), y + reach[1]] : [x + (weapon === 'wind' && look.unit !== 'sword' ? 2 : 4), y + (weapon === 'high' ? -10 : -5 + (weapon === 'strike' ? forward * 2 : 0))];
    const drawArm = () => {
      part.line(x + (isSide ? 0 : 2), y - 6, hand[0], hand[1], dark);
      part.rect(hand[0], hand[1], 1, 2, look.skin[1]);
    };
    const isBehind = view === 'back'; // he holds it on the other side of his body
    if (isBehind && look.unit !== 'none') {
      drawWeapon(part, look, view, pose, hand);
      drawArm();
    }
    drawHead(part, look, view, pose, headX, headY);
    if (!isBehind) {
      drawWeapon(part, look, view, pose, hand);
      drawArm();
    }
    if (weapon === 'high' || (weapon === 'none' && arms > 0 && !isSide)) { // the other arm goes up, too
      part.line(x - 2, y - 6, x - 5, y - 10, dark);
      part.rect(x - 5, y - 11, 1, 2, look.skin[1]);
    }
    if (look.hasShield && weapon !== 'none') {
      const left = isSide ? x - 1 + (weapon === 'strike' ? -2 : 0) : view === 'front' ? x - 5 : x - 5;
      const top = y - 7;
      part.rect(left, top, 4, 4, middle);
      part.rect(left + 1, top + 4, 2, 1, middle);
      part.rect(left, top, 4, 1, light);
      part.rect(left + 3, top + 1, 1, 3, dark);
      part.rect(left + 1, top + 1, 2, 2, gold[3]);
    }
  }

  // ---- horses. "leg" lists where the four hooves are: two in front, two behind; a horse that flies has short legs.
  const GALLOP_LEGS = {
    stand: { legs: [[4, 4], [2, 2], [-4, -4], [-6, -6]], up: 0, head: 0 },
    gallop0: { legs: [[3, 1], [2, 0], [-4, -1], [-6, -2]], up: 0, head: 1 },
    gallop1: { legs: [[4, 5], [2, 4], [-4, -8], [-6, -10]], up: 1, head: 0 },
    gallop2: { legs: [[4, 9], [2, 7], [-4, -8], [-6, -10]], up: 3, head: -1, isFlying: true },
    gallop3: { legs: [[4, 7], [2, 3], [-4, -3], [-6, -6]], up: 1, head: 0 },
    rear: { legs: [[4, 7], [2, 6], [-4, -4], [-6, -6]], up: 0, head: -3, isRearing: true },
  };

  function drawHorseSide(part, look, name, headUp = 0) {
    const { legs, up, head, isFlying, isRearing } = GALLOP_LEGS[name];
    const [dark, light, mane] = look.coat;
    const top = -11 - up;
    legs.forEach(([from, to], i) => {
      const isFront = i < 2;
      const lift = isFlying ? 3 : isRearing && isFront ? 4 : 0;
      const color = i % 2 ? dark : light;
      part.line(from, top + 5 - (isRearing && isFront ? 2 : 0), to, -2 - lift, color);
      part.line(from + 1, top + 5 - (isRearing && isFront ? 2 : 0), to + 1, -2 - lift, color);
      part.rect(to, -1 - lift, 2, 1, black[1]);
    });
    part.rect(-7, top + 1, 13, 5, light);
    part.rect(-7, top + 4, 13, 2, dark);
    part.rect(-6, top, 11, 1, light);
    const lifted = isRearing ? 2 : 0;
    const neckY = top - 4 + head - headUp - lifted;
    part.shape([[3, top + 4 - lifted], [4, neckY], [8, neckY], [7, top + 4 - lifted]], [dark, light, light], 0.2);
    part.rect(5, neckY - 1, 5, 3, light);
    part.rect(8, neckY, 3, 2, light);
    part.rect(10, neckY + 1, 1, 1, dark);
    part.rect(5, neckY - 2, 1, 1, light);
    part.dot(7, neckY, OUTLINE);
    part.line(3, neckY + 5, 5, neckY - 1, mane);
    part.line(2, neckY + 5, 4, neckY, mane);
    const tail = isFlying || name === 'gallop1' ? 0 : 3;
    part.line(-8, top + 1, -11, top + 2 + tail, mane);
    part.line(-8, top + 2, -10, top + 3 + tail, mane);
    // the cloth in the colours of the country
    part.rect(-5, top, 7, 5, look.ramp[1]);
    part.rect(-5, top + 4, 7, 1, look.ramp[2]);
    part.rect(1, top, 1, 4, look.ramp[0]);
    return { x: -1, y: top + 4 };
  }

  function drawHorseAhead(part, look, view, name) {
    const { up, isRearing } = GALLOP_LEGS[name];
    const [dark, light, mane] = look.coat;
    const top = -12 - up;
    const beat = { gallop0: [0, 2], gallop1: [2, 0], gallop2: [3, 3], gallop3: [1, 0] }[name] ?? (isRearing ? [3, 4] : [0, 0]);
    [[-4, beat[0]], [2, beat[1]]].forEach(([x, lift]) => {
      part.rect(x, top + 7, 2, 5 + up - lift, dark);
      part.rect(x, -1 - lift, 2, 1, black[1]);
    });
    part.rect(-4, top + 1, 8, 7, light);
    part.rect(2, top + 1, 2, 7, dark);
    part.rect(-4, top + 1, 8, 5, look.ramp[1]);
    part.rect(-4, top + 5, 8, 1, look.ramp[2]);
    if (view === 'back') {
      part.rect(-1, top + 2, 2, 7, mane);
      part.rect(0, top + 9, 1, 1, mane);
      return () => {};
    }
    return () => { // the head is in front of the rider
      const y = top - 2 + (name === 'gallop0' ? 1 : 0);
      part.rect(-2, y, 4, 8, light);
      part.rect(1, y, 1, 8, dark);
      part.rect(-2, y + 6, 4, 2, dark);
      part.rect(-2, y - 1, 1, 1, light);
      part.rect(1, y - 1, 1, 1, light);
      part.rect(0, y, 1, 3, mane);
      part.dot(-2, y + 3, OUTLINE);
      part.dot(1, y + 3, OUTLINE);
    };
  }

  const HORSE_OF_POSE = { idle0: 'stand', idle1: 'stand', walk0: 'gallop0', walk1: 'gallop1', walk2: 'gallop2', walk3: 'gallop3', run0: 'gallop0', run1: 'gallop1', run2: 'gallop2', run3: 'gallop3', wind: 'rear', strike: 'gallop2', after: 'gallop3', hurt: 'rear', cheer0: 'stand', cheer1: 'rear' };

  function drawRider(part, look, view, name) {
    const pose = POSES[name];
    const horse = HORSE_OF_POSE[name];
    const { up } = GALLOP_LEGS[horse];
    const lean = clamp(pose.lean ?? 0, -1, 2);
    if (view === 'side') {
      const seat = drawHorseSide(part, look, horse, name === 'idle1' ? -1 : 0);
      drawFighter(part, look, view, { ...pose, lean, sink: 0 }, { x: seat.x, y: seat.y - 3 });
      part.rect(seat.x - 1, seat.y - 5, 2, 5, look.ramp[0]); // his leg
      part.rect(seat.x - 1, seat.y, 3, 1, black[1]);
      return;
    }
    const drawHorseHead = drawHorseAhead(part, look, view, horse);
    drawFighter(part, look, view, { ...pose, lean, sink: 0 }, { x: 0, y: -8 - up });
    drawHorseHead();
  }

  // ---- sheep
  const SHEEP = [
    ['...wwwww...', '..wwwwwwkk.', '.wwwwwwwkkk', '.wwwwwwwkek', '.wwwwwwwskk', '..wswswss..', '..kk..kk...', '..kk..kk...'],
    ['...wwwww...', '..wwwwwww..', '.wwwwwwwkk.', '.wwwwwwwkkk', '.wwwwwwwkek', '..wswswsskk', '..kk..kk...', '..kk..kk...'],
    ['...........', '...wwwwwkk.', '..wwwwwwkkk', '.wwwwwwwkek', '.wwwwwwwskk', '.wwwwwwws..', '..kkswskk..', '..kk..kk...'],
  ];
  function drawBattleSheep(part, look, name) {
    const rows = SHEEP[name === 'idle1' ? 1 : name === 'hurt' || name === 'cheer0' ? 2 : 0];
    part.map(rows, { w: look.isNamed ? plaster[4] : white[4], s: white[1], k: black[1], e: white[4] }, -5, -8 - (name === 'cheer1' ? 2 : 0));
  }

  // ---- Smoulder, as small as the others need him: he only breathes out. He always wears his towel, see court/regulars.js
  function drawBattleDragon(part, name) {
    const step = { walk0: 1, walk1: 0, walk2: -1, walk3: 0, run0: 2, run1: 0, run2: -2, run3: 0 }[name] ?? 0;
    const head = { idle1: 1, wind: -2, strike: 2, after: 1, hurt: -1, cheer1: -2 }[name] ?? 0; // up and down
    const reach = { wind: -2, strike: 2, after: 1, hurt: -2 }[name] ?? 0; // to the front
    const isOpen = name === 'strike' || name === 'cheer1';
    const isUp = ['cheer1', 'run1', 'run2'].includes(name);
    // the far wing, then the tail, the legs, the body and the near wing
    if (isUp) part.shape([[-6, -15], [-15, -28], [-1, -24], [2, -15]], green, -0.25);
    part.shape([[-9, -8], [-20, -7], [-20, -5], [-8, -2]], green, -0.1);
    part.rect(-20, -9, 2, 3, gold[3]);
    [[-9, -step], [5, step]].forEach(([x, on]) => part.rect(x + on, -4, 4, 4, green[1]));
    part.blob(-1, -9, 11, 7.5, green, 0.02);
    [[-5, step], [8, -step]].forEach(([x, on]) => {
      part.rect(x + on, -5, 4, 5, green[2]);
      part.rect(x + on, -1, 5, 1, plaster[3]);
    });
    part.rect(-4, -4, 10, 2, plaster[3]);
    part.rect(-4, -3, 10, 1, plaster[2]);
    [[-10, -13], [-6, -17], [-1, -18], [4, -17]].forEach(([x, y]) => {
      part.rect(x, y, 2, 2, gold[3]);
      part.rect(x + 1, y + 1, 1, 1, gold[1]);
    });
    part.shape([[4, -14], [9 + reach, -22 + head], [15 + reach, -20 + head], [11, -8]], green, 0.05);
    if (isUp) part.shape([[-4, -13], [-11, -30], [4, -23], [5, -13]], green, 0.2);
    else part.shape([[-6, -14], [4, -14], [-2, -7], [-10, -8]], green, 0.24);
    // the head, the jaw and the eye
    const [x, y] = [13 + reach, -21 + head];
    if (isOpen) {
      part.rect(x + 1, y + 2, 7, 3, '#7a1f2e');
      part.rect(x + 3, y + 3, 5, 1, orange[3]);
    }
    part.rect(x - 1, y + (isOpen ? 5 : 3), 8, 2, green[1]);
    part.blob(x, y, 5.4, 4.6, green, 0.08);
    part.blob(x + 5, y + 1, 4.6, 2.8, green, 0.1);
    part.rect(x + 8, y - 1, 1, 1, green[0]);
    [2, 5].forEach((tooth) => part.rect(x + tooth, y + 3, 1, 1, white[4]));
    if (name === 'hurt') part.rect(x, y - 1, 3, 1, green[0]);
    else {
      part.rect(x, y - 2, 3, 3, gold[4]);
      part.rect(x + 1, y - 2, 1, 3, OUTLINE);
    }
    part.rect(x - 4, y - 6, 8, 2, white[4]);
    part.rect(x - 3, y - 5, 6, 1, blue[3]);
    part.rect(x - 5, y - 4, 2, 4, white[3]);
  }

  // ---- the drawings that are kept
  const kept = new Map();
  const keep = (key, make) => {
    if (!kept.has(key)) kept.set(key, make());
    return kept.get(key);
  };
  const onPaper = (draw) => outlinedThing(FIGURE_PAPER.width, FIGURE_PAPER.height, (part) => {
    part.context.translate(FIGURE_PAPER.x, FIGURE_PAPER.y);
    draw(part);
    part.context.setTransform(1, 0, 0, 1, 0, 0);
  });

  battleFigures.poses = Object.keys(POSES);
  battleFigures.frame = (look, pose, view = 'side') => keep(`${look.key} ${pose} ${view}`, () => onPaper((part) => {
    if (look.unit === 'sheep') drawBattleSheep(part, look, pose);
    else if (look.unit === 'dragon') drawBattleDragon(part, pose);
    else if (look.unit === 'rider') drawRider(part, look, view, pose);
    else drawFighter(part, look, view, POSES[pose]);
  }));

  // Somebody of whom one only sees what he carries.
  battleFigures.shadow = (look, pose, view) => keep(`${look.key} ${pose} ${view} shadow`, () => {
    const layer = new PixelLayer(FIGURE_PAPER.width, FIGURE_PAPER.height);
    layer.stamp(battleFigures.frame(look, pose, view));
    layer.context.globalCompositeOperation = 'source-atop';
    layer.context.globalAlpha = 0.72;
    layer.rect(0, 0, layer.width, layer.height, black[3]);
    layer.context.globalAlpha = 1;
    layer.context.globalCompositeOperation = 'source-over';
    return layer;
  });

  // The same drawing in one colour, for the flash of light when somebody is hit.
  battleFigures.painted = (look, pose, view, color) => keep(`${look.key} ${pose} ${view} ${color}`, () => {
    const layer = new PixelLayer(FIGURE_PAPER.width, FIGURE_PAPER.height);
    layer.stamp(battleFigures.frame(look, pose, view));
    layer.context.globalCompositeOperation = 'source-in';
    layer.rect(0, 0, layer.width, layer.height, color);
    layer.context.globalCompositeOperation = 'source-over';
    return layer;
  });

  // Somebody who lies on the ground. A quarter turn keeps every square whole. He falls to the back, and his weapon is gone.
  battleFigures.lying = (look) => keep(`${look.key} lies`, () => {
    const layer = new PixelLayer(FIGURE_PAPER.width, FIGURE_PAPER.height);
    const standing = onPaper((part) => {
      if (look.unit === 'sheep') drawBattleSheep(part, look, 'hurt');
      else drawFighter(part, { ...look, unit: 'spear', hasShield: false }, 'side', { ...POSES.hurt, legs: [1, -1], weapon: 'none', lean: 0 });
    });
    layer.context.imageSmoothingEnabled = false;
    layer.context.translate(FIGURE_PAPER.x + 6, FIGURE_PAPER.y - 3);
    layer.context.rotate(-Math.PI / 2);
    layer.context.drawImage(standing.canvas, -FIGURE_PAPER.x, -FIGURE_PAPER.y);
    layer.context.setTransform(1, 0, 0, 1, 0, 0);
    return layer;
  });
  // A horse without its rider. It knows the way home.
  battleFigures.horse = (look, pose) => keep(`${look.key} horse ${pose}`, () => onPaper((part) => drawHorseSide(part, look, HORSE_OF_POSE[pose])));

  // ---- flags: a pole and a cloth in four waves. The foot of the pole is at (2, 21).
  battleFigures.flagSize = { width: 16, height: 24, x: 2, y: 22 };
  const flagRamps = (isOurs, country) => (isOurs && !country ? [red[2], red[3], gold[3]] : countryColors(country ?? 'hills'));
  battleFigures.flag = (isOurs, country, wave) => keep(`flag ${isOurs} ${country} ${wave}`, () => outlinedThing(16, 24, (part) => {
    const [dark, middle, light] = flagRamps(isOurs, country);
    part.rect(2, 1, 1, 21, wood[3]);
    part.rect(2, 1, 1, 1, gold[4]);
    for (let x = 0; x < 10; x += 1) {
      const down = Math.round(1.2 * Math.sin(((x + wave * 2.5) / 10) * Math.PI * 2) * (0.3 + x / 10));
      const high = 7 - (x > 7 ? 2 * (x - 7) : 0);
      part.rect(3 + x, 3 + down + (x > 7 ? x - 7 : 0), 1, high, Math.cos(((x + wave * 2.5) / 10) * Math.PI * 2) > 0.2 ? middle : dark);
      if (x > 1 && x < 6) part.rect(3 + x, 5 + down, 1, 3, light);
    }
  }));
  battleFigures.fallenFlag = (isOurs, country) => keep(`fallen flag ${isOurs} ${country}`, () => outlinedThing(24, 9, (part) => {
    const [dark, middle, light] = flagRamps(isOurs, country);
    part.rect(1, 6, 20, 1, wood[3]);
    part.rect(12, 2, 8, 5, middle);
    part.rect(12, 5, 9, 2, dark);
    part.rect(14, 3, 3, 2, light);
  }));

  // ---- small numbers and a question mark, for what rises over the heads
  const SIGNS = {
    0: ['###', '#.#', '#.#', '#.#', '###'], 1: ['.#.', '##.', '.#.', '.#.', '###'], 2: ['###', '..#', '###', '#..', '###'], 3: ['###', '..#', '.##', '..#', '###'], 4: ['#.#', '#.#', '###', '..#', '..#'],
    5: ['###', '#..', '###', '..#', '###'], 6: ['###', '#..', '###', '#.#', '###'], 7: ['###', '..#', '.#.', '.#.', '.#.'], 8: ['###', '#.#', '###', '#.#', '###'], 9: ['###', '#.#', '###', '..#', '###'],
    '-': ['...', '...', '###', '...', '...'], '?': ['###', '..#', '.##', '...', '.#.'], '!': ['#', '#', '#', '.', '#'],
  };
  battleFigures.words = (text, color) => keep(`words ${text} ${color}`, () => {
    const signs = [...String(text)].map((sign) => SIGNS[sign]);
    const width = signs.reduce((sum, [row]) => sum + row.length + 1, 1);
    return outlinedThing(width, 7, (part) => {
      let x = 1;
      signs.forEach((rows) => {
        part.map(rows, { '#': color }, x, 1);
        x += rows[0].length + 1;
      });
    });
  });
})();
