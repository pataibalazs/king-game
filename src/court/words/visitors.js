// What the visitors of court/visitors.js cost and what comes of them: the liars and the honest ones who look like liars,
// the captains, and the great questions. A liar has a row with "?": that is what the buttons show. How a row is written
// stands in court/weights.js.
COURT_TEXTS.push(`
# special:crook:fabian-doctor | trap | g-40 | m1
! Your whole town has the purple hiccups! I have been a doctor since breakfast. Will you pay for my medicine? | One big spoon a day! It is not pea soup. Nobody said pea soup. | Nobody is ill? Then I was even quicker than I thought!
? g-40 m5 | -
> yes 2 | m-3 | You paid the doctor for his medicine. It was cold pea soup. Nobody was ill before, and now they are.
> no 1 | b5 | You sent the doctor away. He left his medicine here. It is a very good pea soup!
> yes 0 | - | The new medicine is green, and there is a piece of ham in it.
> no 0 | - | The guard looked into the doctor's hat. He found a spoon, a pea and a pot of glue.
# special:crook:fabian-duchess | trap | g-40 | m1
! My golden coach is stuck in the mud! My husband pays back double. Will you lend me some gold? | How kind! I shall curtsy. Oh! My knee is not used to it. | Then a duchess must walk! In these boots! I mean, in these slippers!
? g60 | -
> yes 3 | m-2 | You lent the duchess gold. She writes that she pays back double. But she sent nothing.
> no 1 | g-8 | You did not help the duchess, so she had to walk. She took your best boots along.
> yes 0 | - | The golden coach was a wheelbarrow. The duchess pushed it away herself.
> no 0 | - | The guard looked into the duchess's wig. He found a razor and a pipe.
# special:crook:fabian-inspector | trap | g-50 | g20
! Every king must pay king tax! The law is so new that only I have read it. Will you pay your gold today? | Here is your receipt. Please do not read it. | Then I must be very strict! Next time. From far away.
? g-50 m3 | m-3
> yes 2 | m-2 | You paid the inspector his king tax. There is no such tax! The whole town laughs, and so do the geese.
> yes 0 | - | The receipt says: one fish, two onions. It is a shopping list.
> no 0 | - | The guard looked into the inspector's hat. He found coins of four other kings.
# special:crook:fabian-monk | trap | b-10 | b3
! I have not spoken for ten years. I tell that to everybody! Will you give bread to my silent brothers? | Bless you! We shall eat it loudly. I mean, silently! | Then I say no more! For a minute.
? b-10 m6 | m-2
> yes 3 | m-2 | You gave the silent monk bread. Then he sang at the inn all night. Nobody could sleep.
> yes 0 | - | The silent brothers were nine seagulls. They were not silent.
> no 0 | - | The guard looked into the monk's hood. He found rolls and a book of drinking songs.
# special:crook:fabian-fortune | trap | w-6 | m1
! I see a man who tricks you. He has NO moustache! Will you give me wood for my fire? Then I see more. | I see wood! I see my own warm feet! | I knew that you would say yes! No! I knew that, too.
? w-6 m4 | -
> yes 2 | m-3 | You believed Madame Fog. So the town chased three men without a moustache. One was the baker.
> no 0 | g12 | The guard looked into her turban. He found your teapot and some coins.
> yes 0 | - | Her glass ball was an onion. Everybody cried when it was cut.
# special:crook:fabian-children | trap | b-10 | m2
! We are two poor children in one coat! I am the upper one. Will you give us bread, uncle king? | Thank you, uncle king! Franz is shy. He is a turnip. He is ASLEEP! | Then we both cry! Franz cries very quietly.
? b-10 m8 | m-6
> yes 2 | m-2 | You gave Fritz and Franz bread. Then two real children came for soup, and nothing was left.
> no 2 | g25 | You sent Fritz and Franz away. We tried their key at the inn. Your stolen candlesticks were there!
> yes 0 | - | The lower child was a turnip. The upper one was forty years old.
> no 0 | - | The guard looked into the little cap. He found a pipe and the key of an inn.
# special:crook:fabian-ghost | trap | b-12 | m2
! I am your grandfather. Or your grandmother! Will you give me bread? If not, I walk here every night! | Whooo! And some butter! Whooo! | Whooo... ouch! Who has put a wall there?
? b-12 m4 | m-5
> yes 2 | m-3 | You fed the ghost. Then he stole all the sheets. Nobody dares to hang up the washing now.
> no 1 | b5 | You sent the ghost away. Nine families got their washing back, and they thank you with pies.
> yes 0 | - | The ghost left bread crumbs behind, and the prints of big boots.
> no 0 | - | The guard looked under the ghost's sheet. He found the washing of nine families.
# special:crook:fabian-twin | trap | g-50 | m1
! You never see us both in one room. Strange, is it not? Will you pay me to catch my bad brother? | I shall find him! I know where I sleep. Where HE sleeps! | He will be so glad! Angry! He will be so angry!
? g-50 m6 | m-2
> yes 3 | m-2 | You paid Filbert to catch Fabian. He writes: I caught myself and let me go. Thank you for the gold!
> no 1 | g-10 | You did not pay the honest twin. When he left, your mirror left with him.
> yes 0 | - | The honest twin looked into his mirror, waved, and ran.
> no 0 | - | The guard looked into the twin's hat. He found a name in it: Fabian.
# special:crook:fabian-moon | trap | g-70 | b3
! Nobody has paid for the moon! Without your gold it goes out in the morning. Will you pay for the moon? | You will have it every night! Not in the day. That costs more. | Then it goes out! Oh. It has not heard me.
? g-70 m3 | m-8
> yes 2 | m-3 | You paid for the moon. Now every child asks why. Nobody in the castle has an answer.
> yes 0 | - | The man from the moon rode home on a donkey.
> no 0 | - | The guard looked into the moon man's hat. He found a candle and cheese rolls.
# special:crook:fabian-king | trap | g-60 m-2 | m3
! There is a mistake! I am the king here, not you. May I have my chair and my chest of gold back? | At last! Sit over there, please. And do not touch my crown, it is wet. | Then I go on being king at the inn!
? m8 | m-3
> yes 2 | m-4 | You let the wrong king rule for an hour. He made a law: everybody must grow a moustache.
> no 2 | g15 | You kept your chair. King Fabulon made a beer tax at the inn. The inn paid it to you!
> yes 0 | - | The wrong king sat on your chair for one hour. He gave himself a purse of gold.
> no 0 | - | The guard looked into the paper crown. He found ten name tags. One says: Fabian.
# special:crook:fabian-himself | risk | g-30 p1 | m-2
! I tricked many people, and I am tired of it. Will you pay me for honest work at your gate? | You will not be sorry! That was the first true thing I said this week. | I understand. I would not believe me either.
> yes 4 65% | g60 m5 | You gave Fabian honest work at the gate. He knows every trick! He caught four liars in one day.
> yes 4 35% | g-50 m-2 | You gave Fabian honest work at the gate. After three days he left, with your clock and your spoons.
> no 5 | m-1 | You did not hire Fabian. He sells hats by the road now. He tells the truth, and nobody believes him.

# special:crook:cellar-man | trap | g-50 | m1
! Your cellar is very wet! I have never been in it, of course. Will you pay me to dry it? | Good! I know the way. I mean, somebody will show me. | As you like. Be careful on the third step, it is loose.
? g-50 m4 | -
> yes 2 | b-5 | You paid Kester to dry the cellar. It is dry now. It is also empty, because he took the hams.
> no 1 | b6 | You sent Kester away. The cook looked under the loose cellar step. All our lost hams were there!
> yes 0 | - | Kester went down without a light. He knew every step.
> no 0 | - | The guard looked into Kester's cap. He found your cellar key and a slice of ham.
# special:crook:spoon-lady | trap | g-30 | g30
! There is a thief here! Your silver spoons are in my bag. I mean, they are gone! Will you pay me to find them? | I shall look everywhere! Clink. That was my other knee. | Then I must go! Clink, clink. New shoes.
? g-30 m4 | -
> yes 2 | g-20 m-1 | You paid Lady Pearl to find your spoons. Now she sells them in the next town.
> yes 0 | - | The spoons are still gone. The whole court ate the soup with forks.
> no 0 | - | The guard looked into the lady's hat. He found your spoons and a sugar bowl.
# special:crook:horse-dealer | trap | g-40 | m1
! Look at my three fine horses! They have ten legs, all together. Will you buy them to pull your wood? | A good choice! Do not lift the blanket of the third one. | Then come, my dears. You too, Peter. I mean, horse!
? g-40 w8 | -
> yes 2 | b-4 | You bought three horses, and one was a man. The other two have eaten the hay and the mayor's hat.
> no 1 | g-15 | You did not buy the horses. The dealer came with three and left with four. One of them was yours!
> yes 0 | - | The third horse took off its head. It was a man, and he went home.
> no 0 | - | The guard looked into the dealer's hat. He found a horse tail and a needle.
# special:crook:bridge-seller | trap | g-50 | m1
! Everybody was happy with my bridge! Now it can be yours. Will you buy it? | You are the best owner it ever had. This week. | Then I ask the next king. He has not got it yet, I think.
? g-50 m5 | -
> yes 3 | m-3 | You bought Sylvia's bridge. Four other people bought it, too. Now you all quarrel about it.
> no 2 | g25 | You did not buy Sylvia's bridge. The next king did! He came to see it, and paid our toll both ways.
> yes 0 | - | Five people stand on your bridge. Each of them has bought it.
> no 0 | - | The guard looked into her hat. He found papers for the same bridge, twelve times.
# special:crook:gold-maker | trap | w-12 g-5 | w4
! I am very poor. That is a secret! I need wood for the gold, and a coin for soup. Will you give me both? | It will be gold by Friday! Do not touch it. Do not wash it. | Then I stay poor. It is a secret why.
? w-12 g70 | -
> yes 3 | m-2 | You gave Orlo wood to turn into gold. One log came back. It was only yellow paint, and rain washed it off.
> yes 0 | - | The gold maker left with your wood. Your gate is yellow where he touched it.
> no 0 | - | The guard looked into his hat. He found our logs and a brush with yellow paint.
# special:crook:dragon-hero | trap | g-40 | m1
! I fought a dragon for you on Monday! I was in bed all Monday. Will you pay for my new sword? | To the dragon! Which way is the other way? | Then I shall fight nobody. As always.
? g-40 m5 | -
> yes 3 | m-2 | You paid for Sir Hartmut's sword. Then a real dragon sneezed. He hides under a table at the inn.
> no 2 | b4 | You did not pay Sir Hartmut. He forgot his helmet here. A hen lays her eggs in it now.
> yes 0 | - | The hero did not buy a sword. He bought a second pillow.
> no 0 | - | The guard looked into the hero's helmet. He found a bread roll and warm socks.
# special:crook:silent-husband | trap | b-10 | m1
! Poor Otto has lost his voice. He told me so himself! Will you give us bread? | He says thank you! With his hands. Very loudly. | He says that you are mean! I mean, he looks it.
? b-10 m5 | m-3
> yes 2 | m-2 | You gave bread to Otto, who cannot speak. He sells it at the market now, and he shouts.
> no 1 | b5 | You gave Otto no bread. Next he had no legs. A dog came, he ran, and he lost a bag of bread.
> yes 0 | - | Otto sells your bread now. You can hear him shout from the tower.
> no 0 | - | The guard found a list in her scarf. Monday: no voice. Tuesday: no legs.
# special:crook:holiday-man | tempt | g60 | m1
! I pay you gold if your people come on holiday with me! They only need a shovel and a lamp. May they come? | Wonderful! The rest begins at four in the morning. | Then I must dig my holiday alone!
? g60 m3 | -
> yes 2 | p-6 m-9 | You let your people go on Kasimir's holiday. It was a coal mine! Some never came back.
> no 3 | g15 | You kept your people at home. Kasimir dug alone and came up in your kitchen. He paid for the floor.
> yes 0 | - | The guests went on holiday. They went down a ladder, two by two.
> no 0 | - | The guard looked into Kasimir's hat. He found a bill for twenty shovels.
# special:crook:warm-coins | tempt | g70 m-1 | m1
! I pay for your old bell with new gold coins! They are still warm. Do not bite them! Will you sell the bell? | A pleasure! Keep them dry, and away from mice. | Then I eat them myself. KEEP them! I keep them!
? g70 | -
> yes 2 | g-110 m-6 | You sold the bell for warm coins. They were painted biscuits! A mouse ate them and nibbled your treasure.
> no 1 | b4 | You kept your bell. Melchior lost some of his coins in the yard. They are very good ginger biscuits!
> yes 0 | - | The bell left on a cart. Nobody knows when it is noon now.
> no 0 | - | The guard looked into Melchior's hat. He found gold paint and a rolling pin.
# special:crook:young-water | trap | g-40 | m1
! I have sold it for a hundred years, and I am fifty. Will you buy some for your old people? | Only small sips, or you will need a cradle! | As you like. Come, Lars. That is the water. Not the frog.
? g-40 p4 | -
> yes 2 | m-2 | You bought Nerissa's water. The oldest man drank six bottles. He is still old, and now he croaks.
> no 2 | b5 | You did not buy Nerissa's water. Her frog lives in your garden now. He eats all the slugs!
> yes 0 | - | The water comes from the duck pond. The ducks there are very old.
> no 0 | - | The guard looked into her hat. He found a frog. The frog wants his pond back.
# special:crook:wolf-man | trap | b-6 g-20 | m1
! Bad wolves are coming! I know it, because I feed them. Will you pay me gold and bread to take them away? | You heard the king, Rosie! We go! Good girl! | Then be afraid! Rosie, look bad. No, not the paw.
? b-6 g-20 | m-5
> yes 3 | b-3 m-1 | You paid Ulf to take his wolves away. They are back, and one gives you his paw. They want more bread.
> no 2 | b5 | You did not pay Ulf. His wolf Rosie shook hands with every hen. The fox was so shocked that he left.
> yes 0 | - | The bad wolves followed Ulf out of town. He had a loaf in his hand.
> no 0 | - | The guard looked into Ulf's hat. He found a dog brush and a red ribbon.
# special:crook:fine-tailor | trap | g-50 | m1
! Only clever people can see this coat. What colour is it? I forgot to look. Will you buy it? | It fits like air! Do not sit near a window. | Then I hang it up again. Where is it? Ah. No.
? g-50 m6 | -
> yes 1 | m-4 | You bought the coat that nobody can see. Now the whole town laughs about your bare knees.
> no 1 | g-12 | You did not buy the tailor's coat. He went home in a very fine one. It was yours!
> yes 0 | - | You wore your new coat on the balcony. It was a cold day.
> no 0 | - | The guard looked into the tailor's hat. It was as empty as his coat.
# special:crook:safe-keeper | trap | g-60 | g20
! Nobody has ever found the last chest that I hid. Not even its king! Will you give me your gold to hide? | It will be so safe that you will never see it! | Then it stays here, where YOU can find it? How careless!
? m5 | -
> yes 4 | m-1 | You gave Dorothea your gold to hide. We found the chest under a cow, far away. It was empty.
> yes 0 | - | Your gold is in a safe place now. Nobody can say where.
> no 0 | - | The guard looked into her hat. He found nine keys and some sticky coins.
# special:crook:rain-maker | trap | b-7 | m1
! I can also stop the rain. Will you give me bread, so that it stays dry? | Dry it is! But take an umbrella, only for the look. | Then it will rain! One day. When it wants to.
? b-7 m4 | m-3
> yes 1 | m-2 | You gave Ilse bread to keep it dry. It rained all day, on the washing and on Ilse.
> no 2 | b5 | You gave Ilse no bread, and it rained. That was good! The cabbages are huge now.
> yes 0 | - | Ilse left in the rain. She held your bread over her head.
> no 0 | - | The guard looked into her hat. He found a small watering can. It was still wet.

# special:crook:masked-cheese | ask | w-4 | m-2
! The mask is for the smell. The axe cuts the cheese. Will you give me wood for a cheese stall? | Mild on the left, strong on the right. Very strong behind me. | Then keep the piece of cheese. It was a present.
> yes 3 | g50 | You gave Black Bartel wood for his stall. His cheese sells well! Children come to watch the axe.
> no 3 | g-20 | You gave Black Bartel no stall. He sells his cheese in the next town now. Your people buy it there.
> yes 0 | - | The man with the axe cut forty slices, all the same.
> no 0 | - | Black Bartel left. His piece of cheese was very good.
# special:crook:sack-man | gift | g50 m1 | m-2
! Your purse lay at the gate, full of gold. I have brought it back. Will you take it and count the coins? | Is it all there? Good! I go home with my socks now. | Not yours? Then I put it back where it was.
> no 1 | g-15 | You did not take your purse from Snatch. Now it is gone. Everybody watched him, and another man took it.
> yes 0 | - | Snatch has also mended the hole in your purse.
> no 0 | - | Your purse lies at the gate again. Everybody walks around it.
# special:crook:peg-leg | risk | b-3 p1 | m-2
! This is a list of all that I stole. Your spoon is on it! Will you feed me bread while I work to pay it back? | I start with number one: a very heavy anchor. Sorry! | I understand. I put your no on the list, too.
> yes 4 70% | g60 m1 | You let Petronella pay back what she stole. She is done! The last thing was gold for your spoon.
> yes 4 30% | b-8 | You let Petronella work here. Her old pirate friends came for supper. They ate a lot of bread.
> no 0 | g8 | The old pirate paid for your spoon at the gate, and hopped away.
> yes 0 | - | The old pirate scrubs the harbour steps. She sings, but quietly.
# special:crook:poison-woman | ask | g-30 | -
! Rats eat your bread. This poison is only for them, and I put up signs. Will you pay me, if it works? | Good. Wash your hands. Wash them again! | As you like. Say hello to the rats. There are many.
> yes 2 | b13 | You paid Morgana to chase the rats away. They left your grain! There is much more bread now.
> no 3 | b-6 | You did not want Morgana's poison. The rats had a party in your grain. The cat was a guest.
> yes 0 | - | Morgana put up signs for the children first.
> no 0 | - | The rats have heard your answer. They clapped with their small hands.
# special:crook:lock-man | ask | g-30 | -
! I have shut it again, of course. But a thief can do it, too. Will you pay for a new lock? | Psst. Here are all the keys. No, I have kept none. Count! | Psst. Then please count your spoons.
> yes 3 | g50 m1 | You bought Jasper's new lock. A thief could not open it. He ran away and lost his purse.
> no 2 | g-40 | You did not buy Jasper's new lock. A thief opened the old one with a spoon and took your gold.
> yes 0 | - | The gate has a new lock. The guard has locked himself out twice.
# special:crook:grugg | ask | b-5 p1 | m-2
! Grugg look bad, but Grugg good. Grugg make new bench! Can Grugg live here and eat king bread? | King good! Grugg not hug. Grugg learned that. | Grugg sad. Grugg leave bench. Bench still good.
> yes 3 | w13 | You let Grugg live here. He pulled out dead trees with his hands. He said sorry to every tree.
> no 0 | w-5 | Grugg closed the gate very gently. It fell down all the same.
> yes 0 | - | Grugg moved in by the river. The new bench holds eleven people.
# special:crook:bad-news | ask | w-6 | -
! The big news is a hole in your mill roof. Go and look! Will you give wood to mend it? | You are welcome. I also have a cold for you. No? Good. | It will rain on Thursday. That was the other news.
> yes 3 | b12 m1 | You listened to Corva and mended the mill roof. The flour is dry, and we have more bread.
> no 2 | b-7 | You did not believe Corva about the mill roof. It rained in. Your flour is one big dumpling now.
> yes 0 | - | There was a hole in the mill roof. It was as big as a pig.
> no 0 | - | It drips into the mill. The miller works in a bath tub.
# special:crook:real-nose | ask | b-7 p4 | m-3
! Our house burnt down, and I have a big family. Will you give us bread and let us live here? | Everybody in! And no, small Anna, not everybody may pull it. | Then we walk on. The nose goes first, as always.
> yes 4 | m2 | You took in Nestor and his family. They have built a house. A big red nose looks out of the window.
> no 2 | p-3 | You sent Nestor's family away in the rain. Some neighbours ran after them to help. They did not come back.
> yes 0 | - | Nine tired people came in at the gate, behind one big nose.
> no 0 | - | Nine people walked on in the rain. The nose was already cold.
# special:crook:treasure-map | risk | b-6 | m-1
! The map is not for sale, but we can share. It may be nothing. Will you give me bread for the way? | Half for you, half for me, and the boots are mine! | Then I go hungry. The treasure is used to waiting.
> yes 5 60% | g70 m1 | You gave Walburga bread for her treasure trip. She found the gold! You got the bigger half.
> yes 5 40% | m-1 | You gave Walburga bread for her treasure trip. The chest was full of old boots. Only she is happy.
> no 3 | g-12 | You gave Walburga no bread for the way. So she dug here, in the middle of our road. We must mend it.
> yes 0 | - | Walburga marched off with your bread and two different boots.
> no 0 | - | Walburga sits at the road and turns her map round and round.
# special:crook:bang-man | ask | g-20 m-1 | m-1
! A big rock blocks your road. No cart can pass. Will you pay me to blow it up? Hold your ears! | WHAT? Yes? Good! Everybody behind the wall! | WHAT? No? Then I put it out. Where is my water? Quick!
> yes 2 | g70 | You let Boris blow up the rock. The road is free, and the carts bring gold. One goose is a little deaf.
> no 0 | g-15 | The rock still lies on the road. One cart tried to climb it, and is stuck up there.
> yes 0 | - | BANG! All the windows shook at the same time.

# special:captain:storm-knee | ask | w-8 | -
! My knee has never been wrong. Will you give me wood to make the ships strong? | Good. Every rope twice, and every knot three times. | Then we must hope. I do not like hope. It has no numbers.
> yes 3 | g60 m1 | You gave Captain Keel wood for the ships. The storm came, and all the ships are safe and full.
> no 3 | w-9 | You gave Captain Keel no wood. The storm broke two masts. She says nothing. She only looks at her knee.
> yes 0 | - | The ships in the harbour have strong new beams now.
> no 0 | - | The captain's knee hurts again, a little more.
# special:captain:homesick | both | m3 g-30 | g30 m-3
! My best sailor misses his goat at home. If he sails, he earns gold for you. Shall I pay for his trip home? | He has packed already. The soup will need salt now. | Then I sit next to him at supper. With a towel.
> yes 4 | g30 | You let the homesick sailor go home. He is back, with his goat! She can already tie knots.
> no 3 | m1 | You did not let the sad sailor go home. He painted his goat on the wall. He says good night to it.
> yes 0 | - | The sailor ran up the hill. His goat stood there and said MEH.
> no 0 | - | The ship sailed on time. The sad sailor looked back until it was dark.
# special:captain:rocks | both | p4 g-70 | g50 m-5
! We can throw the cloth into the sea. It is worth a lot of gold. Shall we do it and save the people? | The cloth is in the sea. Four wet people say thank you. | We have left them bread and a lamp. I did not wave.
> yes 4 | w5 | You saved the people from the rocks. They build ships! They made you a new mast to say thank you.
> no 4 | g30 m-1 | You saved the cloth and not the people. It sold well. Another ship saved them, and they tell everybody.
> yes 0 | - | Four people came in from the sea, in blankets.
> no 0 | - | The cloth came home dry. Nobody on the ship has talked since.
# special:captain:small-hole | ask | w-4 | m-1
! My ship has a small hole. In two weeks it will be a big hole. Will you give me wood to mend it now? | Four boards, sixteen nails. I have brought the nails. | Then I count the fish that come in. One. Two.
> yes 3 | g40 | You gave Captain Keel wood for the small hole. The ship came home dry, and it sold everything.
> no 4 | w-10 | You did not mend the small hole in the ship. It is a big hole now. There were ninety fish in the cabin.
> yes 0 | - | The small hole is shut. A small fish is a little offended.
> no 0 | - | There is a cork in the hole now. A sailor sits on it.
# special:captain:fog | risk | g-20 | m-1
! I know a short way through the fog! Quite safe! I lost only one ship there. Or three! Will you pay for lamps? | HA! Who needs eyes? Full speed! | The long way, then! With a view! Boring, but wet!
> yes 3 40% | g70 m2 | You paid for Captain Thunderbeard's lamps. He came through the fog in one day, with a lot of gold!
> yes 3 60% | w-9 m-1 | You paid for Captain Thunderbeard's lamps. He still hit a rock in the fog. The ship is broken.
> no 3 | g20 | You sent Captain Thunderbeard the long way. He was bored and stopped at every market. He sold a lot!
> yes 0 | - | The ship sailed into the fog. We heard the captain laugh for a long time.
> no 0 | - | Captain Thunderbeard took the long way. He yawned at every wave.
# special:captain:whale | both | b-9 m2 | g30 m-1
! The whale will move for a lot of bread. Or we push past her and sell our goods today! Shall I feed her? | All that bread for one yawn! I have seen her teeth. She has none! | HA! Hold on to your hats! Tickle her, boys!
> yes 3 | g40 | You fed the whale. Now she helps us! She pushes slow ships into the harbour with her nose.
> no 2 | w-5 g20 | You did not feed the whale. She turned over in her sleep. One ship is flat, but the others earned gold.
> yes 0 | - | The whale ate the bread and moved to the left.
> no 0 | - | The ships went past the whale very quietly. They sold everything in time.
# special:captain:race | risk | g-20 | m-1
! So we want a race to the pier! The pier is strong, is it? Will you pay for the flags? | To the flags! Where are the brakes? Has a ship got brakes? | Then I race alone, and win!
> yes 2 55% | g40 m4 | You paid for the ship race. Both ships came in first! The whole town won its bets.
> yes 2 45% | w-9 m1 | You paid for the ship race. It was fun, but both ships hit the pier. The pier is broken.
> no 2 | b-4 | You did not allow the ship race. The captains still argue about it. The fish on their ships went bad.
> yes 0 | - | Two captains polish their ships. They do not look at each other.
> no 0 | - | There is no race. Both captains say that they have won it.
# special:captain:cheese-cannon | tempt | g60 b-4 | m1
! My cannon shoots our cheese to the next market! It flies over another king's bed. May I fire? You get gold. | FIRE! Oh, that was a big one. Who wants to look? | Then I must CARRY the cheese? Like a mouse?
> yes 3 | g-50 m-9 | You let the captain shoot cheese. One flew through another king's window. He sent us a big bill.
> no 0 | b5 | He carried the biggest cheese to your kitchen. Then he was too tired. It stays here!
> yes 0 | - | Four big cheeses flew over the sea. The gulls flew after them.
# special:captain:humming-crate | risk | b-3 | m-1
! We pulled a big box out of the sea. It hums, and it likes bread. Shall we feed it and open it? | Quietly now. It is in the middle of a song. | I sing it to sleep, and then I let it go.
> yes 2 60% | g50 m4 | You opened the humming box from the sea. It was a huge music box! The harbour dances every day.
> yes 2 40% | b-6 m-1 | You opened the humming box from the sea. It was full of hungry bees! They flew to our food.
> no 3 | b6 | You sent the humming box back to sea. The fish swam after the music, right into our nets.
> yes 0 | - | The lid of the box is loose. The humming has become louder.
> no 0 | - | The box went back to sea. It hummed until nobody could see it.
# special:captain:herrings | both | b-7 m1 | b8 m-1
! If we stop fishing for a while, they will bring friends. We eat our bread until then. Shall we let them be? | They nod. It is hard to see, but they nod. | I shall tell them. I must look away when I do.
> yes 5 | b8 | You let the herrings rest. They kept their word! They came back, and each one brought a friend.
> no 4 | b-6 | You did not let the herrings rest. They told the whole sea. Now there is no fish near us.
> yes 0 | - | The nets hang on the wall. We eat bread and soup without fish.
> no 0 | - | The nets are full. Captain Mackerel says sorry to each fish.
# special:captain:island-child | ask | g-30 | m-3
! The girl on the island is afraid of the dark. Will you pay for candles? I will take them to her. | I sail tonight. The waves know the way. | Then I send her my own candle. It is a short one.
> yes 4 | m4 | You sent candles to the child on the island. She sent you a drawing. You have very big ears in it.
> no 3 | g-20 | You sent the island child no candles. A ship did not see the dark island and hit it. That cost us gold.
> yes 0 | - | A ship left with a hundred candles and one honey cake.
> no 0 | - | Far out at sea there is a small dark island.
# special:captain:turtle | risk | w-5 | m-1
! Some families want to live on her back. She may wake up one day. Will you give them wood for huts? | They must build softly. No nails, only knots. | Good night, then, old island. Dream on.
> yes 4 50% | g60 m2 | You gave wood for huts on the turtle. She swims from town to town with a market. It earns gold!
> yes 4 50% | p-3 m-1 | You gave wood for huts on the turtle. She woke up and swam away. The families went with her.
> no 3 50% | b5 | You gave no wood for huts on the turtle. She turned over in her sleep. A wave brought us many fish!
> no 3 50% | w-5 | You gave no wood for huts on the turtle. She moved one foot in her sleep. A wave broke our pier.
> yes 0 | - | There are three huts on the turtle now. Nobody there wears shoes.
> no 0 | - | The turtle sleeps alone, with a seagull on her nose.
# special:captain:island-sale | both | g-60 p2 | m1
! A small island is for sale. An old man lives there. Nobody has asked him! Will you buy it? | Yours! He can keep the second palm. For now. | A pity. The next king will not ask about the man.
> yes 5 | g60 m-2 | You bought the small island. It sends us gold. But the old man sends angry letters, and people talk.
> no 4 | g-20 | You did not buy the small island. Somebody else did. Now our ships must pay to stop there.
> yes 0 | - | Your flag stands on the small island. The old man hung his shirt on it.
> no 0 | - | The small island is still for sale. The old man there smiles again.
# special:captain:silk | tempt | g70 | m1
! That ship sells silk for almost nothing! Other names are sewn into it. We can earn a lot of gold. Shall I buy it? | Quick, before it gets light! I mean, before the price goes up. | Clean hands, then. They are so empty.
> yes 3 | g-60 m-12 | You let the captain buy the cheap silk. It was stolen! The owners came, and you had to pay them.
> no 2 | g25 | You did not buy the stolen silk. The real owners heard that. Now they trade with us!
> yes 0 | - | The silk was sold by noon. Your new curtains have a name in them: Hilda.
> no 0 | - | The ship with the black flag was gone before the sun came up.
# special:captain:pepper | risk | g-50 | m-1
! Pepper is cheap in the south, and dear here. The crew must not sneeze! Will you pay for the trip? | I smell gold! Or is it already the... ah... no. Gold! | Then your soup stays boring, and so does your chest.
> yes 5 65% | g70 b5 | You paid for the pepper trip. The ship is home and full! We sold the pepper for a lot of gold.
> yes 5 35% | m-1 | You paid for the pepper trip. The whole crew sneezed, and the pepper fell into the sea.
> no 3 | g15 | You did not pay for the pepper trip. The captain took turnips instead. Nobody sneezed, and she sold all.
> yes 0 | - | The pepper ship went south, with forty handkerchiefs on board.
> no 0 | - | Captain Goldlace looked into your soup. It has no pepper. She sighed.
# special:captain:biscuits | tempt | g50 | m1
! We can give each sailor one biscuit less and save gold. But they must not know it! Shall we do that? | Hush! If somebody asks, the mice were hungry. | As you wish. They will never know how good you are.
> yes 3 | m-9 p-2 | You took one biscuit from every sailor. They counted! They sing rude songs about you, and some have left.
> no 2 | g25 | You let the sailors keep their biscuits. They heard it and rowed home early, with a full ship.
> yes 0 | - | The biscuit tins on the ships are not so full now.
> no 0 | - | Every sailor still has all his biscuits. One of them keeps one for Sunday.

# special:question:bridge | both | m6 w-12 | g70 m-6
!  | Free! Come, Butts, we cross it twice! | One coin! I hold the box. And the pen. And the umbrella.
> yes 5 | p5 w-9 | You made the bridge free. New people moved in over it. But so many carts came that it has a hole.
> no 4 | w10 p-3 | You let people pay at the bridge. That paid for new boards. But some poor people have left the town.
> yes 0 | - | The bridge is free. The first one to cross it was a goose.
> no 0 | - | Sir Butts stands at the bridge with a box. There is a long queue.
# special:question:soldiers | both | m8 | m-6
!  | Hush! They sleep already. Two of them are standing. | Eyes open, men! Both of them!
> yes 3 | g-70 m-2 | You let the soldiers sleep. Robbers came at night and took your gold. Nobody woke up.
> no 3 | g70 m1 | You sent the tired soldiers to the wall. They caught two rich robbers! Then they fell asleep on them.
> yes 0 | - | The soldiers sleep. You can hear them snore from the wall.
> no 0 | - | Twelve soldiers stand on the wall. They hold each other up.
# special:question:cake | both | m6 b-10 | p4 b-10
!  | With a fork, please. I want it to last until Sunday. | Mmmf! Fank you! Mmmf!
> yes 3 | g50 m-2 | You gave Granny Yester the cake. Then she remembered where her gold was! The children only watched.
> no 4 | w12 m-3 | You gave the children the cake. One of them chopped wood to say thank you. The old people are cross.
> yes 0 | - | Granny Yester ate the whole cake at her window, very slowly.
> no 0 | - | Four hungry children ate the cake in nine seconds.
# special:question:bell | both | m7 b-12 | b10 m-7
!  | Ding! Dong! Come home, little one! | Then we look with lamps. On tiptoe. Everybody!
> yes 2 | p4 b-4 | You rang the bell for the lost child. It came home, with four others! The tired baker burnt the rolls.
> no 2 | b13 | You let the sick baker sleep. He is well and bakes a lot. The child had slept in a hay cart.
> yes 0 | - | The great bell rings. There is a light in every window, and nobody sleeps.
> no 0 | - | The town looks for the child with forty lamps, and nobody shouts.
# special:question:oak | both | w14 m-7 | m7 g-50
!  | I shall count its rings. And then I shall sit down for a moment. | Good. I cut a heart into that tree. With two names.
> yes 5 | p6 m-1 | You cut down the old oak for the hospital. It has made six people well. The beds are made of oak.
> no 5 | p3 w-9 | You kept the old oak. The hospital stands in a wet field now. It is small, and it needs a lot of wood.
> yes 0 | - | The old oak fell. It was very quiet, and then all the birds sang.
> no 0 | - | The oak may stay. You must pay for another place for the hospital.
# special:question:share-bread | both | b-14 m4 | b10 m-7
!  | The carts are ready! I baked a small letter into one loaf. | Then I lock the store, and I will not look out of the window.
> yes 5 | g70 | You shared your bread with the next town. They sent you gold, and a cow with a ribbon!
> no 5 | g60 | You did not share your bread. The next town must buy it from us now. Nobody there waves any more.
> yes 0 | - | Ten carts of bread rolled over the hill. The people there cheered.
> no 0 | - | The bread stays here. The road to the next town is very empty.
# special:question:brave-son | both | m-7 | m7 g-50
!  | I shall tell her gently. And I bring a handkerchief. | He fought like a lion! In a very round place.
> yes 4 | w13 m3 | You told the mother the truth about her son. He makes very good barrels now. She has the first one.
> no 4 | g-40 | You told the mother that her son was brave. He wanted a statue, and you paid for it. Now he wants a horse.
> yes 0 | - | The mother heard the truth. She cut the cake into very small pieces.
> no 0 | - | The town has a new hero. He goes red when somebody says "barrel".
# special:question:wolf | both | m7 | g50 m-6
!  | Off you go, wolf! And eat your vegetables! | That was for Susan!
> yes 4 | b-13 m2 | You let the wolf go home. He took two more sheep. But everybody loves his five little ones.
> no 4 | b10 | You locked up the wolf. All our sheep are safe. His five little ones sit outside the prison and wait.
> yes 0 | - | The wolf went home. At the edge of the forest he looked back.
> no 0 | - | The wolf sits in prison. He is polite, but he howls at supper.
# special:question:school | both | b-14 m3 | b14 m-5
!  | I sit in the last row! What is the first letter? | To the field! A, B, C, WHEAT!
> yes 5 | g70 m2 | You sent the children to school. A girl read a letter for the town and found a mistake. That saved gold!
> no 5 | w10 m-2 | You let the children help with the harvest. They built a barn, too. On the door they wrote: BARM.
> yes 0 | - | Forty children and one granny sit in the summer school.
> no 0 | - | The harvest is in. A spider lives in the school books.
# special:question:bread-thief | both | m4 b-12 | g50 m-7
!  | I have told him. He could not say a word. He cried. | The law is the law. I wish that it had no children.
> yes 3 | w10 | You forgave the father who stole bread. Now he chops wood for the town every evening. Nobody asked him to.
> no 3 | b10 | You sent the father to prison. Nobody steals bread now. His children live with their aunt and miss him.
> yes 0 | - | The father went home with a cart of bread and a very red face.
> no 0 | - | The father sits in prison. Sir Butts cannot sleep.
# special:question:poet-goats | both | m6 b-9 | b12 m-5
!  | He said: O king! Then he fell asleep. It is so warm. | Meh! That means thank you. Eleven times!
> yes 4 | m3 w-9 | You gave the poet the warm room. He burnt a lot of wood and wrote one line. It is a very good line.
> no 4 | b8 w-7 | You gave the goats the warm room. They gave milk all winter. They have also eaten the door.
> yes 0 | - | There is a light in the warm room. The poet walks up and down.
> no 0 | - | Eleven goats moved into the warm room. The poet writes about the cold.
# special:question:clock | both | g50 m-6 | m6 g-50
!  | Tick! Finally. I have been early for thirty years. | Hooray! It is still not bedtime!
> yes 3 | b13 m-1 | You set the town clock right. The bread is ready on time. But nobody has time for a talk now.
> no 3 | p3 g-50 | You left the town clock slow. Three guests missed their coach and stayed. The coachman sent a bill.
> yes 0 | - | The clock is right. Everybody came ten minutes late to everything.
> no 0 | - | The clock stays slow, and the evening is a little longer.
# special:question:feast | both | g-70 m9 | g50 m-6
!  | I dance with everybody! Butts, hold my trumpet! | I have put the gold in a sock, and the sock in a sock.
> yes 4 | p6 b-12 | You paid for the great feast. Six guests never went home. They live here now, and they still eat.
> no 4 | g70 | You saved the winter gold and had no feast. There is even more gold now. But the year was boring.
> yes 0 | - | There were lamps in every tree. Even an owl came to the feast.
> no 0 | - | The winter gold lies in two socks. It is a very quiet evening.
# special:question:old-promise | both | w-14 m4 | w12 m-5
!  | He would be proud. He would also ask who has moved his chair. | I close the old book. Oh, look, a pressed flower.
> yes 5 | g70 | You kept your grandfather's promise to the monks. They found his old purse and sent it to you!
> no 5 | g50 p-2 | You sent the monks no wood. They sell honey now and pay taxes. But two of them have left.
> yes 0 | - | The monks got their cart of wood, as every year.
> no 0 | - | The monks waited at the road all day. Then they went in and sang.
# special:question:dam | both | b14 m-6 | m6 b-10
!  | Splendid! A beaver has already asked for work. | The river says thank you. It says it very loudly.
> yes 5 | g50 p-3 | You built the dam. The mill works day and night and pays well. But three fishers have left.
> no 5 | b10 w-9 | You kept the river wild. It brought us a lot of fish. It also took the old pier away.
> yes 0 | - | The dam is ready. The mill works, and the fishers look at the mud.
> no 0 | - | The river stays wild. The miller turns his wheel by hand.
# special:question:runaway | both | p5 m-6 | g60 m-5
!  | Come in, boy. Wipe your boots. And then your nose. | I said no to him. He nodded. That was the worst thing.
> yes 4 | m7 g-50 | You took back the soldier who ran away. There was a fire, and he put it out alone! You gave him gold.
> no 4 | g50 m-4 | You sent the young soldier away. A merchant pays for his bed now. His old friends eat in silence.
> yes 0 | - | The young soldier sleeps in his old bed. Nobody wants the bed next to it.
> no 0 | - | The young soldier put his helmet down at the gate, and left.
# special:question:wall-music | both | w-14 m-2 | g-70 m8
!  | High and thick! Leave a small hole, so that I can look out. | Um-pa-pa! Forgive me. I had to dance.
> yes 5 | g70 p4 | You built the high wall. Merchants feel safe behind it and pay taxes. It is very quiet there.
> no 5 | p5 g-60 | You paid for music. Five singers moved in. But robbers came, too, because there is no wall.
> yes 0 | - | The new wall is very high. The sun comes later now.
> no 0 | - | There is a fiddle in every street now. Even the washing dances.
# special:question:donkey | both | m6 b-12 | b11 m-7
!  | He says I-A. That means yes. | I take him to the field. He may have my hat. To eat.
> yes 4 | m5 b-8 | You let the old donkey keep his stable. He carries children now, very slowly. And he eats a lot.
> no 4 | b8 g20 | You gave the donkey's stable to a cow. She gives good milk. Every evening she looks for the old donkey.
> yes 0 | - | The old donkey keeps his stable. He looks very happy.
> no 0 | - | The old donkey stands in the field, and looks at the town.
# special:question:pay | both | m7 g-50 | w13 m-6
!  | The same for all! Even for Rolf. Poor boy. | Nine baskets, nine pennies! Goodbye, Rolf!
> yes 4 | m3 w-9 | You gave everybody the same pay. The best woodcutter sits and whistles now. We have less wood.
> no 4 | g60 p-2 | You gave more pay for more work. The strong ones work late and pay taxes. Two slow ones have left.
> yes 0 | - | Everybody gets the same pay now. Rolf was the first to shout hooray.
> no 0 | - | Those who work more get more. Rolf has picked his first basket.
# special:question:proud-gift | both | g70 m-4 | m5 g-40
!  | I sing the low part. For soup I sing anything. | Ha! He can sing it himself! He knows the words!
> yes 4 | b10 m-4 | You took the rich man's gold. The poor have bread every day. But first they must sing for him, twice.
> no 4 | m3 b-9 | You sent the rich man away. The poor were proud, but hungry. You gave them bread without a song.
> yes 0 | - | The poor sing for the rich man every morning. He sits at the window.
> no 0 | - | The rich man took his gold home. Now you must help the poor yourself.
`);
