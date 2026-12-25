// What the four of court/echoes.js cost, what comes of them, and what they say before their question. How the rows are
// written: see court/weights.js and court/talk.js. All of them come back because of an answer, some of them much later.
COURT_TEXTS.push(`
# special:regular:velvet-offer-puppy | tempt | g300 | -
! I want your small dog. I pay a lot. I have a glass case in his size. Will you sell him to me? |  |
> yes 1 | m-14 | You sold your small dog, and his place is empty. The cook put down his bowl all the same.
> no 1 | b5 | You did not sell your small dog. The cook was so happy that she baked a cake.
# special:regular:velvet-offer-cat | tempt | g260 | -
! Your cat does not like me at all! I pay a lot for her. She gets a cushion behind glass. Will you sell her to me? |  |
> yes 1 | m-11 b-6 | You sold your cat. The mice had supper in the big hall. They sat at the table.
> no 0 | g15 | The cat took the baron to the door and kept his glove. It has a gold button.
# special:regular:velvet-offer-hen | tempt | g220 | -
! I have forty crowns, and nobody walks around them. I pay a lot for your hen. Will you sell her to me? |  |
> yes 1 | m-9 b-5 | You sold your hen. The guard still looks into his helmet every morning. There is no egg in it.
> no 0 | b4 | The hen is proud. She laid an egg on your throne and waited. Then she laid some more.
# special:regular:velvet-offer-goose | tempt | g280 | -
! Your goose really meant it! Nobody ever bites me at home. I pay a lot for him. Will you sell him to me? |  |
> yes 1 | g-60 m-8 | You sold your goose. At night a thief walked through the gate, and nobody honked. Sixty coins are gone.
> no 0 | g-10 | The goose bit the baron again. Then he bit the rent man, who ran away with the rent.
# special:regular:velvet-offer-ghost | tempt | g500 | -
! It is the ghost of your grandfather. He still cooks for you! I pay a lot for him. Will you sell him to me? | He walked through my glass case, twice. I asked him to stay in it. |
> yes 1 | m-14 b-6 | You sold the ghost of your grandfather. Nobody stirred the soup at midnight, and it burned.
> no 1 | b6 | You did not sell the ghost of your grandfather. He was so happy that he cooked all night.
# special:regular:velvet-offer-dragon | tempt | g600 | -
! Your dragon sneezes when you laugh! My dragons are all stuffed. I pay a lot for him. Will you sell him to me? |  | No. He has just put his tail on your foot. I see.
> yes 1 | m-16 w-8 | You sold your small dragon. Somebody laughed at breakfast, and nobody sneezed. It was very quiet, and cold.
> no 0 | w-3 | The small dragon was so happy that he sneezed. The table was old, and it burned well.
# special:regular:velvet-more-puppy | tempt | g480 | m1
! I cannot sleep. I pay much more now. I have never said please before. Please, will you sell him? |  | No. I knew it on the stairs. But I had to ask.
> yes 1 | m-17 | You sold your small dog. The milkman stopped at the gate and waited for him to bark. Then he drove on.
> no 0 | b4 | The baron had brought sausages for the dog. The dog shared them with you. Nearly.
# special:regular:velvet-more-cat | tempt | g420 | m1
! I went home, and it was so quiet. Nobody there looks away from me. I pay much more. Will you sell her? | She walks in front of me. I think that she has bought me. | She turned her back to me, for the last time. I shall miss it.
> yes 1 | m-13 b-8 | You sold your cat. The mice moved up to the first floor. One of them sat on the throne.
> no 2 | g20 | You did not sell your cat. The baron sent her a silver bowl. She drinks from your cup, so we sold the bowl.
# special:regular:velvet-more-hen | tempt | g350 | m1
! But nobody walks around her! I pay much more for yours now. Will you sell her to me? |  |
> yes 1 | m-11 b-6 | You sold your hen. People still walk around the place where she used to stand.
> no 0 | g16 | The baron walked around the king, as in a museum. Then he paid for a ticket.
# special:regular:velvet-more-goose | tempt | g440 | m1
! The first bite is nearly gone. I look at it every evening. I pay much more now. Will you sell him to me? |  |
> yes 1 | g-70 m-10 | You sold your goose. Thieves came to the gate and said: friends. The guard let them in. The gold is gone.
> no 0 | g18 | The merchants saw how the goose bit the baron. They pay the toll at once now.
# special:regular:velvet-more-ghost | tempt | g800 | m1
! I put out soup for my own grandfather. He never came. I pay much more for yours. Will you sell him to me? |  | Yes. I would not sell him, either.
> yes 1 | m-17 b-8 | You sold the ghost of your grandfather. Half the castle lay awake and listened for him.
> no 2 | b5 | You did not sell the ghost. He sent the baron his best recipe. The baron sent back a full basket.
# special:regular:velvet-more-dragon | tempt | g950 | m1
! I laughed, and nothing sneezed. It was so quiet. I pay much more now. Will you sell him to me? | He looks at you. Please laugh once more for him. | Then please laugh now, just once. I want to see him sneeze.
> yes 1 | m-19 w-9 | You sold your small dragon. A child brought him a log. It lies on the carpet, and nobody picks it up.
> no 0 | w5 | You laughed, and the dragon sneezed. The stove is on, and the baron warms his hands.
# special:regular:velvet-back-puppy | both | g-200 m13 | m-5
! Your dog does not eat. He lies at the door and waits for you. I want my gold back. Will you take him home? | He pulled me all the way here. Look at him! | Then I sit down on the floor beside him. It is cold.
> no 9 | m9 | You did not take your small dog back. He walked home alone, for three days. He is very thin, but he is here.
# special:regular:velvet-back-cat | both | g-170 m10 | m-4
! Your cat always sits with her back to me. I want my gold back. Will you take her home? |  | She heard it. She does not turn around any more.
> no 4 | m-5 | You did not take your cat back. She sits in the baron's window and looks at your castle.
# special:regular:velvet-back-hen | both | g-140 m9 | m-3
! Your hen has filled her glass case with eggs. There is no room for her head. I want my gold back. Will you take her? | Look, there she goes! And everybody walks around her! | Then I must buy a bigger case.
> no 4 | m-4 | You did not take your hen back. An egg came with the post, wrapped in velvet. It was cold.
# special:regular:velvet-back-goose | both | g-180 m9 | m-3
! Your goose is not happy. He shouts at his own face in the glass. I want my gold back. Will you take him home? | He saluted your guard! He never saluted me. | Then I put a cloth over his glass. He will think that it is night.
> no 4 | m-4 | You did not take your goose back. On quiet nights we hear a honk from far away. The guard salutes it.
# special:regular:velvet-back-ghost | both | g-320 m13 | m-5
! The ghost always puts a bowl on the table for you. I want my gold back. Will you take him home? | He gave me soup to take home. It is for my own grandfather. | Then I sit down in your place. He will notice it.
> no 4 | m-6 | You did not take the ghost of your grandfather back. The cook put his spoon away. Nobody asked why.
# special:regular:velvet-back-dragon | both | g-400 m15 | m-6
! Your dragon has made no fire since he left you. The doctor is worried. I want my gold back. Will you take him? |  | Then I will tell him jokes. I only know three.
> no 4 | m-7 | You did not take your dragon back. His doctor sent a short letter. The guard read it and took off his helmet.
# special:regular:velvet-sit | ask | b-2 m4 | -
! I know that you give your guests bread. May I sit on your step and eat with you? | Something warm sat down on my foot. I will not move until Friday. | Then I listen at the door for a while. It sounds so alive in here.
> no 0 | g-14 | The baron stood at the door. The merchants thought it was a long queue, and they left.
# special:regular:velvet-sit-2 | ask | b-3 m4 | m-1
! At home everything stands behind glass, and nobody talks. I brought a cushion. May I stay for supper? | I have never sat so low. I can see all the faces from here. | Then I eat at home. I have nine hundred things there. None of them talks.
> no 0 | g-14 | The baron forgot his cushion. A guard tried it, and now all the guards want one.
# special:regular:velvet-sit-3 | gift | m3 | m-1
! The thing in it fell over. Now I know how it sounds! May I tell you about it? |  | It can wait. I say it to myself on the way home. Cling.
> no 0 | g-8 | The baron tried the sound again with your lamp. Cling. Now you need a new lamp.
# special:regular:velvet-gives | gift | g200 m3 | m-1
! Most of my things flew or ran away. This one was too heavy to run. It is a gift for you. Will you take it? | Put it in a place where people can touch it. | Then I keep it, and I put a plant on it. A live one.
> no 4 | b3 | You did not take the baron's heavy gift. He put a plant on it. It grew tomatoes, and he sent you the first.

# special:regular:dagny-dig-1 | risk | g-60 | -
! SILVER sleeps under your yard! May I dig it up? You must pay me now, and again when I am deeper! |  |
> yes 1 | m-4 | You let Dagny dig for silver. KLONK. She digs all night. KLONK. Nobody can sleep.
> no 2 | b-3 | You did not let Dagny dig. Now the big soup spoon is gone. Something goes tick, tick under your yard.
# special:regular:dagny-dig-2 | risk | g-90 w-3 | -
! But there is water, and I found an old boot! I need a pump! Will you give me gold and wood for it? | The pump goes flup! You will get used to it! People tell me so! |
> yes 2 | m-5 | You paid for Dagny's pump. It says flup, day and night. The whole street breathes with it.
> no 3 | m-3 b-4 | Dagny got no pump, and the hole stayed open. A cow fell in. It is well, but it moos day and night.
# special:regular:dagny-dig-3 | risk | g-140 w-5 | -
! And now it RINGS when I knock! I need gold and wood again, for the last time! I said that before! Do I go on? |  |
> yes 1 | m-5 | You let Dagny dig on. At midnight the whole castle jumped. It stands a little more to the left now.
> no 3 | w-4 m-3 | You stopped Dagny. She sits at her hole and looks down. She does not say anything. That is new.
# special:regular:dagny-spoon | risk | g-50 | -
! The silver still snores down there! Will you buy me a new shovel? If not, I fill in the hole! | It was a good spoon! Now it is very flat! |
> yes 1 | m-3 | You bought Dagny a shovel. KLONK. After the spoon it sounds almost like music. Almost.
> no 3 | w-4 | Dagny filled in her hole. She put a sign on it: "It was still snoring."
# special:regular:dagny-vein-1 | both | g170 m-9 | g80 m1
! It is as thick as my arm! By night I get much more of it, but it is LOUD! Shall I dig day and night? | Tell the town to sing! Then nobody hears me! | Good! Then I sleep at night, too! I forgot how to do it!
> no 0 | - | The silver comes up by day, one bucket after the other. At night the town snores.
# special:regular:dagny-vein-2 | both | g190 m-10 | g90 m1
! The neighbours sent me a pillow for my hammer! It is still loud! Shall I dig day and night? |  | They clapped! I heard it through the floor!
> no 0 | - | The silver waits around the corner until breakfast. Then it comes up, well rested.
# special:regular:dagny-vein-3 | both | g220 m-12 | g110 m2
! If I dig at night, we get more of it! But nobody sleeps! Or I do it slowly, by day! Shall I hurry? |  | Slowly, then! I will say goodbye to every piece!
> no 0 | - | She shakes hands with every piece of silver, and puts it into your chest.
# special:regular:dagny-deep | risk | - | g60 m4
! Something shines yellow behind the wall, like gold. It also breathes. Shall I hit the wall two more times? |  |
? g380 | -
> yes 1 40% | g380 m4 | You let Dagny hit the wall two more times. There was a lot of gold behind it! It was only wind that breathed.
> yes 1 60% | g-120 b-8 m-10 | You let Dagny hit the wall two more times. A bear and her nine children came out! They ate and broke a lot.
> no 2 | b8 m2 | The hole has filled with sweet water. Dagny sits beside it and sells it by the cup, for nothing.
> no 0 | - | Dagny put the stone back. She gave you some last silver from the edge.
# special:regular:dagny-boot | ask | g-20 m2 | m-1
! The boots were alone for so many years! They need new laces and a place by the fire! Will you pay for it? |  | Then I wear them! One is much older now!
> no 0 | w-4 | One boot wants to go left, and one wants to go right. Dagny fell over your fence.
# special:regular:dagny-floor | both | g-30 m3 | m-2
! Now my hole is under your throne! Will you pay for a strong beam? If not, you must sit very lightly! |  |
> no 3 | w-6 | You paid for no beam under your throne. Then you had more cake. The throne sank into Dagny's hole.

# special:regular:wim-captain | gift | g150 m5 | m-1
! With dry shoes I ran and caught a ship. Now I am its captain! This chest is my thanks. Will you take it? | The lid squeaks. I like that. | Then I put it by the fire, where I once stood.
> no 1 | g15 | You did not take Captain Wim's chest. It stood by the fire. People took what they needed and left the rest.
# special:regular:wim-closed | both | b-3 m2 | m-4
! Now I am a captain. I have a ship and nine hungry men. May we sit down and eat your bread today? | Good. Then I forget the first time. I only count this one. | I see. So it was not my wet shoes.
> yes 6 | g110 m4 | You gave Captain Wim a place and bread. He sent a chest of gold. On the lid stands: thank you for today.
> no 5 | g-60 b-6 | You sent Captain Wim away again. His ship took your bread and gold to another king.
# special:regular:wim-storm | both | b-9 m3 | m-3
! We cannot stay at sea tonight. May we all sleep on your floor? We also need a lot of bread. |  | Then we sail through the storm. The goat will be angry with you.
> yes 3 | g50 | You let Captain Wim's men sleep here. They mended your roof and left some coins under a pillow.
> no 2 | b-4 | You had no room for Captain Wim. He is safe, but his angry goat came back. It ate your cabbages.
# special:regular:wim-salt | risk | w-10 | -
! I know an island without trees. Its people will pay you well for wood. The sea is wild. Will you give me some? |  | Then the people on the island go on sitting on stones.
? w-10 g80 | -
> yes 4 75% | g80 | You gave Wim wood for the island without trees. The people there paid you well! They built a bench.
> yes 4 25% | m-1 | You gave Wim wood for the island without trees. It fell into the wild sea. A whale plays with it now.
> no 4 | g15 | The people on the island without trees have sent you a stone, to sit on. The mason paid well for it.

# special:regular:moth-caught | both | m2 | g30 m-2
! I only took a candlestick, and it was ugly. May I go out through the door? If not, it is the dungeon. | You should count your spoons, king. Not today. But sometimes. | All right. Has the dungeon got a window?
> yes 3 60% | g-30 | You let Moth the thief go. The ugly candlestick is gone again. There is a flower in its place.
> yes 3 40% | m3 | You let Moth the thief go. This morning the ugly candlestick was back at the door, and very clean!
> no 0 | - | Moth is in the dungeon. You sold the ugly candlestick, so that nobody steals it again.
# special:regular:moth-bread | both | b-4 m3 | m-5
! I took bread for four small children at the mill. They are hungry. May I go? If not, it is the dungeon. | They say thank you. They do not know who gave it. | Then somebody else must bring them this bread. Now, please. It is still warm.
> no 0 | b-3 | Moth is in the dungeon. The guard brought the bread to the mill, and then some more.
# special:regular:moth-chair | both | m3 | g20 m-3
! I sat down on your throne last night, only once. Then I fell asleep. May I go? If not, it is the dungeon. | It is a hard chair, king. I thought that it was soft. |
> no 0 | - | Moth is in the dungeon. Old coins fell out of your throne. She had missed them.
# special:regular:moth-purse | ask | g-50 m2 | -
! This is your purse. I stole it, and I bring it back. I know every thief. Will you pay me to guard your gold? | Then I sit on the roof. If you hear something, it is not me. | I would say that, too. Count your purse, king.
> yes 3 | m4 | You pay Moth to guard the town. She sits on the highest chimney, and people sleep well.
> no 4 | g-150 m-3 | You had no work for Moth. The chest is empty now, and a dandelion lies in it. She had asked first.
# special:regular:moth-bars | ask | g-50 m3 | -
! Your lock opens with a spoon! I only stayed because it was warm. Will you pay me to guard your gold? | Then I sleep by day now. Your guard does that, too. | Then I do not wait for the soup.
> yes 3 | m4 | You pay Moth to guard the town. She sits on the highest chimney, and people sleep well.
> no 2 | g-60 | You had no work for Moth. The dungeon is empty now, and it is clean. Sixty of your coins are gone, too.
# special:regular:moth-uncle | both | g-120 m5 | m-2
! Tonight my uncle comes to steal your gold. He taught me everything. May I look away, just this once? | He takes only what he needs. I told him so. | Yes. I knew that you would say it. That is why I asked you.
> no 2 | g60 m-2 | You told Moth not to look away. She caught her uncle, and he gave everything back. She has not eaten since.
# special:regular:moth-mill | ask | g-20 m4 | m-1
! Four small children live there, and they have no light. Will you pay for candles for them? |  | Then I go and tell them what I see from my roof.
> no 2 | g-15 | You gave the children no candles. Moth sat with them in the dark. Meanwhile a thief came to your chest.
# special:regular:moth-nothing | gift | m3 | m-1
! I counted the chimneys. There is one more than last week. It is a good town. May I say that? |  | All right. I only said it to you.
> no 1 | g-6 | You sent Moth back to work. She sat with her back to the town. So nobody saw who took your washing.
`);

// One log is one log, also in a town: weeks later he still knows how many it were.
EXACT_TEXTS.push(`
# special:regular:wim-warm | ask | w-1 m1 | -
! May I stand by your fire until they are dry? You must put a little more wood on it. | Ssss. Did you hear that? That was my left shoe. | Then I walk on. My shoes are only loud. They are not cold. Not very.
> no 0 | g-5 | Wim's wet shoes went through the whole hall. You must pay to have the carpet washed.
`);

TALK_TEXTS.push(`
// Baron Velvet: whispers, touches everything with one finger, has everything and is loved by nothing
special:regular:velvet-offer-puppy > (nod) Ssh. Do not wake the dog. I am Baron Velvet. | I collect what other people love.
special:regular:velvet-offer-cat > I am Baron Velvet. I collect what other people love. | Your cat saw me and looked away. Magnificent!
special:regular:velvet-offer-hen > I am Baron Velvet. I collect what other people love. | You walk around your hen! Everybody does!
special:regular:velvet-offer-goose > (hop) I am Baron Velvet. I collect what other people love. | Look at my finger! Your goose bit me!
special:regular:velvet-offer-ghost > I am Baron Velvet. I collect what other people love. | Something cold just gave me a scarf!
special:regular:velvet-offer-dragon > (nod) I am Baron Velvet. I collect what other people love. | Your dragon burned a hole in the carpet.
special:regular:velvet-more-puppy > Baron Velvet again. You did not sell me your small dog. | I cleaned his glass case all the same.
special:regular:velvet-more-cat > Baron Velvet again. You did not sell me your cat. | I try not to look at her now. Has she noticed?
special:regular:velvet-more-hen > Baron Velvet again. You did not sell me your hen. | So I bought another hen, a better one.
special:regular:velvet-more-goose > (hop) Baron Velvet again. You did not sell me your goose. | He bit me again today. Only twice!
special:regular:velvet-more-ghost > Baron Velvet again. You did not sell me your grandfather's ghost. | I even learned to cook a little.
special:regular:velvet-more-dragon > Baron Velvet again. You did not sell me your dragon. | I told myself a joke at home. A good one.
special:regular:velvet-back-puppy > (shake) It is Baron Velvet. You sold me your small dog. | I thought that he would be the same dog.
special:regular:velvet-back-cat > It is Baron Velvet. You sold me your cat. | I read to her. I sang to her. I said sorry.
special:regular:velvet-back-hen > (shake) It is Baron Velvet. You sold me your hen. | She does not talk any more. It is so quiet.
special:regular:velvet-back-goose > It is Baron Velvet. You sold me your goose. | My windows are broken, and he bit me all week. I love it!
special:regular:velvet-back-ghost > It is Baron Velvet. You sold me the ghost of your grandfather. | But he calls me by YOUR name.
special:regular:velvet-back-dragon > (shake) It is Baron Velvet. You sold me your small dragon. | Feel his glass case. It is cold.
special:regular:velvet-sit > I am Baron Velvet. Do not get up. I have no purse with me, and I buy nothing today.
special:regular:velvet-sit-2 > (nod) It is me again, Baron Velvet. I counted your stairs. There are 61, and I like all of them.
special:regular:velvet-sit-2^yes > (nod) It is me again, Baron Velvet. You let me sit on your step. It was the best day of my year.
special:regular:velvet-sit-2^no > (nod) It is Baron Velvet again. I could not sit on your step last time. I counted the stairs.
special:regular:velvet-sit-3 > It is me, Baron Velvet. You know my nine hundred glass cases. | I opened one of them!
special:regular:velvet-gives > (hop) It is me, Baron Velvet! I ran up the stairs! | I have opened ALL my glass cases!

// Dagny Underfoot: cheerful, covered in earth, measures everything in kings, cannot be stopped
special:regular:dagny-dig-1 > (hop) I am Dagny! I dig! | Stand still! Do you feel that under your shoe? It snores!
special:regular:dagny-dig-2 > (hop) Dagny here! You let me dig for the silver! My hole is as deep as four kings! | No silver yet!
special:regular:dagny-dig-3 > Dagny here! I dig for your silver. My hole is as deep as ten kings now! | It is warm down there!
special:regular:dagny-spoon > (hop) Dagny here! You did not want me to go on. Your guard took my shovel! | So I dig with a soup spoon!
special:regular:dagny-vein-1 > (hop) KING! KING! KING! It is Dagny! | You let me dig, and I found it! SILVER!
special:regular:dagny-vein-2 > Dagny here! There is more silver! It goes on around the corner! | I put a chair there for you!
special:regular:dagny-vein-2^yes > Dagny here! I dug day and night, and there is still more silver! | The neighbours are cross!
special:regular:dagny-vein-2^no > Dagny here! I dug only by day, and everybody slept well! | There is still more silver!
special:regular:dagny-vein-3 > (nod) Dagny here! There is only a little silver left! | I am a bit sad!
special:regular:dagny-deep > (shake) Sst. It is Dagny. Today I speak softly. | The silver is gone, but there is something behind it.
special:regular:dagny-boot > (hop) Dagny here! I found an old left boot in my hole! | And now I found the right one, too!
special:regular:dagny-floor > Dagny here! I must tell you something. Please do not look at the floor! | I dug the wrong way!

// Wim Wetfoot: says little, notices everything, forgets nothing
special:regular:wim-warm > (nod) I am Wim. Sorry about your carpet. I fell into the river, and my shoes are full of water.
special:regular:wim-captain > (nod) You do not know me, do you? I am Wim. You let me dry my wet shoes by your fire.
special:regular:wim-closed > (glare) I am Wim. My shoes were wet. You did not let me stand by your fire.
special:regular:wim-storm > It is me, Captain Wim. A big storm is coming. | I have nine men and a goat.
special:regular:wim-salt > (nod) It is me, Captain Wim. My shoes are dry. You are the only one who asks.

// Moth: speaks softly, keeps her hands behind her back, says "king" like a first name
special:regular:moth-caught > (nod) Good evening, king. I am Moth. I steal at night. | Your guard caught me. He runs well.
special:regular:moth-bread > It is only me, king. Moth, the thief. Your guard can put the sword away.
special:regular:moth-chair > (shake) It is me, king. Moth, the thief. I took nothing this time. Look at my pockets.
special:regular:moth-purse > It is me, Moth. You let me go last time, king. | Today I came in through the door. It is much shorter!
special:regular:moth-bars > (nod) Good morning, king. It is Moth. You put me in the dungeon. | I oiled the door. It was so loud.
special:regular:moth-uncle > It is Moth, king, your guard on the roof. I see everybody who comes at night.
special:regular:moth-mill > It is Moth, king, your guard on the roof. The night is clear, and I can see the mill.
special:regular:moth-nothing > (nod) It is only Moth, your guard on the roof. Nothing happened. I wanted to say that once.
`);
