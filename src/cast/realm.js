// The two who come because of the state of the kingdom: the tax collector and the angry villagers. They are not in the
// guest book, so nobody plans them, and the book of faces does not count them. When they come and what they take or bring
// stands in realm-rules.js. {gold}, {price} and {count} become whole numbers, see quests/realm-visitors.js.
const REALM_LOOKS = {
  'tax-collector': { id: 'tax-collector', hair: 'grey', top: 'purple', legs: 'stone', build: 'old' },
  'angry-villagers': { id: 'angry-villagers', hair: 'brown', top: 'red', legs: 'wood', build: 'round' },
};

const REALM_VISITORS = [
  {
    id: 'tax-collector', name: 'Tobias Tenpenny', rank: 'common', look: REALM_LOOKS['tax-collector'], voice: { voice: 'ambrose', tone: 2 },
    visits: [
      { words: 'Your purse is so empty that it echoes. Shall I collect {gold} gold in taxes? Nobody will thank you.', thanks: 'I take the short way back. They throw turnips.', sorry: 'The people will dance. Your purse will not.' },
      { words: 'I could knock on every door and bring you {gold} gold. The doors will not like it. Shall I?', thanks: 'Knock, knock. It is never good news.', sorry: 'Then I go home early. My cat will be shocked.' },
    ],
    forcedVisits: [
      { words: 'Nobody lends you a button any more. So I collect {gold} gold today. I only ask to be polite.', thanks: 'Very wise. There was no other button.' },
      { words: 'Your debts have debts. {gold} gold in taxes, Your Majesty. Say yes, there is nothing else to say.', thanks: 'See? That was almost like deciding.' },
    ],
  },
  {
    id: 'angry-villagers', name: 'The Angry Villagers', rank: 'common', look: REALM_LOOKS['angry-villagers'], voice: { voice: 'gus', tone: -2 },
    visits: [
      { pays: 'bread', words: 'We are angry, and we are hungry. Mostly hungry. {price} loaves, and we carry the signs home!', thanks: 'Fine! But we stay a little angry. Until dessert.', sorry: 'Then we shout louder! After a short break.' },
      { pays: 'gold', words: 'We want a feast against bad moods! {price} gold, and we stop chanting. It does not rhyme anyway.', thanks: 'Hurrah! Who brings the tuba?', sorry: 'Boo! Everybody, page two of the song!' },
      { pays: 'wood', words: 'Our pitchforks are all bent from waving. {price} logs for new handles, and we wave nicely.', thanks: 'Look, now we wave hello!', sorry: 'Then we wave them crookedly. At you.' },
      { pays: 'nothing', words: 'We want you to come out, wave, and say sorry. Loudly. With your name in it. Will you?', thanks: 'Aww. He said it. Did you hear? He said it!', sorry: 'Then we stay. We brought chairs.' },
    ],
  },
];

const REALM_WORDS = {
  blocked: {
    gold: 'Nobody lends the king any more.',
    bread: 'Nobody lends the king any more bread.',
    wood: 'Nobody lends the king any more wood.',
    people: 'There are not enough people left for this.',
  },
  forced: 'The king has no choice today.',
  grumbling: ['The people are grumbling a little.', 'Somebody wrote "Hmpf" on the castle wall.'],
  unrest: ['The people are angry. They have made signs.', 'There are torches in the village. It is not a party.'],
  hungry: ['Many went to bed hungry, and sheep taste of nothing when you only count them.'],
  leaving: ['{count} people have packed their carts and left.', '{count} people moved to a king with better soup.'],
  leavingOne: ['Somebody has packed a cart and left.'],
};
