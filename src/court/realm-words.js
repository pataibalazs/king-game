// What the tax collector and the angry villagers of cast/realm.js ask at this court: simply, and without an amount, for nobody here
// says how much before the king has answered. The rows stand in the order of their visits there. What they say afterwards stays.
{
  const ASKED = {
    'tax-collector': {
      visits: [
        'I am Tobias, your tax collector. Your chest is empty. Shall I collect taxes? Nobody will thank you.',
        'Your chest is empty. Shall I knock on every door for taxes? They hide, but I hear them breathe.',
        'People love warm feet more than they love me. Shall I collect a tax on chimneys for your empty chest?',
        'Beards grow all night, and nobody pays for them! Shall I collect a tax on beards for you?',
        'A small tax on sneezing would fill your chest. I bring the pepper myself. May I collect it?',
        'Your chest is empty. So I wrote a friendly tax letter to the whole village. May I send it?',
        'People sit in the shade of your trees, and nobody pays! Shall I collect a tax on shade?',
        'People look out of their windows all day and pay nothing! Shall I collect a tax on windows?',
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
        'We wrote down what we want, but it rained on it. We think it said bread. Will you give us some?',
        'Being angry every day is hard work. We want one day off, with a long sleep. May we?',
        'We built a wall in the street out of our own beds. Now we are tired! Will you give us wood instead?',
        'My sign says NO on both sides. Will you pay for paint? Then one side will say THANK YOU.',
        'We shout at you every day, and you never shout back! It is lonely. Will you shout, just once?',
        'We are all in a bad mood. Will you pay for a feast? Then we stop shouting. It does not rhyme anyway.',
        'We walk round the castle and shout. It is a long way! Give us bread, and we stop halfway. Will you?',
        'Our torches go out all the time. Who can be angry in the dark? Will you give us wood for one big fire?',
        'We are angry, but we forgot why. Will you listen to all of us? It takes until supper.',
        'We waved our pitchforks until they were bent. Will you pay the smith? Then we go home.',
      ],
    },
  };
  REALM_VISITORS.forEach((visitor) => Object.entries(ASKED[visitor.id] ?? {}).forEach(([kind, lines]) => lines.forEach((words, i) => { visitor[kind][i].words = words; })));
}
