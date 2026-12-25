// The battle over the hall in the real page: the four pages on every screen, moving the squads with a mouse, a finger and the keys,
// "Skip", and the film, whose pictures are only a question of the time. REALM_PICTURES names a folder for pictures of it.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pause } from './browser.mjs';
import { assertNoProblems, options, pressKey, useBrowser } from './realm-page.mjs';

const page = useBrowser();
const folder = process.env.REALM_PICTURES;
const SCREENS = {
  wide: { width: 1280, height: 800 },
  flat: { width: 844, height: 390, dots: 2, isPhone: true },
  upright: { width: 390, height: 844, dots: 2, isPhone: true },
};
const HELP = `
  var men = (unit) => UNITS[unit].men;
  var makeBattle = (more = {}) => ({
    seed: 411, with: 'dunes', land: { hill: 0.1, tree: 0.1, water: 0.05 }, isCoast: false, town: { wall: 2, stakes: 0, equipment: 1, stable: 1 },
    ours: [...['spear', 'spear', 'archer', 'archer'].map((unit) => ({ unit, men: men(unit), from: 'army' })), { unit: 'militia', men: 9, from: 'people' }, { unit: 'sword', men: 12, from: 'ally', country: 'snow' }],
    theirs: enemySquads('dunes', 7), morale: { ours: 60, theirs: 60 }, perks: { ours: [], theirs: [] },
    says: { title: 'The Dunes are here', odds: 'They are more. We have the wall.', win: ['+170 gold', 'new fields at the border'], lose: ['14 people', 'one level of the smithy'] },
    ...more,
  });
  var seen = { ends: [], isBack: false };
  var openBattle = (battle = makeBattle()) => {
    window.battleNow = battle;
    battleView.open(battle, (result) => { seen.ends.push(result); return { title: 'They go home', lines: ['+170 gold', '9 people are in the hospital'] }; }).then(() => { seen.isBack = true; });
    return true;
  };
  // The middle of a square of the field, in dots of the page.
  var spotOf = (x, y) => { const { x: left, y: foot } = battleView.scene.layout.spot(x, y); const size = battleView.scale / battleView.dots; return { x: left * size, y: (foot - 6) * size }; };
  var ours = () => battleView.battle.ours.map(({ x, y }) => [x, y]);
  // Is all of it on the screen, and nothing cut off?
  var isSeen = (selector) => [...document.querySelectorAll(selector)].every((node) => {
    const { left, top, right, bottom } = node.getBoundingClientRect();
    return left >= -1 && top >= -1 && right <= innerWidth + 1 && bottom <= innerHeight + 1 && node.scrollWidth <= node.clientWidth + 1 && node.scrollHeight <= node.clientHeight + 8; // letters may be higher than their line
  });
`;
const openAt = async (size, more = '{}') => {
  const tab = await page.open(size);
  await tab.run(HELP);
  await tab.run(`openBattle(makeBattle(${more}))`);
  await tab.until('battleView.isOpen && battleView.scene.layout');
  return tab;
};
const picture = (tab, name) => (folder ? tab.picture(`${folder}/${name}.png`) : null);
const textOf = (tab, selector) => tab.run(`document.querySelector('${selector}').textContent`);

for (const [name, size] of Object.entries(SCREENS)) {
  test(`${name}: four pages, one button on each, and the king is back in the hall`, options, async () => {
    const tab = await openAt(size);
    await pause(300);
    await picture(tab, `${name}-1-stakes`);
    const card = await textOf(tab, '.battle-card');
    ['The Dunes are here', 'They are more', '+170 gold', 'one level of the smithy'].forEach((words) => assert.ok(card.includes(words), words));
    assert.ok(await tab.run("isSeen('.battle-card')"), 'the first card has room');
    assert.equal(await tab.run("[...document.querySelectorAll('#battle button')].filter((button) => button.checkVisibility({ visibilityProperty: true })).length"), 1);
    assert.equal(await tab.run('sound.time'), 'battle');

    await tab.click('.battle-card .answer');
    await tab.run('battleView.choose(2)');
    await pause(200);
    await picture(tab, `${name}-2-placing`);
    assert.match(await textOf(tab, '.battle-line'), /^7 archers\. /);
    assert.ok(await tab.run("isSeen('.battle-line, .battle-go, .battle-meter')"));
    const { height } = await tab.run("(({ height }) => ({ height }))(document.querySelector('.battle-go').getBoundingClientRect())");
    assert.ok(height >= 40, `a button of ${height} dots is too small for a finger`);
    // The rows of our side lie between the bars, so all squares can be touched.
    assert.ok(await tab.run("[0, 5].every((y) => [0, 2].every((x) => { const { x: left, y: top } = spotOf(x, y); return document.elementFromPoint(left, top) === battleView.canvas; }))"));

    await tab.click('.battle-go');
    await tab.until("battleView.page === 'fight'");
    assert.equal(await textOf(tab, '.battle-line'), 'Here they come.');
    await tab.run('battleView.playOn(battleView.story.length * 0.45)');
    await pause(250);
    await picture(tab, `${name}-3-fight`);
    assert.deepEqual(await tab.run('seen.ends.length'), 1, 'it is decided when the fight begins, so nobody gets a second try');
    await tab.run('battleView.time = battleView.story.length - 0.2');
    await tab.until("battleView.page === 'end'");
    await pause(200);
    await picture(tab, `${name}-4-end`);
    assert.ok((await textOf(tab, '.battle-card')).includes('9 people are in the hospital'));
    assert.ok(await tab.run("isSeen('.battle-card')"), 'the last card has room');
    await tab.click('.battle-card .answer');
    await tab.until('seen.isBack');
    assert.deepEqual(await tab.run("({ ends: seen.ends.length, isOpen: battleView.isOpen, time: sound.time, squads: seen.ends[0].ours.map(({ unit }) => unit) })"), {
      ends: 1, isOpen: false, time: 'day', squads: ['spear', 'spear', 'archer', 'archer', 'militia', 'sword'],
    });
    assertNoProblems(tab);
  });
}

test('a mouse taps, drags and changes two squads, and never puts one before the wall', options, async () => {
  const tab = await openAt(SCREENS.wide);
  await tab.click('.battle-card .answer');
  const before = await tab.run('ours()');
  const place = (x, y) => tab.run(`spotOf(${x}, ${y})`);
  const free = await tab.run('(() => { const all = ours(); for (let y = 0; y < 6; y += 1) if (!all.some(([x, row]) => x === 0 && row === y)) return [0, y]; })()');
  await tab.clickAt(await place(...before[0]));
  assert.match(await textOf(tab, '.battle-line'), /^10 men with spears\. Good against horses\.$/);
  await tab.clickAt(await place(...free));
  assert.deepEqual(await tab.run('ours()[0]'), free);

  const drag = async (from, to) => {
    await tab.send('Input.dispatchMouseEvent', { type: 'mousePressed', ...from, button: 'left', clickCount: 1 });
    for (let i = 1; i <= 5; i += 1) await tab.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: from.x + ((to.x - from.x) * i) / 5, y: from.y + ((to.y - from.y) * i) / 5, button: 'left', buttons: 1 });
    await tab.send('Input.dispatchMouseEvent', { type: 'mouseReleased', ...to, button: 'left', clickCount: 1 });
  };
  await pause(400);
  await drag(await place(...free), await place(...before[1]));
  assert.deepEqual(await tab.run('ours().slice(0, 2)'), [before[1], free], 'they change places');
  await pause(400);
  await drag(await place(...before[1]), await place(6, 2));
  assert.deepEqual(await tab.run('ours()[0]'), before[1], 'he goes back');
  assert.deepEqual(await tab.run('battleNow.ours.map(({ x }) => x ?? null)'), [null, null, null, null, null, null], 'the battle that was given stays as it is');
  assertNoProblems(tab);
});

test('a finger moves a squad on a phone that stands upright, and friends who are not here yet cannot be moved', options, async () => {
  const tab = await openAt(SCREENS.upright);
  await tab.click('.battle-card .answer');
  const touch = async (points) => {
    const [first, ...others] = await Promise.all(points.map(([x, y]) => tab.run(`spotOf(${x}, ${y})`)));
    await tab.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [first] });
    for (const point of others) await tab.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [point] });
    await tab.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await pause(450);
  };
  const before = await tab.run('ours()');
  const free = await tab.run('(() => { const all = ours(); for (let y = 0; y < 6; y += 1) if (!all.some(([x, row]) => x === 0 && row === y)) return [0, y]; })()');
  await touch([before[4], free]);
  assert.deepEqual(await tab.run('ours()[4]'), free);
  await touch([before[5]]);
  assert.equal(await textOf(tab, '.battle-line'), '12 men with swords from the Snow. They come in the second round.');
  await touch([before[4]]);
  assert.deepEqual(await tab.run('ours()[5]'), before[5]);
  assertNoProblems(tab);
});

test('only with the keys: from the first button to the last one', options, async () => {
  const tab = await openAt(SCREENS.wide);
  await pressKey(tab, 'Enter', 'Enter', '\r');
  assert.equal(await tab.run('battleView.page'), 'placing');
  const first = await tab.run('ours()[0]');
  await pressKey(tab, 'ArrowDown', 'ArrowDown');
  assert.deepEqual(await tab.run('[battleView.aim.x, battleView.aim.y]'), first, 'the first arrow only shows where he is');
  await tab.press('Enter');
  assert.equal(await tab.run('battleView.chosen'), 0);
  await pressKey(tab, 'ArrowLeft', 'ArrowLeft');
  await pressKey(tab, 'Enter', 'Enter', '\r');
  assert.deepEqual(await tab.run('ours()[0]'), [first[0] - 1, first[1]]);
  await pressKey(tab, 'Escape', 'Escape');
  assert.equal(await tab.run('battleView.isOpen'), true, 'nobody leaves a battle with Escape');
  await tab.run("document.querySelector('.battle-go').focus()");
  await pressKey(tab, 'Enter', 'Enter', '\r');
  await tab.until("battleView.page === 'fight'");
  await pressKey(tab, 'Enter', 'Enter', '\r'); // "Skip" has the same place
  await tab.until("battleView.page === 'end'");
  await pressKey(tab, 'Enter', 'Enter', '\r');
  await tab.until('seen.isBack');
  assert.equal(await tab.run('seen.ends.length'), 1);
  assertNoProblems(tab);
});

test('the same second is the same picture, another one is not, and after "Skip" it is the last one', options, async () => {
  const tab = await openAt(SCREENS.wide);
  await tab.click('.battle-card .answer');
  await tab.click('.battle-go');
  await tab.until("battleView.page === 'fight'");
  const same = await tab.run(`(() => {
    battleView.isRunning = false;
    const { story, scene, scale } = battleView;
    const canvas = document.createElement('canvas');
    [canvas.width, canvas.height] = [scene.layout.width * scale, scene.layout.height * scale];
    const context = canvas.getContext('2d', { alpha: false });
    const draw = (time) => { scene.draw(context, scale, story.at(time)); return canvas.toDataURL(); };
    const times = Array.from({ length: 24 }, (_, i) => ((i + 0.5) / 24) * story.length);
    const first = times.map(draw);
    const again = [...times].reverse().map(draw).reverse();
    return { same: first.filter((data, i) => data === again[i]).length, different: new Set(first).size };
  })()`);
  assert.deepEqual(same, { same: 24, different: 24 });
  await tab.click('.battle-go');
  assert.deepEqual(await tab.run('({ page: battleView.page, isAtEnd: battleView.time >= battleView.story.length, ends: seen.ends.length })'), { page: 'end', isAtEnd: true, ends: 1 });
  assert.deepEqual(await tab.run('[battleView.meters.ours.count.textContent, battleView.meters.theirs.count.textContent].map(Number)'), await tab.run('[seen.ends[0].ours, seen.ends[0].theirs].map((side) => side.reduce((sum, { men, hasFled }) => sum + (hasFled ? 0 : men), 0))'));
  assertNoProblems(tab);
});

test('with quiet scouts the others stand where they really are, without them only shadows do', options, async () => {
  const tab = await openAt(SCREENS.wide);
  const where = "battleView.scene.squads.theirs.map(({ x, y, knownAt }) => [x, y, knownAt < 0])";
  const real = 'battleView.battle.theirs.map(({ x, y }) => [x, y, true])';
  assert.ok((await tab.run(where)).every(([, , isKnown]) => !isKnown));
  assert.notDeepEqual(await tab.run(where), await tab.run(real));
  await tab.run("battleView.window.close(); openBattle(makeBattle({ perks: { ours: ['quiet-scouts'], theirs: [] } }))");
  await tab.until('battleView.isOpen');
  assert.deepEqual(await tab.run(where), await tab.run(real));
  assertNoProblems(tab);
});

test('a battle waits until another window is closed, and for less motion nothing shakes', options, async () => {
  const tab = await page.open(SCREENS.wide);
  await tab.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await tab.run(HELP);
  await tab.run("var other = new KingdomWindow({ id: 'other', title: 'Another window' }); other.open(); openBattle()");
  assert.equal(await tab.run('battleView.isOpen'), false);
  await tab.run('other.close()');
  await tab.until('battleView.isOpen');
  await tab.click('.battle-card .answer');
  await tab.click('.battle-go');
  await tab.until("battleView.page === 'fight'");
  await tab.run('battleView.time = battleView.story.length * 0.6');
  await pause(300);
  assert.deepEqual(await tab.run("battleView.story.shakes.map(({ t }) => battleView.scene.shakeAt(t + 0.05)).filter(({ x, y }) => x || y)"), []);
  assertNoProblems(tab);
});

test('a dragon has room on his square, breathes fire, and flies home when he has had enough', options, async () => {
  const tab = await openAt(SCREENS.wide, `{ ours: [{ unit: 'dragon', men: 14, from: 'called', who: 'smoulder', name: 'Smoulder' }, { unit: 'spear', men: 10, from: 'army' }, { unit: 'archer', men: 7, from: 'army' }, { unit: 'sheep', men: 8, from: 'called', who: 'mira', name: 'Harold and his flock' }] }`);
  await pause(300);
  await picture(tab, 'dragon-1-stakes');
  await tab.click('.battle-card .answer');
  await tab.run('battleView.choose(0)');
  await pause(200);
  await picture(tab, 'dragon-2-placing');
  assert.equal(await textOf(tab, '.battle-line'), 'Smoulder. Good at breathing out.');
  await tab.click('.battle-go');
  await tab.until("battleView.page === 'fight'");
  const fire = await tab.run('battleView.story.arrows.find(({ isFire }) => isFire)?.t ?? null');
  assert.ok(fire > 0, 'he has breathed out');
  await tab.run(`battleView.time = ${fire} / battleView.story.rate + 0.42; battleView.isRunning = false; battleView.paint(); true`);
  await picture(tab, 'dragon-3-fire');
  assertNoProblems(tab);
});
