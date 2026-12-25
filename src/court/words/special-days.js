// The days of life/special-days.js on which the hall is different: what the king hears in the morning, what comes of the day in the
// evening, and everybody who comes. The rows "#", "!" and ">" are written as in weights.js, only without "special:day:".
// Two more kinds of rows belong to them:
//
// @ yes | Ben Plank | Send them | Keep them    the answer that follows the rule of the day, his name, and the words on the two buttons
// < page | page                                the bubbles before the question. "(hop)" is what he does meanwhile, see TALK_ACTS in talk.js
//
// Whoever follows the rule does well with nearly everybody. Nobody names an amount before the king has answered.
const SPECIAL_DAY_WORDS = {
  fools: {
    name: 'The Day of Fools', short: 'Fools',
    morning: 'It is the day of fools. Today nobody says what is true. Everybody says the opposite of it.',
    rule: 'Turn all their words round. "Safe" means dangerous, and "I am full" means hungry.',
    well: 'You kept your head all day. The biggest fools carry you round the square.', fair: 'You fell for some of the jokes. The town fell for some of yours.', badly: 'You fell for nearly every joke. Tonight you wear the hat with the bells.',
  },
  ink: {
    name: 'The Day of the Last Ink', short: 'Last ink',
    morning: 'The royal ink is nearly gone. The new ink comes tomorrow. Every yes must be written down, a no needs no ink.',
    rule: 'There is ink for three yeses today. Keep it for those who need it most.',
    well: 'The last ink went to those who needed it most. The town will not forget it.', fair: 'Some of the last ink was used well. Some of it was only a nice drawing.', badly: 'The ink is gone, and those who needed it most went home without a word.',
  },
  children: {
    name: "The Children's Day", short: 'Children',
    morning: 'The grown-ups sleep late today. Their children have put on the big clothes, and they do all the work.',
    rule: 'Play with them, whatever they ask. But say no when somebody could get hurt.',
    well: 'The children say you are the best king to play with. Their parents agree.', fair: 'The children went home. Some were laughing, and one had a bandage.', badly: 'There are tears, scratches and wet shoes. The parents want to talk to you.',
  },
  bed: {
    name: 'The King Is in Bed', short: 'In bed',
    morning: 'You have a cold. You stay in bed today, and everybody comes with a cure.',
    rule: 'Warm and quiet things help you. Cold, wet and loud things make it worse.',
    well: 'You are well again! You sneezed one last time, and the whole town cheered.', fair: 'Your nose still runs, but you can stand. The doctor calls that a success.', badly: 'Your cold is worse now, and the cook has it too. And so has the cat.',
  },
  night: {
    name: 'The Night Hall', short: 'Night hall',
    morning: 'You cannot sleep. So you open the hall in the middle of the night. Who comes now never comes by day.',
    rule: 'Whoever brings a light is honest. Whoever comes in the dark hides something.',
    well: 'The night people trust you now. They leave a small lamp at your door.', fair: 'It was a long night. In the morning a few things are missing.', badly: 'The honest ones went home, and the others stayed. Your cupboards are empty.',
  },
  double: {
    name: 'The Day of the Double', short: 'The double',
    morning: 'A man sits on your throne, and he looks exactly like you. The guard gave you a brown coat and sent you to the queue.',
    rule: 'He answers everybody. You only say: he is right, or he is wrong. In the evening the town chooses its king.',
    well: 'The town carried you to the throne. The other one ran, and lost his purse.', fair: 'The town was not sure. But the cat sat down on your lap, and that was enough.', badly: 'The town cheered for the other one. He left at midnight, with a sack of your gold.',
  },
  things: {
    name: 'The Day When Nobody Comes', short: 'Nobody',
    morning: 'Nobody comes today. The gate is open, and the road is empty. Then somebody coughs. It is the broom.',
    rule: 'The things of the castle can talk today. A thing is happy when it does what it was made for.',
    well: 'Everything in the castle is glad and does its work. Even the doors open by themselves.', fair: 'The things are quiet again. The clock ticks, but it sounds a little hurt.', badly: 'The things are cross with you. All night long something falls down in the kitchen.',
  },
  bees: {
    name: 'The Quiet Day', short: 'Quiet day',
    morning: 'A swarm of bees has moved into your crown in the night. They sleep now. Please do not nod too hard.',
    rule: 'Quiet things are welcome today. Say no to everything that is loud, or the bees wake up.',
    well: 'The bees woke up in the evening and flew home. Your crown is full of honey.', fair: 'The bees have moved out. You have some honey, and a very thick ear.', badly: 'The bees are awake, and they are angry. The whole court sits in the pond.',
  },
  voice: {
    name: 'The King Without a Voice', short: 'No voice',
    morning: 'Your voice is gone. You can only nod or shake your head, and people make too much of it.',
    rule: 'After a nod they do twice as much. After a shake of the head they do the opposite.',
    well: 'They all did what you wanted, without one word. Your tea is still warm.', fair: 'Some of them understood you. The others are still doing it.', badly: 'Nobody understood you. You shook your head, and they all did even more.',
  },
};

const SPECIAL_DAY_TEXTS = [];

SPECIAL_DAY_TEXTS.push(`
// ---- the day of fools: everybody says the opposite of what is true
# fools-bridge | trap | - | -
@ no | Brann Wetboot | Send them | Keep them here
< (nod) I built the new bridge. It is very safe. | I did not fall into the river. My clothes are dry.
! Your carts have nothing to fear. Shall they drive over my bridge? | What a clever king you are. Nothing will happen now. | How silly of you! You did not understand me at all.
> yes 0 | g-40 w-5 m-2 | The new bridge broke. Two of your carts swim to the sea now.
> no 0 | g10 m2 | Your carts took the old road and stayed dry. They sold everything at the market.
# fools-hungry | ask | - | -
@ yes | Hetty Fullspoon | Send soup | Send nothing
< My children are so full. They have eaten all night. | Our cupboard is not empty. You can hardly close it.
! Soup is the last thing we need. Shall your cook send us some? | How mean of you! Now they must eat. | Oh, thank you. That is just what I wanted.
> yes 0 | b-4 g15 m6 p1 | The children ate the whole pot. Their rich uncle moved here to thank you.
> no 0 | b-1 p-2 m-5 | The children went to bed hungry. In the evening the family left the town.
# fools-treasure | ask | - | -
@ yes | Dibs Mudknee | Let him dig | Leave the stone
< There is nothing under the old stone in your yard. | Something there did not shine. I did not hold it in my hand.
! There is nothing under the old stone. It would be very silly to look there. Shall I dig? | Oh no. Now I have to dig. How sad. | Hurrah! Nobody will ever find it now.
> yes 0 | g25 m1 | There was an old pot under the stone. It was full of gold.
> no 0 | g-15 m-2 | Somebody else dug under the stone at night. Your cart fell into the hole.
# fools-dog | both | - | -
@ yes | Hugo Softhand | Let it play | Send it away
< (shake) Do not touch my dog! It is a wild beast. | It bites everybody. It never sleeps next to a kitten.
! No child is safe near it. May it play with the children? | How terrible! It will hate that. | Good. It really wants to be alone.
> yes 0 | g10 m6 | The dog is the kindest one in the town. Children ride on it, and their parents pay.
> no 0 | b-4 m-4 | The dog cried at the gate. It only stopped when your cook gave it all the bread.
# fools-pill | trap | - | -
@ no | Doctor Healwell | Give them out | Pour them away
< My new pills are wonderful. They taste of honey. | The last man who took one is well. He is not blue at all.
! My pills never do any harm. Shall I give them to the whole town? | You will not be sorry. Nobody will turn blue. | What a pity! I would take one myself, every day.
> yes 0 | g-40 m-6 | Half of the town is blue now. You pay for a lot of soap.
> no 0 | g10 m2 | The pills went into the pond. The frogs are blue now, and people pay to see them.
# fools-thief | both | - | -
@ yes | Nimble Ned | Shake his hand | Lock him up
< I am a very bad man. I steal all day long. | I did not find this purse on your steps. I took it from your pocket.
! I will never give it back. Will you shake my hand? | Ha! Now I keep it for ever. Here it is. | Quite right. The prison is where I belong.
> yes 0 | g20 m2 | The purse was your own. The man had run after your treasurer to give it back.
> no 0 | g-20 m-5 | The most honest man of the town sat in prison. You have to pay him for it.
# fools-winter | trap | - | -
@ no | Gerda Warmtoe | Sell the wood | Keep the wood
< (shake) What a hot week comes to us! I have only seven coats on. | My knee does not hurt, so it will not snow.
! Nobody will need a fire tonight. Shall we sell your firewood? | Good. You will not be cold. No, no. | Oh dear! What do you want with it on a hot day?
> yes 0 | g10 w-11 m-5 | You sold the wood. Then it snowed all night, and the whole castle slept in one bed.
> no 0 | g10 m3 | It snowed all night. People came to your fire, and they paid for the warm place.
# fools-horse | trap | - | -
@ no | Trotter Pace | Buy the horse | No horse
< This horse is young, and it is as fast as the wind. | It did not sit down on the way. I did not carry it.
! You will ride on it for many years. Will you buy it? | A bad day for me! You have made me poor. | You have no idea of horses. None at all.
> yes 0 | g-60 b-2 m-1 | The horse is the oldest in the land. It sleeps in your bed now and eats your bread.
> no 0 | g10 m2 | You did not buy the old horse. The man laughed so much that he paid for the fun.
`, `
// ---- the last ink: three yeses, and more people who need one
# ink-roof | ask | - | -
@ yes | Sister Umbra | Sign it | Save the ink
< (shake) I look after the sick. Our roof is open, and it rains on the beds. | The old people lie under umbrellas.
! The builders only begin with your name on the paper. Will you sign for our roof? | Oh, thank you! The umbrellas will be so glad. | Then I will ask for more umbrellas. Good day, sir.
> yes 0 | w-4 g15 m8 p2 | The sick lie dry again. A rich old lady got well, and she thanked you with gold.
> no 0 | p-3 m-6 | The rain fell on the sick all night. Three of them went to a town with a better roof.
# ink-well | ask | - | -
@ yes | Rosie Pail | Sign it | Save the ink
< The well in our street smells. Whoever drinks from it gets ill. | My boy has been in bed since Sunday.
! The new well needs your name. Will you sign for it? | Clean water! I will tell the whole street. | Then we walk to the river. It is far with a pail.
> yes 0 | g-20 m9 p4 | The new well is clean. The boy is up again, and new neighbours have come.
> no 0 | g-20 p-3 m-6 | More people got ill from the old well. You had to send them the doctor.
# ink-peace | ask | - | -
@ yes | Captain Olivebranch | Sign it | Save the ink
< Two villages fight about one small field. They have used up all their cabbages. | Now they are looking for stones.
! The two villages stop when you sign this peace. Will you do it? | Peace! I will read it to them from behind a wall. | Then I need a bigger helmet. Goodbye, sir.
> yes 0 | g35 m5 | The two villages are friends now. They made a market on the field, and it pays you.
> no 0 | g-50 b-3 m-5 | The villages threw stones all day. You pay for all the windows, and some were yours.
# ink-wedding | ask | - | -
@ yes | Lily and Tom | Sign it | Save the ink
< (hop) We want to marry today! The cake is ready. | Without your name on the paper we may only look at it.
! Our guests sit there and are hungry. Will you sign for our wedding? | (Both of them say yes at the same time. Then they run.) | We will wait. But the cake will not.
> yes 0 | g20 m6 p2 | Lily and Tom are married! The guests danced in your yard, and they left you a present.
> no 0 | p-2 m-4 | Lily and Tom got married in the next town. All the guests went with them.
# ink-poem | tempt | - | -
@ no | Percy Rhymer | Sign it | Save the ink
< I have written a poem about your nose. It has a lot of verses. | It is a very friendly poem. The nose wins.
! My poem would look so good with your name under it. Will you sign it? | A signed nose! I will hang it over my bed. | Then I write about the nose of another king.
> yes 0 | b1 m2 | He read the poem to the ducks. They stayed until the end.
> no 0 | b2 | He sold the poem to the baker without your name. The baker packs buns in it.
# ink-parrot | tempt | - | -
@ no | Sir Squawk's Friend | Sign it | Save the ink
< This is my parrot. He is very brave. He once looked at a cat. | He wants to be a knight. He has asked for years.
! Will you sign the paper that makes him a knight? | Kneel down, Sir Squawk! No, not on my ear. | He says a bad word now. I am sorry. He is hurt.
> yes 0 | w1 m3 | Sir Squawk is a knight. He says it to everybody, all day long.
> no 0 | w1 m-1 | The parrot was so cross that he bit through a branch. Your cook burns it now.
# ink-names | tempt | - | -
@ no | Oona Scrap | Sign it | Save the ink
< (hop) I collect the names of kings! I have two already. | One of them could not write. He drew a fish.
! There is a place left on my sheet. Will you write your name there? | It is so beautiful! It is even longer than the fish. | Then I will draw a fish for you. Nobody will know.
> yes 0 | g5 m2 | She shows your name to everybody. It costs them a button.
> no 0 | g5 | She drew a very good fish. The other children say it looks like you.
# ink-boxes | trap | - | -
@ no | Barnaby Smallprint | Sign it | Save the ink
< Just your name, sir. It is about some boxes in my yard. | You do not have to read it. The letters are so small.
! Everybody signs without looking. Will you sign here at the bottom? | Thank you! You will never hear from me again. Never. | Oh! You want to read it? I have to go now.
> yes 0 | g-70 m-3 | The small letters said that he never pays any taxes. You signed it.
> no 0 | g15 m1 | He ran and lost his paper. Now he has to pay his old taxes.
`);

SPECIAL_DAY_TEXTS.push(`
// ---- the day of the children: play with them, but nobody may get hurt
# children-ottoline | ask | - | -
@ yes | Little Ottoline | Pull a face | Stay serious
< I am Ottoline, your advisor. This book is bigger than me. | It says that a king has to laugh before lunch.
! My book also says how a king laughs. Will you pull a very silly face with me? | (hop) That was a good one! I will draw it into the book. | Then I must shut the book. That is the rule.
> yes 0 | g10 m5 | You both pulled a face. An ambassador saw it, laughed, and paid what he owed you.
> no 0 | b-3 m-4 | You stayed serious. Little Ottoline shut the big book. Your lunch was still in it.
# children-vane | ask | - | -
@ yes | Little Lucian Vane | Let him sit | Keep your seat
< (glare) I am Lucian Vane. Do not touch my moustache. It is wet. | I want your throne! I have brought my own cushion.
! May I be the king until lunch? | I am the king! Bring me a pancake! And a stool. My feet hang. | You will hear from me! After my nap.
> yes 0 | g15 m5 | He ruled until lunch. Everybody had to pay one coin for a pancake, and they all did.
> no 0 | w-4 m-4 | He built his own throne in the yard, out of your firewood and one of your doors.
# children-guard | trap | - | -
@ no | Small Guard Gus | Give a sword | Keep the spoon
< (cross) Halt! I am the guard today. This pot is my helmet. | My spoon is good against soup. It is no good against wolves.
! May I have a real sword? A long one? | (hop) Look how fast I can turn round with it! | Then I guard you with the spoon. But I say Halt louder.
> yes 0 | g-40 m-6 | He turned round once. You need new curtains, and the real guard needs a doctor.
> no 0 | b4 m3 | He said Halt to the cook. The cook had your missing bread under his hat.
# children-baker | ask | - | -
@ yes | Little Wanda | Eat a bit | Send it back
< I am the baker. I have made you a cake. It is made of mud. | The worm on top is only there because he looks nice.
! It is still warm from the sun. Will you eat a bit of it? | You ate round the worm! Real kings do that. | But I have washed the mud! Twice!
> yes 0 | g10 m6 | You ate the edge of it. The whole square clapped, and the worm got a coin of his own.
> no 0 | b-4 m-4 | She wanted to make it better. So she mixed the mud into the real bread.
# children-doctor | trap | - | -
@ no | Doctor Pip | Give the soap | No soap
< I am the doctor. Your cat is ill. She sleeps all day. | I have a big spoon and a very good piece of soap.
! The cat has to eat the soap, all of it. May I give it to her? | (hop) Open wide, cat! Say meow! | Then I only hold her paw. She says thank you.
> yes 0 | g-35 m-6 | The cat blows bubbles, and he is full of scratches. The real doctor wants gold.
> no 0 | g10 m4 | The small doctor fell asleep next to the cat. People pay to see them. They tiptoe.
# children-tax | ask | - | -
@ yes | Tiny the Tax Man | Pay a button | Pay nothing
< I am the tax man. Everybody has to pay a button today. | I have shouted at nine doors. Somebody gave me an apple.
! I need one from your coat. Will you pay your button? | It is a gold one! Now I am the richest man in the yard. | Then I write you down. As a fish. I cannot write King.
> yes 0 | g20 m4 | You paid. Then all the others paid too, and some of them gave real gold for fun.
> no 0 | g-25 m-4 | He came back at night with scissors. Now your best coat has no buttons at all.
# children-smith | trap | - | -
@ no | Smith Junior | Light a fire | No fire
< I am the smith. My hammer is a potato, but I am very strong. | A smith needs a fire. I know a good place with a lot of hay.
! May I make a real fire in your stable? | (hop) I will make it as big as a house! | Then I hammer cold things. The potato does not mind.
> yes 0 | w-9 g-20 m-6 | The stable burnt down. Everybody got out, but the horse does not talk to you.
> no 0 | w3 m3 | He hammered all day without a fire. Your old fence is flat now, and good for the oven.
# children-captain | trap | - | -
@ no | Captain Marnie Junior | Let her sail | Only the yard
< (nod) I am the captain. My ship is a bath tub. | It has one hole, but it is only a small one.
! May I sail down the river to the sea before supper? | Pull up the anchor! It is my shoe! | Then the yard is the sea. The cook is a whale.
> yes 0 | g-40 m-7 | The tub sank at the first bridge. The guards got her out, with all their boots on.
> no 0 | b4 m4 | She sailed across the yard all day. She brought you a real fish. Nobody asks.
`, `
// ---- the king in bed: warm and quiet things help
# bed-soup | ask | - | -
@ yes | Granny Ladle | Eat it | No, thank you
< (shake) Look at your nose! It is as red as my apron. | I have made chicken soup. It is still hot, and it steams.
! My chicken soup has to be eaten in bed. Will you have a big bowl of it? | One spoon for you, and one for the cold. | Then I give it to the guard. He only looks ill.
> yes 0 | g10 m5 | You ate it all, and your nose is only pink now. People left presents at your door.
> no 0 | b-4 m-3 | You did not eat it. Your nose ran so fast that the cook dried it with all the bread.
# bed-lake | trap | - | -
@ no | Olaf Iceberg | Jump in | Stay in bed
< (hop) Ha! A cold is afraid of the cold! | I jump into the frozen lake every morning. My toes are blue, and I like blue.
! I have made a hole in the ice for you. Shall we jump in together? | Hold your crown! One! Two! Splash! | Then I jump alone. You miss a very blue morning.
> yes 0 | g-45 m-5 | You came back as an icicle. The doctor wants gold for every sneeze.
> no 0 | g10 m2 | He jumped alone. The whole town paid to watch, and it sent you half.
# bed-horn | trap | - | -
@ no | Bruno Brassneck | Let him blow | No noise
< A cold hates noise. I have brought my biggest horn. | My neighbour had a cold, and I blew for him. Now he is gone. The neighbour.
! I have to stand near your ear. Shall I blow the cold away? | Hold on to the bed! | No? But I have carried it up all the stairs!
> yes 0 | w-5 g-20 m-5 | You fell out of the bed, and then the bed fell down. You still hear a bell.
> no 0 | g10 m3 | He blew at the river instead. All the geese went away, and the farmers thanked you.
# bed-socks | ask | - | -
@ yes | Wilma Woolly | Put them on | No, thank you
< I have knitted a pair of socks for you. They are made of my warmest sheep. | He has said yes to it. He only looks a bit thin now.
! My socks go up to your knees. Will you put them on? | How good they look! Wiggle your toes for me. | Then the sheep gets them back. He will laugh at you.
> yes 0 | g10 m5 | Your feet are warm, and the cold got bored. You found a gold coin in each toe.
> no 0 | w-5 m-3 | Your feet were like ice. The maids burnt your wood all day to warm them up.
# bed-window | trap | - | -
@ no | Gale Freshwind | Open it | Keep it shut
< (cross) Bad air makes you ill! It smells of old king in here. | There is a lovely wind outside. It has just come from the snow.
! The wind will blow right through your bed. Shall I open the window? | (hop) Ah! Can you feel it? Where is your blanket? | Then keep your old air. I will stand outside and enjoy myself.
> yes 0 | w-6 b-2 m-4 | There is snow on your pillow now. All the wood of the week is in the stove.
> no 0 | w5 m2 | The window stayed shut. The wind threw a dry old tree into your yard. It burns well.
# bed-story | ask | - | -
@ yes | Old Mumble | Listen | Not today
< (nod) I know a story about a snail. It walks home. Slowly. | I speak very quietly. Nobody has ever heard the end of it.
! You can close your eyes. Shall I tell you about the snail? | Once upon a time... there was... a snail... | Then I tell it to the wall. The wall is patient.
> yes 0 | b3 m6 | You slept before the snail had left the garden. When you woke up you felt much better.
> no 0 | b-3 m-4 | You lay awake and counted your coughs. The cook lay awake too, and he ate at night.
# bed-frogs | trap | - | -
@ no | Doctor Puddle | Take the frogs | No frogs
< I only use fresh frogs. They come straight from the pond. | Two on your feet, one on your nose. They are lovely and wet.
! The frogs have to sit there all day. Shall I put them on you? | Sit, Berta. Sit, Otto. The nose is yours, Kurt. | They are sad now. Look at Kurt.
> yes 0 | b-4 g-20 m-5 | You are wet from head to toe. The frogs moved into your bed, and they snore.
> no 0 | g10 m2 | Without frogs you kept dry. Kurt sang on your steps instead, and people threw coins.
# bed-honey | ask | - | -
@ yes | Bea Hummel | Drink it | No, thank you
< Hot milk with honey. My bees made it last summer. | They sleep now, so we should whisper.
! Hot milk with honey makes your throat soft. Will you drink a cup of it? | (nod) Slowly. There is more honey at the bottom. | Then I drink it on the stairs. It smells so good.
> yes 0 | b4 m4 | Your cough is gone. She left the whole pot, and there was honey bread for everybody.
> no 0 | g-25 m-3 | You coughed all night. All your guards want gold, because they could not sleep.
`);

SPECIAL_DAY_TEXTS.push(`
// ---- the night hall: whoever brings a light is honest. The light can be seen on them, see life/special-days-looks.js
# night-moon | ask | - | -
@ yes | Luno Ladderman | Give him wood | No wood
< (nod) I light the moon, sir. Every evening, with this lamp. | The moon has grown, and my ladder has not.
! The left side is dark tonight. Will you give me wood for my ladder? | Look out of the window later. I will wave. | Then the left side stays dark. Mind your step.
> yes 0 | w-3 g20 m4 | The moon is bright again. The ships found the harbour by it, and the sailors paid you.
> no 0 | g-30 m-4 | The moon was half dark. A cart did not see your gate, and now you have no gate.
# night-baker | ask | - | -
@ yes | Nina Nightoven | Open the store | Keep it shut
< I am the night baker. You sleep, and I make your breakfast. | I came with my candle, because my flour sack is empty.
! My flour sack is empty, and soon it is morning. May I take flour from your store? | Then the bread will be ready when the birds are. | Then there is no breakfast. You will meet people without breakfast.
> yes 0 | b9 m4 | She baked until the sun came up. There is warm bread at every door, and yours is full.
> no 0 | b-4 m-6 | There was no fresh bread in the morning. The town ate yours, and it was cross.
# night-burglar | trap | - | -
@ no | A Chimney Sweep | Show him | Send him off
< Oh! Somebody is awake! I am... the chimney sweep. | I always sweep at night. With a sack. In soft shoes.
! I smell smoke in the room with the gold. Will you show me the way? | Too kind! You can go back to bed now. | Then not. I was never here. Good night.
> yes 0 | g-80 m-3 | He swept the room very well. There is no gold in it any more.
> no 0 | g15 m2 | He ran so fast that he lost his sack. Your own silver spoons were in it.
# night-ghost | ask | - | -
@ yes | Lady Palewick | She may stay | Send her out
< Do not be afraid. I shine a little, I cannot help it. | I have lived in your tower for three hundred years. I only sigh on Mondays.
! A ghost from the next castle wants my room. May I stay in it? | (hop) I will show you what is behind the wall. As a thank you. | Then I need a new room. How big is your wardrobe?
> yes 0 | g20 m3 | She showed you a hole in the tower wall. An old king had hidden his gold there.
> no 0 | w-4 m-4 | She lives in your wardrobe now. It is so cold there that you burn wood in summer.
# night-walker | trap | - | -
@ no | Mr. Snooze | Let him go up | Turn him round
< (nod) Good morning. I am the mayor of the moon. | I am not asleep. My eyes are only shut because it is so late.
! My house is up there. May I go out on your roof? | Good. I can see my door from here. | Then I go down again. The moon can wait.
> yes 0 | g-45 m-5 | He woke up on the roof and got a fright. He came down, and half of the roof came too.
> no 0 | g10 m4 | You turned him round, and he walked home to his bed. His wife thanked you with gold.
# night-midwife | ask | - | -
@ yes | Mother Early | Lend the horse | Keep the horse
< I help when children are born. One wants to come tonight, at the mill. | My lantern is good, but my legs are slow.
! The road is long and dark. Will you lend me your horse? | (hop) Go, horse, go! He is early, like all of them! | Then I run. Tell the child to wait.
> yes 0 | g10 p2 m5 | The baby is a girl, and very loud. The miller is so happy that he sent you gold.
> no 0 | p-2 m-6 | She came too late. All went well, but the miller moves away with his family.
# night-letter | trap | - | -
@ no | A Man in a Hood | Sign it | Do not sign
< (shake) No light, please! I have a letter from a good friend. | I cannot say which friend. He is shy.
! You have to sign it in the dark. Will you do that for your friend? | Wonderful. He will be so pleased. He lives far away now. | Not so loud! And please, no candle!
> yes 0 | g-70 m-2 | By daylight you could read it. You have promised to pay all his debts.
> no 0 | g10 m2 | You lit a candle, and he ran. Behind his letter stuck a real one, with gold in it.
# night-bottle | trap | - | -
@ no | Madame Dim | Buy it | Leave it
< I sell moonlight in bottles. It is very rare. | You cannot see it now. I had to blow out my candle. It is shy.
! The moonlight will shine as soon as I am gone. Will you buy a bottle? | Do not open it before I am over the bridge. | You do not trust me? In this fine darkness?
> yes 0 | g-50 m-2 | You opened the bottle in the morning. There is water in it, and a very small fish.
> no 0 | g10 b2 | She left the bottles on your stairs. The cook sells them as old water.
`, `
// ---- the double: what stands after "!" is his word from the throne, and the king says whether it is right
# double-goat | trap | - | -
@ no | Farmer Hedge | He is right | He is wrong
< My neighbour's goat has eaten my whole garden. | It looked at me and went on eating.
! That is easy. Cut the goat in half! Then each of you has the same. | In half? Well... if you both say so. | (hop) You are right! A whole goat gives milk.
> yes 0 | g-25 b-3 m-6 | The goat ran away in time. Now both farmers are angry, and there is no milk.
> no 0 | b5 g10 m4 | You said: the goat gives milk to both of them. They make cheese now, and you got some.
# double-late | ask | - | -
@ yes | Tim Trot | He is right | He is wrong
< I came late to work, and my master wants to send me away. | I had carried an old woman home. Her legs were so tired.
! Then the boy stays. And the master says sorry, twice. | (hop) Thank you! I will run tomorrow! | Oh. Then I pack my things. I only have two.
> yes 0 | g20 m5 | The boy stays. The old woman was the master's rich aunt, and she sent you gold.
> no 0 | g-15 p-2 m-5 | The boy left the town, and the old woman went with him. She had paid a lot of taxes.
# double-bread | trap | - | -
@ no | Mara Crumb | He is right | He is wrong
< I took bread from the baker. I did not pay for it. | My small sister had not eaten since Monday.
! Whoever steals must leave my town! Take the sister along! | Then we go tonight. Come, Lina. | (hop) I may work for it? I will sweep the whole shop!
> yes 0 | p-3 b-2 m-6 | The two sisters left. Nobody wanted to buy bread on that day, and it got hard.
> no 0 | b5 p1 m5 | She sweeps in the bakery now, and she bakes well. The baker thanks you.
# double-well | ask | - | -
@ yes | Ida Thirst | He is right | He is wrong
< A rich man has put a lock on our well. | He says: the water is under my house, so it is mine.
! Take off the lock. Water belongs to everybody who is thirsty. | (hop) I have brought a big hammer. Just in case. | Then I drink rain. I look up and open my mouth.
> yes 0 | g10 m6 p1 | The lock is off. The whole street danced round the well, and the rich man paid.
> no 0 | p-2 m-6 | The lock stays. The street has packed its pots and moved to the river.
# double-tree | trap | - | -
@ no | Old Perry | He is right | He is wrong
< My pear tree stands in my garden. Its pears fall over the wall. | My neighbour eats them. I hear him, and it makes me sad.
! Cut down the tree! No pears, no trouble. | My grandfather planted it. Well. Where is my saw? | (nod) We share them? I can sit with him and eat? I would like that.
> yes 0 | w3 b-5 m-6 | The tree is gone. The two old men look over the wall and have nothing to talk about.
> no 0 | b6 g10 m4 | You said: eat them together. They make pear cake now, and they sell it at your gate.
# double-rain | trap | - | -
@ no | Clod Furrow | He is right | He is wrong
< It has not rained for weeks. My field is as hard as a table. | I have asked the clouds. They went on.
! I order the rain to fall at three. Whoever does not believe it pays! | At three! I will tell the clouds. | (hop) A ditch from the river? That is clever! I will get my spade!
> yes 0 | b-6 g-15 m-4 | It was three, and then it was four. There was no rain, and nobody dared to laugh.
> no 0 | b8 m4 | You said: dig a ditch from the river. The field is green, and you got the first bread.
# double-dog | ask | - | -
@ yes | Shepherd Lob | He is right | He is wrong
< My dog is old. He sleeps, and the sheep walk away. | My wife says that we need a new dog. He heard it.
! My old dog watched over us for years. Keep him, and let him teach a young one. | (hop) Did you hear that, Bruno? You are a teacher! | Then I have to tell him. I will do it tomorrow. Or later.
> yes 0 | g15 m5 | The old dog barks once, and the young one does the rest. Not one sheep is lost.
> no 0 | g-25 b-2 m-5 | He sent the old dog away. The new one ran after a rabbit, and the sheep ran after him.
# double-purse | ask | - | -
@ yes | Berta Trustwell | He is right | He is wrong
< I gave my purse to a friend, only for a day. | Now I ask for it, and he says: which purse?
! Keep him here. Then ask his wife for the purse, and say that he sent you. | (hop) She gave it to me at once! She did not know anything! | Then the purse is gone. And the friend, too.
> yes 0 | g20 m3 | The purse was under his bed. Three other purses lay there, and one of them was yours.
> no 0 | g-30 m-4 | The false friend laughed all the way home. Your treasurer had lent him something, too.
`);

SPECIAL_DAY_TEXTS.push(`
// ---- nobody comes, and the things talk: they are happy when they do what they were made for
# things-broom | ask | - | -
@ yes | The Broom | Let it sweep | Not today
< Ahem. I am the broom. I have stood in the corner since spring. | From there I see everything. I see dust, sir.
! The dust lies under the carpet, and nobody talks about it. May I sweep the hall? | (hop) At last! Lift your feet, sir. Both of them. | Back into the corner. I will look at the dust.
> yes 0 | g20 m3 | The broom swept the whole hall. Under the carpet lay all the coins that you had lost.
> no 0 | b-4 m-3 | The dust has grown so high that a mouse lives in it. She eats your bread.
# things-candle | ask | - | -
@ yes | The Best Candle | Light it | Save it
< I am the best candle of the castle. I live in a box with cotton. | They say: this one is too good for today. They say it every day.
! I have never been lit. May I burn tonight? | (hop) Oh! It is warm! And there is so much to see! | Back into the cotton. Perhaps next year.
> yes 0 | g20 m5 | The candle burnt all evening. A lost trader saw it, and he paid for a warm bed.
> no 0 | g-20 w-2 m-3 | Without the candle you fell over the coal box in the dark. The coal box won.
# things-sword | trap | - | -
@ no | The Old Sword | Lend it out | Leave it there
< (glare) I am the sword of your grandfather. I am still very sharp. | But nothing happens on my wall. I am so bored.
! The cook needs something for the bread. May I work in the kitchen? | (hop) To the kitchen! Attack! | Then I hang here and look dangerous. I am good at that.
> yes 0 | b-6 g-15 m-4 | The sword cut the bread, the table and the hat of the cook. It was made for battles.
> no 0 | g20 m2 | A thief came in at noon. He saw the sword on the wall and left without his bag.
# things-clock | trap | - | -
@ no | The Tall Clock | Let it stop | It has to tick
< Tick. I am so tired. Tock. I have never had a holiday. | The bells rest. The guard sleeps. Tick. I heard him.
! Nobody looks at me anyway. May I stand still from now on? | Ti... Oh, how quiet it is. | Tock. I had to ask. Tick.
> yes 0 | b-6 m-4 | Nobody knew when it was noon. The bread burnt in all the ovens of the town.
> no 0 | g15 m2 | The clock goes on. It is so right that a traveller paid to set his watch by it.
# things-bucket | ask | - | -
@ yes | The Tin Bucket | Under the hole | Leave it there
< Plonk. I am the bucket. They use me as a stool for the cat. | I was made for water. I dream of water.
! There is a hole in the roof, over the wood. May I stand under it? | (hop) Plink! Plonk! Oh, this is the life! | The cat sits down again. She is heavy.
> yes 0 | w7 m2 | It rained, and the bucket caught it all. Even the old wet wood is dry now.
> no 0 | w-7 m-3 | It rained through the hole. Now your firewood swims, and the cat has a wet stool.
# things-carpet | trap | - | -
@ no | The Red Carpet | Hang it up | It stays down
< Everybody walks on me. Some do not even clean their shoes. | The pictures hang on the wall, and nobody walks on them.
! I want to be a picture too. May I hang on the wall? | (hop) How high it is up here! I can see my old place. | Then please tell them about the shoes.
> yes 0 | g-35 m-3 | An ambassador slipped on the cold floor. He wants gold for his trousers.
> no 0 | g20 m2 | The carpet stayed on the floor. A duke walked on it for an hour, and he paid.
# things-chest | trap | - | -
@ no | The Gold Chest | Leave it open | Keep it shut
< Open, shut, open, shut. My lid hurts. | I was made to keep things. But I would also like to see the world.
! The fresh air would do me good. May I stand open in the yard? | (hop) So this is the sun! Good day, everybody! Come nearer! | Clack. Then I keep the gold. And I keep my mouth shut.
> yes 0 | g-75 m-2 | The chest stood open in the yard. Many saw the gold, and some took it for a walk.
> no 0 | g15 m1 | The chest stayed shut and counted. There is more in it than the treasurer wrote down.
# things-bell | ask | - | -
@ yes | The Noon Bell | Let it ring | Keep the sock
< (shake) Mmph. Sorry. They have put a sock into me. | Somebody wanted to sleep until lunch. That was years ago.
! I was the loudest bell of the land. May I ring at noon again? | (hop) Take out the sock! Cover your ears! | Mmph. Mmph mmph.
> yes 0 | b7 m3 | The bell rang at noon, and everybody came to the table in time. Nothing got cold.
> no 0 | b-5 m-3 | Nobody heard that it was noon. The soup of the whole town got cold.
`, `
// ---- the bees sleep in the crown: quiet things are welcome, loud ones are not
# bees-trumpet | tempt | - | -
@ no | Major Tootle | Let him blow | Not today
< (hop) I have a new trumpet! It is made of gold. | The duke pays every king who listens to it.
! One note, sir! They will hear it on the hill. May I blow it? | Cover your crown! TOOT! | Then I blow into my pillow. As always.
> yes 0 | g10 b-4 m-9 | The duke paid. The bees woke up, and your ears are as big as your crown.
> no 0 | b4 m2 | He went away on tiptoe. The bees made some honey in their sleep, for your bread.
# bees-hum | ask | - | -
@ yes | Nana Softly | Let her hum | Send her home
< (nod) I can only hum. My grandchildren sleep when I do it. | I am so quiet that my cat thinks I am ill.
! Bees like to hear somebody hum. May I hum for them? | Mmm. Mmm. Look, they smile. I think. | Then I hum on the stairs. The stairs are nice too.
> yes 0 | b7 m4 | The bees hum with her in their sleep. Honey runs down from your crown, onto the bread.
> no 0 | b-4 m-3 | The bees slept badly and turned round. One of them fell into the dough.
# bees-smith | trap | - | -
@ no | Clang the Smith | Mend it here | Do it outside
< GOOD DAY! I AM THE SMITH! I HEAR SO BADLY! | YOUR GATE IS BENT! I HAVE BROUGHT IT WITH ME!
! YOUR GATE NEEDS A FEW STRONG BLOWS! SHALL I MEND IT RIGHT HERE? | GOOD! I WILL USE THE BIG HAMMER! | WHAT? OUTSIDE? I TAKE IT TO MY SHOP THEN!
> yes 0 | w-6 m-8 | Clang! The gate is straight. The bees are awake, and the whole court ran through it.
> no 0 | w4 m2 | He mended the gate in his shop. The old wood of it lies at your oven now.
# bees-flowers | ask | - | -
@ yes | Posy Whisper | Take them | No flowers
< (She speaks very softly.) I have flowers. They never say a word. | I have picked them in my socks, so nobody woke up.
! May I put them round your throne? | (hop) There. Now they can have breakfast in bed. | Then I take them back to the meadow. On tiptoe.
> yes 0 | b6 m5 | The bees found the flowers when they turned over. There is honey for the whole town.
> no 0 | b-5 m-3 | The bees woke up hungry. They found the flour, and your cook ran out all white.
# bees-rooster | trap | - | -
@ no | Kit and the Rooster | Let him sing | Not today
< This is my rooster. He has a beautiful voice. | He begins at four in the morning. Our whole street gets up and shouts.
! My rooster has learned a new song for you. May he sing it now? | Go on, Caruso! With all your heart! | Come, Caruso. The king does not like music.
> yes 0 | g-30 m-8 | He sang very well. The bees did not think so, and you pay the doctor for all of you.
> no 0 | b4 g5 m2 | The rooster went home and told the hens. They laid eggs out of pity.
# bees-mime | ask | - | -
@ yes | The Silent Marcel | Let him play | Send him off
< (He puts a finger on his lips and smiles.) | (He pulls a rope that is not there. It is heavy.)
! (He shows a stage, a king and a big laugh. May he play for you?) | (He bows. He bows so low that his hat falls off. Softly.) | (He opens a door that is not there, and he goes.)
> yes 0 | g20 m4 | He played a man in the wind. People laughed very quietly and filled his hat for you.
> no 0 | w-5 m-3 | He walked into a wall that is not there. Your real cupboard stood behind it.
# bees-snails | ask | - | -
@ yes | Slow Joe | Start the race | No race
< I have three snails, and they want to run a race. | The loudest part is when the grass grows.
! The race will take until supper. May my snails run across your hall? | Ready... steady... go. It has begun. I think. | They have already begun to turn round. It takes a while.
> yes 0 | g20 m4 | The whole town came on tiptoe to see the race. Everybody paid. Nobody has won yet.
> no 0 | b-5 m-2 | The snails raced in your garden instead. There was a lot of salad on the way.
# bees-nuts | trap | - | -
@ no | Balthasar Boom | Show it | Not in here
< I have invented a machine. It cracks nuts! | It is small. It has two wheels, and one puts powder in at the back.
! Some call it a cannon. Shall I show you how it cracks a nut? | Stand back! Where is the nut? Where is the wall? | Then I crack them in my own house. In what is left of it.
> yes 0 | w-6 g-15 m-8 | BOOM! The nut is open. The wall is open too, and the bees are in your bath.
> no 0 | b6 m1 | He cracked all his nuts on the hill. A big bag of them fell into your yard.
`);

SPECIAL_DAY_TEXTS.push(`
// ---- the king without a voice: twice as much after a nod, the opposite after a shake of the head
# voice-hens | ask | - | -
@ yes | Penny Featherby | Nod | Shake your head
< It is cold in my hen house. The hens sit there with blue feet. | They would be very quiet. Nearly.
! May my hens sleep in your kitchen tonight? | (hop) All of them? And the geese? You are so kind! | No? Your cook has to sleep in the hen house? As you wish!
> yes 0 | b8 m3 | All the hens came, and all the geese. In the morning there was an egg in every pot.
> no 0 | b-5 m-4 | Your cook had to sit in the hen house. There was no supper, and he has blue feet now.
# voice-paint | trap | - | -
@ no | Dab Brushwell | Nod | Shake your head
< I am the painter. I have a lot of red paint left. | The town wall is so grey. It makes the birds sad.
! May I paint the wall red? | (hop) The wall, and everything next to it! At once! | No paint? Take paint off? I can also wash the wall!
> yes 0 | g-40 m-4 | He painted the wall, two cows, and everybody who leaned on it. You pay for the soap.
> no 0 | g15 m3 | He washed the wall instead. Under the dirt it was white, and there was old gold on it.
# voice-water | trap | - | -
@ no | Miller Drip | Nod | Shake your head
< My mill stands still. There is not enough water in the stream. | You have a pond up there, with a little gate.
! May I open the gate of the pond a bit? | (hop) A bit, and another bit! The whole gate! | Shut it well? So that not one drop gets out? Good!
> yes 0 | b-5 w-5 m-4 | He opened it all the way. The mill has water now. So have the bakery and all the beds.
> no 0 | b6 m2 | He shut the gate well. Now the pond is so full that the fish jump into the cook's pan.
# voice-tree | ask | - | -
@ yes | Forester Fern | Nod | Shake your head
< (nod) Autumn is a good time for new trees. | I have a small oak here. It likes you.
! May I plant it behind your castle? | (hop) Twice as many? A small forest! What an idea! | No tree? You mean I should cut one down? The big one?
> yes 0 | w7 m4 | He planted two rows of trees, and he cleared the old wood away. It lies at your oven.
> no 0 | b-4 g-20 m-5 | He cut down the big tree at the gate. It fell on the bakery, and the baker was in it.
# voice-tax | trap | - | -
@ no | Treasurer Penn | Nod | Shake your head
< The chest could be fuller, sir. I say this every day. | The people have a little too much. I have seen new hats.
! May I ask them for a little more tax? | Twice the tax? You are a great man, sir! | Less tax? Give something back? Are you ill, sir?
> yes 0 | g15 p-4 m-9 | He took twice the tax. Two streets are empty now. They took their new hats with them.
> no 0 | g-10 p2 m8 | He gave some gold back. The town cheers for you, and new people want to live here.
# voice-party | ask | - | -
@ yes | Rosa Tankard | Nod | Shake your head
< The week was long, and everybody looks tired. | I have a fiddler. He only knows one song, but it is a good one.
! May we have a small party on the square tonight? | (hop) A big party! With two fiddlers! Hurrah! | Everybody has to be sad tonight? Well... if you say so.
> yes 0 | g15 m7 | The people had two parties at once. All the towns around came and drank for good gold.
> no 0 | b-3 m-6 | Everybody had to be sad on the square. They read old bills aloud and ate salty soup.
# voice-poor | ask | - | -
@ yes | Brother Crust | Nod | Shake your head
< (nod) Your cook throws the old bread to the ducks. | The ducks are very fat. The poor are not.
! May I give the old bread to the poor? | (hop) The old bread, and as much new bread! Bless you! | No? I should take away what they have? Oh, sir...
> yes 0 | b-5 g10 m9 p2 | The poor ate old bread and new bread. Two of them are strong again and work for you.
> no 0 | b2 p-3 m-9 | Your servants took the bread away from the poor. The ducks were ashamed.
# voice-border | trap | - | -
@ no | Captain Fence | Nod | Shake your head
< Our neighbour has new guards at the border. | They look at us all day. It makes me nervous.
! May I send a few men there, to look back? | (hop) Everybody? With drums? To the border, march! | No? You mean we should ask them to supper?
> yes 0 | g-45 m-5 | Your whole guard went there with drums. The neighbour wants gold for the fright.
> no 0 | g20 b-2 m4 | Your guards had supper with the neighbour's guards. Now the two of you trade cheese.
`);

COURT_TEXTS.push(...SPECIAL_DAY_TEXTS.map((text) => text.replace(/^# /gm, '# special:day:')));
TALK_TEXTS.push(...SPECIAL_DAY_TEXTS.map((text) => [...text.matchAll(/^# (\S+)[^<]*\n< (.*)$/gm)].map(([, name, pages]) => `special:day:${name} > ${pages}`).join('\n')));
