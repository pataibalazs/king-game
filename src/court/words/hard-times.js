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
! The well is ice down to the bottom, sire. Shall I open the royal woodshed for the town? Seven logs tonight. | Good. Then I shall need my hands back from my pockets. | As you wish. I go back to the gate. It is still holding my glove.
% 2 | -1
> yes 0 | | They stand in a row in the snow, and nobody pushes. Everybody gets a log.
> no 0 | w-2 | At midnight somebody has fetched a log all the same. He has left a button for it.
# special:hard:frost-oven | both | b8 m-3 | b-4 m6
! One cart of wood came through, sire, and I have two doors. The bakery or the school? I cannot saw a fire in half. | To the oven, then. The children can come and look at it. | To the school, then. The baker will sit in the back row.
% 1 | 1
> yes 0 | | The bread is warm. The children learn to count on blue fingers.
> no 0 | | All the children came today. So did nine grandfathers and a goat.
# special:hard:frost-chairs | ask | w-4 m3 | m-3
! I ask for nothing, sire. If you smell varnish, that is my chairs. With four logs I could keep the table. | You are kind. Come to supper. You must only bring something to sit on. | No, no. It is a big table. It will do until Thursday.
% 2 | -1
> yes 0 | | She keeps one chair. It was his, and it is ugly, and nobody may sit on it.
> no 0 | | That evening a table burns. It was made for eight, and it gives a very good light.
# special:hard:frost-door | ask | w-6 m4 | p-2 m-5
! The table burned for two days. Now there is only the door. Have you six logs, sire? A door is so hard to replace. | Then I hang it up again. It was a little bit in the snow already. | Well. Then nobody has to knock.
% 2 | -2
> yes 0 | | She has hung a coat on the door, because it had been so brave.
> no 1 | | The house of Widow Pim has no door now, and no Widow Pim. Two neighbours went to look for her.
# special:hard:frost-stones | trap | g-40 | -
? g-40 m4 | -
! Warm stones, Majesty! Forty coins the sack! They stay warm until spring! Feel this one! Quickly, please, feel it now! | Wonderful! I run! I mean, I go. At the usual speed. | Your loss! Then I sit on them alone!
% -1 | 1
> yes 1 | m-4 w-2 | The warm stones are cold. The seller had been sitting on them. All night, like a hen.
> no 0 | w3 | He leaves his sledge at the gate, to run faster. It is good dry wood.
# special:hard:frost-wolves | risk | b-4 | -
! The wolves lie at the fence, sire. They do not even look at the sheep. Shall I let them in? They are only cold. | I will lie down in the middle. Then they have to be polite. | I told them. One of them sighed like my uncle.
% 1 | -1
> yes 1 70% | b4 m7 | Sheep, wolves and Una Fold slept in one heap. Nobody was eaten, and nobody was cold.
> yes 1 30% | b-7 m-3 | In the morning all the wolves were still in the barn. Two of the sheep were not.
> no 1 | b-6 | The wolves did not come into the barn. They came into the smoke house. It was warm there, and full of ham.
# special:hard:frost-merchant | tempt | g130 w-10 | -
! Ten logs, a hundred and thirty coins. Tomorrow I sell them to your people for two hundred. You see, I am quite open. | A pleasure. Cold is only a price that nobody has paid yet. | Then you are a warm man, and I am a rich one. We both keep something.
% -2 | 2
> yes 1 | m-7 | People recognised the logs. Your crown is burned into every one of them, and they cost double now.
> no 1 | w4 | A merchant is stuck in the snow outside the gate. People help to unload him, one log after the other.
# special:hard:frost-dance | ask | b-5 g-20 m6 | m-2
! One hall, sire, fifty people, no stove! If they dance they are warm! Open yours tonight? Twenty coins, and some bread? | Then move the throne a bit! We need that corner for the polka! | Then we stand still. Look. I have stopped. I can feel my ears go.
% 2 | -1
> yes 0 | | Until morning the floor shakes. Even the ice on the windows lets go.
> no 0 | p-1 | They dance on the moat instead. Where the ice is thin, they dance faster.
# special:hard:frost-thaw | trap | w-14 | -
! I shall light a fire under the winter itself! On the hill! Fourteen logs, and by Friday it has to take off its coat! | At last a king who thinks upwards! | Then the winter wins, and you have helped it!
% -2 | 1
> yes 1 | m-4 | The great fire burned all night on the hill. The winter came closer, to warm its hands.
> no 0 | w2 | He throws down his torches and stamps out. The cook picks them up. They burn well.
# special:hard:frost-queen | risk | w-6 | m-3
! It snows where I stand, so I never see the way. May I sit by your fire, only until I know where my home is? | (She sits down. The first flake melts, and she looks at it for a long time.) | I understand. Everybody does it. Please close the door well, it is cold.
% 3 | -4
`;
TALK_TEXTS.push(`
// Barth: the man at the gate, slow, his beard is ice
special:hard:frost-news > (shake) Please do not touch the beard, sire. It breaks. | This morning I wanted to go home, and the gate did not let go of me.
special:hard:frost-news~no > Last time it took my left ear, sire. I still hear the sea with it. | It is back.
// Hob: drives the wood cart, counts everything in halves
special:hard:frost-oven > (hop) Seven hours for half a mile! The horse has pulled me for the other half.
// Widow Pim: does not complain, that is the bad thing
special:hard:frost-chairs > I began with the green one, dear. My husband could never stand it. | Then I burned the one he liked. That was harder.
special:hard:frost-door > (nod) It is only me again. I have brought no chair, as you see.
special:hard:frost-chairs~no > I have new chairs, dear, from my sister. I look at them and think: which one first?
// Caspar Glow: in a hurry, and always sits down
special:hard:frost-stones > (hop) One moment! I must sit down! No, on the sack, please! On the goods! | So. Where were we? Eight minutes. We have eight minutes.
// Una Fold: a shepherd girl, listens to animals more than to people
special:hard:frost-wolves > Eleven of them. I have given them names, because one sleeps better then. | The one with the ear is Agnes.
// Valerian Dearth: the merchant, calm, honest in the worst way
special:hard:frost-merchant > A fine hall. I would sell the doors first. They are oak. | I do not mean today.
// Jory Stamp: cannot stand still, for a good reason
special:hard:frost-dance > (hop) Do not look at my feet! (They have not stopped since Tuesday!) | (hop) They were blue! Now they are only red!
// Professor Thaw: burned eyebrows, great plans
special:hard:frost-thaw > You have put a stove into every house. Small thoughts, sire! | I have thought of ONE stove. It has cost me my eyebrows.
// the tired woman: they call her the snow queen, and she is only tired
special:hard:frost-queen > The children call me the snow queen. I have no crown. This is ice, it grows by itself. | I have walked around your town for days. I saw your windows each time.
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
! Forty rats at breakfast, sire, and ninety at supper! May I hang the bread from the ceiling? Rope costs thirty. | Good. Then I only need a ladder, and long arms. | As you like, sire. I shall ask them to take turns.
% 2 | -1
> yes 0 | | Now the loaves hang over the kitchen. The cook fishes for them with a long stick.
> no 0 | b-3 | The rats have laid the table for tomorrow. There is a chair for the pantry maid.
# special:hard:rats-traps | ask | g-40 | m-2
? g-40 b6 | m-2
! This is my best trap, Majesty! It has caught me nine times today! Forty coins, and I leave you all twelve! | Splendid! Would you press here? I would like my thumb back. | Pity! Then I walk home on tiptoe. They are all open.
% -1 | 1
> yes 1 | m-3 | Twelve traps have caught the cook, the guard and two dukes. The rats came to watch.
> no 0 | m3 | He has left without his traps. The way to the gate took him an hour.
# special:hard:rats-cats | ask | b-8 m3 | m-2
! I lend cats, darling. Eleven, by the week. They are paid in bread and milk. And one must never thank them. | Good. They saw you say it. They are pretending they did not. | A pity. Seven has already chosen your bed.
% 2 | -1
> yes 0 | | Eleven cats sit in the pantry, back to back. The rats use the stairs now.
> no 1 | m-2 | The cats have gone. Seven has stayed in your bed, and she does not catch anything there.
# special:hard:rats-piper | ask | m5 | m-2
! I play, and they follow me. All of them. I name my price afterwards, sire. I say so now, and nobody ever listens. | Then we both know what we are doing. I at least do. | Wise. Dull, but wise. I play for the frogs, then.
% 3 | -1
> yes 2 | g-150 m-2 | He named his price: a hundred and fifty, or the children learn the flute. We paid quickly.
> no 1 | b-4 | In the night one heard a flute, very far away. Some of the rats tapped with their feet.
# special:hard:rats-cheese | ask | b-10 m4 | m-2
! A rat wants what we all want, sire: a small house made of cheese. For ten loaves I build one, far away. With a garden. | Then they get a cellar as well. Rats like to have something under them. | Then they stay with you, sire. It is a nice house, I must say.
% 2 | -1
> yes 0 | | Thirty rats live in the cheese house. They wipe their feet and eat the mat.
> no 0 | | He built one for himself. The walls get thinner, and he gets rounder.
# special:hard:rats-flour | tempt | g100 b-10 | -
! A hundred for ten loaves, my dear. With the holes. Hungry people do not look at a hole. They look at what is around it. | A pleasure. I shall sell the holes to the baker. | Then eat them yourself, dear. You would be the first king who does.
% -2 | 2
> yes 1 | m-7 | Your own bread stands in the market, at twice the price. People know it by the tooth marks.
> no 1 | m5 | People have heard what you did not sell. A child bowed to a loaf.
# special:hard:rats-boy | ask | b-3 m3 | m-3
! This is Gregor. He lives in my cap. He is only one rat, sire, and he says he is sorry. Can he stay, with a bit of bread? | He bows! Did you see? That was a bow. He does not do it for everybody. | We will go. He heard that, sire. He has put his paws over his ears.
% 2 | -1
> yes 1 | b9 | Gregor has shown the boy where the others keep your bread. They keep it very neatly.
> no 0 | m-2 | Every child in the town now wears a cap, and none of them takes it off.
# special:hard:rats-poison | trap | g-50 | -
? g-50 m4 | -
! One drop into every barrel of flour, sire, and by Sunday you have no rats. It costs fifty. I would not lick the spoon. | Excellent. Please do not shake my hand before I have washed it. | You are soft, sire. Softness has a tail, and it eats at night.
% -2 | 2
> yes 1 | b-9 m-5 | The rats read the label. The baker did not. He is well again, but the flour is not.
> no 1 | m4 | The doctor drank from the wrong cup at the inn. He slept for two days. The rats covered him.
# special:hard:rats-king | risk | b-9 | m-3
! One loaf a day, sire, on the third step. Then nobody of mine enters your pantry. And nobody of yours laughs at my crown. | Then we are neighbours. (He holds out a paw. It is very clean.) | I understand. One does not sign with somebody who is served for supper.
% 3 | -4
`;
TALK_TEXTS.push(`
// Mopsa: the pantry maid, counts, and is a little proud of the numbers
special:hard:rats-news > (hop) I counted them, sire! I am good at counting, nobody ever asks me! | One of them helped me with the last ten.
// Igor Snapp: the trap maker, every finger in a bandage, in love with his work
special:hard:rats-traps > (hop) Snap! That was nothing, Majesty! That was only the small one! | Please do not lean on anything that I have put down.
// Mirabel Purr: lends cats, speaks like a cat, slowly
special:hard:rats-cats > You may stand up when they come in. | This is Eleven. She does not like you. She likes nobody, so you are in good company.
// Quillon: the piper, honest, and that is what makes one nervous
special:hard:rats-piper > Two towns did not pay me. (He looks at his flute.) | It is very quiet there now.
// Percy Rind: builds out of cheese, serious as a master builder
special:hard:rats-cheese > I have built in stone, sire. It lasts, but does anybody lick it? | I thought not.
// Olga Weevil: the merchant, calls everybody dear
special:hard:rats-flour > You have rats, my dear. I have a cart. I smelled that we should meet.
// Tibb: a boy with a rat in his cap
special:hard:rats-boy > Please do not scream, sire. The last lady screamed. | He had to lie down afterwards.
// Doctor Mordaunt Bane: proud of the wrong thing
special:hard:rats-poison > Colourless. Without any smell. I have lost four assistants, they cannot find the bottle.
// the king of the rats: very polite, a little vain, and tired of cellars
special:hard:rats-king > You look down at me, sire. I am used to it. I am eleven inches tall, with the crown. | We were here before the castle. We thought: let them build. It will be warmer.
special:hard:rats-king~no > We have met before, sire. I stood behind the clock. You told somebody that rats have no manners. | I have brought my own chair.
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
! There is a new star, sire. It has hair, and it comes nearer. People ask me. Do I tell them, or do I say it is a kite? | Good. I will tell them slowly, and with a drawing. | A kite, then. I only hope that nobody asks who holds the string.
% 2 | -2
> yes 0 | | They were very quiet. Then they asked whether one may still hang out the washing.
> no 1 | m-9 | A child asked who holds the string of the kite. After that nobody believed anything any more.
# special:hard:comet-prophet | ask | m-6 | m-3
! Thursday, King! Then it falls! Let me say it from your balcony, so that they all hear it and stop working in time! | Weep, people! And come a bit closer, the balcony is small! | Then I say it at the well! People come there with buckets anyway!
% -3 | 2
> yes 1 | g-60 m-3 | Nobody has worked since the balcony. The prophet has bought a house, with a garden for the spring.
> no 1 | m5 | Somebody asked the prophet at the well which Thursday. He had not thought of that.
# special:hard:comet-house | ask | g-40 m4 | m-3
! I sold my house for a cheese, sire. It seemed clever, one cannot eat a house. Now I have eaten the cheese. Forty? | I buy it back! And the first thing I do is to sit in it. | You are right. It was a very good cheese, that is the trouble.
% 2 | -1
> yes 0 | | He has his house back. The rind of the cheese hangs over the door, in a frame.
> no 1 | p-1 m-2 | The man without a house has left. His last word was the name of the cheese.
# special:hard:comet-trader | tempt | g140 | -
! They sell everything for nothing, sire. I buy. Give me your seal for it, and a hundred and forty is yours. Today. | Thank you. Do hope with me that it misses us. | How noble. Then I only buy from those who are in a great hurry.
% -3 | 2
> yes 1 | p-3 m-6 | One woman now owns the bakery, the bridge and two streets. She has your seal on all of it.
> no 1 | m6 | People have heard that the king does not sell. Some have gone home and looked at their houses again.
# special:hard:comet-wedding | ask | b-6 m4 | m-3
! We have known each other since breakfast, Majesty, and there is so little time! Will you give us a wedding? With cake? | Oh! What is your name? No, yours, darling! | Then we wait, darling. How long do people wait, normally?
% 1 | 0
> yes 1 | p2 m3 | The two of the quick wedding are still married. They have now also learned their second names.
> no 1 | m3 | They have waited, as you said. Now they know each other for a week, and like it even better.
# special:hard:comet-baker | ask | b8 g-20 | m-4
! Why should I bake for Friday, sire? There is none. But if YOU order bread for Friday, I have to look stupid and bake. | Twenty coins, for Friday. I write it down. Friday. It looks quite nice. | Then I lie down on my flour. It is soft, at least.
% 3 | -2
> yes 0 | | He has hung a sign on the door: open on Friday. The whole street has read it.
> no 1 | b-6 | The oven of Mortimer Crust has gone out. It is the first time since his grandfather.
# special:hard:comet-umbrella | trap | g-60 | -
? g-60 m4 | -
! An umbrella out of iron, Highness! For one person, and it fits you very well! Sixty coins, and let the others look up! | A wise choice! Do not walk with it. It is only for standing. | Then I keep it! And when it falls, I shall not say anything! Loudly!
% -2 | 1
> yes 1 | m-7 | People have seen your iron umbrella. They have also seen that there is only one.
> no 0 | m2 | He walks home under his umbrella. It is so heavy that he gets shorter on the way.
# special:hard:comet-child | both | m3 | m2
! If the world ends on Thursday, must I still clean my teeth? Mother says I should ask somebody who knows. | On Thursday as well? You must be VERY sure, then. | Really? (He looks at the star, and he is suddenly a bit afraid.)
% 2 | -2
> yes 1 | m7 | It went around the town: the king has said that one still cleans one's teeth. People slept better.
> no 1 | m-6 | A child does not clean his teeth any more, by order of the king. The mothers have understood what it means.
# special:hard:comet-last | both | m4 | m-6
! It is as large as the church, sire. Shall I ring for supper, as always? Or the storm bell, so that they run? | For supper, then. Forty years, and my hands have never shaken so. | The storm bell. Oh, how they will run. (He goes slowly.)
% 3 | -3
`;
TALK_TEXTS.push(`
// Astrid Lens: looks at stars, does not sleep, very exact
special:hard:comet-news > I am not mad, sire. I have had it checked. | I saw it first behind the chimney. Then I cleaned the glass. Then I cleaned the chimney.
// Brother Omen: loud, and enjoys it
special:hard:comet-prophet > (hop) THURSDAY! | Excuse me. It comes over me. After lunch, mostly.
special:hard:comet-prophet~no > (hop) FRIDAY, then! I have calculated again!
// Ivo Hasty: does everything first and thinks afterwards, takes it lightly
special:hard:comet-house > I am a quick man, sire. I have always said so, before anybody asked.
// Cordula Nipp: buys, calm and friendly like a spider
special:hard:comet-trader > What a beautiful light in the evening. It makes everything cheaper. | I have bought a church tower. I do not even pray.
// Fern and Alwin: known each other since breakfast
special:hard:comet-wedding > We both wanted the last egg! | (nod) And then we thought: there will never be another one.
// Mortimer Crust: a baker without hope, and with flour
special:hard:comet-baker > I have baked for this town for thirty years. Did they ever end? No. They came every morning.
// Rufus Dome: sells umbrellas, flatters
special:hard:comet-umbrella > (He knocks on it.) Hear that? Iron! | May I measure your head? With the crown, please. It should stay dry as well.
// Nele: seven years old, wants to know it exactly
special:hard:comet-child > (hop) I have three questions. This is the short one. | The other two are about horses.
// Gaffer Toll: rings the bells since forty years, hears badly, sees well
special:hard:comet-last > You must speak up, sire. The bells took my ears. They left me my eyes, and now I see THAT. | My wife has put the soup on. She says it is Thursday, so it is bean soup.
`);
