// The builders of the town: what a no does, and what they say before they ask. Their first questions and their prices are in
// town/data.js. How a row is written stands at the top of court/weights.js and court/talk.js.
COURT_TEXTS.push(`
# special:town:woodcutter | ask | = | w-6
> no 0 | - | Nobody cuts wood here. It was a cold night, and some logs are gone from your store.
# special:town:market | ask | = | g-8
> no 0 | - | A family walked for two days to buy a spoon here. You paid for their way home.
# special:town:windmill | ask | = | b-6
> no 0 | - | Tilda grinds for the neighbours now. Some of your grain went with her.
# special:town:houses | ask | = | p-2
> no 0 | - | The people from Nook walked on. Two of ours went with them.
# special:town:bakery | ask | = | b-5
> no 0 | - | Rufus had no oven, so he baked in the sun. The birds liked it.
# special:town:wall | ask | = | g-10
> no 0 | - | Somebody came in through the hole in the wall. A silver candlestick went out.
# special:town:stonemason | ask | = | w-5
> no 0 | - | There were no stones, so they mended the road with your wood.
# special:town:tavern | ask | = | p-2
> no 0 | - | Two men went to look for a tavern. They found one, but not here. They stayed.
# special:town:smithy | ask | = | g-10
> no 0 | - | The gate broke. The next smith lives two towns away, and you paid for his walk, too.
# special:town:chapel | ask | = | w-5
> no 0 | - | They sang in the rain and dried their socks at your fire. It took a lot of wood.
# special:town:stable | ask | = | g-10
> no 0 | - | There was no hay for the horses of the merchants. They drove on with their bags.
# special:town:barracks | ask | = | b-5
> no 0 | - | The recruits practised in the street. They hit the bread cart.
// The same person comes again after a no: #1 is the second time, #2 the third, #3 the fourth. From the third time on it costs less.
# special:town:woodcutter#1 | ask | = | w-6
! I still want to cut trees there. You buy the axes, and I bring the wood. Deal? |  | Then the squirrels get it all.
> no 0 | - | The squirrels took logs from your store. They are building something.
# special:town:woodcutter#2 | ask | = | w-6
! Buy me real axes. Then I bring you wood every day. Deal? |  | I will ask the tree again.
> no 0 | - | Your people burned a fence to keep warm. It was your fence.
# special:town:woodcutter#3 | ask | = | w-6
! Old axes are enough for me now. You buy them, and I bring you wood. Deal? |  | Then he keeps the knife.
> no 0 | - | The leader of the squirrels sent for more of your logs. Nobody stopped him.
# special:town:market#1 | ask | = | g-8
! I need tables for a real market! I sell, and you get your part! Do you buy the tables? |  | Then I turn it over again!
> no 0 | - | Marla sells at King Duncan's this week. Your people spend their coins there.
# special:town:market#2 | ask | = | g-8
! Give me tables for a market! You get a part of everything I sell! Do you buy them? |  | Then I sell my shoes next!
> no 0 | - | There was no market, so a stranger came. He sold everybody the same hat twice.
# special:town:market#3 | ask | = | g-8
! Old tables are enough for my market now! You still get your part! Do you buy them? |  | Then I learn to push, dearest customer!
> no 0 | - | Everybody walked to King Duncan's market. They came back with spoons and no coins.
# special:town:windmill#1 | ask | = | b-6
! I can make flour again. You pay for wood and nails. May I repair your mill? |  | Please hold the line. Oh. Sorry. An old habit.
> no 0 | - | The wheat lay in the rain. The birds had what was left.
# special:town:windmill#2 | ask | = | b-6
! With a mill we all get good flour. You pay for wood and nails. May I repair it? |  | Then the bread stays crunchy.
> no 0 | - | The flour was full of small stones. The bread went to the pigs. They complained.
# special:town:windmill#3 | ask | = | b-6
! I found old nails, so you pay less. May I repair your mill and make flour? |  | Goodbye. Thank you for your call.
> no 0 | - | Mice found the wheat that nobody ground. They invited more mice.
# special:town:houses#1 | ask | = | p-2
! We want your empty houses, and we make the roofs. You pay for the straw. May we move in? |  | I will tell the hen. She will honk.
> no 0 | - | An old couple did not want to sleep in the rain any more. They left with a cart.
# special:town:houses#2 | ask | = | p-2
! Your houses are empty, and we are wet. You pay for the straw for the roofs. May we move in? |  | Then we push it round once more.
> no 0 | - | The bus rolled down the hill at night. Two people liked it there and stayed.
# special:town:houses#3 | ask | = | p-2
! We found some straw for your empty houses. You pay for the rest. May we move in? |  | Then nobody sleeps. You will hear it, too.
> no 0 | - | Two people took the hen and walked on. Only the hen came back.
# special:town:bakery#1 | ask | = | b-5
! I want to bake bread in the old bakery! EVERY DAY! You pay for the oven! May I? |  | THEN I LOOK INTO IT AGAIN!
> no 0 | - | Rufus baked on a warm roof. The bread slid down, and the goats were quick.
# special:town:bakery#2 | ask | = | b-5
! I need an oven in the old bakery! Then there is bread EVERY DAY! Do you pay for it? |  | THEN I BAKE FOR THE CROW!
> no 0 | - | The crow told other crows. They ate more bread than your guards.
# special:town:bakery#3 | ask | = | b-5
! A small oven is enough for the bakery! It bakes bread EVERY DAY! Do you pay for it? |  | I WILL TELL THEM! THEY WILL NOT LIKE IT!
> no 0 | - | Rufus baked with a candle. The dough gave up after two days.
# special:town:wall#1 | ask | = | g-10
! I want to close both holes in the wall, so nobody gets in. Do you give me the logs? |  | Then I bring two sandwiches, sire.
> no 0 | - | The second hole had a visitor again. This time he took a purse.
# special:town:wall#2 | ask | = | g-10
! I can close both holes in the wall, but I need wood. Do you give me the logs? |  | Then I stand in the other one tomorrow, sire.
> no 0 | - | The sheep let somebody in. He knew where your coins were.
# special:town:wall#3 | ask | = | g-10
! I found some planks for the holes in the wall. Do you give me the rest, sire? |  | Then I draw a lock on it, sire.
> no 0 | - | Somebody knocked at the painted door. Then he took the hole, and some coins.
# special:town:stonemason#1 | ask | = | w-5
! Buy me a pickaxe for your cliff. Then stones get cheap for everybody. Yes? |  | Then I need a second spoon.
> no 0 | - | There were no stones for the well, so they took your planks.
# special:town:stonemason#2 | ask | = | w-5
! I can cut stones, and then you build for less. Do you buy me a pickaxe? |  | Then I try the other side of my head.
> no 0 | - | The bridge broke. Without stones they mended it with your wood.
# special:town:stonemason#3 | ask | = | w-5
! I found an old pickaxe! You pay for the repair, and stones get cheap. Yes? |  | Then there will be a second small stone.
> no 0 | - | The stairs of the tower are made of your firewood now. They smell nice.
# special:town:tavern#1 | ask | = | p-2
! I want a tavern in the house without a roof. You buy the benches. Yes? |  | I will tell them. They will go on standing.
> no 0 | - | A singer and his brother left. They want to sing where there are chairs.
# special:town:tavern#2 | ask | = | p-2
! I want to open a tavern, so that people can sit. You buy the benches. Yes? |  | Then there will be a second verse.
> no 0 | - | Two people walked until they found a bench. It is in King Duncan's town.
# special:town:tavern#3 | ask | = | p-2
! Short benches are enough for my tavern. People can sit closer. Do you buy them? |  | Then he stays with his wall.
> no 0 | - | The man at the wall went to look for a chair. His friend went with him.
# special:town:smithy#1 | ask | = | g-10
! Buy me a hammer and coal! Then I open the smithy, and it earns you money! Yes? |  | I will tell the anvil! It will say nothing!
> no 0 | - | Your cart lost a wheel. The nearest smith came from far away, and he knew it.
# special:town:smithy#2 | ask | = | g-10
! I need a real hammer and coal! Then I open the smithy, and people pay you! Yes? |  | Then I look for a harder stone!
> no 0 | - | The lock of your chest broke. Nobody could mend it, and somebody noticed.
# special:town:smithy#3 | ask | = | g-10
! I made my own hammer! You only buy the coal, and I open the smithy! Yes? |  | Then the hammer stays cold! Like YOU!
> no 0 | - | The guards needed new buckles. The smith next door asked for a king's price.
# special:town:chapel#1 | ask | = | w-5
! We want to repair the roof of the chapel and sing there. Do you give us boards? |  | The duck will be pleased.
> no 0 | - | The sisters made a fire in the chapel to dry the floor. It was your wood.
# special:town:chapel#2 | ask | = | w-5
! The chapel needs a roof. You give the boards, and we sing for you. May we have them? |  | Then we sing only the short ones.
> no 0 | - | The sisters sang all night to keep warm. Then they burned your benches.
# special:town:chapel#3 | ask | = | w-5
! We need a roof for one half of the chapel. The duck keeps the other. Do you give us boards? |  | Then we wait for the ducklings.
> no 0 | - | The duck needed a ramp. It is a good ramp. It was a good door.
# special:town:stable#1 | ask | = | g-10
! May we have the old stable? You buy hay, we carry letters, and the merchants pay you. |  | The frog will be glad.
> no 0 | - | A letter came too late, and a merchant wanted his money back.
# special:town:stable#2 | ask | = | g-10
! He needs hay and the old stable. Then we carry letters, and merchants pay you. May we? |  | He will eat the next one, too.
> no 0 | - | The horse ate a bill. You had to pay it twice.
# special:town:stable#3 | ask | = | g-10
! A little hay is enough. Then we carry letters, and merchants pay you. May we have the stable? |  | Then I ask the frog for rent.
> no 0 | - | The merchants send their letters with King Duncan now. He keeps the money.
# special:town:barracks#1 | ask | = | b-5
! My recruits need a field to practise. You pay for the tents and the soup. May we have one? |  | I will not tell him. He is bad enough already.
> no 0 | - | The recruits fell into the bread cart. The straw man had pushed them.
# special:town:barracks#2 | ask | = | b-5
! Give us a field, and we learn to guard you. You pay for the tents and the soup. Yes? |  | Then we try a shorter washing line.
> no 0 | - | The recruits lost against the baker's wife. She threw what she had.
# special:town:barracks#3 | ask | = | b-5
! We cook our own soup now. You only pay for the tents. May my recruits have a field? |  | Then he begins on Monday.
> no 0 | - | The straw man led the recruits to the kitchen. It was a good plan.
`);

TALK_TEXTS.push(`
special:town:woodcutter > Hazel. I cut trees. | Behind the wall they have grown through a bus stop. The squirrels wait there every morning.
special:town:market > Marla, my dearest customer! I sell things from Before! | I looked for your market! There is one shopping trolley! It lies on its back!
special:town:windmill > I am Tilda, the miller. Since yesterday. Before, I answered the phone. | Your old mill has lost its head and all four arms.
special:town:houses > I am Osmund, from Nook. Nook was a bus. It has stopped. | There are five empty houses in the town. One of them has a ceiling.
special:town:bakery > THE RUIN WITH THE CHIMNEY! It was a bakery Before! | I put my head in! It still SMELLS of it!
special:town:wall > There are two holes in the wall, sire. The sheep use one of them. | I gave the other one a number. I do not know who uses it.
special:town:stonemason > I am Ulrika, and I make statues. You have a whole cliff inside your wall. | Nobody hits it. What a waste!
special:town:tavern > Your people finish work, and then they stand around. I watched them for a week. | It is awful.
special:town:smithy > HA! There is an anvil in the weeds behind the wall! | The thieves took everything else! It was too heavy for them! It is not too heavy for ME!
special:town:chapel > I am Sister Philippa. Heaven looks straight into our chapel, because it has no roof. | It also rains straight into our chapel.
special:town:stable > I am Calla, I bring your letters. My horse slept in a ditch last night. | So did I. He snores.
special:town:barracks > I have eleven recruits and one straw man, sire. They fight every day. | The straw man wins.
// The same again after a no.
special:town:woodcutter#1 > (cross) Hazel again. The bus stop is full of squirrels now. One of them has a ticket.
special:town:woodcutter#2 > I cut down a tree with a bread knife. It took four days. The tree won.
special:town:woodcutter#3 > The squirrels have chosen a leader. He has my bread knife.
special:town:market#1 > (hop) I turned the trolley over, dearest customer! Now it is a shop! | It looks so lonely!
special:town:market#2 > I sold my own hat yesterday! Then it rained!
special:town:market#3 > King Duncan showed me his trolleys! ALL the wheels turn! I cried a little!
special:town:windmill#1 > Your mill cannot even wave. I waved at it anyway. I felt silly.
special:town:windmill#2 > I grind the wheat between two road signs now. The flour tastes of traffic.
special:town:windmill#3 > Yesterday I said: Your call is important to us. | Then I saw that I was talking into a shoe.
special:town:houses#1 > It rains into our bus. The hen sits in the driver's seat now. She does not move.
special:town:houses#2 > We pushed the bus round your town once. Slowly. Nobody called us back.
special:town:houses#3 > The hen has learned to use the horn. We do not sleep any more.
special:town:bakery#1 > MY HEAD IS BLACK AGAIN! The chimney still works! I looked INTO it!
special:town:bakery#2 > I BAKED A BREAD ON WARM STONES! A crow took it! The crow came BACK for more!
special:town:bakery#3 > The crow has brought her FAMILY! They sit in a row! They look at me like CUSTOMERS!
special:town:wall#1 > Somebody came through the second hole, sire. He took my sandwich.
special:town:wall#2 > I stood in the first hole all night, sire. The sheep queued behind me. One coughed.
special:town:wall#3 > I drew a door on the hole, sire. Now everybody knocks. It does not help at night.
special:town:stonemason#1 > (hop) I hit your cliff with a spoon, and a piece came off! I gave it a name.
special:town:stonemason#2 > I hit the cliff with my head, too. That was not on purpose.
special:town:stonemason#3 > The spoon is dead. I buried it under a small stone. It is my best work this year.
special:town:tavern#1 > They stand in the rain now. One holds an empty mug. He turns it round now and then.
special:town:tavern#2 > Yesterday they sang. Standing. It was a very sad song about a chair.
special:town:tavern#3 > One of them has leaned on a wall for nine days. We call it his wall now.
special:town:smithy#1 > I visit the anvil every morning! We talk! It listens better than my brother!
special:town:smithy#2 > I hit the anvil with a stone! Now I have two stones! HA!
special:town:smithy#3 > A man brought me a bent spoon! I straightened it with my TEETH! He ran away!
special:town:chapel#1 > A duck lives in our chapel now. She likes the water. Nobody else does.
special:town:chapel#2 > We all sing under one umbrella. The people at the edge sing faster.
special:town:chapel#3 > The duck has eggs now. We sing round her. She hums.
special:town:stable#1 > We slept in the ditch again. There is a frog who knows my name.
special:town:stable#2 > My horse has eaten a letter. It was a love letter. He is nice to everybody now.
special:town:stable#3 > The frog has moved into my left boot. I ride with one boot now.
special:town:barracks#1 > The straw man won again. He is very proud now. | He looks down on us. He has no eyes.
special:town:barracks#2 > Yesterday we fought in the market street. We lost against a washing line.
special:town:barracks#3 > The straw man has offered to train us. I said that I would think about it.
`);
