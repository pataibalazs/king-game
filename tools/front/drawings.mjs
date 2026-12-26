// Draws everything on the front page that is not a picture of the running game, and packs it small:
//   node tools/front/drawings.mjs
// It also makes the picture that other sites show beside a link to the game, and the icon for the start screen of a phone.
// Needs Chrome and cwebp ("brew install webp").
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { openBrowser, pause, startServer } from '../../tests/browser/browser.mjs';

const OWN = fileURLToPath(new URL('../../', import.meta.url));
const GUESTS = { orlando: 'orlando-archwright', granny: 'granny-purl', toby: 'toby-tadpole', gwen: 'gwen-goosegirl', shape: 'black-shape' };
const LINK_SIZE = { width: 1200, height: 630 }; // what the other sites ask for
const LINK_GROUND = 60; // so much of the grass is left out below, to have room above the title
const PHONE_ICON = { size: 180, square: 10, edge: 10 };
const work = mkdtempSync(join(tmpdir(), 'king-game-drawings-'));

function report(path) {
  const { size } = statSync(path);
  console.log(`${path.slice(OWN.length)}: ${size} bytes`);
}

const bytesOf = (address) => Buffer.from(address.split(',')[1], 'base64');

function pack(name, address) {
  const rawPath = join(work, `${name}.png`);
  const path = join(OWN, 'front/pictures', `${name}.webp`);
  const data = bytesOf(address);
  writeFileSync(rawPath, data);
  execFileSync('cwebp', ['-quiet', '-lossless', '-exact', '-z', '9', rawPath, '-o', path]);
  report(path);
}

async function drawInGame(browser, address) {
  const night = readFileSync(new URL('night.js', import.meta.url), 'utf8');
  const story = readFileSync(new URL('story.js', import.meta.url), 'utf8');
  const code = `${night}\n${story}`;
  const tab = await browser.newPage({ width: 1400, height: 788 });
  await tab.goTo(`${address}/index.html`);
  await tab.until('typeof game !== "undefined" && game.state');
  await tab.run(`{ ${code}\n Object.assign(window, { nightPicture, furPicture, guestPicture, storyPictures }); } 0;`); // in a block, so its names never meet those of the game
  const storyAddresses = await tab.run('storyPictures()');
  Object.entries(storyAddresses).forEach(([name, picture]) => pack(name, picture));
  const { calm, bright } = await tab.run('nightPicture()');
  pack('night', calm);
  pack('night-light', bright);
  const fur = await tab.run('furPicture()');
  pack('fur', fur);
  for (const [name, id] of Object.entries(GUESTS)) {
    const guest = await tab.run(`guestPicture('${id}')`);
    pack(name, guest);
  }
  await tab.close();
}

// Phones cut the corners off themselves, so the blue goes to the edge.
async function drawPhoneIcon(browser, address) {
  const { size, square, edge } = PHONE_ICON;
  const tab = await browser.newPage({ width: 400, height: 400 });
  await tab.goTo(`${address}/index.html`);
  const icon = await tab.run(`(async () => {
    const image = new Image();
    image.src = 'icons/king.svg';
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = ${size};
    canvas.height = ${size};
    const pen = canvas.getContext('2d');
    pen.fillStyle = '#529de4';
    pen.fillRect(0, 0, ${size}, ${size});
    pen.imageSmoothingEnabled = false;
    pen.drawImage(image, ${edge}, ${edge}, ${16 * square}, ${16 * square});
    return canvas.toDataURL('image/png');
  })()`);
  const path = join(OWN, 'icons/king-180.png');
  const data = bytesOf(icon);
  writeFileSync(path, data);
  report(path);
  await tab.close();
}

// The first view of the page itself, without its links and its button.
async function takeLinkPicture(browser, address) {
  const tab = await browser.newPage(LINK_SIZE);
  await tab.goTo(`${address}/`);
  await tab.run(`(async () => {
    const rootStyle = document.documentElement.style;
    rootStyle.setProperty('--p', '3px');
    document.querySelector('.night').style.height = '${LINK_SIZE.height + LINK_GROUND}px';
    document.querySelectorAll('.head, .seat, .fly, .glow').forEach((part) => { part.style.display = 'none'; });
    await document.fonts.ready;
  })()`);
  await pause(400);
  const { data } = await tab.send('Page.captureScreenshot', { format: 'png' });
  const path = join(OWN, 'front/pictures/link.png');
  const picture = Buffer.from(data, 'base64');
  writeFileSync(path, picture);
  report(path);
  await tab.close();
}

const server = await startServer();
const browser = await openBrowser();
try {
  await drawInGame(browser, server.address);
  await drawPhoneIcon(browser, server.address);
  await takeLinkPicture(browser, server.address);
} finally {
  await browser.close();
  server.close();
  rmSync(work, { recursive: true, force: true });
}
