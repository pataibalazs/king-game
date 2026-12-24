// The price of the chapters, second half: the long stories of the places and the feasts, the promises with their thanks,
// and the visitors of the town square. How a row is written stands at the top of court/weights.js.
// The first visits of the promises keep their old words, because errands.js has other ones for the second time.

// ---- the endless carrot, Crooked Lane, the goose for mayor, the small day
COURT_TEXTS.push(`
# place-carrot | both | w-5 m3 | b4 g-10
! It goes down and down. May I dig after it? I need wood for the hole. If not, I just go on pulling. |  | Then I go on pulling. My arms are longer already!
# place-carrot-cellar | risk | w-2 | g-10
! It came in through the roof and went out through the floor. May I dig after it? I need a little wood. | Down and down it goes. It smells of soup there! |
> yes 3 60% | g50 | You let Digby dig after the giant carrot. He hit gold! The carrot did not want any.
> yes 3 40% | w-7 | You let Digby dig after the giant carrot. He dug too far, and a wall of the mine fell down.
> no 0 | - | The carrot hangs in the mine with forty hats on it. The miners pay for a new roof.
# place-carrot-pull | ask | b-6 p4 | p-1
! It came up two steps. Then it pulled ME down three! May forty men help me? They want lunch first. | Hup! Hup! Somebody down there says hup, too! |
# place-carrot-letter | both | b-5 p2 | b5 m-2
! Somebody below cut words into it: "This is OURS. Who is pulling?" Shall we say sorry and send them bread? | I cut in: "Sorry! Shall we share?" It took a spoon. | Then they will pull harder. I would.
> yes 0 | - | The bread went down along the carrot. The post goes that way now, too.
> no 0 | - | No answer went down. The carrot shakes at night. Somebody below is really cross.
# place-carrot-girl | ask | b-4 p2 | p-2
! I climbed up along the carrot. At home it is night, and here it is noon! May I stay for lunch? | Thank you! Who hung that yellow lamp up there? |
> yes 2 | g30 | You gave Sunniva lunch. She sent coins from the other side of the world. They fall upwards.
> no 0 | - | Sunniva climbed home without lunch. Two people went with her to see the other side.
# place-carrot-tube | ask | w-9 p3 m4 | m-4
! We made a hole through the whole carrot. Now she can talk to you! May this end stay here, on a stand of wood? | Hello down there! Listen, she says: "Hello up there!" |
~ Granny says hello into the carrot all night, and nobody answers! May this end stay here, on a stand of wood?
> yes 3 | g40 | You gave the speaking carrot a stand. The other side of the world ordered forty hats through it.
> no 0 | b-5 | Sunniva turned round. Her long carrot swept all the buns off the market.
> yes 0 | - | The carrot in the hall can speak now. It says it is late over there.
# place-carrot-snap | tempt | b14 | w-7 p5
! They have one half of the carrot. Shall I cook ours? If not, we make a bridge of it, with some wood. | Soup for us, for the neighbours and for the sea! |
> yes 4 | m-14 | You cooked our half of the carrot. The people below got only the green end. They sing sad songs about us.
# place-street | ask | g-30 m3 | p-2
! I have lain here for ninety years! May I go to the sea for a week? Nobody pays you my rent then. |  |
> yes 0 | - | A whole street left for the sea this morning. It waved.
> no 0 | - | Crooked Lane turned over. All the cups fell down, and two people moved out.
# place-street-turn | trap | p-4 g-10 | w-2
! Now its doors face the wall! Will you pay for a big feather to tickle it? People are inside, and it can run. |  |
> yes 0 | - | The street laughed and ran up into the hills. Some people went with it.
> no 0 | - | The doors of Crooked Lane face the wall. Its people climb out of the windows.
# place-street-beach | both | g40 b-4 | b5 p-2
! It pays well, but it lies on my fishing place. No fish means that we eat more bread. May it stay? | Good. I caught a fish in house number nine. It was cooking! |
> yes 0 | - | Crooked Lane lies by the sea. Its lamps are getting brown.
> no 0 | - | Old Nemo blew his horn. Crooked Lane ran away from the beach and up into the hills.
# place-street-castle | both | g-30 m3 | g40 m-2
! King Duncan put his castle on me! He pays rent, but my rooms are dark. Will you pay for a big wind machine? | Pfff! The castle rolled off. King Duncan called it a nice trip. | Then I carry the castle. King Duncan waves from the window a lot.
> yes 0 | - | The wind blew King Duncan's castle off the street. Everybody clapped.
# place-street-love | ask | w-9 p4 | p-2
! She is so STRAIGHT! May she come home with me? We want to make a corner. That needs some wood. |  | Then I lie between here and the sea. I am long enough.
> yes 4 | g40 | You let the two streets make a corner. There is a shop on it. It sells maps to people who got lost there.
> yes 0 | - | Two streets are in love. The town calls it a crossroads.
> no 0 | - | Crooked Lane lies between the town and the sea now. It is very thin in the middle.
# place-street-alley | ask | w-8 p3 m5 | m-4
! Our little one is afraid of the dark. May it sleep in your hall? The fire must burn wood all night. |  |
~ Our little alley is still afraid. It hugged your guard! May it sleep here? The fire burns a lot of wood.
> no 0 | w-5 | The little alley cannot sleep in the dark. Its whole street burns wood all night.
# place-street-tour | tempt | g70 p-6 | p3 m-1
! May I travel round the world? I pay you ten years of rent today. My people come with me, of course. |  |
> no 0 | - | Crooked Lane came home. It smells of sun, and new people live in it.
# place-mayor | ask | b-6 p3 | m-2
! May the people vote for a mayor? The cake must come from you. | I promise to win! And I promise a promise! |
> no 0 | w-5 | There is no vote. Baldwin talks to the town wall. It leans away and needs new wood.
# place-mayor-goose | both | g-30 m4 | g20 m-2
! Her name is Madam Honkington. A mayor lives in my hotel for free, so you must pay. May she try? |  |
> no 0 | - | Madam Honkington pays for her own room. She is cross. Eighty geese are painting signs.
# place-mayor-march | ask | b-5 p3 | p-3
! HONK! (Eighty hungry geese are here, and half the town. May she try now? The geese want bread, too.) |  |
> no 0 | - | The geese are packing their bags. Some people of the town are packing, too.
# place-mayor-vote | trap | g-40 m-1 | m2
! I got one vote. MINE! Shall we count again? You must pay the counters. The people are tired of it. | Now I have none! I must have changed my mind. |
> no 2 | g16 | You did not count the votes again. The goose is mayor and has not spent one coin. No mayor ever did that.
> yes 0 | - | They counted again. Baldwin has no vote now, and the goose is mayor.
> no 0 | - | The goose is mayor now. She has a long neck and no plans.
# place-mayor-desk | trap | b-7 m1 | m-1
! Honk! (Her first law: you give free bread to everybody with a beak. A paper beak is fine, too. Will you sign?) |  |
> yes 2 | b-7 | You gave free bread to everybody with a beak. Now even the tax man wears a paper beak. He came four times.
> no 0 | b5 | The king did not sign the law. The goose sits on it like an egg.
# place-mayor-chain | ask | w-10 p4 m3 | m-3
! Honk! (But from her chair she cannot see the pond. May she have a wide balcony? It needs good wood.) |  |
~ Honk! (She has no balcony, so she stands on a barrel. It rolls! May she have a balcony of good wood now?)
> yes 3 | g30 | You built a balcony for the goose mayor. People pay to stand under it. The first row gets an umbrella.
> no 0 | b-5 | The barrel rolled off with the goose mayor on top. It went through the bakery. Honk.
# place-mayor-eggs | both | b-9 p3 m4 | g50 m-1
! Honk! (Now she has five hungry goslings! May they govern, and eat your bread? If not, they catch thieves.) |  |
> no 0 | - | The five goslings catch thieves now. They are yellow and very soft. Nobody runs away.
# place-mayor-south | both | b-9 p4 m1 | g50 p-5
! They are walking south, and many people go with them! They paid me. Shall I call them back for supper? |  | Then they go. They wrote a card! "It is warm. HONK."
> no 5 | g30 m1 | You let the geese go south. They sent a card with coins in it. It says "Honk", and "Thank you".
> yes 0 | - | The geese are back. They had walked as far as the bakery.
> no 0 | - | The geese live in the south now. Some of our people do, too. They all say honk.
# place-day | ask | b-4 p2 | p-1
! It is a hungry little day, and no week wants it. May it live here with you and eat your bread? |  | Then I put it at the gate, with a small blanket.
> yes 0 | - | The small day sits in the hall. Nobody knows what date it is.
# place-day-door | ask | w-4 m2 | m-2
! It rains on me out there. May I sit by your fire? It only takes a little more wood. |  |
> no 1 | b-5 | You gave the small day no fire. It walked past the bakery in the rain. Now all fresh bread is from yesterday.
> yes 0 | - | The small day sits by the fire. Its feet are dry now, and its sun came up a bit.
> no 0 | - | The small day walked away into the town. It looked back once.
# place-day-lost | both | g30 m-2 | g-30 m3
! Where it goes, it is Sunday for ten minutes. Nobody works, and all the children swim! Shall we catch it? | I have it! It was hiding behind the evening. | Then look twice in the morning, please. It may be Sunday.
> yes 0 | - | Edith caught the small day with a bun and a bell. Everybody works again.
> no 0 | - | Nobody caught the small day. Now it is Sunday here and there, and nobody can say when.
# place-day-name | both | b-5 g-20 m4 | b3 m-1
! People only call me "not today". May I be your second birthday? With a cake, and presents that you pay for? |  |
> yes 0 | - | The small day is the king's second birthday now. Nobody asks how old he is.
> no 0 | - | The small day calls itself "the day after that". It is shy.
# place-day-week | both | b5 m-2 | b-5 m1
! Now a week has eight days! We must eat on all of them, and we have no weekend. May I cut it out again? |  | Eight days! Then I need a wider wall for my calendar.
> no 4 | g30 | You kept the week of eight days. Everybody went to work on the last one by mistake. The shops earned a lot.
> yes 0 | - | The week has seven days again. People miss the small one.
# place-day-feast | ask | b-9 p3 m5 | m-3
! I can do morning, noon and a very long supper! May I come every year? You give the bread for all. |  |
~ I am the small day. I can do snow now, but only on cake! May I come every year? You give the bread for all.
> no 0 | b-5 | The small day practises noon, again and again. So everybody eats a third lunch.
> yes 0 | - | The small day comes every year now. It begins when somebody laughs.
# place-day-gift | both | g70 m-3 | g-30 m5
! Little King Hugo pays well for one more Saturday. If I stay, nobody here works. Shall I go to Hugo? | I will be the best Saturday he ever had! | You want ME? Then I am your day off! Lie down!
> yes 0 | - | The small day went to King Hugo. He has two Saturdays a week now and sent a snowball.
> no 0 | - | The small day stays. The king has a day off that nobody else can see.
`);

// ---- the machine and the oven, the goose at the opera, the two chairs
COURT_TEXTS.push(`
# feast-oven | ask | b-5 m2 | w-4
! He is in love with Ottilie, your oven! Shall I tell her? When she blushes, she burns the bread. |  | Then he goes on sighing. All my spoons fall off the wall.
> yes 0 | - | Now the oven knows that Gulp loves her. She blushed and burned forty rolls.
> no 0 | - | Nobody told the oven. Gulp sighs under the garden, and a fence fell down.
# feast-oven-walk | trap | w-8 | g-5 m1
! Clonk! (So he comes himself! He is as heavy as a house. The door is only thin wood. May he knock?) |  |
> yes 0 | - | The kitchen needs a new door. Gulp knocked on it.
> no 0 | - | Gulp stood in the rain and waved at the oven. Now somebody must oil him.
# feast-oven-answer | both | b-5 m3 | b4 m-1
! He sends me ROSES! Tin ones! May he visit me? I cannot bake while I blush, so there is less bread. |  |
> yes 0 | - | Gulp visits the oven tonight. She has polished her door.
> no 0 | - | Gulp may not visit the oven. She baked a loaf like a heart. She will not say for whom.
# feast-oven-letters | trap | g-5 m-3 | g30
! So she bakes love letters into the rolls! The guests cry, and then they buy three more. Shall I stop her? | I read one letter first. I had to sit down. On the butter. | Then the guests go on crying. The old count wants a second letter.
> yes 0 | - | There are no more letters in the rolls. Nobody buys three any more.
# feast-oven-date | ask | g-40 m3 | m-2
! Clonk! (She burned the soup, and he ate all the plates. May they have supper again? You pay for new plates.) |  |
> no 0 | b-4 | Gulp may not see the oven again. She sighs, and all the rolls come out flat.
> yes 0 | - | Gulp and the oven had supper again. There are no plates any more.
# feast-oven-cold | ask | w-4 b7 | b-7
! My fire is out, so there is no bread. A spider lives in my door! May I see Gulp again, and have some wood? |  | Then light me with a match. It is not the same.
> yes 0 | - | The oven saw Gulp, and she burns again. The spider moved to the cheese.
> no 0 | - | Somebody lit the oven with a match. She is sad, and there is less bread.
# feast-oven-pipe | ask | g-50 p3 m4 | m-4
! He wants to blow her kisses. May I build a copper pipe through your hall? You must pay for the copper. |  |
~ Gulp blows his kisses out of the window, and they hit people! Will you pay for the copper pipe now?
> yes 4 | w8 | You paid for the pipe of Gulp and the oven. His hot kisses heat the hall. We need less firewood.
> no 0 | w4 | Gulp blew a hot kiss to the kitchen and missed. It lit every stove in the lane.
# feast-oven-friends | both | b-6 m5 | w9 m-2
! Clonk. (She wants to be his friend and bake bread for him. If not, he chops wood, alone. May they be friends?) | CLONK! (He has never had a friend before.) |
> yes 0 | - | Gulp and the oven are good friends now. They sit together every evening.
> no 0 | - | Gulp chops wood, all alone. He ate eleven tin roses and feels a bit better.
# feast-opera | tempt | g60 m-2 | m1
! I want her for my opera! I pay well. But it is far from her pond and her friends. May I have her? |  |
> yes 2 | m-7 | You sent your goose to the opera. The pond is so quiet now. The frogs tell each other sad jokes.
> no 0 | g18 | The goose stays. Ottavio throws coins into her pond. The frogs give them to us.
> yes 0 | - | The goose went to the opera. She packed one feather.
# feast-opera-pond | gift | g20 | m-1
! Honk! (He throws roses and coins into the water, and he cries! May she sing for him, just once?) |  |
> no 2 | g12 | You did not let the goose sing at her pond. She ate so many roses that a perfume maker buys the water.
> no 0 | - | The goose did not sing. She ate forty of Ottavio's roses and smells wonderful.
# feast-opera-first | ask | w-9 p1 | p-1
! Now she wants a pond on my stage, with a wooden edge. Will you give me the wood for it? |  | Then she must sing in the bucket of the fire brigade.
> yes 3 | g40 | You gave the goose a pond at the opera. People pay double for the first row. They bring fishing rods.
# feast-opera-diva | both | g40 m-2 | g-20 p2
! I sang there alone for thirty years. With two stars we sell more tickets. Must I share my stage with a bird? | Good! But I stand in front. And I am very wide! | Ha! Then she may carry the end of my dress. With her beak.
> yes 0 | - | Donna Altissima and the goose share one stage. One of them is very wide.
> no 0 | - | The goose carried Donna Altissima's dress. She chewed it, and the king paid for it.
# feast-opera-strike | ask | b-5 m2 | w-4
! Honk! (Now she will not sing at the opera. May the two eat a big cake together and be friends?) |  |
> no 0 | - | There was no cake and no peace. The goose sang so loudly that two windows broke.
# feast-opera-voice | gift | g30 | m-2
! It flew over the pond, and the goose sings with it! I will pay you. Will you ask her to give it back? | "Honk." No, that is hers. We must have mixed them up! |
> no 0 | w-4 | Donna Altissima had no voice, so she danced. Then the stage broke.
> yes 0 | - | Donna Altissima says honk now. She has never been better.
# feast-opera-duet | ask | b-10 p2 m6 | m-3
! Tonight they sing a love song about BREAD! May they sing it here first? Everybody will want a slice of yours. |  | Then they sing on the stairs. Please step over them.
~ They practise in my kitchen, and I have no cups left! May they sing here? Everybody will want bread.
> no 0 | b-5 | They sang about bread on the stairs. Everybody got hungry and ran to the pantry.
> yes 0 | - | Donna Altissima and the goose sang about bread. The whole hall cried into its bun.
# feast-opera-home | both | g-30 p5 | g60 p-3
! Honk. (All pay to hear her, but nobody brings her a crust. You must pay the opera. May she come home?) |  | Honk. (One more year. But now with bread.)
> yes 0 | - | The goose is home. She jumped into the pond with all her jewels on.
> no 0 | - | The goose sings on at the opera. Everybody must bring her a crust now.
# feast-chairs | both | g20 m-2 | g-30 p3
! When they stand side by side, little chairs come! You must pay for all of them. Shall I put the two apart? |  | Then count your chairs tomorrow. And the day after.
> yes 0 | - | The two chairs stand far apart now. One of them creaks.
> no 0 | - | The two chairs stand together. There were eight chairs at supper. Now there are nine.
# feast-chairs-door | risk | m1 | m-1
! I can see only one of her legs! May I move one step every night? Nobody will fall over me. I hope. |  |
> yes 2 60% | b6 | You let Theobald the chair walk at night. He scared the mice in the pantry. They all moved out!
> yes 2 40% | g-40 | You let Theobald the chair walk at night. The guard fell over him and broke the good plates.
> no 1 55% | g15 | You did not let Theobald the chair walk. He creaked all night. A thief heard it and ran without his bag!
> no 1 45% | w-3 | You did not let Theobald the chair walk. He creaked so sadly all night that one of his legs came off.
> no 0 | - | The two chairs creak at each other all night. It rhymes.
# feast-chairs-night | trap | g-5 m-3 | m2
! I found him in the moonlight with Cordula, the soft chair. They held arms! Shall I pay for a cell and a lock? | They are in the cell now. Side by side. Oh. OH! | Then I gave them a candle and looked at the wall.
> no 0 | g-14 | The guard looked at the wall for an hour. Behind him somebody borrowed the silver.
> yes 0 | - | The two chairs are in prison, side by side. That was not a clever idea.
# feast-chairs-first | ask | b-4 p2 | b-3
! He is a stool with three legs. He has no manners, and he is always hungry. May he have supper with you? |  |
> yes 0 | - | The little stool held the salt at supper. He was so proud that he shook all night.
> no 0 | - | The little stool lives under the table with the dog. They steal their supper together.
# feast-chairs-many | ask | w-9 | b-5
! They ran over my foot, and next they run through the soup! May I build a fence? I need wood for it. |  | Then mind your feet. And the soup.
> yes 3 | g40 | You built a fence for the forty stools. Number six fell over it. All had bet on him, and you got the coins.
> yes 0 | - | The forty stools jump over the new fence. People bet on number six.
> no 0 | - | The forty stools ran through the kitchen. The soup and the bread are gone.
# feast-chairs-school | both | g-30 m3 | w5 m-2
! They must learn to stand still. Will you pay for a school with a bell? If not, they go and carry wood. |  |
> yes 0 | - | The forty stools go to school. They stood still for a minute, and their mother cried.
> no 0 | - | The forty stools carry wood in the forest. They want to stand still like the trees.
# feast-chairs-party | both | b-6 p3 | b3 p-1
! They dance so well, and they eat ALL my cake! May I keep them for a while? You send the cake, dear. |  | Then they go home, dear. One is hiding under my hat.
> no 0 | - | The stools must go home. One of them still sits under Auntie Plum's hat. It giggles.
# feast-chairs-last | ask | w-8 p2 m5 | m-4
! Only the smallest is still here. May he live with you? He is growing, so he needs wood for new legs. |  |
~ The smallest stool stands at your door and says "sit down". May he live with you? He needs wood for new legs.
> no 0 | w-5 | The smallest stool did not want to go. He held on to your door. The door went, too.
# feast-chairs-wild | both | b-7 p5 | w12 m-3
! They eat moss there, and they leave dry wood at our door. Their mother cries. Shall I call them with cake? | Forty went out, and one came back. He was hungry. |
> yes 0 | - | One stool came home, and some forest people came with him.
> no 0 | - | The stools stay in the forest and leave us wood. In the evening one hears clop, clop.
`);

// ---- the promises of the kitchen, the forest and the inn
COURT_TEXTS.push(`
# errand-rolls | ask | b-3 m1 | b-2
! My mother is ninety and wants warm rolls. Will you catch them yourself? You give the dough, dear. |  | Then she gets soup again. She calls it wet bread.
~ My mother is ninety-one now, dear, and still wants her warm rolls. Will you catch them? You give the dough.
> no 0 | - | Auntie Plum's mother got wet bread instead. Auntie Plum took some of ours for it.
# errand-rolls-thanks | tempt | g40 m-3 | m1
! She is ninety, and she sends you her egg money. It is all she has. Will you take it? |  |
> no 0 | g14 | Auntie Plum's mother bought red dancing shoes. Now the whole town wants a pair.
> yes 0 | - | The king took the egg money of a lady of ninety. People talk about it.
# errand-golden | ask | b-4 p2 | p-1
! Only a golden roll is as bright as my lamp. It hides in ordinary dough. Will you catch one for me? |  | Then I do my tricks in the dark. Nobody claps there.
~ My tent is still dark. I pulled out a pear and not a lamp! Will you give me dough and catch a golden roll?
> no 0 | - | Luna made a man vanish in the dark. Now she cannot find him.
# errand-golden-thanks | trap | g-50 | -
! I found my magic hat again. You put gold in, and more gold comes out! Shall we try it with your gold? | Count it twice. I am a magician, after all. |
? g50 m1 | m1
> yes 1 | m-2 | You put your gold into Luna's magic hat. Only a pigeon came out. It looked very well fed.
> no 0 | g15 | Luna used her own purse for the trick. It came out again, from the king's left sleeve.
> yes 0 | - | The king's gold went into Luna's hat. She says that the trick needs a little time.
# errand-clean | ask | b-4 w-2 p3 | p-3
! Everybody coughs from burnt rolls! Will you fill a basket with good ones? It takes dough and some firewood. |  |
~ They all still cough, like a choir! Will you fill a basket with no burnt rolls? I need dough and firewood.
> no 0 | - | Amara cooked cough syrup in a bathtub. Some people smelled it and moved away.
# errand-clean-thanks | gift | g20 b3 | m1
! The people want to thank you. May they send you a present? |  |
> no 0 | w-3 | The whole village cheered for the king. It was so loud that the town gate fell down.
# errand-round | ask | b-5 p2 | w-4
! So all their rolls must come at once. Will you catch them in one round? You give the dough. |  |
~ We were so hungry that we ate our table! Will you catch rolls for all of us in one round? You give the dough.
> no 0 | - | The Vikings ate a table. It was the king's table. It was a bit dry, they say.
# errand-round-thanks | tempt | g60 | m2
! Will you take our gold as thanks? It is from a bakery. The baker was asleep. | Put it away quickly! It still smells of buns. |
> yes 3 | g-60 m-7 | You took the Vikings' gold. The baker came to fetch it. He had a rolling pin and a good memory.
> no 0 | w4 | The Vikings bought a new table. We got our old one back, with only small bites.
# errand-row | both | b-4 m2 | b2 m-1
! I caught nine in a row, and then the cat came. Can you catch ten in a row? It takes a lot of dough. |  |
~ I caught nine again, and the cat came again! Can you catch ten rolls in a row? It takes a lot of dough.
> no 0 | - | The record of the cook is still nine rolls. We eat them for supper.
# errand-row-thanks | gift | g30 b3 | m1
! I have a prize for the best hands in the kitchen. May I give it to you? |  |
> no 0 | b-3 | The cat got the prize for good hands. He tried them out on the cheese at once.
# errand-bear | ask | b-8 m3 | m-1
! He will wake up hungry! Will you catch a mountain of rolls for him? It takes a lot of dough. |  |
~ The bear woke up and licked my mill! Will you catch a mountain of rolls for him? It takes a lot of dough.
> no 2 | b-8 m-1 | You caught no rolls for Tilda's bear. He ate all her flour, sack after sack. He is a white bear now.
# errand-bear-thanks | both | g60 m-3 | b-3 m3
! He earned good money. Shall you and I take a part of it? He looks at the coins and thinks of honey. |  |
> yes 0 | - | The king took a part of the bear's wages. The bear got only a little honey.
> no 0 | - | The bear bought all the honey in town. Now everybody eats bread without it.
# errand-fence | ask | w-5 p2 | b-4
! Now they can walk away. Will you chop wood for a new fence? |  | Then I tell them to stay. They never listen.
~ I have no fence! My sheep sit in the inn and play cards. Will you chop wood for a new one?
> no 0 | - | The sheep have no fence, and they did not stay. They are eating the king's wheat.
# errand-fence-thanks | gift | g20 | -
! Nobody has eaten it yet! Will you take some of my wool money as thanks? |  |
> no 0 | g-8 | The sheep chewed on the tax man's new hat. We had to pay for it.
# errand-swings | trap | w-2 m1 | -
! My sword hits only doors, Your Majesty. Will you show me three perfect swings with the axe? We need some wood. |  | Then I go on fighting doors.
~ I beat a door, but a gate beat me! Will you show me three perfect swings with the axe? We need some wood.
> yes 2 | w-9 | You showed Sir Edgar how to swing. He practised at home. He has no doors left, and half a table.
> no 0 | w-4 | On his way out Sir Edgar beat the pantry door. It was a good door.
# errand-swings-thanks | tempt | g40 | g-5 m2
! There were coins in his straw. Now nobody keeps the crows away from the field. Shall we share the coins? |  |
> yes 3 | b-14 | You took the scarecrow's coins. Now four hundred crows eat in the field. They said thank you.
> no 0 | - | The scarecrow got a new hat from Sir Edgar. The crows are jealous.
# errand-masts | ask | w-8 p3 | g-30
! I need five masts for a new ship. Will you cut down five trees for me? You also give some of your wood. |  |
~ We used a broom as a mast, and we sail in circles! Will you cut five trees for me, and give some wood, too?
> no 0 | - | The sailors held up the sails with their hands. So the king's silk fell into the sea.
# errand-masts-thanks | both | g40 m-2 | g-20 m2
! The captain paid me well. Do you want half? If not, I buy paint for the sail. You pay the painter. | I kept one coin. It rolled under the ship. |
> no 4 | g20 | You let Tess paint your face on the sail. The ship was first in every harbour and sent you a purse.
> no 0 | - | The king paid the painter. The ship has his face on its sail. It smiles.
# errand-marks | risk | b-3 | w-2
! Now they want to see you chop. Can you hit the green eight times in a row? They want bread to watch. |  |
~ The squirrels judged my dancing. I came last! Can you hit the green eight times in a row? They want bread.
> yes 2 60% | w7 m1 | You chopped wood for the squirrels to watch. They liked it! They showed Hazel a pile of lost logs.
> yes 2 40% | m-3 | You chopped wood for the squirrels to watch. They gave your trousers a one out of ten. How rude!
> no 0 | - | Hazel danced on the wood pile for the squirrels. Some of it rolled into the brook.
# errand-marks-thanks | tempt | b10 | m1
! Your prize is a sack with all their nuts for the winter. It is all they have. Will you take it? |  |
> yes 4 | b-8 m-7 | You took all the squirrels' nuts. Now they stand at every door, with very small bowls.
> no 3 | b5 | You did not take the squirrels' prize. They throw the nuts at each other. We pick up the rest.
# errand-chimneys | ask | w-10 p3 m2 | p-3
! A whole street has no fire. Will you chop a mountain of wood for the poor people there? |  | Then everybody wears a nose warmer. Or two.
~ It is so cold that a snowman moved into my street! Will you chop a mountain of wood for the people there?
> no 0 | - | One family had no wood for its fire. It moved to a warmer town.
# errand-chimneys-thanks | tempt | g70 m-4 | p2 m2
! The people there are poor. But they put their last coins into a hat for you. Will you take them? |  |
> yes 3 | p-3 | You took the last coins of the forty families. Two of them had no money for food and left.
# errand-plank | ask | w-4 p1 | p-2
! Mine is so crooked that they fall off too early! Will you cut a new one with ten perfect swings? Bring wood. |  |
~ A sailor rolled off my crooked plank into the cake! Will you cut me a new one with ten swings? Bring wood.
> no 0 | - | The pirates jumped off the ship like beginners. Two swam to the wrong ship and stayed.
# errand-plank-thanks | risk | g30 | m-1
! So I want to share our treasure chest with you. It is honest gold! Mostly. Will you take half? | Half for you! If a count asks, you found it. |
> yes 3 50% | g30 m1 | You took half of the pirates' treasure. The chest had a secret floor, with more gold and a parrot!
> yes 3 50% | g-70 m-2 | You took half of the pirates' treasure. It was stolen from a count! You had to pay it all back.
> no 3 50% | g18 | You did not take the pirates' treasure. They put it on an island. The sea brought us some of the gold!
> no 3 50% | g-12 | You did not take the pirates' treasure. A count went to get it. We must pay for his boat and wet boots.
> no 0 | - | Scarlet rowed the treasure chest back to its island.
# errand-cards | ask | g-30 m2 | m-1
! Will you come and find all six pairs at my inn? You must pay for the best table. |  |
~ My guests watched the soup for three days. It won! Will you come and find six pairs? You pay for the table.
> no 0 | g14 | The guests watched the soup until midnight. They got hungry, and the inn sold it all.
# errand-cards-thanks | both | g40 m-2 | b-6 p3
! Would you like the money? If not, everybody gets free soup. You give the bread. |  |
> no 0 | - | There is free soup at the inn. The line goes around the pond.
# errand-faces | both | g-20 p2 | g10 m-1
! I want to learn it from you. Can you find all the card pairs in 13 turns? You must buy the cards. |  |
~ I called the bishop Margaret! Teach me! Can you find all pairs in 13 turns? You must buy the cards.
> no 0 | - | Oswin called everybody Margaret. A real Margaret was happy and paid her late fees.
# errand-faces-thanks | gift | g30 | m1
! I am so happy, Mister... King? May the library give you some money as thanks? |  |
> no 0 | g-8 | Oswin thanked a coat stand and shook its hand. Then he took the king's coat home.
# errand-camel | risk | g-20 | m-1
! She found all the pairs in ten turns! Can you do that, too? You must pay for the game. |  |
~ Yasmin, my camel, plays with closed eyes now! Can you find all pairs in ten turns, too? You pay for the game.
> yes 2 60% | g40 | You played cards like the camel. Now everybody comes to the inn to see you play. The inn pays you!
> yes 2 40% | g-30 m-1 | You played cards like the camel. She practised at night and beat you. All our bets were lost.
> no 2 50% | g15 | You did not play against the camel. She is famous now! People pay to see her at our inn.
> no 2 50% | b-4 | You did not play against the camel. She said that she had won. She ate a feast at the bakery.
# errand-camel-thanks | both | g70 m-4 | b-3 m3
! You may have her prize money. She wanted to buy a scarf and a big lunch with it. Will you take it? |  |
> yes 0 | - | The king took Yasmin's prize money. She is still bowing. She will be up by Friday.
> no 0 | - | Yasmin the camel wears a new scarf. She ate a big lunch here and thinks of the king.
# errand-ball | ask | g-30 m3 | m-2
! Will you help me to find twenty pairs for the next ball? You must pay for the music. |  |
~ I danced with an umbrella. It stepped on my foot! Will you find twenty pairs for my ball and pay the music?
> no 0 | g14 | The princess danced with an umbrella. An old count saw it, and he pays for lessons.
# errand-ball-thanks | tempt | g50 | m2
! May I thank you with my pocket money? Please be quick. Father counts it on Fridays. | Put it away quickly! Today is Thursday. |
> yes 1 | g-80 m-6 | You took the pocket money of Princess Cordelia. Her father counted it on Friday. Then he counted ours.
> no 2 | b5 | You did not take the princess's pocket money. Her father counted it. He was so happy that he sent cake.
`);

// ---- the promises of the harbour, the hall and the castle
COURT_TEXTS.push(`
# errand-cats | ask | b-4 m2 | b-4
! They want four fish, and the king himself must catch them! Will you go fishing? You give bread as bait. |  |
~ My cats wrote you a letter, with very sharp pens. Will you catch their four fish? You give bread as bait.
> no 0 | - | The four cats got no fish. So they went into our pantry.
# errand-cats-thanks | gift | g30 | m1
! The cats want to pay you, Your Majesty. Will you take their money? |  |
> no 2 | g-8 | You took no money from the four cats. They sleep on your letters now. One letter was a bill, and it is late.
# errand-boot | risk | b-2 | m-1
! Only slow hands can catch it. Will you fish for my boot? It bites only on bread. |  |
~ I have hopped to the castle on one boot. Twice! Will you fish for the other one? It bites only on bread.
> yes 2 60% | b7 | You fished for Old Nemo's boot. In the end he found a net full of fish. We have a lot to eat!
> yes 2 40% | w-6 | You fished for Old Nemo's boot. He hopped along the pier on one leg, and many boards broke.
> no 2 50% | g12 | You did not fish for Old Nemo's boot. He hops on one leg. Children come to see it, and parents buy fish.
> no 2 50% | b-3 | You did not fish for Old Nemo's boot. He hopped home on one leg and lost our fish on the way.
# errand-boot-thanks | both | g30 m-2 | w-4 m2
! He pays me rent. Shall we share the money? If not, I build him a chimney with your wood. | The crab pays on time. My cousin never does. |
> yes 0 | - | A crab pays rent for a boot. The king gets half.
> no 0 | - | The crab's boot has a chimney now. It smokes a little.
# errand-cod | trap | b-4 | -
! It tastes of FISH! I need two huge cod for it. Will you catch them? You give bread as bait. |  |
~ I made ice cream from a boot. Nobody came back! Will you catch two huge cod for me? You give bread as bait.
> yes 2 | m-4 | You helped Marcel to make cod ice cream. Everybody got a free spoon. Then the whole square brushed its teeth.
> no 0 | g15 | Marcel sold only vanilla. The seals bought most of it, with sad faces.
# errand-cod-thanks | both | g50 p-3 | g-20 p2
! Now the seals are poor, and I am rich! Will you take your part of the money? |  | Then the seals pay only half from today. You pay the rest!
> yes 0 | - | The king took his part. The seals have no money left, and some people left with them.
> no 0 | - | Ice cream is half price for seals today. They all came twice, and the king paid.
# errand-fleet | ask | w-9 m4 | g-30
! Will you build three ships, one for each of us? We need wood to begin. |  |
~ We three captains argued in the bathtub, and it sank! Will you build us three ships? We need wood to begin.
> no 0 | - | A rich merchant came to the harbour. All three captains were in the bath, so he left.
# errand-fleet-thanks | gift | b6 g10 | m1
! My crew wants to thank you with fish and a few coins. Will you take them? |  | Then I give your name to a wave. A big one!
> no 0 | w-3 | A big wave has the king's name now. It is proud, and it broke a bit of the pier.
# errand-counting | risk | g-10 | g-5
! Will your ships bring home some gold, so that it can count? You must pay for its oil first. |  |
~ My machine counted all the stairs and cried. Will your ships bring gold to count? You pay for its oil first.
> yes 2 60% | g50 m1 | You got gold for Ada's counting machine. It found one purse more. You were sitting on it!
> yes 2 40% | g-40 | You got gold for Ada's counting machine. It was hungry and ate some of the coins.
> no 0 | - | The machine counted eleven toes on Ada. The king paid a doctor. He found ten.
# errand-counting-thanks | tempt | g50 | m2
! It earned its first wages and wants to buy oil with them. Will you take the money? |  |
> yes 3 | g-50 m-7 | You took the money for the machine's oil. Now it is stuck at "one", and all our bills are wrong.
> no 3 | g16 | You left the machine its money for oil. It runs so well! It found gold in the corners of your chest.
> yes 0 | - | The machine counts the royal gold and hums. It is a bit dry.
> no 0 | - | The machine keeps its wages. It counts them again and again. Good night.
# errand-honest | risk | p1 | p-1
! I have never seen honest gold! Will your ships bring some home? I want to watch and learn. |  | Then I go on with the other kind of gold. Arrr.
~ I was honest for a week, and it itches! Will your ships bring home some honest gold? I want to learn.
> yes 3 60% | g40 | You showed Scarlet the Pirate honest gold. A thief saw her there and gave everything back!
> yes 3 40% | g-50 m-1 | You showed Scarlet the Pirate honest gold. She learned nothing. She went home with your spoons.
> no 0 | - | A young man wants to be a pirate, too. He left the town and carries Scarlet's shovel.
# errand-honest-thanks | gift | g50 | m2
! This chest is honest work! May I give you half of it, Your Majesty? |  |
> no 0 | b-3 | The pirate sells more lemonade at the gate. She used all our lemon cakes for it.
# errand-lanterns | risk | w-4 | g-10
! Will you hold a festival on the sea and use them all? You give the wood for the rafts. |  |
~ I tried to sell my 900 lanterns as hats. It rained! Will you hold a sea festival? You give wood for the rafts.
> yes 2 60% | g50 | You gave Marla wood for the lantern feast on the sea. She sells the best places, and you get gold!
> yes 2 40% | w-7 m-1 | You gave Marla wood for the lantern feast on the sea. She tried a lantern, and her shed burnt down.
> no 0 | - | Marla sells the lanterns as paper hats. The king had to buy the first one.
# errand-lanterns-thanks | tempt | g70 | m1
! Then I sold the empty sky, to two different men! Will you take your share, partner? |  | No? I will frame this moment. And sell the frame.
> yes 3 | g-80 m-9 | You took a share when Marla sold the sky twice. Both men want their money back, and one wants the moon.
> no 3 | g16 | The man who bought Marla's empty sky is happy with it. He rents out the clouds, and pays tax for them.
# errand-letters | ask | w-4 p2 | p-1
! Will you find these twenty for our town? Then I can bring the letters. Their new doors need wood. |  |
~ The twenty letters are sad in my bag. One has cried! Will you find the new people now? Their doors need wood.
> no 0 | - | Calla read the letters aloud at the well. A man heard his aunt's and moved to her.
# errand-letters-thanks | tempt | g50 p-4 | p3
! They are poor. They have a table and a few coins, no more. They want to thank you. Will you take the coins? |  |
> yes 0 | - | The king took the last coins of the new people. Some of them moved on.
> no 0 | - | A whole street waved at the king. He waved for an hour, and more people came to look.
# errand-heavy | both | b-5 m2 | b2 m-1
! Today I lifted your wood store. Too light! Will you put more wood into it? I need a big breakfast and wait. |  |
~ I lifted your wood store with my left ear! Will you make it heavier? I need a big breakfast and wait.
> no 0 | - | Hector lifted the wood store twice. He forgot his second breakfast, so we ate it.
# errand-heavy-thanks | both | g60 m-4 | b-4 p2
! Will you take half of the coins? If not, I buy eggs. I eat them with your bread. |  |
> no 0 | - | Hector had nine eggs for breakfast, with a lot of our bread. Then he had lunch.
# errand-echo | ask | b-5 m2 | b-3
! It is so rude! An echo lives only in empty rooms. Will you fill the pantry with bread? |  |
~ The echo in the pantry called me a dumpling! Will you fill the pantry with bread, so that it goes away?
> no 0 | - | The cook threw a bun at the echo. It said "bun?", so he threw another one.
# errand-echo-thanks | risk | b5 | -
! It left a bag here. Something moves in it! Do you want the bag? | The echo left politely. Politely... politely... | Then I keep it for him. He may come back... back...
> yes 2 50% | b5 m1 | You took the echo's bag. There was a whole cheese in it! The cheese says nothing.
> yes 2 50% | b-5 m-4 | You took the echo's bag. Another echo was in it! Now the hall says everything twice. Twice.
> no 2 50% | g12 | You did not take the echo's bag. The echo came back for it and paid the cook. It paid twice!
> no 2 50% | b-4 | You did not take the echo's bag. Something hungry was in it. It ate the cook's cheese.
# errand-noes | both | g-20 m2 | g20 m-1
! Can you say no three times in a row? I will teach you, but you must pay for the lesson. |  |
~ My cats say that your face looks like a yes! Can you say no three times in a row? You pay for the lesson.
> no 0 | - | A salesman heard the king say no. He put his bill back into his pocket.
# errand-noes-thanks | trap | g20 m-4 | m3
! Here comes the last test. I have a very nice gift for you. Will you take it? |  |
? g20 m2 | m-2
> no 2 | b5 | You did not take the gift. Now the cats call you one of them. They gave you their best mouse.
> yes 0 | - | The king said no three times. Then he said yes, and the cats walked out.
> no 0 | - | Four times no! The cats say that the king is one of them now.
# errand-patience | both | g-20 m2 | g20 m-2
! I am writing a book about patience. Will you listen to ten visitors while I write? You must buy the paper. |  |
~ My book about patience had one page, and I lost it! Will you listen to ten visitors? You must buy the paper.
> no 0 | - | The book has only one page. The whole town bought it, to read in the queue.
# errand-patience-thanks | tempt | g30 m-3 | m2
! I bought them myself, with my last money. Will you take your part of it? | I bought one copy. I also bought the other one. |
> no 3 | g15 | You took no money for the book about patience. Oswin printed more. People queue for it and pay you a share.
> yes 0 | - | Now the king is in a book. He is on page nine, waiting. Oswin has no money for lunch.
# errand-sleep | both | g-30 m3 | g20 m-2
! You are so tired. Will you sleep for three nights? You must buy good pillows. |  |
~ You said "good night" to the spoon again! Will you sleep for three nights now? You must buy good pillows.
> no 0 | - | The king drank tea that tastes of socks. Nobody could sleep, so all worked at night.
# errand-sleep-thanks | gift | b5 | -
! I baked a sleeping cake for you. Will you take it? | Put it under your pillow. But do not sleep too hard. |
> no 0 | b-3 | The king took a nap. The court walked on tiptoe, straight to his supper.
# errand-seat | ask | w-6 m3 | m-1
! It needs a rest from you. Will you sit on something else for a while? A stool takes some wood. |  |
~ The throne only creaks now. It is cross! Will you sit on something else? A stool takes some wood.
> no 0 | w-4 | The throne was so tired that it sat down. It needed a new leg.
# errand-seat-thanks | gift | g30 b1 | m1
! Many things fell into its cracks over the years. It wants to give them to you. Will you take them? |  |
> no 2 | g-8 | You let the throne keep the things in its cracks. Now it likes that. This morning it kept your ring, too.
# errand-four | both | b-5 m2 | b2 m-1
! I can be in four places at once! Can you visit four of your places, one each evening? Take bread for the way. |  |
~ One of me got lost at the harbour! Will you visit four places, one each evening? Take bread for the way.
> no 0 | - | All four Lunas were too sad to eat. Their suppers went back to the kitchen.
# errand-four-thanks | both | g40 m-2 | w-4 m2
! We have a prize for you, from all four of me. Will you take it? If not, we fight over it with your chairs. |  |
> no 0 | - | The four Lunas fought over the prize. Some of our chairs flew.
# errand-onions | ask | w-3 m1 | b-4
! Will you go down and dig them out? The hole needs some wood, or it falls in. |  | Then the soup has no onions, and nobody cries. Soup must make you cry!
~ The three onions are still in the cellar. I hear them giggle! Will you dig them out? The hole needs wood.
> no 0 | - | Nobody cried over the soup without onions. Nobody liked it, and it went to the pigs.
# errand-onions-thanks | both | b8 m-2 | g20 m-1
! Will you take a big pot of it? If not, I send the soup to a fair. It may win a prize. |  |
> no 0 | - | The onion soup went to the fair and won a prize. The cook cried.
# errand-deeper | risk | w-3 | m-1
! Will you go down four floors in the mine and get it? The ladder needs some wood. |  |
~ My lamp down there blinks at me every evening! Will you go down four floors and get it? The ladder needs wood.
> yes 3 60% | g50 | You went down the mine for Digby's lamp. Its light fell on gold in the wall!
> yes 3 40% | w-7 | You went down the mine for Digby's lamp. The long ladder broke. Nobody was hurt.
> no 3 55% | g15 | You did not go down the mine for Digby's lamp. It still shines there, on gold! The miners got some out.
> no 3 45% | w-4 | You did not go down the mine for Digby's lamp. He wanted to see it and broke the ladder. He is fine.
# errand-deeper-thanks | tempt | g60 | m1
! It also brought gold. Somebody down there was still counting it. Will you take the gold? |  | Then the lamp may buy some good oil.
> yes 3 | w-12 m-6 | You took the gold from the deep. Somebody knocked from below and wanted it back. Then the floor fell in.
> no 0 | g18 | The lamp got good oil. It shines round corners now, and it found some gold there.
# errand-thirsty | gift | b4 | b-2
! Will you water four plants for me? Then there is more to eat for all of us. |  |
~ The thirsty plants spit at me, Your Majesty! Will you water four of them for me?
> no 0 | - | No rain came, and nobody watered the plants. The salad went away to look for water.
# errand-thirsty-thanks | gift | b5 | m1
! The pumpkin has a present for you, something good to eat. Will you take it? |  |
> no 0 | w-3 | A pumpkin rolled home with its present. The garden gate was shut, and it did not stop.
# errand-tea | ask | b-4 p2 | p-1
! He needs tea from fresh plants. Will you harvest two plants for me? He also eats some of your bread with it. |  |
~ The dragon still sneezes, and now he lives next door! Will you harvest two plants for his tea, and give bread?
> no 2 | w-6 m-1 | The dragon got no tea from you, and he sneezed again. The curtains, a fence and an eyebrow are gone.
> no 0 | - | The dragon sneezed. A man without eyebrows moved to a cooler town.
# errand-tea-thanks | trap | b3 | m-1
! He baked you a loaf as thanks! It fell on my table, and now I have no table. Will you take a big bite? | It is bread. Or a stone. It is well done, anyway. |
? b6 m1 | m-1
> yes 2 | g-40 m-1 | You bit into the bread of the dragon. The bread won. The tooth doctor sent a bill.
> no 2 | w5 | Woody hit the bread that the dragon baked, and the bread won. Now he splits all our wood on it.
# errand-house | ask | w-10 p4 | p-1
! Will you open a new building for me on the square? We need a lot of wood to begin. |  |
~ I made a paper boat from my plan, and it sank! Will you open a new building? We need a lot of wood to begin.
> no 0 | - | Theodora built her house from paper. A man wanted to live in it, but it was too small.
# errand-house-thanks | risk | w7 | w-2 m1
! But a pile of big planks is left over. I do not know why. Do you want them back? |  | Then I build a second door. A house cannot have too many doors.
> yes 2 60% | g30 m1 | You took the planks from Theodora's new house. Now the wind makes music in it! People pay to listen.
> yes 2 40% | w-13 m-2 | You took the planks from Theodora's new house. It needed them! It fell down, and we must mend it.
# errand-shiny | both | g-20 p2 | g20 m-2
# errand-shiny-thanks | both | g30 m-1 | w-2 m2
# errand-drysandwich | ask | w-5 m2 | b-4
! Will you invent something that keeps a sandwich dry? You need wood to try it. | Take bread, and put something over it. That is all I know. |
~ My sandwich swam away on Sunday! Will you invent something that keeps it dry? You need wood to try it.
> no 0 | - | It rained on the whole picnic. The ducks got a big basket of wet bread.
# errand-drysandwich-thanks | risk | b4 | b-2 m1
! I have one of these bread umbrellas for you, too. But it is rather windy today. Will you take it? | Hold it up while you eat. With both hands! |
> yes 1 60% | m3 | You took Cordelia's bread umbrella. You walked under it in the rain. The ducks loved it!
> yes 1 40% | g-40 b-4 | You took Cordelia's bread umbrella. The wind took it, and your second crown, too. The ducks have both.
> no 0 | - | The ducks got the bread umbrella. They made it wet at once.
# errand-newideas | risk | w-5 | p-2
! I have no ideas left. Will you make three new things for me to look at? You need wood to begin. |  |
~ I asked my hammer for ideas. It said "bang"! Will you make three new things for me? You need wood to begin.
> yes 3 60% | g50 m2 | You made new things with Ada. She had an idea, too: a spoon with a lid. Everybody buys one!
> yes 3 40% | w-3 m-2 | You made new things with Ada. Ida's machine wanted to make some, too. Eight of them went bang.
> no 0 | - | Ada built a machine against machines. It began to hum, and the neighbours moved away.
# errand-newideas-thanks | both | g50 p-2 | g-10 m2
! I also sold my notes about your things. May I share the money with you? If not, I buy a bigger notebook. |  |
> yes 0 | - | Ada has ideas again, all night long. The neighbours moved out.
> no 0 | - | Ada bought a very big notebook. The king had to help her pay for it.
# errand-warmlumps | ask | w-4 b-2 m3 | b-3
! Will you make two warm lumps for their beds? You need bread and wood for them. |  |
~ I knitted socks for the sheep, and they ate them! Will you make two warm lumps? You need bread and wood.
> no 0 | - | Mira knits forty small socks. She has no time to make cheese this week.
# errand-warmlumps-thanks | gift | b5 | m1
! I made cheese for you. Will you take it? | It is a bit lumpy. I did that for you. | Then the sheep get it. Do not tell them who made it.
> no 0 | b-3 | The sheep ate their own cheese. They liked it, and ours was on the next shelf.
`);

// ---- the town square, what the king has found in the cellar, the guests who lodge elsewhere, and thanks for smaller things
COURT_TEXTS.push(`
# square-school | ask | g-20 p2 | p-1
! My pupils counted your gold, Your Majesty. They say that you have a few coins too many! May they keep them? |  |
> yes 4 | g30 | You gave the pupils some gold. They counted your chest again and found coins behind it.
> no 0 | - | One father heard about that lesson and packed. Taxes make him nervous.
> yes 0 | - | The children of the town can count very well now. They started with the king's gold.
# square-fountain | tempt | g60 m-1 | m2
! I fished there all night and caught nineteen wishes! The people would be sad. Do you want the coins? |  |
> yes 3 | m-9 | You took the coins from the fountain. Now nineteen wishes will not come true. One was about a pony.
> no 3 | g16 | You put the wishes back. One of them came true! Now everybody throws coins into the fountain.
> no 0 | - | The nineteen wishes are in the fountain again.
# square-bathhouse | ask | w-7 p3 | p-1
! They will not come out any more. May we burn some of your wood to keep the water hot? |  |
> no 0 | - | The bath got cold. One Viking found a hotter bath, three towns away.
# square-theatre | ask | w-8 | p-1
! But my tree is only paper. May I have real wood for it? |  |
> yes 3 | g60 | You gave Sebastian real wood for his tree. People come twice to cry at it. The theatre sent a full hat.
# square-windmill | ask | g-30 b9 | b-4
! May I catch the flour with your best curtains? Then we have more bread. You must buy new curtains. |  |
> no 0 | - | The flour flew away. It snowed on the whole town, and nobody was cold.
# square-library | tempt | g50 m-5 | m2
! The man who had it is ninety now, and he is poor. Shall I make him pay for all those years? | He counts slowly. He says it was a slow book, too. | How kind! He cried on page three.
> no 3 | g14 | The old man did not have to pay. So all the lost books came home. One had gold between its pages.
> yes 0 | - | An old man paid the library for eighty years, in small coins.
# square-observatory | ask | g-40 p3 | p-1
! May I put your star on the big map? The ink is made of gold, so you must pay for it. |  |
> no 0 | - | The star went to blink over the next town. One stargazer went after it.
# square-clinic | trap | g-30 m1 | m1
! They want to put a bandage on the town wall. You must pay for it, and it takes every bandage. May they? |  |
> yes 3 | m-3 | You let the nurses put all bandages on the town wall. A boy fell off it, and there was no bandage left.
> no 2 | g15 | A merchant fell off the town wall, right in front of the bored nurses. He paid well for every bandage in town.
# square-bandstand | risk | g-30 | m-1
! May I buy the band a second song? You must pay for it. |  |
> yes 2 60% | g30 m3 | You bought the band a second song. They play it backwards! People dance and throw coins.
> yes 2 40% | m-4 | You bought the band a second song. They played it at night and woke nine babies.
> no 1 50% | b4 | You did not buy the band a second song. They played the old one very loudly. The crows left our field!
> no 1 50% | w-3 | You did not buy the band a second song. They played the old one so loudly that the bandstand broke.
# square-shoes | ask | w-7 p1 | p-1
! May they meet at last? They want to dance, so I need wood for a dance floor. |  |
> yes 4 | g40 | People pay to see four hundred pairs of shoes dance. The socks have to wait outside.
> no 0 | - | The shoes did not meet. Rudolf's helper left in two right shoes. He walks in a circle.
> yes 0 | - | Four hundred pairs of shoes had a party at the museum. One guest stayed for good.
# square-clouds | both | w8 p-2 | g-20 p2
! May I leave it over your forest? The trees will grow, but every picnic will be wet. |  | Then you must buy it a bed. And a very big towel.
> no 0 | - | The king bought a bed for the small cloud. People move here to see it sleep.
> yes 0 | - | The small cloud rains on the forest. The trees grow, and some wet people left.
# square-geese | ask | g-40 m1 | g-20
! She asks WHOSE feathers they are! May I buy pillows of wool? You must pay for them. |  | Then I say that the feathers are from a cloud.
> yes 4 | g40 | The goose with the wool pillow slept for four days. She paid for eight.
> no 0 | - | The goose found out that her pillow was her aunt. She left, and she did not pay.
# cellar-beet | ask | w-6 m2 | m-1
! May I cook it in a soup for the whole street? It is old. It needs a long fire and a lot of wood. | You get the beet back. It only says hello to the soup. | Then I cook another beet. Nobody has heard of that one.
> yes 3 | g30 | You let the cook boil the first beet. People paid to lick the pot. Their tongues are still red.
> no 0 | b5 | The cook made soup from another beet. The street is full, but nobody talks about it.
# cellar-jam | risk | m1 | -
! It is very old, and it ticks a little. Shall I open it? |  |
> yes 2 60% | b12 m2 | You let Tilda open the old jam. It tastes of summer! The whole street has sticky fingers.
> yes 2 40% | w-7 m-2 | You let Tilda open the old jam. It went bang! The mill needs a new door, and the cat is pink.
> no 3 50% | g12 | You did not let Tilda open the old jam. It ticks so well that the clock man pays to listen to it!
> no 3 50% | b-4 | You did not let Tilda open the old jam. It went bang on the shelf. The other jam is gone, too.
# cellar-tooth | ask | g-20 | m-3
! He is a baby, and he is as tall as a tower. He wants a big coin for his tooth. Will you pay him? |  |
> yes 3 | w14 | You paid the very big baby for his tooth. He left you a whole tree at the gate, with its roots.
> no 0 | b-5 | The very big baby got no coin. He cried until the wheat field was under water.
> yes 0 | - | The very big baby has a coin now. Nobody dares to take it from him.
# cellar-boot | both | b9 m-2 | m2
! May I catch the fish in it? They are blind, so it is not quite fair. |  | You are right. I could never look at them again.
> no 0 | b4 | The blind fish are safe. Old Nemo went and caught some that could see him.
# cellar-fork | ask | g-20 | b-2
! May I take it over my field? It wants a singing teacher first, and you must pay the teacher. |  |
> yes 3 | b15 | The singing fork found four hundred potatoes. In the evening it was hoarse.
> yes 0 | - | The singing fork walks over the field. It takes lessons.
> no 0 | - | The fork hums alone in the cellar. The potatoes stay in the ground.
# cellar-nightcap | ask | g-30 m2 | w-7 m-2
! He sleeps, and he has cold ears. When he turns over, the houses shake! Will you buy wool for a new cap? |  | Then tell the town to hold on to its cups.
> yes 4 | w12 | You bought wool for the big sleeper under the town. His warm breath heats all the houses.
> no 0 | - | The big sleeper under the town turned over. Nine chimneys fell down.
# lodger-barry-storm | both | b7 w-4 | g40 p-2
! May I come home to the mill? You need wood for the fence. If not, I go to sea and push ships. | Fff! I have missed my mill. | Then I push ships. From behind, and gently.
> no 0 | - | Barry pushes our ships now. He always says excuse me. Two people sailed away with him.
# lodger-moira-stays | both | g-20 m3 | g40 m-3
! He sings to me, badly, and throws coins in! You get them. If I forgive him, they stop. Shall I forgive him? | He fell in! That was our hug. |
> yes 0 | - | King Duncan fell into Moira's water. Both of them laughed. You bought him a towel.
> no 0 | - | King Duncan sings at the moat every day. The coins are nice. The frogs moved away.
# errand-weed-thanks | trap | b3 | b-2 m1
! I have a present for you, a small seed. It grows VERY well. May I put it into your best field? | It is me! In small! It will be everywhere! |
? b3 m1 | b-2 m1
> yes 3 | b-12 m-1 | You put Herbert's seed into your best field. The new weed ate the lettuce, the peas and a hat.
# errand-sisters-thanks | ask | b-4 m3 | m-1
! May we all thank you at supper? You give the bread. Please do not eat any potatoes while we are there! |  | Then we only wink. It takes us all afternoon.
> no 0 | g14 | Seven potatoes winked at the king. A thief behind the curtain felt watched. He ran.
# errand-slide-thanks | tempt | g30 m-2 | m1
! Wheee! They slide on the cups all day! The smallest one found this coin and sleeps on it. Is it yours? | |
# errand-brothers-thanks | ask | b-5 p3 | p-1
! May they come to your table and say hello? They will eat bread. A lot of it. |  |
> no 0 | - | The two new lumps are shy. They hide behind each other, and one hid too far away.
# errand-secondsupper-thanks | trap | b4 | b-2
! I bit into each roll, just once. They are all good! Shall we give the rest to your noble guests? | They can see my teeth in every roll. That is my signature. |
> yes 1 | m-5 | You gave your guests the rolls that Bertrand had tasted. A duke found a tooth in one. It was not his.
# errand-rightglove-thanks | gift | w4 | m1
! They shook hands, and he did not let go. But now we can clap again! Shall we clap for you? |  |
> no 2 | b-3 | The bear misses the right glove. He came to the market and shook hands with every honey cake.
> yes 0 | - | Two gloves clapped for the king. It was very soft.
> no 0 | - | The two gloves are together again. They hold hands and are happy.
`);
