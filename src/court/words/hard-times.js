// The hard times of the kingdom, see court/hard-times.js: what each of them is called, what it takes, how it can end, and everybody
// who comes because of it. Who they are and how they look stands in court/hard-times-people.js.
//
// HARD_TIMES[id] = {
//   title       stands on the paper under the goods, and nothing else does
//   leans       answers that make it more likely: "yes ben-the-carpenter#0"
//   takes       what a morning takes: a share of the good at the best and at the worst, and at least so much in a hamlet
//   calm, hard  the lines of the mornings, from the first to the last. Which of the two is told depends on what the king has done
//   ends        well, dear, bad: { change, line }. A bad one takes what HARD_RULES.bad says
//   keepsake    what a good end leaves in the hall, see KEEPSAKE_GIFTS in outcome.js
//   guard       the trouble of court/nights.js that the last guest keeps away after a good end
// }
// The rows below are those of weights.js with one line more: "% 2 | -1" is how much a yes and a no help the kingdom to come
// through. Nobody tells the king about it. The better answer
// to the last question is the one with the larger number, and without it nothing ends well.
const HARD_TIMES = {};
const HARD_TEXTS = {};

// ================================================================ the long frost
HARD_TIMES.frost = {
  title: 'The long frost',
  leans: ['yes freya-frostjar#0', 'yes winifred-flue#0', 'yes chilly-puddlefoot#0', 'yes lady-bisque#2', 'no special:mender:cold-stove', 'yes winifred-flue#3'],
  takes: { wood: { best: 0.08, worst: 0.3, least: 3 }, gold: { best: 0, worst: 0.07, least: 0 }, mood: { best: 0, worst: 5, least: 0 } },
  calm: [
    'Every chimney smoked, and every nose was only pink. It took some wood.',
    'Three families slept in one bed. In the morning they were still friends.',
    'The soup did not freeze before the second spoon. The town calls that a warm night.',
    'It was so cold that the cock only whispered. But every stove was lit.',
    'The children have built a king out of snow. He has a scarf, and somebody gave him a stove.',
  ],
  hard: [
    'The ink froze, and so did the clerk. We had to burn a shelf to get him off the chair.',
    'The baker cut the milk into slices. Two streets have no fire any more.',
    'People went to bed in their coats, and in the coats of others. The fences are gone.',
    'The town burned the stairs of the inn. The guests upstairs will stay a little longer.',
    'Nobody opened a door today. From some of the chimneys comes no smoke.',
  ],
  ends: {
    well: { change: 'w8 b6 p3 m10', line: 'She slept by your fire. By the evening the road was bare, and there were flowers.' },
    dear: { change: 'w-3 m3', line: 'It drips from every roof. The town counts its chairs. There are eleven.' },
    bad: { change: '', line: 'The frost left when there was nothing more to freeze. So did a whole street.' },
  },
  keepsake: { fact: 'hard-lamp', name: 'The lamp of a tired woman', about: 'It was cold for a hundred years. Now people leave a log for it.', gift: { wood: 2 }, news: 'Two logs lie under the little lamp. Nobody knows who brings them.' },
  guard: { night: 'cold', text: 'She walked around the town on day {d}. Now she walks around it once more, and the cold goes with her.' },
};
HARD_TEXTS.frost = `
# special:hard:frost-news | ask | w-7 m3 | m-2
! The frost is here, sire. The people have nothing left to burn. May I give them wood from your woodshed? | Good. Then I only need my hands back from my pockets. | As you wish. I go back to the gate. It is still holding my glove.
% 2 | -1
> yes 0 | | Everybody got a log from your woodshed. They stood in a row, and nobody pushed.
> no 0 | w-2 | At midnight somebody took wood from your shed all the same. He left a button for it.
# special:hard:frost-oven | both | b8 m-3 | b-4 m6
! One cart of wood came through the snow. The bakery needs it, and the school needs it. Who gets it? | To the bakery, then. The children can come and look at the oven. | To the school, then. The baker can sit in the back row.
% 1 | 2
> yes 0 | | The baker has your wood. The bread is warm, and the children have blue fingers.
> no 0 | | The school has your wood. All the children came today, and so did nine grandfathers.
# special:hard:frost-chairs | ask | w-4 m3 | m-3
! I burn my chairs to keep warm, sire. The table is next. Will you give me a little wood? | You are kind. Come to supper. I still have a table, and one chair. | No, no. It is a big table. It will do until Thursday.
% 2 | -1
> yes 0 | | Widow Esk keeps her last chair. It was her husband's, and nobody may sit on it.
> no 1 | w-3 m-1 | You gave Widow Esk no wood. She burned her table, and her neighbours fetched wood from you at night.
# special:hard:frost-door | ask | w-6 m4 | p-2 m-5
! You said no, so I burned the table. Now there is only the door. Will you give me wood today? | Then I hang the door up again. It was already a little bit in the snow. | Well. Then nobody has to knock.
% 2 | -2
> yes 0 | | Widow Esk has her door back. She has hung a coat on it, because it was so brave.
> no 1 | | You gave Widow Esk no wood. Now she has no door, and she has left the kingdom.
# special:hard:frost-stones | trap | g-40 | -
? g-40 m4 | -
! These stones stay warm until spring, Majesty! Will you buy a sack for the town? Quickly, please! | Wonderful! I must run! I mean, I walk. At the usual speed. | Your loss! Then I sit on them alone!
% -1 | 1
> yes 1 | m-4 w-2 | You bought the warm stones of Caspar Glow. They are cold. He had only been sitting on them.
> no 0 | w3 | Caspar Glow ran away and left his sledge. It is good dry wood.
# special:hard:frost-wolves | risk | b-4 | -
! The wolves stand at my fence, sire. They are not hungry, they are cold. May they sleep in the barn with my sheep? | I will lie down in the middle. Then they have to be polite. | I will tell them. One of them will sigh like my uncle.
% 1 | -1
> yes 1 70% | b4 m7 | You let the wolves into the barn. They slept in one heap with the sheep, and Una on top.
> yes 1 30% | b-7 m-3 | You let the wolves into the barn. This morning two of the sheep were not there any more.
> no 1 | b-6 | You did not let the wolves into the barn. So they went into your smoke house and ate the ham.
# special:hard:frost-merchant | tempt | g130 w-10 | -
! Sell me your wood, Majesty. I pay you very well. Tomorrow I sell it to your people for twice as much. | A pleasure. I like cold weather. | Then you are a warm man. I shall look for a colder one.
% -2 | 2
> yes 1 | m-7 | You sold your wood to Valerian Dearth. The people had to buy it back, and they saw your crown on it.
> no 1 | w4 | You sold no wood to Valerian Dearth. His sledge is stuck now, and the town helps to empty it.
# special:hard:frost-dance | ask | b-5 g-20 m6 | m-2
! People who dance do not freeze! May we dance in your hall tonight, sire? You pay for the bread and the music! | Then please move the throne a bit! We need that corner! | Then we stand still. Look. I have stopped. My ears are getting cold.
% 2 | -1
> yes 0 | | They danced in your hall until morning. Even the ice fell from the windows.
> no 0 | p-1 | They danced on the frozen moat instead. Where the ice is thin, they danced faster.
# special:hard:frost-thaw | trap | w-14 | -
! I shall make a fire so big that the winter runs away! I need all the wood you have! May I? | At last a king who thinks big! | Then the winter wins, and you have helped it!
% -2 | 1
> yes 1 | m-4 | You gave Professor Thaw the wood for his big fire. The winter came closer to warm its hands.
> no 0 | w2 | Professor Thaw threw down his torches and left. They burn well in the kitchen.
# special:hard:frost-queen | risk | w-6 | m-3
! I am so tired, and I cannot find my way home. The snow comes with me. May I sleep by your fire tonight? | (She sits down. She looks at the first flake that melts.) | I understand. Please close the door well behind me. It is cold.
% 3 | -4
`;
TALK_TEXTS.push(`
// Barth: the man at the gate, slow, his beard is ice
special:hard:frost-news > (shake) Please do not touch my beard, sire. It breaks. | I wanted to go home this morning. My glove was frozen to the gate.
special:hard:frost-news~no > The frost is back, sire. Last time it took my left ear.
// Harm: drives the wood cart, does everything by halves
special:hard:frost-oven > (hop) I pulled the cart half of the way, sire! The horse pulled me the other half!
// Widow Esk: does not complain, that is the bad thing
special:hard:frost-chairs > I ask for nothing, sire. I only wanted to sit somewhere for a moment. | First I burned the chair I hated. Then I burned the one I liked.
special:hard:frost-door > (nod) It is only me again, sire. Widow Esk, with the chairs.
special:hard:frost-chairs~no > The frost is back, dear, and I have new chairs. I look at them and think: which one first?
// Caspar Glow: in a hurry, and always sits down
special:hard:frost-stones > (hop) One moment! I must sit down! No, not on a chair, on my sack! | So. We have to be quick, Majesty!
// Una Fold: a shepherd girl, listens to animals more than to people
special:hard:frost-wolves > I keep the sheep, sire. And since last night I keep eleven wolves. | The one with the ear is called Agnes.
// Valerian Dearth: the merchant, calm, honest in the worst way
special:hard:frost-merchant > I am a merchant, Majesty. I go where people need something badly. | Here they need it very badly. How nice.
// Tam Stamp: cannot stand still, for a good reason
special:hard:frost-dance > (hop) Do not look at my feet! They have not stopped since Tuesday! | (hop) They were blue! Now they are only red!
// Professor Thaw: burned eyebrows, great plans
special:hard:frost-thaw > Your people heat their small rooms with small fires. That is small thinking, sire! | I had a big idea. It has cost me my eyebrows.
// the tired woman: they call her the snow queen, and she is only tired
special:hard:frost-queen > The children call me the snow queen. I am no queen. This is only ice, it grows by itself. | I have walked around your town for days. I saw your windows each time.
`);

// ================================================================ the rats
HARD_TIMES.rats = {
  title: 'The rats',
  leans: ['yes special:mender:rats-doctor', 'no special:mender:rats-flute', 'yes special:crook:masked-cheese', 'yes special:regular:squeak-candle', 'yes crumb#1'],
  takes: { bread: { best: 0.1, worst: 0.32, least: 4 }, gold: { best: 0, worst: 0.05, least: 0 }, mood: { best: 0, worst: 5, least: 0 } },
  calm: [
    'The loaves hang from the ceiling. The rats sit under them and look up, like in church.',
    'Every house has lost a crust. Nobody has lost his temper.',
    'The rats have taken only what lay on the floor. The cook now sweeps before he drops something.',
    'Somebody put a plate at the cellar door. The rats washed it and put it back.',
    'It was a quiet night. One rat snored, and everybody was glad to know where he was.',
  ],
  hard: [
    'The rats ate the bread, the basket, and the list of what had been in the basket.',
    'The baker found a rat in every loaf. They had left him one loaf, to be fair.',
    'The rats have moved the clock forward. Now they have breakfast before we do.',
    'They took the flour out by the front door. The guard held it open. There were so many.',
    'The town sleeps on its tables. The rats sleep in the beds.',
  ],
  ends: {
    well: { change: 'b14 g40 m10', line: 'They signed with their tails. By evening the pantry was full, and even swept.' },
    dear: { change: 'b-5 m3', line: 'They left in the night, by ship. They took the good cheese and the captain.' },
    bad: { change: '', line: 'The rats have stayed, and a whole street has gone. The rats kept the curtains.' },
  },
  keepsake: { fact: 'hard-thimble', name: 'The crown of the king of the rats', about: 'He sent it when the treaty was a year old, by rat time. That is ten days.', gift: { bread: 2 }, news: 'Two crusts lie beside the thimble. The rats have shared for once.' },
  guard: { night: 'rats', text: 'Strange rats came tonight. The king of the rats showed them the treaty of day {d}, and then the door.' },
};
HARD_TEXTS.rats = `
# special:hard:rats-news | ask | g-30 m3 | m-2
! There are rats in the pantry, sire, and every day more! May I buy ropes and hang the bread from the ceiling? | Good. Then I only need a ladder, and long arms. | As you like, sire. I shall ask them to take turns.
% 2 | -1
> yes 0 | | Now the bread hangs over the kitchen. The cook fishes for it with a long stick.
> no 0 | b-3 | The rats have eaten in the pantry again. They had even laid the table.
# special:hard:rats-traps | ask | g-40 | m-2
? g-40 b6 | m-2
! My traps catch everything, Majesty! Today they caught me nine times! Will you buy all of them? | Splendid! Would you press here? I would like my thumb back. | Pity! Then I walk home on tiptoe. They are all open.
% -1 | 1
> yes 1 | m-3 | You bought the traps of Igor Snapp. They caught the cook, the guard and two dukes. No rats.
> no 0 | w3 m2 | Igor Snapp went home without his traps. The cook heats the oven with them.
# special:hard:rats-cats | ask | b-8 m3 | m-2
! I lend cats, darling. They want bread and milk, and nobody may thank them. Shall they stay in your pantry? | Good. They heard you. They pretend that they did not. | A pity. Seven has already chosen your bed.
% -1 | 1
> yes 1 | b-5 | You let the cats of Mirabel Purr stay. They drank the milk, and now they play cards with the rats.
> no 1 | m3 | You did not want the cats of Mirabel Purr. One stayed all the same, and she has caught two rats.
# special:hard:rats-piper | ask | m5 | m-2
! I play my flute, and all the rats follow me. I tell you my price only afterwards. Shall I play? | Then we both know what we are doing. I do, at least. | Wise. A little dull, but wise. I shall play for the frogs, then.
% 3 | -1
> yes 2 | g-150 m-2 | You let Quillon play for the rats. Today he named his price, and it hurts. He had warned you.
> no 1 | b-4 | You did not let Quillon play for the rats. They are all still here, and they have eaten well.
# special:hard:rats-cheese | ask | b-10 m4 | m-2
! I build a house of cheese for the rats, far away from yours. Will you pay me in bread? | Then they get a cellar as well. Rats like a cellar. | Then they stay with you, sire. It would have been a nice house.
% 2 | -1
> yes 0 | | Thirty rats have moved into the cheese house. They wipe their feet and eat the mat.
> no 1 | b-4 | You did not want the cheese house of Percy Rind. The rats have moved into your bread box instead.
# special:hard:rats-flour | tempt | g100 b-10 | -
! The rats have bitten your bread, my dear. I buy it all the same, and I pay well. Hungry people do not look at the holes. | A pleasure. I shall sell the holes to the baker. | Then eat it yourself, dear. You would be the first king who does.
% -2 | 2
> yes 1 | m-7 | You sold the bitten bread to Olga Weevil. She sold it in the market, and people knew where it came from.
> no 1 | g20 m4 | You did not sell the bitten bread to Olga Weevil. The town heard it and gave you a small present.
# special:hard:rats-boy | ask | b-3 m3 | m-3
! This is my rat Gregor, sire. He is a good one. May he stay with me, and may he have some bread? | He bows! Did you see? He does not do that for everybody. | We will go. He heard that, sire. He has put his paws over his ears.
% 2 | -1
> yes 1 | b9 | You let Tibb keep his rat Gregor. Gregor has shown him where the others hide your bread.
> no 1 | b-3 m-2 | You sent the rat Gregor away. He came back at night with friends, and they knew where the bread is.
# special:hard:rats-poison | trap | g-50 | -
? g-50 m4 | -
! My poison ends every rat, sire. I put it into your flour, where they eat. Do you buy it? | Excellent. Please do not shake my hand before I have washed it. | You are soft, sire. The rats will eat you as well.
% -2 | 2
> yes 1 | b-9 m-5 | You let Doctor Bane put poison into the flour. The rats read the label. The baker did not.
> no 1 | b4 m2 | You did not buy the poison of Doctor Bane. The baker was so glad that he baked for the whole night.
# special:hard:rats-king | risk | b-9 | m-3
! I offer you peace, sire. Every day you put bread on the third step. Then we never enter your pantry again. Do we agree? | Then we are neighbours. (He holds out a paw. It is very clean.) | I understand. Then nobody can stop my people. I cannot, either.
% 3 | -4
`;
TALK_TEXTS.push(`
// Mopsa: the pantry maid, counts, and is a little proud of the numbers
special:hard:rats-news > (hop) I counted them, sire! Forty at breakfast and ninety at supper! | One of them helped me with the last ten.
special:hard:rats-news~no > (hop) They are back, sire! I counted again! I ran out of numbers!
// Igor Snapp: the trap maker, every finger in a bandage, in love with his work
special:hard:rats-traps > (hop) Snap! That was nothing, Majesty! That was only the small one! | Please do not touch anything that I have put down.
// Mirabel Purr: lends cats, speaks like a cat, slowly
special:hard:rats-cats > These are my cats, darling. You may stand up for them. | This one is called Eleven. She does not work before noon. After noon she does not work, either.
// Quillon: the piper, honest, and that is what makes one nervous
special:hard:rats-piper > Two towns did not pay me. (He looks at his flute.) | It is very quiet there now.
// Percy Rind: builds out of cheese, serious as a master builder
special:hard:rats-cheese > I am a builder, sire. Others build with stone. I build with cheese. | Did you ever see anybody lick a stone house?
// Olga Weevil: the merchant, calls everybody dear
special:hard:rats-flour > You have rats, my dear, and I have a cart. I came as soon as I smelled it.
// Tibb: a boy with a rat in his cap
special:hard:rats-boy > Please do not scream, sire. I have something in my cap. | The last lady screamed. He had to lie down afterwards.
// Doctor Mordaunt Bane: proud of the wrong thing
special:hard:rats-poison > It has no colour and no smell. My assistants could never find the bottle. | I have no assistants any more.
// the king of the rats: very polite, a little vain, and tired of cellars
special:hard:rats-king > I am the king of the rats. You look down at me, sire. I am used to it. | My people lived here before there was a castle. Now they are hungry, like yours.
special:hard:rats-king~no > We have met before, sire. You sent me away. I am still polite.
`);

// ================================================================ the comet
HARD_TIMES.comet = {
  title: 'The comet',
  leans: ['yes juno-the-small-moon#1', 'yes edwin-nightlight#3', 'yes fair-clock-friday'],
  takes: { gold: { best: 0.02, worst: 0.12, least: 6 }, bread: { best: 0.03, worst: 0.12, least: 1 }, mood: { best: 0, worst: 6, least: 0 } },
  calm: [
    'It was a little larger tonight. The town looked up, said "well", and went to bed.',
    'Two bakers slept late because of Thursday. The third one has never sold so much.',
    'A man has planted an apple tree. He says that somebody will want apples.',
    'Some have packed. But they have unpacked the kettle again, because one needs tea.',
    'It lights the whole street now. People save candles. One must see the good in it.',
  ],
  hard: [
    'Half the town did not go to work. What for, they say. The cows ask the same.',
    'People have eaten their winter stores at one sitting. They are sorry, and very full.',
    'Everybody now says what he always wanted to say. Nine families no longer speak.',
    'The mill stands still. The miller sits on the roof in his best shirt and waits.',
    'Nobody pays, nobody bakes, nobody shuts a door. Why should one, they say.',
  ],
  ends: {
    well: { change: 'g120 b6 m12', line: 'It went over the roofs and lost a small piece. Then supper was ready, as every day.' },
    dear: { change: 'g-30 m4', line: 'It passed. The town stood there in its best clothes and looked for its things.' },
    bad: { change: '', line: 'It passed. But many had left before it, with the silver, and the baker in his boat.' },
  },
  keepsake: { fact: 'hard-star', name: 'A small piece of the comet', about: 'It landed in a flower pot, and it is still warm. People come to look.', gift: { gold: 3 }, news: 'Somebody has paid to see the piece of the comet. He made a wish, and a mess.' },
  guard: { night: 'thief', text: 'The thief came in the dark. But since day {d} it is not dark here, because of the small star.' },
};
HARD_TEXTS.comet = `
# special:hard:comet-news | both | m-5 | m3
! A star with a long tail is coming nearer, sire. The people ask me what it is. Do I tell them the truth? | Good. I will tell them slowly, and with a drawing. | Then I say it is a kite. I hope that nobody asks who holds the string.
% 2 | -2
> yes 0 | | They were very quiet. Then they asked whether they may still hang out the washing.
> no 1 | m-9 | You let Astrid tell people that the comet is a kite. A child asked who holds the string.
# special:hard:comet-prophet | ask | m-6 | m-3
! On Thursday it falls on us, King! May I say it from your balcony, so that everybody stops working? | Weep, people! And come a bit closer, the balcony is small! | Then I say it at the well! People come there with buckets anyway!
% -3 | 2
> yes 1 | g-60 m-3 | You let Brother Omen speak from your balcony. Nobody works now. He has bought himself a house.
> no 1 | m5 | Brother Omen had to speak at the well. Somebody asked him which Thursday. He did not know.
# special:hard:comet-house | ask | g-40 m4 | m-3
! I sold my house for a cheese, because the world ends. Now the cheese is gone. Will you help me to buy the house back? | I run! And then I sit down in it, and I do not move. | You are right. It was a very good cheese, that is the trouble.
% 2 | -1
> yes 0 | | Ivo Hasty has his house back. The rind of the cheese hangs over the door.
> no 1 | p-1 m-2 | You did not help Ivo Hasty with his house. He has left. He still talks about the cheese.
# special:hard:comet-trader | tempt | g140 | -
! People sell their houses for almost nothing, sire. I buy them all. Give me your seal, and I share with you. Yes? | Thank you. Let us hope that the star misses us. | How noble. Then I only buy from those who are in a hurry.
% -3 | 2
> yes 1 | p-3 m-6 | You gave Cordula Nipp your seal. Now she owns the bakery, the bridge and two streets.
> no 1 | p1 m4 | You did not give Cordula Nipp your seal. People heard it. They kept their houses and stayed.
# special:hard:comet-wedding | ask | b-6 m4 | m-3
! We want to marry today, Majesty! There is so little time! Will you give us a party with cake? | Oh! What is your name? No, yours, darling! | Then we wait, darling. How long do people wait, normally?
% -1 | 1
> yes 1 | m-4 | You gave Daisy and Alwin their quick wedding. Now half the town wants one, and the cooks do nothing else.
> no 1 | m5 | You told Daisy and Alwin to wait. Now they know each other, and they like it even better.
# special:hard:comet-baker | ask | b8 g-20 | m-4
! Everybody says that there is no Friday, so I stopped baking. Will you order bread for Friday, sire? Then I have to bake. | For Friday. I write it down. Friday. It looks quite nice. | Then I lie down on my flour. It is soft, at least.
% 3 | -2
> yes 0 | | The baker has a sign on his door: open on Friday. The whole street has read it.
> no 1 | b-6 | You did not order bread for Friday. Mortimer Crust has let his oven go out.
# special:hard:comet-umbrella | trap | g-60 | -
? g-60 m4 | -
! I sell an umbrella out of iron, Highness! It is big enough for one king! Do you want it? | A wise choice! Do not walk with it. It is only for standing. | Then I keep it! And when the star falls, I shall say nothing! Loudly!
% -2 | 1
> yes 1 | m-7 | You bought the iron umbrella of Rufus Dome. People have seen that there is only one.
> no 1 | g20 | You did not buy the iron umbrella. Rufus Dome left it in your hall, and the smith paid for the iron.
# special:hard:comet-child | both | m3 | m2
! If the world ends on Thursday, must I still clean my teeth? Mother says I should ask the king. | On Thursday as well? Then you must be VERY sure. | Really? (She looks at the star, and she is a bit afraid.)
% 2 | -2
> yes 1 | m7 | You told Nele to clean her teeth. The whole town heard it, and everybody slept better.
> no 1 | m-6 | You told Nele that she need not clean her teeth. Now the mothers are afraid as well.
# special:hard:comet-last | both | m4 | m-6
! It is as large as the church now, sire. Shall I ring for supper, as always? If not, I ring the storm bell. | For supper, then. Forty years, and my hands have never shaken so. | The storm bell. Oh, how they will run. (He goes slowly.)
% 3 | -3
`;
TALK_TEXTS.push(`
// Astrid Lens: looks at stars, does not sleep, very exact
special:hard:comet-news > I look at the stars, sire. Last night there was one too many. | First I cleaned my glass. Then I cleaned the chimney. It is still there.
special:hard:comet-news~no > There is a new one, sire. Last time you called it a kite.
// Brother Omen: loud, and enjoys it
special:hard:comet-prophet > (hop) THURSDAY! | Excuse me. It comes over me. Mostly after lunch.
special:hard:comet-prophet~no > (hop) FRIDAY, then! I have counted again!
// Ivo Hasty: does everything first and thinks afterwards, takes it lightly
special:hard:comet-house > I am a quick man, sire. First I do something, and then I think.
// Cordula Nipp: buys, calm and friendly like a spider
special:hard:comet-trader > What a beautiful star, sire. It makes everything so cheap. | Yesterday I bought a church tower. I do not even pray.
// Daisy and Alwin: known each other since breakfast
special:hard:comet-wedding > (hop) We met this morning! We both wanted the last egg! | And then we thought: maybe there will never be another one!
// Mortimer Crust: a baker without hope, and with flour
special:hard:comet-baker > I have baked for this town for thirty years, sire. They came every morning. | Now they sit on the roof and wait.
// Rufus Dome: sells umbrellas, flatters
special:hard:comet-umbrella > (He knocks on it.) Do you hear that, Highness? Iron! | What a fine head you have. It would be sad if something fell on it.
// Nele: seven years old, wants to know it exactly
special:hard:comet-child > (hop) I have three questions. This is the short one. | The other two are about horses.
// Gaffer Toll: rings the bells, hears badly, sees well
special:hard:comet-last > You must speak up, sire. The bells took my ears. I still have my eyes, and I see THAT. | My wife has put the soup on. She does it every Thursday.
`);

// ================================================================ the other king
HARD_TIMES.king = {
  title: 'The other king',
  leans: ['yes ned-nearly#0', 'yes conrad-halloo#3', 'yes fair-statue-uncle', 'yes special:crook:fabian-king'],
  takes: { gold: { best: 0.03, worst: 0.16, least: 7 }, bread: { best: 0, worst: 0.08, least: 0 }, mood: { best: 0, worst: 6, least: 0 } },
  calm: [
    'The other king gave away hats today. Our people took them and came home again.',
    'Some paid their taxes to the other king. Some of those have asked for them back.',
    'The other king waved for two hours. People say that he is very good at it.',
    'Two farmers had a quarrel about who is the real king. Then they had supper.',
    'The other king has made a law against rain. It rained on him, too.',
  ],
  hard: [
    'Half of the taxes went to the other king. He says thank you to everybody by name.',
    'The other king has given away your cows. The farmers came to fetch them.',
    'The other king has a taller crown now. The town walks over there on Sundays to look.',
    'Somebody asked the guard where the king lives. The guard had to think about it.',
    'The children play king and king. Nobody wants to be you.',
  ],
  ends: {
    well: { change: 'g130 b5 m12', line: 'He waves from your window now. The people went home and brought their taxes along.' },
    dear: { change: 'g-40 m3', line: 'He left in the night with a sack. In the morning everybody knew again who the king is.' },
    bad: { change: '', line: 'He bowed and went, and a whole street went with him. He knows all their names.' },
  },
  keepsake: { fact: 'hard-crown', name: 'The crown of the other king', about: 'It is made of paper and glue. People pay to try it on. You did, too.', gift: { gold: 3 }, news: 'Somebody has paid to wear the paper crown for an hour. He was very strict.' },
  guard: { night: 'leaving', text: 'They wanted to leave with their carts. But the other king stood at the gate and waved. They stayed for supper.' },
};
HARD_TEXTS.king = `
# special:hard:king-news | both | g-30 m4 | m-4
! People bring me papers with your name on them. You promise them gold, sire. But you never wrote these! Shall I pay them? | I pay, sire. While I pay, he writes more. | I will tell them that it is not your hand. It is a nicer one, sadly.
% -1 | 2
> yes 1 | g-30 | You paid for the papers of the other king. He heard about it, and he wrote twice as many.
> no 1 | m2 | You did not pay for the papers of the other king. Now people hold every paper against the light.
# special:hard:king-cow | ask | g-20 m4 | m-4
! On Sunday you promised me a cow, Majesty. You had such a friendly smile. May I have the money for it now? | Thank you! You were taller on Sunday, but today you are nicer. | Then it was not you. The other one said that you would say this.
% 2 | -1
> yes 0 | | Dotty Haybale has her cow. She tells everybody which king paid for it.
> no 1 | m-3 | You did not pay for the cow of Dotty Haybale. She now says that the other one is the real king.
# special:hard:king-tax | tempt | g120 m-8 | m3
! Many people paid their taxes to the other king by mistake. I can fetch the money from them once more. Shall I? | Good. I take a guard along, and a big bag. | As you wish. I have never gone home with an empty bag before.
% -3 | 2
> yes 1 | p-2 m-4 | You let Egbert Levy take the taxes twice. Some families have moved to the other king.
> no 1 | g40 | You did not take the taxes twice. Some people were ashamed and brought you half of the money.
# special:hard:king-twin | trap | g-30 | -
? g-30 m4 | -
! The other king has the same beard as you. I shave yours off, and everybody sees who is who! Shall I? | Hold still! Oh, there is a chin! It is not your best side! | Then everything stays as it is. Two kings, one beard.
% -2 | 1
> yes 1 | m-6 | You let Alfonso Clip shave you. Your own guard asked you to wait outside. Your beard is back now.
> no 1 | g20 m2 | You kept your beard. The beard of the other king has a string. Some brought you their taxes again.
# special:hard:king-signet | trap | g-40 | -
? g-40 m2 | -
! I make you a new royal seal, sire. Then nobody can copy your letters any more. Do you want one? | A pleasure. He took the large one, too. I mean, one takes the large one. | Then not. My other customer was quicker.
% -1 | 1
> yes 1 | m-4 | You bought a new seal from Perpetua Wax. The other king has the same one. She sells to every king.
> no 1 | g20 | You bought no seal from Perpetua Wax. A child draws your face on the letters now. People pay for them.
# special:hard:king-bread | ask | b-9 m5 | m-5
! The other king gives soup to everybody on Saturdays, so they all go there. May I cook soup for them here, sire? | Good. Mine has something in it. His is mostly warm. | Then I go and look at his pot. Only to learn something.
% 2 | -2
> yes 0 | | They ate at your table and stayed until dark. Somebody even washed up.
> no 1 | p-1 b-3 | You did not let Hanne Ladle cook for the town. On Saturday she cooked for the other king.
# special:hard:king-soldier | risk | g-60 | m-2
! I take my men and two ladders! Tonight I bring you the other king! Do you give the order, sire? | FORWARD! Which way is it? | No order. Then we clean the ladders again. They are very clean.
% -2 | 2
> yes 1 | m-6 | You sent Captain Crash to catch the other king. He came back with the miller, who also has a beard.
> no 1 | m3 | You sent no soldiers. The other king had waited for them all night, in his best armour. He has a cold.
# special:hard:king-mother | ask | b-5 m2 | m-3
! The other king is my grandson. He is not bad, he is only hungry and alone. May I take him bread from you? | You have a good heart. I will tell him who sent it. | Then I take him my own. It is hard, but he has good teeth.
% 2 | -1
> yes 1 | g30 | You sent bread to the other king. He sent back a bag of gold and wrote: sorry. It was his real name.
> no 1 | m-2 | You gave Granny Edda no bread for her grandson. Now he gives away things of yours that are bigger.
# special:hard:king-false | risk | g-20 | m-3
! Nobody ever bowed to me before, sire. I liked it too much. May I stay here, and wave for you when you are tired? | I will wave so well! (He bows. His beard falls off.) | I understand. (He takes the crown off, and he looks very small.)
% 3 | -3
`;
TALK_TEXTS.push(`
// Cuthbert Tally: counts the treasure, loves good handwriting
special:hard:king-news > There is another king in the next village, sire. | He looks like you. He signs like you. His handwriting is better.
special:hard:king-news~no > There is another king again, sire. He has practised.
// Dotty Haybale: friendly, believes everybody
special:hard:king-cow > Good morning again, Majesty! It is me, from Sunday! | You held my hand and asked about my knee.
// Egbert Levy: takes the taxes, dry as paper
special:hard:king-tax > I went to the houses today, sire. They said: we have paid already. | They showed me a paper with a heart on it. We never draw hearts.
// Alfonso Clip: barber, sings while he works
special:hard:king-twin > La, la, la! Two kings with one beard! What a time for a barber! | Sit down, Majesty. Oh, you sit already.
// Perpetua Wax: makes seals, says a little too much
special:hard:king-signet > I make seals for kings, sire. Business is good. | This week I have twice as many kings as usual.
// Hanne Ladle: cooks, says what she thinks
special:hard:king-bread > People do not love that man, sire. They love soup. | I know how that works. I have been married.
// Captain Boldwin Crash: loud and brave, never looks twice
special:hard:king-soldier > (hop) FORTY MEN, SIRE! TWO LADDERS! | We have been to every village. It must be one of the others.
// Granny Edda: small, warm, tells the truth about everybody
special:hard:king-mother > I know the other king, sire. I taught him to walk. | His name is Wilfred. He made the beard out of my wool.
// the other king: he looks like the king, and nobody has ever looked at him before
special:hard:king-false > (He stands very straight. He looks like you. One thing is not quite right.) | My name is Wilfred. I sold brushes. One day somebody said: you look like the king.
special:hard:king-false~no > It is me, Wilfred. I tried to sell brushes again, sire. They all wanted me to wave.
`);

// ================================================================ the snail fever
HARD_TIMES.snails = {
  title: 'Snail fever',
  leans: ['yes dash-mudgallop#0', 'yes delphine-splashwell#3', 'yes angus-sinkwell#1'],
  takes: { gold: { best: 0.02, worst: 0.17, least: 6 }, bread: { best: 0.02, worst: 0.12, least: 1 }, mood: { best: 0, worst: 4, least: 0 } },
  calm: [
    'Snails cost twice as much as yesterday. Most people only looked, and went to work.',
    'A man sold his boat for a snail. His wife has sold the snail for a boat.',
    'The great race was today. It is still going on.',
    'Somebody asked what one can do with a snail. The whole market was quiet for a moment.',
    'Fewer people shout at the snail market. One of them has gone home to sleep.',
  ],
  hard: [
    'Snails cost twice as much as yesterday. The baker has shut. He has a snail now.',
    'People borrow money for snails, and they borrow snails to get money.',
    'Nobody brings in the corn. The whole town stands around a table and looks at a shell.',
    'The mill was sold for one snail. The snail lives in it.',
    'Everybody is rich today, and nobody has any bread.',
  ],
  ends: {
    well: { change: 'g140 b4 m8', line: 'By noon a snail cost nothing. People laughed at themselves and went back to work.' },
    dear: { change: 'g-40 m-2', line: 'By noon a snail cost nothing. It took until evening to find out who owns which house.' },
    bad: { change: '', line: 'By noon a snail cost nothing. Neither did the town. Many left it to the snails.' },
  },
  keepsake: { fact: 'hard-snail', name: 'Thunder, a snail who has retired', about: 'He was worth a mill once. He does not know it. That is why people like him.', gift: { gold: 2 }, news: 'Children have paid to see Thunder run. It was a long and quiet evening.' },
};
HARD_TEXTS.snails = `
# special:hard:snails-news | risk | g-40 | m-1
! Everybody buys racing snails, Majesty! Tomorrow they cost twice as much! Will you buy one as well? This is Thunder! | He likes you! He has just moved! Did you see it? | Tomorrow you will wish that you had! Everybody says so!
% -1 | 1
> yes 0 | | You own a racing snail now. The whole town knows it, and everybody wants one.
> no 1 | g20 m1 | You bought no snail from Nanette Slick. Two others saw it, and they paid their taxes instead.
# special:hard:snails-offer | both | g160 | m1
! You own the snail Thunder, Majesty. I want him so much! I pay you more than you paid. Do you sell him to me? | Mine! He is mine! Now I only need somebody who buys him from me! | Then you know something! I shall tell everybody that the king keeps his!
% 2 | -2
> yes 1 | m2 | You sold your snail in time. Some people saw it, and they sold theirs as well.
> no 1 | m-3 | You kept your snail, so everybody bought even more of them. Yours has eaten a curtain.
# special:hard:snails-baker | ask | g-50 b6 | m-4
! I sold my oven for a snail, sire. Now I have no bread and a very slow snail. Will you help me to buy the oven back? | I run! I bake tonight! I never want to see a shell again! | Then I teach the snail to bake. It will take a while.
% 2 | -1
> yes 0 | | Ottokar has his oven back. The first loaf looks a little like a snail.
> no 1 | b-5 | You did not help Ottokar to get his oven back. The street has had no bread since then.
# special:hard:snails-grandpa | ask | m-3 | m1
! I have seen this before, sire. It ended in one hour. May I warn the people at the market, and say that you believe me? | They will throw something at me. I hope that it is an onion. | They will find out by themselves. We all did.
% 3 | -2
> yes 1 | m6 | You let old Fennimore speak at the market. Many laughed at him. Some went home and sold their snail.
> no 1 | m-2 | You did not let old Fennimore speak. He sits at the market and counts. He will not say what.
# special:hard:snails-bank | trap | g-100 | -
? g-100 m5 | -
! Lend your gold to the people who buy snails, sire. Everybody pays you back more than he got. Shall we begin? | Wonderful. Money for everybody, and everybody buys snails. | How careful you are. Being careful has made nobody rich.
% -3 | 2
> yes 2 | g20 m-3 | You lent your gold for snails. Today Sir Basil paid you back. He paid in snails.
> no 1 | w3 m2 | You lent no gold for snails. Sir Basil lent his own instead. He has sold you his big door as wood.
# special:hard:snails-law | both | m-4 | m2
! I can forbid the snails, sire. Whoever sells one goes to prison. The prison is small. Shall I write the law? | It is written. I have already caught my own husband. | Then they stay free, and so do the snails.
% -1 | 1
> yes 1 | m-4 | You forbade the snails. Now people buy them at night, and at night they cost twice as much.
> no 1 | m2 | You did not forbid the snails. People can see the prices by daylight, and some get frightened.
# special:hard:snails-lettuce | tempt | g110 b-9 | -
! All these snails want lettuce, sire! Let me plant it on your corn field! I pay you well for it! Do we agree? | Hurrah! I pull out the corn myself! | Then I plant it on my roof. It is not much, but it has a view.
% -2 | 2
> yes 1 | b-5 m-2 | You let Lettie Leaf plant lettuce on your corn field. The snails are fat, and the people are not.
> no 1 | b4 | You kept your corn field. It has been cut by three men who had just sold their snails.
# special:hard:snails-child | ask | m-2 | m2
! A man wants to give me his house for my snail. But my snail is a stone, I painted it. Must I tell him? | Oh. Then I tell him now. He will be sad, and then he will be glad. | Really? Then I have a house now. I do not even have a bed.
% 3 | -3
> yes 1 | m6 | You told Jost to say that his snail is a stone. Since then everybody looks at his own snail very closely.
> no 1 | m-6 | You let Jost sell his painted stone for a house. Now everybody paints stones.
# special:hard:snails-last | tempt | g-150 | m-2
! This is the Emperor, the best snail of all! You are the first one whom I ask today! Will you buy him, sire? Please? | Sold! Oh, thank you! I must go! Do not ask me where! | No? Oh. Nobody wants him. Nobody has asked me anything since this morning.
% -3 | 3
`;
TALK_TEXTS.push(`
// Nanette Slick: sells snails, first very sure, on the last day no longer
special:hard:snails-news > (hop) Have you heard it, Majesty? The whole town has the snail fever! | My neighbour bought a snail on Monday. Today he has a horse!
special:hard:snails-news~no > (hop) The snails are back, Majesty! This time it is different!
special:hard:snails-last > I am still here, Majesty! Everything is fine! Why do you ask? | It is so quiet at the market today. They are all just having breakfast.
// Gunther Glee: must have it, whatever it costs
special:hard:snails-offer > (hop) Is he here? Is he well? Has he eaten? | I sold my bed this morning. Who needs a bed?
// Ottokar Flourish: a baker with an artist's soul
special:hard:snails-baker > I was the best baker of my street, sire. | Then somebody showed me a shell. It had such a beautiful curve.
// old Fennimore: has seen it all, talks about onions
special:hard:snails-grandpa > When I was young, it was onions. Everybody bought onions. | My father gave a horse for one. We ate it on Sunday, and he cried.
// Sir Basil Interest: smooth, everything is somebody else's money
special:hard:snails-bank > I have a bank, sire. It is a small room with a big door. | People borrow from me, and I borrow from people. It has always worked.
// Judge Primrose: strict, in a hurry with the law
special:hard:snails-law > My court is empty, sire. The judge next door is out buying a snail. | I have written laws all night. I am rather good at it.
// Lettie Leaf: green fingers, thinks only of lettuce
special:hard:snails-lettuce > I grow lettuce, sire. For ten years nobody said thank you. | Now they kiss my hands. Most of them are snails.
// Jost: six years old, honest, with paint on his nose
special:hard:snails-child > He never runs, sire. But he never loses his colour, either. | I call him Rock.
`);

// ================================================================ the great sneeze
HARD_TIMES.sneeze = {
  title: 'The great sneeze',
  leans: ['yes general-balthazar-grind#0', 'yes fair-statue-sneeze', 'yes olive-squeezley#2'],
  takes: { bread: { best: 0.04, worst: 0.17, least: 2 }, gold: { best: 0.02, worst: 0.12, least: 5 }, mood: { best: 0, worst: 5, least: 0 } },
  calm: [
    'Eleven people sneezed today. Everybody said "bless you", and that took most of the morning.',
    'Half the mill is in bed. The other half has turned the wheel.',
    'The town sneezes at eight, at noon and at supper. One gets used to it.',
    'The geese do not sneeze. They have taken over the night watch, and they do it well.',
    'The first ones are out of bed. They look thin, and they talk a lot.',
  ],
  hard: [
    'The whole market sneezed at once. The cheese was found on the church.',
    'Nobody has worked today. Nobody could find his hat, either.',
    'The baker sneezed into the flour. Now nobody knows where the baker is.',
    'The watchman sneezed, and all the lamps went out. The next street sneezed back.',
    'The town is in bed. One hears it in the next kingdom.',
  ],
  ends: {
    well: { change: 'b8 g60 m12', line: 'They stayed at home once more, and in the morning nobody sneezed. It was very quiet.' },
    dear: { change: 'b-4 m3', line: 'It is over. Everybody has a red nose, and somebody else\'s hat.' },
    bad: { change: '', line: 'After the feast it began again. A whole street has moved to where the air is better.' },
  },
  keepsake: { fact: 'hard-lemon', name: 'A small lemon tree', about: 'It grew out of the last lemon. People come for the smell, and some stay.', gift: { bread: 1, people: 1 }, news: 'The cook has made a lemon cake. Somebody smelled it and moved in.' },
};
HARD_TEXTS.sneeze = `
# special:hard:sneeze-news | both | g-30 m-3 | m2
! The great sneeze is in the next village, sire. A shut gate keeps it out, but then nobody can trade. Shall we shut it? | Good. I shut it. I also shut the window. | Then we all buy handkerchiefs. (She takes one step back.)
% 2 | -2
> yes 0 | | You shut the gate. Only three people sneeze in the town, and one only pretends.
> no 1 | m-4 | You left the gate open. A cheese merchant came in. He sneezed, and then he shook every hand.
# special:hard:sneeze-lemons | both | m-1 | m4
! I have the last lemons, King. They help against the sneeze. Who gets them, the guards or the children? | To the guards, then. They will make a face like the enemy. | To the children, then. They will make a face, and then they get up.
% -1 | 2
> yes 1 | m-3 | You gave the lemons to the guards. They are strong and awake, and they guard the beds of the children.
> no 1 | m4 | You gave the lemons to the children. This morning they were outside again. One hears it.
# special:hard:sneeze-quack | trap | g-40 | -
? g-40 m5 | -
! Whoever sits on a warm hen for one hour never sneezes again, Majesty! I sell the hens! Do you buy them for the town? | Sit still! She decides when the hour is over! | You do not believe me? The hen has heard that!
% -1 | 1
> yes 1 | b3 m-4 | You bought the warm hens of Madame Bruma. The people still sneeze. Now the hens sneeze, too.
> no 1 | b3 m1 | You did not buy the warm hens of Madame Bruma. She ran off with a cold. The hens stayed and lay eggs.
# special:hard:sneeze-nurse | ask | b-10 m4 | m-5
! They lie in bed and cannot cook, sire. I bring hot soup to every door. Will you give me bread for it? | Bless you. That is not a sneeze, I mean it. | Then I bring them water. I can make it look like soup.
% 3 | -2
> yes 0 | | Sister Benedetta was at every door. Behind most of them somebody asked for more.
> no 1 | p-1 | You gave Sister Benedetta no bread for the sick. Some of them got up too early and left the kingdom.
# special:hard:sneeze-merchant | tempt | g90 | -
! I have wagons full of cloth outside, King. Open the gate for me for one hour. I pay you well! Is that a yes? | One hour! Only my wagons! And my cousins! And their... ha... nothing! | A pity. Then I sell it to somebody with a cold.
% -3 | 2
> yes 1 | m-5 p-1 | You opened the gate for Lorenz Linen. He brought cloth, nine cousins, and the sneeze in every one of them.
> no 1 | p1 m2 | You did not open the gate for Lorenz Linen. He sneezed all night outside. A family feels safe here now.
# special:hard:sneeze-grandma | ask | m-2 | m-1
! Put onions into your socks, my boy. My family has always done it. Shall I tell the whole town to do it? | Good boy. You will smell it, and you will be glad. | Then not. You were a clever child once, I am sure.
% 2 | -1
> yes 1 | m5 | You let Nana Thistle put onions into all the socks. It works. Nobody goes near anybody any more.
> no 1 | m-2 | You did not want the onions of Nana Thistle. She has no cold. Everybody around her has one.
# special:hard:sneeze-actor | ask | b-5 | m-2
! I am so ill, sire. Ha... choo. I cannot work. May I stay in bed, and somebody brings me food? | Thank you, sire! I run to my bed! I mean, I crawl. | No? Hm. How did you see it? Was it the choo?
% -1 | 1
> yes 1 | b-4 m-2 | You believed the sneeze of Lazy Ludger. Today twenty men stood at the gate and said choo.
> no 1 | b4 | You did not believe Lazy Ludger. He was so ashamed that he worked, and then he really sneezed.
# special:hard:sneeze-curtains | ask | g-20 m3 | m-2
! We have no handkerchiefs left, sire. People use their hats. May I cut up your old curtains and sew new ones? | Thank you. They get gold edges. Nobody will sneeze as finely as we do. | Then they go on using their hats. Do not put on a hat, sire.
% 2 | -1
> yes 0 | | Everybody has a royal handkerchief now. Some do not dare to use it.
> no 1 | m-3 | You kept your curtains. The people used their hats, and then the hats flew over the church.
# special:hard:sneeze-last | both | b-8 m6 | m-5
! Nobody has sneezed today! May we have a big feast tonight, all in one hall? Ha... ha... No. It is gone. | Hurrah! Everybody comes! Even those who are still in bed! | Not even a small one? Ha... ha... CHOO! Oh.
% -3 | 3
`;
TALK_TEXTS.push(`
// Doctor Adelheid Swab: strict and clean, always one step away
special:hard:sneeze-news > Please stay where you are, sire. I also stay where I am. | In the next village they all sneeze. One sees the hats fly from here.
// Paco Sour: a sailor with lemons, makes a sour face
special:hard:sneeze-lemons > I had a full ship, King. Then the crew was thirsty. | I ate one, too. Since then my face looks like this.
// Madame Bruma: sells hens as medicine, whispers
special:hard:sneeze-quack > Psst. All the doctors know it, and none of them says it. | This is Doctor Feather.
// Sister Benedetta Broth: tired, goes on all the same
special:hard:sneeze-nurse > I have not slept since Monday, sire. I only sat down once, and it was on a cat. | I know every bed in this town now.
// Lorenz Linen: a merchant with a red nose who says that he has none
special:hard:sneeze-merchant > I am completely well, King. My nose has always been this red. | My eyes only cry because I am so glad to see you.
// Nana Thistle: treats the king like a grandson
special:hard:sneeze-grandma > Let me look at you, my boy. You are pale. Do you eat enough? | Eighty-four years, and I never had a cold.
// Lazy Ludger: a bad actor
special:hard:sneeze-actor > Ha... (He looks at you.) Choo. | Did you hear it, sire? That was a big one.
// Tessa Hem: sews, sees cloth everywhere
special:hard:sneeze-curtains > What a beautiful hall, sire. So much cloth on the walls. | I sew day and night. They sneeze faster than I sew.
// Mayor Festina: wants a feast, at any time
special:hard:sneeze-last > (hop) It is over, sire! I feel it! I feel wonderful! | I have already hung up the lamps. And the garlands. And I have asked everybody.
`);
COURT_TEXTS.push(...Object.values(HARD_TEXTS));
