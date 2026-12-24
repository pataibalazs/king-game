// The matters of the evening: what somebody in the kitchen, in the forest or at the inn asks when the king arrives, see
// court/matters.js. What an answer moves at once and what comes of it later stands in the rows with # and >, as in
// court/weights.js. The other rows of a matter:
//
// @ who | yes | no | needs     who asks (a name of NEW_PEOPLE) and the two buttons. needs (optional): "rank 1" or "fact ghost-in-hall"
// " words | more words         what is said, one bubble after the other. Whoever listens hears what can go wrong
// + words | round              what is said after a yes, and what the round is like then
// - words | round              the same after a no
//
// A round is as usual, except for what is written here:
//   kitchen   fast 1.7 (so many times more rolls)   seconds 22   burnt 2, golden 3 (so many times more of them)
//             black 3 (what a burnt roll counts)    butter 1 (the floor is slippery)
//   forest    swings 8    green 1.5 (so much wider is the green part)    quick 1.2 (the marker)    hard 6 (what a tree can take, usually 4)
//             first 3 (so many times the first tree counts)    drift 1 (the wind moves the green part)    goal 26 (logs, or nothing at all)
//   inn       pairs 7     peek 0.6 (how long the faces can be seen first)    turns 12 (or nothing at all)
//             fingers 3 (after so many wrong pairs two cards change places)
//   all       pays 1.5 (times the usual pay)    pays 3 gold (another good for each piece of the usual one)    wins 90 gold (exactly this)
const EVENING_TEXTS = [`
// ---- the kitchen. Rufus the Cook takes everything about food to heart
# place:kitchen-poor | both | - | m-3
@ basil | Feed them | Shut the door
" Rufus the Cook here, sire. Some poor families stand at the back door. They say they only like the smell. | But they look very hungry, and a smell is not a supper. Shall I give them some bread?
+ Then catch well. What lands in the basket goes out of the back door. | pays 0.8 mood
- It is shut. I have put a cloth along the bottom, for the smell.
> yes 3 65% | p3 m2 | You fed the poor families at the back door. One of them lives here now. They sweep the yard!
> yes 3 35% | b-7 | You fed the poor families at the back door. Now forty people come. One even brought a cart.
> no 2 50% | b-6 | You did not feed the poor families. Somebody thin came in through the pantry window and took bread.

# place:kitchen-hot | risk | - | -
@ basil | Let it bake | Open a window
" Rufus the Cook here, sire. The oven is very hot tonight. The bread bakes fast, but the chimney is dirty. | I can bake on, or I can open a window. The chimney would like the window. Shall I let it bake?
+ Here we go! If something smells of eyebrows, take a step back. | fast 1.7, burnt 2, pays 1.2
- Good. A cool oven is slow, but it has never hurt anybody. | fast 0.8, burnt 0
> yes 2 45% | w-8 m-2 | You let the oven get very hot. The dirt in the chimney caught fire. It burnt a part of the roof.
> no 1 55% | g14 | You did not bake on in the heat. You opened a window. The whole street smells the bread and buys it!
> no 1 45% | b-4 | You did not bake on in the heat. You opened a window. The cat came in with her friends and ate bread.

# place:kitchen-mice | tempt | - | -
@ tilda | Bake it all | Pour it out
" I am Tilda the Miller. There were mice in this flour. I cleaned it a little. | Nobody will see it in the bread. But I would not eat it myself. Shall we bake all the flour?
+ As you wish. Big spoons, open windows, and nobody asks! | seconds 36, pays 1.3
- Then there is only the small sack. It is a good sack, but it is small. | seconds 22
> yes 2 | m-10 | You baked the flour with the mice in it. Now half the town has a stomach ache.
> no 2 | b5 | You poured out the bad flour. The pigeons tried it and flew away. Now they do not eat our seeds.

# place:kitchen-black | risk | m-2 | -
@ pippa | Burn them | Not in here
" I am Ada the Inventor. My new boxes keep people warm. I need black, burnt bread to put inside. | I pay for every loaf. Do not ask what the last box did! Will you burn some bread for me?
+ Wonderful! Tonight the black ones are the good ones. Do not blow on them. | burnt 4, black 3, pays 3 gold
- Then I burn them at home. My neighbour has moved away anyway.
> yes 3 55% | g40 | You burnt bread for Ada's warm boxes. Everybody buys them! She sent you gold, and a box. It hums.
> yes 3 45% | w-9 m-3 | You burnt bread for Ada's warm boxes. One box got too hot, and two sheds burnt down.
> no 2 | w4 | You burnt no bread for Ada. She tried her warm box at home. Her roof landed in your yard, as firewood.

# place:kitchen-butter | risk | - | -
@ petunia | Run on it | Scrub it off
" I am Princess Cordelia. There is butter all over the kitchen floor! It is so nice and slippery! | You run, and then you fly, and then you sit. I pay for what breaks! Shall we run on the butter?
+ Oh, how lovely! Everybody, hold on to something! | butter 1, golden 1.5
- Soap. How sad. There goes a part of the evening. | seconds 22
> yes 2 55% | g20 | You ran on the butter with Cordelia. Plates and a window broke. She paid you more than they cost!
> yes 2 45% | m-6 | You ran on the butter with Cordelia. The cook fell and hurt his knee. Now lunch is late every day.
> no 1 60% | g15 | You did not run on the butter. Cordelia had to clean it up. She found your grandmother's lost ring!
> no 1 40% | b-3 | You did not run on the butter. We cleaned it up. Now we have none, and the hens get the dry bread.

# place:kitchen-wedding | ask | b-4 m2 | m-2
@ plum | Bake them | Poor niece
" It is Auntie Plum, dear. My niece gets married. All her hungry uncles are here. | I need fine golden bread for the wedding. I pay when the uncles go home. They never do! Will you bake it?
+ Bless you, dear. The golden ones! The others are for the uncles. | golden 3, pays 0.3
- Then they shall have cabbage. People remember a cabbage wedding, dear.
> yes 3 55% | g40 m2 | You baked bread for the wedding of Auntie Plum's niece. The uncles went home, and she paid you!
> yes 3 45% | b-8 | You baked bread for the wedding of Auntie Plum's niece. The uncles are still here. They eat our bread.
> no 2 | b-5 | You baked no bread for the wedding of Auntie Plum's niece. The uncles came here and ate ours.

# place:kitchen-spice | risk | g-30 m2 | -
@ zahir | One pinch | Salt will do
" I am Zahir the Spice Trader. My spice makes bread taste of a far country. I never know which one. | The last king got a country with a war in it. Will you pay for a little of my spice?
+ A small pinch! Smaller. No, smaller. Well. Now it is in. | golden 2, burnt 1.3
- Salt. Your Majesty likes it quiet in the mouth.
> yes 2 65% | m9 | You paid for Zahir's spice. The bread tasted of a country by the sea. The whole town was happy!
> yes 2 35% | m-6 | You paid for Zahir's spice. The bread tasted of a country where people quarrel. Now we quarrel, too.
> no 2 60% | g-12 | You did not buy Zahir's spice. The next king did. His bread is so good that our people buy it there.
> no 2 40% | g14 | You did not buy Zahir's spice. The next king did. His bread makes people quarrel, so they buy ours!

# place:kitchen-nest | both | - | -
@ basil | Bake softly | Bake hot
" Rufus the Cook here, sire. A family of mice lives under the oven. They do not like it too hot. | If it gets hot, they will move into the pantry. Shall I bake softly, so that they stay under the oven?
+ Softly, then. The smallest one has waved. | fast 0.7, burnt 0.5
- Hot it is. I have told them to open a window. They have no window. | fast 1.2
> yes 4 50% | g10 m2 | You baked softly for the mice under the oven. They paid you rent, with a very small letter!
> no 2 50% | b-7 m-1 | You baked hot, and the mice moved out. Now they live in the pantry and eat your bread.

# place:kitchen-school | both | b-4 m3 | m-1
@ oswin | Let them in | Too hot here
" I am Oswin the Librarian. I am here with the school children. They want to learn how to bake. | They need some bread dough, and the oven is hot. I will count their fingers! May they come in?
+ Quietly, children! Not the oven! That is the oven! | fast 1.3, burnt 2, golden 1.5, pays 0.4
- Very wise. I shall read them a book about bread. It is a long one.
> yes 4 50% | b8 | The children bake at home now. Every house has rolls, and every house has one black wall.
> yes 1 50% | m-6 | For half a night the town looked for a missing child. It was asleep in the flour, and very white.
> no 3 | w-4 | You did not let the children bake here. They tried it at home, with a book. One shed burnt down.

# place:kitchen-soldiers | both | b-6 m1 | -
@ edgar | Feed all 80 | Lock the barns | rank 1
" I am Sir Edgar. Eighty hungry soldiers stand outside, sire! They are on the way to the border. | Soldiers who have eaten sing and go on. Hungry ones look into barns. Shall we give them all bread?
+ Splendid. Faster, Your Majesty! I can hear the spoons. | fast 1.4, seconds 36, pays 0.4
- Locked. They will try the door, of course. They are trained for doors.
> yes 3 60% | g40 | You fed the hungry soldiers. They sent you gold and a song about you! The name in it is wrong.
> yes 3 40% | b-9 m-1 | You fed the hungry soldiers. They came back, because the border was closed. They ate even more.
> no 1 60% | b-10 m-2 | You gave the hungry soldiers nothing and locked the barns. In the night they opened them and ate.

# place:kitchen-ghost | risk | - | -
@ basil | Let him rattle | Not in here | fact ghost-in-hall
" Rufus the Cook here, sire. We have a ghost in the kitchen! He rattles, but he wants to help me bake. | Afterwards we must tell him how good he was. He can listen to that all night! May he help?
+ There. Hear that? Be nice to him. It is his first job in two hundred years. | fast 1.3, golden 2.5
- I have told him. He went through the wall without a word. Through the wall with the plates.
> yes 1 55% | m-7 | You let the ghost help in the kitchen. He wanted to hear nice words all night. Nobody could sleep.
> yes 1 45% | m4 | You let the ghost help in the kitchen. He was so tired that he slept all night. So did we all!
> no 2 50% | b-3 m-2 | You did not let the ghost help in the kitchen. He was cross and put too much salt in the bread.

// ---- the forest. Hazel the Forester says the worst things very calmly
# place:forest-oak | tempt | - | -
@ hazel | Cut the oak | Let it stand
" I am Hazel the Forester. This is the biggest oak in the forest. It gives as much wood as three trees. | But owls live in it. They look at my axe, and they catch our rats. Shall we cut the oak?
+ As you say. I have knocked first. Nobody wanted to open. | hard 7, first 3
- Good. The owls have turned their heads again. The other way round.
> yes 3 | b-9 m-2 | You cut the big oak, and the owls left. Now nobody catches the rats, and they eat your bread.
> no 4 50% | g30 m1 | You did not cut the oak of the owls. A small purse hung on the gate. "For the tree", says the note.

# place:forest-river | tempt | - | -
@ hazel | By the river | On the hill
" I am Hazel the Forester. We can cut trees by the river, or on the hill. The river is much nearer. | But their roots hold the river bank. My grandfather cut there once. Shall we cut by the river?
+ Easy it is. Mind your feet. The bank is thinking. | green 1.6, swings 14
- Up the hill, then. It is steep, and the trees up there have opinions. | green 0.8
> yes 4 75% | b-9 m-4 | You cut the trees by the river. No roots held the bank, and the water took a field away.
> no 3 | w5 | You left the trees by the river alone. On the hill some trees fell down by themselves. Free wood!

# place:forest-thieves | both | m2 | m-2
@ hazel | Give them half | Take it back
" I am Hazel the Forester. I caught some children. They took our wood. It is cold, and their fingers are blue. | They say that they will put it back. They are sorry. Shall we give them half of the wood?
+ I have told them. The smallest one has saluted, and fallen over. | pays 0.5
- I have it all back. It was not much. They said thank you. I do not know why. | swings 13
> yes 4 60% | w6 m2 | You gave the cold children some wood. Now they bring us dry sticks every morning, with a ribbon.
> no 2 50% | w-6 | You took the wood back from the cold children. They came again, with their big uncles, and took more.

# place:forest-wolves | both | m1 | -
@ mira | Cut the bushes | Leave them
" I am Mira the Shepherd. Wolves hide in these bushes. At night they come out and take my sheep. | Without the bushes they have no place to hide. But then they may come to your gate. Shall we cut them?
+ Thank you! It is mostly thorns, I am afraid. And the wolves are looking at you now. | hard 2, pays 0.6
- Then I count my sheep every night. I fall asleep at twelve. There are thirty.
> yes 3 75% | b4 m5 | You cut the bushes where the wolves hid. They are gone! Mira sleeps well, and she brings us cheese.
> yes 3 25% | b-4 | You cut the bushes where the wolves hid. They came to your gate and ate the guard's supper.
> no 3 45% | b-7 m-2 | You left the bushes where the wolves hide. They came out at night and ate some of Mira's sheep.

# place:forest-wind | risk | - | -
@ nemo | Cut now | Go home early
" I am Old Nemo. A strong wind is coming tonight. It helps you to push the trees down. | But the wind does not say which way they will fall. Shall we cut trees now, in the wind?
+ Hold your hat and hit quickly. The tree will not stand still for you. | drift 1, hard 3, pays 1.3
- Clever. I was clever once. It was a very dull evening. | swings 8
> yes 2 45% | w-4 m-4 | You cut trees in the strong wind. One fell on the road. The post was stuck under it for two days.
> no 2 50% | w10 | You went home early and cut no trees in the wind. The wind threw down a whole row for you!

# place:forest-mast | both | - | -
@ nell | Cut the mast | It stays
" I am Tess the Shipwright. I build ships. I need your tallest tree for a mast, and I pay well. | But lightning always hits that tall tree. Without it, it will hit something else. Shall we cut it?
+ Straight cuts, please! It will go around the world, and I do not want to be laughed at. | green 0.7, hard 6, pays 3 gold
- Pity. Then it will be a short ship.
> yes 4 50% | w-9 m-2 | You cut the tall tree for Tess's ship. Lightning could not find it. So it hit the barn, and the barn burnt.
> yes 4 50% | g40 | You cut the tall tree for Tess's ship. The ship is back with a lot of goods, and she paid you!
> no 4 50% | w5 | You did not cut the tall tree. Lightning hit it and broke it up. Now we all have firewood!
> no 4 50% | g-12 | You did not cut the tall tree for Tess. She bought one far away. Now she does not trade with us.

# place:forest-witch | both | - | -
@ griselda | Walk around | I need wood
" I am Griselda the Witch. My mushrooms sleep between these trees. If you wake them, they sing! | Walk around them, and one day I will say thank you. In my own way! Will you leave my mushrooms alone?
+ On your toes! That was close. I like you. Do not let it frighten you. | green 0.75, swings 10
- Then swing, little king. I shall give everybody some wool for their ears. No. I shall not. | green 1.2, swings 13
> yes 3 60% | m6 | You left the witch's mushrooms alone. She gave a green bottle to everybody with a cough. It helps!
> yes 3 40% | m-3 | You left the witch's mushrooms alone. She said thank you in her way. The mayor's beard is green now.
> no 2 60% | p-1 m-4 | You cut wood on the witch's mushrooms and woke them. They sing all night! Somebody has moved away.

# place:forest-bet | risk | g-30 | -
@ olaf | I bet | I like trees
" I am Olaf the Viking! I cut trees faster than you! Bet your gold! If you win, I pay double. | I always pay. Ask my brother! He won my other ship. Will you bet gold against me?
+ HA! Up to here! My beard is the line! | goal 26, quick 1.2, wins 70 gold
- The king LIKES trees! I will tell it at home. They will want to hear it twice!
> yes 3 60% | m3 | You cut trees against Olaf the Viking. At the inn they still tell the story. His beard gets longer in it.
> no 1 | w5 | You did not bet with Olaf. So he cut trees against himself. He lost, and he left you the wood.

# place:forest-beavers | both | - | -
@ hazel | Share them | All for us
" I am Hazel the Forester. Beavers live here. They build a dam. They need the thin trees for it. | They were here first. They have written it on a tree, with their teeth! Shall we share the trees with them?
+ I have told them. They work at night, and they leave us the thick ones. | hard 5, green 0.9
- All for us, then. The beavers stand over there and hold hands. | hard 3, green 1.1
> yes 4 50% | b5 m2 | You shared the trees with the beavers. Their dam is strong, and there is a new green field below it.
> no 4 50% | b-7 m-2 | You took all the trees from the beavers. Their dam broke. The water ran as far as the baker.

# place:forest-acorns | both | - | -
@ hazel | Cut them | Other trees
" I am Hazel the Forester. These old oaks give good wood. But the wild boars eat the acorns under them. | Without acorns they will look for food in your gardens! You can cut other trees. Shall we cut the oaks?
+ Good wood. The boars are getting up. I would not call that a good sign. | green 1.4, pays 1.4
- Then we take the old pines. They are crooked, but nobody eats under them. | green 0.9
> yes 3 80% | b-9 m-3 | You cut the oaks, so the boars had no acorns. They ate all the gardens, and one hat.
> no 3 | b5 | You left the oaks for the boars. They eat acorns and stay out of the gardens. The beans grow well.

# place:forest-bridge | ask | g-25 m2 | -
@ calla | Mend it | Let it hum | rank 1
" I am Calla the Messenger. The forest bridge hums when I run over it. It is loose! It may break. | A smith can make it strong with new beams. I run fast, but not on water! Will you pay for that?
+ I hold the list, you swing the axe. That one! And that one! | swings 14, pays 0.4
- Then I run faster in the middle. That is where it hums most.
> yes 4 | g30 m2 | You paid to mend the forest bridge. The carts come this way again, and they pay you.
> no 3 65% | g-40 m-3 | You did not mend the forest bridge. It broke under a cart full of plates. You had to pay for them.

# place:forest-giant | risk | - | -
@ hazel | Let him pick | Thank him | fact giant-on-hill
" I am Hazel the Forester. A kind giant wants to help us! He can pull trees out with one hand. | But he is so tall that he cannot see his feet. He steps on things! Shall we let him help?
+ Stand still now. No, stiller. He is picking. | swings 8, hard 2, green 1.5, pays 1.8
- I have thanked him. He has blushed, and it got warm in the whole forest.
> yes 2 60% | b-8 m-2 | You let the giant pull out trees. He was so proud! Then he walked home over our fields of corn.
> yes 2 40% | w10 | You let the giant pull out trees. He had fun and pulled out some more. They lie at your gate!
> no 2 55% | b4 | You did not let the giant help, but you thanked him. He was happy. He put pears at your gate!
> no 2 45% | w-4 | You did not let the giant help, but you thanked him. He shook hands with us all. Two fences broke.

// ---- the inn. Maud has seen everybody come, and most of them go
# place:inn-purse | risk | g-40 | -
@ felix | I play | Not with a cat
" I am Mister Felix. I play a game with cards for gold. If you find all the pairs, I pay double. | You have twelve turns. My cat looks at the cards, but she tells nobody. Nearly nobody! Will you play?
+ A king with a purse. Deal, Maud. Softly, please. The cat is thinking. | turns 12, wins 90 gold
- She is not offended. She is never offended. She only remembers.
> yes 4 40% | g-30 | It has got around that the king plays for money. Three men with cards came at night, and the guard let them in.
> no 1 | g10 | You did not play cards with Mister Felix. His cat ate in your kitchen. She left two aces and some coins.

# place:inn-smiths | tempt | g30 | -
@ rosa | Give them beds | Ask them
" I am Maud, I keep the inn. Three men want beds, and they pay well. They have very heavy bags. | All three say that their name is Smith. One of them had to think about it! Shall I give them beds?
+ As you wish. They play along, and they shuffle very well. I have counted the spoons. | fingers 3
- I have asked. They have remembered another inn.
> yes 3 75% | g-70 m-2 | You gave the three Smiths beds. They left through the window, with the spoons and the big clock.
> yes 3 25% | p3 m3 | You gave the three Smiths beds. One really is a smith! His family came, too, and he mends our pots.
> no 1 | g20 | You asked the three Smiths for their real names. They ran away and left their bags. There was gold in them!

# place:inn-crown | both | g-40 m7 | m-2
@ rosa | I pay for all | Not tonight
" I am Maud, I keep the inn. The guests want to drink to you! They love you tonight. | They want you to pay for all of them. Tomorrow they will not get up! Will you pay for all the drinks?
+ They have heard it. I cannot hold the tray still any more. | peek 0.6, pays 1.5
- It has got very quiet. One of them counts his coins, loudly, so that you can hear it.
> yes 1 70% | b-7 m-3 | You paid for all the drinks at the inn. Nobody got up this morning, so nobody baked the bread.
> no 1 | b4 | You paid for no drinks at the inn. So nobody has a headache. The bakers were early and baked more.

# place:inn-sailors | risk | p4 | m-2
@ barnaby | They may stay | Back on board | fact harbour-open
" I am Captain Jonas. My sailors like your town and want to stay. They are good people, and loud. | But my old ship is full of holes. Without them I must pump out the water alone. May they stay here?
+ That was quick. They have thrown their hats into the fire. And mine. | pairs 7
- Aye. I will carry them down. One of them is asleep under the table already.
> yes 3 65% | g-50 | You let the sailors stay. Captain Jonas had to pump alone. His ship sank, and we lost our goods.
> no 4 60% | g40 | You sent the sailors back to their ship. Captain Jonas is home again, with a lot of goods to sell.

# place:inn-portraits | tempt | - | -
@ scarlet | Your cards | Maud's cards
" I am Scarlet the Pirate. I made new cards, with your people on them! Maud's cards are old and dirty. | I have looked at your people and their houses for weeks. It was fun! Shall we play with my cards?
+ Pretty, are they not? That one there has a lovely window. It does not shut. | peek 2.5, pays 1.3
- Old cards. They stick. Well, nobody has ever got rich with them.
> yes 4 70% | g-60 m-2 | You played with Scarlet's cards. Her friends learned who lives where. Now nine houses are robbed.
> no 2 | g18 | You played with Maud's old cards. Maud knows every spot on them. She won gold and gave you a part.

# place:inn-magic | risk | m2 | -
@ luna | Show us | Cards only
" I am Luna the Magician. I can do tricks with cards. I can also make a guest disappear! | The first half of that trick is very good. Bringing him back is the second half. Shall I show it?
+ Look here! No, here. Too late. | fingers 2, pays 1.5
- Nobody wants to be amazed any more. Then I make my supper disappear.
> yes 2 50% | p3 m2 | You let Luna make a guest disappear. He is back, with two friends! His hat is full of sand.
> yes 2 50% | p-3 m-5 | You let Luna make a guest disappear. She cannot bring him back! His family looks for him.
> no 2 50% | b4 | You did not let Luna make a guest disappear. She did card tricks. Two hens and a cheese came out!
> no 2 50% | g-12 | You did not let Luna make a guest disappear. She did card tricks. After that some purses were gone.

# place:inn-song | both | m4 | m-1
@ rosa | One more song | Time for bed
" I am Maud, I keep the inn. The guests sing, and they are so happy! They want one more song. | But the people in the street cannot sleep. They never forget a bad night. May they sing one more song?
+ You have heard the king! Shut the door. No, from the inside. | pairs 7, pays 1.2
- Out, all of you. Quietly. You too, and you, and whoever is under there. | pairs 5
> yes 1 70% | m-8 | You let the guests sing one more song. Nobody in the street could sleep, and everybody is cross.
> no 1 | b4 | You stopped the singing at the inn. The street slept well. The people sent you cheese to say thank you.

# place:inn-cough | both | g-25 m-1 | -
@ amara | Shut it | Only a cough
" I am Amara the Healer. A guest at the inn has a bad cough. Others will catch it here. | Shut the inn tonight, and pay for my onions. They help! I have seen this in other towns. Will you do it?
+ Thank you. The four stay here, with me and with a lot of onions. | pairs 4, pays 0.6
- My teacher said that too. He said it rather hoarsely.
> yes 4 | m5 | You shut the inn because of the cough. Nobody else caught it. Amara has opened all the windows again.
> no 2 55% | p-2 m-7 | You did not shut the inn. Now everybody has the cough. Even the geese keep away from us.

# place:inn-strong | ask | b-8 p1 | m-1
@ bruno | Stay with us | Six is a lot
" I am Hector the Strongman. I can carry a piano alone! I like it here. | I am strong, but I eat a lot of bread. I eat as much as six men! May I stay in your town?
+ Thank you! I would hug you, but the healer has forbidden it. | peek 1.6
- I understand. I will be sad for six, too.
> yes 4 | w12 m2 | You let Hector stay. He carried fallen trees out of the forest, two at a time. He called it a walk.
> no 3 | w-6 | You did not let Hector stay. He leaned on the bridge to say goodbye, and a part of it broke.

# place:inn-spy | risk | g-50 | -
@ stranger | Lose to him | Count again | rank 2
" Hush! I am a spy. I count your soldiers for another king. Some are only coats on sticks. | Lose some gold to me at cards. Then I write that you have a very big army. Will you lose to me?
+ What a pity, Your Majesty. Shall we say two hundred? And a dragon. | fingers 3, pays 0.6
- As you wish. Eleven. The coats were quite good, though.
> yes 4 | g70 m6 | You let the spy win at cards. He wrote that your army is huge. The other king's men ran and left gold.
> no 4 60% | g-90 m-4 | You did not pay the spy. The other king's men came and robbed us. They knew which soldiers were coats.

# place:inn-packing | both | g-30 | p-2 m-1
@ rosa | Play for them | Good journey
" I am Maud, I keep the inn. A family wants to leave our town. They say that they have no luck here. | Pay for their beds and win a game of cards for them. Then they may stay! Will you play for them?
+ They have put down one bag. Thirteen turns, they say, and not one more. | turns 13, wins 5 people
- They have left at once. So has somebody else. One of the bags was his.
> no 3 50% | p-2 m-1 | You let the unlucky family leave. They wrote that it is nice there. Now more people have left.

# place:inn-circus | both | m5 | m-1
@ rosa | All of them | No lions | fact circus-outside
" I am Maud, I keep the inn. A circus wants to sleep here! They have a goat, and a real lion. | They cannot pay, but they will do a show. The goat hides under my bar! May they all sleep here?
+ The lion sleeps on the ground floor. And somebody has to lie to the goat. | pairs 7, pays 1.3
- I have told him through the door. He was very polite. He has scratched it only once.
> yes 2 50% | b-9 | You let the circus sleep at the inn. The lion ate the breakfast of all the guests, for two days.
> yes 2 50% | p3 m2 | You let the circus sleep at the inn. The rope walker liked it so much that he lives here now!
> no 1 | g20 | You let no lion into the inn. He slept outside the door! No guest went out, and all bought two breakfasts.
`];
COURT_TEXTS.push(...EVENING_TEXTS);
