// What the admin panel offers, and the mark that it leaves in a save. The panel itself is tested in tests/browser.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Device, SaveServer } from './album/device.mjs';
import { loadGame } from './load-game.mjs';
import { openPage } from './open-page.mjs';

const plain = (value) => JSON.parse(JSON.stringify(value));
const run = loadGame({ without: ['src/day-plan.js'], more: ['src/lasting/keepsakes.js', 'src/panel/things.js', 'src/panel/kingdom.js', 'src/panel/parts.js'] });
const guests = run('new GuestBook().guests');
const things = plain(run('Object.values(PANEL_LASTING).flat()'));

test('every thing belongs to a visit that exists, and no visit stands there twice', () => {
  things.forEach(({ guest, visit, title }) => {
    assert.ok(guests.has(guest), `${title}: nobody is called ${guest}`);
    assert.ok(visit >= 1 && visit <= guests.get(guest).visits.length, `${title}: there is no visit ${visit}`);
  });
  const visits = things.map(({ guest, visit }) => `${guest} ${visit}`);
  assert.equal(new Set(visits).size, visits.length);
});

test('whoever adds something to the game can be found in the panel', () => {
  const openers = plain(run('[...PANEL_PLACES, ...PANEL_HARBOUR]')).map(({ effect }) => effect);
  const lastingGuests = [...guests.values()].filter(({ role, comesToCourt }) => role === 'lasting' && comesToCourt);
  const missing = lastingGuests.filter(({ id, visits }) => {
    const isInList = things.some(({ guest }) => guest === id);
    const isOpener = visits.some(({ effect }) => openers.includes(effect));
    return !isInList && !isOpener;
  });
  assert.deepEqual(missing.map(({ id }) => id), []);
  const givers = Object.values(plain(run('KEEPSAKE_GIVERS'))).filter((id) => id !== run('NOBODY'));
  const withoutThing = givers.filter((id) => !things.some(({ guest }) => guest === id));
  assert.deepEqual(withoutThing, []);
  assert.deepEqual(openers.sort(), Object.keys(run('PLACE_CHAPTERS')).sort());
});

test('only whole numbers between the limits are taken', () => {
  const read = (text) => run('readPanelNumber')(text, { least: 0, most: 999999999 });
  assert.equal(read('0'), 0);
  assert.equal(read(' 1 000,000 '), 1000000);
  assert.equal(read('999999999'), 999999999);
  ['', '-1', '1.5', '1e5', 'ten', '1000000000', '99999999999999999999'].forEach((text) => assert.equal(read(text), null, text));
});

test('amounts go as far as the rules of the game let them', () => {
  const limitsOf = run('panelLimitsOf');
  const lowest = Object.entries(run('STOCK_LIMITS'));
  lowest.forEach(([key, least]) => assert.equal(limitsOf(key).least, least, key));
  assert.equal(limitsOf('gold').most, 999999999);
  [0, 10, 100, 5000].forEach((people) => {
    const { most } = limitsOf('happiness');
    const start = { gold: 0, bread: 0, wood: 0, people, happiness: 0 };
    const kept = run('amountsAfter')(start, { happiness: 999999 }).happiness;
    assert.equal(most, kept, `${people} people`);
  });
  assert.equal(limitsOf('happiness').most, 100);
});

test('a minus sign is read, with both signs', () => {
  const read = (text) => run('readPanelNumber')(text, { least: -200, most: 500 });
  assert.equal(read('-200'), -200);
  assert.equal(read('\u22125'), -5);
  assert.ok(Object.is(read('-0'), 0));
  assert.equal(read('-201'), null);
  assert.equal(read('5-'), null);
});

test('the mark is allowed in a save, and a save without it is as good as before', async () => {
  const page = await openPage();
  const kingdom = page.save();
  const isKingdom = page.run('isKingdom');
  assert.equal(page.run('SAVE_VERSION'), 2);
  assert.ok(isKingdom(kingdom));
  assert.ok(isKingdom({ ...kingdom, panelChanges: 3 }));
  assert.ok(!isKingdom({ ...kingdom, panelChanges: 0 }));
  assert.ok(!isKingdom({ ...kingdom, panelChanges: 'yes' }));
});

function changeWithPanel(device, code = '') {
  device.run(`${code}; kingdomSave.panelChanges += 1`);
  device.save();
}

test('an untouched kingdom has no mark, and a mark stays when the page is opened again', () => {
  const device = new Device();
  assert.ok(!('panelChanges' in device.saved));
  changeWithPanel(device);
  device.open();
  device.save();
  assert.equal(device.saved.panelChanges, 1);
});

test('the account and the other device keep the mark', async () => {
  const server = new SaveServer();
  const home = new Device({ server });
  const phone = new Device({ server });
  await home.sync('Anna');
  await phone.sync('Anna');
  changeWithPanel(home);
  await home.sync('Anna');
  assert.equal(server.saves.get('Anna').kingdom.panelChanges, 1);
  await phone.sync('Anna');
  assert.equal(phone.saved.panelChanges, 1);
  phone.meet('a-quiet-stranger');
  await phone.sync('Anna');
  assert.equal(server.saves.get('Anna').kingdom.panelChanges, 1);
});

test('a face that the panel took out does not come back from the account', async () => {
  const server = new SaveServer();
  const home = new Device({ server });
  home.meet('a-quiet-stranger');
  home.meet('chestnut');
  await home.sync('Anna');
  changeWithPanel(home, "album.records.faces.delete('chestnut')");
  await home.sync('Anna');
  assert.deepEqual(home.names, ['a-quiet-stranger']);
  assert.deepEqual(server.facesOf('Anna'), ['a-quiet-stranger']);
  home.open();
  await home.sync('Anna');
  assert.deepEqual(home.names, ['a-quiet-stranger']);
});

test('taking the kingdom of the account forgets the copy, because it belongs to another one', async () => {
  const server = new SaveServer();
  const home = new Device({ server });
  const phone = new Device({ server });
  await home.sync('Anna');
  await phone.sync('Anna');
  home.meet('a-quiet-stranger');
  await home.sync('Anna');
  const removed = [];
  phone.run('var sessionStorage = null');
  phone.run('(storage) => { sessionStorage = storage; }')({ removeItem: (key) => removed.push(key) });
  await phone.sync('Anna');
  assert.deepEqual(phone.names, ['a-quiet-stranger']);
  assert.deepEqual(removed, ['king-game-before-panel']);
});
