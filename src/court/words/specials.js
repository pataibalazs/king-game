// What the answers cost with the people who come again and again, and with the special visitors. See court/weights.js for the rows.

// ---- the everyday people: honest and useful, and still nothing is for free
COURT_TEXTS.push(`
# everyday4 | ask | g-40 w11 | m-1
! My ship is full of holes now. But her wood is still good for building. Will you buy the wood? |  | Then I will fill her with flowers. She will be a very big flower pot.
> yes 4 | m1 | You bought the wood of Captain Jonas's ship. It hums sea songs in the wind. The guards sing along.
> no 0 | g-20 | The old ship lies in the harbour, full of tulips. No merchant ship can get past her.
# everyday5 | risk | b-3 | m-1
! My treasure is under your cabbages, I think. Will you give me bread and let me dig all night? We share! |  | Then the treasure stays there. I will think of it fondly.
> yes 2 60% | g60 m1 | You let Scarlet dig under your cabbages. She found her treasure! You got half of it.
> yes 2 40% | m-3 | You let Scarlet dig under your cabbages. She found one boot. The cook fell into three holes.
> no 2 50% | g15 | You did not let Scarlet dig. The cook pulled up a cabbage and found gold. Now he pulls up all of them!
> no 2 50% | b-4 | You did not let Scarlet dig. She came at night and dug anyway. Our cabbages are gone.
> no 0 | - | There may be a treasure in the garden. Nobody knows where.
# everyday6 | gift | b6 m1 | m-2
! So I baked a big cake for you, dear. Will you take it? |  |
> yes 2 | b3 | Auntie Plum left one more cake on the throne. The king found it by sitting down.
> no 2 | b-4 | Auntie Plum told three other kings that you are starving. They came to look, and stayed for supper.
# everyday7 | both | w10 m-3 | m2 b-3
! I lift trees to stay strong. Now I have too many trees. May I leave them on the children's meadow for you? | Hup! Here comes the first oak! | Then I carry them home again. After that I need a very big lunch.
> yes 3 | m1 | You let Hector leave his trees on the meadow. The children play castle on them. Hector is the dragon.
> no 0 | - | Hector had his very big lunch in your kitchen. The children have kept their meadow.
# everyday8 | ask | b-10 m2 | m-1
! I have pepper and cinnamon. Your soup will taste wonderful! Will you give me bread for them? |  |
> yes 3 | g40 | You bought Zahir's spices. Travellers smelled your soup from the hill. They paid for two bowls each.
> no 0 | b-4 | At the door his pepper woke up. The cook sneezed, and the buns fell on the floor.
# everyday9 | ask | b-11 p3 | b-3 m-1
! We came to rob you. But you have such nice curtains. May we stay for dinner instead, and eat your bread? |  | Then we will go and rob a bakery.
> yes 2 | m2 | You gave Olaf's warriors a dinner. They washed your curtains, too. Now they want the same ones.
> yes 0 | - | Olaf's warriors came for dinner. They washed the dishes, too.
> no 0 | - | On their way out the warriors took some bread. They said sorry.
# everyday10 | risk | b-3 | m-1
! I need a big adventure. Shall I fetch firewood? I need bread for the way. I have never held an axe. |  |
> yes 2 65% | w12 m1 | You sent Sir Edgar to fetch firewood. He came home with a full cart! He gave every log a name.
> yes 2 35% | w-4 m-1 | You sent Sir Edgar to fetch firewood. He thought that your fence was the forest. The fence is gone.
> no 0 | w4 | Sir Edgar polished his sword and hit a wardrobe. Now the wardrobe is firewood.
# everyday11 | tempt | b10 | m-1
! My magic drops make bread grow. People get hiccups from it, but not for long. May I put a drop on your bread? |  | Small bread, small dreams.
> yes 2 | m-12 b-3 | You let the witch make your bread grow. The town ate it. Now everybody has hiccups, and they are purple.
> no 2 | g20 | You did not want the witch's bread. The next town has it, and hiccups. Now they buy your bread.
> yes 0 | - | Two drops fell on the bread. It is growing and growing.
> no 0 | - | The bread stays small. The witch looks at it and sighs.
# everyday12 | ask | g-30 p2 | m-2
! I can pull a rabbit out of any hat. Will you pay me to try it with your crown? |  |
> yes 3 | m1 | You paid Luna for her trick. Her rabbit lives under the throne now. It bites shoes that do not bow.
> no 0 | b-3 | The rabbit came out in the kitchen. Then she went back into the hat with your food.
> yes 0 | - | No rabbit came. But the king has a teapot in his crown, and he drinks from it.
# everyday13 | both | b-7 m3 | b3 m-2
! My ice cream needs a cold place. May I have your cold cellar? Some of your bread will go bad outside. |  | Look, my ice cream is crying! Oh. No, it is melting.
> yes 3 | g10 | You gave Marcel your cold cellar. He sold all his ice cream by noon. The queue went round the castle.
> no 0 | - | The bread stayed in the cold cellar. The children look at a sweet puddle.
# everyday14 | both | p5 b-8 m-1 | b2 m-1
! I have a letter. Many families want to live here. They need bread, and it will be crowded. Shall I say yes? |  |
> yes 0 | - | Calla runs back with your letter. The families may come.
> no 0 | - | The families got a letter. It says that the king was busy.
# everyday15 | gift | b7 m1 | m-1
! I cannot eat so many pies. Will you take some of them, Your Majesty? |  | Then my guests get pie for breakfast. And for lunch. And for dinner.
> no 0 | g-10 | The guests did not want more pie. They left by the window. An empty inn pays no tax.
# everyday16 | ask | b-5 | m-1
! Something shiny is in your chimney! May I look? The oven must go out, so some bread will be lost. |  | Then it stays up there, and the smoke has company.
> yes 2 | g30 | You let Ashby into the chimney. He found gold buttons and a silver spoon. Something up there still claps.
> no 0 | b-4 | The smoke could not get out. It went into the kitchen, and the rolls are black.
> yes 0 | - | Ashby climbed up the chimney. Something up there went clap.
# everyday17 | risk | g-20 | m-1
! My new machine throws butter on toast from far away! Will you pay for the butter, so that I can test it here? |  | Then science must wait. The toast will not.
> yes 2 55% | b9 m1 | You paid for the butter for Ada's machine. It made forty slices in a minute! One was a hat.
> yes 2 45% | m-3 | You paid for the butter for Ada's machine. It hit the ceiling. Now butter drips on everybody.
> no 0 | g-8 | At the door the machine started by itself. The butter hit a guard in his new coat.
# everyday18 | tempt | g50 | m-1
! He talks for hours. May I hide in your garden? I pay you well. But he will come here and ask for me. |  | Then I must go back and dance with Duke Mumble...
> yes 1 | m-12 | You hid the princess. Duke Mumble came to look for her. He gave a speech, and it had nine parts.
> no 2 | g25 | You did not hide the princess. Duke Mumble got his dance. He sent you gold, and a very long letter.
> yes 0 | - | There is a new rose bush in the garden. It wears a crown, and it paid.
> no 0 | - | The princess must dance with Duke Mumble. He steps on her toes.
# everyday19 | gift | b7 | m-1
! I have far too many fish now. Would you like a barrel of them for your kitchen? |  |
> yes 2 | m1 | You took Nemo's fish. One of them still winks. Nobody dares to cook it. Its name is Gerald now.
> no 0 | b-3 | Nemo put the fish back. They wait under your pier now, and they eat your bread.
# everyday20 | ask | g-30 m2 | m-3
! The whole village has hiccups! A good fright helps. Will you pay me to scare everybody, one by one? |  | Then it will be a jumpy... hic... winter.
> yes 2 | m1 | You paid Amara to scare the village. The hiccups are gone. Now a ghost wants lessons from her.
> no 0 | b-4 | The baker still has hiccups. Hic! A whole tray of bread fell off his table.
# everyday21 | ask | g-30 b5 | m-1
! My cats caught all the mice in your pantry. Now your bread is safe. Will you pay the cats? They like silver. | Look, they bow to you! They do not often do that. | Then the cats go home, and the mice will have a party.
> no 3 | b-4 | You did not pay the cats. The mice had a party in your pantry. Mice from two other kingdoms came, too.
# everyday22 | ask | g-40 m1 | m-1
! I know that from our only book. It is about ducks. Will you pay for some more books? |  | Then I read the duck book again. I know a lot about ducks now.
> yes 5 | p2 | You paid for Oswin's new books. A family moved here because of them. They like the duck book best.
> no 0 | b4 | Oswin read the duck book aloud to the ducks. They listened well, and laid eggs.
# everyday0 | ask | w-9 g50 | m-1
! People by the sea need wood for their ships. Will you sell me some of your wood, my friend? |  |
> no 0 | g-12 | Marla went to the next town with her shiny coins. Now that town gets her market toll.
# everyday1 | both | b-12 p3 m1 | b3 m-2
! There are hungry travellers at the gate. May I give them soup and bread from our cellar? |  | Then I will push the rolls back in. Again.
> yes 3 | g20 | You fed the travellers. One of them left gold in his soup bowl. And a note for Rufus: more salt.
> no 0 | - | The rolls are back in the cellar. The travellers at the gate can still smell them.
# everyday2 | both | w7 m-2 | m2
! Now the children climb on the trees, and they love it. Shall I take the trees away and bring you the wood? | Here is the wood. And here is one surprised owl. | Good. The children will be happy. The beetles, too.
> yes 2 | m1 | You took the wood of the storm trees. The owl from the oak lives in your hat box now. Please knock first.
> no 3 | b-4 | You left the storm trees on the ground. Their beetles have found your pantry. They told their mothers.
# everyday3 | both | p3 b-8 | b3 m-2
! They are families who want to live by my mill. They need some bread to begin with. May they stay? |  | Then I must wave goodbye to them.
> no 0 | - | The bread stayed in the cellar. The families waved for a long time.
# villager:Cobbler | ask | g-30 m1 | m-1
! Their boots have big holes, so they walk on tiptoe. Will you pay me to mend them? |  | Then they must go on walking on tiptoe.
> no 3 | g-20 | You did not pay for the guards' boots. They tiptoed past a thief. He wished them a good evening.
# villager:Traveller | ask | p3 b-8 | m-2
! We are tired, and Grandpa rides on my back. May we live here? We need some bread to begin with. |  |
> yes 4 | m1 | You took in the family from the long road. Grandpa sits by the well now. He knows everything better.
> no 0 | b-4 | Grandpa told your baker how to bake, and left. Now the bread is flat as a hat.
# villager:Woodcarver | ask | w-7 | m-1
! I make little wooden kings, and they look like you. They sell well! Will you give me some wood for more? | Thank you! I will make the nose a bit smaller. | Then I will make them out of soap.
> yes 3 | g40 | You gave the woodcarver wood. All his little kings are sold. The one with the big nose went first.
> no 3 | g12 | You gave the woodcarver no wood. His kings of soap sell well, and he pays tax. They get smaller in every bath.
# villager:Barrel Maker | ask | w-9 p3 | m-1
! More people want to live in my barrels. Will you give me wood, so that I can make more? | This time I will make windows, too! | Then the twins must live in one barrel together.
> yes 4 | m1 | You gave wood for barrels. The twins have one each now. They roll to school, and they are never late.
> no 0 | b-5 | The twins had a fight in their barrel. It rolled down the hill, right into the bakery.
# villager:Fiddler | both | m3 b-5 | b2 m-1
! May I play on Sunday? Dancing cows give no milk. So you must give the people bread instead. |  | What a pity. The cows had already practised.
> no 0 | - | The cows stood still and gave milk. One of them tapped her foot. She looked sad.
# villager:Raft Captain | ask | g-40 w11 | m-1
! My raft is made of good wood. I do not need it any more. Do you want to buy the wood? |  | Then I sail on.
> yes 2 | w-3 | You bought the raft captain's wood. Some of it is still too wet. It swims better than it burns.
> no 0 | w-5 | He sailed on. A part of your pier was still tied to his raft. It was a very good knot.
# villager:Candle Maker | ask | g-30 m3 | m-1
! It is so dark in the streets at night! Will you buy my candles, one for every corner? |  | Then mind your toes at night.
> no 2 | m-2 | You bought no candles. Last night eleven people fell over the same bucket. The bucket wants a candle, too.
# villager:Weaver | ask | w-9 | m-1
! I am making the longest carpet in the world. Will you give me wood for a bigger loom, here in your hall? |  |
> yes 4 | g50 | You gave the weaver wood for a loom. The carpet has reached the next village. They paid for it.
> no 0 | g-12 | The carpet lies in the market now. The merchants sleep on it, and nobody sells.
# villager:Goatherd | gift | b5 | m-1
! They come down for a carrot. May I climb up and get them? You can have their milk and cheese. | I have them! The milk and the cheese are for you. | Then you have goats on your roof now.
> no 3 | w-4 | You left the goats on your roof. They have eaten half of it. They like the north side best.
# villager:Pie Maker | tempt | b9 | m-1
! The only trouble is that nine thousand ants follow me. May I bake in your castle? You get pies, too! |  |
> yes 2 | m-9 b-4 | You let the pie maker into the castle. The ants live in your bed now. All nine thousand like it.
> no 0 | b-2 | The ants left in one long line. Every ant carried a crumb of your bread.
# villager:Potter | trap | g20 | m-1
! My pots are so round that they roll away. May I sell them at the top of your long, steep stairs? I pay you. |  | Then they must roll home. Uphill.
> yes 1 | m-4 g-10 | You let the potter sell on your stairs. The pots rolled down. They hit two guards and the soup.
> no 0 | g10 | The pots rolled through the market. People caught and bought them. You got toll.
# villager:Beaver Keeper | ask | b-8 w11 | b-4
! They cut too much wood. Will you give me bread for it? If not, they build a dam and your field gets wet. | The beavers bow. Please clap, or they will do it again. |
> no 3 | m2 | You did not want the beavers' wood. Your turnip field is a lake now. The ducks sing to say thank you.
> no 0 | - | The beavers built a dam at once. The first turnips swim past your window.
# villager:Clockmaker | trap | g-30 m1 | m-1
! My clock runs backwards. It always shows last week. Will you buy it for your hall? It mixes people up. |  |
> yes 2 | g-40 | You bought the clock that runs backwards. The tax man looked at it. He gave last week's taxes back.
> no 2 | g15 | You did not buy the backwards clock. It hangs in the toll house. A merchant paid last week's toll again.
# villager:Sheep Barber | ask | g-40 | b-3
! I cut all their wool off, and now they are cold! Will you pay for some little coats? |  |
> yes 4 | g40 | You paid for coats for the sheep. They love them. Now they want a new haircut, and the wool sells well.
> no 0 | - | The cold sheep ran to keep warm. They ran through your vegetable garden, two times.
# villager:Ladder Maker | gift | w9 | m-1
! I made the longest ladder in the world. It is stuck in my door! I must saw it up. Do you want the wood? |  | Then I need a bigger door.
> yes 3 | m1 | You took the wood of the longest ladder. The rest is out now, too. The door is fine. The house is not.
> no 0 | w-3 | He liked your shed door very much. He took a few of its boards home for his own door.
`);

// ---- two people quarrel: yes is the left one, no the right one. After that the loser comes alone (f), and some make peace (r)
COURT_TEXTS.push(`
# special:quarrel:q:tree-shadow | both | b4 m-1 | w6 m-1
!  | Ha! My turnips stay cool, and you get fresh bread! | Fair and leafy! Your fresh oak wood is on its way!
> yes 3 | b2 | You gave the shade to Farmer Gus. He waters it every morning. It has not grown, but the turnips have.
> no 2 | g20 | You gave the shade to Hazel. Now she takes gold for it. A bishop slept there and paid for four hours.
> yes 0 | - | Farmer Gus put a fence round the shade. It belongs to his turnips now.
> no 0 | - | Hazel put up a sign: whoever sits in the shade of her oak must pay.
# special:quarrel:f:tree-shadow:left | ask | g-40 b8 | m-1
! I dug a hole to have my own shade. Now it is a pond with fish. Will you buy the fish for your kitchen? |  | Then I will fill up the hole again.
> yes 3 | m1 | You bought the fish from Gus's pond. His turnips can swim now. The other fish are proud of them.
> no 0 | b-4 | Gus filled up the hole with earth from his turnip field. Now there are no turnips.
> yes 0 | - | Farmer Gus has a pond now. His turnips swim in it.
# special:quarrel:f:tree-shadow:right | tempt | g40 w-2 | w2 m-1
! May I sell places in the sun? I need a little wood for seats. I only hope that it does not rain. | A bright idea! Even the squirrels wear sun hats. | Then the oak stands up straight again. Gently, now.
> yes 2 | m-9 | You let Hazel sell the sun. Grandma paid for ten minutes. Then it rained, and she is very cross.
> yes 0 | - | Hazel sells places in the sun next to her oak.
> no 0 | - | The oak stood up straight again. It creaked, and a branch fell down.
# special:quarrel:r:tree-shadow | both | b-8 m3 | b3 m-1
!  | Come at noon! We keep the coolest bench for you. | Then we will have our picnic alone. More pies for us!
> yes 2 | p1 | You allowed the picnic under the oak. A man came for one pie. Now he builds a house next to it.
> yes 0 | - | Gus and Hazel gave a picnic in the shade. The whole town came.
> no 0 | - | Gus and Hazel sat under the oak alone. They ate twelve pies.
# special:quarrel:q:last-note | both | m3 g-20 | g40 m-2
> yes 2 | g-10 | You let Robin's quiet lute end the song. Everybody sleeps well now. Sadly, the night guard does, too.
> no 2 | m-1 | You let Pompadello's horn end the song. The last note still flies round the hills. It was here at breakfast.
> yes 0 | - | Robin played the end on his lute. The whole town fell asleep.
> no 0 | - | Pompadello played the end on his horn. Three windows shook.
# special:quarrel:f:last-note:left | ask | g-30 m2 | m-1
! Now I wrote a song without any sound. That will annoy him! Will you pay me to play it for the town? | Listen! ... There. That was the best part. | Shh! You are talking while I play!
> yes 2 | m1 | You paid for Robin's silent song. The whole town loves it. They all hum it, and nobody hears it.
> no 0 | g-10 | Robin plays it at the gate now. People tiptoe past him, and past the toll box.
> yes 0 | - | Robin played his silent song. Everybody clapped very softly.
# special:quarrel:f:last-note:right | both | g20 m-2 | m2 g-10
! Then I want the FIRST note of the day. May I wake the town at five? Rich guests will pay for it! |  |
> yes 2 | b5 | You let Pompadello wake the town at five. The bakers are cross. But the bread is ready early.
> no 0 | - | Pompadello polished his horn and was cross. The rooster still wakes the town.
# special:quarrel:r:last-note | tempt | g40 m1 | g10 m-1
> yes 3 | m-12 | You allowed the song without an end. It is at verse nine hundred. The gate guard sings it in his sleep.
> yes 0 | - | Robin and Pompadello began a song that never stops.
> no 0 | - | The guards stopped the endless song just before verse nine.
# special:quarrel:q:slow-race | both | m2 b-2 | g30 m-1
!  | I won! My lap of honour begins on Thursday. | Whoosh! Look at my silver trail!
> yes 4 | g-10 | You said that Solomon won. He taught your guards to be patient. They will catch the thief in spring.
> no 3 | m1 | You said that Sheldon the snail won. He got a statue. It has not moved yet, but it is nearly as fast.
> no 0 | - | Sheldon Glide is now the fastest snail on one stone.
# special:quarrel:f:slow-race:left | ask | w-7 m2 | m-1
! I want to race him again, and this time we jump. Will you give me wood for some very low hurdles? | Splendid! My first jump is in autumn. | Then I will practise with a pebble at home.
> yes 5 | g20 | You gave Solomon wood for hurdles. He stands in front of the first one. People pay to see him jump.
> no 0 | w-4 | Solomon is on his way home. The wood cart behind him will get past on Friday.
> yes 0 | - | Solomon began his new race. The hurdles are as high as a twig.
# special:quarrel:f:slow-race:right | risk | g-20 | m-1
! Now I have a little sail on my shell. I want to race the wind! Will you pay for me to start? | Hold your hat! I am very, very fast now! | Then I take down the sail. I will be slow again.
> yes 2 60% | g40 m1 | You paid for Sheldon's race with his little sail. He won! He shares the prize with you.
> yes 2 40% | m-2 | You paid for Sheldon's race with his little sail. The wind blew him into your salad. He is sad.
> no 3 | b-3 | You did not pay for Sheldon's race. He told all snails about your cabbage. Today they arrived.
> yes 0 | - | Sheldon sailed across the courtyard. He was faster than any snail before him.
> no 0 | - | Sheldon gave his little sail away for a cabbage leaf. It was very good.
# special:quarrel:r:slow-race | both | w-4 m3 | g10 m-1
!  | We are on our way! Look, we have moved already! | Take your time and think again. We will not be far away.
> yes 4 | m-1 | You hired the Slow Post. It has not lost one letter. It has not reached the castle gate yet, either.
> yes 0 | - | Solomon and Sheldon carry the king's letters now. Slowly.
> no 0 | - | The Slow Post left a polite letter at your door. It took two days.
# special:quarrel:q:echo | both | w4 m-1 | g30 p-1
> yes 2 | m1 | You sent the echo back into Conrad's jar. It talks at night. He put a sock on it. Now the sock talks.
> no 3 | g20 | You set Conrad's echo free. He has a shop now. You pay once and you get everything twice. Twice.
> yes 0 | - | Conrad put his echo back into the glass jar.
> no 0 | - | The echo is free now. Conrad shouts at the cliff, and nobody answers.
# special:quarrel:f:echo:left | ask | g-40 m3 | m-1
! I need somebody who answers when I shout. Will you pay for a choir? |  | Then I will whisper to the sheep. Sheep...
> yes 3 | m1 | You paid for Conrad's choir. He shouted hello to the hills. The choir answered. Then it wanted lunch.
> no 0 | b-5 | The sheep came into town to hear him whisper. On the way they ate the market.
> yes 0 | - | Conrad has six singers now. When he shouts, they answer politely.
# special:quarrel:f:echo:right | risk | g10 | w2 m-1
! I like to say things twice! May I repeat your orders in the town? I pay you! Pay you! What can go wrong? |  | Back into the jar! Jar! It smells of pickles in there.
> yes 2 50% | b9 | You let the echo repeat your orders. The baker heard "Bake!" twice. We have so much bread!
> yes 2 50% | g-40 | You let the echo repeat your orders. The tailor heard one all day. You paid for 200 red trousers.
> yes 0 | - | The echo runs through the town and repeats the king's orders.
> no 0 | - | The echo went back into its jar and closed it. Pop.
# special:quarrel:r:echo | both | g20 m-1 | m1 g-10
!  | Halloo! Halloo! Half of the ticket money is yours! | Good night! Night! Then we sing very softly at home. Home.
> yes 2 | m1 | You let Conrad and his echo sing. The people loved it. The hills shouted for more, and then for more.
> yes 0 | - | Conrad and his echo sang in the square. Every ticket was sold.
> no 0 | - | Conrad and his echo bowed twice and left softly.
# special:quarrel:q:horse-costume | both | g20 m-1 | w7 m-1
!  | Neigh! Look at my teeth! Come along, tail! | Fresh air at last! Stand back, here I come!
> yes 3 | m1 | You made Jingle the head of the horse. He told jokes all day. The back of the horse did not laugh once.
> no 3 | w-3 | You made Hector the head of the horse. He ran through the parade, and then through a wall.
> yes 0 | - | Jingle is the head of the horse. Hector is the back, and he grumbles.
> no 0 | - | Hector is the head of the horse now. He carried four logs at once.
# special:quarrel:f:horse-costume:left | both | m3 b-7 | g10 m-1
! So the tail has learned to dance and kick! Will you watch my show? I need bread first. Kicking is hard work. |  | Then I am a tail no more. I will juggle turnips.
> yes 2 | g10 | You watched the dance of the horse's tail. It kicked off eleven hats. The hat maker sent you flowers.
> yes 0 | - | The tail of the horse danced. Nobody looked at the head.
> no 0 | - | Jingle hung up his horse tail on a hook. He juggles turnips for coins now.
# special:quarrel:f:horse-costume:right | ask | g-30 m2 | m-1
! So I cut a window into the back of the horse. Will you pay for paint? Then I paint a face round it! | Now both ends can smile at the children! | Then I must look at Jingle's boots again.
> yes 3 | m1 | You paid for a face on the back of the horse. A boy gave that face a carrot. It said thank you.
> no 0 | w-4 | The horse walked out backwards and saw nothing. It broke a stall in the market.
> yes 0 | - | The horse has a happy face at the back now. It even has a moustache.
# special:quarrel:r:horse-costume | both | g40 w-3 | m1 g-10
!  | Neigh! Neigh! Two heads, and twice as many coins! | Then we will walk sideways. That is nice, too.
> yes 2 | m-1 | You let the horse with two heads lead the fair. It went both ways at once. Its trousers are torn now.
> yes 0 | - | A horse with two heads led the king's fair. The people loved it.
> no 0 | - | Jingle and Hector take turns now. At every corner they change places.
# special:quarrel:q:goose-bread | both | b5 m-2 | m3 b-3
!  | Shoo! Your fresh bread is coming, Your Majesty! | HONK! (He makes himself big and round on the pie.)
> yes 2 | m1 | You sent the goose away from the pie. He sits on a cannonball now. He says this egg is only a little late.
> no 3 | g20 | You let the goose sit on the pie. It has not hatched yet. He sells tickets for tomorrow.
> yes 0 | - | Poppy has her apple pie back. The goose is very cross.
> no 0 | - | Fifty people came to watch Gregory the goose. He is hatching a pie.
# special:quarrel:f:goose-bread:left | ask | g-40 w7 | m-1
! So I baked pies of stone, for the goose. They are good for walls, too. Will you buy a cart of them? | They are hard as stone and smell of apples! Good for building. | Then I will use them to keep doors open.
> yes 4 | g10 | You bought Poppy's stone pies. A thief stole one. He came back and paid for a soft one.
> no 0 | g-8 | A guard bit into a stone pie. The new tooth cost you some gold.
> yes 0 | - | Poppy brought a cart of stone pies. The yard smells of apples now.
# special:quarrel:f:goose-bread:right | gift | g20 m1 | m-2
! Honk! (It is a wooden bowl. He wants to hatch it now. May he sit by your fire? He pays you.) |  | Honk. (He leaves with his bowl. He is hurt.)
> yes 3 | m1 | You let the goose sit by your fire. His wooden bowl has not hatched yet. He made a small hat for it.
> no 0 | b-4 | Now he sits on his bowl in the bakery door. Nobody gets in, and no bread gets out.
> yes 0 | - | Gregory the goose sits on his bowl by your fire. He looks after your boots, too.
# special:quarrel:r:goose-bread | ask | b-8 m1 | m-2
!  | Honk and hooray! Warm rolls, and not one thief! | He still sits by my door. Nobody dares to steal there.
> yes 4 | b7 | You allowed the Goose Bakery. Nobody steals there any more. Two of the old thieves bake bread there now.
> no 0 | b3 | A thief saw the goose and ran. He dropped a warm pie at your door.
> yes 0 | - | Poppy and Gregory have opened a bakery. It is the safest one in the land.
# special:quarrel:q:puddle-moon | both | g20 m-1 | m3 g-20
!  | Now the water is quiet! Look, I can see the moon again! | SPLASH! (He lies on his back, right on the moon.)
> yes 2 | m1 | You kept the puddle quiet for Celeste. She put a fence round the moon. At six the moon climbed over it.
> no 3 | m-1 | You gave the puddle to the frog. The frogs sing until two at night. All forty verses are Ribbit.
> yes 0 | - | Celeste drew her map of the moon. No frog may splash in the puddle.
> no 0 | - | Hoppington the frog jumped in. The moon broke into twelve pieces.
# special:quarrel:f:puddle-moon:left | ask | g-40 m2 | m-1
! There is water in the bucket, and the moon is in the water. Will you buy one from me? | Do not tip it, or your moon will run away. | Then I will carry my moon home myself.
> yes 3 | g20 | You bought a moon in a bucket. A sailor paid to look into it. He asked where the fish were.
> no 2 | b4 | You did not buy the moon in a bucket. Celeste looked at the sky and saw a storm. We saved the corn.
> yes 0 | - | The king has his own moon now. It lives in a bucket.
> no 0 | - | Celeste looks at the real sky again.
# special:quarrel:f:puddle-moon:right | both | g30 m-2 | b2 m-1
! Ribbit! (He dug his own bath. May he fill it from your well? He pays, but the water gets a bit green.) | Ribbit! (It is a bath for a king! He gives you old coins.) | Ribbit. (Then he waits for the rain.)
> yes 2 | m1 | You gave the frog water for his bath. It is open now. Do not use the green soap. It is his cousin.
> yes 0 | - | The frog has a bath next to your well now. It looks like a crown.
> no 0 | - | The frog sits under a bucket and waits for rain.
# special:quarrel:q:roof-chimney | both | w7 m-1 | b7 m-2
!  | It is quiet at last! And here is your dry wood! | COCK-A-DOODLE! (You can hear him in three chimneys!)
> yes 3 | b-3 | You kept the rooster off the chimneys. The bakers slept until noon. Breakfast was a turnip.
> no 2 | m1 | You let the rooster crow into the chimneys. The soot falls out by itself now. Ashby has a day off.
> yes 0 | - | Ashby put lids on the chimneys. The rooster cannot crow into them now.
> no 0 | - | The rooster crowed into a chimney. The whole town is awake.
# special:quarrel:f:roof-chimney:left | ask | g-30 m1 | m-1
! So I make big woollen hats for chimneys. They keep the noise out. Will you pay for hats for the castle? | Warm chimneys and quiet mornings! Lovely! | Then I will wear the big hat myself.
> yes 3 | w5 | You paid for hats for the chimneys. They stay warm now, and the fires need less wood.
> no 3 | w-5 | You paid for no chimney hats. The chimneys were cold all night, and the fires ate twice as much wood.
> yes 0 | - | Every chimney of the castle wears a bright woollen hat now.
> no 0 | - | Ashby walked down the street in a hat as big as a chimney.
# special:quarrel:f:roof-chimney:right | both | w-4 g30 | m1 b-2
! Crow? (Now he crows into a barrel. May it stand here? He pays, but he needs a little wood to put it on.) | BWOO-DOODLE! (He bows. Coins roll out of the barrel.) | Bawk. (He tries to whisper. It is still very loud.)
> yes 4 | m-1 | You let the rooster keep his barrel. At five it rolled down the hill. It woke three villages.
> yes 0 | - | The rooster crows from his barrel now. He is very proud.
> no 0 | - | The rooster practises whispering. He is not good at it.
# special:quarrel:q:cheese-mouse | both | g30 m-2 | m3 b-4
!  | Good! No more holes in my cheese! | Squeak! (He bows and smiles. There is cheese in his teeth.)
> yes 3 | g10 | You sent Crumb the mouse out of Greta's cellar. He left with twelve tiny bags. He paid all his rent.
> no 3 | g20 | You gave the holes to the mice. Mice from three kingdoms came. They had to buy the cheese round them.
> yes 0 | - | Greta put up a tiny sign on her cheese: No Mice.
> no 0 | - | The king has said it: the holes in the cheese belong to the mice.
# special:quarrel:f:cheese-mouse:left | ask | g-30 b7 | m-1
! I make very flat cheese now. There is no room for holes in it! Will you buy some for your pantry? | Cheese as flat as a pancake! And not one hole! | Then I will build something with it.
> no 2 | g-12 | You did not buy the flat cheese. Greta made a bench of it. The toll man sat down in the sun. He is stuck.
> yes 0 | - | Greta sells flat cheese now. The mice look at it and are sad.
> no 0 | - | Greta made a bench out of her flat cheese. It is very yellow.
# special:quarrel:f:cheese-mouse:right | ask | g-30 m2 | m-1
! Squeak! (He opened a museum of cheese holes. There is only air in it. Will you buy a ticket?) | Squeak! (Look at this one! It is very round, and very old.) | Squeak... (He packs his best holes into a tiny box.)
> yes 3 | m1 | You bought a ticket for the museum of holes. You lost a button there. Now it is Hole Number Nine.
> no 0 | b-4 | Crumb had room for more holes in his box. So he made some in your bread.
> yes 0 | - | Crumb's Museum of Cheese Holes is open. Everybody wants to see it.
# special:quarrel:q:hat-nest | both | g30 m-1 | w6 g-10
!  | It is mine again! It smells a little of owl. | Hoo! (He puts on his glasses and opens a book in the hat.)
> yes 3 | g10 | You gave Hattie her hat back. It still smells of owl. Rich people love it, and want more owl.
> no 4 | m1 | You gave the hat to Professor Hoot. He lends books from it now. Please wipe your feet on the brim.
> yes 0 | - | Hattie has her tall hat back. Professor Hoot had to move out.
> no 0 | - | Professor Hoot lives in the hat now. He put a bell on it.
# special:quarrel:f:hat-nest:left | ask | w-7 g40 | m-1
! They pay a lot for it! Shall I make a bird hat for you, too? I need wood for the little house on top. | It gets a little door and a balcony! Very modern! | Then you must go on without a bird on your head.
> yes 3 | m1 | You wear a hat with a bird house. A robin lives in it now. Do not sneeze until the eggs have hatched.
> no 3 | g-20 | You wanted no bird hat. A duchess came to see it. She went home, and took her full purse with her.
> yes 0 | - | The king has a hat with a bird house on it. All the rich people want one now.
> no 0 | - | Hattie wrote "No Owls" on all her other hats.
# special:quarrel:f:hat-nest:right | ask | w-5 m1 | m-1
! Hoo! (Now he lives in an old tea box. His books lie on the floor. Will you give him wood for shelves?) | Hoo! (He is happy. He gives you three books to read.) | Hoo. (He puts his books on a mushroom.)
> yes 4 | g20 | You gave the owl wood for shelves. He reads to the children now. In every story the mouse loses.
> no 2 | b4 | You gave the owl no shelves. He reads on the fence by the hens. The fox cannot steal there now.
> yes 0 | - | Professor Hoot has shelves in his tea box now. It is very cosy.
> no 0 | - | Professor Hoot sits on a fence and reads.
# special:quarrel:q:bridge-goat | both | w6 m-1 | g30 w-3
!  | Good! A bridge is for feet, not for teeth! | MAA! (He smiles. There is wood in his teeth.)
> yes 3 | w-2 | You told the goat to eat grass. He tried Ben's bridge with the turnip juice. He asked for some salt.
> no 3 | m1 | You let the goat eat the bridge. Grandma jumped over the hole, too. She was better, and wants a medal.
> yes 0 | - | Ben painted his bridge with turnip juice. No goat likes that.
> no 0 | - | Nibbles the goat jumps over the hole in the bridge. People pay to see it.
# special:quarrel:f:bridge-goat:left | ask | g-40 | m-1
! Now I want to build a bridge of stone. No goat can eat that! Will you pay for the stones? | Good hard stone! Let him try to bite that! | Then I will put up a sign: Look out, a hole!
> yes 4 | g40 | You paid for Ben's stone bridge. Carts from two villages use it now. The goat takes the toll for you.
> no 0 | b-5 | The baker's horse cannot read signs. The brook is full of buns now.
> yes 0 | - | Ben built a stone bridge over the brook. The goat looks at it and is sad.
# special:quarrel:f:bridge-goat:right | ask | g-40 w6 | m-1
! Maa! (He ate at a tree until it was a chair. It is good wood. Will you buy what he makes?) | MAA! (He bites his name into it.) | Maa. (He bites one leg shorter. He says it is art.)
> yes 3 | m1 | You bought the goat's chair. It has only three legs left. Nibbles says that the fourth was the best.
> no 0 | w-4 | On the way out he tasted the castle fence. It was very good, he says.
> yes 0 | - | Nibbles sells chairs now. He makes them with his teeth.
# special:quarrel:q:spell-soup | both | b5 m-1 | g40 m-1
!  | Back to the kitchen! Down, carrots, down! | It is mine! Now I must wash the onions off my frog.
> yes 3 | m1 | You gave Rufus the pot. One bowl of his stew is still under the roof. It comes down to look at dinner.
> no 2 | g-10 | You gave the witch the pot. Some of her gold cannot be seen. The tax man found it with his toe.
> yes 0 | - | Rufus put heavy dumplings into the flying stew. Now it stays down.
> no 0 | - | Griselda has her pot back. It still smells a little of onions.
# special:quarrel:f:spell-soup:left | ask | g-20 b5 m1 | m-1
! With it I can bake bread that flies! Will you pay for strings, so that it does not fly away? | Look, no hands! Catch it before it hits the roof! | Then I will bake heavy bread again. It stays on the table.
> yes 2 | b-2 | You paid for the strings. But some of the flying bread got away. It flew south with the geese.
> no 0 | b-3 | The spoon of stew flew out of the window. A basket of rolls flew after it.
> yes 0 | - | Rufus put flying rolls on your table. That is, over your table.
# special:quarrel:f:spell-soup:right | tempt | g40 | m-1
! But my onion drink makes people laugh for an hour! They cannot stop. May I sell it in town? I pay you! | They will laugh until they cry! That is the onions. | Then my broom gets it. Listen, it laughs already.
> yes 2 | g-80 m-6 | You let the witch sell her laughing drink. The judge drank it. He laughed and let every thief go.
> no 1 | w-4 | You did not allow the laughing drink. The witch's broom got it. It swept two stalls off the market.
> yes 0 | - | Griselda sells her laughing drink in the town.
> no 0 | - | Griselda's broom laughed all evening.
# special:quarrel:q:bell-nap | both | w4 m-1 | m3 g-20
!  | DONG! Right on time! Look out, a flying cat! | Purrr... (He sleeps on the rope of the bell.)
> yes 3 | m1 | You let Alfred ring the bell. The cat sleeps in the soup pot now. He says that it is much quieter.
> no 2 | b-3 | You let the cat sleep in the bell. Noon was at three. The town had lunch twice, to be safe.
> yes 0 | - | Alfred rang the bell at noon. The cat was not in it.
> no 0 | - | Noon is at two o'clock today. The cat was still asleep.
# special:quarrel:f:bell-nap:left | ask | g-30 | m-1
! Now I hit an old pan at noon, but nobody hears it. Will you buy me a louder one? | CLANG! It is not a bell, but everybody comes to lunch! | Then I will shout DONG from the tower.
> yes 3 | w6 | You bought Alfred a new pan. The woodcutters hear it in the forest. They run home with all their wood.
> no 2 | w-4 | You bought Alfred no pan. He shouted until his voice was gone. The woodcutters still wait for noon.
> yes 0 | - | Alfred has a new pan. He hits it every day at noon.
> no 0 | - | Alfred stands in the tower window and shouts DONG himself.
# special:quarrel:f:bell-nap:right | gift | m2 | m-1
! Mrow! (He wants a bed in the bell tower, next to the bell. He pays with a mouse of wool. Do you take it?) | Purr! (He is so polite now that he sleeps on the stairs.) | Hiss. (He drops the wool mouse on your carpet and goes.)
> yes 4 | m1 | You let the cat sleep in the tower. He paid with a second wool mouse. The wool was your sock.
> no 0 | b-3 | The cat does not catch mice any more. The mice know it, and eat your bread.
> yes 0 | - | The cat has a bed in the tower now. He pays with mice made of wool.
# special:quarrel:q:bent-coin | both | g30 m-2 | m3 g-20
!  | Round coins forever! Nobody bites at my shop! | Yip! (He puts his paw on the coin. That is his name.)
> yes 3 | g10 | You said that coins stay round. Marla tests every coin. She found two false ones and one biscuit.
> no 3 | g-20 | You let the fox bite the coins. Now the whole town bites. The man who pulls teeth sent you a cake.
> yes 0 | - | Marla put up a sign at her shop: Do not bite the coins.
> no 0 | - | Everybody in town wants a coin with a bite in it now.
# special:quarrel:f:bent-coin:left | tempt | g40 b-2 | b2 m-1
! They are biscuits with gold paint. They look just like real money! May I bake them here? I pay you well. | Sweet! Nobody will see that they are not real! | Then I will bite my coins myself.
> yes 3 | g-80 m-6 | You let Marla sell gold biscuits. Half the town paid its taxes with them. The mice ate your treasure.
> yes 0 | - | Marla sells biscuits that look like gold coins. Everybody buys them.
> no 0 | - | Marla sold no gold biscuits. She took buttons for money that day.
# special:quarrel:f:bent-coin:right | ask | w-7 g40 | m-1
! Yip! (Now he bites wood. He makes buttons that look like foxes. Will you give him wood? He pays you well.) | Yip! (Soon every coat in town has a little fox on it!) | Yip. (He puts his buttons away and bows politely.)
> yes 2 | m1 | You gave the fox wood for buttons. Every coat has a wooden fox now. At night the foxes count the hens.
> no 3 | b4 | You gave the fox no wood. His last buttons went to the ducks. They lay eggs at your kitchen door now.
> yes 0 | - | Honest Rusty sells wooden buttons now. His shop is very tidy.
> no 0 | - | Rusty gave his fox buttons to three ducks. They were very pleased.
# special:quarrel:q:hollow-log | both | w9 m-2 | g40 w-3
!  | Thank you! Do not cry, little one. I saved your nuts. | Chitter! (He locks the log with a tiny key.)
> yes 4 | m-1 | You let Woody cut up the squirrel's log. Filbert counted his nuts. One is missing, and he looks at you.
> no 3 | m1 | You saved the squirrel's bank. Now everybody wants to join. The queue goes round the oak.
> yes 0 | - | Woody cut up the log. He put four hundred nuts next to it.
> no 0 | - | Filbert the squirrel put a sign on his log: Acorn Bank.
# special:quarrel:f:hollow-log:left | ask | b-7 w8 | m-1
! They let me take wood if I bring them bread. Will you give me some bread? Then you get the wood. | Good! They signed it with their little feet. | Then I will pick up the little twigs they lose.
> no 0 | w-4 | Twigs do not burn for long. Two of your chairs had to go into the fire.
> yes 0 | - | Woody brings the squirrels bread now, and they let him have wood.
# special:quarrel:f:hollow-log:right | ask | w-6 | m-1
! Chitter! (His nuts lie in the rain now. Will you give him wood for a new bank? A box is enough.) | Chitter! (He is so happy that he runs up the curtain.) | Chitter. (He puts all his nuts into his mouth.)
> yes 3 | g40 | You gave the squirrel wood for his bank. A robber broke in. He got a nut and lost his own purse.
> no 0 | b5 | He sneezed in the market, and all the nuts flew out. Tonight there is nut bread.
> yes 0 | - | Filbert the squirrel has a new bank. It is a box with a very good lock.
# special:quarrel:q:visor-portrait | both | g30 m-1 | m3 g-20
!  | Art wins! Look how that helmet shines! | Hurrah! Take your biggest brush for my chin!
> yes 3 | m1 | You liked the picture of the helmet. Sir Cedric stands next to it all day. It is me, he says.
> no 4 | g-10 | You wanted Sir Cedric's chin in the picture. Paloma has no pink left. The ears are still to come.
> yes 0 | - | Paloma sold her picture. Its name is "A Shiny Bucket".
> no 0 | - | Sir Cedric held up his chin for three afternoons. Paloma painted it.
# special:quarrel:f:visor-portrait:left | ask | g-40 m2 | m-1
! It is so big that I needed two pictures. Will you buy the second one? It is his left cheek. | Splendid! The left cheek looks good by the stairs. | Then I will paint a green field over the cheek.
> yes 3 | g20 | You bought Sir Cedric's left cheek. Guests pay to see it. They ask where the rest of him is.
> no 2 | b5 | You did not buy the cheek. Paloma painted a field over it. The cows look at it and give more milk.
> yes 0 | - | Sir Cedric's left cheek hangs in the castle. Many people come to see it.
> no 0 | - | Paloma painted a green field over the cheek. It is a lovely picture now.
# special:quarrel:f:visor-portrait:right | both | m2 g-10 | g10 m-1
! So I made the helmet shine like a mirror. Will you pay for more polish? Then all the guards can look into it! | Look! Now every guard can comb his beard in me! | Then I close my helmet and say no more.
> yes 2 | w-3 | You paid for Sir Cedric's polish. All the guards looked into his helmet. Somebody stole the gate.
> yes 0 | - | The guards use Sir Cedric as a mirror now.
> no 0 | - | Sir Cedric painted a smiling face on his helmet. It looks a little like him.
`);

// ---- letters and visits of the four neighbours
COURT_TEXTS.push(`
# special:letter:hills-l-0 | ask | b-9 w8 | m-1
! Today he moved because a sheep sneezed. His men are hungry. Will you give them bread? We give you wood. | Splendid! It is hard to push a castle up a hill. | Then we must push the castle without lunch.
> yes 3 | m1 | You gave King Duncan's men bread. His castle is three hills away now. The sheep has its own tower.
> no 0 | g-15 | Halfway up they sat down to rest. Now a castle stands in the middle of your road.
# special:letter:hills-l-1 | both | g-30 w6 m1 | m-1
! Now he wants to buy brakes for his castle. Will you give him gold? He sends you wood for it. | Good! He will buy the brakes at once. | Then he must put a sheep under the wheel.
> no 2 | m2 w-3 | You gave King Duncan no gold for brakes. His castle rolled past your window. It took your fence along.
# special:letter:hills-l-2 | both | p-2 w7 | m-1
! Now his soup is always cold. May some of your people go there and carry it for him? He pays with wood. | Hurrah! We will not lose one pea! | Then King Duncan can only look at his soup from far away.
> no 2 | b4 | You sent nobody to carry King Duncan's soup. So he sent you the pot, with a sad note in it.
# special:letter:hills-l-3 | ask | b-8 w8 | m-1
! They wear aprons, and they are good. But they have no bread. Will you give us some for good wood? | Here is the wood! It was our old front door. | Then the sheep take off their aprons. They are sad.
> yes 3 | m1 | You gave the hill sheep bread. One of them has opened an inn. She still wears her apron.
> no 0 | b-4 | One sheep kept her apron on. She ate in your garden, very politely.
# special:letter:hills-l-4 | risk | g-30 | m-1
! Now his tower has wheels, too. I want to tie it down. Will you pay for rope? I am not good at knots. | Round the tower, and round again! Is this a knot? | Then the tower rolls where the wind blows.
> yes 3 65% | w9 m1 | You paid for rope to tie down King Duncan's tower. It stands still! He sent you the wheels as firewood.
> yes 3 35% | w-3 m-2 | You paid for rope to tie down King Duncan's tower. He tied it to your gate. Both rolled away!
> no 3 | w6 | You paid for no rope. King Duncan's tower rolled past at night. It lost a door and a cuckoo clock.
# special:letter:hills-l-5 | both | w-6 g30 m1 | m-1
! He wants to wave to you with a big flag. Will you sell us some wood for the pole? | Look at the hill! He waves with both hands! | Then he waves with a soup spoon.
> no 2 | b3 | You sold no wood for King Duncan's flag. He waves with a soup spoon. Today some of the soup arrived.
# special:letter:hills-l-6 | tempt | w9 b-4 | m-1
! May we have some of your bread for her? We give you wood. But then she knows where the bread comes from. | Here is good wood. The goose says honk. | Then nobody may move until the goose goes away.
> yes 3 | b-12 | You fed the big goose of the hills. She found out where the bread comes from. Now she lives here.
> no 3 | b5 | You gave the big goose no bread. She laid an egg on King Duncan's roof. It rolled down to you. It is huge.
# special:letter:hills-l-7 | both | b-8 m2 w3 | b2 m-1
! The people of the hills want to visit you and show you this. Will you give them bread, and hear their songs? | They bring you songs, and some wood! | Then they will walk round the pond with the geese.
> yes 2 | p1 | You asked the people of the hills in. One of them stayed. He has brought his bagpipes.
> no 0 | - | No guests came, so the bread is still here. They played their music for the ducks.
# special:letter:hills-l-8 | both | w-6 g40 | m-1
! I need not run behind his castle any more! Will you sell us wood for a step at his front door? | At last! He says he will stay all summer. | Then he must jump over the puddle at his door.
> no 3 | m2 | You sold no wood for King Duncan's step. He jumps over a puddle every morning. Your people clap.
# special:letter:hills-end-good | ask | b-12 w7 g20 m2 | m-2
! He likes you so much that he built a bridge to your gate. Shall we have a feast on it? You bring the bread. | You are the best neighbours in the world! We bring gold and wood! | Then he leaves his present at the bridge, and goes home.
> no 0 | w5 | King Duncan's present is wood with a big bow on it. The bow looks a little sad.
> yes 0 | - | King Duncan stays now. He built a bridge to you, and there was a feast on it.
# special:letter:hills-end-cross | gift | w5 b4 | m-2
! But he rolled in a circle, and now he is back. He brings a cake to make peace. Will you eat it with him? | Ha! Warm cake helps every angry king. | Then he stops two hills away and eats it alone.
> no 0 | w-3 | He ate the cake and forgot the brake. His castle rolled through your fence.
> yes 0 | - | King Duncan is your neighbour again. He brought you cake and wood.
# special:letter:hills-visit-0 | both | w9 m-1 | m1 b-2
! I came for tea, and I brought my castle. May I put it on your grass? It is a little heavy. I bring you wood. | Splendid! Do not fall over my front steps. | All right! Then I put it behind the hedge.
> yes 2 | g-20 | You let King Duncan put his castle on your grass. The castle has gone home. The grass went with it.
> no 0 | - | He had his tea behind the hedge. The children threw him some of your buns.
# special:letter:hills-visit-1 | ask | b-8 g40 | m-1
! My sheep made a carpet for you, from their own wool. We can sell it well! Will you give them bread for it? | It is as soft as a cloud! Here is your gold. | Then the sheep will wear it as a very long coat.
> yes 3 | m1 | You gave King Duncan's sheep bread for a carpet. It is growing! It needs a haircut before Friday.
> no 0 | b-4 | All the sheep wore the carpet at once. They walked home through your field.
# special:letter:isle-l-0 | tempt | g40 | m-1
! You have a lovely wind here. May she put it in a jar? She pays you well. But then it is gone. | The jar is closed! It smells of fresh toast. | Then she sails home with an empty jar.
> yes 2 | m-7 b-6 | You sold your wind to Queen Soraya. Now there is no wind here. The miller must blow by himself.
> no 0 | b5 | Your wind was so happy that it turned the mill twice as fast.
# special:letter:isle-l-1 | ask | w-7 g40 | m-1
! She needs a shelf for all her jars. Will you sell us some wood for it? She pays in gold. | Now every cloud has its own place! | Then the jars must stay on the beach.
> no 0 | b4 | One jar fell over and broke. It was warm rain, and your turnips liked it.
# special:letter:isle-l-2 | risk | b-2 | m-1
! It likes bread, so we can catch it in a bucket. Will you give some bread and help me? Fog is hard to catch. | I hold the bucket, and you run. There it is! No, there! | Then it will sleep outside your castle until tomorrow.
> yes 2 60% | g50 | You helped Nadia to catch the Tuesday fog. It is back in its jar! Her queen paid you well.
> yes 2 40% | m-3 | You helped Nadia to catch the Tuesday fog. It got into the castle. You talked to a broom for an hour.
> no 1 50% | g-12 | You did not help to catch the Tuesday fog. The merchants got lost in it and paid no toll.
> no 1 50% | g15 | You did not help to catch the Tuesday fog. A robber got lost in it. He came to our prison with his gold!
# special:letter:isle-l-3 | both | b-7 g50 | m-1
! Now our sailors are hungry. Hunting thunder is hard work! Will you sell us bread for them? | The sailors cheer! The thunder says thank you. Boom. | Then they must eat old, hard biscuits again.
> no 2 | m2 | You sold no bread to the thunder hunters. The polite thunder came here. It said boom, and excuse me.
# special:letter:isle-l-4 | both | p-2 g40 | m-1
! We carry the water out with teacups. May some of your people come and help us? They will stay. She pays you. | Splendid! They made a boat race out of it. | Then Queen Soraya must rule from a swimming chair.
> no 3 | b4 | You sent nobody to the wet hall. Queen Soraya likes it now. She fishes from her chair, and sent you fish.
# special:letter:isle-l-5 | ask | w-6 g50 | m-1
! He is well. But the teacups need masts. Will you sell us a little wood for them? | Off we go! Here is gold for your wood. | Then they must row with teaspoons.
> yes 3 | m-1 | You sold wood for the teacup ships. Now your cook sails, too. Nobody may drink tea any more.
> no 0 | g-10 | The admiral took all your silver teaspoons for rowing. He may bring some back.
# special:letter:isle-l-6 | tempt | g60 b-4 | m-1
! A rainbow fell into the jar. Now our gold shines in strange colours, too. Will you sell us bread for it? | Here is the gold! It smells a little of pickles. | Then Queen Soraya must eat her purple pickles without bread.
> yes 3 | g-80 m-6 | You took the shining gold from the isle. It is green now and smells of pickles. No shop takes it.
> no 2 | g-15 | You sold no bread for the pickles. Queen Soraya ate them alone. She shines, and a ship followed her light.
# special:letter:isle-l-7 | both | w-7 g50 | m-2
! The man in the lighthouse has tied himself to his lamp. Will you sell us wood to mend the roof? | Now he is safe and dry! Here is your gold. | Then we tie the roof down with fishing nets.
> no 3 | w5 | You sold no wood for the lighthouse. The wind took its roof off. It landed in your yard, in one piece.
# special:letter:isle-l-8 | ask | b-9 m2 | m-1
! I asked every king. One of them only coughed. Will you laugh for us, and give my sailors some bread? | What a laugh! The jar shines, and every sailor claps! | Then the jar must wait for a funnier morning.
> yes 4 | g30 | You laughed into Queen Soraya's jar. Sailors pay to hear it. They like the snort at the end.
> no 3 | g-20 | You did not laugh into the jar. Another king did, at his own joke. Now her ships trade with him.
# special:letter:isle-end-good | gift | g50 m3 | m-2
! She gave it your name, because you are such a good neighbour. She sends you a treasure, too. Will you take it? | Then I wish you good weather, both of you! | Then I only leave you a jar of warm sea air.
> no 0 | b-3 | The jar fell over. It smells of the sea, and all the gulls eat your bread now.
> yes 0 | - | The best jar of Queen Soraya has your name on it. It is full of sun.
# special:letter:isle-end-cross | both | g40 m-2 | m2 g-10
! Queen Soraya sells tickets to hear it. Your people may not like that. Do you want half of the gold? | That is fair! People pay well for a cross king. | Then she keeps the gold and buys a bigger shelf.
> no 0 | - | Half the town bought a ticket to hear you grumble. They laughed all evening.
> yes 0 | - | Queen Soraya has your grumble in a jar. Many people pay to hear it.
# special:letter:isle-visit-0 | tempt | g50 | m-1
! You have beautiful sun here today. May I put it in a jar? I pay you well. I leave you a little. Perhaps. | What a golden jar! And here is your gold. | A pity! Then I will paint the sun at home.
> yes 2 | m-12 | You sold your sun to Queen Soraya. It was dark all Thursday. She says thank you.
> no 2 | b5 | You kept your sun. Queen Soraya left her painting of it by the hens. They lay twice a day now.
# special:letter:isle-visit-1 | ask | w-8 g40 | m-1
! So I want a house in my palm tree. Will you sell me wood for it, dear neighbour? | A house for a queen! The gulls want one, too. | Then I will climb up on a very short ladder.
> yes 4 | m1 | You sold Queen Soraya wood for a tree house. She rules from there now. You may only visit with a biscuit.
> no 0 | g-15 | She got up, but not down. Your trade papers are still in her pocket.
# special:letter:snow-l-0 | both | p3 m-3 | m2 p-1
! Everybody must be in bed at seven. Your people, too! Will you sign it? Then some polite people move here. | Very good! King Hugo likes tidy friends. | King Hugo will stamp his little foot.
> yes 2 | b4 | You signed King Hugo's rule. The whole town sleeps at seven. Nobody eats at night. The owl is lonely.
> no 0 | - | Your town stayed up late to celebrate. One very tidy man moved to King Hugo.
# special:letter:snow-l-1 | ask | b-9 p3 | m-1
! Your grass is too long! Some of our people want to come and cut it, and stay. Will you give them bread? | They cut it very exactly. Then they stay for supper. | Then King Hugo writes your grass in his red book.
> yes 3 | m1 | You let the snow people cut your grass. They used nail scissors. Every blade has a number now.
> no 0 | b4 | The cows ate the long grass. They have never had such a good lunch.
# special:letter:snow-l-2 | ask | w-9 p3 | m-1
! Will you give us some wood for the stove? Then some tidy people from the snow come and live here. | Warm cocoa at last! The rule is saved. | Then we all drink cold cocoa, with our mittens on.
> yes 4 | g20 | You gave wood for the cocoa stove. The tidy people swept under your throne. They found coins and a key.
> no 0 | w-5 | Soren had a new rule about borrowing wood. Then he borrowed some of yours.
# special:letter:snow-l-3 | both | g-40 p3 m-1 | m2 p-1
! King Hugo wants a whistle to stop this. Will you pay for it, and forbid snowballs here, too? | Tweet! Now every snowball needs a paper first. | Then King Hugo must shout TWEET himself all day.
> yes 2 | m2 | You forbade snowballs without a paper. The children throw the papers now. They fly very well, too.
> no 0 | - | Your town had a big snowball fight, without any paper. One tidy man moved away.
# special:letter:snow-l-4 | both | b-7 p3 m-1 | b2 m-1
! His people want to count here, too, and stay. Your people will grumble. Will you give the guests bread? | They counted every thumb! They are very proud. | Then they count their own mittens again.
> yes 3 | g20 | You let King Hugo's people count mittens. One mitten had two thumbs. Its owner paid for it and waved.
> no 0 | - | No guests came, so there is bread left. But everybody had washed their mittens!
# special:letter:snow-l-5 | ask | w-7 g40 | m-1
! Now his throne must not slide, either. Will you sell us some wood to put under it? | Good! And bananas are forbidden now. Here is your gold. | Then his throne slides when he sneezes.
> yes 3 | m1 | You sold wood for King Hugo's throne. He sneezed twice, and it did not move at all.
> no 3 | w-4 | You sold no wood for King Hugo's throne. He sneezed, and it slid here. It is in your woodshed.
# special:letter:snow-l-6 | both | b-9 p4 | b2 m-1
! Some of his people want to be wild, too. They want to come here for dinner. Will you give them bread? | How exciting! But they will brush their teeth. | Then everybody goes back to bed at once.
> yes 2 | m1 | You gave King Hugo's people dinner. They danced until eight. It was the wildest night of their lives.
> no 0 | - | No guests came. The bread is still here, but it was a quiet evening.
# special:letter:snow-l-7 | ask | g-40 m1 | m-2
! His name is Sir Fluff. He cannot sleep without a crown. Will you pay for a new one? | Sir Fluff looks like a king again! | Then Sir Fluff must wear a paper hat tonight.
> yes 4 | g30 | You paid for a crown for the teddy bear. Sir Fluff signed a trade with you, with his whole paw.
> no 0 | g-10 | Sir Fluff looked at your treasurer with big eyes. So the treasurer paid something.
# special:letter:snow-l-8 | ask | b-9 p2 m1 | m-1
! The writers are tired and hungry. Will you give them bread? Then some of them will come and live here. | They write your name in gold! Some of them stay here. | Then Chapter Ten has only one rule: Please be neat.
> yes 4 | g20 | You fed King Hugo's writers. The chapter about you is ready. It has one rule and four drawings.
> no 3 | g12 | You did not feed the writers. Their chapter says: Please be neat. The town swept, and found lost coins.
# special:letter:snow-end-good | ask | p4 m2 b-10 | m-1
! He gives you three stars, the best mark! Some of his people want to live here. Will you give them bread? | You may stay up until EIGHT now! And here they come! | Then he only puts one gold star on your gate.
> no 0 | b-5 | The bakers ran out to look at the star. The bread burned in the oven.
> yes 0 | - | King Hugo gave you three gold stars. You may go to bed late.
# special:letter:snow-end-cross | both | m-2 p3 g10 | m1 g-10
! It is only for five minutes. After that he shares his cocoa with you. Will you stand in the corner? | Time is up! Here is your cocoa. We help you sweep, too. | Then he drinks his cocoa at your fence, very loudly.
> no 0 | - | The cocoa smelled so good! Half the town ran to the fence and bought a cup.
> yes 0 | - | King Hugo put you in the corner. Then he shared his cocoa with you.
# special:letter:snow-visit-0 | ask | b-8 p3 | m-2
! I came to see if your hall is tidy! Will you give us bread and cocoa? Then some of my people stay here. | The floor is very clean! You get four stars! | Hmph! Then I will look at your front door instead.
> yes 2 | m1 | You gave King Hugo cocoa. Your hall got four stars and one red mark. The red mark is for the cat.
> no 0 | g-10 | King Hugo found a cobweb at the door. The spider had no money, so you paid.
# special:letter:snow-visit-1 | both | w-5 g40 | m-1
! My sled does not stop. I need brakes. Will you sell me some wood for them? | Safety first! That is rule thirty-three. | Then I will stop in the snow. With my nose.
> no 2 | w5 | You sold King Hugo no wood for brakes. He stopped in the snow. He left you the pieces of his sled.
# special:letter:marsh-l-0 | ask | g-30 b7 | m-1
! My Queen Sybil knows what comes next. She has baked tomorrow's bread already! Will you buy some? | Here it is, fresh from tomorrow! | No worry. I knew yesterday that you would say no.
> no 2 | b-3 | You did not buy tomorrow's bread. On Tuesday you had too little. Queen Sybil had said so.
# special:letter:marsh-l-1 | tempt | w-3 b7 | m-1
! She says yes to your next question, whatever it is! And she has cakes. Will you give her wood for both? | Here are the cakes! Be careful with your question. | Then she keeps her YES for next month.
> yes 2 | g-80 | You bought Queen Sybil's YES. Then you asked if anybody needs gold. Oh dear.
> no 3 | b-4 | You did not buy Queen Sybil's YES. You asked who wants cake. A hungry frog said YES, very loudly.
# special:letter:marsh-l-2 | ask | g-40 b8 | m-1
! You have not eaten it yet, so you cannot know. Will you buy our bread and find out? | You will like it! You wrote it yourself. | Then the frog hops back and waits for tomorrow.
> yes 2 | m1 | You bought the bread of the marsh. A frog brought a letter from tomorrow: Do not sit on the blue chair.
> no 1 | b4 | You did not buy the bread. A frog brought your letter from tomorrow: There is bread behind the flour!
# special:letter:marsh-l-3 | ask | w-4 b7 | m-1
! Queen Sybil will step on it next Thursday. She is sorry! She sends bread. Will you give us wood for it? | Here is the bread, for you and your poor toe! | Then wear thick boots on Thursday, dear friend.
> yes 4 | m-1 | You took Queen Sybil's bread. Today is Thursday. She stepped on your toe. She is never wrong.
> no 4 | g-15 | You did not take the bread, but you wore thick boots. Queen Sybil hurt her toe. You got the bill.
# special:letter:marsh-l-4 | risk | g-20 | m-1
! He is also a hungry frog. Will you pay now for sweet buns? He will bring them to you. | He hops off at once! Why does he lick his lips? | Then the frog eats the shopping list.
> yes 2 60% | b10 m1 | You paid Mirek for sweet buns from the marsh. The frog brought them all! They are very good.
> yes 2 40% | m-2 | You paid Mirek for sweet buns from the marsh. The frog ate them on the way. He is round, and sorry.
> no 2 | b5 | You ordered no buns. But the frog had eaten the list, so he forgot that. The buns are here, and good.
# special:letter:marsh-l-5 | ask | w-8 b5 g20 | m-1
! Queen Sybil knew it, so she made you warm socks. She sends bread and gold, too. Will you give us wood for it? | Now your toes stay dry! The bread is still warm. | Then she hangs the socks on a tree in the marsh.
> yes 2 | m1 | You took Queen Sybil's socks. You put them on at noon. At one o'clock it began to rain.
> no 0 | b-5 | It rained before Mirek was at the gate. Your flour stood in the yard.
# special:letter:marsh-l-6 | both | p-2 b7 | m-1
! They mix them all up. May some of your people move to us and help? We pay you with bread. | The frogs bow to you, all at the same time! | Then the frogs throw the letters into the water and wait.
> no 3 | g20 | You sent nobody to help the frogs with the letters. They sent you gold. It was meant for next year.
# special:letter:marsh-l-7 | both | g-30 b8 | m-1
! Now one of my feet is still in yesterday. But the bread I carry is warm! Will you buy it? | Here is the bread! Mind the stairs, they are old. | Then the frogs will eat it. They are very happy.
> no 2 | m2 | You did not buy the bread from the foggy stairs. Queen Sybil came to visit you, but one day too early.
# special:letter:marsh-l-8 | ask | w-8 b8 | m-1
! Next week you and Queen Sybil have a picnic. She brings pies! Will you give wood for the tables? | Good! The pies are ready. We knew that you would come. | Then we will have our picnic in the water.
> yes 3 | m1 | You had a picnic with the marsh. Queen Sybil brought umbrellas, so of course it rained.
> no 0 | b-5 | Your cook went to the picnic with a full basket. He sat down on a leaf and sank.
# special:letter:marsh-end-good | gift | b10 g20 | m-2
! It says: BEST FRIENDS! So she sends you a boat full of pies, and a present. Will you take it? | She knew it all the time! Bread and gold for you! | Then the boat sails past, and we wave to you.
> no 0 | w-4 | The boat made a little wave. At your pier it was a big one, and broke some boards.
> yes 0 | - | Queen Sybil's old letter was right. You are best friends now.
# special:letter:marsh-end-cross | gift | b7 m1 | m-1
! Queen Sybil forgave you before the quarrel. She is quick. Will you eat her warm buns with her? | Then we are friends! In the marsh every quarrel ends well. | Then she leaves a warm bun for you on the stone by the water.
> no 0 | g-8 | You ran back for the bun and fell into the water. Some of your gold is still there.
> yes 0 | - | Queen Sybil forgave you three days before you quarrelled.
# special:letter:marsh-visit-0 | ask | g-40 b8 | m-1
! I have brought warm buns, just in time. Will you buy them from me? | There, your stomach made a noise! Enjoy them! | At three o'clock you will be sorry!
> no 1 | b-3 | You did not buy Queen Sybil's buns. At three o'clock you were so hungry that you ate for two.
# special:letter:marsh-visit-1 | both | w-5 g40 | m-1
! My house will fall into the water on Friday. Will you sell me some wood today, so that it does not? | Now it will stand like a rock! Here is your gold. | Then I will sit on the left side on Friday.
> no 4 | m2 | You sold Queen Sybil no wood. Her porch fell down on Friday. She had sold tickets on Monday.
`);

// ---- secret guests: they come once, for something odd that the king has done, and they bring more than they take
COURT_TEXTS.push(`
# special:secret:nope-collector:0 | gift | g40 m1 | m1
! You said no ten times in a row! How lovely! May I put your no in my museum? I have a present for you. | Bravo! Take my velvet stamp. It says NO. | Eleven! Oh, thank you! That was the best one!
> yes 3 | m1 | You gave Baroness Naught your tenth no. It hangs in her museum. People ask to touch it. It says no.
> no 0 | g15 | The Baroness cried for joy. She paid for the new no and took it home.
> yes 0 | - | The king's tenth no hangs in the museum, in a frame of velvet.
# special:secret:nope-collector:1 | gift | w7 m1 | g20
! Now I fly, and I cannot come down. Only a yes can help me! Will you teach me to say it? | Yes! Yes! Oh, I can stand! Take my lucky wood! | Another no! Thank you. Then I will fly home.
> yes 2 | m1 | You taught Baroness Naught to say yes. She said it to a cake, a cat and a boat. She cannot stop.
> yes 0 | - | Baroness Naught said yes, and her feet are on the floor again.
> no 0 | - | Baroness Naught flew home. She waved at the upper windows, and paid for the no.
# special:secret:yes-chorus:0 | gift | p2 m1 | b3
! The wind blew my own yes into the pond. Now I have none. May I borrow one of yours? | Hooray! Take this flower for your crown. It nods! | Oh! A no! I have never had one. I will keep it!
> yes 0 | - | Dandelion Nod has a yes again. She danced away with it.
> no 0 | - | Dandelion Nod put her first no in a jar. She left you some bread for it.
# special:secret:yes-chorus:1 | both | m3 w-2 | g20 m-1
! I have more seeds, and they can grow in your square. Will you give me wood for a little fence? | They sing when somebody smiles! Listen! | Then only the birds can hear my bush.
> yes 3 | m-1 | You gave wood for the singing bushes. They know only one song. They begin it every morning at four.
> yes 0 | - | Yellow bushes sing in the square now. The whole town smiles.
> no 0 | - | The birds in the garden learned to nod. People pay to see it.
# special:secret:bored-shadow:0 | both | g30 m-1 | w3 m-1
! You sat still for so long that my knees hurt! May I go for a walk? People will be a little surprised. | At last! Take this little shadow until I come back! | Fine. Then I lie down and look at the ceiling.
> yes 2 | m1 | You let your shadow go for a walk. It came home late, with sand in its shoes. It will not say why.
> yes 0 | - | The king's shadow walks through the town and waves. It left some gold.
> no 0 | - | The king's shadow lies behind the throne. It is bored, and it sighs.
# special:secret:bored-shadow:1 | risk | m2 | w3 m-1
! I liked that. Shall we change places every Tuesday? I give the speeches. I am a little dark, of course. | Good! On Tuesday I wear the crown, and you lie down! | All right. But then I want a softer carpet.
> yes 3 60% | g40 | You let your shadow give the Tuesday speech. It was short and dark. People loved it and threw coins!
> yes 3 40% | g-30 m-2 | You let your shadow rule on Tuesday. It wanted night at noon. All the shops closed, and we lost gold.
> yes 0 | - | The king's shadow will rule on Tuesdays. The king may lie down.
> no 0 | - | The king's shadow wants a soft cushion behind the throne.
# special:secret:seventy-seven:0 | gift | g40 m1 | g10
! There are two sevens in your treasure tonight. Seventy-seven! May I polish the last coin? I pay for it. | How it shines! Take my coin with seven sides! | You are right. It is perfect! I bow seven times.
> yes 0 | - | Caspian Sevenfold polished coin number seventy-seven. What a happy day!
> no 0 | - | Caspian Sevenfold bowed seven times to your treasure, and left some gold.
# special:secret:loyal-seat:0 | gift | g30 m1 | w3
! You stayed on the same throne for twenty days! No king does that. May I measure your cushion? I have a gift. | What a fine dent! Take this golden tassel! | A king may keep his cushion to himself. I understand.
> yes 4 | m1 | You let Cushion the Elder measure your cushion. The dent has the shape of a duck.
> yes 0 | - | Cushion the Elder put a golden tassel on the throne.
> no 0 | - | Cushion the Elder said how well the king sits, and left some wood.
# special:secret:loyal-seat:1 | gift | m2 w3 | g10
! It is a little pillow, and you fit into it exactly. May I put it on your throne? | It is as soft as a cloud! Your back will thank you. | Then I will ride home on it. It is very soft!
> yes 0 | - | The king has a new velvet pillow. It fits him very well.
> no 0 | - | Cushion the Elder rode home on the pillow, and left you some gold.
# special:secret:fidget-seat:0 | both | w6 m-1 | g20 m-1
! You sat on five chairs in one day! May I make your floor bounce, too? Not everybody will like it. | Boing! Take my softest spring, and some good wood! | All right, but do not stop! I love that sound!
> yes 2 | m1 | You let Perrin make your floor bounce. Guests bow, and then they fly a little.
> yes 0 | - | The floor at the throne bounces now. Boing!
> no 0 | - | Perrin Bounce left a spring at your door, and a little gold.
# special:secret:empty-pockets:0 | gift | g40 b5 w5 | w4 b3
! You have no gold, no bread and no wood! How lovely! May I give you what I found on your floor? | It was all behind the wall! Take my lucky thimble, too! | You want it empty? I understand! Take a little anyway.
> yes 0 | - | Mote emptied his pockets for the king. There was a lot in them.
> no 0 | - | Mote looked at your empty chests. He was so happy that he left a little.
# special:secret:empty-pockets:1 | both | g30 m1 b-3 | w3 m-1
! There is still a free corner next to your gold. May I sleep there, with some bread as my pillow? | How cosy! I will polish your gold while I sleep! | Then I will look for an empty boot. Good luck!
> yes 3 | g-10 | You let Mote sleep next to your gold. He snores. Ten coins have moved out, because of the noise.
> yes 0 | - | Mote sleeps in the corner of the treasure room now.
> no 0 | - | Mote lifted his thimble like a hat and left.
# special:secret:hundred-loaves:0 | ask | b-7 g60 | m-1
! Your pantry is so full! I have never seen so much bread. Will you sell me some of it? | It is still warm! Take my crown of crust, too! | Keep it all! I understand you. I love bread, too.
> yes 2 | m1 | You sold Saffron some bread. It is a crown now. A duke wore it for an hour, and then he ate it.
> no 3 | b-6 | You kept all your bread. Nobody ate it in time. Now some of it is a wall by the stable.
> yes 0 | - | Saffron bought your bread. The pantry smells of cinnamon now.
> no 0 | - | Saffron bowed to your mountain of bread and went home.
# special:secret:two-boots:0 | gift | w6 g20 | b3
! You fished BOTH of them out of the sea! May I put them on and dance? I have a present for you. | Squeak! They are as good as new! Take gold and wood! | Then keep them, and put flowers into them!
> yes 2 | m1 | You gave Soleman his boots back. He danced on the pier. At midnight the moon wanted a dance, too.
> yes 0 | - | Soleman danced on the pier in his old boots. They squeaked.
> no 0 | - | Soleman waved goodbye to his boots. He left you some bread.
# special:secret:two-boots:1 | risk | b-2 | b2
! It is old and heavy. Will you give me bread and help me to open it? We share! It may be gold, or old socks. | Half for you, and half for me! Pull! | Then I throw it back. The crabs can open it.
> yes 2 70% | g60 | You helped Soleman to open the old chest. It was full of gold! A cross crab was in it, too.
> yes 2 30% | m-2 | You helped Soleman to open the old chest. It was full of wet socks. Only Soleman is happy.
> yes 0 | - | Soleman and the king pulled the old box out of the sea.
> no 0 | - | Soleman threw the box back. He left you some fish for the pantry.
# special:secret:midnight-guest:0 | gift | g30 m2 | m1
! It is midnight, and you are still awake! The stars asked who you are. Will you tell me a story? | What a story! Take this bottle of midnight. | Then sleep well. The moon will look after your gate.
> no 1 | b-4 | You told Vesper no story. The moon watched the gate. The guards watched the moon, and bread was stolen.
> yes 0 | - | Vesper gave the king a bottle full of stars.
> no 0 | - | The stars are very bright over the castle tonight.
# special:secret:grand-tour:0 | both | w8 | g20 m-1
! You know every place here, and all the short ways. May I draw them on my map? Then everybody knows them. | Splendid! Take my compass, and some good wood! | Then keep your secret ways! My boots need a rest.
> yes 3 | m-2 | You let Atlas draw your secret ways. Everybody has the map now. Forty people sat at your secret pond.
> yes 0 | - | The king's short ways are on every map of the town now.
> no 0 | - | Atlas Stride sat down and mended the old boots. You got gold for the chair.
# special:secret:hundredth-guest:0 | gift | g40 m3 | g20 m1
! You listened to a hundred of us! That is a reason for a party. Are you ready for a hundred more? | TA-DA! Take this ribbon! Everybody cheers for you! | You want to sleep first? That is clever! Take your present!
> yes 0 | - | Jubilee blew a trumpet for guest number one hundred. Everybody cheered.
> no 0 | - | Jubilee put a present and a lot of coloured paper behind the throne.
`);

// ---- those who want to work at the court: they need their tools first, and then their wage every morning
COURT_TEXTS.push(`
# special:job:hire:cook | ask | w-9 | m-2
! Shall I be your cook? Then you get more bread. I need wood for a new oven, and a little bread every day. | Put the kettle on! Now your kitchen bakes much more! | Then I will wait at the gate with my spoon.
> yes 3 | b8 | You made Nora your cook. Her new oven sings in the morning. The bread comes out early to listen.
> no 0 | b-5 | Your old oven was sad about it. It burned all the bread.
# special:job:story:cook:0 | ask | w-6 b-3 m4 | m-1
! It is full of soup, and the whole market can eat it. May I bake it? I need flour from our bread, and wood. | It is golden, and the soup is hot! Everybody smiles! | All right. Then I bake round bread, like every day.
> no 0 | b4 | The flour was already on the table. So Nora baked good round bread.
> yes 0 | - | Nora baked a bread like a crown. Twelve tables were full of happy people.
# special:job:story:cook:1 | ask | b-8 g20 m3 | m-1
! May I cook many soups for the town, so that everybody can taste them? I need bread for it. Guests will pay. | Pepper and cinnamon! Even the guard ate three bowls. | Then the spices must sleep for another year.
> yes 2 | b-2 | You let Nora cook soups for the town. One man has tasted them nine times. He wants to be sure.
> no 0 | g-10 | The guests were at the door already. They went to the inn and paid there.
> yes 0 | - | Nora cooked soup for the whole town. Nobody went home hungry.
# special:job:hire:jester | ask | g-50 m2 | m-1
! Shall I be your jester? People will be happier. Pay me a suit with bells now, and a little gold every day. | Jingle-jangle! Now everybody will laugh! | Oh. Not even one small joke? Next time!
> yes 2 | m2 | You made Bibo your jester. He told your statue a joke. The pigeons laughed and fell off.
> no 0 | b-4 | He did one jump anyway. He fell down the steps, right into the egg seller.
# special:job:story:jester:0 | ask | g-20 m3 | m-1
! One of my bells fell into the soup. Will you pay for a new one? I want a louder one! | DING! Now they hear my jokes at the harbour! | Then I can only jingle on one side.
> yes 2 | m-1 | You paid for Bibo's new bell. It rang all night. He had a funny dream, he says.
> no 0 | b-4 | The old bell was still in the soup. The cook threw the soup away to find it.
> yes 0 | - | Bibo has a new bell. Half the town laughs when it rings.
# special:job:story:jester:1 | ask | g-30 m4 | m-2
! He has a crown, and he falls off his throne. May I show him in the hall? You must pay for the little stage. | The sock king bowed three times! They want more! | Then the sock king must stay in my pocket.
> yes 2 | g-20 | You paid for Bibo's show. The sock king gave everybody a free day. Half the town believed him.
> no 2 | g12 | You did not pay for Bibo's show. He played at the market. People gave him gold, and you get half.
> yes 0 | - | Bibo showed his sock king. Everybody laughed. Even the cat watched.
# special:job:hire:spy | ask | g-50 | m-1
! I see what guests hide. Shall I be your spy? You pay for a black coat now, and some gold every day. | Good. From now on I tell you who is lying. | I was never here. Look, what a nice curtain!
> yes 3 | g40 | You made Sora your spy. Sora followed a thief. He had all your spoons and one of your socks.
> no 0 | g-12 | The next guest left with a silver candlestick in his sleeve. The curtain sighed.
# special:job:story:spy:0 | tempt | g60 w-2 | m-1
! He looks at every roof, and he is angry. Will you give me wood for a ladder? Then I get his gold for you. | Up and down, very quickly. Now it is ours! | Then the purse stays on the roof.
> yes 3 | g-80 m-6 | You took the robber's purse. He came back at night, and took much more. He took the ladder, too.
> no 2 | g25 | You left the robber's purse on the roof. He came for it and got stuck in the chimney. We have him.
> yes 0 | - | Sora took the robber's purse from the roof. It is in your treasure room.
# special:job:story:spy:1 | ask | g-30 b5 w4 | m-1
! It is very old, and it does not open. Will you pay for some oil? I think that there is something behind it. | It opens! There is old wood here, and flour! | Then the spiders may keep their secret.
> yes 4 | b-3 | You let Sora open the secret door. Now something comes in at night. It says good evening and eats.
> no 2 | g12 | You left the secret door closed. A thief found it, and then the spiders found him. He lost his sack.
> yes 0 | - | Sora opened the secret door. Behind it there were wood and flour.
# special:job:hire:treasurer | ask | g-50 | m-1
! Shall I look after your gold? Then it grows. You pay for an iron chest now, and some gold every day. | Good! Every evening your gold will have little ones! | Then I will count sheep. I will be sad.
> yes 4 | g50 | You made Orson your treasurer. He put your gold to bed in the iron chest. This morning there was more.
> no 0 | g-8 | At every step gold fell out of your pocket. Orson counted it.
# special:job:story:treasurer:0 | ask | w-8 g50 | g-20
! I want to build boxes for it, so that it stays in its place. Will you give me wood for them? | Good! And look what was under the carpet! Gold! | Then the gold can go on rolling.
> no 0 | - | One coin rolled under the steps. It must be nice there. Many others followed.
> yes 0 | - | Orson built boxes for the gold. He found a lot of it under the carpet.
# special:job:story:treasurer:1 | tempt | g60 | m2
! There is a note on it: Please give this back. The people never got it. Shall we keep the gold? | I counted it twice. I do not feel good about it. | Good. Then I look for the people it belongs to.
> yes 3 | g-50 m-12 | You kept the old tax gold. Somebody told the town. Many grandchildren stand at the gate and want it.
> no 2 | b6 | You gave the old tax gold back. The grandchildren baked for two days to say thank you.
> yes 0 | - | The old tax gold is in your treasure room now. The note is there, too.
# special:job:hire:gardener | ask | w-8 m1 | m-1
! Shall I be your gardener? I need wood for a shed now, and a little bread every day. | Good! Your garden will drink before the sun is up! | Then I will talk to the cabbages outside the gate.
> yes 4 | b6 | You made Caleb your gardener. He tells the cabbages only good news. They have very big ears now.
> no 2 | b4 | You did not take Caleb. He talked to the cabbages at the gate. They grew twice as fast.
# special:job:story:gardener:0 | ask | g-30 b3 m1 | m-1
! Mint smells fresh, and one can make tea of it. Will you pay for plants along the castle wall? | Mint tea for everybody! Even the mice smell good now. | Then we have only stones there, sir. And the smell.
> yes 4 | b2 | You paid for Caleb's mint. It climbed over the wall and in at the window. Now it is in the soup.
> no 0 | g-15 | A rich merchant came in. He smelled the hall and went out again.
> yes 0 | - | Fresh mint grows along the castle wall now. The hall smells lovely.
# special:job:story:gardener:1 | gift | b8 m1 | m-2
! I grew a pumpkin as big as a cart wheel! May we cook soup from it for the whole town? | Sixty bowls of soup! And the shell is a little boat! | Then I will show it at the big pumpkin show.
> no 3 | g-10 | You did not cook Caleb's pumpkin. At the pumpkin show it broke a table. You got the bill.
> yes 0 | - | Caleb's pumpkin was enough for the whole street. Everybody had soup.
# special:job:hire:doctor | ask | g-50 m2 | m-2
! I keep people well. Shall I be your doctor? You pay for my bottles now, and some gold every day. | Splendid! Open your mouth and say ahh. |
> yes 3 | p2 | You made Selma your doctor. Her waiting room is full. Half of the people only like her chairs.
> no 0 | b-5 | The baker sneezed, then his wife, and then the bread. Nobody could help them.
# special:job:story:doctor:0 | ask | b-4 g-10 m3 | m-1
! Hot tea with honey will help him. Will you pay for the honey, and give him some bread with it? | One cup of tea, and he is quiet! | Then I tell him to wear two scarves.
> no 3 | m-2 | You paid for no tea. Now all the guards cough. They do it one after another, like a song.
> yes 0 | - | Doctor Selma gave the guard hot tea with honey. He is well again.
# special:job:story:doctor:1 | ask | b-7 g30 m1 | m-1
! May I make a lot of it and sell it in town? You get the gold. My helpers need bread for the work. | Everybody has red cheeks now! Here is your gold. | Then I put the bottles away in my box.
> no 2 | b-3 | You did not let Selma sell her berry drink. The bottles went pop in the box. Your flour is pink now.
> yes 0 | - | Doctor Selma sold all her berry drink by noon.
# special:job:hire:herald | ask | g-50 m1 | m-1
! I know who comes to you tomorrow. Shall I be your herald? You pay for a trumpet now, and some gold every day. | TA-DA! Every evening I tell you who comes tomorrow! | Then I go. A quiet little toot, Your Majesty. Toot.
> yes 2 | g30 | You made Dorian your herald. He blew his trumpet at the tax box. People paid quickly to stop him.
> no 0 | b-5 | A duke came with all his cousins. Nobody had told the cook, and they ate a lot.
# special:job:story:herald:0 | ask | g-30 m1 | m-1
! The great lords laugh at it. Will you pay for silk? Then I make a new flag! | Red and gold! Now the great lords bow very low! | Then I polish the trumpet until the birds cannot look.
> yes 2 | g30 | You paid for Dorian's silk flag. A duke bowed to it so low that gold fell out of his hat.
> no 0 | b4 | The trumpet shines so much that the birds left. They eat no more of your corn.
> yes 0 | - | Dorian's trumpet has a new silk flag. The whole square looks at it.
# special:job:story:herald:1 | both | g40 m-2 | m1 g-5
! May I shout every morning what you eat? Merchants will come and pay to look. But it wakes the town at six. | THE KING EATS JAM! They clap, Your Majesty! | Very well. Then you eat your jam in silence.
> no 0 | - | The town slept on and smiled. The merchants heard nothing and did not come.
> yes 0 | - | Dorian shouted so loudly about your breakfast that four merchants came.
# special:job:hire:apprentice | risk | w-8 | m-1
! I can turn bread into wood! Shall I work for you? I need wood for a table now, and a little gold every day. | Abraca-bread! The purple fire is quite safe! | Oops. Now my shoelace is a noodle.
> yes 3 65% | w13 m1 | You hired Kip as Apprentice. He turned one old loaf into a cart full of wood!
> yes 3 35% | m-2 b-2 | You hired Kip as Apprentice. He turned his new table into bread. It is very bad bread.
> no 0 | b4 | Now the guards have noodles in their boots, too. There is noodle soup tonight.
# special:job:story:apprentice:0 | tempt | b8 | m-1
! Oops! Now the well gives soup, not water. May we give it to the town? I can stop it later. I think. | That was my best mistake this week! Everybody has a bowl! | Then I try to make water again. Probably.
> yes 2 | m-12 | You kept the soup in the well. The town washed its shirts in it. Now all the dogs follow everybody.
> no 0 | b5 | Kip had to try three times. Until then the well gave very good soup.
> yes 0 | - | The whole town ate soup from the well. Nobody was angry.
# special:job:story:apprentice:1 | ask | g-30 w10 | m-1
! I need star dust for it, and that is not cheap. Will you pay for one jar? | POOF! All this wood is like new, and I needed no saw! | Then I turn stones into buttons. I must practise.
> yes 3 | m-1 | You paid for Kip's star dust. One of the new boards sneezes purple fire. The cat does not like it.
> no 0 | w-4 | An old board broke under the cook. He fell through the floor, into the jam.
> yes 0 | - | Kip said a word, and it went poof. The old wood is new again.
# special:job:hire:sleeper | ask | w-9 m2 | m-1
! I sleep so that you need not! Shall I do that for you? I need wood for a bed, and a little bread every day. | Zzz... Now your nights are shorter... Zzz... | All right... Then I sleep outside in the sun...
> yes 3 | m1 | You gave Niels work as your sleeper. He slept through a storm and his own birthday. He is the best.
> no 0 | w-5 | Niels snores like a saw. The woodcutters thought the work was done. They went home.
# special:job:story:sleeper:0 | ask | g-20 m2 | m-1
! A sleeper needs a good pillow. Will you pay for new, soft feathers? | It is like a cloud! Everybody wakes up happy now. | Then I put my old hat under my ear.
> no 2 | b4 | You paid for no pillow, so Niels lay awake. He heard a thief and yawned at him. The thief fell asleep.
> yes 0 | - | Niels has a thick new pillow. He slept for fourteen hours.
# special:job:story:sleeper:1 | ask | b-7 g40 w2 | m-1
! I dreamed of a new way to the pier, and I drew it. Shall your men look for it? They need bread for lunch. | It was all true! They found gold there, and wood! | Then I go on dreaming, about cheese.
> no 0 | b-4 | Niels walked about while he slept. He woke up in your pantry, and he was full.
> yes 0 | - | Niels's map was right. The new way goes to a hidden beach.
# special:job:hire:goose | ask | w-8 | m-1
! They look after your bread. Shall we work for you? I need wood for a goose house, and bread every day. | HONK! Left, right! Look, they bring the first sticks! | Then we march back to our pond.
> yes 3 | w5 b3 | You gave Beryl's geese work. They brought forty sticks and a walking stick. The old man came with it.
> no 0 | b-5 | They marched through the bakery on the way. Nobody dared to stop them.
# special:job:story:goose:0 | ask | w-7 g30 m1 | m-1
! Will you give me wood, so that I can build things to jump over? People will pay to see it! | Up and over! Look, the people throw gold! | Then they must jump over my old boots.
> no 3 | b-5 | You gave Beryl's geese no wood. They jumped over boots. Then they jumped into your cabbages.
> yes 0 | - | Beryl's geese jumped six times. Everybody cheered.
# special:job:story:goose:1 | gift | g30 m1 | m-1
! Now she greets every merchant at the gate, and they pay more. May I give her a ribbon for it? | Greet the king, my dear! Look, the merchants left gold! | She will still greet them. Only a bit louder.
> yes 3 | m1 | You gave Beryl's first goose a ribbon. She saw it in a puddle. Now she greets the puddle.
> no 0 | g-8 | She took a ribbon herself, from a merchant's hat. He sent you the bill.
> yes 0 | - | A goose with a ribbon greets everybody at the castle gate.
`);

// ---- the scribe, the musicians and the builders. Most of them have other words when they ask again, so theirs stay as they are
COURT_TEXTS.push(`
# special:scribe:intro | ask | g-20 m2 | m-1
! Every great king has some silly laws! May I bring you three now and then? You must pay for the ink. | Splendid! Tomorrow I bring you the first ones. | Then I will tidy my ink away.
> no 0 | g-8 | Alden pushed the ink over with his arm. All your washing is blue now.
> yes 0 | - | Alden the Scribe will bring you silly laws every few days.
# special:scribe:after:upside-hats | tempt | g40 | m1
! People keep their coins in their hats. Now the coins lie on the street. Shall I take them all for you? | Look, how it shines! Not one coin is left there. | Then the birds will be very rich.
> yes 2 | m-12 | You took the coins from the people's hats. They want them back. They stand at the gate, very cross.
> no 0 | g15 | The people picked up their coins. Some of them even paid their taxes.
> yes 0 | - | Alden picked up the people's coins and brought them to the castle.
# special:scribe:after:goose-knights | ask | w-6 m2 | m-1
! He marches on your carpet all day. Will you give us wood for his own place at the gate? | He greets you with both wings. What a knight! | Then he goes on marching on your carpet.
> yes 3 | m1 | You gave Sir Honks-a-Lot a place at the gate. He lets in everybody who has bread.
> no 0 | g-8 | Sir Honks-a-Lot turns round at the same spot every time. Now the carpet has a hole.
> yes 0 | - | Sir Honks-a-Lot has his own high place at the gate now.
# special:scribe:after:paper-crown | ask | g-20 m3 | m-1
! The children made two hundred more crowns! Will you pay for string, so that we can hang them up in town? | Now every house looks like a little castle! | Then the children will put them on the ducks.
> yes 2 | m-1 | You hung the paper crowns up in town. It rained on them. Now half the town has blue ears.
> no 0 | b-4 | The ducks wear crowns now. They lay no eggs any more. They want to be carried.
> yes 0 | - | Paper crowns hang at every window in town.
# special:scribe:after:silly-hats | ask | g-30 m2 | m-1
! The cups are full, and everybody is wet. Will you pay for towels for the people? | Dry heads, and happy people everywhere! | At least everybody smells of tea now.
> yes 2 | m1 | You paid for towels. The people love them. They wear them on their heads now, over the cups.
> no 0 | b-4 | The baker forgot the cup on his head. All the tea fell on the bread.
> yes 0 | - | Everybody has a towel now. They were gone before breakfast.
# special:musician:knight | ask | g-20 m1 | m-1
! I want to play it in your orchestra. Will you pay me for that? Clonk! |  | Clonk. That was a sad one.
> yes 3 | m1 | You took Sir Dunstan into the orchestra. He hit his helmet so hard that it is stuck. He likes it.
> no 0 | g-10 | The people in the market heard him and thought of war. They all ran home.
> yes 0 | - | Sir Dunstan plays in the music room now. He has his helmet and a wooden spoon.
# special:musician:clock | ask | g-30 m1 | m-1
! My cuckoo is always late, but she sings so well! Will you pay for her, and let her sing in your orchestra? | She says thank you. She will say it again in an hour. | Then we go home. She says that it is already yesterday.
> yes 4 | m1 | You took Wilma's cuckoo. She sang ten o'clock at eleven. Everybody was on time for once.
> no 0 | g-10 | The cuckoo called out in the market that the day was over. It was ten in the morning.
> yes 0 | - | Wilma's cuckoo sings in the music room now. She is a little late.
# special:musician:door | ask | w-4 m1 | m-1
! May my door play in your orchestra? Then my house has none, so I need wood for a new one. | Goodbye, my door! Now I go in by the window. | Then I put it back. The cat is waiting inside.
> yes 3 | m1 | You took Humbert's door into the orchestra. Somebody knocked at it. It was Humbert. He misses it.
> no 2 | b4 | You did not take Humbert's door. It creaks all night at home. The baker next door gets up early now.
> yes 0 | - | Humbert's door plays in the orchestra now. Humbert is a little cold.
# special:builder:square | ask | g-50 m2 | m-2
! Your town has only a big puddle in the middle. May I build a square there? You pay for the stones. | Wonderful! The puddle is ready already. | Then the puddle stays alone. Poor puddle.
> yes 5 | p2 | You paid for a town square. A wagon got stuck in its puddle. The family liked it there and stayed.
> no 3 | g-20 | You paid for no town square. The puddle has grown. The merchants drive round it, and round the town.
> yes 0 | - | The town has a square now. At the moment it is still a puddle.
# special:builder:garden | ask | g-50 m1 | m-1
! Only weeds grow behind your castle. May I plant a garden there? You pay for the seeds. | Lovely! I begin with cabbages. They listen best. | Then I tell the seeds a story, and they sleep on.
> yes 5 | b8 | You paid for Sorrel's garden. The first cabbages are ready. She said goodbye to each of them.
> no 0 | b4 | The weeds are still there. The cook made soup from them. It tickles a little.
> yes 0 | - | Sorrel made a garden behind the castle. She found eleven left boots there.
# special:builder:cellar | ask | g-50 | m-1
! I want to know who is down there. May I dig? You pay for the lamps and the rope. | Five knocks! Somebody down there is happy. | Then I put a carpet on it. A very thick one.
> yes 3 | m3 | You let Digby dig in the cellar. He knocked a song on the floor. Something knocked the second verse.
> no 2 | b-5 | You did not let Digby dig. It still knocks in the cellar. The cook will not go down for flour.
> yes 0 | - | Digby found stairs under the cellar floor. They go down.
# special:builder:music | ask | g-40 w-4 m2 | m-1
! They have waited thirty years for a room! Will you build one for us? It takes gold, and a little wood. | Did you hear the frog? He is crying for joy! | Then we wait again. We are very good at it.
> yes 3 | m2 | You built a music room. The orchestra has played its first note. Now they rest before the second.
> no 0 | g-12 | The orchestra waits at the gate now. No market cart can get past the big drum.
> yes 0 | - | The orchestra has a room now. The frog was so happy that he fell over.
# special:builder:workshop | ask | g-40 w-5 | m-2
! May he live under your garden, and I with him? I need gold and wood for a workshop. He eats less now. | Thank you! Do not go near him before noon. | Then we live in a tent. He has eaten one side already.
> yes 4 | w10 | You gave Ida's machine a home. Gulp ate an old fence and made new wood. And one surprised hedgehog.
> no 0 | w-6 | Gulp ate the whole tent. Then he found your woodshed. He is very sorry.
> yes 0 | - | Something under the garden went BOOM. Then it said sorry.
# special:builder:post | ask | g-40 w-4 | m-1
! They are the fastest snails in the land. Will you build them a post house? It takes gold, and a little wood. | Lovely! They move in at once. So, on Thursday. | Then we go. Do not wait, it takes a while.
> yes 6 | g40 m1 | You built a house for the snail post. The first letter is here. It says: we are on our way.
> no 4 | g15 | You did not build the snail post. But the snails found a letter from your aunt, with birthday gold.
> yes 0 | - | The snail post is open. The first letter is already on the stairs.
`);
