// What the chapters of the stories cost, first half. How a row is written stands at the top of weights.js.
// The first news and the next chapter are older than these rows, so the new words only add what is at stake.
COURT_TEXTS.push(`
# house-street | ask | w-13 p5 m1 | m-2
! Nine cousins moved in before the paint was dry! May I build them houses? That takes a lot of wood.
> no 3 | w-4 | The nine cousins sawed their bench into nine chairs. It was the king's bench.
# hen-egg | ask | w-11 g8 m1 | b-3 m-1
# hen-title | both | m3 b-6 | b3 m-2
! The whole village talks about Pip! May she be a duchess? A duchess eats only the good bread, of course.
# hen-gang | ask | b-10 m1 | b-6 m-2
# map-door | ask | w-10 m3 | m-2
# map-treasure | both | w-6 m6 p1 | g14 m-2
! Behind the door lay the gold of a forgotten king! Shall we share it with the village? I need wood for nine carts.
# map-sold | ask | g-9 m2 | m-1
> no 3 | g-5 | The king next door is still lost. Your guards looked for him, and now they want new boots.
# forest-boots | ask | g-9 m2 | b-5 m-1
! Since Woody was here, squirrels sleep in my boots! May we buy a hundred young trees? They stop the wind, too.
# forest-grown | tempt | w14 | m1
! Your young forest is thicker than my beard! Shall I thin it out? Only the big ones that stop the wind.
> yes 3 | m-6 b-4 | The wind came through the thin forest. It took forty shirts and a cake along.
# stranger | ask | b-4 m1 | m-2
# stranger-prince | gift | g9 m3 p2 | m-3
# stranger-envoy | ask | b-11 m1 | g-12
! My prince slept in the rain outside your gate! Fresh bread might help. If not, he may think of tolls.
# mira | ask | g-6 m1 | m-2
! Something big snores in the hills and my sheep can't sleep! Could your guards go? They ask for danger money.
# dragon-cold | ask | b-10 m3 | m-2
# dragon-smoke | ask | b-9 w-2 m1 | w-10
# dragon-gift | both | g14 | m4
! The dragon is well again! It left you its whole bed of gold and a sorry note. Will you take it?
> yes 3 | w-8 m-1 | The dragon sleeps without its gold bed now. It has a cold again, and we have one barn less.
> no 2 | g-4 | Mira hugged the dragon. She needs a new coat, new gloves and new eyebrows.
# tilda | ask | w-9 m2 | b-5 m-1
# mill-flour | both | b11 | m2
! The mill turns day and night, and nobody can sleep! Would you take the flour? Then I let it turn.
> yes 3 | m-4 | The mill never stops. The whole lane eats pancakes at three in the morning.
> no 2 | w-4 | The fat pigeons sat down on the market roof. All together. Now it is a market floor.
`);

COURT_TEXTS.push(`
# festival-guests | both | p4 b-8 | b3 m-1
! The festival was so lovely that thirty guests forgot to leave! May they stay? They have eaten all the cake.
# bakery-line | ask | g-9 b5 m1 | m-2
# song-tour | risk | w-5 m1 | m-1
! Everybody hums your song, all forty-two verses! May I have wood for a cart and sing it in every village?
> yes 3 60% | g9 p1 | Three villages paid Robin for the song. A fourth one paid him to stop.
> yes 3 40% | m-5 | The town hums Robin's song in its sleep. The dogs know the second voice.
# song-short | tempt | g6 | m-1
! I cut it to eleven verses! They all rhyme with 'crown'. May I sing it all week? You get half of my hat.
> yes 2 | m-5 | Nobody can stop rhyming. The baker says 'brown', the tailor says 'gown', the mayor lies down.
# harbour-plans | ask | w-13 p1 m3 | m-2 b-3
! We have a whole sea, Your Majesty, and not a single pier! May I build a harbour? I need a hill of wood.
# harbour-crane | ask | w-7 g-5 m3 | b-4 m-1
# harbour-light | ask | w-6 g-8 m4 | m-1
> no 4 | b-7 | Captain Jonas hit the rock that has your name. He said your name many times. The bread got wet.
# kitchen-door | ask | g-11 b3 m2 | m-2
! The old kitchen has been locked since your grandfather burned the soup. May I buy a stove and open it?
# forest-path | ask | g-11 w4 m2 | m-2
! The old forest path is lost under the ferns! May I pay ten men to clear it? You may swing the axe, too.
# inn-sign | ask | g-13 p3 m1 | p-1 m-1
! An empty house stands by the gate. May I buy beds and make it an inn? Guests often stay for good!
# scarlet-holes | ask | g-8 m3 | m-1
! About your garden... it has forty-one holes now. May I buy tulips for them? Tulips cost more than treasure.
> no 2 | g-4 | The tax man fell into hole thirty-two in the garden. He is out again. His bag is not.
# griselda-big | both | b-5 m3 | b12 w-4 m-2
! A tiny problem. One loaf will not stop growing. It ate the cellar door! May I shrink it, and our bread with it?
# pippa-fly | risk | g4 | m-1
! The toast machine can fly now! Nobody knows why. May I sell rides on it? It lands on its feet, most days.
> yes 2 60% | g8 m1 | A duke flew on the toast machine nine times. He paid well, and he smells of toast.
> yes 2 40% | w-8 m-2 | The toast machine landed in the school. Through the roof. It was the best lesson ever.
# olaf-knit | gift | g8 m1 | m-2
# luna-star | both | g6 m1 | g12 m-3
> yes 3 | g-4 | Some of the gold from the crown was chocolate. The treasurer found out when he sat on it.
# dugg-tunnel | ask | w-10 g9 m1 | b-4 m-1
# petunia-ball | risk | b-6 m2 | m-2
! My parents found me! May we hold the ball here? With hopping! They bring two hungry families. And heavy shoes.
> yes 2 60% | g6 p2 | A prince lost his heart at the hopping ball. He bought the house next to it.
> yes 2 40% | w-9 m-1 | Two royal families hopped at the ball. The floor is now in the cellar.
# calla-answer | both | w-7 b-5 p7 | p3 m-2
! All twenty families came! And each brought a cousin. Shall they build here? They need wood, and they are hungry.
`);

COURT_TEXTS.push(`
# saga-egg | both | b4 m-2 | m1 b-3
! My oldest sheep sits on a warm, spotted rock and gives no milk! Will you take the rock? She loves it so.
# saga-egg-onion | trap | b-5 m-2 | m1
! Your warm rock with the spots is an onion, Your Majesty. I am quite sure! Shall I peel it into your lunch?
# saga-egg-pan | trap | g-9 m-1 | m1
! I bought a giant egg from a shepherd, and it broke my hammer! Shall I try the smith's best anvil?
# saga-egg-cushion | ask | w-9 m3 | m-2
! It is an egg, and somebody in it burped! May he lie next to your throne? He needs a big fire, all night.
# saga-egg-guards | both | g4 m-2 | g-4 m2
! Your egg is so warm that all the guards sleep around it. Nobody watches the gold! May I bang a pot?
# saga-egg-aunt | risk | w-3 m2 | m-2
! A small dragon with a cold is at my door. The egg is her nephew! May she sit on it? She sneezes a bit of fire.
> yes 3 60% | g9 | The dragon aunt paid for the burned curtains. With a gold tooth. We did not ask whose.
> yes 3 40% | w-9 m-1 | The dragon aunt sneezed again. The hall has a new window. It is as big as the wall.
# saga-egg-hatch | ask | b-11 m4 | m-3
! CRACK! He is out! He hiccups sparks and he ate my left shoe. May he live in your hall? He is SO hungry.
> yes 4 | g12 | The baby dragon lit nine hundred candles at the market with one hiccup. All of them were sold.
> no 3 | w-6 | Little Xandi took her dragon to school. The school has no roof now, and no homework.
# saga-ghost | trap | b-8 m-1 | m1
! Every night a spoon stirs my soup, and nobody holds it! May I catch nobody? I need a net and thirty pies.
# saga-ghost-boo | ask | b-6 w-3 m3 | m-2
! Boo! Sorry, old habit. I am your grandfather. I burned the soup once, and the table. May I try it again?
# saga-ghost-witch | trap | g-7 m-2 | m1
! A ghost in your kitchen? For some gold, my spell sends one away! Or was it the other way round? Shall I say it?
# saga-ghost-taste | both | m3 b-6 | b3 m-2
! That ghost in the kitchen is my brother, and his soup is grey again! Must I try it? If I do, he cooks more.
# saga-ghost-six | tempt | b9 | m-1
! The witch's spell brought six more ghosts, and they all cook! May they hold a soup contest? It is odd soup.
> yes 2 | m-7 | All who ate the ghost soup walk in their sleep now. Most of them through the wall.
# saga-ghost-stay | gift | g10 m4 | m-4
# saga-crown | trap | b-7 m-1 | m1
! Your Sunday crown is gone! I found three clues and a sandwich. May I question everybody? All day, with snacks?
# saga-crown-polisher | both | b7 m-2 | m1 b-3
! The Sunday crown was here until the Inspector came, and so was our lunch! May I look into his bag?
# saga-crown-pirate | trap | p-2 m-2 | m1
# saga-crown-three | tempt | g14 | g6 m1
! I left my cell and found your Sunday crown in a hat! And two more, with other names in them. Do you want all three?
> yes 3 | b-9 m-6 | Two kings came to fetch their crowns. They stayed for nine days, and for nine cakes a day.
# saga-crown-hat | both | g4 m-1 | m2 g-4
! The Inspector's hat goes clink when he nods! May I ask him to bow, very, very deep? He will blush, poor man.
# saga-crown-bow | both | g6 b-6 m1 | g6 b5 m-3
! Your crown was under my hat! I put it there to keep it safe. May I still be your Inspector, with sandwiches?
> yes 4 | m2 | The Inspector found his glasses in his own pocket. He has arrested the pocket.
# saga-crown-nine | trap | g-12 w3 | m2 w2
? g-10 m5 | -
> yes 2 | m-5 | It rained on the king's new crown. The gold paint ran down his nose, and a beaver followed him.
`);

COURT_TEXTS.push(`
# saga-loud | ask | w-6 m3 | g-3 m-1
# saga-loud-bench | risk | w-5 m1 | m-1
! The loud king wants to sit on the border with you. Shall I build a bench across the line? He is not light.
> yes 3 60% | g9 | Two kings sat on the border bench and played cards. The loud one lost, LOUDLY.
> yes 3 40% | w-5 m-2 | The loud king laughed on the border bench. It is two short benches now.
# saga-loud-cow | trap | b-8 m-1 | b4
! The loud king drew the border through my cow! The front is his, the milk is ours. Shall I turn her around?
# saga-loud-whisper | both | p3 m-2 | m1 w-4
! Psst. My father only shouts because your hill never answers. Will you shout back? It will wake every baby.
# saga-loud-pillows | ask | b-10 m4 | g-3 m-1
! I, your loud neighbour, want a WAR! With pillows, at noon! And at four, cake for all, from YOU! Do you dare?
# saga-loud-flags | ask | w-11 m5 | m-3
! MY FRIEND! I brought a mile of little flags, yours and mine! May I hang them in your hall? It needs MANY poles!
> yes 3 | g8 | The loud king came to look at his flags. He left a bag of gold and two broken cups.
# saga-loud-letters | both | g-6 m5 | m-1
! Nine angry letters from the loud king today! All of them say BOO. Shall I write BOO back? Gold ink, of course.
> no 4 | g9 | A rich man bought the drawing that the loud king made of you. He says the nose is worth it.
# saga-cat | ask | b-8 m2 | b-4 m-1
! A blue-eyed cat came into my boat and waited for a napkin! May I bring her to you? She eats only the best.
# saga-cat-balcony | both | m3 b-5 | b3 m-2
! The blue-eyed cat waved from your balcony, and all the bakers stopped to cheer! May she do it every day?
# saga-cat-market | tempt | g9 | m1
! A blue-eyed cat sits on my best carpet, and people ask her for advice! May I sell tickets? She only ever says no.
> yes 3 | g-7 m-3 | The cat told forty people to ask for their ticket money back. They did what she said.
# saga-cat-wool | ask | g-6 m3 | m-1
! That blue-eyed cat, royal? Nonsense! One ball of your best wool, and she will play. Shall I prove it?
# saga-cat-castle | ask | b-11 m4 | m-1 w-3
! I followed the blue-eyed cat home. She rules an empty castle, alone! Shall we invite her? She eats like a queen.
> yes 4 | g10 | The cat queen paid her rent. The gold was under the ninth cushion, and so was the mouse.
# saga-cat-treaty | both | b-9 m4 | m-2
! I serve the cat in her own castle now. She offers peace and one mouse, for cream every Friday. Will you sign?
> yes 3 | g9 | The cat queen sent a chest of gold to thank you for the cream. She sat in it all the way.
> no 3 | g11 | Three thieves saw the cat that stares at your gate. They said sorry and left their bag here.
# saga-balloon | ask | w-7 m2 | m-2
! I sewed a balloon from ninety bedsheets, and it wants to fly! May I tie it to your roof? It may take a beam.
# saga-balloon-strong | risk | b-6 | m-2
> yes 2 60% | g8 m1 | Hector is so heavy now that ships use him as an anchor. They pay by the hour.
> yes 2 40% | w-7 m-2 | Hector ate his ten pies and walked over the bridge. It was a good bridge.
# saga-balloon-face | gift | m3 | m-1
! A balloon looks into my window every morning, and it has no face! May I paint one? I have my own paint, dear.
# saga-balloon-wheels | risk | w-4 | m-1
> yes 3 55% | b9 | The wheels under the balloon turn in the wind and grind corn. The Professor is very surprised.
> yes 3 45% | w-3 m-3 | A wheel fell off the balloon. It rolled through the market and came first in the horse race.
# saga-balloon-rope | ask | w-6 m3 | m-2
! The balloon is not naughty. The clouds are its cousins! May we let it go? It holds on to a bit of the roof.
# saga-balloon-pilot | both | b-9 m4 | m-1
! The balloon may fly, but I cannot! I get dizzy on a chair. Shall Auntie Plum steer it? She packs a lot of cake.
> yes 4 | g9 | Auntie Plum sold cake to a flock of rich geese. She does not say how they paid.
> no 4 | g10 | The balloon came home alone. It wore a stork, a kite and somebody's money box.
# saga-balloon-sheets | tempt | g14 | m3
> yes 3 | m-7 g-4 | The mayor slept on a flying bedsheet with the window open. He is mayor of the next town now.
`);

COURT_TEXTS.push(`
# saga-giant | tempt | w10 m-6 | m-1
! I cut a big tree on the round hill, and the hill scratched itself! Shall I cut more? The hill groans a bit.
# saga-giant-drill | trap | g-6 m-2 | m1
# saga-giant-mill | both | b6 m-2 | m2 b-4
! The round hill rolled over, and now my mill stands in the sea! May I leave it there? The bread will be salty.
# saga-giant-ear | trap | w-5 m-3 | m1
# saga-giant-feet | ask | g-12 m4 | w-3 m-1
! The round hill is a sleeping giant, dear, and his feet are cold! May we knit him socks? The wool costs a lot.
> yes 4 | b12 | The giant turned over in his warm socks. He gave back nine lost sheep and a field.
# saga-giant-breakfast | ask | b-12 m4 | w-9 m-1
# saga-giant-sweep | risk | g7 | w-4 m1
! The giant can lift up your castle so that I can sweep under it! Shall we? He puts it down nearly straight.
> yes 3 65% | g9 m2 | Ashby swept under the castle again: he found a gold bath, and an old king still in it.
> yes 3 35% | w-10 m-4 | The castle is a bit crooked since the giant held it. All the soup runs to the left.
# saga-light | ask | g-8 m3 | m-2
# saga-light-doors | both | m3 b-6 | p1 m-2
! In the dark three families went to the wrong house, and each eats the other's supper! They like it. May they stay?
# saga-light-sun | trap | m-4 | m1
! So many lanterns! They use up all the light, and the sun gets none! Shall I put them all out, in this dark week?
# saga-light-dance | risk | b-5 m1 | m1
> yes 3 60% | p3 m1 | Four pairs from the Dark Ball will marry. Now they want to see each other, with a lamp.
> yes 3 40% | g-7 m-1 | Somebody at the Dark Ball danced with all the silver spoons. They left together.
# saga-light-moths | ask | g-6 m2 | g-5 m-1
! My nine hundred moths moved out, to your lanterns! May I buy one for my garden? They have begun to eat coats.
# saga-light-small | gift | g5 m4 p1 | m-3
# saga-bean | ask | b-4 m1 | m-1
# saga-bean-soup | trap | b-7 m-1 | m1
! I put one little bean into the soup, and it has leaves! I cut one off, and two came. Shall I cut them all?
# saga-bean-pot | ask | w-7 m2 | g-4
! I met your bean on the stairs, Your Majesty. It was on its way up! May I build it a big wooden pot here?
# saga-bean-song | both | w7 m-2 | m2 w-3
! I sang to your bean, and it grew as tall as me! Now the sad song? It will grow more wood, but we will all cry.
# saga-bean-roof | ask | w-10 m4 | w-6 m-2
! Your bean came up through my floor and lifted my bed to the roof! I love it. May it stay? The roof has a hole.
# saga-bean-cloud | ask | b-8 m1 | m-3
! I live on the cloud upstairs, and your bean is in my kitchen! May I borrow a cup of flour? My cups are big.
> yes 3 | b14 | Madam Nimbus gave the flour cup back. It was full of warm rain, and the wheat jumped.
# saga-bean-cut | both | b14 | b6 w5 m-1
> yes 4 | m-3 | Bean soup for the fifth day. The guards went on their knees and asked for one turnip.
`);

COURT_TEXTS.push(`
# fair-circus | ask | g-6 m2 | m-1
! Nine hundred shows, and nobody has ever clapped for my circus! Will you buy the best seat tonight?
# fair-circus-hands | trap | g-8 m-1 | m1
! Nobody claps? Then their hands are broken. I am quite sure! Shall I buy bandages for all three hundred?
# fair-circus-cow | both | m2 b-4 | b3 m-1
! Your seat at the circus was free, so my cow took it! May she go every night? She smiles, but gives less milk.
# fair-circus-elephant | risk | w-2 m1 | b-5
! My elephant made himself invisible, and now I cannot find him! May I look in your hall? Things may break.
> yes 3 60% | g8 | The invisible elephant gives rides now. The children pay, and sit very high on nothing.
> yes 3 40% | b-7 m-2 | The invisible elephant went to the bakery. Two hundred buns are invisible now, too.
# fair-circus-pies | tempt | g8 b-6 m-2 | b3
! Everybody at the circus gets two of my pies, dear, one for each hand. May I sell a third? They will groan a bit.
# fair-circus-feet | both | g5 w-3 m-1 | m2 g-4
! Every night the whole circus stamps, and my mugs jump off the shelf and break! May I nail them down?
# fair-circus-cold | ask | w-12 p2 m3 | g-4 m-1
! Still nobody claps. They only stamp. They are cold! May our tent stay here? We need wood for four stoves.
> yes 4 | g10 | The circus lion guards the market at night now. The thieves gave everything back, with a bow.
# fair-circus-clap | gift | g9 m4 | m-4
# fair-clock | both | g5 m-2 | m1 g-2
! This clock never knows the time, but it shouts LIAR at every lie! At mine, too. Do you want it? For free?
# fair-clock-sock | both | m2 g-3 | g4 m-2
! Sire, the clock told the bishop what you say about his singing. A sock over it? But it does find tax cheats.
# fair-clock-guards | both | m3 g-5 | g2 m-1
! The clock says I love the guard on the left of the gate! May I stand there, too? The right side stays open.
# fair-clock-doctor | trap | g-10 | m1
! Your clock only says MMPF! I see no reason for it. Nobody knows clocks like me. Shall I sell it nine new wheels?
# fair-clock-friday | both | m2 b-5 | b3 m-1
! The clock says something big will fall on Friday at four! Shall we wear pots on our heads? Then nobody can cook.
# fair-clock-ill | ask | b-6 m2 | m-2
! Your clock said FOUR today, dear, and it WAS four! It must be very ill. May I put it to bed, with a lot of soup?
# fair-clock-late | both | m5 b-6 | b12 m-2
! Your clock tells the right time, and all want bread at seven! May half of them sleep late? I would bake less.
# fair-clock-stay | ask | w-10 m4 | m-3
! Cuckoo! Soon somebody will sneeze, and you will say yes. May I hang in your hall? I need a very strong wall.
> yes 3 | g9 | The clock in the hall shouted LIAR at three salesmen before lunch. They ran without their bags.
# fair-statue | ask | g-8 m3 | m-1
! The town wants a statue of you! Stone is dear, and I begin with the biggest part, the nose. May I measure it?
# fair-statue-library | tempt | g6 | m-1
! Your stone nose is as big as a house, and it blocks the library! May people go in through it, for a coin? It is narrow.
> yes 3 | m-5 | A reader is stuck in the left side of the stone nose. The town pushes, and he reads on.
# fair-statue-uncle | trap | g-7 m-1 | m1
! My niece put MY nose on your statue, and now the whole town bows to me! May I stop work and wave back?
# fair-statue-rest | both | g-8 m4 | m-1
! Everybody loves the stone nose, and nobody asks for the rest of you! Shall I still carve it? It costs a lot.
> no 3 | g7 | Children pay a coin to slide down the royal nose. The bishop paid for ten rides.
# fair-statue-vote | trap | g-6 m-1 | m1
! The town voted on the stone nose: 99 too big, 99 too small, one DUCK. Shall we pay for one more vote?
# fair-statue-pigeon | both | w-5 m2 | m1 b-4
! Coo! Nobody asked US! May the stone crown be flat, with a wooden wall for us? If not, we eat at the market.
# fair-statue-sneeze | ask | g-9 m4 | m-3
! An odd statue? That is a king one second before ACHOO! Buy my pepper, and all will see it. May it stay?
> yes 4 | g12 | Strangers say "bless you" to the statue and throw a coin. For good health, they think.
`);

COURT_TEXTS.push(`
# fair-mouse | ask | g-7 m3 | b-3 m-1
# fair-mouse-thursday | both | g6 m-2 | m1 g-3
! Thursday belongs to the mice, so my ice cream must be tiny! May we have two Wednesdays? Two long work days!
# fair-mouse-navy | both | b5 m-2 | m1 b-2
! You gave our navy to the mice! An admiral as big as my thumb shouts at me. Must I salute? He pays in cheese.
# fair-mouse-strike | gift | b2 m1 | m-2
! The mice are on strike, and I stand in crumbs up to my knees! They want one biscuit. ONE! May I give it to them?
# fair-mouse-cat | risk | m1 | m-1
! I sent my best cat to catch the mice, and they made him Minister of Cheese! May he stay? He does love cheese.
> yes 3 55% | b9 | The Minister of Cheese found nine lost cheeses. He knew where they were, he is a cat.
> yes 3 45% | b-8 m-1 | The Minister of Cheese counted the cheese. There is none. He cannot get out of his chair.
# fair-mouse-visit | risk | m1 | m1
! The mice invite you, but you are too big! I can make you small for one hour. Or was it a year? Shall I?
> yes 2 60% | g9 | When the king was tiny, he saw under the big cupboard. A hundred years of lost coins!
> yes 2 40% | g-5 m-2 | The king's left foot is still as small as a mouse. He needs a second shoemaker.
# fair-mouse-door | ask | w-10 m4 | m-4
> yes 4 | g10 | The mice paid for their door: nine buttons, a ring and a bag of gold. It was their sofa.
# road-train | ask | w-11 m3 | m-2
! My tea was always late, so I put wheels on the kettle. She ran off! May I lay long wooden rails for her?
# road-train-bed | both | m2 b-4 | m1 w-3
# road-train-coffee | tempt | g8 | m1
! Toot! No time! I run on rails behind your town now! May I have coffee? I will earn more! And shake a bit!
> yes 2 | m-5 b-3 | The coffee train was so fast that the eggs on it became one big pancake. So did the post.
# road-train-station | trap | w-10 m-1 | m1
# road-train-table | ask | w-6 m1 | w-9
! The station master wants a time table. Here it is: oak, four legs, room for six! All right? Longer costs more oak.
# road-train-yesterday | both | p8 b-9 | g3 m-1
! That coffee! I came in YESTERDAY, and nine guests met themselves! May they all stay? They all want supper.
> no 3 | g9 | The nine guests who left last week have paid their bill. They paid it twice.
# road-train-nap | both | p5 m-2 | m5 b-6
! It is the camomile! The train fell asleep, and her guests built a village. They only nap and eat! Shall I wake her?
# road-train-abroad | ask | g-9 m4 | m-3
! The train took me abroad! They have a king there, too. He looks like you! May I go again? It is a dear ticket.
> yes 4 | b12 | The librarian brought nine cakes from a land far away. Our baker says they look like hers.
`);

COURT_TEXTS.push(`
# road-winter | gift | m2 | m-1
# road-winter-bears | trap | b-9 m-1 | w2
! The bears saw the snow on your shoe and went to bed. In MY bed! May I wake them up? They will be so hungry.
# road-winter-cream | tempt | g9 | b-2
! A small cold boy blew on my pea soup, and now it is ice cream! With ham! May he work for me? He sneezes a bit.
> yes 2 | m-5 b-4 | The whole town has a cold from the pea ice cream. It sneezes green.
# road-winter-uncle | ask | g-6 m2 | g-3 m-2
! My little boy ran away, and his first snow is on YOUR shoe! So you are his uncle, yes? Uncles buy mittens.
# road-winter-hide | both | g5 m-1 | m1 w-5
! I am the Big Winter, and my little boy ran away. Is he here? I pay in silver. Or I wait, and it gets cold.
# road-winter-wait | ask | b-2 w-7 m3 | m-2
! The Big Winter waits for her boy in my kitchen. My soup went CLONK! Shall I make tea? It takes a lot of firewood.
# road-winter-stay | ask | w-13 m5 | m-4
! Mum says that I may do this winter all alone! May I do it here? I snow softly, but you must heat a lot.
> yes 4 | g11 | Children from nine towns came to play in the soft snow. The snowman sold them hot milk.
# road-winter-letter | gift | m4 | m1 g-1
> yes 4 | w9 | A present from Little Winter: nine frozen trees. The bow around them is an icicle.
# road-map | trap | g-7 m-1 | m1
! We four sailors do not talk. Who took the last biscuit? ME! It is hard as a rock. Quick, will you eat it?
# road-map-knee | gift | m2 | m-1
# road-map-x | trap | b-9 | m1
! My quarter of our treasure map shows only water! May I draw a cross on it, and sail there with all your bread?
# road-map-crumb | both | b6 m-2 | m1 b-3
! We four do not talk, so nobody fishes! What is that in your beard? OUR old crumb? Say yes, and I shout!
# road-map-sock | gift | m3 | m-2
# road-map-holes | tempt | g6 | m1
! Four sailors with four bits of a map bought four spades from me! Shall I sell them glue? It never comes off.
> yes 1 | m-5 | Four sailors glued to one map wanted to go home. They live in four different streets.
# road-map-bottle | ask | w-10 m3 | m-2
! The treasure is a ship in a huge bottle, and somebody waves at us! May we build a cart and bring it to you?
# road-map-cork | risk | g3 m1 | m2 g-2
! A hundred years in here, no wind, and somebody ate our last biscuit! Will you pull the cork? We are VERY hungry.
> yes 3 60% | g12 | The ship in the bottle paid for its place at the harbour. For a hundred years, all at once.
> yes 3 40% | b-12 m-2 | The sailors from the bottle came to supper. It was a hundred suppers, they had counted.
`);

COURT_TEXTS.push(`
# road-rainbow | trap | w-8 m-1 | m1
! A rainbow is stuck on your tower! I pulled, it went BOING, and a beam fell down. Shall I pull harder?
# road-rainbow-slide | both | m3 g-5 | g2 m-1
! We slide down your rainbow, right into the duck pond! Will you slide, too? In your good robe? Take the green!
# road-rainbow-thief | both | b3 m-2 | m1 g-4
! The green of your rainbow is gone, and they all look at ME! May the guards search my beard? My lunch is in it.
# road-rainbow-cow | tempt | g8 | b2
! I stole the green of your rainbow to paint this meadow, and a cow ate it! May I take the blue? We both get rich.
> yes 3 | b-7 m-4 | The blue is gone, and the fishermen mix up sea and sky. One boat is on a hill.
# road-rainbow-seat | both | m3 g-5 | g3 m-2
! That rainbow fell off our washing line, and its green is gone! Turn around, sire? I may have to take your robe.
# road-rainbow-back | ask | w-8 m2 | b-5 m-1
! That rainbow fell off our washing line, and your cow wears its green! May we have both back? We pull HARD.
# road-rainbow-clouds | risk | m1 | b-2 m-1
! The clouds are not cross, dear. They queue in my bedroom for the rainbow! May they slide? They are rather wet.
> yes 3 60% | b13 | The clouds slid over every field and watered it twice. The turnips are as big as chairs.
> yes 3 40% | w-8 m-3 | A fat cloud slid off the rainbow and into the wood store. The wood has fish in it now.
# road-rainbow-pot | both | g13 b-2 | m-1
! The rainbow ends in a pot of gold, really! But my duck sits on it. May I ask her up? She wants a bun and a bath.
> no 5 | g13 | The duck has hatched the gold. Thirteen little coins walk behind her to the pond.
# place-moles | ask | g-8 m2 | w-3 m-2
! We live under your hall. Our sky is your floor, and you STAMP! Will you buy slippers for all of your people?
# place-moles-broom | ask | b-8 m3 | m-2
! THUMP! That was our broom. We have nine more! Shall we make peace at the edge of the rug? You bring the cake.
# place-moles-rug | both | m3 g-5 | g3 m-2
! A treaty! What is over the rug is yours. What is under it is ours, lost coins, too. Will you sign?
# place-moles-dance | both | g5 m-1 | m3 g-5
! The moles knock from below. My miners dance all night and sleep all day! Shall I knock back, nicely?
# place-moles-queen | risk | g-3 m1 | m-1
! I am the queen of down, you are the king of up. Will you buy me a hat and show me this "sun" of yours?
> yes 3 60% | g11 | The mole queen loved the sun. She bought four hundred straw hats at our market.
> yes 3 40% | b-7 m-2 | The mole queen has a red nose from the sun. Her moles pulled all our carrots down from below.
# place-moles-embassy | ask | w-12 p2 m3 | m-4
! My queen would like a door into your hall, with a flag and a bell. May I live in your floor? You need new boards.
> yes 4 | g10 | The mole ambassador tidied up under the hall. He found every coin that you ever dropped.
# place-moles-sunday | both | b13 m-2 | m-1
! Nobody rules down here on Sundays! Will you do it? We pay in turnips, but your free day is gone.
> no 4 | b13 | The turnip king of the moles made his first law: a gift for the neighbours. A big one.
`);
