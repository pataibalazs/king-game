// What the guests leave behind when the king says yes: one thing for a guest, and it always follows from their own words.
// Nothing of it is saved: the guest book knows how often the king said yes to everybody, so old kingdoms have their
// things too. visit: with which yes the thing comes, drawing: see drawings.js
const TROPHY_GIFTS = [
  { guest: 'odo-bigpumpkin', visit: 1, drawing: 'pumpkin', title: 'Pumpkin on Your Heels', words: 'He could not put it down. Now you cannot pick it up.' },
  { guest: 'paloma-daub', visit: 1, drawing: 'painting', title: 'The Wall That Won', words: 'It does nothing at all, and it does it very well.' },
  { guest: 'a-quiet-stranger', visit: 3, drawing: 'mug', title: 'Cup, Thrown Away', words: 'Diogenes does not need it. Now you have one more.' },
  { guest: 'sir-cedric-clatterby', visit: 4, drawing: 'chest', title: 'Chest of Three Robbers', words: 'They robbed each other. You only kept the rest.' },
  { guest: 'scarlet-the-pirate', visit: 3, drawing: 'map', title: 'Map of This Room', words: 'X marks the spot. The spot is jam.' },
  { guest: 'fungilina', visit: 2, drawing: 'mushrooms', title: 'Singing Mushrooms', words: 'They know only one song, and it is purple.' },
  { guest: 'doc-tremor', visit: 1, drawing: 'pot', title: 'Bottle, Still Shaking', words: 'Do not put it on the edge of the shelf.' },
  { guest: 'bertha-sudds', visit: 1, drawing: 'sock', title: 'One Clean Sock', words: 'The other one is still hanging on a wall. Somewhere.' },
  { guest: 'chestnut', visit: 1, drawing: 'daisy', title: 'A Daisy, Mostly Eaten', words: 'She wanted apples. This was on the way.' },
  { guest: 'bumbles', visit: 2, drawing: 'honey', title: 'Honey with a Bump', words: 'He flew into the jar. Twice.' },
  { guest: 'florian-holdstill', visit: 2, drawing: 'flower', title: 'A Rose Named Velvet', words: 'The rose asked for her by name.' },
  { guest: 'granny-purl', visit: 1, drawing: 'blanket', title: 'Scarf, One Leg Long', words: 'It was not a record. It is still warm.' },
  { guest: 'count-valentin-plumeworth', visit: 3, drawing: 'egg', title: 'Egg Number Twelve', words: 'He eats eleven. The hen has not forgiven him.' },
  { guest: 'griselda-the-witch', visit: 1, drawing: 'key', title: 'Key to a Lot of Gold', words: 'There is no lock yet, bro. It is very early.' },
  { guest: 'midnight-mittens', visit: 2, drawing: 'spoon', title: 'Spoon, Not Yours', words: 'You do not ask where a cat finds things.' },
  { guest: 'goldie-the-wish-fish', visit: 1, drawing: 'star', title: 'A Wish, Not Used', words: 'Keep it dry. No, wait. Keep it wet.' },
];

// history: guest id -> { visitsDone }, see day-planner.js
function isTrophyFound({ guest, visit }, history) {
  const past = history.get(guest);
  const visitsDone = past?.visitsDone ?? 0;
  return visitsDone >= visit;
}

// The thing that has come with this very yes, or nothing.
function trophyBroughtBy(guestId, history) {
  const gift = TROPHY_GIFTS.find(({ guest }) => guest === guestId);
  const visitsDone = history.get(guestId)?.visitsDone ?? 0;
  const isNew = gift?.visit === visitsDone;
  return isNew ? gift : undefined;
}
