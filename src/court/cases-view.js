// What one sees of a small case: the thing that was taken or broken in the middle of the hall, the slate that remembers what the king has
// heard, and in the evening the row of suspects, see cases-lineup.js. The rules are in cases.js, the drawings in cases-scenes.js.
const casesView = (() => {
  const SPOT = { x: 102, y: 106 }; // where the thing stands: beside the king's steps, and out of everybody's way
  const LEDGE = { x: 138, y: 7 }; // the golden ear stands behind the things of the hard times
  const SHADE = 0.4; // the thing stands less in the shade than the people who wait
  const SLATE_SECONDS = 4; // so long a new line is seen on the slate itself
  const thingOf = (kind) => `caseThing-${kind}`;
  const { fact, ...gift } = CASE_KEEPSAKE;
  const drawn = new Map();
  let lineup = null;
  let slate = null; // { root, window }
  let shownNotes = '';
  let openLeft = 0;
  let time = 0;
  let toldOn = 0; // the day on which the sound of the thing was heard

  // ---- the things
  Object.keys(CASES).forEach((kind) => {
    const { held } = CASE_SCENES[kind];
    ITEMS[thingOf(kind)] = rowsItem(11, Math.max(6, 18 - held.length), HARD_INK, held);
  });
  const ear = { onLedge: hardKit.inHall(CASE_SCENES.ear.thing), onCard: hardKit.picture(CASE_SCENES.ear.thing) };
  KEEPSAKE_GIFTS[fact] = gift;
  KEEPSAKE_SPOTS[fact] = LEDGE;
  Keepsakes.cards[fact] = () => ear.onCard();

  // What lies on the floor has no outline, so crumbs and foot prints do not look like stones.
  function sceneOf({ kind, index, truth }) {
    const name = `${kind}~${index}`;
    if (!drawn.has(name)) {
      const size = CASE_SCENE_SIZE;
      const { draw, floor, nods } = CASE_SCENES[kind];
      const [thing, layer] = [new PixelLayer(size, size), new PixelLayer(size + 2, size + 2)];
      floor?.(layer, truth);
      draw(thing, truth);
      layer.outlined((part) => part.stamp(thing, 1, 1));
      drawn.set(name, [layer, nods ? nodding(layer, nods) : layer]);
    }
    return drawn.get(name);
  }

  // The same picture with its upper part one square lower.
  function nodding(layer, rows) {
    const other = new PixelLayer(layer.width, layer.height);
    other.stamp(layer);
    other.context.clearRect(0, 0, layer.width, 1);
    other.context.drawImage(layer.canvas, 0, 0, layer.width, rows, 0, 1, layer.width, rows);
    return other;
  }

  function drawScene(painter, today, dim) {
    const [still, nod] = sceneOf(today);
    const layer = !wantsLessMotion.matches && time % 3.4 > 3 ? nod : still;
    stampShaded(painter, layer, SPOT.x - layer.width / 2, SPOT.y - CASE_SCENE_FLOOR - 1, dim);
  }

  function hear({ kind }) {
    const { state, queue } = kingdom.game;
    if (toldOn === kingdom.day || state !== 'asking' || cases.roleOf(queue.first.request) !== 'call') return;
    toldOn = kingdom.day;
    const [name, volume] = CASE_SCENES[kind].sound;
    sound.play(name, { volume, delay: 0.5 });
  }

  // ---- the slate
  function buildSlate() {
    const root = document.createElement('button');
    root.type = 'button';
    root.className = 'case-slate';
    root.hidden = true;
    const window = new KingdomWindow({ id: 'case-notes', title: CASE_WORDS.slate, className: 'case-notes' });
    window.onOpen = () => writeInto(window.body, notesPage());
    root.addEventListener('click', () => window.open());
    document.querySelector('.hud').append(root);
    slate = { root, window };
  }

  const faceOf = ({ key, signs }) => pictureOf(drawGiver(casePeople.personOf(key, signs).look));
  const noteRow = (line) => `<li>${faceOf(line)}<span><b>${casePeople.personOf(line.key).name}</b>${line.text}</span></li>`;
  const notesPage = () => `<p class="case-title">${cases.today.title}</p><ul>${cases.lines.map(noteRow).join('')}</ul><p class="case-hint">${CASE_WORDS.slateHint}</p>`;

  function showSlate() {
    const { today, now } = cases;
    const notes = today && !now.isOver ? `${today.kind}:${now.notes.join()}` : '';
    if (notes === shownNotes) return;
    const isMore = notes !== '' && shownNotes !== '';
    shownNotes = notes;
    const { root } = slate;
    root.hidden = !now?.notes.length || !notes;
    if (root.hidden) return;
    const { lines } = cases;
    const last = lines.at(-1);
    writeInto(root, `<b>${CASE_WORDS.slate}</b><span class="case-heads">${lines.map(faceOf).join('')}</span><span class="case-new">${faceOf(last)}<i>${last.text}</i></span>`);
    if (!isMore && lines.length > 1) return; // the page was just opened: nothing is new
    openLeft = SLATE_SECONDS;
    root.classList.add('is-open');
    sound.play('chalkmark', { volume: 0.4 });
    if (!wantsLessMotion.matches) root.animate({ translate: ['0 0', '0 -.4em', '0 0', '0 -.15em', '0 0'] }, 420);
  }

  // A clue is written down when the king has heard it, not before.
  function listen() {
    const { state, queue, bubble } = kingdom.game;
    if (state !== 'asking') return;
    const { request } = queue.first;
    const role = cases.roleOf(request);
    if (!role || request.clueAt === undefined || bubble.visitor !== queue.first) return;
    const hasHeard = bubble.lineIndex > request.clueAt || (bubble.lineIndex === request.clueAt && bubble.hasSaidAll);
    if (hasHeard) cases.note(role);
  }

  // ---- the row of suspects
  function followLineup(delta) {
    const { state, queue } = kingdom.game;
    const { request } = queue.first;
    if (!lineup && state === 'asking' && request.suspects) lineup = new CaseLineup(request, request.suspects.map(suspectOf));
    if (!lineup) return;
    const isTold = state !== 'asking' && state !== 'reacting';
    if (isTold) lineup.leave();
    lineup.update(delta);
    if (lineup.isGone) lineup = null;
  }

  // He looks as he looked in the morning, with the mud on his boots.
  function suspectOf(key) {
    const { kind, index, caller } = cases.today;
    const { name, look } = key === caller ? casePeople.personOf(key) : cases.requestOf(`${kind}+${key}~${index}`);
    return { key, name, look };
  }

  const squareAt = ({ clientX, clientY }) => {
    const { left, top, width, height } = kingdom.game.output.canvas.getBoundingClientRect();
    return { x: ((clientX - left) / width) * VIEW.width, y: ((clientY - top) / height) * (VIEW.height + CEILING_HEIGHT) - CEILING_HEIGHT };
  };
  const isOpen = () => Boolean(lineup?.isChoosing) && !document.querySelector('dialog[open]') && !kingdom.places.isAway;
  const point = () => {
    if (lineup.mayPoint() && lineup.sinceChoice >= SECONDS_BEFORE_ANSWER) kingdom.game.answer(true);
  };

  function listenToKing() {
    const stage = document.querySelector('.stage');
    const { acceptButton } = kingdom.game.bubble;
    acceptButton.addEventListener('click', (event) => {
      if (isOpen() && !lineup.mayPoint()) event.stopImmediatePropagation();
    }, { capture: true });
    stage.addEventListener('click', (event) => {
      if (!isOpen() || event.target.closest(PRESSED_PLACES)) return;
      const person = lineup.personAt(squareAt(event));
      if (person && person === lineup.chosen) point();
      else if (person) lineup.choose(person);
    });
    stage.addEventListener('pointermove', (event) => {
      stage.classList.toggle('is-over-suspect', isOpen() && !event.target.closest(PRESSED_PLACES) && Boolean(lineup.personAt(squareAt(event))));
    });
    document.addEventListener('keydown', (event) => {
      if (!isOpen() || event.ctrlKey || event.altKey || event.metaKey) return;
      const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
      if (step) lineup.move(step);
      else if (event.key === 'Enter' && !event.repeat && !event.target.closest?.('button')) point();
      else return;
      event.preventDefault();
    });
  }

  return {
    thingOf,
    sceneOf,

    start() {
      buildSlate();
      listenToKing();
    },

    update(delta) {
      time += delta;
      openLeft -= delta;
      if (openLeft <= 0) slate.root.classList.remove('is-open');
      const { today } = cases;
      if (today) {
        listen();
        hear(today);
        followLineup(delta);
      }
      showSlate();
    },

    // After "Point at one" or "Let them all go".
    judged(accepted) {
      lineup?.answered(accepted);
    },

    get standing() {
      const { today } = cases;
      if (!today) return [];
      if (!lineup) return cases.now.isOver ? [] : [{ y: SPOT.y, draw: (painter, levels, { dim = 0 }) => drawScene(painter, today, dim * SHADE) }];
      lineup.takeOver();
      return lineup.standing;
    },

    drawOnWall(painter) {
      if (!kingdom.has(fact)) return;
      const layer = ear.onLedge();
      painter.stamp(layer, LEDGE.x - Math.round(layer.width / 2), LEDGE.y - layer.height + 1);
    },

    drawInFront(painter) {
      lineup?.drawArrow(painter);
    },
  };
})();
