// What one sees of a hard time: the paper under the goods, the things that good ends leave behind, and the hall and the windows
// themselves. The scene of every hard time has a file of its own in court/hard/. The rules are in hard-times.js.
//
// HARD_SCENES.frost = {
//   picture    rows of letters, see HARD_INK: what the paper shows
//   thing      the same for what a good end leaves. It stands on the ledge over the windows
//   heard      a sound for every day of it, once in the morning
//   sounds     { well, dear, bad }
// and any of these, each of them called with (painter, show). "show" is made in hard-times.js:
//   drawBehindHills, drawBehindTown, drawOverTown   outside of the windows
//   drawInNightSky(painter, show, darkness)         the same when it is dark there
//   drawOnWall, drawBehindPeople, drawInFront       in the hall, from the back to the front
//   drawInDark(painter, show, darkness)             what shines in the evening
//   standing(show)                                  things among the people, see kingdom.js
//   update(delta, show)                             for what happens only now and then
// }
const HARD_SCENES = {};
const HARD_LAYERS = ['drawBehindHills', 'drawBehindTown', 'drawOverTown', 'drawInNightSky', 'drawOnWall', 'drawBehindPeople', 'drawInFront', 'drawInDark'];

// ---- what the scenes draw with
const hardKit = (() => {
  const { pictureOf: outlined, tintDecor } = Keepsakes.kit;
  const HALL_WINDOWS = WINDOWS.filter(({ x }) => x > 40); // the small one behind the throne can hardly be seen
  const HEAD_HEIGHT = { child: 19, old: 22 }; // of the others: 24

  // A layer that is drawn only once for every number.
  const drawnOnce = (draw) => {
    const known = new Map();
    return (number = 0) => {
      if (!known.has(number)) known.set(number, draw(number));
      return known.get(number);
    };
  };
  const roomLayer = (draw) => drawnOnce((number) => {
    const layer = new PixelLayer(VIEW.width, VIEW.height);
    draw(layer, number);
    return layer;
  });
  const picture = (rows) => drawnOnce(() => outlined(rows, HARD_INK));
  const inHall = (rows) => drawnOnce(() => tintDecor(outlined(rows, HARD_INK))); // as dark as the other things on the wall
  const bare = (rows) => drawnOnce(() => outlined(rows, HARD_INK, null)); // for small things outside, where nothing has an outline

  // Calls paint(x, y, distance to the frame) for every square of glass.
  function eachPane(win, paint) {
    for (let y = win.top; y < win.base; y += 1) {
      const half = windowHalfWidth(win, y);
      for (let x = Math.ceil(win.x - half); x < win.x + half; x += 1) paint(x, y, Math.min(x - win.x + half, win.x + half - x - 1, y - win.top, win.base - 1 - y));
    }
  }

  // Whatever paint() draws is only seen on the glass, down to a row: "last" is for what stands in the sky, behind the hills.
  const glass = drawnOnce((last) => {
    const path = new Path2D();
    HALL_WINDOWS.forEach((win) => {
      for (let y = win.top; y < Math.min(win.base, last); y += 1) {
        const half = Math.floor(windowHalfWidth(win, y));
        path.rect((win.x - half) * ROOM_SCALE, (y + CEILING_HEIGHT) * ROOM_SCALE, half * 2 * ROOM_SCALE, ROOM_SCALE);
      }
    });
    return path;
  });
  function onGlass(painter, last, paint) {
    const { context } = painter;
    context.save();
    context.clip(glass(last));
    paint();
    context.restore();
  }

  // Everybody in the hall who is seen, with the place of the head and the body. An animal has no neck that one could draw on.
  function everybody() {
    const { queue, light } = kingdom.game;
    return queue.everyone().flatMap((visitor) => (visitor.partner ? [visitor, visitor.partner] : [visitor])).map((visitor) => {
      const { look, x, y, flipped } = visitor;
      const { lift, sink, headDrop, headShift = 0, bodyShift = 0, headX = 0 } = visitor.motion();
      const isUpright = !look.animal && !look.members;
      const height = isUpright ? HEAD_HEIGHT[look.build] ?? 24 : figureOf(look).height;
      const side = flipped ? -1 : 1;
      const lean = look.build === 'old' ? side * 2 : 0;
      const isSpeaker = visitor === light.speaker;
      return {
        visitor, look, side, isUpright, isSpeaker, y, dim: isSpeaker ? 0 : LIGHT.othersDim * smooth(light.strength),
        neck: { x: x + bodyShift, y: y - height + 9 - lift + sink },
        head: { x: x + bodyShift + headShift + headX + lean, y: y - height - lift + sink + headDrop },
        mouth: isUpright ? { x: x + lean + side * 5, y: y - height + 8 - lift } : { x: x + side * (figureOf(look).front - 1), y: y - height * 0.6 - lift },
      };
    });
  }

  // Draws on the king, who is a little larger than everybody else: stamp(layer, x, y) in the squares of his own drawing.
  function onKing(painter, paint) {
    const { game } = kingdom;
    const { king } = game;
    if (king.feeling.isAway) return;
    const { left, top } = game.kingCorner();
    const growth = KING_SCALE / ROOM_SCALE;
    const { headX, headY } = king.pose();
    const from = { x: king.x - 12, y: king.y - 38 - king.feeling.lift + king.feeling.sink };
    const stampAt = (x, y) => (layer, dx = 0, dy = 0) => painter.stamp(layer, left + (x + dx) * growth, top + (y + dy) * growth - game.seatHeightNow(), KING_SCALE);
    paint({ body: stampAt(from.x, from.y), head: stampAt(from.x + headX + king.feeling.headX, from.y + headY + king.feeling.headDrop) });
  }

  // Some who leave the kingdom, small on the hill, one after the other.
  const WALKER = ['.kk.', '.ss.', 'NBB.', 'NBB.', '.kk.', 'k..k'];
  const walkers = ['b', 'r', 'z', 'u', 'd'].map((color) => bare(WALKER.map((row) => row.replaceAll('B', color))));
  function drawLeaving(painter, since, count, groundAt = nearHillTop) {
    for (let i = 0; i < count; i += 1) {
      const x = 118 + since * 9 - i * 9 - noiseAt(i, 3) * 4;
      if (x < 70 || x > 204) continue;
      const step = wantsLessMotion.matches ? 0 : Math.floor(since * 5 + i) % 2;
      painter.stamp(walkers[i % walkers.length](), x, groundAt(Math.round(clamp(x + 2, 0, VIEW.width - 1))) - 6 - step);
    }
  }

  // Small bits that come down and stay in the air for a while.
  function drift(painter, t, { count, colors, down, aside = 0, sway = 2, seed = 1, top = 8, height = 96, size = 1 }) {
    for (let i = 0; i < count; i += 1) {
      const fallen = (noiseAt(i, seed) * height + t * down * (0.7 + noiseAt(i, seed, 2) * 0.6)) % height;
      const x = (noiseAt(i, seed, 3) * VIEW.width + t * aside + Math.sin(t * 0.9 + i) * sway + VIEW.width * 40) % VIEW.width;
      painter.rect(x, top + fallen, size, size, colors[i % colors.length]);
    }
  }

  const wash = (painter, color, strength) => painter.rect(0, -CEILING_HEIGHT, VIEW.width, VIEW.height + CEILING_HEIGHT, `rgba(${color}, ${strength})`);

  return { HALL_WINDOWS, drawnOnce, roomLayer, picture, inHall, bare, eachPane, onGlass, everybody, onKing, drawLeaving, drift, wash, mix: (from, to, share) => from + (to - from) * clamp(share, 0, 1) };
})();

const hardTimesView = (() => {
  const LEDGE = { x: 78, y: 7, step: 10 }; // the things of the good ends stand on it, one beside the other
  const kinds = Object.keys(HARD_TIMES);
  const things = new Map(); // drawn when they are needed
  const placeOf = (kind) => ({ x: LEDGE.x + kinds.indexOf(kind) * LEDGE.step, y: LEDGE.y });

  const thingOf = (kind) => {
    if (!things.has(kind)) things.set(kind, { onLedge: hardKit.inHall(HARD_SCENES[kind].thing), onCard: hardKit.picture(HARD_SCENES[kind].thing) });
    return things.get(kind);
  };

  kinds.forEach((kind) => {
    const { fact, ...gift } = HARD_TIMES[kind].keepsake;
    KEEPSAKE_GIFTS[fact] = gift;
    KEEPSAKE_SPOTS[fact] = placeOf(kind);
    Keepsakes.cards[fact] = () => thingOf(kind).onCard();
  });

  // The paper has a picture and a title. It hangs there from the moment when the king has heard the news.
  const paper = document.createElement('div');
  let shown = '';
  function showPaper(show) {
    const kind = show?.isKnown ? show.kind : '';
    if (kind === shown) return;
    shown = kind;
    paper.hidden = !kind;
    if (!kind) return;
    paper.innerHTML = `<span class="hard-picture">${pictureOf(hardKit.picture(HARD_SCENES[kind].picture)())}</span><b></b>`;
    paper.querySelector('b').textContent = HARD_TIMES[kind].title;
  }

  // One hears it when the hall fills in the morning, and on the first day after the news.
  let heardOn = 0;
  function hear({ kind, isKnown }) {
    if (!isKnown || heardOn === kingdom.day || kingdom.game.state !== 'arriving' || kingdom.places.isAway) return;
    heardOn = kingdom.day;
    const [name, volume] = HARD_SCENES[kind].heard;
    sound.play(name, { volume, delay: 0.4 });
  }

  const view = {
    start() {
      paper.className = 'hard-paper';
      paper.hidden = true;
      document.querySelector('.hud').append(paper);
    },

    update(delta, show) {
      showPaper(show);
      if (!show) return;
      hear(show);
      HARD_SCENES[show.kind].update?.(delta, show);
    },

    soundOfEnd(kind, end) {
      const [name, volume = 0.5] = HARD_SCENES[kind].sounds[end];
      sound.play(name, { volume, delay: 1.4 });
    },

    standing(show) {
      return (show && HARD_SCENES[show.kind].standing?.(show)) ?? [];
    },
  };
  HARD_LAYERS.forEach((layer) => {
    view[layer] = (painter, show, darkness) => {
      if (show) HARD_SCENES[show.kind][layer]?.(painter, show, darkness);
    };
  });

  const { drawOnWall } = view;
  view.drawOnWall = (painter, show) => {
    drawOnWall(painter, show);
    kinds.filter((kind) => kingdom.has(HARD_TIMES[kind].keepsake.fact)).forEach((kind) => {
      const { x, y } = placeOf(kind);
      const layer = thingOf(kind).onLedge();
      painter.stamp(layer, x - Math.round(layer.width / 2), y - layer.height + 1);
    });
  };
  return view;
})();
