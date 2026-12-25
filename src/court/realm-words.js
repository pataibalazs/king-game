// What the tax collector and the angry villagers of cast/realm.js ask at this court: simply, and without an amount, for nobody here
// says how much before the king has answered. The rows stand in the order of their visits there. What they say afterwards stays.
{
  const ASKED = {
    'tax-collector': {
      visits: [
        'I am Tobias, your tax collector. Your chest is empty. Shall I collect taxes? Nobody will thank you.',
        'It is Tobias, sir. Your chest is empty again. Shall I collect taxes? They hide, but I hear them breathe.',
        'It is Tobias, your tax collector. Your chest is empty. Shall I collect a tax on every warm chimney?',
        'It is Tobias. Your chest is empty, but the town is full of beards. Shall I collect a tax on beards?',
        'It is Tobias. Your chest is empty. Shall I collect a tax on sneezing? I bring the pepper myself.',
        'It is Tobias. Your chest is empty, so I wrote a friendly tax letter to everybody. May I send it?',
        'It is Tobias. Your chest is empty, and people sit in your shade for free. Shall I collect a tax on shade?',
        'It is Tobias. Your chest is empty. Everybody has a window! Shall I collect a tax on windows?',
      ],
      forcedVisits: [
        'Nobody lends you money any more. So I collect taxes today. I only ask to be polite.',
        'Your debts have debts, Your Majesty. I must collect taxes. Say yes. There is nothing else to say.',
        'I drew two boxes for your answer: yes, and yes. The village must pay your debts. Take your time.',
        'You owe money to everybody, even to the geese. I collect taxes today, before the geese do.',
        'Your debts are too big. I collect taxes today. You may nod, or you may nod slowly.',
        'The no is broken today, Your Majesty. Your debts are too big. I collect taxes now, please.',
      ],
    },
    'angry-villagers': {
      visits: [
        'We are angry, and we are hungry. Mostly hungry! Give us bread, and we carry our signs home. Will you?',
        'We are angry! But we need a stage, to shout at you properly. Will you give us wood for it?',
        'We are angry! Come out, wave, and say sorry. Loudly! To the goat as well. Will you?',
        'We are angry, but we could dance instead. Will you pay for a fiddler tonight?',
        'We are angry! We wrote down why, but it rained on it. We think it said bread. Will you give us some?',
        'Being angry every day is hard work. We want one day off, with a long sleep. May we?',
        'We are angry! We built a wall out of our own beds, and now we are tired. Will you give us wood instead?',
        'We are angry! My sign says NO on both sides. Will you pay for paint? Then one side says THANK YOU.',
        'We are angry! We shout at you, and you never shout back. It is lonely. Will you shout, just once?',
        'We are angry, and in a bad mood. Will you pay for a feast? Then we stop shouting. It never rhymes.',
        'We are angry! We walk round the castle and shout. Give us bread, and we stop halfway. Will you?',
        'We are angry! But our torches go out all the time. Will you give us wood for one big fire?',
        'We are angry, but we forgot why. Will you listen to all of us? It takes until supper.',
        'We are angry! We waved our pitchforks until they were bent. Will you pay the smith? Then we go home.',
      ],
    },
  };
  // The evening lines say what they are about, so that nobody has to have seen the lines of another evening.
  Object.assign(REALM_WORDS, {
    grumbling: [
      'The people are grumbling a little.',
      'Somebody wrote "Hmpf" on the castle wall. The people are a little cross with you.',
      'At the well they complain about the king. In a low voice.',
      'The baker made a bun with your face. It looks cross, and so do the people.',
      'The people still wave at the castle, but much slower than before.',
      'Three people sighed when they heard your name. The others only looked at their shoes.',
    ],
    calm: [
      'The people have stopped grumbling. They even waved at your window.',
      'The people are happy again. The goat, too.',
      'The people are in a good mood again. The song about you has a new ending. It is nice.',
      'The people are happy again. Somebody drew a heart on the castle wall.',
    ],
  });
  REALM_VISITORS.forEach((visitor) => Object.entries(ASKED[visitor.id] ?? {}).forEach(([kind, lines]) => lines.forEach((words, i) => { visitor[kind][i].words = words; })));
}
