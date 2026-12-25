// The two who come because of the state of the kingdom: the tax collector and the angry villagers. They are not in the
// guest book, so nobody plans them, and the book of faces does not count them. When they come and what they take or bring
// stands in realm-rules.js, their looks in realm-looks.js. {gold}, {price} and {count} become whole numbers, see quests/realm-visitors.js.
const REALM_VISITORS = [
  {
    id: 'tax-collector', name: 'Tobias Tenpenny', rank: 'court', voice: { voice: 'ambrose', tone: 2 },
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
    // They take turns, and a poor king only hears those who want something he has, or nothing at all.
    visits: [
      { pays: 'bread', words: 'We are angry, and we are hungry. Mostly hungry. {price} loaves, and we carry the signs home!', thanks: 'Fine! But we stay a little angry. Until dessert.', sorry: 'Then we shout louder! After a short break.' },
      { pays: 'wood', words: 'We want a stage, to shout at you properly! {price} logs! Those at the back only see hats.', thanks: 'Much better! Now, what did we want to shout?', sorry: 'Then we climb on my uncle again. Sorry, uncle.' },
      { pays: 'nothing', words: 'We want you to come out, wave, and say sorry. Loudly. To the goat as well. Will you?', thanks: 'He said it! Did you hear? The goat is crying.', sorry: 'Then the goat will not forgive you. Goats never do.' },
      { pays: 'gold', words: 'We want a dance, tonight! {price} gold for the fiddler. He is angry, too, but always in tune.', thanks: 'One, two, hop! Somebody hold my pitchfork!', sorry: 'Then we stamp our feet anyway. In time.' },
      { pays: 'bread', words: 'We wrote down what we want, but it rained. We think it said {price} loaves. Is that possible?', thanks: 'It said "slower goats"! Never mind. Lovely bread.', sorry: 'Then we write it again. Bigger, and under a roof.' },
      { pays: 'nothing', words: 'We want a holiday from being angry! One day, with a long sleep. Tomorrow, please, or we shout!', thanks: 'Hooray! What does one do all day? Nobody planned this far.', sorry: 'Then we are ill tomorrow. All of us. Cough, cough.' },
      { pays: 'wood', words: 'We made a barricade out of our own beds. Now we are tired! {price} logs, and we swap them. Yes?', thanks: 'Good night, Your Majesty! And down with... zzz.', sorry: 'Then we sleep standing up. Angrily.' },
      { pays: 'gold', words: 'My sign says NO on both sides. {price} gold for paint, and one side will say THANK YOU.', thanks: 'There! I ran out of room. It says THANK YO.', sorry: 'Then I hold up both sides. Quickly, one after the other.' },
      { pays: 'nothing', words: 'We shout every day, and you never shout back! It is lonely down there. Will you, just once?', thanks: 'BOO TO US! Ha! He is good at it! Same time tomorrow?', sorry: 'Hear that? Nothing. That is just what we mean.' },
      { pays: 'gold', words: 'We want a feast against bad moods! {price} gold, and we stop chanting. It does not rhyme anyway.', thanks: 'Hurrah! Who brings the tuba?', sorry: 'Boo! Everybody, page two of the song!' },
      { pays: 'bread', words: 'We surround the castle, but it is a long way round. {price} loaves for the walk, and we stop halfway!', thanks: 'Halfway is a lovely place. There is a bench.', sorry: 'Then left, right, boo! Left, right, my knee!' },
      { pays: 'wood', words: 'Our torches go out all the time! Who can be angry in the dark? {price} logs for one big fire?', thanks: 'It is so cosy now that we forgot the reason.', sorry: 'Ow! Who was that? Hilda, is that your foot?' },
      { pays: 'nothing', words: 'We cannot agree what we are angry about. Will you listen to all of us? It takes until supper.', thanks: 'He nodded nine times! Nobody at home ever does that.', sorry: 'Now we agree! It is about you!' },
      { pays: 'gold', words: 'Our pitchforks are bent from waving, and the hay laughs. {price} gold for the smith, and we go home.', thanks: 'Look how straight! Come on, that hay will be sorry.', sorry: 'Then we wave them crookedly. At you.' },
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
  firstDebt: 'You owe {debt} gold. People lend a king up to {most}. After that comes Tobias Tenpenny.', // told once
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
    'The taxes are paid. Nobody waved at Tobias Tenpenny.',
    'Tobias Tenpenny counted the coins. The people counted, too.',
    'The purse makes a sound again. The village makes a long face.',
  ],
  calm: [
    'The signs are firewood now. It was a warm evening.',
    'The people are happy again. The goat, too.',
    'The angry song has a new ending. It is quite nice.',
    'Somebody rubbed out the "Hmpf" and drew a heart.',
  ],
};
