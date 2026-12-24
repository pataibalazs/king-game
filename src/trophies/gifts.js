// What the guests leave behind when the king says yes: one thing for a guest, and it always follows from their own words.
// Nothing of it is saved: the guest book knows how often the king said yes to everybody, so old kingdoms have their
// things too. visit: with which yes the thing comes, drawing: see drawings.js
const TROPHY_GIFTS = [
  { guest: 'linus-hum', visit: 1, drawing: 'honey', title: 'Jar of Meadow Honey', words: 'The spoon went in on Tuesday. It is still in there.' },
  { guest: 'odo-bigpumpkin', visit: 1, drawing: 'pumpkin', title: "Odo's Pumpkin", words: 'He could not put it down. Now you cannot pick it up.' },
  { guest: 'greta-goldenrind', visit: 1, drawing: 'cheese', title: 'Cheese, a Little Alive', words: 'Keep it in the dark. Never turn your back on it.' },
  { guest: 'doug-deepwell', visit: 3, drawing: 'key', title: 'Key to Somewhere', words: 'It fits only one lock. He forgot which.' },
  { guest: 'hopkin-barleybrew', visit: 1, drawing: 'mug', title: 'Great Foam Mug', words: 'It is empty. Nobody remembers how that happened.' },
  { guest: 'henrietta-fluff', visit: 2, drawing: 'egg', title: 'One Warm Egg', words: 'She is still waiting for the applause.' },
  { guest: 'paloma-daub', visit: 1, drawing: 'painting', title: "Paloma's Painting", words: 'It does nothing at all, and it does it very well.' },
  { guest: 'glint', visit: 1, drawing: 'spoon', title: 'Spoon, Almost New', words: 'It was your spoon all along. A very good trade.' },
  { guest: 'bruna-the-blacksmith', visit: 3, drawing: 'helmet', title: 'Helmet, One Dent', words: 'Tested with a hammer. The hammer is fine, too.' },
  { guest: 'lady-lilac', visit: 1, drawing: 'flower', title: 'The First Flower', words: 'It danced at the festival all night. Let it sleep.' },
  { guest: 'scruff-mcbark', visit: 2, drawing: 'chest', title: 'Chest from the Garden', words: 'The finder kept the stick. He thinks that he won.' },
  { guest: 'corin-woolley', visit: 2, drawing: 'slippers', title: 'White Wool Slippers', words: 'The lamb still will not walk. Now you need not, either.' },
  { guest: 'ben-the-carpenter', visit: 1, drawing: 'house', title: 'A Very Small House', words: 'Made of the wood that was left over. Mice have asked.' },
  { guest: 'marnie-the-fishwife', visit: 2, drawing: 'fish', title: 'Gerald the Second', words: 'He likes to be admired. Say something nice.' },
  { guest: 'little-moo', visit: 1, drawing: 'daisy', title: 'A Daisy, Mostly Eaten', words: 'She picked it for you. It was a long way here.' },
  { guest: 'poppy-the-baker', visit: 2, drawing: 'bun', title: 'Bun with Your Face', words: 'It still has its nose. That makes it very rare.' },
  { guest: 'grandpa-whiskerby', visit: 2, drawing: 'map', title: 'Map from a Beard', words: 'It shows the way to a left ear. The comb is still lost.' },
  { guest: 'celeste-farsight', visit: 3, drawing: 'star', title: 'A Piece of the Sky', words: 'It came through the window. You had not closed it.' },
  { guest: 'ambassador-idris-sandrose', visit: 1, drawing: 'pot', title: 'The Pot of No Sleep', words: 'One sip, and your left ear dances until Thursday.' },
  { guest: 'isolde-kestrel', visit: 1, drawing: 'sock', title: "The Falcon's Catch", words: 'One sock. It did not even try to run away.' },
  { guest: 'farmer-gus', visit: 1, drawing: 'wheat', title: 'Wheat from Gus', words: 'It came with a sack, a smile and one mouse.' },
  { guest: 'woolly-winnie', visit: 2, drawing: 'blanket', title: 'Blanket of Herself', words: 'Very soft. When it rains, it smells of sheep.' },
  { guest: 'morwen-mossycap', visit: 2, drawing: 'mushrooms', title: 'Singing Mushrooms', words: 'They know only one song, and they need rain for it.' },
  { guest: 'kit-ridgeway', visit: 3, drawing: 'nest', title: 'Nest from a Crown Box', words: 'The pigeon stays. Your crown sleeps somewhere else.' },
  { guest: 'queen-mimi-the-small', visit: 2, drawing: 'biscuit', title: 'Half a Biscuit', words: 'This half is yours. The queen was very clear about it.' },
  { guest: 'duchess-snowpuff', visit: 1, drawing: 'fur', title: 'Half a Cat', words: 'She left it on your cloak. It was meant kindly.' },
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
