// What the rogues and the poor souls of court/rogues.js cost and what comes of them. How a row is written stands in
// court/weights.js. Mr. Hollow never lies, so he has no row with "?". Everybody who lies has one.
COURT_TEXTS.push(`
# special:regular:hollow-laugh | tempt | g150 | -
> yes 1 | m-12 | Nobody laughed at the market today. A man fell into the eggs, and people only nodded.
> no 1 | p2 | A family on the high road heard your market laugh. They turned their cart round, and they want to stay.
# special:regular:hollow-smell | tempt | g130 | -
> yes 2 | m-10 b-6 | The bakery smells of nothing. People walked past it, and everything in it went hard.
> no 0 | g20 | It flies as far as the high road. A coach turns round and buys everything.
# special:regular:hollow-echo | tempt | g120 | -
> yes 2 | m-10 | The children shouted into the well, and nobody shouted back. They went home early.
> no 2 | g16 | The children have taught the echo in the well a new word. Visitors pay to hear it, and pretend to be shocked.
# special:regular:hollow-names | tempt | g160 | -
> yes 1 | m-12 p-2 | At dusk everybody stood at the door and called: you! No cat came. Two people moved away.
> no 0 | b-3 | Biscuit is so proud that he takes the roast from the table. Nobody says a word.
# special:regular:hollow-sunday | tempt | g250 | -
> yes 3 | m-18 p-4 | After Saturday came Monday. Four people packed their beds, to look for a Sunday.
> no 3 | p2 | A family has moved here from a town where every day is Monday. They have asked twice if it is true.
# special:regular:hollow-return | ask | g-60 | m-2
> yes 1 | m16 p3 | In the night a woman laughed in her sleep, and the whole street got up to listen.
> no 3 | p-2 | A family has packed and gone south. The wind from down there, they say, laughs just like home.
# special:regular:hollow-spare | ask | g-60 | m-1
> yes 1 | m14 p3 | A summer evening was opened in the square. Nobody went to bed, and three people stay for good.
> no 2 | p-1 | Behind the hill it was a summer evening until midnight. Somebody went over to look, and has not come back yet.
# special:regular:hollow-own | ask | m-3 | -
> yes 3 | g200 m4 | A hen sat down on the hat of Mr. Hollow. He made a small sound, and he paid 200 coins for it.
> no 2 | p-1 m-3 | A thin man stands outside the town with one ear at the wall. The guard has brought him a chair.
# special:regular:hollow-night | tempt | g140 | -
> yes 1 | m-12 | The whole town woke up an hour too early. The cock was in the worst mood of all.
> no 1 | b5 | The bakers slept their last warm hour, and so did the dough. It has never risen so high.
# special:regular:hollow-green | tempt | g180 | -
> yes 2 | m-12 b-10 | The meadows are grey. The cows look at the grass, and then they look at the castle.
> no 2 | b6 | The cows stood in the green grass and gave twice as much milk. They must have heard of the offer.
# special:regular:hollow-word | tempt | g120 | -
> yes 2 | m-11 p-1 | Nobody can say thank you any more. People take the bread, and stand there for a while.
> no 0 | g15 | The guard says: you are welcome. Mr. Hollow is so moved that he leaves something.

# special:regular:glove-glass | trap | g-40 | -
> yes 3 | m-2 | Nothing has happened to your window. The whole street has heard what that costs.
> no 1 | g-120 m-3 | Somebody came in through the pretty window and took 120 coins. A card lay there: so sorry!
# special:regular:glove-week | trap | g-80 | -
> yes 3 | m-3 | Rosalind Glove has new gloves, a new hat and a carriage. The town can count.
> no 1 | g-130 b-6 m-2 | The store had no good door. 130 coins are gone, and the hams. The floor was swept.
# special:regular:glove-roof | trap | g-160 | -
> yes 3 | g-30 m-3 | Nine large cousins live at the inn now. They send you their thanks, and the bill.
> no 1 | g-160 w-6 m-3 | Your roof lay in the garden, folded. Under the hole 160 coins were missing.
# special:regular:glove-chair | trap | g-200 | -
> yes 3 | m-4 | Your portrait hangs over the fireplace of Rosalind Glove. Under it stands: my golden goose.
> no 1 | g-200 m-4 | 200 coins are gone, and the chest was dusted. A card lay in it: after all these years!
# special:regular:glove-bell | trap | g-200 | -
> yes 3 | g-20 m-4 | No bell has fallen. All the same, people look up now when they cross the square.
> no 1 | g-180 m-4 | In the night the bell lay in the yard, on a cushion. The chest beside it was open.
# special:regular:glove-pity | trap | g-120 | -
> yes 3 | m-3 | Rosalind Glove was in your garden at night. She was counting the windows.
> no 1 | g90 m9 | At midnight she climbed in. Below the window stood a barrel, and Rosalind fits into it very well.
# special:regular:glove-barrel | both | m-3 | m4 g-20
> yes 4 | g150 | On your step lay 150 coins and a pair of white gloves. Somebody keeps her word since Friday.
> no 3 | m-2 | A barrel rolls from town to town. It says excuse me at every stone, and people feel sorry for it.
> no 0 | - | The men who roll her want extra pay. She says good morning to every bump.
# special:regular:glove-locks | trap | g-50 | m1
> yes 2 | g-90 m-2 | The new lock opened without a sound. Nobody was there, and took ninety coins.
> no 0 | g-10 | On the way out she looks at your candlesticks. One is missing now, and nobody took it.
# special:regular:glove-dog | trap | g-60 | m1
> yes 2 | g-60 m-4 | The postman was bitten by Nothing. So it stands in the report, and sixty coins went to the doctor.
> no 0 | g15 | On the way out Nothing eats a bill of yours. The clerks would like to keep him.
# special:regular:glove-cousin | trap | g-70 | m1
> yes 1 | g-80 m-1 | Rosalind came at night, just as she had said. She took eighty coins, and kept her word.
> no 1 | w5 | Somebody in nice gloves came at night, but all the guards were awake and waiting. Her ladder is ours now.

# special:regular:balm-knees | trap | g-40 | m1
? g-40 m4 | -
> yes 2 | m-1 | You took the medicine for your knees. Your knees are as they were, only wetter.
> no 0 | g16 | A man in the queue had his money ready for the doctor. Now he pays his tax with it.
# special:regular:balm-moon | trap | g-50 | m1
? g-50 m4 | -
> yes 1 | b-8 p-2 m-9 | Half the town lies in bed and is green up to the ears. Two people have fled to an aunt.
> no 1 | b6 | Doctor Balm poured his moon medicine over the turnips. They shine at night now, and nobody can steal them.
# special:regular:balm-yawn | trap | g-40 | m1
? g-40 m4 | -
> yes 2 | m-1 | The guard drank the whole bottle against yawning. He had to get up four times in the night.
> no 0 | g16 | He falls asleep on the stairs. The guard charges him for the bed.
# special:regular:balm-whiskers | trap | g-60 | m1
? g-60 m4 | -
> yes 1 | b-10 p-2 m-10 | The cats sniffed at the spoon and walked away. Everybody who drank from it is ill.
> no 0 | b5 | Nine cats see him to the gate. On the way home they visit your barn. Poor mice.
# special:regular:balm-heart | ask | g-70 m4 | -
> yes 2 | g140 p3 m10 | The bottle was real! The oldest people dance, and a stiff duke paid 140 coins for one drop.
> no 3 | p-1 m-5 | A cough goes through the town. In the next village they had the golden bottle, and they dance.
# special:regular:balm-cold | ask | b-4 | m-1
> yes 3 | g120 m3 | The doctor slept for three days. On his pillow lay 120 coins, for all the water that he had sold.
> no 2 | b-3 m-4 | The doctor sneezed his way through the town. Now everybody has something real.
# special:regular:balm-ears | trap | g-40 | m1
? g-40 m4 | -
> yes 2 | m-1 | Your ears were measured, twice. They have always been friends. The rest went to the flowers.
> no 0 | g15 | Your ears hear a coin fall behind the throne. Both of them, at the same time.
# special:regular:balm-shadow | trap | g-50 | m1
? g-50 m4 | -
> yes 1 | b-8 p-1 m-9 | The shadows are wide now, because everybody lies down. The whole town has a bad stomach.
> no 2 | g18 | At sunset the thin shadow of the king was four houses long. A thief saw it coming, and dropped everything.
# special:regular:balm-toes | trap | g-60 | m1
? g-60 m4 | -
> yes 1 | b-9 p-2 m-10 | Everybody still has ten toes, and a green face. The doctor left before breakfast.
> no 0 | g18 | He runs so fast that one boot stays in the door. There is money in the toe.
# special:regular:balm-hiccup | ask | g-80 m4 | -
> yes 2 | g150 p3 m10 | The golden drops work! The town is as healthy as a horse, and the horses are singing.
> no 3 | p-1 m-3 | The doctor poured the golden bottle into a ditch. The frogs in it are getting younger.

# special:regular:nella-oil | ask | g-20 | -
> yes 2 | m3 | There is a light in the last house by the sea. The fishermen say good night to it.
> no 1 | b-1 m-2 | In the last house by the sea there was a very small light. It smelled of butter.
# special:regular:nella-wick | ask | g-20 | -
> yes 2 | m3 | The lamp burns higher. A captain has put it on his map, and he has written Nella next to it.
> no 1 | w-2 m-2 | The light in the last house was blue last night. Nella wears her hair down now.
# special:regular:nella-boat | ask | g-60 | -
> yes 3 | m4 | The boat found an island, a cold fire and the footprints of one man. It goes out again tonight.
> no 1 | p-1 m-3 | All night somebody opened and closed a shutter by the sea. Two times short, one time long.
# special:regular:nella-again | ask | g-20 | -
> yes 2 | m3 | The lamp by the sea still burns. The moths come from three villages.
> no 1 | g-5 m-2 | Nella stood on the roof all night. She held a spoon up to the moon.
# special:regular:nella-dark | ask | g-30 | -
> yes 1 | m5 | The lamp burns again. The whole street got out of bed to look at it.
> no 1 | g-15 m-5 | It is dark by the sea. In the night a boat went past, very slowly, and it did not stop.
# special:regular:nella-sit | ask | w-2 | -
> yes 1 | m4 | Nella fell asleep by your fire. The guard carried her home, and he left his lantern there.
> no 1 | p-1 m-5 | Nella walked home without a light. The neighbours heard her count the steps.
# special:regular:nella-home | gift | p1 m12 | p1 m6
> yes 3 | g120 m3 | In the bag of Nella's father were pearls, one for every night. He keeps the first, you get the rest.
# special:regular:nella-fish | gift | b8 | m-2
> no 2 | b-4 | The fishermen came home with empty nets. The fish have heard something about the palace, they say.
# special:regular:nella-others | ask | g-20 | -
> yes 3 | p2 m3 | Two people in a small boat saw the lamp and rowed to it. They want to stay near it.
> no 1 | p-1 m-2 | There was singing by the sea, in the dark. After an hour it was only one voice.
# special:regular:nella-stars | ask | g-30 | m-1
> yes 2 | m5 | Nella showed the moon to the whole town. Some people had never been so close to anybody.
> no 0 | b-5 | He stands still for her all night. In the morning nobody is awake to go fishing.

# special:regular:marrow-boot | ask | g-20 | -
> yes 2 | m3 | The sergeant wears a new left boot. He says that his friend has the same size.
> no 1 | g-8 m-2 | There are tracks in the mud by the stable: one round hole, one bare foot, one round hole.
# special:regular:marrow-soup | ask | b-5 | -
> yes 2 | m4 | On every step in the poor street lay a slice of bread. The sergeant's friend was not hungry, he says.
> no 1 | b-3 m-2 | The sergeant stood before the bakery for an hour. He was guarding it, he said.
# special:regular:marrow-bed | ask | g-30 | -
> yes 2 | m3 | In the stable one large blanket covers an old soldier and a horse. The horse has the middle.
> no 1 | w-3 m-3 | The horse woke up under a soldier's coat. The soldier was blue, but he saluted.
# special:regular:marrow-medal | ask | g-50 | -
> yes 1 | m6 | You have pinned the medal back on the sergeant's coat. His friend had something in his eye.
> no 1 | p-1 m-4 | The sergeant sold his medal to a pedlar, for soup. He asked him to polish it now and then.
# special:regular:marrow-bench | ask | g-40 b-3 | -
! There is no friend, Majesty. There never was. I am seventy, and cold. A bench by your fire? Forty coins, three loaves? | |
> yes 3 | g90 m8 | The sergeant never sleeps after three. The thieves did not know it, and they left ninety coins.
> no 2 | p-1 m-8 | The sergeant left the town at six, on time. He had swept the stable, and folded the straw.
# special:regular:marrow-again | ask | g-40 b-3 | -
! I got as far as the bridge, Majesty. It knew me. Is the bench still free? For a friend, forty coins, three loaves. | |
> yes 2 | m9 | Somebody sits on the bench by the fire. He sits very straight, also when he sleeps.
> no 2 | p-1 m-7 | An old man walked over the bridge today, slowly. The guard saluted, and did not know why.
# special:regular:marrow-boy | ask | g-20 | m-1
> yes 2 | m4 | A boy drums at the gate, and an old man marches to it. One, two, tock. One, two, tock.
> no 0 | b3 | The bucket begins at five in the morning. The bakers get up, and grumble, and bake.
# special:regular:marrow-gate | ask | b-5 | -
> yes 2 | p3 m2 | The family with the cow has moved in. The cow is learning to salute.
> no 1 | p-2 m-3 | A family with a cow went on in the rain. The sergeant walked with them as far as he could.
# special:regular:marrow-snow | ask | w-5 | m-2
> yes 2 | g60 m2 | With warm fingers the young guards caught a thief. He had sixty coins, and very cold ones.
> no 1 | g-15 | The young guards were too cold to run last night. A thief walked past them, and wished them a good evening.

# special:regular:grumble-milk | both | m-2 | g20
> yes 2 | b5 m6 | Three hedgehogs lay next to the milk, as round as pumpkins. The dairy sent Grumble a cheese.
> no 2 | m-7 | Three hedgehogs drank the milk. Grumble waited at the gate until dark. Nobody came to say sorry.
> no 0 | - | The clerk hangs his coins on the line to dry, next to the towels.
# special:regular:grumble-socks | trap | m-2 | g20 m2
? m-2 | g20
> yes 2 | m-7 | Every fence post in the swamp wears a warm sock. The town goes barefoot, and sneezes.
> no 0 | - | He takes the coins out of his left sock. It is a red one.
# special:regular:grumble-rain | both | m-2 | g20
> yes 2 | m7 | The sun came back by itself. Grumble lies in it, and he shows it all his teeth.
> no 2 | m-7 | It still rains. Grumble went from door to door and said sorry for the weather.
> no 0 | - | He pays for every drop that he can count. The clerk helps him.
# special:regular:grumble-geese | trap | m-2 | g20 m2
? m-2 | g20
> yes 2 | b-5 m-6 | The hens are blue today, and so is the horse of the mayor. Nobody lays eggs in this colour.
> no 0 | - | He pays at once, and the coins are blue. So is the clerk's thumb now.
# special:regular:grumble-bridge | both | m-2 | g20
> yes 2 | w4 m8 | Grumble had held up the bridge with his head, for a week. It has a new beam, and he has a hat.
> no 1 | g-90 m-8 | The bridge fell down at noon. Grumble had held it up with his head. Nobody had asked him why.
> no 0 | - | He puts his coins down, one by one. Outside the bridge says crack.
# special:regular:grumble-birthday | ask | b-4 | -
> yes 1 | m10 | The whole town sang for Grumble. He ate the candle first, and then he had to cry a little.
> no 1 | g-10 m-5 | In the mud of the swamp somebody has lit a candle, and sung for himself. It was a short song.
# special:regular:grumble-cake | trap | m-2 | g20 m2
? m-2 | g20
> yes 2 | b-8 m-4 | Two more cakes are gone, and a pudding with its bowl. In the swamp somebody has a good week.
> no 0 | - | He pays. One of the coins has a cherry on it.
# special:regular:grumble-howl | both | m-2 | g20
> yes 2 | g40 m5 | It was the wind in an old chimney. The sweep found forty coins in there, and a stork.
> no 2 | m-7 | It was the wind in a chimney. Grumble has moved deeper into the swamp, to disturb nobody.
> no 0 | - | He pays first, and then he howls. It is a small howl, a little out of tune.
# special:regular:grumble-candles | trap | m-2 | g20 m2
? m-2 | g20
> yes 2 | g-60 m-4 | All the candles of the town are gone. At night one can see Grumble from far away. He shines.
> no 0 | - | He pays, but nobody can hold the coins. There is so much wax on them.

# special:regular:wenna-friday | ask | g-40 | -
> yes 2 | m3 | Old Wenna still lives in her house. She has baked a cake for the man who wanted to buy it.
> no 1 | w-2 m-2 | Old Wenna has sold her table to keep the house. She says that the floor is also very flat.
# special:regular:wenna-roof | ask | w-5 | -
> yes 2 | m3 | The roof of old Wenna is dry. Agatha sat on it all day, and she told everybody.
> no 1 | p-1 m-3 | Old Wenna sleeps under an umbrella. The goose has the better half of it.
# special:regular:wenna-list | ask | g-50 | -
> yes 2 | m4 | Agatha is no furniture any more. She bit the clerk, and he took it for her signature.
> no 1 | g-6 m-3 | Somebody has painted a number on the goose of old Wenna. She washes it off every evening.
# special:regular:wenna-sale | ask | g-120 | -
> yes 4 | g320 m6 | Wenna's ugly stone was washed, and it is a green jewel. A trader paid 320 coins and sat down.
> no 1 | p-1 m-7 | Old Wenna has left her house. She closed the door softly, with the goose under her arm.
# special:regular:wenna-rich | gift | m6 | m-3
> yes 2 | b8 m2 | Old Wenna has cooked for the whole street. There was one spoon, and it went round.
> no 2 | b-3 | Old Wenna's spoon bends when your cook stirs with it. It misses somebody, and the soup burned.
# special:regular:wenna-road | ask | w-3 b-4 | -
! We sleep at the mill, my boy, Agatha and I. A corner in your stable? Three logs, four loaves? I pay with the ugly stone. | |
> yes 4 | g200 m5 | The horse kicked the ugly stone of old Wenna. It is green inside, and it is worth 200 coins!
> no 2 | p-1 m-7 | An old woman and a goose were seen on the road to the south. They walked in step.
# special:regular:wenna-egg | gift | b5 | m-2
> no 0 | b-3 | Agatha does not believe it. She comes and looks through your whole kitchen.
# special:regular:wenna-scarf | ask | g-20 | m-2
> yes 2 | m5 | The king wore a round scarf all day. Now everybody wants one that has no end.
> no 3 | g12 | Agatha has walked over the market in her round scarf. Everybody buys wool now, and you get your part of it.
# special:regular:wenna-gander | ask | w-3 | m-1
> yes 2 | m5 | The weathercock stands on the meadow now. Agatha has brought him her best grass.
> no 2 | b-6 | Agatha shouted at the weathercock until he turned round. The farmers saw a south wind, and sowed too early.

# special:regular:jory-leg | trap | g-30 | -
? g-30 m3 | -
> yes 1 | g-20 m-2 | The inn has sent you a bill. Poor lame Jory had danced on the table, and it broke.
> no 0 | g14 | On the stairs he changes legs by mistake. People throw coins, and some roll to you.
# special:regular:jory-eye | trap | g-30 | -
? g-30 m3 | -
> yes 1 | g-20 m-3 | Blind Jory won at darts three times last night. Then the whole inn drank, on your name.
> no 0 | g-8 | He finds the door at once. On the way he finds your silver bell, too.
# special:regular:jory-limp | trap | g-40 | -
? g-40 m3 | -
> yes 1 | g-30 m-3 | Lame Jory took the best room of the inn, on the third floor. The bill came down to you.
> no 0 | b-3 | He limps out so slowly that he comes past the kitchen twice, and past the pie once.
# special:regular:jory-patch | trap | g-40 | -
? g-40 m3 | -
> yes 1 | g-30 m-3 | At the inn a blind man bought a painting, after a long look. He said that the king pays.
> no 1 | g18 | Blind Jory has found your purse on the road and brought it back. He had read the name in it. Then he coughed.
# special:regular:jory-bow | ask | g-20 | m1
> yes 2 | m9 | Jory played in the square: a king, two thieves and a horse, all by himself. People cried with joy.
> no 2 | g-16 | Jory played his last act in the next town. Half of our market went to see it, and did its shopping there.
# special:regular:jory-widow | trap | g-30 | m1
? g-30 m3 | -
> yes 1 | g-20 m-2 | At the inn the widow drank to her dead Jory, and he drank to her. They needed only one glass.
> no 0 | b4 | The veil gets caught in the door. Under it are a beard and one of your hams.
# special:regular:jory-deaf | trap | g-40 | m1
? g-40 m3 | -
> yes 1 | g-30 m-2 | At the far end of the inn somebody whispered: free beer. Deaf Jory was the first to get there.
> no 0 | g15 | The clerk whispers the word tax. Jory runs, and his hat with the coins stays here.
# special:regular:jory-cured | trap | g-40 | m1
? g-40 m2 | -
> yes 1 | g-30 m-2 | Jory has danced all night, because he is so healthy. Today he has a headache. This one is real.
> no 3 | w5 | Nobody gives money to a healthy man, so Jory had to work. He chopped your wood for a day, and took nine bows.
`);
