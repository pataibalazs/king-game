// The three cells under the stairs: everything that the guard, the prisoners and their families say, and what comes of the answers.
// Rows as in court/weights.js and court/talk.js. A name is "who-visit":
//   caught          the guard brings somebody, in the hall
//   back, lunch...  somebody comes to the hall again, see HALL in court/cells.js
//   the others      are said in the cell, one of them on a day
// What a "yes" to "leave the door open" brings depends on the law of each prisoner, so it stands in CELLS_WORDS.ends below.
COURT_TEXTS.push(`
# special:cells:jory-caught | both | - | m-1
! Lame Jory sold you a goat, sire. The goat was a dog. Lock him up, or let him run? | In you go, Jory. Mind your good leg. | Off he goes. Look, now it is the other leg.
> yes 1 | g20 | You locked up Lame Jory. Under his bandage was a purse. It was one of yours.
> no 1 | g-20 | You let Lame Jory run. He ran very fast, and a purse ran with him.
# special:cells:jory-soup | trap | b-2 | -
! My leg is broken, sire. It hurts most when I am hungry. May I have more soup? | Ah! I feel it already. In the other leg. | No soup. Then it is not broken so much.
> yes 1 | b-2 m1 | You gave Lame Jory more soup for his broken leg. Now he has a broken arm, and he wants cake.
> no 1 | b3 m1 | You gave Lame Jory no more soup. He got up and fetched the spoon himself. Your guard laughed all day.
# special:cells:jory-pipe | gift | m2 | -
! The guard plays his pipe at night. Then my feet go by themselves. May he play on? | One, two, hop! I mean, ow. | Quiet nights, then. My feet are very sad.
> yes 1 | g20 m3 | You let the guard play for Lame Jory. People paid to look through the bars. He danced till morning.
> no 1 | b-2 m-1 | You wanted no music at night. Lame Jory and the guard were bored, so they ate.
# special:cells:jory-tip | both | m-1 | -
! I know who lies to you next. Do you leave my door open, if I tell you? | Look for a white cross on him. I drew it myself. | Then find him alone, sire. He looks very honest.
> yes 1 | g15 | You left the door open for Lame Jory. He walked out, came back, and paid for the goat.
> no 1 | b-2 | You kept Lame Jory in his cell. He told his secret to the mice, for bread.
# special:cells:jory-tale | trap | m-1 | -
! I know who lies to you next. Do you leave my door open, if I tell you? | Look for a white cross on him. Ow, my leg. | Then find him alone, sire. Ow, both legs.
> yes 1 | g-30 m-1 | You believed Lame Jory again, and left the door open. The spoons are gone. So is he.
> no 1 | g20 | You did not believe Lame Jory. He had hidden your spoons in the straw, for the way.
# special:cells:jory-work | ask | b-2 | -
! Your kitchen needs somebody. I can carry pots, with both legs. May I work there? | Good. But do not tell anybody that I am well. | Then the pots have to walk by themselves.
> yes 3 | b8 m3 | You let Lame Jory work in the kitchen. He is the cook's boy now, and no pot has fallen.
> no 1 | b-3 | You did not let Lame Jory work. The cook carried the big pot alone, and the soup is on the floor.
# special:cells:jory-back | ask | g-20 | -
! May I have a real coat, without holes? People give me money, and I do not want it now. | Look, sire. No holes. Nobody will be sorry for me! | Then I keep the holes, and the money.
> yes 2 | b6 m3 | You bought Lame Jory a coat. He gave his old one to a poor man, and bread to all the others.
> no 2 | g-15 m-1 | You bought Lame Jory no coat. He stood in the rain again, and people gave him your taxes.

# special:cells:balm-caught | both | - | m-1
! Doctor Balm sold soap, and said it was for teeth. Lock him up, or let him run? | In you go, doctor. No, the guard is not ill. | Off he goes. He leaves bubbles.
> yes 1 | g20 m1 | You locked up Doctor Balm. Everybody who had bought his soap got some money back.
> no 1 | p-1 m-2 | You let Doctor Balm run. He sold more soap at the gate, and somebody sneezes bubbles since then.
# special:cells:balm-green | trap | m-1 | -
! Your guard coughs! I made him this, from straw and rain. It is green! May he drink it? | All of it! And quickly, or he will smell it! | Then he coughs on! I have warned him!
> yes 1 | b-3 m-2 | You let the guard drink the green bottle of Doctor Balm. He was green, too, for a whole day.
> no 1 | g15 m1 | The guard did not drink the green bottle. He cleaned his helmet with it. It has never been so bright.
# special:cells:balm-cold | ask | b-2 | -
! Nobody is ill in here! It is terrible! Will you send me somebody with a cold? | A nose! A real nose! Come in, come in! | Then I look at my own tongue again. It is fine.
> yes 1 | g20 m2 | You sent Doctor Balm a man with a cold. He listened to him for an hour, and that was all it needed.
> no 1 | b-2 m-1 | You sent nobody to Doctor Balm. He told the guard that he was ill, and the guard stayed in bed.
# special:cells:balm-gold | ask | b-1 | -
! This bottle came out golden. I do not know why! I am a little afraid. May the guard drink it? | One drop! I count it! Oh, look at his cheeks! | No? How strange. This was the good one.
> yes 1 | g30 m4 | You let the guard drink the golden bottle. He is so well that he guards two doors at once.
> no 1 | w-3 | Nobody drank the golden bottle of Doctor Balm. A mouse did. The mouse has moved your wood.
# special:cells:balm-truth | both | - | -
! I sold water for thirty years. I want to tell them. Do you open the door for me? | Water! It was only water! There, it did not hurt! | No? Then I practise it on the wall.
> no 2 | b-3 m-1 | You kept Doctor Balm in his cell. He told the truth to the wall so loudly that nobody slept.
# special:cells:balm-back | ask | w-3 | -
! I sell water now, and I say that it is water! I need a bucket and a roof. Do you help? | Fresh water! It helps against thirst! | Then I sell it from my hat! Drink fast!
> yes 2 | g40 m3 | You gave Doctor Balm a roof for his water stand. People like it. It is the first thing of his that works.
> no 1 | g-15 m-1 | You gave Doctor Balm no roof. He carries water in his hat, and the market is very wet.

# special:cells:sprout-caught | both | - | m-1
! Silas Sprout painted potatoes green, and sold them as frogs. Lock him up, or let him run? | In you go. No, that frog stays here. It is lunch. | Off he goes. Three frogs fell out of his coat. They rolled.
> yes 1 | b6 | You locked up Silas Sprout. His cart was full of frogs. The cook has made soup of them.
> no 1 | g-20 m-1 | You let Silas Sprout run. He sold nine more frogs on his way out, one of them to your guard.
# special:cells:sprout-paint | ask | w-2 | -
! This wall is grey, and I can paint. May I have some paint, for a window? | Blue first. A wall wants to be a sky. | Then I look at grey, and think of blue.
> yes 1 | g15 m2 | You gave Silas Sprout some paint. His window is so good that a bird has flown against it.
> no 1 | b-2 m-1 | You gave Silas Sprout no paint. He painted with his soup, and then he wanted new soup.
# special:cells:sprout-mouse | trap | g-20 | -
! I have caught a mouse, very tame. It has eyes on every side. Do you buy it for your cook? | He will like it. It never runs away. | A pity. It has such nice brown skin.
> yes 1 | b1 m-1 | You bought the mouse of Silas Sprout. It was a potato. The cook will not speak of it.
> no 1 | g15 m1 | You did not buy the mouse. Silas Sprout laughed and gave the guard back the money for his frog.
# special:cells:sprout-door | both | m-1 | -
! I have painted a door on the wall. The guard walks against it. May I leave it there? | Good. He says good morning to it now. | Then I paint over it. There. Now it is locked.
> yes 1 | g20 m3 | You left the painted door in the cell. A real thief came at night and tried it. He has a flat nose now.
> no 1 | w-3 | The painted door is gone. The guard did not know it, and ran into the wood where the real door is.
# special:cells:sprout-free | both | - | -
! The town gate is grey, too. Let me out, and I paint it. Do you open the door? | I run! Not away. To the gate! | Then the gate stays grey, and I stay here.
> no 2 | w-3 | You kept Silas Sprout in his cell. He painted the bars like snakes, and the guard broke one of them.
# special:cells:sprout-back | ask | w-3 | -
! People stop and look at my gate now. May I paint your stable, too? I need brushes. | Horses! All over it! With the right number of legs. | Then I paint a small horse on my hand.
> yes 2 | g45 m3 | You let Silas Sprout paint your stable. Travellers pay to see it. The horses look at themselves all day.
> no 2 | g-15 | You did not let Silas Sprout paint the stable. He painted a potato on your best chair.

# special:cells:expert-caught | both | - | m-1
! Konrad Quick is the thief of the bad night. He has one sock. Lock him up, or let him run? | The other sock was in your store, sire. In he goes. | Off he goes. One warm foot, one cold one.
> yes 1 | g30 m1 | You locked up Konrad Quick. A part of what he took that night was in his bed.
> no 1 | g-30 m-1 | You let Konrad Quick run. He came back for his other sock, and he took more than a sock.
# special:cells:expert-sock | ask | w-1 | -
! My foot is cold. My other sock lies in your store, behind the chest. Will you send for it? | Ah. Warm. Now you know who I am, I think. | Then I put both feet in one sock.
> yes 1 | g25 m1 | You sent for the sock of Konrad Quick. Behind the chest was a hole, and your guard has closed it.
> no 1 | b-4 | You did not send for the sock. Behind the same chest the mice have found a hole, and the bread.
# special:cells:expert-lock | ask | w-2 | -
! Your lock is bad, Majesty. I could open it with a fish. Shall I mend it, from inside? | There. Now I could not get out myself. I am proud. | As you like. The fish and I will wait.
> yes 1 | g25 m2 | You let Konrad Quick mend the lock. He mended all the others, too. At night nobody comes in now.
> no 1 | b-3 | You did not let Konrad Quick mend the lock. A cat opened it. The cat has eaten well.
# special:cells:expert-dice | risk | - | -
! Let us play dice. If I win, I go home. If you win, I say where the silver is. Do you play? | I throw first. Ha! And now you, Majesty. | You are wise. They are my own dice.
> no 1 | g20 | You did not play dice with Konrad Quick. The guard did, and he looked at the dice. He won every time.
# special:cells:expert-watch | both | - | -
! A thief knows all the ways in. Let me out, and I watch your store. Do you open the door? | I sleep behind the chest. I know that place. | Then I watch the wall. Nobody steals it.
> no 2 | g-20 | You kept Konrad Quick in his cell. Another thief came to your store, by the way that he had told you of.
# special:cells:expert-back | ask | g-20 | -
! I watch your store every night, Majesty. Will you give me a lamp? I am afraid of thieves. | Light! Now they see me, and I see them. | Then I whistle in the dark. It helps a little.
> yes 2 | g50 m2 | You gave Konrad Quick a lamp. He caught two old friends in your store, and they had full sacks.
> no 1 | b-4 m-1 | You gave Konrad Quick no lamp. He sat on the eggs, in the dark, until morning.

# special:cells:flynn-caught | both | - | m-1
! Fingers Flynn came through the chimney, sire, with a spoon in his sock. Lock him up, or let him run? | In he goes. He asks if the floor is hard. | Off he goes. Up, I mean. He likes chimneys.
> yes 1 | g20 | You locked up Fingers Flynn. There was more in his socks than feet, and all of it was yours.
> no 1 | g-30 | You let Fingers Flynn run. In the night he came down the chimney again. He knew the way.
# special:cells:flynn-picture | both | w-1 | -
! The wall is so bare. My mother has sent me a large picture. May I hang it up? | It stays exactly here. Please never move it. | Then I look at the wall. Just at the wall.
> yes 2 | w-2 | You let Fingers Flynn hang up his picture. The guard finds sand on the floor every morning, and sweeps it.
> no 1 | g15 | Fingers Flynn has no picture. So the guard saw a small hole in the wall. There was a ring in it.
# special:cells:flynn-spoon | trap | w-1 | -
! My spoon is worn down to the handle. It is this hard soup. May I have a new one? | An iron one! You are too good. I begin at once. | Then I eat with my hands. They are free now.
> yes 1 | w-2 | You gave Fingers Flynn a new spoon. At night there is a noise like a mouse. It is a large mouse.
> no 1 | b3 m1 | You gave Fingers Flynn no new spoon. Now he sleeps at night, and so does the guard.
# special:cells:flynn-hand | ask | b-2 | -
! I steal when I am bored. I cannot help it. Will you give my hands some work? | Potatoes! They peel nearly by themselves. | Then I count the buttons of the guard. Oh. One.
> yes 1 | b7 m2 | You gave Fingers Flynn potatoes to peel. He peels faster than three cooks, and none is missing.
> no 1 | g-15 | You gave the hands of Fingers Flynn no work. The guard has no buttons now, and he holds his trousers.
# special:cells:flynn-way | both | - | -
! There is a hole behind my bed, Majesty. I could be gone. But I ask you. May I go? | Then I take the door. It feels strange. | You are hard. But I have asked, remember that.
> no 1 | w-3 | You did not let Fingers Flynn go. The guard closed the hole with wood. Flynn held the hammer for him.
# special:cells:flynn-back | ask | g-20 | -
! I clean chimneys now. I go in at the top, and I ask first. Will you buy me a brush? | Black hands, clean hands. My mother will laugh. | Then I use my hat. It was a good hat.
> yes 2 | g45 m3 | You bought Fingers Flynn a brush. In your old chimney he found a pot of gold, and he brought it to you.
> no 1 | w-4 m-1 | You bought Fingers Flynn no brush. Your chimney is full, and the wood only smokes.

# special:cells:lucian-caught | both | m1 | m2
! Mr. Fairweather smiled at three old ladies, and now they have no rings. Lock him up, or let him run? | In he goes. He says thank you. I do not like it. | Off he goes. He has kissed my hand. Where is my ring?
> yes 1 | g30 m1 | You locked up Lucian Fairweather. The old ladies have their rings again, and they thank you with gold.
> no 1 | g-50 m-2 | You let Lucian Fairweather run. In the night he smiled at your store, and it was open.
# special:cells:lucian-neighbour | trap | m-1 | -
! What a lovely cell. Only the poor man next door snores. Would you move him to the wet corner? | So kind. He will hardly notice it. He is asleep. | Of course. I only thought of him.
> yes 1 | b-3 m-2 | You did what Lucian Fairweather asked. There was nothing wrong with the snoring. It had kept the rats away.
> no 1 | b2 m1 | You moved nobody for Lucian Fairweather. The snoring goes on, and no rat has come near your bread.
# special:cells:lucian-letter | trap | - | -
! I write to my dear mother. She has a long ladder, and she worries. Will you send my letter? | She will come to you soon. With all my brothers. | How careful you are. Mother will be so sad.
> yes 1 | g-50 m-2 | You sent the letter to the mother of Lucian Fairweather. Four men came at night, with a long ladder.
> no 1 | g20 | You did not send the letter. The guard read it. It was a map of your store, so he caught who waited there.
# special:cells:lucian-guard | trap | - | -
! Your guard looks so tired. Let him sleep tonight. I will hold his keys for him. May I? | Sleep well, my friend. Such heavy keys. | You trust nobody. That must be so lonely.
> no 1 | b3 m1 | You did not give the keys to Lucian Fairweather. The guard was glad. He had seen the empty sack.
# special:cells:lucian-mask | ask | b-3 | -
! (He does not smile.) Nobody has ever seen me, only you. The straw is wet. May I have dry straw? | Under the old oak, on the left. I do not need it here. | No. I would not have given me any, either.
> yes 2 | g90 m2 | You gave Lucian Fairweather dry straw, on the day when he did not smile. Under the old oak was all his gold.
> no 1 | b-3 m-1 | You gave Lucian Fairweather no straw. He smiled again, and the guard has given him his own dinner.
# special:cells:lucian-new | trap | - | -
! I am a new man, Majesty. I feel it here, and here. Will you open the door for me? | You will never see me again. I promise it. | Then I stay, and I am new in here.
> no 1 | g20 m1 | You did not open the door for Lucian Fairweather. The guard found a list in his shoe. Your name was on it.

# special:cells:amos-caught | both | m-1 | m1
! Amos Tuck stole an apple, sire. It was seventy years ago. Lock him up, or let him go? | Slowly, grandfather. Three more steps. | He may go. He asks if he must.
> yes 1 | g10 b3 | You locked up old Amos Tuck. His neighbours brought a basket for him, and it was enough for the guard.
> no 1 | w-3 m1 | You let old Amos Tuck go. He sat down before the gate to rest, and the guard made him a fire.
# special:cells:amos-soup | ask | b-2 | -
! The soup is better than at home. It has a carrot in it. May I have it a little hotter? | Ahh. My nose is warm. It was cold since autumn. | Cold soup is soup, too. I have had worse. In a war.
> yes 1 | g15 m2 | You had the soup of old Amos Tuck made hot. He told the cook where his grandmother had buried a jar.
> no 1 | b-3 m-1 | You left the soup of old Amos Tuck cold. The guard could not look at it, and gave him his own.
# special:cells:amos-chess | gift | m1 | -
! At home nobody says good morning. Here the guard says it. May he play a game with me, too? | I am the black ones. I always forget why. | Then I play against my left hand. It cheats.
> yes 1 | g15 m3 | You let the guard play with old Amos Tuck. He has lost ten games, and he has learned how to wait.
> no 1 | b-2 m-1 | You did not let the guard play. Old Amos Tuck shared his bread with a spider, so that somebody was there.
# special:cells:amos-daughter | both | m-1 | -
! My daughter is at the gate, to fetch me. Will you tell her that I am very dangerous? | Good. I will growl a little, when she looks in. | Then I have to tell her that I like it here.
> yes 1 | b5 m1 | You told the daughter of Amos Tuck that he is dangerous. She laughed, and comes with cake on Sundays.
> no 1 | b-2 m2 | You told the daughter of Amos Tuck the truth. She cried, and then she ate with him. She was hungry, too.
# special:cells:amos-home | both | - | -
! The guard says that my time is over. But I have just warmed the bed. Do I have to go? | Well. One foot, and then the other one. | Thank you. I will be very quiet, and very old.
> no 2 | b4 m3 | You let old Amos Tuck stay in his cell. He is not locked up. He just lives there, and he feeds the cat.
# special:cells:amos-back | both | m2 | -
! Good day, sire. I have stolen an apple. Here it is. Will you lock me up again? | The same cell, please. I left my slippers there. | No? I can steal two.
> yes 2 | b4 m4 | You let old Amos Tuck come back to his cell. The guard has bought him a cushion.
> no 1 | b-4 | You sent old Amos Tuck home. Today he has stolen nine apples, and he waits beside the tree.

# special:cells:dot-caught | both | m-3 | m2
! This thief took a whole cake from the window, sire. The baker is angry. Lock her up, or let her run? | Come, little one. The lamp stays on. | Off she goes. There is cream on the door.
> yes 1 | b3 m-2 | You locked up little Dot Crumb. The baker was sorry when he heard it, and sent buns for her.
> no 1 | b-3 m1 | You let little Dot Crumb run. The baker baked a second cake, and this time he put it higher.
# special:cells:dot-lamp | ask | w-1 | -
! It is dark in here at night. I am not afraid. May the lamp stay on, for the cat? | The cat says thank you. She was very afraid. | Then I tell the cat to be brave.
> yes 1 | b2 m3 | You left the lamp on for Dot Crumb. She and the cat slept well, and the guard could read.
> no 1 | b-2 m-2 | You put out the lamp. Dot Crumb sang all night, so that the cat was not afraid. Nobody slept.
# special:cells:dot-plate | ask | b-1 | -
! I took the plate with the cake, too. The baker does not know it. Shall I tell him? | I told him! He has nine others. He only sighed. | Then I keep it under the straw. It looks at me.
> yes 1 | b4 m2 | Dot Crumb told the baker about the plate, because you said so. He gave her the crumbs of a whole week.
> no 1 | b-2 | You told Dot Crumb to say nothing. The baker has counted his plates, and his buns got smaller.
# special:cells:dot-drawing | gift | m1 | -
! I have drawn you on the wall. You are the one with the big ears. Do you want to see it? | That is you, and that is the cat. The cat is bigger. | Then I give you a hat. There. Now you are a mushroom.
> yes 1 | g15 m2 | You looked at the drawing of Dot Crumb. The guard has put a frame around it, and people pay to see your ears.
> no 1 | w-2 m-1 | You did not look at the drawing. Dot Crumb drew a door beside it, and the guard has run into it with the wood.
# special:cells:dot-mother | ask | - | -
! It was for my mother. She had her birthday in bed, and she coughs. May I go home to her? | I run! I leave you my drawing. It is you. | Then please tell her that I am at school.
> no 1 | p-1 m-3 | You did not let Dot Crumb go home. Her mother came to the castle to look for her, in the rain.
# special:cells:dot-back | gift | b3 m3 | -
! My mother is well again. We baked this, and we stole nothing for it. Do you want a piece? | That is the piece with the cherry. I licked it only once. | No? Then the guard gets it. He is already here.
> yes 2 | b4 m2 | You ate the cake of Dot Crumb. The baker heard of it, and now she helps him before school.
> no 1 | b-2 m-2 | You wanted no cake from Dot Crumb. The guard ate it, and he had no hunger for his dinner. It is lost.

# special:cells:twins-caught | both | - | m-1
! Hal Penny stole at two ends of the town, sire. At the same time! Lock him up, or let him run? | In you go. Why are there so many feet? | Off he goes. Left and right.
> yes 1 | g20 | You locked up Hal Penny. The guard counted him in the evening, and then he counted him again.
> no 1 | g-30 | You let Hal Penny run. The same evening he took a hen in the north, and a ham in the south.
# special:cells:twins-bowl | ask | b-2 | -
! I am Hal Penny, and I am only one. But I am so hungry. May I have two bowls? | Thank you, says I. And I say it, too. | Then I share. With me.
> yes 1 | g15 m1 | You gave Hal Penny two bowls. Both were empty at the same time, so the guard won a bet.
> no 1 | b-2 m-1 | You gave Hal Penny one bowl. He had a fight about it. He has a black eye, and he says that he did it.
# special:cells:twins-bed | ask | w-3 | -
! I turn a lot at night, and then I fall on myself. May I have a second bed? | Good night, Hal. Good night, Hal. | Then I sleep on top of me again.
> yes 1 | g15 m1 | You gave Hal Penny a second bed. He sleeps in both of them. Your guard has stopped asking.
> no 1 | w-3 | You gave Hal Penny no second bed. The first one broke in the night, under both of him.
# special:cells:twins-quarrel | both | - | -
! One half of me did it. The other half only held the lamp. May the good half go home? | I go! And I stay. Oh, this is hard. | Then I stay together. It is better so.
> no 2 | g15 m1 | You did not send half of Hal Penny home. Now both halves say that they did it, and they paid for the hen.
# special:cells:twins-one | ask | m2 | -
! Now I have only one bed, and one bowl. I miss me. May I tell you the truth? | We are two, sire! Hal and Hugh! Oh, that is nice. | Then I am one. I have never been so much one.
> yes 1 | g40 m3 | Hugh Penny told you the truth. His brother Hal came back by himself, and he brought what they had stolen.
> no 1 | b-3 m-1 | You did not want to hear the truth of Hal Penny. The other Hal came at night, and ate with him.
# special:cells:twins-back | ask | w-4 | -
! We are Hal and Hugh. We are two now, and it is dear! Will you help us with a second chair? | Now we can sit at the same time! | Then we stand up in turn. We are used to it.
> yes 2 | g45 m3 | You gave Hal and Hugh Penny a second chair. They have a shop now. It is open at both ends of the town.
> no 2 | g-15 m-1 | You gave the brothers Penny no chair. One of them borrowed yours, and the other one says it was not him.

# special:cells:percival-caught | both | m-1 | m1
! The cook says: the thief of the silver was left-handed. Lock him up, or let him go? | He bows, and he holds his hat in his right hand. | He bows. The right hand, the hat. How odd.
> yes 1 | g-20 m-1 | You locked up Sir Percival Stark. In the same night more silver was stolen, and he was in his cell.
> no 1 | g20 m1 | You let Sir Percival Stark go. He said nothing. But he sent you a book about hands, and a gift.
# special:cells:percival-straw | ask | b-1 | -
! A Stark does not complain. The straw is wet. I only say it, because it is so. May it be dry? | I did not ask for it. You are very good. | It is of no matter. A Stark sleeps standing up.
> yes 1 | g15 m1 | You gave Sir Percival Stark dry straw. He has written it down in his book, with the right hand.
> no 1 | b-2 m-2 | You left the straw of Sir Percival Stark wet. He sneezes, and says that it is only a habit.
# special:cells:percival-ask | ask | m1 | -
! Nobody has asked me if I did it. I find that strange. Do you want to ask me? | No. I did not do it. There, that was all. | Then I say nothing. I have only wondered.
> yes 1 | g15 m1 | You asked Sir Percival Stark, and he said no. The marks on the silver are from a left hand, says the guard.
> no 1 | b-2 m-1 | You did not ask Sir Percival Stark. The cook asked herself, and she was so unsure that the bread burnt.
# special:cells:percival-letter | both | m-1 | -
! I have written to my daughter that I am on a journey. Will you put your seal on it? | Good. A lie of a Stark is always well written. | Then she will ask. She asks very well.
> yes 1 | b-2 m-1 | You put your seal on the letter of Sir Percival Stark. His daughter did not believe it for a minute.
> no 1 | b3 m1 | You did not seal the letter. The daughter of Sir Percival Stark knows it now, and she has packed a lunch.
# special:cells:percival-sorry | ask | - | -
! I may go, says the guard, if I say that I am sorry. I am not sorry. May I go? | A Stark thanks nobody. Today I make an exception. | I understand. I would like some more paper, then.
> no 1 | g-20 m-3 | You kept Sir Percival Stark in his cell, because he was not sorry. The town talks about it, and not kindly.
# special:cells:percival-lunch | ask | - | -
! My father writes with his right hand. The thief was left-handed. Will you let him go? | Papa! Eat this first. Then we go home. | Then I come every day. With lunch, and with this question.
> no 1 | b-2 m-3 | You did not let the father of Elsbeth Stark go. She stands at the gate every noon, with a warm pot.
# special:cells:percival-true | both | g70 m2 | -
! Somebody sat in the cell for me! Ha! (He holds his sides, with the left hand.) Do you buy a silver spoon? | Why is the guard here? Ah. The left hand. Oh dear. | No? Then I sell it in the next town. Good day!
> yes 1 | g20 m2 | You said yes to the man with the left hand, and the guard took all his spoons. They were yours.
> no 1 | g-30 | You bought no spoon from the man with the left hand. It was your own spoon. The others are gone, too.

# special:cells:bertil-caught | both | m-1 | m1
! The robber of the coach had long red hair, sire. Lock this man up, or let him go? | In he goes. He has very little hair. I mean, none. | He may go. He takes off his hat. It shines.
> yes 1 | g-20 m-1 | You locked up Bertil Moss. In the night the man with the long red hair robbed the coach again.
> no 1 | b5 m1 | You let Bertil Moss go. He is a mushroom man, and in the morning a full basket stood at your gate.
# special:cells:bertil-hat | ask | w-1 | -
! The guard has kept my hat, for the hair in it. There is none, sire. My head is cold. May I have it? | Ah. Good evening, hat. | Then I wear the bowl. After the soup.
> yes 1 | b3 m1 | You gave Bertil Moss his hat back. There were seeds under it, and he has given them to your cook.
> no 1 | b-2 m-1 | You kept the hat of Bertil Moss. He has a cold now, and he drinks a lot of soup.
# special:cells:bertil-mushroom | gift | b2 | -
! It is damp in here. It is perfect! A mushroom has come out of the wall. May it stay? | She is called Berta. She likes it when one hums. | Then I say goodbye to her. Slowly.
> yes 2 | b7 m1 | You let the mushroom of Bertil Moss stay. Now there are forty of them, and the cook goes there with a basket.
> no 1 | b-3 | You had the mushroom of Bertil Moss thrown out. The soup has been sad since then, says the cook.
# special:cells:bertil-soup | ask | w-1 | -
! There are grey mushrooms in the soup. Not the grey ones, sire! May I pick others for your cook? | The brown ones, with a skirt. They never do any harm. | Then please do not eat with a spoon today. Or at all.
> yes 1 | b6 m2 | You let Bertil Moss pick the mushrooms for your cook. The soup is so good that the guard has written a song.
> no 1 | b-3 m-2 | You left the grey mushrooms in the soup. All the castle thought for one night that it was a fish.
# special:cells:bertil-look | ask | - | -
! The robber had long red hair. Please look at me, sire. Look well. May I go home? | You have seen it! So few people look up here. | It is dark in here. Look again tomorrow.
> no 1 | g-20 m-2 | You looked at Bertil Moss, and you kept him. The man with the red hair heard it, and robbed the coach.
# special:cells:bertil-back | ask | b-2 | -
! The guards have found the man with the red hair. May I grow mushrooms in your empty cell? | Damp, dark and quiet. You do not know what you have here! | Then I grow them under my hat again.
> yes 2 | b9 g15 | You let Bertil Moss grow mushrooms in a cell. He sings to them, and they have never been so large.
> no 1 | b-3 m-1 | You gave Bertil Moss no cell for his mushrooms. He took Berta with him, and the soup is thin.

# special:cells:maud-caught | both | m-1 | m1
! The thief of the ham came in through the cat's window. Lock her up, or let her go? | She must go in sideways, sire. | She may go. She would not have fitted.
> yes 1 | b-5 m-1 | You locked up Maud Hopkins. A ham was stolen again in the night. The cat looks very round.
> no 1 | b5 m1 | You let Maud Hopkins go. She put a dish of milk before the cat, and your ham came back. Most of it.
# special:cells:maud-song | gift | m1 | -
! I sing when I wash, sire, and when I sit. It is loud, my husband says. May I sing here? | The door shakes. That is how one knows it is good! | Then I hum. Hmmm. No, that is loud, too.
> yes 1 | g20 m3 | You let Maud Hopkins sing in her cell. Half the town stood at the window, and they threw money.
> no 1 | b-2 m-2 | You did not let Maud Hopkins sing. It was so quiet that everybody heard the cat eat something.
# special:cells:maud-window | ask | m1 | -
! People say that I went through the cat's window. Will you hold it against me, and look? | One arm goes in. One! And I need two. | Then I go on being a thief. A thin one!
> yes 1 | b3 m2 | You held the cat's window against Maud Hopkins. The whole guard laughed, and she laughed the most.
> no 1 | b-4 | You did not look at the cat's window. Somebody small went through it again. There goes the cheese.
# special:cells:maud-cat | ask | b-1 | -
! The cat sleeps on my feet. She smells of ham! Will you send somebody to look in her basket? | Look under the cushion! That is where I would put it. | Then I hold her nose at your door, all night.
> yes 1 | b5 m2 | You had somebody look in the basket of the cat. There lay half a ham, with a ribbon around it.
> no 1 | b-4 | You did not look in the basket of the cat. She has bought her friends with your ham, and now there are five.
# special:cells:maud-wash | ask | - | -
! I have six children and a full basket at home. They have no clean shirts. May I go? | Clean shirts for everybody! For you, too! | Then six children come to you. In no shirts.
> no 1 | b-4 m-2 | You did not let Maud Hopkins go home. Her six children came to look for her, and they were hungry.
# special:cells:maud-back | gift | m3 | -
! The cat has done it, sire. We found the bone. Now I wash your curtains, for the laugh. May I? | You will see out of the window! There is a town! | Then they stay brown. Or are they green?
> yes 1 | g20 m2 | You let Maud Hopkins wash your curtains. In the hem was a gold chain, from your grandmother.
> no 1 | g-15 m-1 | You did not let Maud Hopkins wash the curtains. The moths did it. You need new ones.

# special:cells:magpie-caught | both | - | m-1
! The Magpie sat on the roof and waved, sire! With my whistle! Lock her up, or let her run? | She has walked in by herself. She has locked the door for me. | Off she goes. That was my other whistle.
> yes 1 | g20 m1 | You locked up the Magpie. She gave the guard his whistle back, and told him where the rest was.
> no 1 | g-20 | You let the Magpie run. She waved from the roof, and she had your candlestick in her hand.
# special:cells:magpie-button | both | m2 | -
! The guard has seven buttons, darling. I would like the third one. May I steal it? | Done! A minute ago. I only wanted to be polite. | A no! Then I take all seven. Look away.
> yes 1 | g15 m2 | You let the Magpie steal one button. She polished the other six, and the guard walks like a general.
> no 1 | g-15 m2 | You forbade the Magpie to steal a button. The guard has no buttons, no belt, and one shoe.
# special:cells:magpie-tip | both | m1 | -
! I see all of them from the roof, darling. Shall I put a white cross on the next liar? | On his back, or on his shoe. Only you will know. | You want to find out yourself. I like that.
> yes 2 | g15 | You let the Magpie draw her white cross. She was right, and she sent you a coin for the fun.
> no 1 | g-10 m1 | You wanted no help from the Magpie. She drew the white cross on your crown, and the town laughed.
# special:cells:magpie-keys | both | m1 | -
! The guard sleeps on his keys, darling. I could take them, and put them back. May I show you? | Here. They are still warm. Tell him to wear a chain. | A no! Then you hear them ring tonight, from the roof.
> yes 1 | g20 | The Magpie showed you how one takes the keys. The guard wears a chain now, and a thief went home without them.
> no 1 | w-3 m1 | The Magpie took the keys after all. They hung on the weathercock, and the long ladder is broken.
# special:cells:magpie-thursday | both | m1 | -
! I leave tonight, darling. It was lovely. Shall I lock the door behind me? | You will find the key under your pillow. | Open, then. So the cat can come and go.
> yes 1 | g25 m2 | The Magpie has left her cell and locked it, as you had said. The key lay under your pillow, on some gold.
> no 1 | g10 b-3 | The Magpie has left her cell, and the door was open. The cat has been in the kitchen.

# special:cells:glove-caught | both | - | m-1
! Miss Glove sold somebody nothing, sire, for a lot of money. Lock her up, or let her run? | The hat does not go through the door. We bend it. | Off she goes. She says that nothing will happen now.
> yes 1 | g30 m1 | You locked up Rosalind Glove. For one night nothing happened in the whole town, and it was free.
> no 1 | g-30 m-1 | You let Rosalind Glove run. She was so glad that she sold nothing to your cook, and the cook paid.
# special:cells:glove-lock | trap | g-30 | -
! Such a nervous lock, Your Majesty! A little gold, and nothing will happen to it. Do you pay? | So wise! I will tell the lock. It is sitting beside me. | Oh, what a pity. Listen, it is trembling.
> yes 1 | g-10 m-1 | You paid Rosalind Glove for the lock of her own cell. Nothing happened. Then she wanted more.
> no 1 | g15 m1 | You did not pay for the lock. Nothing happened to it. Rosalind Glove is a little hurt.
# special:cells:glove-tea | both | b-2 | -
! A lady cannot drink from a bowl, Your Majesty. May I have a cup, with a flower on it? | A rose! It nearly forgives the rest. | Then I hold the bowl with my small finger out.
> yes 1 | g20 m1 | You gave Rosalind Glove a cup. She was so pleased that she told you which of her cousins has your clock.
> no 1 | w-3 | You gave Rosalind Glove no cup. The bowl flew against the door, and the door has to be mended.
# special:cells:glove-mouse | trap | b-2 | -
! A dear little mouse lives here. For some bread, she will never visit your kitchen. Do you pay? | She says thank you. She has nine cousins, by the way. | Oh dear. She has just packed her little bag.
> yes 1 | b-3 | You gave Rosalind Glove bread for her mouse. The mouse was knitted. The cousins are real, and they are hungry.
> no 1 | g10 m1 | You gave no bread for the mouse. The guard looked at it. It is a grey glove with two buttons.
# special:cells:glove-honest | trap | - | -
! I will be honest from Friday on, Your Majesty. Only, today is not Friday. Will you open the door? | You are a dear! Until Friday, then! | Then I wait for Friday. Which one do you want?
> no 1 | g20 m1 | You did not open the door for Rosalind Glove. On Friday she was honest, for nearly an hour, and paid you.

# special:cells:full | both | m1 | m-1
> yes 2 | g20 m1 | The cells were full, and you let the old one go. He paid back a part of what he had taken.
> no 1 | b-3 m-1 | The cells were full, and you let the new one run. He ran out through your kitchen.
# special:cells:whisper | both | m-1 | -
! (They stop whispering.) We only talk about the weather, through the wall. May I stay beside my friend? | Thank you. We think that it will rain. On Thursday, at night. | Then I sit over there. The weather is bad there.
> yes 1 | w-2 | You left the two friends side by side. The guard hears them at night. They talk a lot about the weather.
> no 1 | w-2 m1 | You put the two friends apart. One of them kicked his bed to pieces, and then it was quiet.
`);

TALK_TEXTS.push(`
special:cells:jory-caught > This is Lame Jory. I have caught him at the market.
special:cells:jory-soup > (cross) Do not come too near. I am in great pain.
special:cells:jory-pipe > Do not look at my feet, sire.
special:cells:jory-tip > (He has forgotten his bandage. He looks straight at you.) | You did not believe my leg. You are not stupid.
special:cells:jory-tale > (He rubs his leg. It was the other one yesterday.) | You are the only one who is good to me.
special:cells:jory-work > I am Jory, with the leg. It is better today. | It gets better when nobody looks at it.
special:cells:jory-back > It is me, Jory. You let me work in your kitchen. | I walk straight now. It is very bad for my old work.
special:cells:balm-caught > This is Doctor Balm. The whole street has bubbles in the mouth.
special:cells:balm-green > Hold still! Doctor Balm! I work here, too!
special:cells:balm-cold > I have looked at the spider. It is quite well! | I have looked at my foot. Nothing!
special:cells:balm-gold > Do not laugh! I have cooked again, in the bowl.
special:cells:balm-truth > At night nobody claps in here. Then one thinks. | I am no doctor. I never was one.
special:cells:balm-back > It is me, Balm. No doctor. You opened my door. | I have told everybody the truth. Two of them hit me with a fish.
special:cells:sprout-caught > This is Silas Sprout. He has a cart full of frogs.
special:cells:sprout-paint > I am Silas Sprout, with the frogs. I only wanted to make them happy. | Everything is prettier with paint on it.
special:cells:sprout-mouse > Psst! Majesty! Look, in my hand!
special:cells:sprout-door > (Something falls outside. The guard says a bad word.) | That was the fourth time today.
special:cells:sprout-free > I have painted everything in here. The bed, the bowl, the spider.
special:cells:sprout-back > It is me, Silas Sprout. You opened my door, and I ran to the gate. | It is blue now, with birds on it. No bird is a potato.
special:cells:expert-caught > You know this one. He said that he knew the thief well.
special:cells:expert-sock > I told you that I was very close to the thief. That was true. | It was very close. It was me.
special:cells:expert-lock > I have looked at your door all night. I could not sleep.
special:cells:expert-dice > (Something rattles in his hand.)
special:cells:expert-watch > I am Konrad Quick, with the sock. I have had time to think. | At night I hear who walks round your store. He is not good at it.
special:cells:expert-back > It is me, Konrad Quick, your thief. You opened my door.
special:cells:flynn-caught > This is Fingers Flynn. I sat by the fire, and there he came.
special:cells:flynn-picture > I am Flynn. My mother says that I have quick fingers.
special:cells:flynn-spoon > (There is sand in his hair.)
special:cells:flynn-hand > Here, that is your ring. You gave me your hand before. | I did not want it. It just came along.
special:cells:flynn-way > My hands were busy in here. It was a good time.
special:cells:flynn-back > It is me, Flynn, with the fingers. You let me out by the door.
special:cells:lucian-caught > This is Mr. Fairweather. Everybody likes him, sire. That is the trouble.
special:cells:lucian-neighbour > Majesty! What a joy! You look so young today. | (The cat gets up, and leaves.)
special:cells:lucian-letter > Majesty! You are the best king that I have ever met. | (The cat looks at the wall.)
special:cells:lucian-guard > Majesty! I was just saying something good about you. | (The cat has gone under the bed.)
special:cells:lucian-mask > (He sits on the floor. The cat sits beside him.)
special:cells:lucian-new > Majesty! I have cried all night. Here, feel my sleeve. | (The sleeve is dry. The cat turns away.)
special:cells:amos-caught > This is Amos Tuck. He is ninety-one. I have found a very old paper.
special:cells:amos-soup > Come in, come in. Mind the step, young man.
special:cells:amos-chess > I have slept well. Nobody has ever snored at me through a wall before.
special:cells:amos-daughter > She wants me to live with her. She has five geese and a drum.
special:cells:amos-home > It was a very good apple, sire. I still think of it.
special:cells:amos-back > It is me, Amos Tuck, with the apple. You sent me home.
special:cells:dot-caught > I have caught a cake thief. She still has it in her face.
special:cells:dot-lamp > My name is Dot. I am a robber. | Nearly.
special:cells:dot-plate > I have counted the stones in the wall. I can count to twenty. | I have to say something bad now.
special:cells:dot-drawing > The guard has lent me his chalk. He does not know it yet.
special:cells:dot-mother > I did not eat the cake. I only had one finger of it.
special:cells:dot-back > It is me, Dot. I was your robber. You let me go home.
special:cells:twins-caught > This is Hal Penny. He says that he is only one.
special:cells:twins-bowl > Good day, says I. | Good day, I say.
special:cells:twins-bed > I kicked myself last night. | I did not! I did!
special:cells:twins-quarrel > I do not speak to myself any more. | He began it. I mean, I began it.
special:cells:twins-one > You sent half of me home. It is quiet in here.
special:cells:twins-back > You had us in your cell. We said that we were one.
special:cells:percival-caught > This is Sir Percival Stark. He was near the silver. He does not explain it.
special:cells:percival-straw > (He stands up. He bows, and gives you his right hand.)
special:cells:percival-ask > You are here again. I am honoured. I have dusted the chair.
special:cells:percival-letter > (He writes. The pen is in his right hand.)
special:cells:percival-sorry > I have thought about it for days. I cannot do it. | My grandfather was not sorry, either. He was right, too.
special:cells:percival-lunch > I am Elsbeth Stark. My father sits in your cell. | This is his lunch. He says that he is not hungry. He always says that.
special:cells:percival-true > Good day! I have heard such a funny thing at the inn.
special:cells:bertil-caught > This is Bertil Moss. He stood in the wood, beside the road.
special:cells:bertil-hat > I am Bertil. I look for mushrooms. I found a guard.
special:cells:bertil-mushroom > (He puts a finger on his lips.) Not so loud. She is new.
special:cells:bertil-soup > I do not want to be rude, sire. The soup looks at me.
special:cells:bertil-look > I have not said it, because you are a king. But I say it now.
special:cells:bertil-back > It is me, Bertil Moss, with no hair. You had me in your cell.
special:cells:maud-caught > This is Maud Hopkins, who does the washing. A ham is gone.
special:cells:maud-song > It is a good cell, sire. It sounds like a church.
special:cells:maud-window > I came in through this door sideways. The guard had to push.
special:cells:maud-cat > I have a visitor, sire. She comes in through her own window.
special:cells:maud-wash > I have washed the straw. I have washed the guard, too. He held still.
special:cells:maud-back > It is me, Maud Hopkins. You had me in your cell for a ham.
special:cells:magpie-caught > I have caught the Magpie! She says that I may say so.
special:cells:magpie-button > Darling! You have found my little nest. | I always say what I steal next. You know that.
special:cells:magpie-tip > It is a good cell, darling. Two bars are loose. I have not touched them. Yet.
special:cells:magpie-keys > You have good locks, darling. But you have a tired guard.
special:cells:magpie-thursday > I only wanted to see it from inside. Every bird has to know its cage.
special:cells:glove-caught > This is Miss Glove, sire. You know her. She takes money, and then nothing happens.
special:cells:glove-lock > Your Majesty! A cell, how charming. It only lacks a wall. Between me and the straw.
special:cells:glove-tea > My gloves are not made for this, Your Majesty. They have fainted.
special:cells:glove-mouse > I am not alone in here, Your Majesty. How nice. | (Something small and grey sits on her hand. It does not move.)
special:cells:glove-honest > I have sat here with myself, Your Majesty. She is a dear. She has never paid me anything.
special:cells:full > I have caught another one, sire. But there is no bed.
special:cells:whisper > (Two heads are very near the same wall.)
`);

const CELLS_WORDS = {
  title: 'Three cells under the stairs',
  close: 'Back up',
  door: 'The cells under the stairs',
  doorWaiting: 'The cells under the stairs. Somebody wants to talk to you',
  hint: { waits: 'Somebody wants to talk to you. For one of them there is time today.', heard: 'You have listened today. Tomorrow is another day.', quiet: 'Nobody has a question today.', empty: 'All three cells are empty. The cat likes it.' },
  empty: 'Empty',
  days: (count) => (count === 0 ? 'since today' : count === 1 ? 'since yesterday' : `for ${count} days`),
  locks: { him: ['Lock him up', 'Let him run'], her: ['Lock her up', 'Let her run'] },
  open: ['Open the door', 'It stays shut'],
  // the words on the two buttons, where "Yes" and "No" would not say enough
  buttons: {
    'jory-soup': ['More soup', 'Get up, Jory'], 'jory-pipe': ['Play on', 'Quiet'], 'jory-tip': ['Tell me, and go', 'You stay'], 'jory-tale': ['Tell me, and go', 'You stay'], 'jory-work': ['To the kitchen', 'You stay'], 'jory-back': ['Buy him a coat', 'No coat'],
    'balm-green': ['He may drink', 'Pour it out'], 'balm-cold': ['Send somebody', 'Nobody comes'], 'balm-gold': ['He may drink', 'Pour it out'], 'balm-back': ['Help him', 'No help'],
    'sprout-paint': ['Bring paint', 'No paint'], 'sprout-mouse': ['Buy it', 'No mouse'], 'sprout-door': ['Leave it', 'Paint over it'], 'sprout-back': ['Paint it', 'No paint'],
    'expert-sock': ['Fetch the sock', 'No sock'], 'expert-lock': ['Mend it', 'Hands off'], 'expert-dice': ['Play', 'No dice'], 'expert-back': ['Give him a lamp', 'No lamp'],
    'flynn-picture': ['Hang it up', 'No picture'], 'flynn-spoon': ['A new spoon', 'No spoon'], 'flynn-hand': ['Give him work', 'No work'], 'flynn-way': ['You may go', 'You stay'], 'flynn-back': ['Buy a brush', 'No brush'],
    'lucian-neighbour': ['Move him', 'He stays'], 'lucian-letter': ['Send it', 'No letter'], 'lucian-guard': ['Give him the keys', 'Never'], 'lucian-mask': ['Dry straw', 'No straw'],
    'amos-caught': ['Lock him up', 'Let him go'], 'amos-soup': ['Hot soup', 'It is good so'], 'amos-chess': ['Play with him', 'No games'], 'amos-daughter': ['Very dangerous', 'Tell the truth'], 'amos-home': ['Go home, Amos', 'Stay here'], 'amos-back': ['Lock him up', 'Go home, Amos'],
    'dot-lamp': ['Leave it on', 'Lamps out'], 'dot-plate': ['Tell him', 'Say nothing'], 'dot-drawing': ['Show me', 'Not today'], 'dot-mother': ['Go home, Dot', 'You stay'], 'dot-back': ['Eat it', 'No cake'],
    'twins-bowl': ['Two bowls', 'One bowl'], 'twins-bed': ['A second bed', 'One bed'], 'twins-quarrel': ['Half may go', 'All of you stay'], 'twins-one': ['Tell me', 'I know enough'], 'twins-back': ['A second chair', 'No chair'],
    'percival-caught': ['Lock him up', 'Let him go'], 'percival-straw': ['Dry straw', 'It stays wet'], 'percival-ask': ['Did you do it?', 'I do not ask'], 'percival-letter': ['Seal it', 'No seal'], 'percival-sorry': ['You may go', 'You stay'], 'percival-lunch': ['Let him go', 'He stays'], 'percival-true': ['Show me', 'No spoons'],
    'bertil-caught': ['Lock him up', 'Let him go'], 'bertil-hat': ['Give it back', 'No hat'], 'bertil-mushroom': ['It may stay', 'Throw it out'], 'bertil-soup': ['Pick others', 'Leave it'], 'bertil-look': ['Go home', 'You stay'], 'bertil-back': ['Take a cell', 'No mushrooms'],
    'maud-caught': ['Lock her up', 'Let her go'], 'maud-song': ['Sing', 'Quiet'], 'maud-window': ['Hold it up', 'No'], 'maud-cat': ['Go and look', 'Leave the cat'], 'maud-wash': ['Go home', 'You stay'], 'maud-back': ['Wash them', 'Leave them'],
    'magpie-button': ['Steal it', 'Hands off'], 'magpie-tip': ['Draw it', 'No cross'], 'magpie-keys': ['Show me', 'Hands off'], 'magpie-thursday': ['Lock it', 'Leave it open'], 'glove-lock': ['Pay her', 'No, madam'], 'glove-mouse': ['Pay the mouse', 'No bread'], 'glove-tea': ['A cup', 'No cup'],
    whisper: ['Stay there', 'Move over'],
  },
  meal: { one: 'Somebody in your cells has eaten bread, and asked what is in it.', more: 'The people in your cells have eaten bread. All of them say that it was not enough.' },
  // night of court/words/nights.js, the visit with the yes, and what is told
  helps: [
    ['pots', 'jory-work', 'You let Lame Jory work in your kitchen. He held every pot, and he stood on both legs.'],
    ['thief', 'expert-back', 'You gave Konrad Quick a lamp. He knew the thief, and he sent him home without his sack.'],
    ['chimneys', 'flynn-back', 'You bought Fingers Flynn a brush. He sat in the chimney already, and all was well.'],
  ],
  full: { words: 'All three cells are full. One must go: {old}, or {new}. Shall the old one go?', thanks: 'Then there is room again. Mind the step.', sorry: 'Off you go. You are lucky today.', yes: 'The old one', no: 'The new one' },
  // What a day in a cell looks like, when somebody has nothing to ask.
  asleep: ['(Fast asleep.)', '(Not today, says the back.)', '(Only the straw moves.)'],
  // name -> [days until it is told, change, line]. How somebody ends who may go, and who stays too long
  ends: {
    'jory-long': [1, 'g15 m2', 'Nobody asked for Lame Jory any more. The guard let him go, and now they dance together on Fridays.'],
    'balm-honest': [2, 'g30 m3', 'You let Doctor Balm out. He told the whole town that it was water. Nobody was angry for long.'],
    'balm-again': [1, 'g-30 m-1', 'You let Doctor Balm out. The guard was still green, and the doctor sold him the medicine for it.'],
    'balm-long': [1, 'b-4 m-2', 'Doctor Balm sat in his cell for too long. He got really ill, and nobody believed him. Now he is home.'],
    'sprout-gate': [2, 'g40 m3', 'You let Silas Sprout out. He painted your gate, blue with birds. People come from far away to see it.'],
    'sprout-gold': [1, 'g-30', 'You let Silas Sprout out. Your gold is gone, and there are yellow potatoes in the chest.'],
    'sprout-long': [1, 'w-3 m1', 'Silas Sprout painted himself grey, like the wall. The guard thought that the cell was empty, and left it open.'],
    'expert-won': [1, 'g-20 m1', 'You played dice with Konrad Quick, and he won. He went home, with one sock and your dice cup.'],
    'expert-lost': [1, 'g70', 'You played dice with Konrad Quick, and you won. The silver was where he had said, behind the chimney.'],
    'expert-watch': [2, 'g30 m2', 'You let Konrad Quick out. He watches your store at night, and he knows every way in.'],
    'expert-robs': [1, 'g-50', 'You let Konrad Quick out, to watch your store. He watched it until you slept. Then he carried it away.'],
    'expert-long': [1, 'g-30', 'Konrad Quick sat in his cell for too long. He opened the lock with a fish. He had told you that he could.'],
    'flynn-honest': [2, 'g20 m2', 'You let Fingers Flynn out by the door. He asked before he left if anything was missing. Nothing was.'],
    'flynn-dug': [1, 'g-60 m-1', 'Fingers Flynn is gone. Behind his picture was a hole, and the hole goes to your store.'],
    'flynn-long': [1, 'g15 m1', 'Fingers Flynn sat in his cell for a long time. He is the friend of the guard now, and teaches him to whistle.'],
    'lucian-robs': [1, 'g-80 m-3', 'You opened the door for Lucian Fairweather. In the same night he robbed you, and he left a kind letter.'],
    'lucian-keys': [1, 'g-80 m-3', 'You gave Lucian Fairweather the keys. He opened everything that has a lock. The guard slept very well.'],
    'lucian-long': [1, 'g-30', 'Lucian Fairweather is gone. The guard only wanted to shake his hand. Now he has no keys and no purse.'],
    'lucian-gone': [2, 'g20 m2', 'Lucian Fairweather has asked for another prison. Here everybody sees through him, he says.'],
    'amos-goes': [1, 'b-1 m-1', 'You sent old Amos Tuck home. He folded his blanket, and shook hands with the guard, and with the cat.'],
    'dot-home': [1, 'b3 m4', 'You let Dot Crumb go home. Her mother has laughed for the first time in weeks. It was about your picture.'],
    'dot-long': [1, 'm-4', 'Dot Crumb sat in your cell for a long time. In the end the baker came himself and carried her home.'],
    'twins-two': [2, 'g20 m2', 'The guard has opened the door for Hugh Penny. Two men walked out, and both of them said thank you.'],
    'twins-long': [1, 'g-20 m1', 'Hal Penny is gone. While the guard ran after one of him, the other one walked out by the door.'],
    'percival-free': [1, 'g30 m4', 'You let Sir Percival Stark go. He bowed at the gate, for a long time. The town was glad with him.'],
    'percival-long': [1, 'g-40 m-5', 'Sir Percival Stark got ill in your cell. He never said that he had done nothing. The doctor said it for him.'],
    'bertil-free': [1, 'b6 m2', 'You let Bertil Moss go. He went home through the wood, and somebody with red hair ran away from him.'],
    'bertil-long': [1, 'b8 m-1', 'They caught the man with the red hair, and let Bertil Moss go. He did not hear it at first. He was humming.'],
    'maud-free': [1, 'g15 m3', 'You let Maud Hopkins go home. All the shirts of the town hang in the sun, and it looks like a feast.'],
    'maud-long': [1, 'b-5 m-3', 'Maud Hopkins sat in your cell for too long. Nobody washed. The town smells, and then they let her out.'],
    'magpie-long': [1, 'g15 m1', 'The Magpie has left. Her cell was locked from outside, and the key lay on your crown.'],
    'glove-friday': [1, 'g-40', 'You opened the door for Rosalind Glove. It was not Friday. Your window is broken. She is so sorry.'],
    'glove-long': [1, 'g-20', 'Rosalind Glove talked to the guard for days. Now he has paid her, so that nothing happens, and she is out.'],
    together: [1, 'g-60 m-2', '{one} and {other} sat side by side for too long. They went through the wall together, and through your store.'],
  },
};
