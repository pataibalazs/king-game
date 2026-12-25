// The admin page in a real Chrome, with the make-believe server of ?demo and with a small one that answers like the real one.
import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { ROOT } from '../load-game.mjs';
import { CHROME, openBrowser, pause, startServer } from './browser.mjs';

const options = { skip: CHROME ? false : 'no Chrome on this computer' };
const WIDE = { width: 1400, height: 900 };
const PHONE = { width: 390, height: 844, dots: 2, isPhone: true };
const IS_OPEN = "!document.getElementById('workshop').hidden && document.querySelectorAll('.day').length === 30";
let browser;
let server;
let answers; // what the server of the test says: { me, plan, save }

before(async () => {
  if (!CHROME) return;
  browser = await openBrowser();
  server = await startServer((request, body) => {
    const { pathname, searchParams } = new URL(request.url, 'http://localhost');
    const key = pathname === '/api/me' ? 'me' : { GET: 'plan', PUT: 'save' }[request.method];
    return answers[key](body, searchParams, request);
  });
});
after(async () => {
  await browser?.close();
  server?.close();
});

const readDays = (tab) => tab.run(`[...document.querySelectorAll('.day')].map((day) => ({
  date: day.dataset.date,
  guests: [...day.querySelectorAll('.guest')].map((guest) => guest.dataset.id),
  isChanged: day.classList.contains('is-changed'),
  isLocked: day.classList.contains('is-locked'),
}))`);
const stateText = (tab) => tab.run("document.getElementById('save-state').textContent");
const realProblems = (tab) => tab.problems.filter((text) => !text.includes('favicon'));
const buttonOf = (date, action) => `[data-date="${date}"] [data-action="${action}"]`;
const guestsOf = (days, date) => days.find((day) => day.date === date).guests;

async function openDemo(size = WIDE) {
  const tab = await browser.newPage(size);
  await tab.goTo(`${server.address}/admin.html?demo`);
  await tab.until(IS_OPEN);
  return tab;
}

for (const [name, size] of Object.entries({ WIDE, PHONE })) {
  test(`${name}: generate, roll again, clear, lock, undo, save and load again`, options, async () => {
    const tab = await openDemo(size);
    assert.equal(await stateText(tab), 'Minden el van mentve');
    await tab.click('#roll-all');
    const month = await readDays(tab);
    month.forEach(({ guests, isChanged }) => {
      assert.equal(guests.length, 7);
      assert.ok(isChanged);
    });
    assert.equal(await stateText(tab), '30 nap nincs elmentve');

    const [first, second, third] = month.map(({ date }) => date);
    await tab.click(buttonOf(second, 'roll'));
    const rolled = await readDays(tab);
    assert.notDeepEqual(guestsOf(rolled, second), guestsOf(month, second));
    assert.deepEqual(guestsOf(rolled, first), guestsOf(month, first));

    await tab.click('#undo');
    assert.deepEqual(await readDays(tab), month);

    await tab.click(buttonOf(first, 'lock'));
    await tab.click('#roll-all');
    const again = await readDays(tab);
    assert.deepEqual(guestsOf(again, first), guestsOf(month, first), 'a locked day stays');
    assert.notDeepEqual(guestsOf(again, third), guestsOf(month, third));

    await tab.click(buttonOf(third, 'clear'));
    assert.deepEqual(guestsOf(await readDays(tab), third), []);
    await tab.click('#roll-empty');
    const filled = await readDays(tab);
    assert.equal(guestsOf(filled, third).length, 7);
    filled.filter(({ date }) => date !== third).forEach(({ date, guests }) => assert.deepEqual(guests, guestsOf(again, date)));

    await tab.click('#save');
    await tab.until("document.getElementById('save-state').textContent === 'Minden el van mentve'");
    assert.ok((await readDays(tab)).every(({ isChanged }) => !isChanged));
    await tab.reload();
    await tab.until(IS_OPEN);
    assert.deepEqual(tab.dialogs, [], 'no warning when everything is saved');
    const loaded = await readDays(tab);
    assert.deepEqual(loaded.map(({ guests }) => guests), filled.map(({ guests }) => guests));
    assert.ok(loaded[0].isLocked, 'the lock is remembered');
    assert.deepEqual(realProblems(tab), []);
  });

  test(`${name}: nothing is wider than the page, no name is cut, everybody has feet`, options, async () => {
    const tab = await openDemo(size);
    await tab.click('#roll-all');
    await tab.click('.day:nth-child(3) .guest');
    const cut = await tab.run(`(() => {
      const isCut = (node) => node.scrollWidth > node.clientWidth + 1;
      const texts = document.querySelectorAll('.guest-name, .guest-role, .day-head, .button, .card, .chip, .facts li, .people li, .period, .current, .day');
      return [...texts].filter((node) => node.offsetParent && isCut(node)).map((node) => node.textContent.slice(0, 40));
    })()`);
    assert.deepEqual(cut, []);
    const [content, screen] = await tab.run('[document.documentElement.scrollWidth, innerWidth]');
    assert.equal(content, screen);
    // Every dot of the drawing has to be in the picture, down to the shoes.
    const cutPictures = await tab.run(`(async () => {
      const { plannableGuests } = await import('/src/admin/guests.js');
      const { drawGuest, pictureOf } = await import('/src/admin/guest-pictures.js');
      const dotsOf = (context, width, height) => {
        const { data } = context.getImageData(0, 0, width, height);
        return data.filter((value, i) => i % 4 === 3 && value > 0).length;
      };
      const cut = [];
      for (const guest of plannableGuests().values()) {
        const { address, width, height } = pictureOf(guest);
        const image = new Image();
        image.src = address;
        await image.decode();
        const picture = new PixelLayer(width, height);
        picture.context.drawImage(image, 0, 0);
        const whole = drawGuest(guest.look);
        const isWhole = dotsOf(picture.context, width, height) === dotsOf(whole.context, whole.width, whole.height);
        if (!isWhole) cut.push(guest.id);
      }
      return cut;
    })()`);
    assert.deepEqual(cutPictures, []);
  });
}

test('swap a guest with search and filters, change the order, take one out, add one', options, async () => {
  const tab = await openDemo();
  await tab.click('#roll-all');
  const [{ date, guests }] = await readDays(tab);
  const place = (index) => `[data-date="${date}"] .guests li:nth-child(${index + 1}) .guest`;
  const now = async () => guestsOf(await readDays(tab), date);
  const choices = [['bertha-sudds', 'bérthá'], ['paloma-daub', 'coco SPLÁTT'], ['a-quiet-stranger', 'díogenes'], ['chestnut', 'chéstnut'], ['chancellor-quillby', 'lord REDTÁPE'], ['fungilina', 'fungílina'], ['bumbles', 'BÚMBLES'], ['doc-tremor', 'doc trémor']];
  const wanted = choices.find(([id]) => !guests.includes(id)); // the days are drawn by chance

  await tab.click(place(1));
  await tab.type(wanted[1]);
  assert.deepEqual(await tab.run("[...document.querySelectorAll('.card')].map((card) => card.dataset.id)"), [wanted[0]]);
  await tab.click(`.card[data-id="${wanted[0]}"]`);
  const swapped = guests.map((id, i) => (i === 1 ? wanted[0] : id));
  assert.deepEqual(await now(), swapped);
  assert.equal(await tab.run("document.getElementById('picker').open"), false);

  await tab.click(place(1));
  await tab.click('[data-action="later"]');
  await tab.click('[data-action="later"]');
  const moved = [swapped[0], swapped[2], swapped[3], swapped[1], ...swapped.slice(4)];
  assert.deepEqual(await now(), moved);
  await tab.click('[data-action="remove"]');
  assert.deepEqual(await now(), moved.filter((_, i) => i !== 3));
  assert.match(await tab.run(`document.querySelector('[data-date="${date}"] .remark').textContent`), /Csak 6 vendég/);

  await tab.click(`[data-date="${date}"] .add-button`);
  await tab.click('[data-group="special"]');
  const shown = await tab.run("[...document.querySelectorAll('.card')].map((card) => card.dataset.id)");
  assert.ok(shown.length > 0 && shown.length < 10);
  await tab.click('[data-group="all"]');
  await tab.choose('.filters select', 'trade');
  const isOneRole = await tab.run("[...document.querySelectorAll('.card')].every((card) => /döntős/.test(card.textContent))");
  assert.ok(isOneRole, 'only this role is left');
  const free = await tab.run("document.querySelector('.card:not(:disabled)').dataset.id");
  await tab.click(`.card[data-id="${free}"]`);
  assert.equal((await now()).at(-1), free);
  for (let i = 0; i < 5; i += 1) await tab.click('#undo');
  assert.deepEqual(await now(), guests);
});

test('the order changes by dragging too', options, async () => {
  const tab = await openDemo();
  await tab.click('#roll-all');
  const [{ date, guests }] = await readDays(tab);
  await tab.run(`(() => {
    const rows = document.querySelectorAll('[data-date="${date}"] .guests li');
    const data = new DataTransfer();
    const send = (row, type) => row.dispatchEvent(new DragEvent(type, { bubbles: true, cancelable: true, dataTransfer: data }));
    send(rows[0], 'dragstart');
    send(rows[2], 'dragover');
    send(rows[2], 'drop');
  })()`);
  const [a, b, c, ...rest] = guests;
  assert.deepEqual(guestsOf(await readDays(tab), date), [b, c, a, ...rest]);
});

test('paging keeps the changes, and the past can only be looked at', options, async () => {
  const tab = await openDemo();
  await tab.click('#roll-all');
  const month = await readDays(tab);
  await tab.click('#later');
  await tab.until(`document.querySelector('.day').dataset.date > '${month[29].date}'`);
  await tab.click('#roll-all');
  const next = await readDays(tab);
  const lastDay = month[29].guests;
  assert.ok(next[0].guests.every((id) => !lastDay.includes(id)), 'no one on two days in a row, also between two months');
  assert.equal(await stateText(tab), '60 nap nincs elmentve');
  await tab.click('#earlier');
  await tab.until(`document.querySelector('.day').dataset.date === '${month[0].date}'`);
  assert.deepEqual(await readDays(tab), month);
  await tab.click('#earlier');
  await tab.until(`document.querySelector('.day').dataset.date < '${month[0].date}'`);
  assert.equal(await tab.run("document.querySelectorAll('.day-buttons button, .day .link').length"), 0);
  assert.equal(await tab.run("document.getElementById('roll-all').disabled"), true);
});

test('leaving with changes gives a warning', options, async () => {
  const tab = await openDemo();
  await tab.click('#roll-all');
  await tab.reload();
  assert.deepEqual(tab.dialogs, ['beforeunload']);
});

test('opened as a file the page says that it needs a web address', options, async () => {
  const tab = await browser.newPage(PHONE);
  await tab.goTo(`file://${ROOT}/admin.html?demo`);
  await tab.until("document.getElementById('gate').textContent.includes('csak webcímről')");
});

test('who may come in', options, async () => {
  const gateText = async (address) => {
    const tab = await browser.newPage(PHONE);
    await tab.goTo(server.address + address);
    await tab.until("document.querySelector('#gate h2').textContent !== 'Betöltés…'");
    const [text, link, isOpen] = await tab.run("[document.getElementById('gate').textContent, document.querySelector('#gate a')?.getAttribute('href') ?? '', !document.getElementById('workshop').hidden]");
    assert.equal(isOpen, false);
    return { text, link };
  };
  const visitor = await gateText('/admin.html?demo=visitor');
  assert.match(visitor.text, /Lépj be/);
  assert.match(visitor.link, /^\/api\/auth\/google/);
  assert.match((await gateText('/admin.html?demo=player')).text, /nem szerkesztheti/);
  assert.match((await gateText('/admin.html?demo=broken')).text, /nem érjük el/);
  answers = { me: () => ({ body: { loginReady: false, user: null } }) };
  assert.match((await gateText('/admin.html')).text, /nincs bekapcsolva/);
  const admin = { loginReady: true, user: { name: 'Admin', picture: '', isAdmin: true } };
  answers = { me: () => ({ body: admin }), plan: () => ({ status: 500 }) };
  assert.match((await gateText('/admin.html')).text, /Nem sikerült betölteni/);
});

test('with a server: the right requests, and nothing is lost when saving fails', options, async () => {
  const stored = {};
  const seen = [];
  let status = 503;
  const admin = { loginReady: true, user: { name: '<b>Admin</b>', picture: '', isAdmin: true } };
  answers = {
    me: () => ({ body: admin }),
    plan: (body, params) => {
      seen.push([params.get('from'), params.get('to')]);
      return { body: { days: { ...stored } } };
    },
    save: (body, params, request) => {
      if (status !== 200) return { status, body: { error: 'no' } };
      assert.equal(request.headers['content-type'], 'application/json');
      Object.entries(body.days).forEach(([date, ids]) => { stored[date] = ids; });
      return { body: { saved: Object.keys(body.days).length } };
    },
  };
  const tab = await browser.newPage(WIDE);
  await tab.goTo(`${server.address}/admin.html`);
  await tab.until(IS_OPEN);
  assert.equal(await tab.run("document.getElementById('user').textContent"), '<b>Admin</b>');
  const [[from, to]] = seen;
  assert.equal((Date.parse(to) - Date.parse(from)) / 86400000 + 1, 62, 'never more days than the server gives');
  await tab.click('#roll-all');
  const month = await readDays(tab);
  await tab.click('#save');
  await tab.until("document.getElementById('notice').classList.contains('is-problem')");
  assert.equal(await stateText(tab), '30 nap nincs elmentve');
  status = 200;
  await tab.click('#save');
  await tab.until("document.getElementById('save-state').textContent === 'Minden el van mentve'");
  month.forEach(({ date, guests }) => assert.deepEqual(stored[date], guests));
  await tab.click(buttonOf(month[4].date, 'clear'));
  await tab.click('#save');
  await tab.until("document.getElementById('save-state').textContent === 'Minden el van mentve'");
  assert.equal(stored[month[4].date], null);
  await pause(50);
});
