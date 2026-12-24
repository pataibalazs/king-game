// What stays in the kingdom when the king says yes to somebody of the "lasting" people. Nothing of it is saved: the guest
// book knows how often the king said yes to everybody, and everything that can be seen follows from these numbers.
const KEEPSAKE_GIVERS = {
  towers: 'orlando-archwright',
  garden: 'fergus-hedgeley',
  pumpkins: 'odo-bigpumpkin',
  statue: 'florian-holdstill',
  festival: 'lady-lilac',
  sapling: 'azura-of-the-woods',
  scarf: 'granny-purl',
  nightWatch: 'humphrey-lampwick',
  star: 'celeste-farsight',
  door: 'duchess-wilhelmina-of-highcone',
  paintings: 'paloma-daub',
  mirrors: 'count-valentin-plumeworth',
  laws: 'chancellor-quillby',
  armour: 'sir-cedric-clatterby',
  shields: 'wendel-manyshields',
  goose: 'gwen-goosegirl',
  puppy: 'button',
  cat: 'duchess-snowpuff',
  parrot: 'hollis-of-the-hollow-oak',
  hen: 'henny-penny',
  hats: 'hattie-brimble',
};

// Returns for every thing how often its giver got a yes, for example { towers: 2, garden: 0, ... }.
function countKeepsakes(history) {
  const counts = {};
  Object.entries(KEEPSAKE_GIVERS).forEach(([thing, guestId]) => {
    const past = history.get(guestId);
    counts[thing] = past ? past.visitsDone : 0;
  });
  return counts;
}
