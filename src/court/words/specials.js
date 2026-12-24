// What the answers cost with the people who come again and again, and with the special visitors. See court/weights.js for the rows.

// ---- the everyday people: honest and useful, and still nothing is for free
COURT_TEXTS.push(`
# everyday4 | ask | g-40 w11 | m-1
! My old ship is more hole than ship now, Your Majesty! Will you buy her planks for a bag of coins? | |
> yes 4 | m1 | The planks of Captain Jonas hum in the wind. It is a sea song, and the guards sing along.
# everyday5 | risk | b-3 | m-1
! I buried a treasure under your cabbages by mistake. May I dig them all up? We share! | |
> yes 2 60% | g60 m1 | Scarlet found her treasure under the cabbages. She counted your half twice.
> yes 2 40% | m-3 | Scarlet dug all night and found one boot. The cook fell into three of the holes.
# everyday6 | gift | b6 m1 | m-2
> yes 2 | b3 | Auntie Plum left one more cake on the throne. The king found it by sitting down.
# everyday7 | both | w10 m-3 | m2 b-3
! I lift trees to stay strong, and now I have too many! May I leave them on the children's meadow? | | Then I carry them home. And back. I will need a very big lunch.
> yes 3 | m1 | The children say that the log pile on their meadow is a castle. Hector is the dragon.
# everyday8 | ask | b-10 m2 | m-1
> yes 3 | g40 | Travellers smelled the king's cinnamon soup from the hill. They paid for two bowls each.
# everyday9 | ask | b-11 p3 | b-3 m-1
> yes 2 | m2 | Olaf's warriors washed the curtains, too. Now they want to know where you bought them.
# everyday10 | risk | b-3 | m-1
! I seek a quest, Your Majesty! Shall I fetch firewood? Pack me a lunch. I have never held an axe. | |
> yes 2 65% | w12 m1 | Sir Edgar came home with a cart of logs. He has knighted every single one.
> yes 2 35% | w-4 m-1 | Sir Edgar fought your fence for an hour. He thought it was the forest. The fence lost.
# everyday11 | tempt | b10 | m-1
! My potion makes bread grow twice as big! One drop into your cellar? The hiccups go away. Mostly. | |
> yes 2 | m-12 b-3 | The town ate the witch's big bread. Now everybody has the hiccups, and they are purple.
# everyday12 | ask | g-30 p2 | m-2
> yes 3 | m1 | Luna's rabbit lives under the throne now. It bites every shoe that does not bow.
# everyday13 | both | b-7 m3 | b3 m-2
! I made snow sweet! I call it ice cream. May I have your cold cellar? The bread must move out. | |
> yes 3 | g10 | Marcel sold out by noon. The queue for ice cream went twice around the castle.
# everyday14 | both | p5 b-8 m-1 | b2 m-1
! A letter! Twenty families ask if you have bread and room for them. It would be tight. Shall I say yes? | |
# everyday15 | gift | b7 m1 | m-1
# everyday16 | ask | b-5 | m-1
! Something shiny is stuck in your chimney! May I climb up and look? The kitchen fire must go out. | |
> yes 2 | g30 | Ashby came down the chimney with two gold buttons and a silver spoon. Up there, it still claps.
# everyday17 | risk | g-20 | m-1
> yes 2 55% | b9 m1 | Ada's machine buttered forty slices in a minute. The last slice was a hat.
> yes 2 45% | m-3 | Ada's machine buttered the ceiling. It drips on everybody who bows.
# everyday18 | tempt | g50 | m-1
! I ran away from a very boring ball! May I hide in your garden? I pay well. The Duke is right behind me. | |
> yes 1 | m-12 | Duke Mumble came to look for his princess. He gave a speech, and it had nine parts.
# everyday19 | gift | b7 | m-1
> yes 2 | m1 | One of Nemo's fish still winks. Nobody dares to cook it, so now its name is Gerald.
# everyday20 | ask | g-30 m2 | m-3
> yes 2 | m1 | The hiccups are gone. Amara's BOO was so good that a ghost has asked her for lessons.
# everyday21 | ask | g-30 b5 | m-1
> no 3 | b-4 | The mice held a ball in your pantry. Mice from two other kingdoms were invited.
# everyday22 | ask | g-40 m1 | m-1
> yes 5 | p2 | A family moved here because of Oswin's new books. They still like the duck book best.
# everyday0 | ask | w-9 g50 | m-1
! Fine timber sells well by the sea. A pile of your logs for my shiny coins, my friend? | |
# everyday1 | both | b-12 p3 m1 | b3 m-2
> yes 3 | g20 | A traveller left a coin in his empty soup bowl. And a note for Rufus: more salt.
# everyday2 | both | w7 m-2 | m2
! The storm knocked over some old trees, and now the children climb on them. Shall I bring you the logs? | |
> yes 2 | m1 | The owl from Hazel's storm tree lives in the king's hat box now. Please knock first.
> no 3 | b-4 | The beetles from the fallen trees have found your pantry. They told their mothers.
# everyday3 | both | p3 b-8 | b3 m-2
# villager:Cobbler | ask | g-30 m1 | m-1
> no 3 | g-20 | The guards tiptoed past a thief in their broken boots. He wished them a good evening.
# villager:Traveller | ask | p3 b-8 | m-2
> yes 4 | m1 | Grandpa from the long road sits by the well all day. He already knows everything better.
# villager:Woodcarver | ask | w-7 | m-1
> yes 3 | g40 | The little wooden kings are sold out. The one with the big nose went first.
# villager:Barrel Maker | ask | w-9 p3 | m-1
> yes 4 | m1 | The twins have a barrel each now. They roll to school, and they are never late.
# villager:Fiddler | both | m3 b-5 | b2 m-1
! My fiddle makes cows dance! May I play on Sunday? Afterwards they give no milk for a day. | |
# villager:Raft Captain | ask | g-40 w11 | m-1
> yes 2 | w-3 | Some of the raft captain's logs swim better than they burn. The fire is quite insulted.
# villager:Candle Maker | ask | g-30 m3 | m-1
! It is so dark in the lanes at night! Will you buy my candles for every corner? | |
> no 2 | m-2 | Eleven people fell over the same bucket last night. The bucket asks for a candle.
# villager:Weaver | ask | w-9 | m-1
> yes 4 | g50 | The weaver's carpet has reached the next village. They paid for it, because it was there.
# villager:Goatherd | gift | b5 | m-1
> no 3 | w-4 | The goats have eaten half of your roof. They say that the north side is the best.
# villager:Pie Maker | tempt | b9 | m-1
> yes 2 | m-9 b-4 | The pie maker's ants have moved into the king's bed. All nine thousand like it soft.
# villager:Potter | trap | g20 | m-1
! My pots are so round that they roll away! May I sell them at the top of your long, steep stairs? | |
> yes 1 | m-4 g-10 | The potter's pots rolled down the stairs. They took two guards and the soup along.
# villager:Beaver Keeper | ask | b-8 w11 | b-4
! My beavers cut too much wood! Take it for a basket of apples, or they will build a dam by your field. | They bow. Please clap, or they will do it again. |
> no 3 | m2 | The beavers made a lake out of your turnip field. The ducks have sent a song of thanks.
# villager:Clockmaker | trap | g-30 m1 | m-1
> yes 2 | g-40 | The new clock says that it is last week. The tax man has paid last week's taxes back.
# villager:Sheep Barber | ask | g-40 | b-3
! I gave the sheep a haircut, and now they are cold! Will you pay for some little coats? | |
> yes 4 | g40 | The sheep love their coats. They queue for the next haircut, and the wool sells well.
# villager:Ladder Maker | gift | w9 | m-1
> yes 3 | m1 | The ladder maker got his ladder out at last. The door is fine. The house was in the way.
`);

// ---- two people quarrel: yes is the left one, no the right one. After that the loser comes alone (f), and some make peace (r)
COURT_TEXTS.push(`
# special:quarrel:q:tree-shadow | both | b4 m-1 | w6 m-1
> yes 3 | b2 | Farmer Gus waters his shade every morning. It has not grown yet, but the turnips have.
> no 2 | g20 | Hazel takes a toll for the shade of her oak. A sleeping bishop had to pay for four hours.
# special:quarrel:f:tree-shadow:left | ask | g-40 b8 | m-1
> yes 3 | m1 | The turnips of Farmer Gus can swim now. The fish are proud of them.
# special:quarrel:f:tree-shadow:right | tempt | g40 w-2 | w2 m-1
> yes 2 | m-9 | Grandma paid Hazel for ten minutes of sun beside the oak. Then it rained.
# special:quarrel:r:tree-shadow | both | b-8 m3 | b3 m-1
> yes 2 | p1 | A man came to the Noon Picnic for one pie. Now he is building a house next to it.
# special:quarrel:q:last-note | both | m3 g-20 | g40 m-2
> yes 2 | g-10 | Robin's quiet song makes everybody sleep. Sadly, the night guard heard it, too.
> no 2 | m-1 | Pompadello's last note is still flying around the hills. It came back at breakfast.
# special:quarrel:f:last-note:left | ask | g-30 m2 | m-1
> yes 2 | m1 | Robin's silent song is a hit. The whole town hums it, and nobody can hear it.
# special:quarrel:f:last-note:right | both | g20 m-2 | m2 g-10
> yes 2 | b5 | Pompadello's horn wakes the bakers before the birds. They are cross, but the bread is early.
# special:quarrel:r:last-note | tempt | g40 m1 | g10 m-1
> yes 3 | m-12 | The song without an end has reached verse nine hundred. The gate guard sings it in his sleep.
# special:quarrel:q:slow-race | both | m2 b-2 | g30 m-1
> yes 4 | g-10 | Solomon taught your guards to be patient. They are going to catch the thief in spring.
> no 3 | m1 | Sheldon the snail got a statue. It has not moved yet, but it is catching up with him.
# special:quarrel:f:slow-race:left | ask | w-7 m2 | m-1
> yes 5 | g20 | Solomon stands before his first hurdle. People pay to see whether he will jump.
# special:quarrel:f:slow-race:right | risk | g-20 | m-1
> yes 2 60% | g40 m1 | Sheldon raced a leaf with his little sail. He won the prize and shares it with you.
> yes 2 40% | m-2 | The wind blew Sheldon into the royal salad. The king saw him just in time.
# special:quarrel:r:slow-race | both | w-4 m3 | g10 m-1
> yes 4 | m-1 | The Slow Post has not lost one letter. It has not reached the castle gate yet, either.
# special:quarrel:q:echo | both | w4 m-1 | g30 p-1
> yes 2 | m1 | Conrad's jar talks in the night. He put a sock on it, and now the sock says good night.
> no 3 | g20 | Conrad's echo has opened a stall. You pay once and you get everything twice. Twice.
# special:quarrel:f:echo:left | ask | g-40 m3 | m-1
> yes 3 | m1 | Conrad shouted hello to the hills. His new choir answered, and then it asked for lunch.
# special:quarrel:f:echo:right | risk | g10 | w2 m-1
> yes 2 50% | b9 | The echo told the baker to bake. Then it told him again. There is bread in every bed.
> yes 2 50% | g-40 | The echo repeated one order to the tailor all day. The king has two hundred red trousers now.
# special:quarrel:r:echo | both | g20 m-1 | m1 g-10
> yes 2 | m1 | Conrad and his echo were a hit. The hills shouted for more, and then for more.
# special:quarrel:q:horse-costume | both | g20 m-1 | w7 m-1
> yes 3 | m1 | Jingle told jokes from the horse's head all day. The back half did not laugh once.
> no 3 | w-3 | Hector trotted through the parade. Then he trotted through the wall behind the parade.
# special:quarrel:f:horse-costume:left | both | m3 b-7 | g10 m-1
> yes 2 | g10 | Jingle's kick-dance knocked off eleven hats. The hat maker has sent the king flowers.
# special:quarrel:f:horse-costume:right | ask | g-30 m2 | m-1
> yes 3 | m1 | The parade horse has a face at both ends. A boy gave the wrong one a carrot, and it said thanks.
# special:quarrel:r:horse-costume | both | g40 w-3 | m1 g-10
> yes 2 | m-1 | The horse with two heads led the fair both ways at once. The trousers did not survive.
# special:quarrel:q:goose-bread | both | b5 m-2 | m3 b-3
> yes 2 | m1 | Gregory the goose sits on a cannonball now. He says that this egg is only a little late.
> no 3 | g20 | The pie has not hatched yet. Gregory the goose is selling tickets for tomorrow.
# special:quarrel:f:goose-bread:left | ask | g-40 w7 | m-1
> yes 4 | g10 | A thief stole one of Poppy's stone pies. He came back and paid for a soft one.
# special:quarrel:f:goose-bread:right | gift | g20 m1 | m-2
> yes 3 | m1 | The wooden bowl has not hatched yet. Gregory the goose has knitted a small hat for it.
# special:quarrel:r:goose-bread | ask | b-8 m1 | m-2
> yes 4 | b7 | Nobody steals from the Goose Bakery any more. Two of the old thieves now knead the bread.
# special:quarrel:q:puddle-moon | both | g20 m-1 | m3 g-20
> yes 2 | m1 | Celeste put a fence around the moon in the puddle. At six the moon climbed over it.
> no 3 | m-1 | The frogs sang until two in the night. The song has forty verses, and all of them are Ribbit.
# special:quarrel:f:puddle-moon:left | ask | g-40 m2 | m-1
> yes 3 | g20 | A sailor paid to look into the king's pocket moon. He asked where the fish were.
# special:quarrel:f:puddle-moon:right | both | g30 m-2 | b2 m-1
> yes 2 | m1 | The frog's royal bath is open. Do not use the green soap. It is his cousin.
# special:quarrel:q:roof-chimney | both | w7 m-1 | b7 m-2
> yes 3 | b-3 | Nobody crows in the chimneys now. The bakers slept until noon, and breakfast was a turnip.
> no 2 | m1 | The rooster crows so loudly that the soot jumps out by itself. Ashby has a day off.
# special:quarrel:f:roof-chimney:left | ask | g-30 m1 | m-1
> yes 3 | w5 | The castle chimneys stay warm in their earmuffs. The fires need only half of the wood.
# special:quarrel:f:roof-chimney:right | both | w-4 g30 | m1 b-2
> yes 4 | m-1 | The rooster's barrel rolled down the hill at five. It woke three villages, one by one.
# special:quarrel:q:cheese-mouse | both | g30 m-2 | m3 b-4
> yes 3 | g10 | Crumb the mouse left Greta's cellar with twelve tiny suitcases. He paid the rent in full.
> no 3 | g20 | Mice from three kingdoms came to eat Greta's holes. They had to buy the cheese around them.
# special:quarrel:f:cheese-mouse:left | ask | g-30 b7 | m-1
# special:quarrel:f:cheese-mouse:right | ask | g-30 m2 | m-1
> yes 3 | m1 | The king lost a button in the cheese museum. It is now on show as Hole Number Nine.
# special:quarrel:q:hat-nest | both | g30 m-1 | w6 g-10
> yes 3 | g10 | Hattie's hat still smells of owl. The nobles love it and want theirs with extra owl.
> no 4 | m1 | Professor Hoot lends books from the velvet hat. Please wipe your feet on the brim.
# special:quarrel:f:hat-nest:left | ask | w-7 g40 | m-1
> yes 3 | m1 | A robin moved into the king's birdhouse hat. He may not sneeze until the eggs have hatched.
# special:quarrel:f:hat-nest:right | ask | w-5 m1 | m-1
> yes 4 | g20 | Professor Hoot reads to the children in his tea chest. In every story the mouse loses.
# special:quarrel:q:bridge-goat | both | w6 m-1 | g30 w-3
> yes 3 | w-2 | Nibbles tried Ben's bridge with turnip juice on it. He asked for a little more salt.
> no 3 | m1 | Grandma jumped over the gap in the goat's bridge. She holds the record and wants a medal.
# special:quarrel:f:bridge-goat:left | ask | g-40 | m-1
> yes 4 | g40 | Carts from two villages use Ben's stone bridge now. The goat stands there and takes the toll.
# special:quarrel:f:bridge-goat:right | ask | g-40 w6 | m-1
> yes 3 | m1 | The goat's stool has only three legs left. Nibbles says that the fourth was the best.
# special:quarrel:q:spell-soup | both | b5 m-1 | g40 m-1
> yes 3 | m1 | One bowl of Rufus's stew is still up under the roof. It comes down to look at dinner.
> no 2 | g-10 | Some of the witch's gold is invisible. The tax man found it with his toe.
# special:quarrel:f:spell-soup:left | ask | g-20 b5 m1 | m-1
> yes 2 | b-2 | Two of the floating loaves left through the window. They went south with the geese.
# special:quarrel:f:spell-soup:right | tempt | g40 | m-1
> yes 2 | g-80 m-6 | The judge drank the witch's laughing tonic. He let every thief go, and they laughed, too.
# special:quarrel:q:bell-nap | both | w4 m-1 | m3 g-20
> yes 3 | m1 | Baron Whiskers sleeps in the soup pot now. He says that it rings much less.
> no 2 | b-3 | The cat slept until three, so noon was at three. The town had lunch twice to be safe.
# special:quarrel:f:bell-nap:left | ask | g-30 | m-1
> yes 3 | w6 | The woodcutters hear Alfred's new pan in the deep forest. They come running with all their wood.
# special:quarrel:f:bell-nap:right | gift | m2 | m-1
> yes 4 | m1 | Baron Whiskers paid with a second wool mouse. The king knows the wool. It was his sock.
# special:quarrel:q:bent-coin | both | g30 m-2 | m3 g-20
> yes 3 | g10 | Marla now bites every coin herself. She has found two false ones and one biscuit.
> no 3 | g-20 | The whole town bites its coins now. The man who pulls teeth has sent the king a cake.
# special:quarrel:f:bent-coin:left | tempt | g40 b-2 | b2 m-1
> yes 3 | g-80 m-6 | Half the town paid its taxes in Marla's gold biscuits. The mice ate the treasury.
# special:quarrel:f:bent-coin:right | ask | w-7 g40 | m-1
> yes 2 | m1 | Every cloak in town has a wooden fox as a button. At night the foxes count the hens.
# special:quarrel:q:hollow-log | both | w9 m-2 | g40 w-3
> yes 4 | m-1 | Filbert the squirrel has counted his nuts again. One is missing, and he looks at the king.
> no 3 | m1 | Filbert's bank in the log pays one acorn a year. People queue around the oak to join.
# special:quarrel:f:hollow-log:left | ask | b-7 w8 | m-1
# special:quarrel:f:hollow-log:right | ask | w-6 | m-1
> yes 3 | g40 | A robber broke into Filbert's acorn bank. He got a nut, and left his purse in the panic.
# special:quarrel:q:visor-portrait | both | g30 m-1 | m3 g-20
> yes 3 | m1 | Sir Cedric stands beside his portrait all day and points. It is me, he says. Look closer.
> no 4 | g-10 | Paloma used up all the pink in the land for Sir Cedric's chin. The ears are still to come.
# special:quarrel:f:visor-portrait:left | ask | g-40 m2 | m-1
> yes 3 | g20 | Guests pay to see Sir Cedric's left cheek by the stairs. They ask where the rest of him is.
# special:quarrel:f:visor-portrait:right | both | m2 g-10 | g10 m-1
> yes 2 | w-3 | All the guards were looking into Sir Cedric's shiny helmet. Somebody has stolen the gate.
`);

// ---- letters and visits of the four neighbours
COURT_TEXTS.push(`
# special:letter:hills-l-0 | ask | b-9 w8 | m-1
! King Duncan moved his castle because a sheep sneezed. May his hungry movers swap logs for your bread? | |
> yes 3 | m1 | King Duncan's castle is three hills away now. The sheep that sneezed has its own tower.
# special:letter:hills-l-1 | both | g-30 w6 m1 | m-1
> no 2 | m2 w-3 | King Duncan's castle slid past the window. He waved, and took your fence along.
# special:letter:hills-l-2 | both | p-2 w7 | m-1
! King Duncan's kitchen landed on another hill! May some of your folk go and pass the soup? He pays in logs. | |
> no 2 | b4 | King Duncan's soup never got over the hill. He sent you the pot, with a sad note in it.
# special:letter:hills-l-3 | ask | b-8 w8 | m-1
> yes 3 | m1 | The hill sheep liked your bread. One of them has opened an inn and wears the apron.
# special:letter:hills-l-4 | risk | g-30 | m-1
! | Around the tower, and around again! I do hope that I can tie knots. |
> yes 3 65% | w9 m1 | King Duncan's tower stands still on your good rope. He sent you the wheels as firewood.
> yes 3 35% | w-3 m-2 | King Duncan tied his tower to your gate. This morning both of them were gone.
# special:letter:hills-l-5 | both | w-6 g30 m1 | m-1
> no 2 | b3 | King Duncan waves to you with a soup ladle every noon. Today some of the soup arrived.
# special:letter:hills-l-6 | tempt | w9 b-4 | m-1
! A big, hungry hill-goose sits on our roof! We give you logs for biscuits. Then she may follow the biscuits. | |
> yes 3 | b-12 | The hill-goose found out where the biscuits come from. She lives in your pantry now.
# special:letter:hills-l-7 | both | b-8 m2 w3 | b2 m-1
> yes 2 | p1 | One of the hill folk missed the way home on purpose. He has brought his bagpipes.
# special:letter:hills-l-8 | both | w-6 g40 | m-1
> no 3 | m2 | King Duncan jumps over the puddle at his door every morning. Your people go and clap.
# special:letter:hills-end-good | ask | b-12 w7 g20 m2 | m-2
# special:letter:hills-end-cross | gift | w5 b4 | m-2
! King Duncan rolled away in a huff, but in a circle. He is back, and he has peace cake. Will you have some? | |
# special:letter:hills-visit-0 | both | w9 m-1 | m1 b-2
> yes 2 | g-20 | King Duncan's castle has left your lawn. The lawn went with it.
# special:letter:hills-visit-1 | ask | b-8 g40 | m-1
> yes 3 | m1 | The sheep's carpet in the hall has begun to grow. It needs a haircut before Friday.
# special:letter:isle-l-0 | tempt | g40 | m-1
> yes 2 | m-7 b-6 | There is no wind since Queen Soraya bottled it. The miller has to blow by himself.
# special:letter:isle-l-1 | ask | w-7 g40 | m-1
# special:letter:isle-l-2 | risk | b-2 | m-1
! | I hold the bucket, and you run. It is over there! No, there! |
> yes 2 60% | g50 | The Tuesday fog is back in its jar. Queen Soraya paid by weight, and the fog was wet.
> yes 2 40% | m-3 | The Tuesday fog got into the castle. The king talked to a broom for an hour.
# special:letter:isle-l-3 | both | b-7 g50 | m-1
> no 2 | m2 | The isle's polite thunder came to town by itself. It said boom, excuse me, and wiped its feet.
# special:letter:isle-l-4 | both | p-2 g40 | m-1
> no 3 | b4 | Queen Soraya rules from a floating chair and likes it. She fishes there, and sent you some.
# special:letter:isle-l-5 | ask | w-6 g50 | m-1
> yes 3 | m-1 | Saucer-sailing has reached your own kitchen. The cook is a captain, and tea is not allowed.
# special:letter:isle-l-6 | tempt | g60 b-4 | m-1
> yes 3 | g-80 m-6 | The glowing gold from the isle has turned green. It smells of pickles, and no shop takes it.
# special:letter:isle-l-7 | both | w-7 g50 | m-2
> no 3 | w5 | The jealous wind took the roof off the isle's lighthouse. It landed in your yard, in one piece.
# special:letter:isle-l-8 | ask | b-9 m2 | m-1
> yes 4 | g30 | Your laugh sits in Queen Soraya's jar. Sailors pay a coin to hear the snort at the end.
# special:letter:isle-end-good | gift | g50 m3 | m-2
# special:letter:isle-end-cross | both | g40 m-2 | m2 g-10
# special:letter:isle-visit-0 | tempt | g50 | m-1
! Your courtyard has rare Thursday sunlight! May I bottle it for gold? I will leave you a little. Perhaps. | |
> yes 2 | m-12 | Thursday was completely dark. Queen Soraya has the sun on a shelf and says thank you.
# special:letter:isle-visit-1 | ask | w-8 g40 | m-1
> yes 4 | m1 | Queen Soraya rules from her treehouse now. Her ministers need a password and a biscuit.
# special:letter:snow-l-0 | both | p3 m-3 | m2 p-1
! King Hugo (he is six) wants everybody in bed at seven, your people, too. Will you sign his treaty? | |
> yes 2 | b4 | The whole town goes to bed at seven now. Nobody eats at night, and the owl is very lonely.
# special:letter:snow-l-1 | ask | b-9 p3 | m-1
> yes 3 | m1 | The snow-folk cut your grass with nail scissors. Every blade has a number now.
# special:letter:snow-l-2 | ask | w-9 p3 | m-1
> yes 4 | g20 | The tidy snow-folk swept under your throne. They found coins, a key and a sleeping page.
# special:letter:snow-l-3 | both | g-40 p3 m-1 | m2 p-1
! Somebody threw a snowball without Form B! Will you pay for a whistle, and forbid it here as well? | |
> yes 2 | m2 | Every snowball needs a form now. The children found out that the forms fly very well, too.
# special:letter:snow-l-4 | both | b-7 p3 m-1 | b2 m-1
> yes 3 | g20 | King Hugo's inspectors found a mitten with two thumbs. The knitter paid the fine and waved.
# special:letter:snow-l-5 | ask | w-7 g40 | m-1
> yes 3 | m1 | King Hugo tried the new grips on his throne. He sneezed twice and did not move an inch.
# special:letter:snow-l-6 | both | b-9 p4 | b2 m-1
> yes 2 | m1 | King Hugo's folk danced here until eight. They say it was the wildest night of their lives.
# special:letter:snow-l-7 | ask | g-40 m1 | m-2
> yes 4 | g30 | Sir Fluff the teddy bear has a crown again. He signed a trade with you, with his whole paw.
# special:letter:snow-l-8 | ask | b-9 p2 m1 | m-1
> yes 4 | g20 | Chapter Ten of King Hugo's rulebook is about you. It has one rule and four drawings.
# special:letter:snow-end-good | ask | p4 m2 b-10 | m-1
# special:letter:snow-end-cross | both | m-2 p3 g10 | m1 g-10
# special:letter:snow-visit-0 | ask | b-8 p3 | m-2
> yes 2 | m1 | King Hugo gave your hall four stars and one red mark. The red mark is for the cat.
# special:letter:snow-visit-1 | both | w-5 g40 | m-1
> no 2 | w5 | King Hugo stopped his sled in a snowdrift. He walked home and left you the pieces.
# special:letter:marsh-l-0 | ask | g-30 b7 | m-1
# special:letter:marsh-l-1 | tempt | w-3 b7 | m-1
! Queen Sybil says YES to your next question, whatever it is! She also sells cakes for planks. Deal? | |
> yes 2 | g-80 | The king asked whether anybody needs gold. Queen Sybil had already said yes.
# special:letter:marsh-l-2 | ask | g-40 b8 | m-1
> yes 2 | m1 | A frog brought the king a letter from tomorrow. It says: do not sit on the blue chair.
# special:letter:marsh-l-3 | ask | w-4 b7 | m-1
> yes 4 | m-1 | It was Thursday, and Queen Sybil stepped on the king's toe. She is never wrong.
# special:letter:marsh-l-4 | risk | g-20 | m-1
! Our post-frog can bring you sweet reed-buns, paid today! He is a good frog. He is also a hungry frog. | He hops off at once! Why is he licking his lips? |
> yes 2 60% | b10 m1 | The reed-buns from the marsh are very fresh. They will be baked next week.
> yes 2 40% | m-2 | The post-frog arrived without the reed-buns. He was round, and he was sorry.
# special:letter:marsh-l-5 | ask | w-8 b5 g20 | m-1
> yes 2 | m1 | The king put on Queen Sybil's socks at noon. At one o clock it began to rain.
# special:letter:marsh-l-6 | both | p-2 b7 | m-1
> no 3 | g20 | Nobody helped the frogs with the mail. You got a purse that was meant for next year.
# special:letter:marsh-l-7 | both | g-30 b8 | m-1
> no 2 | m2 | Queen Sybil's court climbed yesterday's stairs. They came to visit you, but one day too early.
# special:letter:marsh-l-8 | ask | w-8 b8 | m-1
> yes 3 | m1 | You had a picnic with the marsh. Queen Sybil brought umbrellas, so of course it rained.
# special:letter:marsh-end-good | gift | b10 g20 | m-2
# special:letter:marsh-end-cross | gift | b7 m1 | m-1
! Queen Sybil wrote a peace note before our little feud began! Will you share her warm frog-buns? | |
# special:letter:marsh-visit-0 | ask | g-40 b8 | m-1
> no 1 | b-3 | At three o clock the king was so hungry that he ate for two. Queen Sybil had said so.
# special:letter:marsh-visit-1 | both | w-5 g40 | m-1
> no 4 | m2 | Queen Sybil's porch fell down on Friday at noon. She had sold tickets on Monday.
`);

// ---- secret guests: they come once, for something odd that the king has done, and they bring more than they take
COURT_TEXTS.push(`
# special:secret:nope-collector:0 | gift | g40 m1 | m1
> yes 3 | m1 | The king's tenth no hangs in a museum. People ask if they may touch it. It says no.
# special:secret:nope-collector:1 | gift | w7 m1 | g20
> yes 2 | m1 | Baroness Naught said yes to a cake, a cat and a boat. Now she cannot stop.
# special:secret:yes-chorus:0 | gift | p2 m1 | b3
# special:secret:yes-chorus:1 | both | m3 w-2 | g20 m-1
> yes 3 | m-1 | The singing bushes know only one song. They begin it again every morning at four.
# special:secret:bored-shadow:0 | both | g30 m-1 | w3 m-1
> yes 2 | m1 | The king's shadow came home late. It has sand in its shoes and will not say why.
# special:secret:bored-shadow:1 | risk | m2 | w3 m-1
> yes 3 60% | g40 | The king's shadow gave the Tuesday speech. It was short and dark, and people threw coins.
> yes 3 40% | g-30 m-2 | The shadow ruled on Tuesday. It ordered night at noon, and all the shops had to close.
# special:secret:seventy-seven:0 | gift | g40 m1 | g10
# special:secret:loyal-seat:0 | gift | g30 m1 | w3
> yes 4 | m1 | The dent in the king's cushion has been measured. It has the shape of a duck.
# special:secret:loyal-seat:1 | gift | m2 w3 | g10
# special:secret:fidget-seat:0 | both | w6 m-1 | g20 m-1
> yes 2 | m1 | The floor by the throne has a spring now. Guests bow, and then they fly a little.
# special:secret:empty-pockets:0 | gift | g40 b5 w5 | w4 b3
# special:secret:empty-pockets:1 | both | g30 m1 b-3 | w3 m-1
> yes 3 | g-10 | Mote snores in the corner of the vault. Ten coins have moved out, because of the noise.
# special:secret:hundred-loaves:0 | ask | b-7 g60 | m-1
> yes 2 | m1 | Saffron made a crown out of your loaves. A duke wore it for an hour, and then he ate it.
# special:secret:two-boots:0 | gift | w6 g20 | b3
> yes 2 | m1 | Soleman danced on the pier in his old boots. At midnight the moon asked for a slow dance.
# special:secret:two-boots:1 | risk | b-2 | b2
> yes 2 70% | g60 | Soleman's sea chest was full of gold and one angry crab. Soleman got the crab.
> yes 2 30% | m-2 | Soleman's sea chest was full of wet left socks. He is very happy with his half.
# special:secret:midnight-guest:0 | gift | g30 m2 | m1
# special:secret:grand-tour:0 | both | w8 | g20 m-1
> yes 3 | m-2 | All of the king's secret paths are on the new map. Forty people sat at his secret pond.
# special:secret:hundredth-guest:0 | gift | g40 m3 | g20 m1
`);

// ---- those who want to work at the court: they need their tools first, and then their wage every morning
COURT_TEXTS.push(`
# special:job:hire:cook | ask | w-9 | m-2
! Your Majesty, my soup makes ovens sing! Hire me as Cook? I need a new oven now, then one loaf a day. | |
> yes 3 | b8 | Nora's new oven sings in the morning. The bread comes out early to listen.
# special:job:story:cook:0 | ask | w-6 b-3 m4 | m-1
! May I bake a giant soup loaf like a crown for the whole market? It needs a lot of flour and a big fire. | |
# special:job:story:cook:1 | ask | b-8 g20 m3 | m-1
> yes 2 | b-2 | People still come for Nora's soup tasting. One man has tasted it nine times to be sure.
# special:job:hire:jester | ask | g-50 m2 | m-1
! Even a No is funnier with bells, Your Majesty! Hire me? One suit full of bells now, then one gold a day. | |
> yes 2 | m2 | Bibo told the king's statue a joke. The pigeons laughed so much that they fell off.
# special:job:story:jester:0 | ask | g-20 m3 | m-1
> yes 2 | m-1 | Bibo's new bell rang all night. He was dreaming, he says, and it was a funny dream.
# special:job:story:jester:1 | ask | g-30 m4 | m-2
> yes 2 | g-20 | Bibo's puppet king gave everybody a free day. Half the town believed him and stayed at home.
# special:job:hire:spy | ask | g-50 | m-1
! I see what guests hide in their pockets! Hire me as Spy? A black cloak now, then ten gold a day. | |
> yes 3 | g40 | Sora followed a man who was tiptoeing. He had all of your spoons and one of your socks.
# special:job:story:spy:0 | tempt | g60 w-2 | m-1
! Psst! A smuggler lost his gold purse on your roof. He will miss it. May I borrow a ladder and take it? | |
> yes 3 | g-80 m-6 | The smuggler came back at night for his purse. He took the ladder, too, and he waved.
# special:job:story:spy:1 | ask | g-30 b5 w4 | m-1
> yes 4 | b-3 | Something uses Sora's secret passage at night. It says good evening, and it likes cheese.
# special:job:hire:treasurer | ask | g-50 | m-1
! Idle coins should make little coins! Hire me as Treasurer? An iron chest now, then ten gold a day. | |
> yes 4 | g50 | Orson put the coins to bed in the new iron chest. This morning there were more of them.
# special:job:story:treasurer:0 | ask | w-8 g50 | g-20
# special:job:story:treasurer:1 | tempt | g60 | m2
! I found an old tax jar under the floor! The note on it says: Please give this back. Shall we keep it? | | Then I will look for the owners. I hope they can still sign.
> yes 3 | g-50 m-12 | Somebody told the town about the old tax jar. A long queue of grandchildren is at the gate.
# special:job:hire:gardener | ask | w-8 m1 | m-1
! My watering can never misses a sprout! Hire me as Gardener? A shed for my tools now, then one bread a day. | |
> yes 4 | b6 | Caleb the gardener tells the cabbages good news only. They have grown very big ears.
# special:job:story:gardener:0 | ask | g-30 b3 m1 | m-1
> yes 4 | b2 | Caleb's mint has climbed over the wall and in through the window. Now it is in the soup.
# special:job:story:gardener:1 | gift | b8 m1 | m-2
# special:job:hire:doctor | ask | g-50 m2 | m-2
! I count every sneeze and keep people well! Hire me as Doctor? A big box of bottles now, then ten gold a day. | |
> yes 3 | p2 | Doctor Selma's waiting room is full. Half of the people are well and only like her chairs.
# special:job:story:doctor:0 | ask | b-4 g-10 m3 | m-1
> no 3 | m-2 | The guard's cough has reached the other guards. They do it one after another, like a song.
# special:job:story:doctor:1 | ask | b-7 g30 m1 | m-1
# special:job:hire:herald | ask | g-50 m1 | m-1
! I know who walks up the hill before dawn! Hire me as Herald? A shiny trumpet now, then ten gold a day. | |
> yes 2 | g30 | Dorian blew his trumpet beside the tax box. People paid quickly, so that he would stop.
# special:job:story:herald:0 | ask | g-30 m1 | m-1
> yes 2 | g30 | A duke bowed to Dorian's silk tassels. He bowed so low that the coins fell out of his hat.
# special:job:story:herald:1 | both | g40 m-2 | m1 g-5
! May I announce your breakfast with my trumpet? Traders will come to look. The town will wake up at six. | |
# special:job:hire:apprentice | risk | w-8 | m-1
! I can turn old bread into wood, mostly! Hire me as Apprentice? A strong table now, then one gold a day. | |
> yes 3 65% | w13 m1 | Kip turned one old loaf into a cart full of wood. It still smells of raisins.
> yes 3 35% | m-2 b-2 | Kip turned his new table into bread. It was a good table, and it is bad bread.
# special:job:story:apprentice:0 | tempt | b8 | m-1
! Oops! The bucket in the well gives soup now, not water. May we share it in town? I can stop it. I think. | |
> yes 2 | m-12 | The whole well gives soup now. The town washed its shirts in it, and the dogs follow everyone.
# special:job:story:apprentice:1 | ask | g-30 w10 | m-1
> yes 3 | m-1 | One of Kip's mended planks sneezes purple sparks. The cat goes the long way round.
# special:job:hire:sleeper | ask | w-9 m2 | m-1
! Yawn... I nap so that you stay rested! Hire me as Royal Sleeper? A soft bed now, then one bread a day. | |
> yes 3 | m1 | Niels slept through a storm, two bells and his own birthday. He is the best in his job.
# special:job:story:sleeper:0 | ask | g-20 m2 | m-1
# special:job:story:sleeper:1 | ask | b-7 g40 w2 | m-1
! I dreamed of a shortcut to the pier and drew a map! Shall we clear it? The workers will need lunch. | |
# special:job:hire:goose | ask | w-8 | m-1
! My geese guard bread and fetch sticks! Hire me as Goose Trainer? A goose house now, then one bread a day. | |
> yes 3 | w5 b3 | Beryl's geese fetched forty sticks and a walking stick. The old man came with it.
# special:job:story:goose:0 | ask | w-7 g30 m1 | m-1
# special:job:story:goose:1 | gift | g30 m1 | m-1
> yes 3 | m1 | Beryl's lead goose saw her new ribbon in a puddle. Now she salutes the puddle.
`);

// ---- the scribe, the musicians and the builders. Most of them have other words when they ask again, so theirs stay as they are
COURT_TEXTS.push(`
# special:scribe:intro | ask | g-20 m2 | m-1
# special:scribe:after:upside-hats | tempt | g40 | m1
! Your people's coins fell out of their upside-down hats, Your Majesty! Shall I sweep them up for you? | |
> yes 2 | m-12 | People want the coins from their hats back. They stand at the gate and hold out the hats.
# special:scribe:after:goose-knights | ask | w-6 m2 | m-1
> yes 3 | m1 | Sir Honks-a-Lot guards the gate from his new perch. He lets in everybody who has bread.
# special:scribe:after:paper-crown | ask | g-20 m3 | m-1
> yes 2 | m-1 | It rained on the paper crowns. The colour came off, and half the town has blue ears.
# special:scribe:after:silly-hats | ask | g-30 m2 | m-1
> yes 2 | m1 | The new tea towels are very popular. People now wear them on their heads, over the cups.
# special:musician:knight | ask | g-20 m1 | m-1
> yes 3 | m1 | Sir Dunstan played his helmet so hard that it is stuck. He says that it sounds better now.
# special:musician:clock | ask | g-30 m1 | m-1
> yes 4 | m1 | Wilma's cuckoo sang ten o clock at eleven. Everybody was on time for once.
# special:musician:door | ask | w-4 m1 | m-1
> yes 3 | m1 | Somebody knocked at the door in the orchestra. It was Humbert. He wanted to go home.
# special:builder:square | ask | g-50 m2 | m-2
> yes 5 | p2 | A wagon got stuck in the puddle on the new square. The family liked it there and stayed.
# special:builder:market | ask | g-60 m1 | m-1
> yes 4 | g50 | Willa sold half an apple at the market, and then the other half. Now she can buy a pear.
# special:builder:garden | ask | g-50 m1 | m-1
> yes 5 | b8 | The first cabbages in Sorrel's garden are ready. Sorrel said goodbye to each of them.
# special:builder:stable | ask | w-10 g-10 m2 | m-2
> yes 4 | b5 | The cow in Jethro's new stable gives twice as much milk. The goose wants her own room.
# special:builder:cellar | ask | g-50 | m-1
> yes 3 | m3 | Digby knocked a song on the cellar floor. Something down there knocked the second verse.
# special:builder:studio | ask | g-40 w-3 m1 | m-1
> yes 4 | g40 | Ottilie sold her first face. It has three eyes, because she wanted to be sure.
# special:builder:music | ask | g-40 w-4 m2 | m-1
> yes 3 | m2 | Alfonso's orchestra has played its first note. Now they are resting before the second.
# special:builder:workshop | ask | g-40 w-5 | m-2
> yes 4 | w10 | Gulp the machine ate an old fence and gave back new planks. And one surprised hedgehog.
# special:builder:post | ask | g-40 w-4 | m-1
> yes 6 | g40 m1 | The snail post has brought its first letter to the king. It says: we are on our way.
`);
