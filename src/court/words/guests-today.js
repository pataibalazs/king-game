// The guests of today, see quests/todays-cast.js: what is at stake when they come, and what they say before they ask. Here nobody says
// how much something costs before the king has answered, so each question stands here once more without the number. What they say
// afterwards stays as it is there. The rows are read as in guests-owner.js and talk-1.js.
EXACT_TEXTS.push(`
// ---- Granny Turbo wants to break a world record. Any of them will do
# granny-purl#0 | ask | = | -
! I want to break a world record in knitting, on one leg. Will you pay for my wool? |  |
> no 2 | g-12 | Granny Turbo took the wool out of your curtains. The scarf is long, and the hall is cold.
# granny-purl#1 | ask | = | -
! I want to break a world record in pancakes. Will you pay for the flour? |  |
> no 1 | b-5 | Granny Turbo took your flour for her pancakes. She threw them so high that they are still up there.
# granny-purl#2 | ask | = | -
! My tea tray needs wheels, for a world record down the castle hill. Will you pay for them? |  |
> yes 3 | b4 | Granny Turbo brings the bread on her tea tray now. It is still hot when she has passed.
> no 2 | w-5 | Granny Turbo went down the hill without wheels and without brakes. Your fence stopped her.
# granny-purl#3 | ask | = | -
! I want to break the world record in napping. Will you pay for a good cushion? |  |
> no 2 | b-4 m-2 | Granny Turbo naps in your throne room now. She snores, and she eats in her sleep.
# granny-purl#4 | ask | = | -
! I want to break a world record, with cats on my lap. Will you pay for their fish? |  |
> no 1 | b-6 | The cats of Granny Turbo found no fish. Then they found your pantry.

// ---- Coco Splatt paints, and does not know why either
# paloma-daub#0 | ask | = | -
! I sell you my best picture, and the wall that it is on. Will you buy it? |  |
> yes 3 | g35 m2 | People pay a coin to see Coco's wall. They ask which side the picture is on.
> no 2 | g-15 | Coco sold the wall with the picture to somebody else. It was your wall. You had to build a new one.
# paloma-daub#1 | trap | = | -
! My new picture is so big that it needs its own room. Will you buy it? |  |
> yes 2 | m-3 | Coco's wet picture fell off the wall at supper. The guests are blue now, and so is the soup.
> no 3 | g25 | A duke bought Coco's big picture. It broke our gate on the way out, and he paid twice for that.
# paloma-daub#2 | both | = | -
! Strangers want to come in and laugh at your pictures. They pay for it! May they? |  |
> yes 2 | m-3 | The strangers laughed at the pictures. Then they saw your portrait. They are still laughing.
> no 2 | g-10 | Nobody may laugh at the pictures. So people laugh at the door, and we had to paint it.
# paloma-daub#3 | ask | = | -
! I paint you from behind, very large, and you pay for it. Shall I? |  |
> yes 3 | g45 | People queue to see the picture of your back. They say that it looks very kind.
> no 3 | g12 m-1 | Coco painted the empty throne instead of you. People pay to see it. They say that it rules well.
# paloma-daub#4 | risk | = | -
! Shall I sell a rich lady my old apron as a picture? Then I share the gold with you. |  |
> yes 3 60% | m2 | The rich lady showed Coco's apron to all her friends. They laughed, and each of them wants one.
> yes 3 40% | g-45 | The rich lady washed the apron, and it was only an apron. She wants her gold back.
> no 2 | g10 m1 | The cook wears Coco's old apron now. A rich lady paid him to turn around in it.

// ---- Big Gourdon only waters them
# odo-bigpumpkin#0 | ask | = | -
! My giant pumpkin needs a new home, far away from my bed. Will you buy it? |  |
> yes 4 | b6 | The pumpkin in the castle had small ones. We ate them. It has not noticed yet.
> no 2 | b-5 | Gourdon's pumpkin rolled through your field at night. It was looking for a friend.
# odo-bigpumpkin#1 | both | = | -
! Somebody lives in my new pumpkin, and they want a king. Will you buy it with everybody inside? |  |
> yes 3 | b-4 | The people in the pumpkin came to supper. They brought their own door.
> no 3 | g15 | The people in Gourdon's pumpkin have opened an inn. They pay taxes through the letter box.
# odo-bigpumpkin#2 | both | = | -
! May I sell my pumpkin soup at your gate? We share what it brings. |  |
> yes 1 | m-2 | The pumpkin soup ran over in the night. The whole gate is orange, and so are the guards.
> no 1 | b3 | Gourdon ate his whole soup alone, because you said no. He cannot get up. We got the last bowls.
# odo-bigpumpkin#3 | tempt | = | -
! Do you want half of the prize money? Then half of the pumpkin is yours, too, says the judge. |  |
> yes 2 | g-35 | The judge has sent you a bill for his finger. Half of the pumpkin is yours, and that half bit him.
> no 2 | b5 | Gourdon's pumpkin kept the whole prize. It bought a bigger field, and we get the turnips.
# odo-bigpumpkin#4 | ask | = | -
! My pumpkin pushes the church out of the village. Will you pay for a longer fence? |  |
> yes 3 | m2 | The church stands still again. The bell rings on time, and Gourdon's pumpkin hums along.
> no 2 | w-7 | Gourdon's pumpkin has pushed the church into your stable. The horses sing now.

// ---- Diogenes needs nothing. That is what makes him so expensive
# a-quiet-stranger#0 | both | = | -
! I am looking for an honest man. May I come in with my lamp and look at everybody? |  |
> yes 1 | g14 m-2 | Diogenes found no honest man in the castle. But he found the gold that the clerk had hidden.
> no 2 | g-12 m-1 | Diogenes looks for his honest man at your gate now. The traders saw his lamp and went home.
# a-quiet-stranger#1 | both | = | -
! I want to tell your people that nobody needs a house. May I speak at the market? |  |
> yes 2 | w8 g-12 | Some families live in barrels now, thanks to Diogenes. They gave us their doors, and pay no rent.
> no 2 | b-4 | Diogenes told it to your cook instead. The cook lives in a barrel now, and supper is late.
# a-quiet-stranger#2 | both | = | -
! People own too many things. May I teach them to drink without a cup? |  |
> yes 2 | g12 m-1 | Nobody needs a cup now, says Diogenes. So you sold them all. Soup is difficult.
> no 3 | g-10 | Everybody kept their cups, and now they want plates, too. The potter has sent you the bill.
# a-quiet-stranger#3 | gift | = | -
! You stand in my sun, king. Will you take one step to the left? |  |
> yes 1 | m2 | The king stepped out of the sun for a man in a barrel. People talk about it, and they smile.
> no 1 | g-10 m-2 | The king keeps the sun for himself, people say. Your portrait got a beard. We paid for a new one.
# a-quiet-stranger#4 | both | = | -
! I have plucked this hen. May I show her to your people, and call her a man? |  |
> yes 2 | b4 m-1 | The plucked hen of Diogenes was a man for two days. She voted. Then the cook found her.
> no 1 | b2 | You did not want to see the hen of Diogenes. So he ate her. He sent you the soup.
# a-quiet-stranger#5 | both | = | -
! May I sit beside your statue and ask it for bread all day? It is good practice. |  |
> yes 2 | b-4 | People saw Diogenes beg from your statue. They felt sorry for the statue, and gave it our bread.
> no 2 | b-4 m1 | Diogenes begs from you now, and not from the statue. He gets your breakfast every morning.
# a-quiet-stranger#6 | both | = | -
! May I say at your market that nobody needs a border? Your guards will not like it. |  |
> yes 3 | p2 g-10 | Diogenes said that there is no border. Two people walked in, and the customs man walked out.
> no 3 | g8 | The border stays, and everybody pays there. Diogenes walked round it. It is a short border.

// ---- Midnight Mittens brings something. He does not say what
# midnight-mittens#0 | ask | = | -
! Mrow? (He wants a law: black cats bring GOOD luck. Will you sign it?) |  |
> yes 2 | g12 | Black cats bring good luck now, by law. Everybody pays a coin to meet one. He takes half.
> no 2 | b-4 | You did not sign the law for black cats. He walked across the path of the baker. Twice.
# midnight-mittens#1 | risk | = | -
! Mrow? (The black cat wants to go out tonight and bring you something. Do you open the door?) |  |
> no 1 | w-3 | You did not open the door for the black cat. He opened it himself. It was a good door.
# midnight-mittens#2 | tempt | = | -
! Mrrr? (The black cat wants to look into somebody's cupboard for you. May he?) |  |
> yes 2 | m-2 | Somebody saw a black cat with something in his mouth. He walked straight to the castle.
> no 2 | b-4 m1 | The black cat only sat in front of the cupboard. The family gave him a name, and all our fish.

// ---- Lord Redtape has a form for that
# chancellor-quillby#0 | ask | = | -
! My forms lie on the floor, and people sign my shoes. May we build a shelf for them? |  |
> yes 3 | g18 | Lord Redtape found an old bill on his new shelf. Somebody owed us money, and now he has paid.
> no 0 | - | Lord Redtape dropped his forms at the door. They are all over the hall.
> no 2 | g-10 | The forms of Lord Redtape blew out of the window. Every one that came back was a bill.
# chancellor-quillby#1 | trap | = | -
! I want a law: puddles must keep to the left. Will you sign it, and pay for the signs? |  |
> yes 2 | g15 m-4 | The puddles do not read. So everybody pays who steps into one on the right. Nobody laughs any more.
> no 2 | w5 m1 | The puddles lie where they like. Lord Redtape had painted his signs already. They burn well.
# chancellor-quillby#2 | tempt | = | -
! Everybody with a loud goose must pay, says an old law. Shall I collect the money? |  |
> yes 2 | m-4 | People hide their geese in the cellar, because of the goose law. The whole town honks from below.
> no 2 | b3 | The geese may be as loud as they like. One of them woke the baker, and the bread was saved.
# chancellor-quillby#3 | ask | = | -
! People never stand in line. Will you pay for a rope and a bell, so that they learn it? |  |
> yes 2 | m2 | People love the new queue. Some stand in it every day. They do not know what it is for.
> no 1 | w-6 m-1 | Everybody came through the gate at once. The gate is wider now, and it does not close.
# chancellor-quillby#4 | tempt | = | -
! A collector pays well for the stamps of a king. May I sell him some of ours? |  |
> yes 3 | g-30 | Somebody writes letters with your stamp. You have ordered a boat and a very large bed, it seems.
> no 3 | g10 | The man who collects stamps came back. He only wanted to lick one. He paid for it.

// ---- Brock Chain wants all of it
# griselda-the-witch#0 | risk | = | -
> yes 2 | m-2 | People think that Brock Chain wears your gold around his neck. They bow to him first now.
> no 2 | g14 m1 | Some farmers gave Brock Chain all their gold. The others bring theirs to your chest now.
# griselda-the-witch#1 | risk | = | -
> yes 2 | m-2 | Your guards have heard about Brock Chain, too. They stand at the gate and talk about early gold.
> no 2 | p1 | A farmer trusted Brock Chain and has no house now. He moved in with us. He brought the chain.
# griselda-the-witch#2 | risk | = | -
> yes 2 | m-2 | Everybody wants to read the paper of Brock Chain now. It has one page. Nobody has understood it.
> no 3 | g10 | The paper of Brock Chain is sold at the market. People wrap fish in it, and we get a coin a fish.

// ---- Captain Forgetbeard had a treasure
# scarlet-the-pirate#0 | risk | = | -
! I have forgotten where my treasure is, so I must dig everywhere. Will you pay for the spades? |  |
> no 2 | b-4 | Captain Forgetbeard dug where the ground was soft. That was your potato field.
# scarlet-the-pirate#1 | risk | = | -
! My beard says that a treasure is near. Will you pay for the search? |  |
> no 3 | g12 | Captain Forgetbeard untied his knot. It was not a treasure. It was his debt to you.
# scarlet-the-pirate#2 | risk | = | -
! My map says that the treasure is in your garden. Will you pay me to dig there? |  |
> yes 2 | b5 | Captain Forgetbeard dug up the whole garden, so we planted it. Nothing ever grew so well.
> no 1 | w-4 | Captain Forgetbeard looked under the floor of the hall. His map shows the hall. Mind the hole.
# scarlet-the-pirate#3 | risk | = | -
! First I have to find my parrot, and then the treasure. Will you pay for both searches? |  |
> no 2 | b-3 | The parrot of Captain Forgetbeard sits on your window and shouts for him. He wants biscuits.

// ---- Sir Bastian Steele rides at once. His cape is already moving
# sir-cedric-clatterby#0 | ask | = | =
! Two men fight at the market, and I can end it. Will you pay me for it? |  |
> yes 3 | g12 | Both men from the market wanted to thank Sir Bastian. They sold the cabbage and sent the money.
> no 2 | b-5 | The fight at the market is over, and nobody has won. The cabbage is gone, and so are the stalls.
# sir-cedric-clatterby#1 | ask | = | =
! People riot at the bridge, and I want to stop them. Will you pay me for the ride? |  |
> yes 2 | w5 | The people at the bridge have repaired it, while Sir Bastian watched. Some wood was left.
> no 2 | w-8 | The riot at the bridge is over, and so is the bridge. We need a new one.
# sir-cedric-clatterby#2 | ask | = | =
! They throw chairs at the inn. I can make everybody sit down. Will you pay me for it? |  |
> yes 3 | m-2 | Nobody at the inn dares to stand up since Sir Bastian was there. They have sat for three days.
> no 1 | w-6 | The last chair has left the inn through the window. The guests want new ones from you.
# sir-cedric-clatterby#3 | tempt | = | -
! The chest of the robbers is full, and nobody knows whose it is. Will you keep it? |  |
> yes 3 | g-45 | The chest of the robbers belonged to a widow. Her name was on the lid. Sir Bastian cannot read.
> no 2 | g-14 | The robbers have their chest again, and they are back at work. Your tax cart met them first.
# sir-cedric-clatterby#4 | ask | = | =
! There is a dragon at the pond, or a big goose. Will you pay me to find out? |  |
> yes 3 | b6 | The goose from the pond lives in our yard now. She lays eggs, and guards them like a dragon.
> no 3 | b-5 | Nobody fishes in the pond any more. The goose has put up a sign. It says honk.

// ---- Giga Chadwick has sold his shirt
# count-valentin-plumeworth#0 | both | = | -
! I can make your people as strong as me. Will you pay me to train them? |  |
> yes 3 | w6 b-6 | Giga Chadwick's people lift everything now. They carried a forest home. They also eat like one.
> no 3 | w-5 | Giga Chadwick trains alone in front of your window. He lifts our fences, and he drops them.
# count-valentin-plumeworth#1 | ask | = | -
! I can give you the chin of a hero. Will you pay for my advice? |  |
> yes 2 | m2 | The king holds his chin up, and people think that he sees something. They all look up now.
> no 2 | g9 m1 | The king keeps his old chin. A child drew it on the wall, and now people buy it on cups.
# count-valentin-plumeworth#2 | trap | = | -
! I sell you the secret of my strength. Will you pay for it? |  |
> yes 2 | b-7 | Giga Chadwick's secret is eleven eggs a day. Now everybody wants them. The hens ask for a talk.
> no 3 | b4 | You did not buy Giga Chadwick's secret. A hen told it for nothing. It was eggs.
# count-valentin-plumeworth#3 | both | = | -
! Ladies pay to watch me when I chop wood. May I do it in your yard? |  |
> yes 2 | w-4 | Nobody could stop Giga Chadwick. He has also chopped the shed, the bench and a ladder.
> no 1 | w4 | Giga Chadwick chops wood at night now, for the owls. He leaves it at the gate and bows.
# count-valentin-plumeworth#4 | ask | = | -
! I have put your bridge on the wrong side of the river. Will you pay me to carry it back? |  |
> yes 2 | g12 | The bridge is back. Giga Chadwick stands on it and flexes. People pay to get past him.
> no 2 | b-6 | The bridge lies on the wrong side of the river. The farmers cannot cross it. The milk had to swim.

// ---- Valentina Velvet is nearly ready for something great
# florian-holdstill#0 | ask | = | -
! People walk for days to see my hair. Will you pay for honey, so that it shines? |  |
> yes 3 | p1 | A man walked here from the Dunes to see Valentina's hair. He is still looking.
> no 2 | b-3 | Valentina took the honey from the kitchen. The cook found hairs in the pancakes. Long ones.
# florian-holdstill#1 | ask | = | -
! My cheeks need rose water. It is expensive, and so am I. Will you buy me some? |  |
> yes 2 | m2 | The whole castle smells of Valentina's rose water. The guards say good morning to each other.
> no 2 | g-10 | Valentina picked your roses herself. The gardener wants money for them, and for his tears.
# florian-holdstill#2 | both | = | -
! I need a new mirror, a strong one that can bear me. Will you buy it? |  |
> yes 3 | p2 b-4 | Valentina's mirror is so bright that a boat steered towards it. The sailors stayed for supper.
> no 2 | b-3 | Valentina looks into the pond, because she has no mirror. The fish stare back. Nobody catches any.
# florian-holdstill#3 | both | = | -
! I have to be beautiful for tomorrow. Will you pay for a whole bath of milk? |  |
> yes 1 | b-4 | There was no milk for breakfast, because of Valentina's bath. All the cats sat at her door.
> no 2 | b-4 m-1 | Valentina bathed in the pond, because you did not pay for the milk. The fish have moved out.
# florian-holdstill#4 | both | = | -
! Your Majesty... will you marry me? |  |
> yes 4 | g-30 m2 | Queen Valentina has had everything polished. The castle is so bright that the hens lay at night.
> no 2 | b-5 m-2 | Valentina cried for two days, very beautifully. The kitchen cried with her. Nobody cooked.

// ---- Fungilina finds them. You eat them
# fungilina#0 | risk | = | -
! This purple mushroom wants to be eaten by a king. Will you eat it? |  |
> yes 1 | g-14 | After the purple mushroom you gave a medal to a curtain. It was a real medal.
> no 2 | b4 m1 | Fungilina ate the purple mushroom herself. She is on the moon now, and sends us cheese.
# fungilina#1 | both | = | -
! This mushroom can sing, and it wants to meet your stomach. Will you take one bite? |  |
> yes 1 | m2 | Your stomach sang at supper, thanks to the mushroom. Everybody knew the tune.
> no 2 | b-5 | The singing mushroom lives in the kitchen now. The cook dances, and the bread burns.
# fungilina#2 | risk | = | -
! Will you eat this mushroom? Then we both know what it does. |  |
> yes 1 | b-5 | The strange mushroom made the king hungry. He ate the supper of the whole table, and the flowers.
> no 2 | g10 | You did not eat the strange mushroom. A goat did. People pay to see how big it is now.

// ---- Doc Tremor and his drink
# doc-tremor#0 | trap | = | -
! My drink makes everything wobble. Will you buy a bottle and try it? |  |
> yes 1 | w-5 | Everything wobbled after Doc Tremor's drink. The shelves are down, and one wall is not sure.
> no 1 | w-5 m1 | Doc Tremor drank his bottle alone. He fell through the floor. He waved at us from the cellar.
# doc-tremor#1 | risk | = | -
! Will you buy a bottle of my stronger drink? Hold on to something first. |  |
> yes 2 | g16 | The floor shook so much that an old purse fell out of the wall. Thank you, Doc Tremor.
> no 2 | b5 | Doc Tremor poured his strong drink into the river. The fish jumped out by themselves.
# doc-tremor#2 | both | = | -
! My new drink tastes of earthquake and lemon. Will you buy it and try it? |  |
> yes 1 | w-4 m2 | The table walked through the hall after the lemon drink. The guests followed it and ate.
> no 1 | b-4 | Doc Tremor gave his lemon drink to the cook. The soup has left the pot. It is in the yard.

// ---- Bertha Sudds washes everything
# bertha-sudds#0 | tempt | = | -
! May I hang the socks of the whole village on your castle? I pay you for it. |  |
> yes 2 | m-2 | Socks hang on the whole castle. A messenger from the Marsh thought that we had given up.
> no 2 | g-8 m-1 | Bertha had no place for the socks. The village wears them wet, and we pay for the cough tea.
# bertha-sudds#1 | ask | = | -
! May I wash your royal robe? You only pay for the soap. |  |
> yes 1 | m2 | The king's robe is clean. It was never brown, it seems. People stand close to him again.
> no 2 | g-12 m-1 | Nobody said anything about the king's robe. The cook has burned it, and bought you a new one.
# bertha-sudds#2 | tempt | = | -
! I washed the money of the market, and some of it stuck to me. Shall we share it? |  |
> yes 2 | m-4 | The market has counted its clean money. Now everybody talks about who had wet hands.
> no 2 | g12 | Bertha gave back every wet coin. The market was so moved that it sent you a few dry ones.
# bertha-sudds#3 | ask | = | -
! I washed the red cape of a knight, and now it is pink. Will you pay for red paint? |  |
> yes 1 | m1 | The cape of the knight is red again. So is his horse, because it rained.
> no 2 | g14 | The knight rides in pink now. Ladies ask for his name, and we sell it to them.
# bertha-sudds#4 | tempt | = | -
! The other villages want to wash in our river, and they pay for it. May they? |  |
> yes 2 | b-5 | The other villages washed in our river. The fish are very clean now. They taste of soap.
> no 2 | b5 | The other villages may not wash in our river. The fish heard it, and they have all come to us.

// ---- Chestnut is a good horse
# chestnut#0 | both | = | -
! Neigh? (The old horse wants to run in the race on Sunday. May she?) |  |
> yes 2 | b-4 | Chestnut came last in the race, and everybody cheered. She got all our apples.
> no 1 | b-3 w-3 | Chestnut watched the race from behind a fence. Then she ate the fence, and the prize apples.
# chestnut#1 | ask | = | -
! Neigh? (The old horse would like a few apples. Will you give her some?) |  |
> yes 2 | w5 | Chestnut thanked you for the apples. She pulled a whole tree home. Nobody had asked her.
> no 2 | b-5 | Chestnut has found the apple cellar herself. She is a good horse. She closed the door again.
# chestnut#2 | ask | = | -
! Neigh? (For a few more apples the horse pulls a cart to the market. Is it a deal?) |  |
> yes 2 | m1 | Chestnut took the long way to the market. Half of the town rode along on her cart.
> no 2 | g-12 | Nobody pulled the cart to the market. The cabbages are still here, and we can smell them.
# chestnut#3 | ask | = | -
! Neigh? (The horse pulls the fallen trees home for you, for a few apples. Will you pay her?) |  |
> yes 3 | p2 | Chestnut has cleared the forest road. Two people came along it. They had waited there since autumn.
> no 3 | w-4 | The trees still lie on the forest road. Our wood cart had to go round them. It found the river.

// ---- Bumbles is too round to fly, but nobody told him
# bumbles#0 | ask | = | -
! Bzzz? (The fat bee wants more flowers in your garden. Will you pay for the seeds?) |  |
> yes 4 | b8 | The garden is full of flowers, and of Bumbles. He left you his honey. He could not lift it.
> no 0 | - | Bumbles flew sadly into the baker's basket. The buns went everywhere.
> no 2 | b-3 | Bumbles found no flowers, so he moved into the pantry. He sits in the jam and hums.
# bumbles#1 | both | = | -
! Bzzz? (Will you tell the fat bee that he can fly after all?) |  |
> yes 1 | w-2 m1 | Bumbles believes the king. He flew over the whole town, and then through your window.
> no 2 | b-4 m-1 | The king told a bee the truth. Now all the bees think about it, and nobody makes honey.
# bumbles#2 | both | = | -
! Bzzz? (People would buy his honey. May the fat bee sell it at your gate?) |  |
> yes 2 | m-1 | The whole gate is sticky with honey. One guard stands there since yesterday. He says he wants to.
> no 2 | b5 | Bumbles could not sell his honey. He gave it to the castle, and rolled every jar here himself.

// ---- Bridget Again marries every time
# bridget-again#0 | ask | = | -
! I am getting married tonight! He is the one! Will you pay for the cake? |  |
> yes 2 | b6 | Half of Bridget's cake was left after the wedding. The husband had gone before the cake.
> no 2 | b-5 | There was no cake at Bridget's wedding. So all her guests came to us, and they were hungry.
# bridget-again#1 | ask | = | -
! It is over, he chewed too loudly. But tonight I marry the baker! Will you pay for the dress? |  |
> yes 3 | b7 | Bridget's new husband bakes for us now. All his buns look like hearts, also the burnt ones.
> no 2 | b-5 | The baker did not like Bridget's old dress. He has not baked since the wedding.
# bridget-again#2 | ask | = | -
! The baker loved his dough more. So tonight I marry the fisherman! Will you pay for the flowers? |  |
> yes 2 | b8 | The fisherman thanked you for the flowers. We have eaten fish for three days now.
> no 2 | b-4 | Bridget wore seaweed to her wedding. It hangs in our kitchen now, and so does the smell.
# bridget-again#3 | ask | = | -
! The fisherman left by boat. So tonight I marry his brother! Will you pay for the music? |  |
> yes 1 | m-2 | The band from Bridget's wedding has not stopped yet. It knows one song.
> no 1 | g8 | There was no music at Bridget's wedding, so everybody hummed. An inn has paid us to hum again.
# bridget-again#4 | ask | = | -
! We divorced at breakfast. But tonight I marry again! Will you pay for the carriage? |  |
> yes 2 | w5 | Bridget gave you her carriage after the wedding. JUST MARRIED stands on it, five times.
> no 2 | g10 | Bridget walked to her wedding, and half the town walked behind her. All of them bought cake.

// ---- Sir Evenfall wins on even days, and Sir Oddbright on odd days. Neither of them says it
# sir-evenfall#0 | risk | = | -
! A dragon sleeps on its gold, and I can be back with it tonight. Will you pay for my ride? |  |
> no 2 | b-6 | The dragon came to us, because nobody had robbed it. It was worried. It stayed for supper.
# sir-evenfall#1 | risk | = | -
! A giant owes me a purse, and I can fetch it tonight. Will you pay for the road? |  |
> no 2 | w-5 | The giant came to pay his debt to Sir Evenfall. He did not find him. But he found our roof.
# sir-evenfall#2 | risk | = | -
! Two ghosts fight over a treasure, so nobody watches it. Will you pay for a rope to fetch it? |  |
> no 1 | w-5 | The two ghosts fight in our cellar now, and they bang the doors. Two doors are left.
# sir-evenfall#3 | risk | = | -
! A troll at the bridge is rich from tolls. I can take it all tonight. Will you pay for my ride? |  |
> no 3 | g-10 | The troll has moved his bridge in front of our gate. Now we pay when we go out for bread.
# sir-oddbright#0 | risk | = | -
! There is one dragon, and I am one knight! That is fair! Will you pay for my ride? |  |
> no 2 | b-4 m1 | Sir Oddbright sang to the dragon from our tower. The dragon has moved away. So has the baker.
# sir-oddbright#1 | risk | = | -
! Three robbers hide a chest in the hills! I can bring it home tonight. Will you pay for my ride? |  |
> no 2 | b-4 | The robbers had made tea, and Sir Oddbright did not come. So they came to us, for the sugar.
# sir-oddbright#2 | risk | = | -
! A tower has seven locks, so there must be a treasure in it! Will you pay for a long ladder? |  |
> no 2 | w-4 | Sir Oddbright climbed on our own tower, to stay in form. He came down with half of the roof.
# sir-oddbright#3 | risk | = | -
! A giant stands on a purse. If I tickle him, he lifts his foot! Will you pay for my ride there? |  |
> no 2 | m2 b-3 | Sir Oddbright tickled our guards instead. The gate stood open the whole night.
`);
TALK_TEXTS.push(`
// Granny Turbo: fast, proud, and never tired. Everything is a race
granny-purl#0 > World record, dear! The longest scarf ever knitted on one leg. The other leg only watches.
granny-purl#0~no > You refused me the wool, dear. I knitted with noodles. It was a short record.
granny-purl#1 > I sneezed at the finish yesterday, dear! So now I try pancakes. Fifty of them, in one minute!
granny-purl#1~no > You refused me the flour, dear. I trained with plates. We have no plates now.
granny-purl#2 > I am the fastest granny down the castle hill! On a tea tray! The others only walk.
granny-purl#2~no > You refused me the wheels, dear. I went down on my apron. Do not ask.
granny-purl#3 > The longest nap on one chair, dear! I have trained for years. Mostly by accident.
granny-purl#3~no > You refused me the cushion, dear. I napped on a hen. She was faster.
granny-purl#4 > Most cats on one granny! The record is eleven, dear. I have nine, and I cannot feel my knees.
granny-purl#4~no > You refused my cats the fish, dear. They sat on the neighbour. He holds the record now.
// Coco Splatt: suffers loudly, and is always surprised by the paint
paloma-daub#0 > I am Coco Splatt, the painter. I threw paint at a wall, and the wall won.
paloma-daub#0~no > You refused my picture, Your Majesty. The wall has not spoken since.
paloma-daub#1 > My new picture is bigger, and wetter. I do not know which side is up.
paloma-daub#1~no > You refused my big picture. It cried on my floor. No, wait. It was still wet.
paloma-daub#2 > People stand at your gate and giggle, Your Majesty. It is about my pictures. I am so proud!
paloma-daub#2~no > You let nobody laugh at the pictures. They hang there so seriously now.
paloma-daub#3 > I want to paint you, Your Majesty! But turn around, please. That is your better side.
paloma-daub#3~no > You did not want to be painted. I painted the chair. It sat very well.
paloma-daub#4 > A rich lady saw my dirty apron and cried. She thinks that it is a picture!
paloma-daub#4~no > You did not let me sell my apron. The lady came again. She has brought a frame.
// Big Gourdon: a big calm man, a little afraid of what he grows
odo-bigpumpkin#0 > I only watered it, Your Majesty. Now my pumpkin follows me everywhere. Please talk quietly.
odo-bigpumpkin#0~no > You refused my pumpkin. It sleeps in my bed now. I sleep in the field.
odo-bigpumpkin#1 > My next pumpkin has a door, Your Majesty. I did not make the door.
odo-bigpumpkin#1~no > You refused the pumpkin with the door. I have to knock now before I water it.
odo-bigpumpkin#2 > I have made pumpkin soup, Your Majesty. The pot is as big as a pond. There is a duck on it.
odo-bigpumpkin#2~no > You did not let me sell my soup. I had a bath in it. It was still warm.
odo-bigpumpkin#3 > My pumpkin has won first prize at the fair! It has also bitten the judge.
odo-bigpumpkin#3~no > You did not want the prize money. My pumpkin sits on it. It growls.
odo-bigpumpkin#4 > My field is too small for this pumpkin, Your Majesty. The priest has asked me to do something.
odo-bigpumpkin#4~no > You did not pay for the fence. The church is in my kitchen now. The priest says hello.
// Diogenes: owns a barrel and a lamp. Polite to nobody, and always right
a-quiet-stranger#0 > It is noon, and I carry a lamp. People laugh. They are not the ones I am looking for.
a-quiet-stranger#0~no > You did not let me in with my lamp. An honest no! I have come back to look at it.
a-quiet-stranger#1 > You own a castle, and it keeps you awake. I own a barrel, and I sleep.
a-quiet-stranger#1~no > You did not let me speak about my barrel. I told it to the geese. Some of them moved out.
a-quiet-stranger#2 > I had a cup. Then I saw a child drink out of its hands. So I threw the cup away.
a-quiet-stranger#2~no > You kept your cups. I have counted them. You have more cups than friends.
a-quiet-stranger#3 > They told me that you can give me anything, king. I have thought about it.
a-quiet-stranger#3~no > You did not step out of my sun. I waited until evening. The sun was kinder than you.
a-quiet-stranger#4 > A man is an animal with two legs and no feathers, they say. That gave me an idea.
a-quiet-stranger#4~no > You did not want to see my man without feathers. He is cold. He asks for a coat.
a-quiet-stranger#5 > I beg from statues. Then I am used to it when a man says no.
a-quiet-stranger#5~no > You did not let me beg from your statue. I begged from your door. It opened once, by mistake.
a-quiet-stranger#6 > They ask me where I come from. From the whole world, I say. It saves time.
a-quiet-stranger#6~no > You want to keep your border. I looked for it. It is a line in the mud, and a duck sits on it.
// Midnight Mittens: a black cat who has plans
midnight-mittens#0 > (glare) Mrow. (Everybody steps aside for this black cat. They think that he brings bad luck.)
midnight-mittens#0~no > Mrow. (You refused his law. He walked under a ladder. It fell over.)
midnight-mittens#1 > Mrow. (He sits at the door and looks at it. The door does nothing.)
midnight-mittens#1~no > (glare) Mrow. (You did not open the door. He has scratched a small picture of you into it.)
midnight-mittens#2 > Mrrr. (He knows a house where nobody locks the cupboard. He looks very innocent.)
midnight-mittens#2~no > Mrrr. (He was not allowed to look into the cupboard. He has dreamed about it. With his paws.)
// Lord Redtape: loves paper, order, and wax
chancellor-quillby#0 > (nod) This is the form for asking for a form, Your Majesty. There are many more.
chancellor-quillby#0~no > (cross) You refused my shelf. I have a form for that, too. It lies on the floor.
chancellor-quillby#1 > (glare) My shoe is wet, Your Majesty. A puddle came from the right. This must end.
chancellor-quillby#1~no > (cross) You let the puddles win. One of them has moved into my office.
chancellor-quillby#2 > (nod) I have found a law from your grandfather. He did not like noise, and he did not like geese.
chancellor-quillby#2~no > (cross) You did not want the goose law. A goose has followed me here. She is laughing.
chancellor-quillby#3 > (glare) They stand in a heap out there, Your Majesty! In a heap! I cannot look at it.
chancellor-quillby#3~no > (cross) You refused me the rope. I stood in line alone, to show them. I was last.
chancellor-quillby#4 > (hop) I have counted our stamps, Your Majesty. We have too many! It was a lovely afternoon.
chancellor-quillby#4~no > (nod) You kept the stamps. So I counted them again. One of them looks at me.
// Brock Chain: sure of everything, and it is always early
griselda-the-witch#0 > Bro. Your Majesty. I am Brock. This chain is real. I do not work, my gold works.
griselda-the-witch#0~no > You were not in, bro. It went up! Then it went down. But first it went UP.
griselda-the-witch#1 > The last time was only a dip, bro. A dip is a hole that you are happy about.
griselda-the-witch#1~no > You did not want the dip, bro. The dip is deeper now. That is even better!
griselda-the-witch#2 > Bro, I have written a paper. It has one page. The page is very thick.
griselda-the-witch#2~no > You did not trust my paper, bro. So I made a second page. It says YES, too.
// Captain Forgetbeard: loud, brave, and not sure what for
scarlet-the-pirate#0 > Arr! I buried a treasure! A huge one! Under a tree. Or under a cow.
scarlet-the-pirate#0~no > Arr! You did not pay for the spades. I dug with my hat. Then I found the hat!
scarlet-the-pirate#1 > Every knot in my beard reminds me of something. This one says: treasure! And this one says: milk.
scarlet-the-pirate#1~no > You did not pay for my search. I tied a knot for that. I have forgotten which one.
scarlet-the-pirate#2 > Good news! I have found the map! There is a throne on it, and a garden.
scarlet-the-pirate#2~no > You did not let me dig in the garden. I dug in the map. Now it has a hole, too.
scarlet-the-pirate#3 > My parrot knows where the treasure is! But I have forgotten where the parrot is.
scarlet-the-pirate#3~no > You did not pay for the parrot. He has written to me. He is well. He does not say where.
// Sir Bastian Steele: a hero with a cape, short words, and a price
sir-cedric-clatterby#0 > Trouble at the market, Your Majesty! It is about one cabbage. It is getting loud.
sir-cedric-clatterby#0~no > You did not send me to the market. I stood here and looked worried. I am good at it.
sir-cedric-clatterby#1 > Do you hear that, Your Majesty? My cape is already moving. And there is no wind.
sir-cedric-clatterby#1~no > You did not send me to the bridge. My cape is still moving. It is very disappointed.
sir-cedric-clatterby#2 > An armchair has just flown over my horse, Your Majesty. It was a good armchair.
sir-cedric-clatterby#2~no > You did not send me to the inn. A chair came out and hit my horse. He sat down on it.
sir-cedric-clatterby#3 > I have caught some robbers, Your Majesty. They were robbing each other. It took a while.
sir-cedric-clatterby#3~no > You gave the robbers their chest back. They sent me flowers. The flowers were stolen.
sir-cedric-clatterby#4 > Something big sits at the pond, Your Majesty. The man who saw it ran before he was sure.
sir-cedric-clatterby#4~no > You did not send me to the pond. I rode past it by accident, very fast. It said honk.
// Giga Chadwick: enormous, kind, and always a little sideways
count-valentin-plumeworth#0 > (He stands sideways.) I have sold my shirt, Your Majesty. It was holding me back.
count-valentin-plumeworth#0~no > You did not want strong people. I respect that. I lifted your gate, out of respect.
count-valentin-plumeworth#1 > Your chin is a four, Your Majesty. Do not be sad. I can make it a six.
count-valentin-plumeworth#1~no > You kept the four. I told my chin about it. It cried a little, very hard.
count-valentin-plumeworth#2 > They ask me how I sleep. Standing up, Your Majesty. With my eyes open.
count-valentin-plumeworth#2~no > You did not buy my secret. I whispered it to a stone. The stone is bigger now.
count-valentin-plumeworth#3 > Some ladies bring chairs when I chop wood. Nobody needs the wood. They always ask for more.
count-valentin-plumeworth#3~no > You did not want me in your yard. The ladies still bring their chairs. They look at the place.
count-valentin-plumeworth#4 > I went for a walk with your bridge, Your Majesty. It looks better over there.
count-valentin-plumeworth#4~no > You did not want your bridge back. I gave it a name. Good night, Brenda.
// Valentina Velvet: beautiful, and it is a lot of work
florian-holdstill#0 > I am Valentina Velvet. Do you feel the wind? That is me, turning my head.
florian-holdstill#0~no > You refused me the honey. My hair has not spoken to me since.
florian-holdstill#1 > Somebody fainted outside, Your Majesty. I only said hello. It happens every day.
florian-holdstill#1~no > You refused me the rose water. I washed with rain, like a road.
florian-holdstill#2 > My mirror has cracked, Your Majesty. It could not take any more.
florian-holdstill#2~no > You refused me the mirror. I looked into a spoon. I was upside down, and still lovely.
florian-holdstill#3 > Tomorrow I must ask somebody something great. I cannot say whom. He has a crown.
florian-holdstill#3~no > You refused me the milk. I am only very beautiful now. It was meant to be more.
florian-holdstill#4 > You have been so kind to my hair, Your Majesty. Now my heart wants something, too.
florian-holdstill#4~no > You said no to my heart, Your Majesty. It has done its hair and come back.
// Fungilina: soft, friendly, and not quite here
fungilina#0 > I found this one behind the moon, dear. It is only a little purple.
fungilina#0~no > You did not eat my mushroom, dear. He is so sad. Look at his little hat.
fungilina#1 > Shh, dear. Do you hear it? This mushroom sang the whole night.
fungilina#1~no > You did not want the singing mushroom, dear. It only hums now.
fungilina#2 > Red ones make you big, dear. Blue ones make you small. I forgot what this one does.
fungilina#2~no > You did not want to know what it does, dear. I asked a snail. He is far away now.
// Doc Tremor: cheerful, and nothing near him stands still
doc-tremor#0 > One sip, Your Majesty, and nothing is hard any more! I mean the walls.
doc-tremor#0~no > You did not want my drink. I gave it to a chair. It has left.
doc-tremor#1 > I have made the drink stronger, Your Majesty. The last king is still waving.
doc-tremor#1~no > You did not want the strong one. I spilled it on the road. It goes somewhere else now.
doc-tremor#2 > I have a new taste, Your Majesty! I found a lemon! It cost me a boat.
doc-tremor#2~no > You did not want the lemon. It is offended. It has gone sour.
// Bertha Sudds: loud, warm, and up to her elbows in foam
bertha-sudds#0 > (nod) I wash for the whole village. Today I washed every sock that we have. Now they must dry!
bertha-sudds#0~no > (cross) You did not want socks on your castle. I hung them on the priest. He stood very still.
bertha-sudds#1 > (shake) I can smell that robe from the yard, Your Majesty. And I have a cold!
bertha-sudds#1~no > (cross) You did not let me wash that robe. The flies have asked me where you live.
bertha-sudds#2 > (hop) I have washed the market's money! It was so dirty. Now it shines, and it sticks.
bertha-sudds#2~no > (nod) You did not want to share the wet coins. I gave them all back. My hands feel so light.
bertha-sudds#3 > (shake) I did something terrible, Your Majesty. The cape came in red. The water went out red.
bertha-sudds#3~no > (cross) You did not pay for the paint. The knight hides behind a curtain. It is also pink.
bertha-sudds#4 > (hop) Our river is the best tub in the land! I have tried them all.
bertha-sudds#4~no > (nod) You kept the river for us. The other villages wrote a letter. We opened it outside.
// Chestnut: a patient old horse
chestnut#0 > (hop) Neigh! (She has never won a race. The others are only much faster.)
chestnut#0~no > (cross) Pfrrrt. (She was not allowed to race. She walks past you very slowly, so that you see it.)
chestnut#1 > (nod) Neigh. (She has been a good horse for nine years. She counts them with her hoof.)
chestnut#1~no > (cross) Pfrrrt. (You gave her no apples. She has looked at your window every night since.)
chestnut#2 > (nod) Neigh! (Those were fine apples. She has thought about them all week.)
chestnut#2~no > (cross) Pfrrrt. (You gave her no more apples. A bird lives in the cart now. She shows you the bird.)
chestnut#3 > (nod) Neigh. (The storm has blown trees across the forest road. She cannot get to her bush.)
chestnut#3~no > (cross) Pfrrrt. (The trees are still there. She has put one in front of your gate.)
// Bumbles: round, happy, and always against something
bumbles#0 > (hop) Bzzz! (He is much too round to fly. But nobody has told him.)
bumbles#0~no > (hop) Bzzz! (You gave him no flowers. He has found a painted one. He is still waiting.)
bumbles#1 > (shake) Bzzz?! (Somebody has told him that he cannot fly. He came here on foot, with honey.)
bumbles#1~no > (shake) Bzzz. (You told him the truth. He has walked here again. It took him a week.)
bumbles#2 > (hop) Bzzz! (He has made too much honey, and he fell in. He does not mind.)
bumbles#2~no > (hop) Bzzz! (He could not sell the honey, so he ate it. The door was a problem.)
`);
