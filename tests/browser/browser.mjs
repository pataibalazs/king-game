// Drives a real Chrome without any package: a small server for the files, and Chrome's own protocol through a pipe.
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, normalize } from 'node:path';
import { gameFile, ROOT } from '../load-game.mjs';

const CHROME_PLACES = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
];
export const CHROME = CHROME_PLACES.find((place) => place && existsSync(place));
// A page behind another window would get no frames, and the game would stand still.
const ALWAYS_AWAKE = ['--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', '--disable-background-timer-throttling'];
// Under a real name the game behaves as on the live address and asks for a sign-in, see src/gate.js. Under 127.0.0.1 it does not.
const LIVE_NAME = 'king.test';
const NAMES = `--host-resolver-rules=MAP ${LIVE_NAME} 127.0.0.1`;
const FILE_TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mp3': 'audio/mpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2',
};
const KEYS = {
  a: { code: 'KeyA', number: 65, text: 'a' },
  d: { code: 'KeyD', number: 68, text: 'd' },
  ' ': { code: 'Space', number: 32, text: ' ' },
  Enter: { code: 'Enter', number: 13, text: '\r' },
  Escape: { code: 'Escape', number: 27, text: '' },
};
// For tests that press the buttons of whoever comes: then one press is always one decision.
// Sellers and the Dark One, who need more than one, have their own tests in missions.test.mjs.
export const ONE_PRESS_DECIDES = `{
  const waiting = game.queue.visitors.map(({ request }) => request);
  const known = [...audience.guestBook.guests.values()].flatMap(({ visits }) => visits);
  [...waiting, ...known].forEach((request) => { delete request.sells; delete request.questions; });
}`;

export const pause = (milliseconds) => new Promise((resolve) => { setTimeout(resolve, milliseconds); });

// Addresses that show another file, as on the real server: / is the front page and /play is the game.
function fileFor(pathname) {
  const file = join(ROOT, 'vercel.json');
  if (!existsSync(file)) return pathname === '/' ? '/index.html' : pathname;
  const { routes = [], rewrites = [] } = JSON.parse(readFileSync(file, 'utf8'));
  const route = routes.find(({ src }) => new RegExp(src).test(pathname));
  const rewrite = rewrites.find(({ source }) => source === pathname);
  const wanted = route?.dest ?? rewrite?.destination ?? pathname;
  return wanted === '/' ? '/index.html' : wanted;
}

// The same rules for scripts and pictures as on the real server, when they are known.
function realHeaders() {
  const file = join(ROOT, 'vercel.json');
  if (!existsSync(file)) return {};
  const { headers = [] } = JSON.parse(readFileSync(file, 'utf8'));
  const forEverything = headers.find(({ source }) => source === '/(.*)');
  const pairs = (forEverything?.headers ?? []).map(({ key, value }) => [key, value]);
  return Object.fromEntries(pairs);
}

// api(request, body) returns { status, body, delay } for an address under /api/, or nothing for a 404.
export async function startServer(api = () => null) {
  const headers = realHeaders();
  const server = createServer(async (request, response) => {
    const { pathname } = new URL(request.url, 'http://localhost');
    if (pathname.startsWith('/api/')) {
      const chunks = [];
      for await (const chunk of request) chunks.push(chunk);
      const text = Buffer.concat(chunks).toString();
      const answer = await api(request, text ? JSON.parse(text) : null);
      if (answer?.delay) await pause(answer.delay);
      response.writeHead(answer?.status ?? (answer ? 200 : 404), { 'Content-Type': 'application/json' });
      response.end(JSON.stringify(answer?.body ?? { error: 'not found' }));
      return;
    }
    const wanted = fileFor(pathname);
    const file = gameFile(normalize(wanted));
    if (!file.startsWith(ROOT) || !existsSync(file)) {
      response.writeHead(404);
      response.end();
      return;
    }
    response.writeHead(200, { ...headers, 'Content-Type': FILE_TYPES[extname(file)] ?? 'application/octet-stream', 'Cache-Control': 'no-store' });
    response.end(readFileSync(file));
  });
  await new Promise((resolve) => { server.listen(0, '127.0.0.1', resolve); });
  const { port } = server.address();
  return { address: `http://127.0.0.1:${port}`, liveAddress: `http://${LIVE_NAME}:${port}`, close: () => server.close() };
}

export async function openBrowser() {
  const profile = mkdtempSync(join(tmpdir(), 'king-game-chrome-'));
  const options = ['--headless=new', '--remote-debugging-pipe', '--mute-audio', '--hide-scrollbars', '--no-first-run', NAMES, ...ALWAYS_AWAKE, `--user-data-dir=${profile}`, 'about:blank'];
  const chrome = spawn(CHROME, options, { stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'] });
  const [, , , toChrome, fromChrome] = chrome.stdio;
  const waiting = new Map();
  const listeners = new Set();
  let nextId = 1;
  let rest = '';
  fromChrome.on('data', (data) => {
    const messages = (rest + data).split('\0');
    rest = messages.pop();
    messages.forEach((text) => {
      const message = JSON.parse(text);
      const answer = waiting.get(message.id);
      waiting.delete(message.id);
      if (!answer) listeners.forEach((listen) => listen(message));
      else if (message.error) answer.reject(new Error(message.error.message));
      else answer.resolve(message.result);
    });
  });
  const send = (method, params = {}, sessionId = undefined) => new Promise((resolve, reject) => {
    const id = nextId;
    nextId += 1;
    waiting.set(id, { resolve, reject });
    toChrome.write(`${JSON.stringify({ id, method, params, sessionId })}\0`);
  });
  const close = async () => {
    const closed = new Promise((resolve) => { chrome.once('exit', resolve); });
    await send('Browser.close').catch(() => {});
    await closed;
    rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  };
  const newPage = (options) => Tab.open({ send, listeners }, options);
  return { newPage, close };
}

class Tab {
  // before: code that runs in the page before everything else
  static async open({ send, listeners }, { width = 1400, height = 900, dots = 1, isPhone = false, before = '' } = {}) {
    const { browserContextId } = await send('Target.createBrowserContext');
    const { targetId } = await send('Target.createTarget', { url: 'about:blank', browserContextId });
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
    const tab = new Tab((method, params) => send(method, params, sessionId));
    tab.close = () => send('Target.closeTarget', { targetId });
    listeners.add((message) => { if (message.sessionId === sessionId) tab.hear(message); });
    await Promise.all(['Page.enable', 'Runtime.enable', 'Log.enable'].map((method) => tab.send(method)));
    await tab.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: dots, mobile: isPhone });
    await tab.send('Emulation.setFocusEmulationEnabled', { enabled: true });
    if (isPhone) await tab.send('Emulation.setTouchEmulationEnabled', { enabled: true });
    if (before) await tab.send('Page.addScriptToEvaluateOnNewDocument', { source: before });
    return tab;
  }

  constructor(send) {
    this.send = send;
    this.problems = []; // errors of scripts and files that are missing
    this.dialogs = []; // warnings when a page is left
    this.isLoaded = null;
  }

  hear({ method, params }) {
    if (method === 'Page.loadEventFired') this.isLoaded?.();
    if (method === 'Runtime.exceptionThrown') this.problems.push(params.exceptionDetails.exception?.description ?? params.exceptionDetails.text);
    if (method === 'Log.entryAdded' && params.entry.level === 'error') this.problems.push(`${params.entry.text} ${params.entry.url ?? ''}`);
    if (method === 'Page.javascriptDialogOpening') {
      this.dialogs.push(params.type);
      this.send('Page.handleJavaScriptDialog', { accept: true });
    }
  }

  async waitForLoad(act) {
    const loaded = new Promise((resolve) => { this.isLoaded = resolve; });
    await act();
    await loaded;
  }

  goTo(url) {
    return this.waitForLoad(() => this.send('Page.navigate', { url }));
  }

  reload() {
    return this.waitForLoad(() => this.send('Page.reload'));
  }

  async run(code) {
    const { result, exceptionDetails } = await this.send('Runtime.evaluate', { expression: code, awaitPromise: true, returnByValue: true, userGesture: true });
    if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
    return result.value;
  }

  // Waits until a piece of code gives something true, and returns it.
  async until(code, seconds = 10) {
    const end = Date.now() + seconds * 1000;
    while (Date.now() < end) {
      const value = await this.run(`(() => { try { return ${code}; } catch { return null; } })()`);
      if (value) return value;
      await pause(30);
    }
    throw new Error(`waited in vain for: ${code}`);
  }

  // A real click of the mouse in the middle of an element, so nothing may lie over it.
  async click(selector) {
    const place = await this.run(`(() => {
      const node = document.querySelector(${JSON.stringify(selector)});
      if (!node) return null;
      node.scrollIntoView({ block: 'center' });
      const { left, top, width, height } = node.getBoundingClientRect();
      return { x: left + width / 2, y: top + height / 2 };
    })()`);
    if (!place) throw new Error(`nothing to click: ${selector}`);
    await this.clickAt(place);
  }

  // The same place of the page, whatever lies there.
  async clickAt(place) {
    const mouse = { ...place, button: 'left', clickCount: 1 };
    await this.send('Input.dispatchMouseEvent', { type: 'mouseMoved', ...place });
    await this.send('Input.dispatchMouseEvent', { type: 'mousePressed', ...mouse });
    await this.send('Input.dispatchMouseEvent', { type: 'mouseReleased', ...mouse });
  }

  // A real key. "times" more than one is a key that is held down.
  async press(key, { times = 1, withControl = false } = {}) {
    const { code, number, text } = KEYS[key];
    const modifiers = withControl ? 2 : 0;
    const values = { key, code, windowsVirtualKeyCode: number, modifiers };
    const written = withControl ? {} : { text };
    for (let i = 0; i < times; i += 1) await this.send('Input.dispatchKeyEvent', { type: 'keyDown', ...values, ...written, autoRepeat: i > 0 });
    await this.send('Input.dispatchKeyEvent', { type: 'keyUp', ...values });
  }

  async choose(selector, value) {
    await this.run(`{
      const select = document.querySelector(${JSON.stringify(selector)});
      select.value = ${JSON.stringify(value)};
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }`);
  }

  async type(text) {
    await this.send('Input.insertText', { text });
  }

  async picture(file, { whole = false } = {}) {
    const { data } = await this.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: whole, ...(whole && { clip: await this.wholePage() }) });
    writeFileSync(file, Buffer.from(data, 'base64'));
  }

  async wholePage() {
    const { cssContentSize } = await this.send('Page.getLayoutMetrics');
    return { ...cssContentSize, x: 0, y: 0, scale: 1 };
  }
}
