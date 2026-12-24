// node tools/balance/report.js <results.json> <balance.json>
// Makes the data of the balance page out of the results of run.js. Texts for players of the page are in Hungarian.
const fs = require('node:fs');
const { loadGame } = require('./load-game.js');
const { GOODS, listAllRequests } = require('./requests.js');
const { PLAYERS, VALUES } = require('./players.js');
const { slugOf } = require('./kingdom.js');
const { FLAGS, OPTION_TEXTS, FINDINGS, ABOUT } = require('./page-texts.js');

const NORMAL_PLAYER = { player: 'kind', places: 'casual', option: 'now' }; // whose visitors are counted
const oneDigit = (value) => Math.round(value * 10) / 10;
const forGoods = (make) => Object.fromEntries(GOODS.map((key) => [key, make(key)]));

function findSummary(results, { player, places, option }) {
  const found = results.find(({ task }) => task.player === player && task.places === places && task.option === option);
  if (!found) throw new Error(`No results for ${player}, ${places}, ${option}`);
  return found.summary;
}

// What a character moved in 30 days, with the gifts of every morning, as one number.
function worthIn30Days({ realIn30Days, giftsIn30Days }) {
  return GOODS.reduce((sum, key) => sum + (realIn30Days[key] + giftsIn30Days[key]) * VALUES[key], 0);
}

// The texts about the fifteen strongest are written by hand, so somebody has to notice when they are not true any more.
function checkFlags(results) {
  const { characters } = findSummary(results, NORMAL_PLAYER);
  const entries = Object.entries(characters);
  const ranked = entries.map(([id, character]) => ({ id, worth: worthIn30Days(character) }));
  ranked.sort((one, other) => Math.abs(other.worth) - Math.abs(one.worth));
  const flagged = Object.keys(FLAGS);
  const strongest = ranked.slice(0, flagged.length);
  const missing = strongest.filter(({ id }) => !flagged.includes(id));
  if (missing.length > 0) throw new Error(`FLAGS in page-texts.js is out of date, these are missing: ${missing.map(({ id }) => id).join(', ')}`);
  strongest.forEach(({ id, worth }) => console.log(`${id.padEnd(24)} ${worth.toFixed(1)}`));
}

function averageOf(requests, field) {
  return forGoods((key) => {
    const sum = requests.reduce((total, request) => total + request[field][key], 0);
    return oneDigit(sum / requests.length);
  });
}

// Everybody of the game, also those who did not come within 30 days: their numbers are the average of all their visits.
function listEverybody(game) {
  const requests = listAllRequests(game);
  const guests = requests.filter(({ source }) => source === 'guest book');
  const idsByName = new Map(guests.map(({ name, id }) => [name, id]));
  const people = new Map();
  requests.forEach((request) => {
    const { name, source, visit } = request;
    const id = source === 'villagers' ? `villager-${slugOf(visit)}` : idsByName.get(name) || slugOf(name);
    if (!people.has(id)) people.set(id, { name, requests: [] });
    people.get(id).requests.push(request);
  });
  return people;
}

function buildCharacters(game, results) {
  const summary = findSummary(results, NORMAL_PLAYER);
  const characters = {};
  listEverybody(game).forEach(({ name, requests }, id) => {
    const measured = summary.characters[id];
    const isSeen = measured && measured.times > 0;
    characters[id] = {
      name,
      timesIn30Days: isSeen ? oneDigit(measured.times) : 0,
      yes: isSeen ? forGoods((key) => oneDigit(measured.yes[key])) : averageOf(requests, 'change'),
      no: isSeen ? forGoods((key) => oneDigit(measured.no[key])) : averageOf(requests, 'changeIfRefused'),
      flag: FLAGS[id] || null,
    };
  });
  return characters;
}

function averageDays({ days }) {
  return days.map((goods, index) => ({ day: index + 1, ...forGoods((key) => Math.round(goods[key].average)) }));
}

function buildPlayers(results) {
  return Object.entries(PLAYERS).map(([id, { label }]) => {
    const summary = findSummary(results, { player: id, places: NORMAL_PLAYER.places, option: 'now' });
    return { id, label, days: averageDays(summary) };
  });
}

function buildOptions(results) {
  return OPTION_TEXTS.map((texts) => {
    const summary = findSummary(results, { ...NORMAL_PLAYER, option: texts.id });
    return { ...texts, days: averageDays(summary) };
  });
}

function main() {
  const [, , resultsPath, pagePath] = process.argv;
  const game = loadGame();
  const text = fs.readFileSync(resultsPath, 'utf8');
  const results = JSON.parse(text);
  checkFlags(results);
  const page = {
    about: ABOUT,
    characters: buildCharacters(game, results),
    players: buildPlayers(results),
    options: buildOptions(results),
    findings: FINDINGS,
  };
  fs.writeFileSync(pagePath, `${JSON.stringify(page, null, 1)}\n`);
  console.log(`${Object.keys(page.characters).length} characters, ${page.players.length} players, ${page.options.length} options -> ${pagePath}`);
}

main();
