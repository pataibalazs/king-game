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
    well: { change: 'w8 b6 p3 m10', line: 'She slept by your fire for one night. In the morning the road was bare, and there were flowers.' },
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
! The table was oak, it burned for two days. Now there is only the door. Have you six logs, sire? A door is so hard to replace. | Then I hang it up again. It was a little bit in the snow already. | Well. Then nobody has to knock.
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
! The wolves lie at the fence, sire. They do not even look at the sheep. Shall I let them into the barn? They are only cold. | I will lie down in the middle. Then they have to be polite. | I told them. One of them sighed like my uncle.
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
! I shall light a fire under the winter itself, sire! On the hill! Fourteen logs, and by Friday it has to take off its coat! | At last a king who thinks upwards! | Then the winter wins, and you have helped it!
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
