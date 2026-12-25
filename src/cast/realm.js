// The two who come because of the state of the kingdom: the tax collector and the angry villagers. They are not in the
// guest book, so nobody plans them, and the book of faces does not count them. When they come and what they take or bring
// stands in realm-rules.js, their looks in realm-looks.js. {gold}, {price} and {count} become whole numbers, see quests/realm-visitors.js.
const REALM_VISITORS = [
  {
    id: 'tax-collector', name: 'Mortimer Grabb', rank: 'court', voice: { voice: 'ambrose', tone: 2 },
    visits: [
      { words: 'Your purse echoes. Shall I collect {gold} gold in taxes? I fear that {count} of your people will move away.', thanks: 'I take the short way back. They throw turnips.', sorry: 'The people will dance. Your purse will not.' },
      { words: 'I could knock on every door! {gold} gold by supper, but {count} of your people will run away for good.', thanks: 'I knock twice. The third time I use my foot.', sorry: 'Then I knock on my own door. Nobody opens there, either.' },
      { words: 'A tax on chimneys! {gold} gold, Your Majesty. But {count} of your people will move away, smoke and all.', thanks: 'I have already counted them. From above. I am stuck a little.', sorry: 'Then the smoke goes free. It never says thank you.' },
      { words: 'Beards grow all night, and nobody pays! {gold} gold, by the inch. But {count} of your people will move away.', thanks: 'I bring a ruler. And a helmet.', sorry: 'Then I have shaved for nothing.' },
      { words: 'A tax on sneezing: {gold} gold! I bring the pepper. But {count} of your people will move away. May I?', thanks: 'Bless them all! That will be one coin each.', sorry: 'What a pity. The pepper was fresh.' },
      { words: 'My friendly letter asks for {gold} gold. I think {count} of your people will move away. May I send it?', thanks: 'I drew a flower on it. They will hate the flower.', sorry: 'Then I send only the flower.' },
      { words: 'Nobody pays for shade! I see {gold} gold under those trees. But {count} of your people will move away.', thanks: 'I measure at six. The shade is longer then.', sorry: 'Then I lie down in it. Free of charge. How odd.' },
      { words: 'They look out of windows and pay nothing! {gold} gold? But {count} of your people will move away.', thanks: 'One has shut his eyes already. Clever man.', sorry: 'Then they may go on looking. At me, mostly.' },
    ],
    forcedVisits: [
      { words: 'Nobody lends you a button any more. So I collect {gold} gold, and {count} of your people will move away.', thanks: 'Very wise. There was no other button.' },
      { words: 'Your debts have debts. {gold} gold in taxes, and {count} of your people will move away. Just say yes.', thanks: 'See? That was almost like deciding.' },
      { words: 'I drew two boxes: yes, and yes. I collect {gold} gold, and {count} of your people will move away.', thanks: 'You took the first one. Most kings do.' },
      { words: 'You owe everybody. Even the geese! I collect {gold} gold, and {count} of your people will move away.', thanks: 'The geese are calm again. The people are not.' },
      { words: 'I collect {gold} gold today, and {count} of your people will move away. You may nod, or you may nod slowly.', thanks: 'Beautiful! I felt that nod in my knees.' },
      { words: 'The no is broken today, I looked at it. {gold} gold, please, and {count} of your people will move away.', thanks: 'The no will be mended when you are rich again.' },
    ],
  },
  {
    id: 'angry-villagers', name: 'The Angry Villagers', rank: 'common', voice: { voice: 'gus', tone: -2 },
    // They want gold, and the bigger the kingdom, the more. A king who has nothing left only has to listen to them.
    visits: [
      { pays: 'gold', words: 'WE WANT MONEY! {price} gold! We had more reasons, but the drum was too loud!', thanks: 'Hm. Good. We are still angry, but richer.', sorry: 'BOO! Drummer! Louder!' },
      { pays: 'gold', words: 'WE ARE BACK! {price} gold! Being angry every day is work, and work must be paid!', thanks: 'We go home now. Slowly. Frowning.', sorry: 'Then we shout for free! It is terrible for business!' },
      { pays: 'gold', words: 'OUR PITCHFORKS ARE SHARP! {price} gold, or we point them at things! Expensive things!', thanks: 'Fine! We point them at the hay. For now.', sorry: 'Too late! We have already pointed at your curtains!' },
      { pays: 'gold', words: 'WE HAD A MEETING! Everybody shouted! {price} gold, and we have the next one far away!', thanks: 'Good! Far away means behind the wall.', sorry: 'Then the meeting is here! Every day! At six!' },
      { pays: 'nothing', words: 'WE WANTED MONEY! But you are poorer than we are! Will you at least look sorry?', thanks: 'He looks terrible. Good. We feel a little better!', sorry: 'Not even that! What is a king for?' },
    ],
  },
];

const REALM_WORDS = {
  // why Accept cannot be pressed: somebody asks for more than the king can borrow ...
  tooMuch: {
    gold: 'People lend at most {most} gold. For this you need {needed} in your purse.',
    goldInDebt: 'People lend at most {most} gold, and you owe {debt} already.',
    bread: 'Nobody lends that much bread. First you need more of your own.',
    wood: 'Nobody lends that much wood. First you need more of your own.',
  },
  // ... or nobody lends anything any more
  blocked: {
    gold: 'Nobody lends the king any more.',
    bread: 'Nobody lends the king any more bread.',
    wood: 'Nobody lends the king any more wood.',
    people: 'There are not enough people left for this.',
  },
  forced: 'The king has no choice today.', // why Refuse cannot be pressed
  firstDebt: 'You owe {debt} gold. People lend a king up to {most}. After that comes Mortimer Grabb.', // told once
  // the evening lines
  grumbling: [
    'The people are grumbling a little.',
    'Somebody wrote "Hmpf" on the castle wall.',
    'At the well they talk about the king. In a low voice.',
    'The baker made a bun with your face. It looks cross.',
    'People still wave at the castle. Much slower than before.',
    'Three people sighed at the same time. It was windy.',
  ],
  unrest: [
    'The people are angry. They have made signs.',
    'There are torches in the village. It is not a party.',
    'The village has a new song. The king is not the hero.',
    'A barricade stands in the lane. There is a cat on top.',
    'All pitchforks are sold out. The hay is not amused.',
  ],
  hungry: [
    'Many went to bed hungry and counted sheep pies.',
    'The soup tonight was water with a story.',
    'You could hear a rumble all night. It was not thunder.',
  ],
  leaving: [
    '{count} people have packed their carts and left.',
    '{count} people moved to a king with better soup.',
    '{count} people left. They took the good chairs.',
    '{count} people went to look for a quieter kingdom.',
  ],
  leavingOne: [
    'Somebody has packed a cart and left.',
    'Somebody left for good. He came back once, for his hat.',
  ],
  taxed: [
    'The taxes are paid. Nobody waved at Mortimer Grabb.',
    'Mortimer Grabb counted the coins. The people counted, too.',
    'The purse makes a sound again. The village makes a long face.',
  ],
  calm: [
    'The signs are firewood now. It was a warm evening.',
    'The people are happy again. The goat, too.',
    'The angry song has a new ending. It is quite nice.',
    'Somebody rubbed out the "Hmpf" and drew a heart.',
  ],
};
