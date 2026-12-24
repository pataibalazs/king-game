// What the book of faces remembers, as it stands in the save:
// { faces: { "<guestId>": { day, yes, no, isNew } }, seals: { "<sealId>": { isNew } }, refusedInRow }
// "day" is the first meeting, 0 when nobody wrote it down. Nothing here needs the page, so it can be tested alone.
const RECORD_ID = /^[a-z0-9-]{1,60}$/;
const MOST_RECORDS = 400; // a damaged save must not fill the memory
const MOST_MEETINGS = 999999;

function emptyRecords() {
  return { faces: new Map(), seals: new Map(), refusedInRow: 0 };
}

function cleanCount(value) {
  const isCount = Number.isInteger(value) && value >= 0;
  return isCount ? Math.min(value, MOST_MEETINGS) : 0;
}

function entriesOf(list) {
  const isList = list !== null && typeof list === 'object' && !Array.isArray(list);
  if (!isList) return [];
  const entries = Object.entries(list);
  const usable = entries.filter(([id, value]) => RECORD_ID.test(id) && value !== null && typeof value === 'object');
  return usable.slice(0, MOST_RECORDS);
}

function cleanFace({ day, yes, no, isNew }) {
  return { day: cleanCount(day), yes: cleanCount(yes), no: cleanCount(no), isNew: isNew === true };
}

// Takes whatever stands in a save and keeps what is right. People and seals that this game does not know stay in it:
// a newer game may have written them, and they must not get lost here.
function readRecords(saved) {
  const { faces, seals, refusedInRow } = saved ?? {};
  const cleanFaces = entriesOf(faces).map(([id, face]) => [id, cleanFace(face)]);
  const metFaces = cleanFaces.filter(([, { yes, no }]) => yes + no > 0);
  const cleanSeals = entriesOf(seals).map(([id, { isNew }]) => [id, { isNew: isNew === true }]);
  return { faces: new Map(metFaces), seals: new Map(cleanSeals), refusedInRow: cleanCount(refusedInRow) };
}

function packRecords({ faces, seals, refusedInRow }) {
  return { faces: Object.fromEntries(faces), seals: Object.fromEntries(seals), refusedInRow };
}

// Kingdoms that are older than the book: whoever has got an answer is in the history of the planner. The day of the
// first meeting is not known, and nobody is marked as new.
function recordsFromHistory(history) {
  const records = emptyRecords();
  entriesOf(history).forEach(([id, { visitsDone, nextDay }]) => {
    const yes = cleanCount(visitsDone);
    const wasAnswered = cleanCount(nextDay) > 1; // it is 1 until the first answer
    const no = yes === 0 && wasAnswered ? 1 : 0;
    if (yes + no > 0) records.faces.set(id, { day: 0, yes, no, isNew: false });
  });
  return records;
}

// ---- two books of the same player. It does not matter which comes first or how often it is done.
function earlierDay(one, other) {
  if (one === 0) return other;
  if (other === 0) return one;
  return Math.min(one, other);
}

// The larger number counts, not the sum: most of the meetings stand in both books.
function uniteFaces(one, other) {
  return {
    day: earlierDay(one.day, other.day),
    yes: Math.max(one.yes, other.yes),
    no: Math.max(one.no, other.no),
    isNew: one.isNew && other.isNew, // seen on one device is seen
  };
}

function uniteSeals(one, other) {
  return { isNew: one.isNew && other.isNew };
}

function uniteMaps(one, other, uniteEntries) {
  const united = new Map(one);
  other.forEach((entry, id) => {
    const known = united.get(id);
    const both = known ? uniteEntries(known, entry) : entry;
    united.set(id, both);
  });
  return united;
}

function uniteRecords(one, other) {
  const faces = uniteMaps(one.faces, other.faces, uniteFaces);
  const seals = uniteMaps(one.seals, other.seals, uniteSeals);
  const refusedInRow = Math.max(one.refusedInRow, other.refusedInRow);
  return { faces, seals, refusedInRow };
}

// Whether something stands in the first book that is missing in the second one.
function hasMoreRecords(one, other) {
  const isFaceMissing = ([id, { yes, no }]) => {
    const known = other.faces.get(id);
    return !known || yes > known.yes || no > known.no;
  };
  const faces = [...one.faces];
  const seals = [...one.seals.keys()];
  return faces.some(isFaceMissing) || seals.some((id) => !other.seals.has(id));
}
