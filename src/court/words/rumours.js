// "They say that the king...": fourteen rumours, who believes them, and Mother Murmur, who sells them at the well.
//
// RUMOURS.soup = {
//   from     the answers that can begin it: a row of court/weights.js and what the king has said to it. The truth has to be true for
//            every one of them. {name} is whoever stood before the king
//   truth    what really happened, for the king's book
//   it       how the rumour is called by whoever sells it
//   steps    what the town says, one step a day, each one bigger than the last
//   denied   what it says for one more day when the king has told the truth
//   stays    [name, news of the morning]: what is left when the king has played along until the end
// }
// The two who believe it are the rows "special:rumour:soup-one" (after the second step) and "soup-two" (after the last one). A yes
// plays along, a no tells the truth.
const RUMOURS = {
  soup: {
    from: { yes: ['stranger', 'emmet-undercanvas#0', 'lorenzo-longspoon#0', 'special:cells:jory-soup'] },
    truth: 'You gave soup to {name}.', it: 'the soup',
    steps: ['They say that you gave your soup to {name}.', 'They say that you cook the soup yourself, at night.', 'They say that you eat it from the pot, with both hands.', 'They say that you ARE a soup. That is why you sit so still.'],
    denied: 'They say that there was never any soup. Only a wet spoon.',
    stays: ['Soup Street', 'The street behind the castle is called Soup Street now. A small bowl stands over your window.'],
  },
  planks: {
    from: { no: ['ben-the-carpenter#0', 'kit-ridgeway#0', 'kit-ridgeway#1', 'sefa-lullaby#0', 'sefa-lullaby#1', 'prudence-tattle#0', 'emmet-undercanvas#1', 'doug-deepwell#0', 'bram-and-little-bee#0', 'agatha-longreed#1', 'marigold-brolly#1', 'basil-purplefoot#1', 'clara-and-casimir#0', 'lorenzo-longspoon#2', 'special:regular:wenna-roof', 'special:regular:compound-slippers', 'special:rival:tree', 'special:child:gate'] },
    truth: 'You gave {name} no wood.', it: 'the planks',
    steps: ['They say that you gave no wood to {name}.', 'They say that you count your planks every night.', 'They say that every plank has a name. The longest one is Rosa.', 'They say that you have married a plank. She is from a good tree.'],
    denied: 'They say that you have never seen a plank in your life.',
    stays: ['The plank Rosa', 'The plank Rosa stands over your window now. She wears a veil, and nobody may saw her.'],
  },
  hen: {
    from: { yes: ['button#0', 'button#1', 'umberto-wrongturn#0', 'umberto-wrongturn#1', 'chestnut#0', 'henrietta-fluff#0', 'henny-penny#0', 'dash-mudgallop#0', 'clover-hopwell#0', 'clover-hopwell#1', 'peregrine-gulp#0', 'yolanda-clapper#0', 'yolanda-clapper#1', 'ruby-plus-four#0', 'ruby-plus-four#1', 'crumb#1', 'toby-tadpole#0', 'special:regular:cat-helmet', 'special:regular:magpie-dust'] },
    truth: 'You were kind to an animal, on the visit of {name}.', it: 'the hen',
    steps: ['They say that you were kind to an animal.', 'They say that you talk with animals, and that they answer.', 'They say that a hen tells you what to do. She is very strict.', 'They say that the hen is the king. You only sit there for her.'],
    denied: 'They say that you do not even know what a hen is.',
    stays: ['The royal egg', 'An egg with a small crown stands over your window now. Nobody may boil it.'],
  },
  moon: {
    from: { yes: ['special:crook:fabian-doctor', 'special:crook:fine-tailor', 'special:crook:horse-dealer', 'special:crook:safe-keeper', 'special:crook:cellar-man', 'special:crook:warm-coins', 'special:crook:spoon-lady', 'special:crook:wolf-man', 'special:crook:silent-husband', 'special:regular:balm-knees', 'special:regular:balm-moon', 'special:regular:pennyfold-umbrellas', 'special:regular:pennyfold-fog', 'special:regular:pennyfold-lake', 'special:regular:pennyfold-boots', 'special:regular:pennyfold-toast'] },
    truth: 'You believed the story of {name}.', it: 'the moon',
    steps: ['They say that you believed the story of {name}.', 'They say that you believe every story before breakfast.', 'They say that somebody has sold you the moon.', 'They say that the moon is yours now. You forget to put it out.'],
    denied: 'They say that you believe nothing now. Not even the moon.',
    stays: ['The tin moon', 'A small moon of tin stands over your window now. Everybody says good night to it.'],
  },
  song: {
    from: { yes: ['robin-the-bard#0', 'robin-the-bard#1', 'song-short', 'little-lucian-lark#0'] },
    truth: 'You paid {name} for a song.', it: 'the song',
    steps: ['They say that you paid for a song of {name}.', 'They say that you sing in the bath. The guards hold their ears.', 'They say that your high note broke a window in the next town.', 'They say that the last thunder was you. You only practised.'],
    denied: 'They say that you cannot even whistle.',
    stays: ['The golden note', 'A golden note stands over your window now. When it thunders, everybody claps.'],
  },
  shoe: {
    from: { no: ['duchess-wilhelmina-of-highcone#0', 'duchess-wilhelmina-of-highcone#1', 'count-valentin-plumeworth#0', 'count-valentin-plumeworth#1', 'lord-ludo-crustworth#0', 'count-jasper-beetroot#0', 'count-jasper-beetroot#1', 'princess-rosabel#1', 'stranger-envoy', 'special:rival:sheet', 'special:rival:card', 'special:rival:whistle', 'special:rival:beam', 'special:regular:pennyfold-umbrellas', 'special:regular:pennyfold-fog', 'special:regular:pennyfold-lake', 'special:regular:velvet-sit'] },
    truth: 'You said no to {name}.', it: 'the shoe',
    steps: ['They say that you said no to {name}.', 'They say that you throw a shoe at every lord.', 'They say that you threw a duke over the wall, into the pond.', 'They say that you throw dukes every Sunday. People buy tickets.'],
    denied: 'They say that you carry every duke home on your back.',
    stays: ['The flying shoe', 'A shoe with wings stands over your window now. Every duke looks at it first.'],
  },
  chair: {
    from: { no: ['stranger', 'fridolin-flurry#0', 'umberto-wrongturn#0', 'umberto-wrongturn#1', 'trudy-tremble#1', 'fenwick-furlong#0', 'gloria-glimmer#0', 'clementine-candlewick#0', 'emmet-undercanvas#2', 'special:regular:wenna-road', 'special:regular:wim-storm', 'special:regular:wim-warm', 'special:regular:nella-sit'] },
    truth: 'You did not let {name} stay.', it: 'the chair',
    steps: ['They say that you did not let {name} stay.', 'They say that there is one chair in your castle, and you sit on it.', 'They say that you have four hundred beds, and all are for you.', 'They say that you sleep in all your beds, one after the other.'],
    denied: 'They say that you sleep in the stable, and strangers have your bed.',
    stays: ['The spare bed', 'A very small bed stands over your window now. The sign says: here is always room.'],
  },
  coin: {
    from: { yes: ['special:regular:odo-coin-1', 'special:regular:odo-coin-2', 'special:regular:odo-coin-3', 'special:regular:odo-coin-4', 'special:regular:odo-coin-5', 'special:regular:odo-again-small', 'special:regular:odo-again-tall'] },
    truth: 'You gave {name} a coin.', it: 'the coin',
    steps: ['They say that you gave {name} a coin.', 'They say that coins fall out of your sleeves when you walk.', 'They say that you sneeze gold. It rings on the floor.', 'They say that one must only shake you, like a tree.'],
    denied: 'They say that your pockets are empty. Odo gives YOU a coin now.',
    stays: ['The money tree', 'A small tree with golden leaves stands over your window now. Nobody may shake it.'],
  },
  feast: {
    from: { yes: ['gaston-bigladle#0', 'hopkin-barleybrew#0', 'lady-lilac#0', 'yannick-softstep#0'] },
    truth: 'You gave a feast. {name} had asked for it.', it: 'the feast',
    steps: ['They say that you gave a big feast.', 'They say that you ate the whole feast alone, and then the table.', 'They say that your stomach has a room of its own.', 'They say that you have eaten the village behind the hill.'],
    denied: 'They say that you only eat air, and that you chew it well.',
    stays: ['The bitten plate', 'A plate with a bite in it stands over your window now. The cook is proud of it.'],
  },
  tuesday: {
    from: { yes: ['tax-collector', 'miss-harriet-halt#0', 'special:regular:crabbe-laugh', 'special:regular:crabbe-chimney', 'special:regular:crabbe-sing', 'special:regular:crabbe-lamps', 'special:regular:crabbe-late'] },
    truth: 'You let {name} take money from the people.', it: 'Tuesday',
    steps: ['They say that we must pay more because of {name}.', 'They say that soon we must pay for every sneeze.', 'They say that a sigh costs double, and nobody may yawn.', 'They say that Tuesday was too dear. So there is no Tuesday now.'],
    denied: 'They say that you pay people now when they sneeze.',
    stays: ['The Tuesday page', 'A calendar with one page stands over your window now. It is always Tuesday there.'],
  },
  fish: {
    from: { yes: ['marnie-the-fishwife#0', 'harbour-plans', 'harbour-crane', 'harbour-light', 'bastian-paddlefoot#0'] },
    truth: 'You let {name} build something at the water.', it: 'the fish',
    steps: ['They say that you let {name} build something at the water.', 'They say that you want to go to sea, with your throne.', 'They say that your throne can swim. You steer it with your feet.', 'They say that you are the king of the fish, too. They pay on time.'],
    denied: 'They say that you are afraid of your own bath.',
    stays: ['The king of the fish', 'A wooden fish with a crown stands over your window now. Fishermen lift their hats to it.'],
  },
  winter: {
    from: { yes: ['esme-gustaway#0', 'odo-bigpumpkin#0', 'stanley-ouch#0', 'violet-freshair#0', 'opal-knockwell#0', 'greta-goldenrind#0', 'greta-goldenrind#1', 'special:crook:fine-tailor'] },
    truth: 'You bought something strange from {name}.', it: 'the winter',
    steps: ['They say that you bought something strange from {name}.', 'They say that you buy everything that nobody needs.', 'They say that you have a room full of left gloves.', 'They say that you have bought last winter. It is in your cellar.'],
    denied: 'They say that you have never bought anything. Not even trousers.',
    stays: ['Last winter', 'Last winter stands over your window now, in a glass ball. It snows there every day.'],
  },
  night: {
    from: { yes: ['edwin-nightlight#0', 'professor-hoot#0', 'dame-tally-coffers#0', 'humphrey-lampwick#1', 'special:regular:nella-oil', 'special:regular:nella-wick', 'special:regular:nella-again', 'special:regular:nella-dark', 'special:regular:squeak-candle'] },
    truth: 'You paid for the light of {name}.', it: 'the night',
    steps: ['They say that you paid for the light of {name}.', 'They say that you are afraid of the dark.', 'They say that you have never seen the night. Nobody dares to tell you.', 'They say that you keep the night in a sack. You let it out at nine.'],
    denied: 'They say that you sleep in the sun, with open eyes.',
    stays: ['The sack of the night', 'A small black sack stands over your window now. Nobody opens it before nine.'],
  },
  joke: {
    from: { no: ['robin-the-bard#0', 'robin-the-bard#1', 'robin-the-bard#2', 'song-short', 'song-tour', 'jingle-the-jester#0', 'jingle-the-jester#1', 'little-lucian-lark#0', 'hopkin-barleybrew#0', 'lady-lilac#0', 'villager:Fiddler'] },
    truth: '{name} wanted some fun, and you said no.', it: 'the joke',
    steps: ['They say that {name} wanted some fun, and you said no.', 'They say that you have never laughed. Not even as a baby.', 'They say that birds stop singing when you look out of the window.', 'They say that a joke died in front of you. It has a small grave.'],
    denied: 'They say that you laugh all night, and that nobody may ask why.',
    stays: ['Here lies a joke', 'A small stone stands over your window now. It says: here lies a joke. It is smiling.'],
  },
};

const RUMOUR_WORDS = {
  title: 'What they say', // over the list in the king's book
  buttons: { visit: ['Yes', 'That is not true'], murmur: ['Yes', 'No'] },
  ends: { denied: 'You said that it is not true.', quiet: 'Mother Murmur made them forget it.', gone: 'Then they forgot it.' },
};

COURT_TEXTS.push(`
# special:rumour:soup-one | both | - | -
! Nobody cooks like you, they say. Will you cook in my inn tonight? | Here is the spoon. The onions are behind the door. | You do not cook? Then it was only talk. What a pity.
> yes 1 | g-15 | You cooked for Osgood Pott. Nobody could eat it, and he sent you the bill for the onions.
> no 1 | b5 m1 | You did not cook for Osgood Pott. He cooked himself, and sent you a pot of it. It was very good.
# special:rumour:soup-two | both | m-1 | -
! I have never tasted a king. May I taste you? Only your sleeve. | Hm. A little more salt, sire. But very good. | No soup at all? Then I carried this spoon for nothing.
> yes 1 | g20 m3 | Ludwig Longlick tasted your sleeve. Now he tells everybody that the king is good.
> no 1 | b-4 | You were no soup, so Ludwig Longlick was still hungry. He used his big spoon in your kitchen.

# special:rumour:planks-one | trap | w3 | m-1
! You count your planks every night, they say. Is this one yours? | Good. Then I can stop carrying it. | Not yours? Then I ask in the next house.
> yes 1 | w-3 m-3 | You said that the plank of Nils Kerb was yours. It was from the baker's door, and he has seen it.
> no 1 | g15 m2 | You told Nils Kerb that the plank was not yours. It was from the baker's door. The baker says thank you.
# special:rumour:planks-two | ask | b-5 | -
! I am her father. May we have a wedding feast? | She does not dance much, but she is very happy. | You are not married? Then I take her home. Come, Rosa.
> yes 1 | g30 m3 | You had a feast for the plank. Everybody danced with her, and old Ulrich passed his hat round.
> no 1 | w-4 | You did not marry the plank. Old Ulrich took his daughter home, and her sisters, too.

# special:rumour:hen-one | both | m-1 | -
! My goose does not talk to me. Will you ask her what is wrong? | She looked at you! More corn, does she say? I knew it. | You cannot? Then I must go on guessing.
> yes 1 | b4 m1 | You said that the goose of Dorrit Pluck wants more corn. She did. Dorrit brought you her eggs.
> no 1 | g-15 | You could not help Dorrit Pluck. Her goose was still angry, and bit the man who counts your gold.
# special:rumour:hen-two | both | - | -
! Shall I give this letter to the hen, and not to you? | Your Majesty. No, not you, sire. Her. | She is not the king? Then here, it is for you.
> yes 1 | g-30 | The hen got the letter of Mr. Crest. It was a bill. She did not pay it, and now it is twice as much.
> no 1 | g15 m1 | You opened the letter of Mr. Crest yourself, and paid at once. The hen had won a prize, and it is yours.

# special:rumour:moon-one | risk | g-30 | -
! It is a very good hole. Will you buy it? | Good! Mind the edge. It does not end where you think. | Not every story? Then your neighbour gets the hole.
> yes 2 | g40 m1 | You bought the hole of Casper Ditch. It is a well! Thirsty travellers pay for a cup.
> no 2 | g-10 m-1 | You did not buy the hole of Casper Ditch. It is a good well, and your neighbour sells you the water.
# special:rumour:moon-two | both | - | -
! The moon shines into my bed. Will you put it out tonight? | Thank you. On Friday only a half, please. | Not yours? Then who pays for all that light?
> yes 1 | w-3 m3 | You told the moon to go out, and clouds came. Dilla Dimm slept well. So did whoever guards your wood.
> no 1 | g15 m-1 | The moon was not yours. Dilla Dimm could not sleep, and mended coats all night. You got a part of the pay.

# special:rumour:song-one | both | - | -
! My baby has not slept since he was born. Will you sing him one song? | He sleeps! And your guard, too. Quiet now. | Not even in the bath? Then he will sing all night.
> yes 1 | b-4 m4 | You sang for the baby of Nettie Bye. It slept, and so did the guard at your pantry.
> no 1 | g10 m-2 | You did not sing for Nettie Bye. The baby cried all night, and a thief ran away without his purse.
# special:rumour:song-two | ask | m-2 | -
! My beans need rain. Will you thunder for me tonight? | I go home and take the washing in. | It was not you? Then I must carry water. Every day.
> yes 2 | b8 | You sang at the window for Hobb Drywell. Rain came at once, and his beans are as long as your arm.
> no 2 | b-3 | You did not thunder for Hobb Drywell. His beans stayed small, and he had none to sell to you.

# special:rumour:shoe-one | risk | g-20 | -
! You throw a shoe at every lord, they say. Will you buy a pair of mine? | Throw from the heel, sire. And mind the lamps. | You throw nothing? Then I sell them as slippers.
> yes 2 | g30 | A thief came at night. You threw a shoe of Florin Lace. He ran away without his sack.
> no 1 | g10 m-1 | You bought no shoes from Florin Lace. The guards bought them. Two lamps are broken, and they paid for them.
# special:rumour:shoe-two | both | - | m-1
! You throw dukes over the wall, they say. Will you throw me, too? | Higher! Higher! I can see my house! | You throw nobody? I am always the last one.
> yes 1 | b-5 m1 | You threw Duke Odilo over the wall. He landed on your cabbages, and then he stood in the line again.
> no 1 | b4 m1 | You did not throw Duke Odilo. Your gardener says thank you. His best cabbages grow under that wall.

# special:rumour:chair-one | ask | w-4 | -
! There is only one chair here, they say. Shall I build you a second one from your wood? | It gets a back, too. Guests like to lean. | You have more? Then why does everybody stand?
> yes 2 | b-5 | The second chair of Josse Hocker is ready. A hungry aunt of the cook sits in it, and does not go home.
> no 2 | g20 | You wanted no chair from Josse Hocker. Guests must stand, so they are quick, and more of them can pay.
# special:rumour:chair-two | both | m-1 | -
! You have so many empty beds, they say. May my sheep sleep in them? | They take off their bells. They are very polite. | There are no beds? And they were so quiet all day.
> yes 1 | b-6 m1 | The sheep of Wolla Fold slept in your castle. They were very quiet, and they have found the pantry.
> no 1 | g20 | There were no beds for the sheep of Wolla Fold. They slept in your garden, and left enough wool to sell.

# special:rumour:coin-one | both | m-1 | -
! Coins fall out of your sleeves, they say. May I sweep behind you today? | I walk very close. Please do not stop suddenly. | No coins? Then it is only dust, as everywhere.
> yes 1 | g30 | Gib Sweeper swept under your throne. Nobody had done that for years. He gave you half of what he found.
> no 1 | g-15 | You did not let Gib Sweeper sweep. A guest slipped on a button, and you paid his doctor.
# special:rumour:coin-two | both | m-1 | -
! One must only shake you, they say. May I? Hold on to your crown. | There! A button, a spoon and a cherry stone. It works! | No coins in you? Then I shake something else.
> yes 1 | g-30 m2 | Magna Strong shook you until your purse fell out. She has kept it. She thinks that a new one grows.
> no 1 | b5 m1 | You did not let Magna Strong shake you. She shook your pear tree, and everybody got ripe pears.

# special:rumour:feast-one | ask | g-20 | -
! You eat tables, they say. Mine is baked. Will you buy it? | Begin with a leg. The legs are the best part. | You do not eat tables? Then I must eat it myself.
> yes 1 | b8 m1 | You bought the table of Tobler Oakley. It was gingerbread, and the whole court sat down to eat it.
> no 1 | g-10 | You did not buy the table. Tobler Oakley ate it alone, and he sent you the bill of his doctor.
# special:rumour:feast-two | both | - | -
! We are still there. Will you come and look at us? | Good. But please eat something before you come. | You did not eat us? I will tell them. They stay under their beds.
> yes 1 | b5 m2 | You went to the village behind the hill. They were so glad to be there that they cooked for you.
> no 1 | g-25 | The village behind the hill pays no taxes now. They say that people who are eaten do not have to.

# special:rumour:tuesday-one | tempt | g25 | -
! I have sneezed all night. Will you take my money for it? | Now I am an honest man. Ha... ha... | It is free? Then I can let it out. HATCHOO!
> yes 1 | m-5 | You took money for the sneezes of Ignatz Hatchoo. Now the whole town holds its nose, and it hurts.
> no 1 | g10 m2 | You told Ignatz Hatchoo that sneezing is free. All sneezed for joy, and they needed your handkerchiefs.
# special:rumour:tuesday-two | ask | b-4 | -
! My birthday is on a Tuesday. Will you give Tuesday back? With a cake? | Then I am seven after all! | It was never gone? Nobody told my mother!
> yes 1 | m5 | You gave Tuesday back to little Dorle, with a cake. Everybody had a second Tuesday this week.
> no 1 | g10 m-1 | You told little Dorle that Tuesday was never gone. Her mother came and paid for two weeks of bread.

# special:rumour:fish-one | ask | g-20 | -
! You go to sea with your throne, they say. Shall I sew a sail for it? | A red one. And please sit down when it blows. | It stays here? It has such good legs for the sea.
> yes 2 | b-5 m2 | The wind took your throne with the sail of Jib Hemming across the yard, and into the bread oven.
> no 1 | g15 | You wanted no sail from Jib Hemming. He put it on your hay cart, and it is the fastest cart in town.
# special:rumour:fish-two | both | - | -
! My net is empty. You are the king of the fish, they say. Will you send me some? | Say it loudly, please. They have no ears. | Not your fish? Then they do what they want.
> yes 1 | b-4 m-1 | You shouted at the lake for Sanna Netter. All the fish fled, and nobody in town slept after that.
> no 1 | b5 | You are not the king of the fish. Sanna Netter went out earlier, and she caught enough for you, too.

# special:rumour:winter-one | risk | g-20 | -
! You buy what nobody needs, they say. Will you buy my half ladder? | Be careful with the last step. There is none. | You need all your things? Then I ask the boys.
> yes 3 | g30 m1 | A man came with the other half of the ladder. He had looked for Piet Rung all year, and he paid you well.
> no 1 | b-4 | You did not buy the half ladder of Piet Rung. The boys did. It was long enough for your apples.
# special:rumour:winter-two | both | b-2 | -
! Last winter is in your cellar, they say. I am always too warm. May I have a little of it? | A whole snowball! I wear it under my hat. | Only potatoes? Then I go on sweating.
> yes 2 | b-5 m1 | You gave the ice from your cellar to Solveig Warmhand. Now she is cool, and your milk is sour.
> no 1 | b5 | Solveig Warmhand looked for winter in your cellar. She found a big cheese that all had forgotten.

# special:rumour:night-one | both | b-3 | -
! You are afraid of the dark, they say. So am I! May I live under your bed? | I will be very quiet. I only hold your foot. | You are not afraid? Then you are no help to me.
> yes 2 | g25 m1 | A thief looked under your bed at night. Mump lives there now. The thief has left us his purse.
> no 1 | b-3 m-1 | Mump lives under the bed of the cook now. The cook sleeps on the table, on top of your bread.
# special:rumour:night-two | both | - | -
! I look at stars. Will you let the night out earlier today? | Slowly, please. The small stars fall out first. | You have no such sack? Then who does it?
> yes 1 | g-15 m4 | You rang for the night one hour early. Stellan Lunt saw his stars. The market lost an hour, and slept well.
> no 1 | w-3 | You did not send the night. Stellan Lunt waited on your roof, and made a small fire to keep warm.

# special:rumour:joke-one | gift | m2 | -
! You have never laughed, they say. May I tickle you? | Ha! There it is! It was behind your knee. | You laugh alone? Of course, sire. Of course.
> yes 1 | b-3 m2 | You laughed when Filippa Quill tickled you. The cook heard it for the first time, and dropped the supper.
> no 1 | g10 m-2 | You did not let Filippa Quill tickle you. She sold her feather to the guards. Nobody guards anything now.
# special:rumour:joke-two | ask | g-20 | m-1
! I dig graves. Shall I put a stone over the poor joke? | I write on it: here it was still funny. | It lives? Then tell it to me. No, sire. It is dead.
> yes 2 | g25 m4 | People come to the grave of the joke, and tell it new ones. They leave coins, and they go home laughing.
> no 1 | m-1 | You told Gravis Spade the joke. He did not laugh. He told it to others, and they did not laugh, too.

# special:rumour:murmur-ships | tempt | - | m1
! May I tell it on the ships, too? Strangers will come and pay to see you. That is nearly all. | Good. Ships have long ears. | Then it stays at the well. It gets wet there.
> yes 2 | g30 b-10 m-1 | The strangers from the ships of Mother Murmur have paid to see you. She had not said how hungry they are.
> no 1 | m1 | You kept the rumour off the ships. Mother Murmur told it to the children, for a cup of milk.
# special:rumour:murmur-better | ask | b-3 | m-1
! I have a kind one, and it is true. I need some bread for it. May I tell it? That is all. | I tell it with my mouth full, sire. | Then they only have the old one. It gets louder.
> yes 1 | m6 | Mother Murmur says that you gave bread to a hungry old woman. It is true. She is the old woman.
> no 1 | m-1 | Mother Murmur had nothing kind to tell. So the people at the well told the old one, and louder.
# special:rumour:murmur-vane | tempt | g-20 | -
! I have one about Lord Vane. You pay for it, and I tell you. Do you want it? That is nearly all. | He is afraid of geese. He looks under his bed for them. | Then I keep it. It is warm in my pocket.
> yes 2 | g-20 | Lord Vane knows that you know about the geese. Mother Murmur had not said that she sells to him, too.
> no 1 | g15 m1 | You did not buy the rumour. Mother Murmur says that Lord Vane had paid her to try you. She shares it with you.
# special:rumour:murmur-quiet | ask | g-20 | m-1
! I can make them forget it by tomorrow. It costs you some gold. Shall I do it? That is all. | Tomorrow they talk about the nose of the baker. | As you like. I think that it still grows.
> yes 1 | b4 m3 | Mother Murmur kept her word. They talk about the nose of the baker now. He likes it, and sent you bread.
> no 1 | m-1 | Mother Murmur did not make them forget it. They talked about it at the well until the milk was sour.
`);

TALK_TEXTS.push(`
special:rumour:soup-one > I have an inn by the river. My cook ran away this morning. | They say that you cook soup at night.
special:rumour:soup-two > I walked for three days, with this spoon. | They say that you are a soup.
special:rumour:planks-one > I found this plank on the road, sire.
special:rumour:planks-two > This is Rosa. I planted her myself, when she was small. | They say that you have married her.
special:rumour:hen-one > My goose has not said a word since Sunday. | They say that animals talk with you.
special:rumour:hen-two > I have a letter here. It says: to the king. | They say that your hen is the king.
special:rumour:moon-one > I sell holes. This one is deep. It is a little wet at the bottom. | They say that you believe every story, so I came to you first.
special:rumour:moon-two > I have not slept since Monday, sire. | They say that the moon is yours now.
special:rumour:song-one > (nod) Sh. This is my baby. | They say that you sing in the bath.
special:rumour:song-two > My field is dry, sire. | They say that the last thunder was you.
special:rumour:shoe-one > I make shoes for throwing. They fly straight, and they come back.
special:rumour:shoe-two > I am a duke. A small one, as you can see.
special:rumour:chair-one > My chairs have four legs, sire, and all of them touch the floor.
special:rumour:chair-two > My sheep are tired. We walked over three hills.
special:rumour:coin-one > I sweep floors. Yours must be the best floor in the land.
special:rumour:coin-two > I shake apple trees. Nobody shakes them better than I.
special:rumour:feast-one > I bake tables. My wife says that nobody needs that.
special:rumour:feast-two > I am the mayor of the village behind the hill. | They say that you have eaten us.
special:rumour:tuesday-one > (shake) Ha... ha... no. It went away. | They say that we must pay for every sneeze.
special:rumour:tuesday-two > I am six, and nearly seven. | They say that there is no Tuesday any more.
special:rumour:fish-one > I sew sails. On quiet days I sew trousers.
special:rumour:fish-two > I have fished here for thirty years, sire.
special:rumour:winter-one > This is half a ladder. The other half went with my brother.
special:rumour:winter-two > Feel my hand, sire. Like an oven!
special:rumour:night-one > Do not scream, please. I am a monster. A small one.
special:rumour:night-two > In summer I wait for hours until it is dark. | They say that you keep the night in a sack.
special:rumour:joke-one > This is a feather from a very silly goose.
special:rumour:joke-two > I am sorry for you, sire. | They say that a joke died in front of you.
special:rumour:murmur-ships > I am Mother Murmur. I sell rumours at the well, and I never lie. | The one about you and {it} sells very well.
special:rumour:murmur-better > I am Mother Murmur, from the well. I never lie, sire. | They all talk about you and {it}.
special:rumour:murmur-better^yes > It is me, Mother Murmur. You said yes to me the last time. | Now they all talk about you and {it}.
special:rumour:murmur-better^no > It is me, Mother Murmur. You said no to me the last time. | Now they all talk about you and {it}.
special:rumour:murmur-vane > It is me, Mother Murmur, from the well. | The one about you and {it} is good. But I have another one.
special:rumour:murmur-vane^yes > It is me, Mother Murmur. You said yes to me the last time. | The one about you and {it} is good. But I have another one.
special:rumour:murmur-vane^no > It is me, Mother Murmur. You said no to me the last time. | The one about you and {it} is good. But I have another one.
special:rumour:murmur-quiet > It is me, Mother Murmur, from the well. | Now they even sing about you and {it}.
special:rumour:murmur-quiet^yes > It is me, Mother Murmur. You said yes to me the last time. | Now they even sing about you and {it}.
special:rumour:murmur-quiet^no > It is me, Mother Murmur. You said no to me the last time. | Now they even sing about you and {it}.
`);
