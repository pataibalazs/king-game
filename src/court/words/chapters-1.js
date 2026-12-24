// What the chapters of the stories cost, first half. How a row is written stands at the top of weights.js.
// The first news and the next chapter are older than these rows, so the new words only add what is at stake.
COURT_TEXTS.push(`
# house-street | ask | w-13 p5 m1 | m-2
! Nine cousins moved in before the paint was dry! May I build them houses? That takes a lot of wood.
> no 3 | w-4 | The nine cousins sawed their bench into nine chairs. It was the king's bench.
# hen-egg | ask | w-11 g40 m1 | b-3 m-1
! That hen pecked my best spoon, then laid a GOLDEN egg! May I build her a warm coop? It takes eleven planks. | |
# hen-title | both | m3 b-6 | b3 m-2
! The whole village talks about Pip! May she be a duchess? A duchess eats only the good bread, of course.
# hen-gang | ask | b-10 m1 | b-6 m-2
# map-door | ask | w-10 m3 | m-2
> no 4 | g15 | Brother Ambrose could not get to the little door, so he painted it. Everybody wants a picture of a shut door.
# map-treasure | both | w-6 m6 p1 | g70 m-2
! Behind the door lay the gold of a forgotten king! Shall we share it with the village? I need wood for nine carts.
# map-sold | ask | g-50 m2 | m-1
> no 3 | g-30 | The king next door is still lost. Your guards looked for him, and now they want new boots.
# forest-boots | ask | g-50 m2 | b-5 m-1
! Since Woody was here, squirrels sleep in my boots! May we buy a hundred young trees for fifty gold? They stop the wind.
# forest-grown | tempt | w14 | m1
! Your young forest is thicker than my beard! Shall I thin it out? Only the big ones that stop the wind.
> yes 3 | m-14 b-5 | The wind came through the thin forest. It took forty shirts and a cake along.
> no 0 | b5 | The young forest may grow on. It said thank you with a lot of mushrooms.
# stranger | ask | b-4 m1 | m-2
> no 2 | g-18 | The stranger from the rain told every traveller about your soup. The one he did not get. They drove past.
# stranger-prince | gift | g50 m3 p2 | m-3
> no 3 | g-15 | Prince Leander sells soup at the border now, after your recipe. Even your own guards pay for a bowl.
# stranger-envoy | ask | b-11 m1 | g-60
! My prince slept in the rain outside your gate! Fresh bread might help. If not, he may think of tolls.
# mira | ask | g-30 m1 | m-2
! Something big snores in the hills and my sheep can't sleep! Could your guards go? They ask for danger money.
> no 0 | b-4 | The hills snore louder now. Tired sheep give no milk, and no milk gives no cheese.
# dragon-cold | ask | b-10 m3 | m-2
> no 0 | b-5 | Somebody in the hills sneezed. A whole field of wheat is toast now, without butter.
# dragon-smoke | ask | b-9 w-2 m1 | w-10
# dragon-gift | both | g70 | m4
! The dragon is well again! It left you its whole bed of gold and a sorry note. Will you take it?
> yes 3 | w-8 m-1 | The dragon sleeps without its gold bed now. It has a cold again, and we have one barn less.
> no 2 | g-20 | Mira hugged the dragon. She needs a new coat, new gloves and new eyebrows.
# tilda | ask | w-9 m2 | b-5 m-1
# mill-flour | both | b11 | m2
! The mill turns day and night, and nobody can sleep! Would you take the flour? Then I let it turn.
> yes 3 | m-4 | The mill never stops. The whole lane eats pancakes at three in the morning.
> no 2 | w-4 | The fat pigeons sat down on the market roof. All together. Now it is a market floor.
`);

COURT_TEXTS.push(`
# festival-guests | both | p4 b-8 | b3 m-1
! The festival was so lovely that thirty guests forgot to leave! May they stay? They have eaten all the cake.
# bakery-line | ask | g-50 b5 m1 | m-2
> no 3 | b5 | The people in Poppy's long line got bored and began to knead. Now the line is the bakery.
# song-tour | risk | = m1 | m-1
> yes 3 60% | g50 p1 | Three villages paid Robin for the song. A fourth one paid him to stop.
> yes 3 40% | m-5 | The town hums Robin's song in its sleep. The dogs know the second voice.
> no 2 60% | g15 | Four horses hum all forty-two verses on the road now. Travellers pay extra for the musical coach.
> no 2 40% | b-4 | Robin hummed his song to four horses. They cry at verse thirty now, and only carrots help.
# song-short | trap | = m1 | m-1
> yes 2 | m-5 | Nobody can stop rhyming. The baker says 'brown', the tailor says 'gown', the mayor lies down.
> no 0 | w-3 | Robin sang to a wooden pillar. It was a good listener. It has a crack now.
# harbour-plans | ask | w-13 p1 m3 | m-2 b-3
! We have a whole sea, Your Majesty, and not a single pier! May I build a harbour? I need a hill of wood.
~ A ship just parked in your rose bushes, Your Majesty. May I build that harbour now? It is still a hill of wood.
# harbour-crane | ask | w-7 g-30 m3 | b-4 m-1
! Sacks are heavy and my sailors are small! May I put a crane on the pier? It takes seven planks and thirty gold. | |
~ My sailors carry sacks all day, and now they walk like crabs! May I have the crane, for seven planks and thirty gold?
# harbour-light | ask | w-6 g-40 m4 | m-1
! I hit the same rock, Your Majesty. Twice! May we put a lighthouse on it? That is six planks and forty gold. | |
~ The rock and I met again, Your Majesty. May we put a lighthouse on it now, for six planks and forty gold?
> no 4 | b-7 | Captain Jonas hit the rock that has your name. He said your name many times. The bread got wet.
# kitchen-door | ask | g-60 b3 m2 | m-2
! The old kitchen has been locked since your grandfather burned the soup. May I buy a stove for sixty gold and open it?
~ I cook over a candle now, and one egg takes a week! May I buy the stove for sixty gold and open the old kitchen?
> no 0 | b-5 | The cook tries it over a candle. What is not black is raw, and the dog got both.
# forest-path | ask | g-60 w4 m2 | m-2
! The old forest path is lost under the ferns! May I pay ten men to clear it? You may swing the axe, too.
~ I was lost in the ferns for two days! A squirrel led me out. May I pay ten men now to clear the path?
> no 0 | w-5 | The ferns have won. A cart full of firewood went in and has not come out.
# inn-sign | ask | g-70 p3 m1 | p-1 m-1
! An empty house stands by the gate. May I buy beds for seventy gold and make it an inn? Guests often stay for good!
~ The mice in the empty house dance until midnight now! May I open an inn there? The beds are still seventy gold.
# scarlet-holes | ask | g-40 m3 | m-1
! About your garden... it has forty-one holes now. May I buy tulips for them? Tulips cost more than treasure.
> no 2 | g-20 | The tax man fell into hole thirty-two in the garden. He is out again. His bag is not.
# griselda-big | both | b-5 m3 | b12 w-4 m-2
! A tiny problem. One loaf will not stop growing. It ate the cellar door! May I shrink it, and our bread with it?
# pippa-fly | risk | g20 | m-1
! The toast machine can fly now! Nobody knows why. May I sell rides on it? It lands on its feet, most days.
> yes 2 60% | g40 m1 | A duke flew on the toast machine nine times. He paid well, and he smells of toast.
> yes 2 40% | w-8 m-2 | The toast machine landed in the school. Through the roof. It was the best lesson ever.
> no 2 60% | b5 | The toast machine sits in its tree and throws toast at everybody below. The whole lane has lunch there.
> no 2 40% | w-4 | Ada tied the toast machine to a tree, so that it could not fly away. It flew away with the tree.
# olaf-knit | gift | g40 m1 | m-2
> no 1 | w-3 | A warrior with thirty scarves round his neck got stuck in the town gate. We had to saw the gate.
# luna-star | both | g30 m1 | g60 m-3
> yes 3 | g-20 | Some of the gold from the crown was chocolate. The treasurer found out when he sat on it.
# dugg-tunnel | ask | w-10 g50 m1 | b-4 m-1
! It was a stork! She sits on a heap of old gold. May I build her a better nest? Ten planks, and she moves over. | |
# petunia-ball | risk | b-6 m2 | m-2
! My parents found me! May we hold the ball here? With hopping! They bring two hungry families. And heavy shoes.
> yes 2 60% | g30 p2 | A prince lost his heart at the hopping ball. He bought the house next to it.
> yes 2 40% | w-9 m-1 | Two royal families hopped at the ball. The floor is now in the cellar.
> no 3 60% | g18 | The two hungry royal families hopped at King Duncan's house. Now he buys bread at our market. All of it.
> no 3 40% | w-4 | Princess Cordelia hopped in secret, only once, in heavy shoes. It was on your best table.
# calla-answer | both | w-7 b-5 p7 | p3 m-2
! All twenty families came! And each brought a cousin. Shall they build here? They need wood, and they are hungry.
`);

COURT_TEXTS.push(`
# saga-egg | both | b4 m-2 | m1 b-3
! My oldest sheep sits on a warm, spotted rock and gives no milk! Will you take the rock? She loves it so.
# saga-egg-onion | trap | b-5 m-2 | m1
! Your warm rock with the spots is an onion, Your Majesty. I am quite sure! Shall I peel it into your lunch?
> no 0 | b4 | The Professor watches a rock and waits for leaves. He forgot his lunch. It was good.
# saga-egg-pan | trap | g-50 m-1 | m1
! I bought a giant egg from a shepherd, and it broke my hammer! Shall I try the smith's best anvil?
> no 0 | w4 | The kitchen has a door stop that is warm day and night. The cook puts on less wood.
# saga-egg-cushion | ask | w-9 m3 | m-2
! It is an egg, and somebody in it burped! May he lie next to your throne? He needs nine logs on the fire, all night.
> no 0 | w-5 | An egg has Little Xandi's bed. Her whole street brings wood to keep him warm.
# saga-egg-guards | both | g20 m-2 | g-20 m2
! Your egg is so warm that all the guards sleep around it. Nobody watches the gold! May I bang a pot?
# saga-egg-aunt | risk | w-3 m2 | m-2
! A small dragon with a cold is at my door. The egg is her nephew! May she sit on it? One sneeze costs three planks.
> yes 3 60% | g50 | The dragon aunt paid for the burned curtains. With a gold tooth. We did not ask whose.
> yes 3 40% | w-9 m-1 | The dragon aunt sneezed again. The hall has a new window. It is as big as the wall.
> no 2 55% | g15 | The small dragon waves at your window every night. People come from the next town and pay for a good place.
> no 2 45% | w-4 | The small dragon waved at your window, and then she had to sneeze. There was a fence in between.
# saga-egg-hatch | ask | b-11 m4 | m-3
! CRACK! He is out! He hiccups sparks and he ate my left shoe. May he live in your hall? He is SO hungry.
~ The baby dragon toasted my bed, my hat and our door, and ate all our bread! May he live in your hall now, please?
> yes 4 | g60 | The baby dragon lit nine hundred candles at the market with one hiccup. All of them were sold.
> no 3 | w-6 | Little Xandi took her dragon to school. The school has no roof now, and no homework.
# saga-ghost | trap | b-8 m-1 | m1
! Every night a spoon stirs my soup, and nobody holds it! May I catch nobody? I need a net and thirty pies.
> no 0 | b4 | Nobody cooks at night. In the morning the soup is ready, and nobody wants money.
# saga-ghost-boo | ask | b-6 w-3 m3 | m-2
! Boo! Sorry, old habit. I am your grandfather. I burned the soup once, and the table. May I try again, with three logs?
> no 0 | b-4 | A ghost sulks in the pantry. He sighs on the bread, and it goes as hard as stone.
# saga-ghost-witch | trap | g-40 m-2 | m1
! A ghost in your kitchen? For some gold, my spell sends one away! Or was it the other way round? Shall I say it?
> no 0 | b5 | The kitchen ghost wears a little bell now. Ding. The mice stay out of the pantry.
# saga-ghost-taste | both | m3 b-6 | b3 m-2
! That ghost in the kitchen is my brother, and his soup is grey again! Must I try it? If I do, he cooks more.
# saga-ghost-six | tempt | b9 | m-1
! The witch's spell brought six more ghosts, and they all cook! May they hold a soup contest? It is odd soup.
> yes 2 | m-16 | All who ate the ghost soup walk in their sleep now. Most of them through the wall.
> no 0 | b5 | Six ghosts went home. Their pot still spins, so the cook puts his dough in it.
# saga-ghost-stay | gift | g50 m4 | m-4
> no 2 | b-4 | Nobody stirs the soup at night since the old ghost left. It burned, just like sixty years ago.
# saga-crown | trap | b-7 m-1 | m1
! Your Sunday crown is gone! I found three clues and a sandwich. May I question everybody? All day, with snacks?
> no 0 | b-3 | The sandwich said nothing. So the Inspector went to question its friends.
# saga-crown-polisher | both | b7 m-2 | m1 b-3
! The Sunday crown was here until the Inspector came, and so was our lunch! May I look into his bag?
# saga-crown-pirate | trap | p-2 m-2 | m1
> no 2 | g18 | Scarlet's parrot winks at everybody in the market. They think that there is a secret offer, and they buy it.
# saga-crown-three | tempt | g70 | g30 m1
! I left my cell and found your Sunday crown in a hat! And two more, with other names in them. Do you want all three?
> yes 3 | b-12 m-14 | Two kings came to fetch their crowns. They stayed for nine days, and for nine cakes a day.
# saga-crown-hat | both | g20 m-1 | m2 g-20
! The Inspector's hat goes clink when he nods! May I ask him to bow, very, very deep? He will blush, poor man.
# saga-crown-bow | both | g30 b-6 m1 | g30 b5 m-3
! Your crown was under my hat! I put it there to keep it safe. May I still be your Inspector, with sandwiches?
> yes 4 | m2 | The Inspector found his glasses in his own pocket. He has arrested the pocket.
# saga-crown-nine | trap | g-60 w3 | m2 w2
? g-50 m5 | -
> yes 2 | m-5 | It rained on the king's new crown. The gold paint ran down his nose, and a beaver followed him.
`);

COURT_TEXTS.push(`
# saga-loud | ask | w-6 m3 | g-20 m-1
! HELLO! I am the king next door. Sorry about the window! Shall we see who shouts louder? New windows take six planks! | |
# saga-loud-bench | risk | w-5 m1 | m-1
! The loud king wants to sit on the border with you. Shall I build a bench across the line? Five planks: he is not light.
> yes 3 60% | g50 | Two kings sat on the border bench and played cards. The loud one lost, LOUDLY.
> yes 3 40% | w-5 m-2 | The loud king laughed on the border bench. It is two short benches now.
> no 0 | b5 | The loud king sat on a pointy stone. His OUCH shook the apples off all our trees.
# saga-loud-cow | trap | b-8 m-1 | b4
! The loud king drew the border through my cow! The front is his, the milk is ours. Shall I turn her around?
# saga-loud-whisper | both | p3 m-2 | m1 w-4
! Psst. My father only shouts because your hill never answers. Will you shout back? It will wake every baby.
# saga-loud-pillows | ask | b-10 m4 | g-20 m-1
! I, your loud neighbour, want a WAR! With pillows, at noon! And at four, cake for all, from YOU! Do you dare?
# saga-loud-flags | ask | w-11 m5 | m-3
! MY FRIEND! I brought a mile of little flags, yours and mine! May I hang them in your hall? It needs eleven PLANKS!
~ My mile of flags is still here, my friend, and a bird lives in it! May I hang it up now, on eleven PLANKS?
> yes 3 | g40 | The loud king came to look at his flags. He left a bag of gold and two broken cups.
> no 0 | w-5 | A king in a mile of flags rolled home. He took our garden fence along.
# saga-loud-letters | both | g-30 m5 | m-1
! Nine angry letters from the loud king today! All of them say BOO. Shall I write BOO back? Gold ink, of course.
> no 4 | g50 | A rich man bought the drawing that the loud king made of you. He says the nose is worth it.
# saga-cat | ask | b-8 m2 | b-4 m-1
! A blue-eyed cat came into my boat and waited for a napkin! May I bring her to you? She eats only the best.
# saga-cat-balcony | both | m3 b-5 | b3 m-2
! The blue-eyed cat waved from your balcony. The bakers cheered and burned five loaves! May she do it every day?
# saga-cat-market | tempt | g50 | m1
! A blue-eyed cat sits on my best carpet, and people ask her for advice! May I sell tickets? She only ever says no.
> yes 3 | g-60 m-7 | The cat told forty people to ask for their ticket money back. They did what she said.
> no 0 | g-14 | A cat gives advice for free. "Shall I buy this?" No. The shops are very cross.
# saga-cat-wool | ask | g-30 m3 | m-1
! That blue-eyed cat, royal? Nonsense! One ball of your best wool, thirty gold, and she will play. Shall I prove it?
> no 2 | g14 | Mister Felix knits when he has doubts about a cat. He has a lot of doubts. We sell the socks.
# saga-cat-castle | ask | b-11 m4 | m-1 w-3
! I followed the blue-eyed cat home. She rules an empty castle, alone! Shall we invite her? She eats like a queen.
> yes 4 | g50 | The cat queen paid her rent. The gold was under the ninth cushion, and so was the mouse.
# saga-cat-treaty | both | b-9 m4 | m-2
! I serve the cat in her own castle now. She offers peace and one mouse, for cream and nine loaves. Will you sign?
> yes 3 | g50 | The cat queen sent a chest of gold to thank you for the cream. She sat in it all the way.
> no 3 | g60 | Three thieves saw the cat that stares at your gate. They said sorry and left their bag here.
# saga-balloon | ask | w-7 m2 | m-2
! I sewed a balloon from ninety bedsheets, and it wants to fly! May I tie it to your roof? It may take a beam.
> no 0 | g14 | Ninety beds have no sheets. The man who sells sheets is dancing on his stall.
# saga-balloon-strong | risk | b-6 | m-2
! I hold that balloon, and it lifts ME, the strongest man! May I have ten pies to get heavier? It is dough for six loaves. | |
> yes 2 60% | g40 m1 | Hector is so heavy now that ships use him as an anchor. They pay by the hour.
> yes 2 40% | w-7 m-2 | Hector ate his ten pies and walked over the bridge. It was a good bridge.
> no 1 60% | g14 | Hector floated over the town, with half a street on his legs. They all paid him for a second round.
> no 1 40% | w-4 | Hector floated past the church, with half a street on his legs. Now they have a bit of the roof, too.
# saga-balloon-face | gift | m3 | m-1
! A balloon looks into my window every morning, and it has no face! May I paint one? I have my own paint, dear.
> no 2 | g-8 | Great-Aunt Eulalia may not paint the balloon, so she painted a guard. He smiles now. It does not come off.
# saga-balloon-wheels | risk | w-4 | m-1
! I did the sums: that balloon can never fly. I am quite sure! Shall I put four wheels on it? They take four planks. | |
> yes 3 55% | b9 | The wheels under the balloon turn in the wind and grind corn. The Professor is very surprised.
> yes 3 45% | w-3 m-3 | A wheel fell off the balloon. It rolled through the market and came first in the horse race.
> no 2 55% | w4 | The Professor had four wheels left and put them on his desk. It rolls to the forest and fetches wood.
> no 2 45% | g-12 | The Professor had four wheels left and put them on a bench. The mayor sat down. He took a coach back.
# saga-balloon-rope | ask | w-6 m3 | m-2
! The balloon is not naughty. The clouds are its cousins! May we let it go? It holds on to six planks of the roof.
> no 0 | b-4 | The balloon is very quiet. The clouds are its cousins, and they rain on our bread.
# saga-balloon-pilot | both | b-9 m4 | m-1
! The balloon may fly, but I cannot! I get dizzy on a chair. Shall Auntie Plum steer it? She packs a lot of cake.
> yes 4 | g50 | Auntie Plum sold cake to a flock of rich geese. She does not say how they paid.
> no 4 | g50 | The balloon came home alone. It wore a stork, a kite and somebody's money box.
# saga-balloon-sheets | tempt | g70 | m3
> yes 3 | m-16 g-30 | The mayor slept on a flying bedsheet with the window open. He is mayor of the next town now.
> no 0 | g16 | A captain sleeps right under the ceiling. People pay to look up, very quietly.
`);

COURT_TEXTS.push(`
# saga-giant | tempt | w10 m-6 | m-1
! I cut a big tree on the round hill, and the hill scratched itself! Shall I cut more? The hill groans a bit.
> no 3 | w5 | The round hill scratched itself in its sleep. A row of dry trees fell down. Woody said sorry, to be safe.
# saga-giant-drill | trap | g-30 m-2 | m1
> no 0 | b5 | The Professor measured the wind. It has a green beard, with an old cheese in it.
# saga-giant-mill | both | b6 m-2 | m2 b-4
! The round hill rolled over, and now my mill stands in the sea! May I leave it there? The bread will be salty.
# saga-giant-ear | trap | w-5 m-3 | m1
> no 3 | b5 | Xandi whispers good night to the round hill. It sleeps so calmly now that the cows on it give more milk.
# saga-giant-feet | ask | g-60 m4 | w-3 m-1
! The round hill is a sleeping giant, dear, and his feet are cold! May we knit him socks? The wool is sixty gold.
> yes 4 | b12 | The giant turned over in his warm socks. He gave back nine lost sheep and a field.
# saga-giant-breakfast | ask | b-12 m4 | w-9 m-1
! The round hill sat up! He is a giant, and he said please. May he have a bathtub of porridge and twelve loaves? | |
# saga-giant-sweep | risk | g40 | w-4 m1
! The giant can lift up your castle so that I can sweep under it! Shall we? He puts it down nearly straight.
> yes 3 65% | g50 m2 | Ashby swept under the castle again: he found a gold bath, and an old king still in it.
> yes 3 35% | w-10 m-4 | The castle is a bit crooked since the giant held it. All the soup runs to the left.
# saga-light | ask | g-40 m3 | m-2
! The darkest week is here. Last night I kissed a cow good night! May we hang up lanterns? They are forty gold. | |
> no 1 | b-4 | It was so dark last night that Poppy the Baker put her hat in the oven. She wore the dough all morning.
# saga-light-doors | both | m3 b-6 | p1 m-2
! In the dark three families went to the wrong house, and each eats the other's supper! They like it. May they stay?
# saga-light-sun | trap | m-4 | m1
! So many lanterns! They use up all the light, and the sun gets none! Shall I put them all out, in this dark week?
> no 2 | g18 | The lanterns stayed on, so the market was open until midnight. A man bought a cow. It was a bush.
# saga-light-dance | risk | b-5 m1 | m1
! No lanterns at all? Then let us hold a ball in the dark! Nobody sees bad dancing. May we? Supper is five loaves. | |
> yes 3 60% | p3 m1 | Four pairs from the Dark Ball will marry. Now they want to see each other, with a lamp.
> yes 3 40% | g-40 m-1 | Somebody at the Dark Ball danced with all the silver spoons. They left together.
> no 1 50% | w3 | The whole town sat close together and hummed in the dark. It was so warm that nobody made a fire.
> no 1 50% | b-4 | The whole town hummed in the dark last night. Somebody hummed with a full mouth. The cakes are gone.
# saga-light-moths | ask | g-30 m2 | g-30 m-1
! My nine hundred moths moved out, to your lanterns! May I buy one for my garden? It is thirty gold. They eat coats now.
# saga-light-small | gift | g30 m4 p1 | m-3
> no 0 | b-3 | The mice had a feast of lights. There was cheese. It was the king's cheese.
# saga-bean | ask | b-4 m1 | m-1
> no 0 | b-4 | The cook bought the bean with the king's bread. It was a good deal. Perhaps.
# saga-bean-soup | trap | b-7 m-1 | m1
! I put one little bean into the soup, and it has leaves! I cut one off, and two came. Shall I cut them all?
> no 0 | g18 | The soup climbed out of the window. The market sold it as a salad, and it grew back.
# saga-bean-pot | ask | w-7 m2 | g-20
! I met your bean on the stairs, Your Majesty. It was on its way up! May I build it a big wooden pot here?
~ Your bean lives in your left boot now. It has put up curtains! May I build it a real pot, from seven planks?
# saga-bean-song | both | w7 m-2 | m2 w-3
! I sang to your bean, and it grew as tall as me! Now the sad song? It will grow more wood, but we will all cry.
# saga-bean-roof | ask | w-10 m4 | w-6 m-2
! Your bean came up through my floor and lifted my bed to the roof! I love it. May it stay? The hole needs ten planks.
# saga-bean-cloud | ask | b-8 m1 | m-3
! I live on the cloud upstairs, and your bean is in my kitchen! May I borrow a cup of flour? My cups are big.
> yes 3 | b14 | Madam Nimbus gave the flour cup back. It was full of warm rain, and the wheat jumped.
> no 0 | b-5 | It thundered all night. Somebody jumps upstairs, and downstairs every cake falls in.
# saga-bean-cut | both | b14 | b6 w5 m-1
> yes 4 | m-3 | Bean soup for the fifth day. The guards went on their knees and asked for one turnip.
`);

COURT_TEXTS.push(`
# fair-circus | ask | g-30 m2 | m-1
! Nine hundred shows, and nobody has ever clapped for my circus! Will you buy the best seat tonight, for thirty gold?
> no 1 | g-12 | The ringmaster kept the king's seat free last night. The bill for two warm pies came to the castle.
# fair-circus-hands | trap | g-40 m-1 | m1
! Nobody claps? Then their hands are broken. I am quite sure! Shall I buy bandages for all three hundred?
> no 0 | g18 | The Professor checked every hand in town. One of them was in the royal purse.
# fair-circus-cow | both | m2 b-4 | b3 m-1
! Your seat at the circus was free, so my cow took it! May she go every night? She smiles, but gives less milk.
# fair-circus-elephant | risk | w-2 m1 | b-5
! My elephant made himself invisible, and now I cannot find him! May I look in your hall? It may cost two planks.
> yes 3 60% | g40 | The invisible elephant gives rides now. The children pay, and sit very high on nothing.
> yes 3 40% | b-7 m-2 | The invisible elephant went to the bakery. Two hundred buns are invisible now, too.
# fair-circus-pies | tempt | g40 b-6 m-2 | b3
! Everybody at the circus gets two of my pies, dear, one for each hand. May I sell a third? They will groan a bit.
# fair-circus-feet | both | g30 w-3 m-1 | m2 g-20
! Every night the whole circus stamps, and my mugs jump off the shelf and break! May I nail them to three good planks?
# fair-circus-cold | ask | w-12 p2 m3 | g-20 m-1
! Still nobody claps. They only stamp. They are cold! May our tent stay here? We need wood for four stoves.
~ The socks did not help. They stamp in socks! May our tent stay here after all, with wood for four stoves?
> yes 4 | g50 | The circus lion guards the market at night now. The thieves gave everything back, with a bow.
# fair-circus-clap | gift | g50 m4 | m-4
> no 0 | w-4 | A whole circus sits in our trees. Nobody wants to chop wood under a lion.
# fair-clock | both | g30 m-2 | m1 g-10
! This clock never knows the time, but it shouts LIAR at every lie! At mine, too. Do you want it? For free?
# fair-clock-sock | both | m2 g-20 | g20 m-2
! The clock told the bishop what you say about his singing, sire. A sock on it, for twenty gold? But it finds tax cheats.
# fair-clock-guards | both | m3 g-30 | g10 m-1
! The clock says I love the guard on the left of the gate! May I stand there, too? A lock for the right is thirty gold.
# fair-clock-doctor | trap | g-50 | m1
! Your clock only says MMPF! I see no reason for it. Nobody knows clocks like me. Shall I sell it nine new wheels?
> no 0 | g18 | The clock took off its red sock and shouted LIAR at a man with two purses.
# fair-clock-friday | both | m2 b-5 | b3 m-1
! The clock says something big will fall on Friday at four! Shall we wear pots on our heads? And eat five cold loaves?
# fair-clock-ill | ask | b-6 m2 | m-2
! Your clock said FOUR today, dear, and it WAS four! It must be very ill. May I put it to bed, with a lot of soup?
> no 0 | g14 | The royal clock is right all day long. For the first time nobody is late for work.
# fair-clock-late | both | m5 b-6 | b12 m-2
! Your clock tells the right time, and all want bread at seven! May half of them sleep late? I would bake less.
# fair-clock-stay | ask | w-10 m4 | m-3
! Cuckoo! Soon somebody will sneeze, and you will say yes. May I hang in your hall? The wall needs ten planks.
~ I was wrong about you, and I have not slept since! But today you will say yes. May I stay? The wall needs ten planks.
> yes 3 | g50 | The clock in the hall shouted LIAR at three salesmen before lunch. They ran without their bags.
> no 2 | b-5 | The clock that was wrong about you does not dare to say the time now. Lunch was late, and it was black.
# fair-statue | ask | g-40 m3 | m-1
! The town wants a statue of you! The stone is forty gold, and I begin with the biggest part, the nose. May I measure it?
> no 0 | w-5 | A big stone nose stands in the middle of the square. Two carts did not expect it.
# fair-statue-library | tempt | g30 | m-1
! Your stone nose is as big as a house, and it blocks the library! May people go in through it, for a coin? It is narrow.
> yes 3 | m-12 | A reader is stuck in the left side of the stone nose. The town pushes, and he reads on.
> no 0 | w-4 | It rained books in the square. The heavy ones went straight through a market stall.
# fair-statue-uncle | trap | g-40 m-1 | m1
! My niece put MY nose on your statue, and now the whole town bows to me! May I stop work and wave back?
> no 0 | g16 | The town clerk only nods. So he has both hands free for the tax letters.
# fair-statue-rest | both | g-40 m4 | m-1
! Everybody loves the stone nose, and nobody asks for the rest of you! Shall I still carve it? It costs forty gold.
> no 3 | g40 | Children pay a coin to slide down the royal nose. The bishop paid for ten rides.
# fair-statue-vote | trap | g-30 m-1 | m1
! The town voted on the stone nose: 99 too big, 99 too small, one DUCK. Shall we pay for one more vote?
> no 2 | g16 | The duck decided about the stone nose, and now he is famous. People pay for his advice. It is always quack.
# fair-statue-pigeon | both | w-5 m2 | m1 b-4
! Coo! Nobody asked US! May the stone crown be flat, with a wooden wall for us? If not, we eat at the market.
# fair-statue-sneeze | ask | g-50 m4 | m-3
! An odd statue? That is a king one second before ACHOO! Buy my pepper for fifty gold, and all will see it. May it stay?
~ Your stone king still waits for his sneeze, under a sheet! May I buy the pepper, for fifty gold?
> yes 4 | g60 | Strangers say "bless you" to the statue and throw a coin. For good health, they think.
> no 2 | b-5 | Zahir left with his pepper, but there was a hole in the bag. The whole market sneezed into the cakes.
`);

COURT_TEXTS.push(`
# fair-mouse | ask | g-40 m3 | b-3 m-1
! Down here! We, the mice in your walls, want your navy, your crown, forty gold and all Thursdays. Yes? | |
# fair-mouse-thursday | both | g30 m-2 | m1 g-20
! Thursday belongs to the mice, so my ice cream must be tiny! May we have two Wednesdays? Two long work days!
# fair-mouse-navy | both | b5 m-2 | m1 b-2
! You gave our navy to the mice! An admiral as big as my thumb shouts at me. Must I salute? He pays in cheese.
# fair-mouse-strike | gift | b2 m1 | m-2
! The mice are on strike, and I stand in crumbs up to my knees! They want one biscuit. ONE! May I give it to them?
> no 0 | b-4 | The cook lost both shoes in the crumbs. The ants found them, and then the pantry.
# fair-mouse-cat | risk | m1 | m-1
! I sent my best cat to catch the mice, and they made him Minister of Cheese! May he stay? He does love cheese.
> yes 3 55% | b9 | The Minister of Cheese found nine lost cheeses. He knew where they were, he is a cat.
> yes 3 45% | b-8 m-1 | The Minister of Cheese counted the cheese. There is none. He cannot get out of his chair.
> no 2 55% | b5 | Boris the cat came home from the mice with a tiny hat. He also knows now where they keep their cheese.
> no 2 45% | b-4 | Boris the cat still thinks that he is Minister of Cheese. Last night he governed our pantry. It is empty.
# fair-mouse-visit | risk | m1 | m1
! The mice invite you, but you are too big! I can make you small for one hour. Or was it a year? Shall I?
> yes 2 60% | g50 | When the king was tiny, he saw under the big cupboard. A hundred years of lost coins!
> yes 2 40% | g-30 m-2 | The king's left foot is still as small as a mouse. He needs a second shoemaker.
> no 2 55% | g18 | The king lay with one ear in the mouse hole and heard a clink. Old coins roll about under the big cupboard.
> no 2 45% | b-4 | The mice talked into the king's ear for an hour. It was a shopping list, and most of it was cheese.
# fair-mouse-door | ask | w-10 m4 | m-4
! Nobody hears small wishes, so I shouted big ones. We only want a door, with a lamp. It is ten planks. May we? | |
~ We voted again! We want the sun, the sea and all Sundays. Or a small door with a lamp, from ten planks. Yes?
> yes 4 | g50 | The mice paid for their door: nine buttons, a ring and a bag of gold. It was their sofa.
> no 0 | w-5 | The mice voted all night, for the sun. The voting papers were made of table leg.
# road-train | ask | w-11 m3 | m-2
! My tea was always late, so I put wheels on the kettle. She ran off! May I lay long wooden rails for her?
> no 0 | w-4 | A kettle races through the town on wheels. Not every door was open in time.
# road-train-bed | both | m2 b-4 | m1 w-3
! A kettle raced past my bed and poured me a tea, dear! May she stop next time, for milk and four loaves? | |
# road-train-coffee | tempt | g40 | m1
! Toot! No time! I run on rails behind your town now! May I have coffee? I will earn more! And shake a bit!
> yes 2 | m-12 b-4 | The coffee train was so fast that the eggs on it became one big pancake. So did the post.
> no 3 | b5 | The train on camomile tea is very slow. The milk that it carries arrives as cheese. It is good cheese.
# road-train-station | trap | w-10 m-1 | m1
> no 2 | g15 | The train never stops at Gideon's station, but everybody comes to watch the jumps. He sells the seats.
# road-train-table | ask | w-6 m1 | w-9
! The station master wants a time table. Here it is: six planks of oak, four legs! All right? Longer costs more oak.
# road-train-yesterday | both | p8 b-9 | g20 m-1
! That coffee! I came in YESTERDAY, and nine guests met themselves! May they all stay? They all want supper.
> no 3 | g50 | The nine guests who left last week have paid their bill. They paid it twice.
# road-train-nap | both | p5 m-2 | m5 b-6
! It is the camomile! The train fell asleep, and her guests built a village. They only nap and eat! Shall I wake her?
# road-train-abroad | ask | g-50 m4 | m-3
! The train took me abroad! They have a king there, too. He looks like you! May I go again? The ticket is fifty gold.
> yes 4 | b12 | The librarian brought nine cakes from a land far away. Our baker says they look like hers.
> no 3 | g-16 | The librarian writes letters to the other king, who looks like you. They all come here, without a stamp.
`);

COURT_TEXTS.push(`
# road-winter | gift | m2 | m-1
> no 1 | w-4 | The small cold boy at the gate had to breathe out in the end. It took a big fire to open the gate again.
# road-winter-bears | trap | b-9 m-1 | w2
! The bears saw the snow on your shoe and went to bed. In MY bed! May I wake them up? They will be so hungry.
# road-winter-cream | tempt | g50 | b-2
! A small cold boy blew on my pea soup, and now it is ice cream! With ham! May he work for me? He sneezes a bit.
> yes 2 | m-12 b-5 | The whole town has a cold from the pea ice cream. It sneezes green.
# road-winter-uncle | ask | g-30 m2 | g-20 m-2
! My little boy ran away, and his first snow is on YOUR shoe! So you are his uncle, yes? Uncles buy mittens: thirty gold.
# road-winter-hide | both | g30 m-1 | m1 w-5
! I am the Big Winter, and my little boy ran away. Is he here? I pay in silver. Or I wait, and it gets cold.
# road-winter-wait | ask | b-2 w-7 m3 | m-2
! The Big Winter waits for her boy in my kitchen. My soup went CLONK! Shall I make tea? It takes a lot of firewood.
> no 0 | b4 | Little Winter went home. The kitchen floor is ice, and the cook is twice as quick.
# road-winter-stay | ask | w-13 m5 | m-4
! Mum says that I may do this winter all alone! May I do it here? I snow softly, but you must burn thirteen logs.
~ I snowed next door, but the king there shouts at every flake! May I snow here, please, while you burn thirteen logs?
> yes 4 | g60 | Children from nine towns came to play in the soft snow. The snowman sold them hot milk.
> no 0 | g-16 | It snows next door. All our children are there, with sledges and pocket money.
# road-winter-letter | gift | m4 | m1 g-5
> yes 4 | w9 | A present from Little Winter: nine frozen trees. The bow around them is an icicle.
# road-map | trap | g-40 m-1 | m1
! We four sailors do not talk. Who took the last biscuit? ME! It is hard as a rock. Quick, will you eat it?
> no 0 | g15 | An old biscuit went back into a sock. The king keeps his teeth, and the doctor's fee.
# road-map-knee | gift | m2 | m-1
> no 0 | w-3 | A captain worries about a knee. He walks up and down, and the pier is worn out.
# road-map-x | trap | b-9 | m1
! My quarter of our treasure map shows only water! May I draw a cross on it, and sail there with all your bread?
> no 2 | b5 | Old Nemo sailed out to see if his map of the water is right. It is. It was full of fish.
# road-map-crumb | both | b6 m-2 | m1 b-3
! We four do not talk, so nobody fishes! What is that in your beard? OUR old crumb? Say yes, and I shout!
# road-map-sock | gift | m3 | m-2
> no 1 | g-12 | A sock went crunch, crunch all night. In the morning the tired market gave everybody too much change.
# road-map-holes | tempt | g30 | m1
! Four sailors with four bits of a map bought four spades from me! Shall I sell them glue? It never comes off.
> yes 1 | m-12 | Four sailors glued to one map wanted to go home. They live in four different streets.
> no 2 | w-5 | The four sailors dug on, back to back. Their hole reached the pier, and the pier sat down in it.
# road-map-bottle | ask | w-10 m3 | m-2
! The treasure is a ship in a huge bottle, and somebody waves at us! May we bring it to you? The cart takes ten planks.
~ The crew in the bottle put up a sign: "Bored." May we bring the ship to you now? The cart still takes ten planks.
> no 2 | g15 | Everybody walks to the beach to wave at a ship in a bottle. The man with the hot chestnuts is very happy.
# road-map-cork | risk | g20 m1 | m2 g-10
! A hundred years in here, no wind, and somebody ate our last biscuit! Will you pull the cork? We are VERY hungry.
> yes 3 60% | g60 | The ship in the bottle paid for its place at the harbour. For a hundred years, all at once.
> yes 3 40% | b-12 m-2 | The sailors from the bottle came to supper. It was a hundred suppers, they had counted.
`);

COURT_TEXTS.push(`
# road-rainbow | trap | w-8 m-1 | m1
! A rainbow is stuck on your tower! I pulled, it went BOING, and a beam fell down. Shall I pull harder?
> no 0 | g18 | A rainbow in socks sits on the castle. People come from far away, and buy socks.
# road-rainbow-slide | both | m3 g-30 | g10 m-1
! We slide down your rainbow, right into the duck pond! Will you slide, too? In your thirty gold robe? Take the green!
# road-rainbow-thief | both | b3 m-2 | m1 g-20
! The green of your rainbow is gone, and they all look at ME! May the guards search my beard? My lunch is in it.
# road-rainbow-cow | tempt | g40 | b2
! I stole the green of your rainbow to paint this meadow, and a cow ate it! May I take the blue? We both get rich.
> yes 3 | b-9 m-9 | The blue is gone, and the fishermen mix up sea and sky. One boat is on a hill.
# road-rainbow-seat | both | m3 g-30 | g20 m-2
! That rainbow fell off our washing line, and its green is gone! Turn around, sire? It may cost you a robe of thirty gold.
# road-rainbow-back | ask | w-8 m2 | b-5 m-1
! That rainbow fell off our washing line, and your cow wears its green! May we pull both up? Eight planks may come along.
# road-rainbow-clouds | risk | m1 | b-2 m-1
! The clouds are not cross, dear. They queue in my bedroom for the rainbow! May they slide? They are rather wet.
> yes 3 60% | b13 | The clouds slid over every field and watered it twice. The turnips are as big as chairs.
> yes 3 40% | w-8 m-3 | A fat cloud slid off the rainbow and into the wood store. The wood has fish in it now.
# road-rainbow-pot | both | g70 b-2 | m-1
! The rainbow ends in a pot of gold, really! But my duck sits on it. May I ask her up? She wants a bun and a bath.
> no 5 | g70 | The duck has hatched the gold. Thirteen little coins walk behind her to the pond.
# place-moles | ask | g-40 m2 | w-3 m-2
! We live under your hall. Our sky is your floor, and you STAMP! Will you buy slippers for your people? It is forty gold.
# place-moles-broom | ask | b-8 m3 | m-2
! THUMP! That was our broom. We have nine more! Shall we make peace at the edge of the rug? You bring the cake.
> no 0 | g15 | Ten brooms knock from below all night. Old coins jump out of the cracks in the floor.
# place-moles-rug | both | m3 g-30 | g20 m-2
! A treaty! What is over the rug is yours. What is under it is ours, lost coins, too. Will you sign?
# place-moles-dance | both | g30 m-1 | m3 g-30
! The moles knock from below. My miners dance all night and sleep all day! Shall I knock back, nicely?
# place-moles-queen | risk | g-20 m1 | m-1
! I am the queen of down, you are the king of up. Will you buy me a hat for twenty gold and show me this "sun" of yours?
> yes 3 60% | g60 | The mole queen loved the sun. She bought four hundred straw hats at our market.
> yes 3 40% | b-7 m-2 | The mole queen has a red nose from the sun. Her moles pulled all our carrots down from below.
> no 2 55% | g16 | The queen of the moles saw a lamp and thinks that it was the sun. She bought nine of them at our market.
> no 2 45% | b-4 | The queen of the moles made her own hat from a cabbage. Now every mole wants one from our field.
# place-moles-embassy | ask | w-12 p2 m3 | m-4
! My queen would like a door into your hall, with a flag and a bell. May I live in your floor? You need new boards.
~ I have packed my hat and nine worms. It is only one small hole, and some new boards! May I live in your floor?
> yes 4 | g50 | The mole ambassador tidied up under the hall. He found every coin that you ever dropped.
> no 0 | g-16 | His queen is cross. What falls through our floor stays down there now. Mostly coins.
# place-moles-sunday | both | b13 m-2 | m-1
! Nobody rules down here on Sundays! Will you do it? We pay in turnips, but your free day is gone.
> no 4 | b13 | The turnip king of the moles made his first law: a gift for the neighbours. A big one.
`);
