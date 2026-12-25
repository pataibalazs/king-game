// Draws the battlefield and everybody on it. draw() is only a question of the second in the story: the same second is always the
// same picture, so the film can be skipped, stopped and tested. What happens when stands in battle/story.js.
//
//   const scene = new BattleScene(battle, field);   // the battle with x and y for everybody
//   scene.fit(width, height, isUpright, bars);      // in squares of the picture
//   scene.draw(context, scale, t, { isCalm, lit, chosen, aim, lifted });
// The land and the drawings have whole squares. Whoever moves may stand between two of them, on whole dots of the screen: then
// a slow step is as smooth as a fast one.
const SCENE_SLOTS = { // where the figures of a squad stand around the middle of their square. The last one falls first
  usual: [[-3, 1], [6, 0], [2, -5], [-7, -3]],
  rider: [[0, 2], [7, -3], [-7, -4]],
  sheep: [[-4, 1], [6, 0], [1, -5], [-9, -4]],
  dragon: [[-1, 2]],
  shadow: [[-5, 1], [6, -1]], // of a squad that nobody has counted one sees two, but one sees what they carry
  tower: [[-3, 1], [4, 1], [1, -2], [-6, -1]],
};
const SCENE_BAR = { width: 16, below: 4 }; // how many men a squad still has, under its feet

class BattleScene {
  constructor(battle, field, { starts = null, isKnown = true } = {}) {
    this.battle = battle;
    this.field = field;
    this.land = COUNTRIES[battle.with].land;
    this.story = null;
    this.stand(battle, starts, isKnown);
  }

  // Everybody only stands there. "starts" are other places for the enemy, when nobody has seen where he really is.
  stand(battle, starts = null, isKnown = true) {
    this.battle = battle;
    this.story = null;
    this.squads = {
      ours: battle.ours.map((squad, i) => ({ ...squadTrack(squad, i, true), knownAt: squad.x < 0 ? Infinity : -1 })),
      theirs: battle.theirs.map((squad, i) => ({ ...squadTrack(squad, i, false, starts?.[i]), knownAt: isKnown ? -1 : Infinity })),
    };
    this.walls = this.field.walls.map((wall) => ({ ...wall, hits: [], fallAt: null }));
    this.dress();
  }

  play(story) {
    this.story = story;
    this.squads = story.squads;
    this.walls = story.walls;
    this.dress();
  }

  dress() {
    this.tracks = [...this.squads.ours, ...this.squads.theirs];
    this.tracks.forEach((track) => { track.looks = Array.from({ length: track.figures }, (_, k) => battleFigures.lookOf(track.squad, track.isOurs, k)); });
  }

  fit(width, height, isUpright, bars) {
    this.layout = battleGround.layout(width, height, isUpright, bars);
    this.ground = battleGround.ground(this.layout, this.battle, this.field);
    this.things = battleGround.things(this.layout, this.battle, this.field);
    this.glitter = battleGround.glitter(this.layout, this.battle, this.field);
  }

  // ---- where is somebody on the picture
  // An archer behind a tower stands on it, as long as it is there.
  towerOf(track, x, y, t) {
    if (!track.isOurs || track.unit !== 'archer') return null;
    const wall = this.walls.find((piece) => piece.hasTower && Math.abs(piece.y - y) < 0.5);
    if (!wall) return null;
    const near = clamp(1 - 1.3 * (Math.abs(wall.x - 1 - x) + Math.abs(wall.y - y)), 0, 1);
    const stands = wall.fallAt === null ? 1 : 1 - shareOf(t, wall.fallAt + 0.1, 0.3);
    return near * stands > 0 ? { wall, share: smooth(near * stands) } : null;
  }

  spotOf(track, t) {
    const place = placeAt(track, t);
    const spot = this.layout.spot(place.x, place.y);
    const tower = this.towerOf(track, place.x, place.y, t);
    const lift = battleGround.liftAt(this.field, place.x, place.y);
    if (!tower) return { ...place, left: spot.x, foot: spot.y, z: spot.y + (place.x < 0 ? 40 : 0), lift, tower: 0 }; // whoever waits outside stands before the houses
    const top = this.layout.spot(tower.wall.x, tower.wall.y);
    const { share } = tower;
    return {
      ...place, left: spot.x + (top.x - spot.x) * share, foot: spot.y + (top.y - spot.y) * share, tower: share,
      z: share > 0.4 ? top.y + 0.5 : spot.y, lift: lift * (1 - share) + (battleGround.towerLift + (this.layout.isUpright ? 3 : 0)) * share,
    };
  }

  // Where he looks: { view, isFlipped }
  facing(track, t, place) {
    const blow = track.blows.findLast((one) => one.t <= t && t < one.end + 0.5);
    const onField = place.isMoving ? place.way : blow ? blow.way : track.isOurs ? [1, 0] : [-1, 0];
    const { x, y } = this.layout.way(...onField);
    if (Math.abs(x) >= Math.abs(y)) return { view: 'side', isFlipped: x < 0 };
    return { view: y < 0 ? 'back' : 'front', isFlipped: false };
  }

  // ---- how somebody moves
  // How far he is on his way to the other one, in squares of the picture, how high, and in which pose.
  lungeOf(track, blow, t, isCalm) {
    const since = t - blow.t;
    const { lift } = blow;
    const isRider = track.unit === 'rider';
    const back = isRider ? -5 : -3.5;
    if (blow.isShot) {
      if (since < lift) return { along: isCalm ? 0 : -1.5 * smooth(since / lift), up: 0, pose: since < 0.08 ? 'idle0' : 'wind' };
      const after = since - lift;
      return { along: isCalm ? 0 : 2.4 * Math.exp(-9 * after) * Math.cos(20 * after), up: 0, pose: after < 0.14 ? 'strike' : 'idle0' };
    }
    const far = blow.isOver ? 9 : isRider ? 11 : Math.abs(this.layout.way(...blow.way).x) > 0 ? 8 : 6;
    const high = blow.isOver ? 11 : 0; // he climbs up behind the wall to reach over it
    const home = blow.end - blow.t - lift - 0.17;
    if (since < lift) {
      const share = since / lift;
      const shiver = blow.isLast && share > 0.5 ? 0.5 * Math.sin(since * 55) : 0;
      return { along: isCalm ? 0 : back * smooth(Math.min(1, share * 1.4)) + shiver, up: high * smooth(share), pose: share < 0.15 ? 'idle0' : 'wind' };
    }
    const after = since - lift;
    if (isCalm) return { along: after < 0.3 ? far / 2 : 0, up: after < 0.3 ? high : 0, pose: after < 0.3 ? 'strike' : 'idle0' };
    if (after < 0.07) return { along: back + (far - back) * (after / 0.07) ** 2, up: high, pose: 'strike' };
    if (after < 0.17) return { along: far, up: high, pose: 'strike' };
    const share = Math.min(1, (after - 0.17) / home);
    return { along: far * (1 - smooth(share)) + 1.6 * Math.exp(-5 * share) * Math.sin(share * 16), up: high * (1 - smooth(share)), pose: share < 0.4 ? 'after' : 'idle0' };
  }

  // He is pushed away from the blow, and comes back.
  pushOf(track, t, isCalm) {
    const hurt = isCalm ? null : track.hurts.findLast((one) => one.t <= t && t < one.t + 0.6);
    if (!hurt) return { x: 0, y: 0, since: Infinity };
    const since = t - hurt.t;
    const far = (hurt.isDouble ? 4.5 : 3) * Math.exp(-8 * since) * Math.cos(20 * since);
    const way = this.layout.way(...hurt.push);
    return { x: way.x * far, y: way.y * far * 0.7, since };
  }

  // ---- one picture
  draw(context, scale, t, { isCalm = false, lit = [], chosen = null, aim = null, lifted = null, clock = t, hasBars = true } = {}) {
    this.context = context;
    this.scale = scale;
    this.isCalm = isCalm;
    context.imageSmoothingEnabled = false;
    const shake = this.shakeAt(t);
    if (shake.x || shake.y) { // the edges that the shaken picture leaves free
      context.setTransform(scale, 0, 0, scale, 0, 0);
      context.drawImage(this.ground.canvas, 0, 0);
    }
    context.setTransform(scale, 0, 0, scale, Math.round(shake.x * scale), Math.round(shake.y * scale));
    context.drawImage(this.ground.canvas, 0, 0);
    this.drawGlitter(clock);
    this.drawSquares(lit, chosen, aim, clock);
    this.items = [];
    this.things.forEach((thing) => this.add(thing.y, () => context.drawImage(thing.layer.canvas, thing.left, thing.top)));
    this.walls.forEach((wall) => this.addWall(wall, t));
    this.tracks.forEach((track) => this.addSquad(track, t, clock, lifted));
    this.story?.arrows.forEach((arrow) => this.addArrow(arrow, t));
    this.items.sort((one, other) => one.z - other.z).forEach(({ paint }) => paint());
    this.story?.dust.forEach((puff) => this.drawPuff(puff, t));
    this.walls.forEach((wall) => this.drawChips(wall, t));
    if (hasBars) this.tracks.forEach((track) => this.drawBar(track, t, lifted));
    this.story?.words.forEach((word) => this.drawWord(word, t));
    context.globalAlpha = 1;
    context.setTransform(1, 0, 0, 1, 0, 0);
  }

  add(z, paint) {
    this.items.push({ z, paint });
  }

  snap(value) {
    return Math.round(value * this.scale) / this.scale;
  }

  rect(x, y, width, height, color) {
    this.context.fillStyle = color;
    this.context.fillRect(this.snap(x), this.snap(y), width, height);
  }

  stamp(layer, x, y, { originX = 0, originY = 0, isFlipped = false, alpha = 1 } = {}) {
    const { context } = this;
    context.globalAlpha = alpha;
    if (isFlipped) {
      context.save();
      context.translate(this.snap(x), this.snap(y));
      context.scale(-1, 1);
      context.drawImage(layer.canvas, -originX - 1, -originY);
      context.restore();
    } else context.drawImage(layer.canvas, this.snap(x) - originX, this.snap(y) - originY);
    context.globalAlpha = 1;
  }

  figure(layer, x, y, options) {
    this.stamp(layer, x, y, { originX: FIGURE_PAPER.x, originY: FIGURE_PAPER.y, ...options });
  }

  shakeAt(t) {
    const shake = this.isCalm ? null : this.story?.shakes.findLast((one) => one.t <= t && t < one.t + 0.7);
    if (!shake) return { x: 0, y: 0 };
    const since = t - shake.t;
    const far = shake.strength * Math.exp(-7 * since);
    return { x: far * Math.sin(since * 61), y: far * Math.cos(since * 47) };
  }

  drawGlitter(clock) {
    this.glitter.forEach(({ x, y }, i) => {
      const share = this.isCalm ? 0.5 : (clock * 0.45 + noiseAt(i, 5, 31)) % 1;
      if (share > 0.45 && share < 0.75 && i % 2 === 0) this.rect(x, y, share < 0.6 ? 3 : 2, 1, PALETTE.blue[4]);
    });
  }

  // The squares on which the chosen squad may stand, and the corners around the chosen one.
  drawSquares(lit, chosen, aim, clock) {
    const { context, layout } = this;
    const { cellWidth, cellHeight } = layout;
    lit.forEach(({ x, y }) => {
      const corner = layout.corner(x, y);
      context.globalAlpha = 0.3;
      this.rect(corner.x + 2, corner.y + 2, cellWidth - 3, cellHeight - 3, '#fffaf0');
      context.globalAlpha = 1;
    });
    const corners = ({ x, y }, color, wide) => {
      const corner = layout.corner(x, y);
      const [left, top, right, bottom] = [corner.x + 1 - wide, corner.y + 1 - wide, corner.x + cellWidth - 1 + wide, corner.y + cellHeight - 1 + wide];
      [[OUTLINE, 1], [color, 0]].forEach(([paint, more]) => {
        [[left, top, 1, 1], [right, top, -1, 1], [left, bottom, 1, -1], [right, bottom, -1, -1]].forEach(([cornerX, cornerY, across, down]) => {
          const long = 5 + more * 2;
          this.rect(across > 0 ? cornerX - more : cornerX - long + more, down > 0 ? cornerY - more : cornerY - 1 - more, long, 1 + more * 2, paint);
          this.rect(across > 0 ? cornerX - more : cornerX - 1 - more, down > 0 ? cornerY - more : cornerY - long + more, 1 + more * 2, long, paint);
        });
      });
    };
    if (aim) corners(aim, '#ffffff', 0);
    if (chosen) corners(chosen, PALETTE.gold[3], this.isCalm || (clock * 1.6) % 1 < 0.5 ? 0 : 1);
  }

  // ---- the wall
  addWall(wall, t) {
    const { layout, battle } = this;
    const spot = layout.spot(wall.x, wall.y);
    const paper = battleGround.wallPaper;
    const paint = (state, z, { right = 0, down = 0 } = {}) => this.add(z, () => {
      const layer = battleGround.wall(layout, battle, wall, state);
      const [left, top] = [this.snap(spot.x - paper.x + right), this.snap(spot.y - paper.y + down)];
      if (down === 0) this.context.drawImage(layer.canvas, left, top);
      else { // it sinks: what is under the ground cannot be seen
        const rows = Math.max(1, Math.floor(paper.y + 8 - down));
        this.context.drawImage(layer.canvas, 0, 0, paper.width, rows, left, top, paper.width, rows);
      }
    });
    const hit = wall.hits.findLast((one) => one.t <= t);
    const left = hit?.left ?? 1;
    const state = left > 0.67 ? 0 : left > 0.34 ? 1 : 2;
    const sinceFall = wall.fallAt === null ? -1 : t - wall.fallAt;
    if (sinceFall < 0) {
      const since = hit ? t - hit.t : 9;
      const right = this.isCalm || since > 0.6 ? 0 : (hit.isDouble ? 2.4 : 1.6) * Math.exp(-8 * since) * Math.cos(since * 42);
      paint(state, spot.y, { right });
      if (wall.hasTower) paint('edge', spot.y + 0.7, { right });
      return;
    }
    paint('fallen', spot.y - 40);
    if (sinceFall > 0.5 || (this.isCalm && sinceFall > 0.1)) return;
    const share = clamp((sinceFall - 0.1) / 0.36, 0, 1);
    if (share < 1) paint(2, spot.y, { right: this.isCalm ? 0 : 1.5 * Math.sin(sinceFall * 70), down: 46 * share * share + 0.01 });
  }

  // Splinters from every hit, and many of them when a piece falls.
  drawChips(wall, t) {
    if (this.isCalm) return;
    const spot = this.layout.spot(wall.x, wall.y);
    const colors = battleGround.debrisColors(this.battle);
    const face = this.layout.way(1, 0);
    const fly = (since, count, strength, seed) => {
      if (since < 0 || since > 0.8) return;
      for (let i = 0; i < count; i += 1) {
        const [one, two, three] = [noiseAt(i, seed, 61), noiseAt(i, seed, 62), noiseAt(i, seed, 63)];
        const x = spot.x + face.x * 7 + (one - 0.5) * 8 + ((one - 0.5) * 70 + face.x * 26) * strength * since;
        const ground = spot.y + (two - 0.5) * 10 + face.y * 4;
        const high = 8 + three * 10 + (50 + two * 50) * strength * since - 190 * since * since;
        const y = ground - Math.max(0, high);
        const size = count > 8 ? 2 + (i % 2) : 1 + (i % 2);
        if (since < 0.55 || i % 2) this.rect(x, y, size, size, colors[i % 3]);
      }
    };
    wall.hits.forEach((hit, i) => fly(t - hit.t, hit.isDouble ? 7 : 4, 1, wall.y * 9 + i));
    if (wall.fallAt === null) return;
    fly(t - wall.fallAt - 0.12, 18, 1.35, wall.y + 90);
    for (let i = 0; i < 9; i += 1) {
      this.drawPuff({ t: wall.fallAt + 0.16 + i * 0.045, x: wall.x + (noiseAt(i, wall.y, 65) - 0.5) * 0.9, y: wall.y + (noiseAt(i, wall.y, 66) - 0.5) * 0.7, left: 0, up: 2, size: 3 }, t);
    }
  }

  // ---- a squad
  addSquad(track, t, clock, lifted) {
    const place = this.spotOf(track, t);
    const isLifted = lifted?.track === track.i && track.isOurs;
    if (isLifted) Object.assign(place, { left: lifted.left, foot: lifted.foot, lift: 7, z: 999, tower: 0 });
    const isUnknown = t < track.knownAt;
    this.addFlag(track, t, clock, place, isUnknown);
    const count = track.figures - track.falls.filter((fall) => fall.t <= t).length;
    for (let k = 0; k < count; k += 1) this.addFigure(track, k, t, clock, isLifted ? place : null);
    if (!this.isCalm || track.falls.length > 0) track.falls.forEach((fall) => this.addFallen(track, fall, t));
    if (isUnknown && !track.isOurs) {
      const sign = battleFigures.words('?', PALETTE.gold[4]);
      const up = this.isCalm ? 0 : Math.round(Math.sin(clock * 2.2 + track.i));
      this.add(place.z + 6, () => this.stamp(sign, place.left - 2, place.foot - 28 + up));
    }
  }

  slotOf(track, k, tower, isUnknown = false) {
    const slots = SCENE_SLOTS[track.unit] ?? SCENE_SLOTS.usual;
    const [x, y] = isUnknown && track.unit !== 'rider' ? SCENE_SLOTS.shadow[k] : slots[k];
    const [towerX, towerY] = SCENE_SLOTS.tower[k] ?? [0, 0];
    return { x: x + (towerX - x) * tower, y: y + (towerY - y) * tower };
  }

  // Everything about one figure. Those at the back do everything a bit later than the first one.
  addFigure(track, k, t, clock, held) {
    const { layout, isCalm } = this;
    const own = track.moves.length > 0 || track.blows.length > 0 ? t - k * 0.055 : t;
    const place = held ?? this.spotOf(track, own);
    const isUnknown = t < track.knownAt;
    if (isUnknown && k >= (track.unit === 'rider' ? 1 : 2)) return;
    const slot = this.slotOf(track, k, place.tower, isUnknown);
    const { view, isFlipped } = this.facing(track, own, place);
    const look = track.looks[k];
    const beat = noiseAt(k, track.i, track.isOurs ? 21 : 22);
    let pose = !isCalm && (clock * (0.75 + beat * 0.25) + beat) % 1 < 0.45 ? 'idle1' : 'idle0';
    let [left, foot, lift, z, alpha] = [place.left + slot.x, place.foot + slot.y, place.lift, place.z + slot.y * 0.9, 1];
    if (place.isMoving) {
      const cycles = track.unit === 'rider' ? 0.75 : 1.5;
      const frame = Math.floor((place.gone * cycles + k * 0.27) * 4) % 4;
      pose = isCalm ? 'walk0' : `${place.isRunning ? 'run' : 'walk'}${frame}`;
      if (track.gone && t > track.gone.t) alpha = this.alphaAtEdge(place);
    } else if (track.gone && track.gone.how !== 'beaten' && t > track.gone.t + 0.3) return;
    const blow = track.blows.findLast((one) => one.t <= own && own < one.end);
    if (blow && !place.isMoving) {
      const { along, up, pose: blowPose } = this.lungeOf(track, blow, own, isCalm);
      const way = layout.way(...blow.way);
      const long = Math.hypot(way.x, way.y) || 1;
      left += (way.x / long) * along;
      foot += (way.y / long) * along * 0.8;
      lift += up;
      if (blow.isOver && up > 2) z += 3;
      if (blowPose !== 'idle0') pose = blowPose;
    }
    const push = this.pushOf(track, t - k * 0.02, isCalm);
    left += push.x;
    foot += push.y;
    if (push.since < 0.3 && !blow && !place.isMoving) pose = 'hurt';
    if (track.cheersAt !== null && own > track.cheersAt + beat * 0.3 && !place.isMoving) {
      const since = (own - track.cheersAt - beat * 0.3) * (1.7 + beat * 0.4);
      const share = since % 1;
      pose = isCalm || share > 0.62 ? 'cheer0' : 'cheer1';
      if (!isCalm && share < 0.62) lift += 5 * arch(share / 0.62);
    }
    if (alpha <= 0) return;
    const settled = shareOf(t, track.knownAt, 0.35);
    this.add(z, () => {
      this.drawShadow(left, foot - place.lift, { rider: 16, dragon: 27 }[track.unit] ?? 9, alpha);
      const y = foot - lift;
      if (isUnknown || (settled < 1 && k < 2)) this.figure(battleFigures.shadow(look, pose, view), left, y, { isFlipped });
      if (!isUnknown) {
        const isFlash = push.since < 0.07;
        this.figure(isFlash ? battleFigures.painted(look, pose, view, '#fffaf0') : battleFigures.frame(look, pose, view), left, y, { isFlipped, alpha: Math.min(alpha, Math.ceil(settled * 4) / 4) });
      }
    });
  }

  // Whoever runs out of the picture is gone at its edge.
  alphaAtEdge({ x }) {
    const out = Math.max(-0.6 - x, x - (FIELD.width - 0.4));
    return out < 0 ? 1 : 1 - Math.floor(clamp(out / 1.6, 0, 1) * 4) / 4;
  }

  drawShadow(left, foot, wide, alpha) {
    const { context } = this;
    context.globalAlpha = 0.24 * alpha;
    this.rect(left - Math.floor(wide / 2), foot - 1, wide, 2, OUTLINE);
    this.rect(left - Math.floor(wide / 2) + 2, foot + 1, wide - 4, 1, OUTLINE);
    context.globalAlpha = 1;
  }

  // He flies back a bit, lies there, and is gone. A horse and a sheep run home instead.
  addFallen(track, { figure, t: start, push }, t) {
    const since = t - start;
    if (since < 0 || since > 2.2) return;
    const place = this.spotOf(track, start);
    const slot = this.slotOf(track, figure, place.tower);
    const look = track.looks[figure];
    const way = this.layout.way(...push);
    const [left, foot] = [place.left + slot.x, place.foot + slot.y - battleGround.liftAt(this.field, place.x, place.y)];
    const isFlipped = way.x > 0.1 || (Math.abs(way.x) <= 0.1 && figure % 2 === 1);
    if (track.unit === 'dragon') { // he has had enough, and flies back to his hill
      const home = this.layout.isUpright ? 1 : -1;
      const share = clamp(since / 1.9, 0, 1);
      const pose = this.isCalm ? 'idle0' : `run${Math.floor(since * 9) % 4}`;
      const alpha = share < 0.7 ? 1 : 1 - Math.floor(clamp((share - 0.7) / 0.3, 0, 1) * 4) / 4;
      if (alpha > 0) this.add(8000, () => this.figure(battleFigures.frame(look, pose, 'side'), left + home * 90 * share ** 1.5, foot - 80 * share ** 1.3, { isFlipped: home < 0, alpha }));
      return;
    }
    if (track.unit === 'sheep' || track.unit === 'rider') {
      const home = this.layout.isUpright ? (track.i % 2 ? 1 : -1) : track.isOurs ? -1 : 1;
      const far = 95 * Math.max(0, since - 0.15) ** 1.4;
      const frame = Math.floor(since * 13) % 4;
      const isSheep = track.unit === 'sheep';
      const animal = isSheep ? battleFigures.frame(look, frame % 2 ? 'cheer1' : 'idle0', 'side') : battleFigures.horse(look, since < 0.18 ? 'wind' : `run${frame}`);
      const alpha = since < 1 ? 1 : 1 - Math.floor(clamp((since - 1) / 0.6, 0, 1) * 4) / 4;
      if (alpha > 0) this.add(place.z + slot.y + 2, () => this.figure(animal, left + home * far, foot - (isSheep && !this.isCalm ? 4 * Math.abs(Math.sin(since * 9)) : 0), { isFlipped: home < 0, alpha }));
      if (isSheep) return;
    }
    const share = shareOf(since, 0, 0.3);
    const isDown = share > 0.5;
    const drop = place.tower > 0 ? place.lift * (1 - share * share) : 0;
    const high = this.isCalm ? 0 : 6 * arch(share) + (since > 0.3 && since < 0.46 ? 1.5 * arch((since - 0.3) / 0.16) : 0) + drop;
    const far = this.isCalm ? 4 : 10 * slowDown(share);
    const alpha = since < 1.1 ? 1 : 1 - Math.floor(clamp((since - 1.1) / 0.6, 0, 1) * 4) / 4;
    if (alpha <= 0) return;
    this.add(isDown ? place.z - 9 : place.z + slot.y, () => {
      const { view, isFlipped: isTurned } = this.facing(track, start, place);
      const [x, y] = [left + way.x * far, foot + way.y * far * 0.6 - high];
      if (isDown) this.figure(battleFigures.lying(look), x, y, { isFlipped, alpha });
      else this.figure(since < 0.07 && !this.isCalm ? battleFigures.painted(look, 'hurt', view, '#fffaf0') : battleFigures.frame(track.unit === 'rider' ? { ...look, unit: 'spear', key: `${look.key} walks` } : look, 'hurt', view), x, y, { isFlipped: isTurned });
    });
  }

  // Every squad has a flag, only people with forks, sheep and dragons have none.
  addFlag(track, t, clock, place, isUnknown) {
    if (['sheep', 'dragon'].includes(track.unit) || (track.unit === 'militia' && track.isOurs)) return;
    const { x: originX, y: originY } = battleFigures.flagSize;
    const at = (spot) => ({ left: spot.left + (track.unit === 'rider' ? -9 : -4) * (1 - spot.tower) - 7 * spot.tower, foot: spot.foot - 6 });
    const { gone } = track;
    if (gone && gone.how !== 'home' && t >= gone.t) {
      const spot = this.spotOf(track, gone.t);
      const { left, foot } = at(spot);
      const share = shareOf(t, gone.t, 0.26);
      const down = foot + 4 - battleGround.liftAt(this.field, spot.x, spot.y) - (spot.lift + 5) * (1 - share * share);
      this.add(spot.z - 10, () => this.stamp(battleFigures.fallenFlag(track.isOurs, track.squad.country), left - 6, down, { originX: 0, originY: 7 }));
      return;
    }
    const { left, foot } = at(place);
    const alpha = place.isMoving && gone ? this.alphaAtEdge(place) : 1;
    if (isUnknown || alpha <= 0) return;
    const wave = this.isCalm ? 0 : Math.floor(clock * 5 + track.i * 1.3) % 4;
    const bob = place.isMoving && !this.isCalm ? Math.abs(Math.sin(place.gone * Math.PI * 1.5)) * 1.5 : 0;
    this.add(place.z - 6, () => this.stamp(battleFigures.flag(track.isOurs, track.squad.country, wave), left, foot - place.lift - bob, { originX, originY, alpha }));
  }

  // ---- arrows, dust, numbers
  addArrow(arrow, t) {
    if (arrow.isFire) {
      this.addFire(arrow, t);
      return;
    }
    const { track, target, figure, t: start, end, high, left, up } = arrow;
    if (t < start || t > end + 1.4) return;
    const from = this.spotOf(track, start);
    const to = this.spotOf(target, end);
    const slot = this.slotOf(track, figure, from.tower);
    const [startX, startY] = [from.left + slot.x + 2, from.foot + slot.y - from.lift - 7];
    const [endX, endY] = [to.left + left, to.foot + up - to.lift - 1];
    const at = (share) => [startX + (endX - startX) * share, startY + (endY - startY) * share - high * arch(share)];
    const draw = (x, y, right, down, long) => {
      for (let i = 0; i < long; i += 1) this.rect(x - right * i, y - down * i, 1, 1, i === 0 ? PALETTE.white[4] : i > long - 2 ? PALETTE.white[3] : PALETTE.wood[4]);
    };
    if (t < end) {
      const share = shareOf(t, start, end - start);
      const [x, y] = at(share);
      const [beforeX, beforeY] = at(share - 0.02);
      const long = Math.hypot(x - beforeX, y - beforeY) || 1;
      this.add(9000, () => {
        draw(x + 1, y + 1, (x - beforeX) / long, (y - beforeY) / long, 6);
        draw(x, y, (x - beforeX) / long, (y - beforeY) / long, 6);
      });
      return;
    }
    // It sticks in the grass for a while and still trembles a bit.
    const since = t - end;
    const [lastX, lastY] = at(0.96);
    const slant = Math.sign(endX - lastX) * Math.min(0.75, Math.abs(endX - lastX) / (Math.abs(endY - lastY) + 0.01));
    const shiver = this.isCalm || since > 0.35 ? 0 : 0.22 * Math.exp(-9 * since) * Math.sin(since * 70);
    if (since > 1.1 && Math.floor(since * 20) % 2) return;
    this.add(to.z + up + 1, () => draw(endX, endY + 1, slant + shiver, 0.8, 6));
  }

  // The breath of a dragon: clouds of fire that begin small and white, and end large and dark.
  addFire({ track, target, t: start, end }, t) {
    const last = end + 0.35;
    if (t < start || t > last) return;
    const [from, to] = [this.spotOf(track, start), this.spotOf(target, end)];
    const way = to.left < from.left ? -1 : 1;
    const isAcross = Math.abs(to.left - from.left) >= Math.abs(to.foot - from.foot);
    const [startX, startY] = [from.left + (isAcross ? way * 20 : way * 12), from.foot - from.lift - 17];
    const [endX, endY] = [to.left, to.foot - to.lift - 6];
    const colors = [PALETTE.gold[4], PALETTE.gold[3], PALETTE.orange[3], PALETTE.orange[2], PALETTE.red[2]];
    this.add(9000, () => {
      for (let i = 0; i < (this.isCalm ? 5 : 16); i += 1) {
        const share = this.isCalm ? i / 5 : (t - start - i * 0.022) / (end - start);
        if (share < 0 || share > 1.25) continue;
        const wide = 2 + 6 * Math.min(1, share);
        const [right, down] = [(noiseAt(i, track.i, 91) - 0.5) * wide * 1.6, (noiseAt(i, track.i, 92) - 0.5) * wide * 1.4];
        const color = colors[Math.min(4, Math.floor(share * 3.4 + noiseAt(i, 3, 93) * 1.2))];
        const [x, y] = [startX + (endX - startX) * share + right, startY + (endY - startY) * share + down];
        this.rect(x - wide / 2, y - wide / 2 + 1, Math.round(wide), Math.max(1, Math.round(wide) - 2), color);
        this.rect(x - wide / 2 + 1, y - wide / 2, Math.max(1, Math.round(wide) - 2), Math.round(wide), color);
      }
    });
  }

  drawPuff({ t: start, x, y, left, up, size }, t) {
    const life = 0.36 + size * 0.09;
    const share = (t - start) / life;
    if (share < 0 || share >= 1 || this.isCalm) return;
    const spot = this.layout.spot(x, y);
    const isSnow = this.land === 'snow' && x > 6;
    const color = isSnow ? '#ffffff' : PALETTE.plaster[3];
    const [px, py] = [spot.x + left, spot.y - 1 - up * share * 2 - share * 3];
    const { context } = this;
    context.globalAlpha = share < 0.6 ? 0.85 : 0.5;
    const wide = size + (share < 0.3 ? 0 : 1);
    if (share < 0.7) {
      this.rect(px - wide, py - wide, wide * 2, Math.ceil(wide * 1.2), color);
      this.rect(px - wide + 1, py - wide - 1, wide * 2 - 2, 1, color);
    } else [[-wide - 1, -1], [wide, -2], [0, -wide - 2]].forEach(([right, down]) => this.rect(px + right, py + down, 1, 1, color));
    context.globalAlpha = 1;
  }

  drawBar(track, t, lifted) {
    if (t < track.knownAt || (track.gone && t >= track.gone.t) || track.unit === 'sheep' || (this.story && t > this.story.endAt + 0.4)) return;
    if (lifted?.track === track.i && track.isOurs) return;
    const place = this.spotOf(track, t);
    const hurt = track.hurts.findLast((one) => one.t <= t);
    if (!hurt) return; // nobody is missing yet, everybody can see that
    const share = hurt.men + (hurt.before - hurt.men) * (1 - smooth(shareOf(t, hurt.t, 0.3)));
    const { width } = SCENE_BAR;
    const [left, top] = [place.left - width / 2, place.foot + SCENE_BAR.below - battleGround.liftAt(this.field, place.x, place.y) - (place.tower > 0.5 ? 26 : 0)];
    this.rect(left - 1, top - 1, width + 2, 4, OUTLINE);
    this.rect(left, top, width, 2, PALETTE.brown[2]);
    this.rect(left, top, Math.max(1, Math.round((width * share) / track.full)), 2, track.isOurs ? PALETTE.leaf[4] : PALETTE.red[4]);
  }

  drawWord({ t: start, track, text, isDouble }, t) {
    const since = t - start;
    if (since < 0 || since > 1) return;
    const place = this.spotOf(track, start);
    const nth = track.hurts.findIndex((hurt) => Math.abs(hurt.t - start) < 0.05);
    const color = isDouble ? PALETTE.gold[4] : track.isOurs ? '#ffb3cf' : '#ffffff';
    const layer = battleFigures.words(isDouble ? `${text}!` : text, color);
    const rise = this.isCalm ? 6 : 13 * slowDown(since);
    const alpha = since < 0.75 ? 1 : 0.5;
    this.stamp(layer, place.left - Math.floor(layer.width / 2) + (nth % 2 ? 6 : -3), place.foot - place.lift - 23 - rise, { alpha });
  }
}
