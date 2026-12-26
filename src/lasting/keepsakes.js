// What stays in the kingdom when the king says yes to somebody of the "lasting" people. Nothing of it is saved: the guest
// book knows how often the king said yes to everybody, and everything that can be seen follows from these numbers.
const NOBODY = ''; // the thing cannot be given any more
const KEEPSAKE_GIVERS = {
  towers: 'orlando-archwright',
  garden: 'fergus-hedgeley',
  pumpkins: 'odo-bigpumpkin',
  statue: NOBODY,
  festival: 'lady-lilac',
  sapling: 'azura-of-the-woods',
  scarf: NOBODY,
  nightWatch: 'humphrey-lampwick',
  star: 'celeste-farsight',
  door: 'duchess-wilhelmina-of-highcone',
  paintings: 'paloma-daub',
  mirrors: NOBODY,
  laws: 'chancellor-quillby',
  armour: NOBODY,
  shields: 'wendel-manyshields',
  goose: 'gwen-goosegirl',
  puppy: 'button',
  cat: 'duchess-snowpuff',
  parrot: 'hollis-of-the-hollow-oak',
  hen: 'henny-penny',
  hats: 'hattie-brimble',
};

// Usually every yes adds to the thing. Big Gourdon brings other things as well: only his first and his fourth yes are pumpkins.
const YESES_THAT_COUNT = { pumpkins: [1, 4] };

function amountOfThing(thing, yesCount) {
  const counting = YESES_THAT_COUNT[thing];
  if (!counting) return yesCount;
  return counting.filter((number) => number <= yesCount).length;
}

// Returns for every thing how often its giver got a yes, for example { towers: 2, garden: 0, ... }.
function countKeepsakes(history) {
  const counts = {};
  Object.entries(KEEPSAKE_GIVERS).forEach(([thing, guestId]) => {
    const past = history.get(guestId);
    const yesCount = past ? past.visitsDone : 0;
    counts[thing] = amountOfThing(thing, yesCount);
  });
  return counts;
}

// Whether the king said yes to this guest on this day. The guest book knows it from the next visit: after a yes a guest
// comes again in "days" days. After a no it is always later, and the guest was not planned for this day.
function saidYesOn(planner, guestId, day) {
  const past = planner.history.get(guestId);
  if (!past || past.visitsDone === 0) return false;
  const { days } = planner.settingsOf(guestId);
  const wasPlanned = past.lastPlanned >= day;
  return wasPlanned && past.nextDay - days === day;
}

// What stood there when the day began. A yes of today counts from tomorrow, also when the page is loaded again.
function keepsakesOfMorning(planner, day) {
  const counts = countKeepsakes(planner.history);
  Object.entries(KEEPSAKE_GIVERS).forEach(([thing, guestId]) => {
    if (!saidYesOn(planner, guestId, day)) return;
    const yesesBefore = planner.history.get(guestId).visitsDone - 1;
    counts[thing] = amountOfThing(thing, yesesBefore);
  });
  return counts;
}
