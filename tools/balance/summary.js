// Turns the raw numbers of many kingdoms into averages and spreads.
const { GOODS, CHOICES } = require('./measure.js');

function percentile(sorted, share) {
  const index = Math.floor(share * (sorted.length - 1));
  return sorted[index];
}

function describe(values) {
  const sorted = [...values].sort((one, other) => one - other);
  const sum = values.reduce((total, value) => total + value, 0);
  const average = sum / values.length;
  const squares = values.map((value) => (value - average) ** 2);
  const variance = squares.reduce((total, value) => total + value, 0) / values.length;
  const zeros = values.filter((value) => value === 0);
  return {
    average, deviation: Math.sqrt(variance), low: percentile(sorted, 0.1), middle: percentile(sorted, 0.5), high: percentile(sorted, 0.9),
    zeroShare: zeros.length / values.length,
  };
}

// On which day something happened for the first time, and in how many kingdoms it did.
function describeFirstDays(days) {
  const happened = days.filter((day) => day !== null);
  const sorted = [...happened].sort((one, other) => one - other);
  const middle = sorted.length > 0 ? percentile(sorted, 0.5) : null;
  return { share: happened.length / days.length, middle };
}

const forGoods = (make) => Object.fromEntries(GOODS.map((key) => [key, make(key)]));

function summarizeCharacter(character, kingdoms) {
  const { name, times, accepted, yes, no, real, gifts } = character;
  const seen = Math.max(1, times);
  return {
    name, times: times / kingdoms, acceptedShare: accepted / seen,
    yes: forGoods((key) => yes[key] / seen), no: forGoods((key) => no[key] / seen),
    realIn30Days: forGoods((key) => real[key] / kingdoms), giftsIn30Days: forGoods((key) => gifts[key] / kingdoms),
  };
}

// Visits a day, how hard they are, and what an average visit changes with a yes.
function summarizeRole({ visits, choices, goods }, kingdoms, days) {
  return {
    visitsADay: visits / kingdoms / days,
    choices: Object.fromEntries(CHOICES.map((kind) => [kind, choices[kind] / visits])),
    goods: forGoods((key) => goods[key] / visits),
  };
}

function summarize(measured, { kingdoms }) {
  const days = measured.evenings.map((evening) => forGoods((key) => describe(evening[key])));
  const choices = measured.choices.map((counts) => Object.fromEntries(CHOICES.map((kind) => [kind, counts[kind] / kingdoms])));
  const entries = Object.entries(measured.characters);
  const characters = Object.fromEntries(entries.map(([id, character]) => [id, summarizeCharacter(character, kingdoms)]));
  const roles = Object.fromEntries(Object.entries(measured.roles).map(([role, entry]) => [role, summarizeRole(entry, kingdoms, days.length)]));
  const openings = Object.fromEntries(Object.entries(measured.openings).map(([fact, opened]) => [fact, describeFirstDays(opened)]));
  const lasting = { small: measured.lasting.small / kingdoms, big: measured.lasting.big / kingdoms };
  return {
    days, choices, characters, roles, openings, lasting,
    firstZero: forGoods((key) => describeFirstDays(measured.firstZero[key])),
    firstTop: forGoods((key) => describeFirstDays(measured.firstTop[key])),
    unpaidShare: forGoods((key) => 1 - measured.paidCost[key] / Math.max(1, measured.wantedCost[key])),
    acceptedPerKingdom: measured.accepted / kingdoms,
  };
}

module.exports = { summarize };
