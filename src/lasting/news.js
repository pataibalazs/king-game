// One short line in the evening about something that is going to stay. It never says what the king gains.
// Some guests have their own line already, see EFFECT_NEWS in audience.js and STORY_STARTS in stories.js.
const KEEPSAKE_NEWS = {
  towers: { 2: 'The two leaning towers are friends now.' },
  garden: { 1: 'Somebody planted a potato with a tail. It is a lion.' },
  pumpkins: { 1: 'Nobody can see over the pumpkin any more.', 2: 'The new pumpkin has a door. Please knock.' },
  statue: { 2: 'Florian went home. His statue did not even wave.' },
  festival: { 2: 'The roses are planted. The prickliest one is called Majesty.' },
  sapling: { 2: 'A seed sleeps under the window. Please whisper.' },
  scarf: { 2: 'The castle wears a scarf now. It looks cosy.', 3: 'The guard has new socks. He asked us not to stare.' },
  star: { 1: 'There is a new star. It is round, and proud of it.', 3: 'Something took a bite out of the moon.' },
  door: { 1: 'The door has room for a hat now.', 2: 'The door grew again. So did the hat.' },
  paintings: { 1: 'A painting hangs in the hall. It hangs a little crooked.', 2: 'The new painting is still wet. Nobody knows which side is up.' },
  mirrors: { 1: 'The new mirror has not had a quiet minute.', 2: 'The two mirrors only look at each other.' },
  laws: { 1: 'The long laws have a shelf. The short ones are jealous.', 2: 'All puddles moved to the left. Nobody saw it.' },
  armour: { 1: 'An empty armour stands in the hall. It says hello to nobody.' },
  shields: { 2: 'Wendel has a rack now. He keeps waving with both arms.' },
  goose: { 1: 'Sir Honk is on duty. He bit the bell.', 2: 'Sir Honk has a medal. He sleeps with it.' },
  puppy: { 1: 'A small dog fell asleep next to the throne.', 2: 'The castle has an official dog. He was asleep at the ceremony.' },
  cat: { 1: 'A cushion was delivered. Nobody else may touch it.', 2: 'The Duchess has a bed now. It is bigger than the guard\u2019s.' },
  parrot: { 2: 'The bird moved in. Cover your ears.' },
  hen: { 2: 'Two chicks moved into the castle. They peck as well.' },
  hats: { 2: 'The crown is warm now. Do not mention the hat.', 3: 'Everybody went home with somebody else\u2019s hat.' },
};

// The line for the yes with this number, or nothing. The first yes has the number 1.
function keepsakeLineAt(guestId, count) {
  const givers = Object.entries(KEEPSAKE_GIVERS);
  const entry = givers.find(([, id]) => id === guestId);
  if (!entry) return null;
  const [thing] = entry;
  const lines = KEEPSAKE_NEWS[thing];
  return lines?.[count] ?? null;
}

// Returns the line for what has just been given, or nothing. "things" are counted after the yes.
function keepsakeNewsFor(guestId, things) {
  const givers = Object.entries(KEEPSAKE_GIVERS);
  const entry = givers.find(([, id]) => id === guestId);
  if (!entry) return null;
  const [thing] = entry;
  return keepsakeLineAt(guestId, things[thing]);
}
