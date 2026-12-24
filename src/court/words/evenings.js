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
" They are nine at the back door. Yesterday they were four. | They only came for the smell, they say. A smell is not a supper.
+ Then catch well. What lands in the basket goes out of the back door. | pays 0.8 mood
- It is shut. I have put a cloth along the bottom, for the smell.
> yes 3 65% | p3 m2 | One of the families from the back door has stayed. They sweep the yard before anybody asks.
> yes 3 35% | b-7 | It has got around. This morning forty stood at the back door, and one of them had a cart.
> no 2 50% | b-6 | Somebody came in through the pantry window. He must be very thin. It is a small window.

# place:kitchen-hot | risk | - | -
@ basil | Let it bake | Open a window
" The oven is too hot tonight. It wants to bake twice as much. | I can let it. Or I open a window. The chimney would like the window, I think.
+ Here we go! If something smells of eyebrows, take a step back. | fast 1.7, burnt 2, pays 1.2
- Good. A cool oven is slow, but it has never hurt anybody. | fast 0.8, burnt 0
> yes 2 45% | w-8 m-2 | The soot in the chimney had caught fire, quite slowly. In the morning there was less roof.
> no 1 55% | g14 | The window of the kitchen is open now, and the whole lane can smell the bread. It queues, and it pays.
> no 1 45% | b-4 | The window of the kitchen is open now. The cat knows it, and she has told her friends.

# place:kitchen-mice | tempt | - | -
@ tilda | Bake it all | Pour it out
" This sack was cheap. The flour smells of mice, and a little of cat. | Baked, nobody can tell. I would not eat it myself. But I knew the mice.
+ As you wish. Big spoons, open windows, and nobody asks! | seconds 36, pays 1.3
- Then there is only the small sack. It is a good sack, but it is small. | seconds 22
> yes 2 | m-10 | Half the town has a stomach ache. The other half was at a wedding and feels wonderful.
> no 2 | b5 | The pigeons tried the flour that was poured out. They have moved to the next town, and the seeds are safe.

# place:kitchen-black | risk | m-2 | -
@ pippa | Burn them | Not in here
" I need black rolls! Black as a night in a bag. They stay warm for hours, you see. | I pay for every one. And please do not ask what the last box did. It was a good box.
+ Wonderful! Tonight the black ones are the good ones. Do not blow on them. | burnt 4, black 3, pays 3 gold
- Then I burn them at home. My neighbour has moved away anyway.
> yes 3 55% | g40 | Ada's warm boxes are a success. She sends the king his part, and a box. It hums.
> yes 3 45% | w-9 m-3 | One of Ada's warm boxes got much too warm. The shed around it is gone, and so is the shed next to it.
> no 2 | w4 | Ada has tried her warm box at home instead. Her roof came down in your yard, as very good firewood.

# place:kitchen-butter | risk | - | -
@ petunia | Run on it | Scrub it off
" Surprise! I have polished your kitchen floor. With butter. See how it shines! | You must run on it. It is like flying, and then it is like sitting. I pay for what breaks.
+ Oh, how lovely! Everybody, hold on to something! | butter 1, golden 1.5
- Soap. How sad. There goes a part of the evening. | seconds 22
> yes 2 55% | g20 | The princess has paid for nine plates, one window and the second best knee of the cook.
> yes 2 45% | m-6 | The cook walks with a stick now. Lunch is late every day, and everybody looks at the princess.
> no 1 60% | g15 | The princess had to scrub the kitchen floor. Under the butter lay the ring that your grandmother had lost.
> no 1 40% | b-3 | The butter is off the kitchen floor, and there is no other. The dry bread goes to the hens.

# place:kitchen-wedding | ask | b-4 m2 | m-2
! I need four golden loaves, dear. I pay as soon as the uncles have gone home. They never go home. | |
@ plum | Bake them | Poor niece
" My niece gets married tomorrow, and the baker has run away. With the other niece. | I need the golden ones, dear. I pay as soon as the uncles have gone home. They never go home.
+ Bless you, dear. The golden ones! The others are for the uncles. | golden 3, pays 0.3
- Then they shall have cabbage. People remember a cabbage wedding, dear.
> yes 3 55% | g40 m2 | The uncles have gone home. Auntie Plum has paid, in very small coins and in cake.
> yes 3 45% | b-8 | The uncles have not gone home. They have found the pantry, and Auntie Plum sends one slice of cake.
> no 2 | b-5 | The uncles of Auntie Plum's niece came to ask for the golden loaves. They asked with their mouths full.

# place:kitchen-spice | risk | g-30 m2 | -
! One pinch is thirty coins. I never know which country. The last king got one with a war in it. | |
@ zahir | One pinch | Salt will do
" One pinch of this, and your bread tastes of a country far away. | I never know which country. The last king got one with a war in it.
+ A small pinch! Smaller. No, smaller. Well. Now it is in. | golden 2, burnt 1.3
- Salt. Your Majesty likes it quiet in the mouth.
> yes 2 65% | m9 | The bread tasted of a country by the sea. The whole town sat on the roofs and looked for it.
> yes 2 35% | m-6 | The bread tasted of a country where everybody quarrels. The town was very good at it.
> no 2 60% | g-12 | Zahir sold his pinch to the next king. The bread there tastes of the sea, and our people go there to eat it.
> no 2 40% | g14 | Zahir sold his pinch to the next king. The bread there tastes of a quarrel, and they are buying ours.

# place:kitchen-nest | both | - | -
@ basil | Bake softly | Bake hot
" A mouse lives under the oven, with eleven children. When I bake hot, they cough. | If they move out, they move into the pantry. They have looked at it already.
+ Softly, then. The smallest one has waved. | fast 0.7, burnt 0.5
- Hot it is. I have told them to open a window. They have no window. | fast 1.2
> yes 4 50% | g10 m2 | The mice under the oven have paid their rent: ten coins and a very small letter.
> no 2 50% | b-7 m-1 | The mice from under the oven have moved, as the cook had feared. The pantry is nice and cool.

# place:kitchen-school | both | b-4 m3 | m-1
! They need four loaves of dough. I count the fingers before and after. It should be the same number. | |
@ oswin | Let them in | Too hot here
" The school would like to bake, just once. Thirty children, Your Majesty. That is sixty hands. | I shall count the fingers before and after. It should be the same number.
+ Quietly, children! Not the oven! That is the oven! | fast 1.3, burnt 2, golden 1.5, pays 0.4
- Very wise. I shall read them a book about bread. It is a long one.
> yes 4 50% | b8 | The children bake at home now. Every house has rolls, and every house has one black wall.
> yes 1 50% | m-6 | For half a night the town looked for a missing child. It was asleep in the flour, and very white.
> no 3 | w-4 | The children learned baking from a book, without your oven. Chapter two is about fire. We had a shed there.

# place:kitchen-soldiers | both | b-6 m1 | -
@ edgar | Feed all 80 | Lock the barns | rank 1
" A company marches past at midnight. Eighty men, and every one has his spoon out already. | Soldiers who have eaten sing and go on. Now and then they come back. The others stop, and look into barns.
+ Splendid. Faster, Your Majesty! I can hear the spoons. | fast 1.4, seconds 36, pays 0.4
- Locked. They will try the door, of course. They are trained for doors.
> yes 3 60% | g40 | The company has reached the border. It sends a purse, and a song with your name in it. The name is wrong.
> yes 3 40% | b-9 m-1 | The company has come back. The border was closed, the men say, and they still had their spoons out.
> no 1 60% | b-10 m-2 | In the morning the barns were open. The soldiers had left a note: it was a good lock.

# place:kitchen-ghost | risk | - | -
@ basil | Let him rattle | Not in here | fact ghost-in-hall
" The ghost wants to help tonight. He rattles the pans, and the dough gets such a fright that it rises. | Afterwards he wants to be praised. He can listen to that all night.
+ There. Hear that? Be nice to him. It is his first job in two hundred years. | fast 1.3, golden 2.5
- I have told him. He went through the wall without a word. Through the wall with the plates.
> yes 1 55% | m-7 | The ghost was praised until four in the morning. The whole castle lay awake and had to listen.
> yes 1 45% | m4 | The ghost was so tired from his work that he slept all night. So did everybody else.
> no 2 50% | b-3 m-2 | The ghost has salted the dough. Twice, and then once more, because nobody had said anything.

// ---- the forest. Hazel the Forester says the worst things very calmly
# place:forest-oak | tempt | - | -
@ hazel | Cut the oak | Let it stand
" The old oak has a door. Somebody lives in there, and he wipes his feet. | It is as much wood as three trees. The owls sit on it and look at my axe.
+ As you say. I have knocked first. Nobody wanted to open. | hard 7, first 3
- Good. The owls have turned their heads again. The other way round.
> yes 3 | b-9 m-2 | The owls have left with the oak. The rats have heard of it, and they have told their cousins.
> no 4 50% | g30 m1 | A small purse hung on the gate this morning. For the tree, says the note. The writing is tiny.

# place:forest-river | tempt | - | -
@ hazel | By the river | On the hill
" By the river they stand in a row, and the ground is soft. That is easy wood. | Their roots hold the bank. My grandfather cut there once. We still have his boat.
+ Easy it is. Mind your feet. The bank is thinking. | green 1.6, swings 14
- Up the hill, then. It is steep, and the trees up there have opinions. | green 0.8
> yes 4 75% | b-9 m-4 | The bank by the river had nothing to hold on to. It went, and it took a field along.
> no 3 | w5 | The trees from the hill came down by themselves, straight into the yard. Hazel says that she had planned it.

# place:forest-thieves | both | m2 | m-2
@ hazel | Give them half | Take it back
" I have caught the wood thieves, Majesty. There are five of them, and the oldest is nine. | They have blue fingers. They asked whether they should put it back, and where it had been.
+ I have told them. The smallest one has saluted, and fallen over. | pays 0.5
- I have it all back. It was not much. They said thank you. I do not know why. | swings 13
> yes 4 60% | w6 m2 | Every morning a bundle of dry twigs lies at the gate now, with a hair ribbon around it.
> no 2 50% | w-6 | The children have come back for the wood. This time they had brought their uncles.

# place:forest-wolves | both | m1 | -
@ mira | Cut the bushes | Leave them
" The wolves sit in the bushes and watch my sheep. One of them has a napkin. | Without the bushes they would have to stand in the open. They hate to be seen hungry.
+ Thank you! It is mostly thorns, I am afraid. And the wolves are looking at you now. | hard 2, pays 0.6
- Then I count my sheep every night. I fall asleep at twelve. There are thirty.
> yes 3 75% | b4 m5 | Nobody sits in the bushes any more. Mira has slept a whole night, and she brings cheese.
> yes 3 25% | b-4 | The wolves came to the gate and asked about the bushes. They ate the guard's supper while they waited.
> no 3 45% | b-7 m-2 | Mira has counted her sheep again. It was a short night, and now it is a short list.

# place:forest-wind | risk | - | -
@ nemo | Cut now | Go home early
" Big wind tonight. I tasted it in my soup. | Cut now, and the wind helps you to push. It does not say which way.
+ Hold your hat and hit quickly. The tree will not stand still for you. | drift 1, hard 3, pays 1.3
- Clever. I was clever once. It was a very dull evening. | swings 8
> yes 2 45% | w-4 m-4 | A tree that the wind had pushed lay on the road for two days. The post was under it.
> no 2 50% | w10 | The wind has cut a whole row of trees in the night. It wanted no wages.

# place:forest-mast | both | - | -
@ nell | Cut the mast | It stays
" I need a mast. One tree, very tall, no knots. That one there. It has been looking at me. | I pay well. But lightning likes the tall one. Without it, the lightning has to choose again.
+ Straight cuts, please! It will go around the world, and I do not want to be laughed at. | green 0.7, hard 6, pays 3 gold
- Pity. Then it will be a short ship.
> yes 4 50% | w-9 m-2 | Lightning came down and looked for the tall tree. It was not there, so it took the barn.
> yes 4 50% | g40 | Tess's ship is back, with your mast on it. That tree has seen more than all the others here.
> no 4 50% | w5 | Lightning has found the tall tree again. It was a tidy piece of work, and everybody took some home.
> no 4 50% | g-12 | Tess has bought her mast in another forest. Her ship sails past us now, with a very straight back.

# place:forest-witch | both | - | -
@ griselda | Walk around | I need wood
" Careful, little king. My mushrooms sleep here. They are the quiet kind. | If you wake them, they sing. Walk around them, and one day you will be pleased. Or surprised.
+ On your toes! That was close. I like you. Do not let it frighten you. | green 0.75, swings 10
- Then swing, little king. I shall give everybody some wool for their ears. No. I shall not. | green 1.2, swings 13
> yes 3 60% | m6 | Everybody with a cough found a small green bottle at the door. It tastes awful, and it helps.
> yes 3 40% | m-3 | The witch has said thank you. The beard of the mayor is green now. He had not asked for it.
> no 2 60% | p-1 m-4 | The mushrooms sing at night, all with the same voice. The whole town knows the song by heart.

# place:forest-bet | risk | g-30 | -
@ olaf | I bet | I like trees
" Ha! You hit like somebody who asks the tree first! You will never fill that cart tonight! | Bet with me! I always pay double. Ask my brother. He has my other ship.
+ HA! Up to here! My beard is the line! | goal 26, quick 1.2, wins 70 gold
- The king LIKES trees! I will tell it at home. They will want to hear it twice!
> yes 3 60% | m3 | At the inn they tell of the king's axe and of Olaf's beard. In the story both of them are much longer.
> no 1 | w5 | Nobody wanted to bet, so Olaf cut trees against himself. He lost, and he has left you the wood.

# place:forest-beavers | both | - | -
@ hazel | Share them | All for us
" The beavers need the thin trees for their dam. We need the thin trees too. | They were here first. They have it in writing, on a tree.
+ I have told them. They work at night, and they leave us the thick ones. | hard 5, green 0.9
- All for us, then. The beavers stand over there and hold hands. | hard 3, green 1.1
> yes 4 50% | b5 m2 | The dam of the beavers holds. Below it there is a new meadow, and nobody had to pay for it.
> no 4 50% | b-7 m-2 | The dam has broken. It was a few thin trees short. The water came as far as the baker.

# place:forest-acorns | both | - | -
@ hazel | Cut them | Other trees
" These are beeches. The boars eat the nuts, and when they are full, they sleep. | You can have the beeches. Then the boars will look for something else. You have gardens.
+ Good wood. The boars are getting up. I would not call that a good sign. | green 1.4, pays 1.4
- Then we take the old pines. They are crooked, but nobody eats under them. | green 0.9
> yes 3 80% | b-9 m-3 | The boars have been in every garden. They ate the beans, the roses and one hat.
> no 3 | b5 | The boars still have their acorns, so they leave the gardens in peace. The beans have never been so calm.

# place:forest-bridge | ask | g-25 m2 | -
! 25 coins for four good beams and a smith, and it is quiet. I can run fast, but not on water. Not twice. | |
@ calla | Mend it | Let it hum | rank 1
" I run over the bridge six times a day. Since Monday it hums. A bridge should not know songs. | Four good beams and a smith, and it is quiet. I can run fast, but not on water. Not twice.
+ I hold the list, you swing the axe. That one! And that one! | swings 14, pays 0.4
- Then I run faster in the middle. That is where it hums most.
> yes 4 | g30 m2 | Since the bridge has new beams, the carts come this way again. They pay, and they wave.
> no 3 65% | g-40 m-3 | A cart full of plates went through the bridge. One could hear it in the castle.

# place:forest-giant | risk | - | -
@ hazel | Let him pick | Thank him | fact giant-on-hill
" The giant from the hill would like to help. He does not cut trees. He picks them. | He is very kind, and he cannot see his feet.
+ Stand still now. No, stiller. He is picking. | swings 8, hard 2, green 1.5, pays 1.8
- I have thanked him. He has blushed, and it got warm in the whole forest.
> yes 2 60% | b-8 m-2 | The giant was so proud that he walked home across the fields. One can see where.
> yes 2 40% | w10 | The giant has picked some more, just for fun. They lie at the gate, with their roots and one angry bird.
> no 2 55% | b4 | The giant was so happy with your thank you that he put pears on the gate. And the gate on some pears.
> no 2 45% | w-4 | The giant shook hands with everybody before he went home. Two fences and a barn door were shaken as well.

// ---- the inn. Maud has seen everybody come, and most of them go
# place:inn-purse | risk | g-40 | -
@ felix | I play | Not with a cat
" Your Majesty plays for guests. How sweet. I play for purses. | All pairs in twelve turns, and I pay double. My cat watches the cards. She tells nobody. Nearly nobody.
+ A king with a purse. Deal, Maud. Softly, please. The cat is thinking. | turns 12, wins 90 gold
- She is not offended. She is never offended. She only remembers.
> yes 4 40% | g-30 | It has got around that the king plays for money. Three men with cards came at night, and the guard let them in.
> no 1 | g10 | The cat of Mister Felix had supper in your kitchen. Under her bowl lay two aces and some coins.

# place:inn-smiths | tempt | g30 | -
@ rosa | Give them beds | Ask them
" Three men want beds and no questions. They pay in front, and they look at my windows. | All three are called Smith. One of them had to think about it.
+ As you wish. They play along, and they shuffle very well. I have counted the spoons. | fingers 3
- I have asked. They have remembered another inn.
> yes 3 75% | g-70 m-2 | The three Smiths have left early, by the window. The spoons and the big clock went with them.
> yes 3 25% | p3 m3 | One of the Smiths really is a smith. He has sent for his family, and he mends all the pots.
> no 1 | g20 | The three Smiths were asked for their names again. They gave four, and left without their heavy bags.

# place:inn-crown | both | g-40 m7 | m-2
! It is forty coins for all of them. In the morning they will love nobody, and they will not get up. | |
@ rosa | I pay for all | Not tonight
" It is full tonight. If the king pays for everybody, they will love him until the morning. | In the morning they will love nobody, and they will not get up.
+ They have heard it. I cannot hold the tray still any more. | peek 0.6, pays 1.5
- It has got very quiet. One of them counts his coins, loudly, so that you can hear it.
> yes 1 70% | b-7 m-3 | Nobody got up this morning. The dough did, but nobody was there to stop it.
> no 1 | b4 | Nobody got a free drink, so nobody has a headache. The bakers were early, and hit the dough rather hard.

# place:inn-sailors | risk | p4 | m-2
@ barnaby | They may stay | Back on board | fact harbour-open
" My sailors have found out that a floor can stand still. They want to stay on land. | Good people. Loud people. But somebody has to pump, and that ship drinks a lot.
+ That was quick. They have thrown their hats into the fire. And mine. | pairs 7
- Aye. I will carry them down. One of them is asleep under the table already.
> yes 3 65% | g-50 | Captain Jonas has pumped alone for three days. Then he got tired, and now the ship is a reef.
> no 4 60% | g40 | Captain Jonas is back with a full ship. His sailors have kissed the floor of the inn.

# place:inn-portraits | tempt | - | -
@ scarlet | Your cards | Maud's cards
" Play with mine! I have painted everybody in your town. And on the back, very small, where they live. | You may look at them as long as you like. I have looked at them for weeks.
+ Pretty, are they not? That one there has a lovely window. It does not shut. | peek 2.5, pays 1.3
- Old cards. They stick. Well, nobody has ever got rich with them.
> yes 4 70% | g-60 m-2 | Nine houses had a visitor in one night, and in all nine nobody was at home. Somebody had a list.
> no 2 | g18 | Maud knows every spot on her old cards. Scarlet the Pirate has lost to her, and the crown gets its part.

# place:inn-magic | risk | m2 | -
@ luna | Show us | Cards only
" When you blink, two cards change places. That is not me. That is how cards are. | Later I make a guest disappear. The first half of that trick works very well.
+ Look here! No, here. Too late. | fingers 2, pays 1.5
- Nobody wants to be amazed any more. Then I make my supper disappear.
> yes 2 50% | p3 m2 | The guest is back whom Luna had made disappear. He has brought two friends, and a hat full of sand.
> yes 2 50% | p-3 m-5 | The second half of Luna's trick does not work yet. The family of the guest has asked twice.
> no 2 50% | b4 | Luna showed only tricks with cards. At the end a rabbit, two hens and a cheese came out of the pack.
> no 2 50% | g-12 | Luna showed only tricks with cards. She found the queen in every pocket, and after that no purse in any.

# place:inn-song | both | m4 | m-1
@ rosa | One more song | Time for bed
" One more song, they say. The bell ringer stands on the table. He is the song. | The whole lane lies awake. They never come in here, and they never forget a night.
+ You have heard the king! Shut the door. No, from the inside. | pairs 7, pays 1.2
- Out, all of you. Quietly. You too, and you, and whoever is under there. | pairs 5
> yes 1 70% | m-8 | Nobody in the lane behind the inn has slept. The bell ringer has, until noon. So nobody got up.
> no 1 | b4 | The lane behind the inn has slept all night, and it says thank you in cheese. The singers only hum at you.

# place:inn-cough | both | g-25 m-1 | -
@ amara | Shut it | Only a cough
" Four of the guests have a small cough. It is a friendly one. It likes to meet people. | Shut the house, and pay for my onions. You lose an evening. I have seen towns lose more.
+ Thank you. The four stay here, with me and with a lot of onions. | pairs 4, pays 0.6
- My teacher said that too. He said it rather hoarsely.
> yes 4 | m5 | The cough got bored behind the shut door, and it has left. Amara has opened all the windows.
> no 2 55% | p-2 m-7 | The cough has met everybody now. The guard coughs, the priest coughs, and the geese keep away.

# place:inn-strong | ask | b-8 p1 | m-1
@ bruno | Stay with us | Six is a lot
" I can hold this lamp with one finger. All evening! And it is not even my best finger. | May I stay in your town? I eat for six. But I have never asked anybody to help me with a piano.
+ Thank you! I would hug you, but the healer has forbidden it. | peek 1.6
- I understand. I will be sad for six, too.
> yes 4 | w12 m2 | Hector has carried the fallen trees out of the forest, two at a time. It was a nice walk, he says.
> no 3 | w-6 | Hector the Strongman has left us. He leaned on the bridge for a last look back, and the bridge leaned, too.

# place:inn-spy | risk | g-50 | -
@ stranger | Lose to him | Count again | rank 2
" I count soldiers for another king. Here I have got to eleven, and two of them were coats. | Lose some money to me, slowly, and I will write down a larger number.
+ What a pity, Your Majesty. Shall we say two hundred? And a dragon. | fingers 3, pays 0.6
- As you wish. Eleven. The coats were quite good, though.
> yes 4 | g70 m6 | A foreign army has read the number and turned around. It was in such a hurry that it lost its purse.
> no 4 60% | g-90 m-4 | Strangers rode through the town at noon and took what they liked. They knew where the coats stood.

# place:inn-packing | both | g-30 | p-2 m-1
@ rosa | Play for them | Good journey
" A family sits by the door with all its bags. In the next town one sleeps better, they have heard. | Pay their beds and win a quick game, and they might believe in luck again. The others watch.
+ They have put down one bag. Thirteen turns, they say, and not one more. | turns 13, wins 5 people
- They have left at once. So has somebody else. One of the bags was his.
> no 3 50% | p-2 m-1 | The family has written that it is nice there. Some of their old neighbours have packed as well.

# place:inn-circus | both | m5 | m-1
@ rosa | All of them | No lions | fact circus-outside
" The circus wants to sleep in here, just once. The lion too. He would like the room with the goat. | They pay with a show. The goat has said nothing. The goat is under my bar.
+ The lion sleeps on the ground floor. And somebody has to lie to the goat. | pairs 7, pays 1.3
- I have told him through the door. He was very polite. He has scratched it only once.
> yes 2 50% | b-9 | The lion has slept well. Then he ate the breakfast of the inn, and the breakfast of tomorrow.
> yes 2 50% | p3 m2 | The rope walker has moved into the inn. The stairs, he says, are the most exciting that he has ever seen.
> no 1 | g20 | The lion slept outside the inn. So all the guests stayed inside until noon, and paid for two breakfasts.
`];
COURT_TEXTS.push(...EVENING_TEXTS);
