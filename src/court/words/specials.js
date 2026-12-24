// What the answers cost with the people who come again and again, and with the special visitors. See court/weights.js for the rows.

// ---- the everyday people: honest and useful, and still nothing is for free
COURT_TEXTS.push(`
# everyday4 | ask | g-40 w11 | m-1
! My old ship is more hole than ship now, Your Majesty! Will you buy her planks for a bag of coins? | |
> yes 4 | m1 | The planks of Captain Jonas hum in the wind. It is a sea song, and the guards sing along.
> no 0 | g-20 | He filled her with tulips where she lay. The merchant ships cannot get past her.
# everyday5 | risk | b-3 | m-1
! I buried a treasure under your cabbages by mistake! May I dig all night, for three loaves? Then we share! | |
> yes 2 60% | g60 m1 | Scarlet found her treasure under the cabbages. She counted your half twice.
> yes 2 40% | m-3 | Scarlet dug all night and found one boot. The cook fell into three of the holes.
> no 2 50% | g15 | The cook pulled up a cabbage, and a gold coin came up with it. He is pulling up all the others now.
> no 2 50% | b-4 | The cabbage bed was dug up in the night. A note lies there: I was never here. Yours, Scarlet.
# everyday6 | gift | b6 m1 | m-2
> yes 2 | b3 | Auntie Plum left one more cake on the throne. The king found it by sitting down.
> no 2 | b-4 | Auntie Plum told three other kings that you are starving. They came to look, and stayed for supper.
# everyday7 | both | w10 m-3 | m2 b-3
! I lift trees to stay strong, and now I have too many! May I leave them on the children's meadow? | | Then I carry them home. And back. I will need a very big lunch.
> yes 3 | m1 | The children say that the log pile on their meadow is a castle. Hector is the dragon.
> no 0 | - | Hector had his very big lunch in your kitchen. The children have kept their meadow.
# everyday8 | ask | b-10 m2 | m-1
> yes 3 | g40 | Travellers smelled the king's cinnamon soup from the hill. They paid for two bowls each.
> no 0 | b-4 | At the door his pepper woke up. The cook sneezed, and the buns left the tray.
# everyday9 | ask | b-11 p3 | b-3 m-1
> yes 2 | m2 | Olaf's warriors washed the curtains, too. Now they want to know where you bought them.
# everyday10 | risk | b-3 | m-1
! I seek a quest, Your Majesty! Shall I fetch firewood? Pack me a lunch. I have never held an axe. | |
> yes 2 65% | w12 m1 | Sir Edgar came home with a cart of logs. He has knighted every single one.
> yes 2 35% | w-4 m-1 | Sir Edgar fought your fence for an hour. He thought it was the forest. The fence lost.
> no 0 | w4 | He drew his sword to polish it and hit a wardrobe. It is firewood now, after all.
# everyday11 | tempt | b10 | m-1
! My potion makes bread grow twice as big! One drop into your cellar? The hiccups go away. Mostly. | |
> yes 2 | m-12 b-3 | The town ate the witch's big bread. Now everybody has the hiccups, and they are purple.
> no 2 | g20 | The next town bought the witch's big bread. Now it comes here to buy bread without hiccups.
# everyday12 | ask | g-30 p2 | m-2
! For thirty coins I can pull a rabbit out of any hat, Your Majesty! May I try it with your crown? | |
> yes 3 | m1 | Luna's rabbit lives under the throne now. It bites every shoe that does not bow.
> no 0 | b-3 | She did come out, in the kitchen. Then she went back into the hat, with the carrots.
# everyday13 | both | b-7 m3 | b3 m-2
! I made snow sweet! I call it ice cream. May I have your cold cellar? The bread must move out. | |
> yes 3 | g10 | Marcel sold out by noon. The queue for ice cream went twice around the castle.
> no 0 | - | The bread kept its cold cellar and stayed fresh. The children look at a sweet puddle.
# everyday14 | both | p5 b-8 m-1 | b2 m-1
! A letter! Twenty families ask if you have bread and room for them. It would be tight. Shall I say yes? | |
# everyday15 | gift | b7 m1 | m-1
> no 0 | g-10 | Her guests heard that and left by the window. An empty inn pays no tax.
# everyday16 | ask | b-5 | m-1
! Something shiny is stuck in your chimney! May I look? The fire must go out, and five loaves will stay dough. | |
> yes 2 | g30 | Ashby came down the chimney with two gold buttons and a silver spoon. Up there, it still claps.
> no 0 | b-4 | The smoke laughed, turned round and came out in the kitchen. The rolls are black.
# everyday17 | risk | g-20 | m-1
! I invented a machine that butters toast from across the room! May I test it here? The butter is twenty coins. | |
> yes 2 55% | b9 m1 | Ada's machine buttered forty slices in a minute. The last slice was a hat.
> yes 2 45% | m-3 | Ada's machine buttered the ceiling. It drips on everybody who bows.
> no 0 | g-8 | At the door the machine went off by itself. The butter hit a guard in his new coat.
# everyday18 | tempt | g50 | m-1
! I ran away from a very boring ball! May I hide in your garden? I pay well. The Duke is right behind me. | |
> yes 1 | m-12 | Duke Mumble came to look for his princess. He gave a speech, and it had nine parts.
> no 2 | g25 | Duke Mumble got his dance with the princess. He sent you a purse, and a thank-you letter in nine parts.
# everyday19 | gift | b7 | m-1
> yes 2 | m1 | One of Nemo's fish still winks. Nobody dares to cook it, so now its name is Gerald.
> no 0 | b-3 | The fish are very grateful. They sit under your pier now and wait for breakfast.
# everyday20 | ask | g-30 m2 | m-3
! The whole village has the hiccups! May I scare everybody, one by one? A good fright costs thirty coins. | |
> yes 2 | m1 | The hiccups are gone. Amara's BOO was so good that a ghost has asked her for lessons.
> no 0 | b-4 | Behind the door the baker said hic. A whole tray of bread jumped off his table.
# everyday21 | ask | g-30 b5 | m-1
> no 3 | b-4 | The mice held a ball in your pantry. Mice from two other kingdoms were invited.
# everyday22 | ask | g-40 m1 | m-1
! The royal library has one book, and it is about ducks. May I buy a few more for forty coins? | |
> yes 5 | p2 | A family moved here because of Oswin's new books. They still like the duck book best.
> no 0 | b4 | Then he read chapter nine aloud to the ducks. It is about eggs. They listened well.
# everyday0 | ask | w-9 g50 | m-1
! Fine timber sells well by the sea. A pile of your logs for my shiny coins, my friend? | |
> no 0 | g-12 | She took her shiny coins to the next town, and her market toll went along.
# everyday1 | both | b-12 p3 m1 | b3 m-2
> yes 3 | g20 | A traveller left a coin in his empty soup bowl. And a note for Rufus: more salt.
> no 0 | - | All the rolls are back in the cellar. The travellers at the gate can still smell them.
# everyday2 | both | w7 m-2 | m2
! The storm knocked over some old trees, and now the children climb on them. Shall I bring you the logs? | |
> yes 2 | m1 | The owl from Hazel's storm tree lives in the king's hat box now. Please knock first.
> no 3 | b-4 | The beetles from the fallen trees have found your pantry. They told their mothers.
# everyday3 | both | p3 b-8 | b3 m-2
> no 0 | - | The bread for their road stayed in the cellar. Three families waved for a long time.
# villager:Cobbler | ask | g-30 m1 | m-1
! Your guards walk on tiptoe, there are holes in their boots! Shall I mend them for thirty coins? | |
> no 3 | g-20 | The guards tiptoed past a thief in their broken boots. He wished them a good evening.
# villager:Traveller | ask | p3 b-8 | m-2
! My family has walked for nine days. Is there a place for us here, and a few loaves to begin with? | |
> yes 4 | m1 | Grandpa from the long road sits by the well all day. He already knows everything better.
> no 0 | b-4 | First Grandpa told your baker how one bakes. The bread is as flat as a hat now.
# villager:Woodcarver | ask | w-7 | m-1
> yes 3 | g40 | The little wooden kings are sold out. The one with the big nose went first.
> no 3 | g12 | The woodcarver's little soap kings sell very well, tax and all. After every bath people need a new one.
# villager:Barrel Maker | ask | w-9 p3 | m-1
> yes 4 | m1 | The twins have a barrel each now. They roll to school, and they are never late.
> no 0 | b-5 | They quarrelled at once. The barrel rolled down the hill and into the bakery.
# villager:Fiddler | both | m3 b-5 | b2 m-1
! My fiddle makes cows dance! May I play on Sunday? They give no milk that day, so bring a few loaves instead. | |
> no 0 | - | The cows stood still and gave their milk. One of them tapped a sad little foot.
# villager:Raft Captain | ask | g-40 w11 | m-1
! I floated down the river on a pile of good logs. Do you want to buy them for forty coins? | |
> yes 2 | w-3 | Some of the raft captain's logs swim better than they burn. The fire is quite insulted.
> no 0 | w-5 | He floated on, and a part of your pier floated with him. The knot was very good.
# villager:Candle Maker | ask | g-30 m3 | m-1
! It is so dark in the lanes at night! Will you buy my candles for every corner? Thirty coins, and no more bumps. | |
> no 2 | m-2 | Eleven people fell over the same bucket last night. The bucket asks for a candle.
# villager:Weaver | ask | w-9 | m-1
! My carpet is so long that it goes down the hill! May I build a bigger loom in your hall, from nine logs? | |
> yes 4 | g50 | The weaver's carpet has reached the next village. They paid for it, because it was there.
> no 0 | g-12 | It was rolled out and measured. Half the merchants lay down on it, and they snore.
# villager:Goatherd | gift | b5 | m-1
> no 3 | w-4 | The goats have eaten half of your roof. They say that the north side is the best.
# villager:Pie Maker | tempt | b9 | m-1
> yes 2 | m-9 b-4 | The pie maker's ants have moved into the king's bed. All nine thousand like it soft.
> no 0 | b-2 | They left in one long line. Every ant carried a crumb, and it was one of yours.
# villager:Potter | trap | g20 | m-1
! My pots are so round that they roll away! May I sell them at the top of your long, steep stairs? | |
> yes 1 | m-4 g-10 | The potter's pots rolled down the stairs. They took two guards and the soup along.
> no 0 | g10 | They rolled home through the market. Who caught one paid for it, and the toll, too.
# villager:Beaver Keeper | ask | b-8 w11 | b-4
! My beavers cut too much wood! Take it for a few loaves and apples, or they will build a dam by your field. | They bow. Please clap, or they will do it again. |
> no 3 | m2 | The beavers made a lake out of your turnip field. The ducks have sent a song of thanks.
> no 0 | - | The beavers began at once. The first turnips have already floated past the window.
# villager:Clockmaker | trap | g-30 m1 | m-1
> yes 2 | g-40 | The new clock says that it is last week. The tax man has paid last week's taxes back.
> no 2 | g15 | The clock that runs backwards hangs in the toll house. A merchant has paid last week's toll again.
# villager:Sheep Barber | ask | g-40 | b-3
! I gave the sheep a haircut, and now they are cold! Will you pay for some little coats? | |
> yes 4 | g40 | The sheep love their coats. They queue for the next haircut, and the wool sells well.
> no 0 | - | The cold sheep ran through your vegetable garden to keep warm. They ran it twice.
# villager:Ladder Maker | gift | w9 | m-1
> yes 3 | m1 | The ladder maker got his ladder out at last. The door is fine. The house was in the way.
> no 0 | w-3 | He measured your door, called it perfect, and took a few boards of it with him.
`);

// ---- two people quarrel: yes is the left one, no the right one. After that the loser comes alone (f), and some make peace (r)
COURT_TEXTS.push(`
# special:quarrel:q:tree-shadow | both | b4 m-1 | w6 m-1
> yes 3 | b2 | Farmer Gus waters his shade every morning. It has not grown yet, but the turnips have.
> no 2 | g20 | Hazel takes a toll for the shade of her oak. A sleeping bishop had to pay for four hours.
# special:quarrel:f:tree-shadow:left | ask | g-40 b8 | m-1
! I dug a hole to keep my own shade, Your Majesty. Now it is a pond. Buy the fish in it for forty coins? | |
> yes 3 | m1 | The turnips of Farmer Gus can swim now. The fish are proud of them.
> no 0 | b-4 | Gus filled up the hole. He used the turnip field for it, so now there are no turnips.
# special:quarrel:f:tree-shadow:right | tempt | g40 w-2 | w2 m-1
> yes 2 | m-9 | Grandma paid Hazel for ten minutes of sun beside the oak. Then it rained.
# special:quarrel:r:tree-shadow | both | b-8 m3 | b3 m-1
> yes 2 | p1 | A man came to the Noon Picnic for one pie. Now he is building a house next to it.
# special:quarrel:q:last-note | both | m3 g-20 | g40 m-2
> yes 2 | g-10 | Robin's quiet song makes everybody sleep. Sadly, the night guard heard it, too.
> no 2 | m-1 | Pompadello's last note is still flying around the hills. It came back at breakfast.
# special:quarrel:f:last-note:left | ask | g-30 m2 | m-1
! I wrote a completely silent song for revenge. May I play it now, for thirty coins? The pauses are free. | |
> yes 2 | m1 | Robin's silent song is a hit. The whole town hums it, and nobody can hear it.
> no 0 | g-10 | He plays it at the gate now. Everybody tiptoes past him, and past the toll box, too.
# special:quarrel:f:last-note:right | both | g20 m-2 | m2 g-10
> yes 2 | b5 | Pompadello's horn wakes the bakers before the birds. They are cross, but the bread is early.
# special:quarrel:r:last-note | tempt | g40 m1 | g10 m-1
> yes 3 | m-12 | The song without an end has reached verse nine hundred. The gate guard sings it in his sleep.
# special:quarrel:q:slow-race | both | m2 b-2 | g30 m-1
> yes 4 | g-10 | Solomon taught your guards to be patient. They are going to catch the thief in spring.
> no 3 | m1 | Sheldon the snail got a statue. It has not moved yet, but it is catching up with him.
# special:quarrel:f:slow-race:left | ask | w-7 m2 | m-1
> yes 5 | g20 | Solomon stands before his first hurdle. People pay to see whether he will jump.
> no 0 | w-4 | Solomon is leaving already. The wood cart behind him will get past on Friday.
# special:quarrel:f:slow-race:right | risk | g-20 | m-1
! I glued a tiny sail to my shell for speed, Your Majesty! May I race the breeze? The starting fee is twenty coins. | |
> yes 2 60% | g40 m1 | Sheldon raced a leaf with his little sail. He won the prize and shares it with you.
> yes 2 40% | m-2 | The wind blew Sheldon into the royal salad. The king saw him just in time.
> no 3 | b-3 | Sheldon told the other snails about your crisp cabbage. They set off at once, and today they arrived.
# special:quarrel:r:slow-race | both | w-4 m3 | g10 m-1
> yes 4 | m-1 | The Slow Post has not lost one letter. It has not reached the castle gate yet, either.
# special:quarrel:q:echo | both | w4 m-1 | g30 p-1
> yes 2 | m1 | Conrad's jar talks in the night. He put a sock on it, and now the sock says good night.
> no 3 | g20 | Conrad's echo has opened a stall. You pay once and you get everything twice. Twice.
# special:quarrel:f:echo:left | ask | g-40 m3 | m-1
! Without my echo the valley is so quiet I hear my knees! May I hire a choir for forty coins? | |
> yes 3 | m1 | Conrad shouted hello to the hills. His new choir answered, and then it asked for lunch.
> no 0 | b-5 | The sheep came right into town to hear him whisper. They ate the market on the way.
# special:quarrel:f:echo:right | risk | g10 | w2 m-1
> yes 2 50% | b9 | The echo told the baker to bake. Then it told him again. There is bread in every bed.
> yes 2 50% | g-40 | The echo repeated one order to the tailor all day. The king has two hundred red trousers now.
# special:quarrel:r:echo | both | g20 m-1 | m1 g-10
> yes 2 | m1 | Conrad and his echo were a hit. The hills shouted for more, and then for more.
# special:quarrel:q:horse-costume | both | g20 m-1 | w7 m-1
> yes 3 | m1 | Jingle told jokes from the horse's head all day. The back half did not laugh once.
> no 3 | w-3 | Hector trotted through the parade. Then he trotted through the wall behind the parade.
# special:quarrel:f:horse-costume:left | both | m3 b-7 | g10 m-1
! As the horse tail I invented a grand kick-dance, Your Majesty! Want a show? A tail kicks like that for seven loaves. | |
> yes 2 | g10 | Jingle's kick-dance knocked off eleven hats. The hat maker has sent the king flowers.
# special:quarrel:f:horse-costume:right | ask | g-30 m2 | m-1
! Since I am the back half, I sewed a window in the rear! May I paint a face on it? The paint is thirty coins. | |
> yes 3 | m1 | The parade horse has a face at both ends. A boy gave the wrong one a carrot, and it said thanks.
> no 0 | w-4 | The horse walked out backwards. It saw nothing, and a market stall saw it too late.
# special:quarrel:r:horse-costume | both | g40 w-3 | m1 g-10
> yes 2 | m-1 | The horse with two heads led the fair both ways at once. The trousers did not survive.
# special:quarrel:q:goose-bread | both | b5 m-2 | m3 b-3
> yes 2 | m1 | Gregory the goose sits on a cannonball now. He says that this egg is only a little late.
> no 3 | g20 | The pie has not hatched yet. Gregory the goose is selling tickets for tomorrow.
# special:quarrel:f:goose-bread:left | ask | g-40 w7 | m-1
! The goose hatched a flat pie, so I baked stone decoy pies! Need some for walls, at forty coins a cart? | |
> yes 4 | g10 | A thief stole one of Poppy's stone pies. He came back and paid for a soft one.
> no 0 | g-8 | A guard bit into one before anybody could warn him. The new tooth was expensive.
# special:quarrel:f:goose-bread:right | gift | g20 m1 | m-2
> yes 3 | m1 | The wooden bowl has not hatched yet. Gregory the goose has knitted a small hat for it.
> no 0 | b-4 | He has put it down in the bakery door and sat on it. Nobody gets in, and no bun out.
# special:quarrel:r:goose-bread | ask | b-8 m1 | m-2
> yes 4 | b7 | Nobody steals from the Goose Bakery any more. Two of the old thieves now knead the bread.
> no 0 | b3 | The first thief has just seen him. He dropped his pie at your door, and it is warm.
# special:quarrel:q:puddle-moon | both | g20 m-1 | m3 g-20
> yes 2 | m1 | Celeste put a fence around the moon in the puddle. At six the moon climbed over it.
> no 3 | m-1 | The frogs sang until two in the night. The song has forty verses, and all of them are Ribbit.
# special:quarrel:f:puddle-moon:left | ask | g-40 m2 | m-1
! I put a mirror in a bucket so no frog can splash my moon! Buy a pocket moon for forty coins? | |
> yes 3 | g20 | A sailor paid to look into the king's pocket moon. He asked where the fish were.
> no 2 | b4 | Celeste looked at the real sky again and saw the storm first. The corn was in the barn just in time.
# special:quarrel:f:puddle-moon:right | both | g30 m-2 | b2 m-1
! | Ribbit! (A royal bath! He tosses up thirty old coins.) |
> yes 2 | m1 | The frog's royal bath is open. Do not use the green soap. It is his cousin.
# special:quarrel:q:roof-chimney | both | w7 m-1 | b7 m-2
> yes 3 | b-3 | Nobody crows in the chimneys now. The bakers slept until noon, and breakfast was a turnip.
> no 2 | m1 | The rooster crows so loudly that the soot jumps out by itself. Ashby has a day off.
# special:quarrel:f:roof-chimney:left | ask | g-30 m1 | m-1
! I knitted wool earmuffs for the chimneys, Your Majesty! Shall we fit the castle, for thirty coins? | |
> yes 3 | w5 | The castle chimneys stay warm in their earmuffs. The fires need only half of the wood.
> no 3 | w-5 | The castle chimneys had cold ears all night. The fires had to eat twice as much wood.
# special:quarrel:f:roof-chimney:right | both | w-4 g30 | m1 b-2
! Crow? (He found an empty barrel to crow into. May he keep it here? It needs four planks to stand on.) | |
> yes 4 | m-1 | The rooster's barrel rolled down the hill at five. It woke three villages, one by one.
# special:quarrel:q:cheese-mouse | both | g30 m-2 | m3 b-4
> yes 3 | g10 | Crumb the mouse left Greta's cellar with twelve tiny suitcases. He paid the rent in full.
> no 3 | g20 | Mice from three kingdoms came to eat Greta's holes. They had to buy the cheese around them.
# special:quarrel:f:cheese-mouse:left | ask | g-30 b7 | m-1
! I invented hole-free cheese so flat you can slide it under doors! Buy a stack for thirty coins? | |
> no 2 | g-12 | The toll man sat down on Greta's cheese bench in the hot sun. He is stuck, and so is the toll.
# special:quarrel:f:cheese-mouse:right | ask | g-30 m2 | m-1
! Squeak! (He opened a museum of fine holes. Only air inside! Buy a ticket for thirty coins?) | |
> yes 3 | m1 | The king lost a button in the cheese museum. It is now on show as Hole Number Nine.
> no 0 | b-4 | The thimble was not quite full. Crumb has made a few more holes, in your bread.
# special:quarrel:q:hat-nest | both | g30 m-1 | w6 g-10
> yes 3 | g10 | Hattie's hat still smells of owl. The nobles love it and want theirs with extra owl.
> no 4 | m1 | Professor Hoot lends books from the velvet hat. Please wipe your feet on the brim.
# special:quarrel:f:hat-nest:left | ask | w-7 g40 | m-1
! Everyone wants bird-house hats now, Your Majesty! Shall I make one for court, from seven thin planks? | |
> yes 3 | m1 | A robin moved into the king's birdhouse hat. He may not sneeze until the eggs have hatched.
> no 3 | g-20 | A duchess came to see the king's bird-house hat. He has none, so her purse went home with her.
# special:quarrel:f:hat-nest:right | ask | w-5 m1 | m-1
> yes 4 | g20 | Professor Hoot reads to the children in his tea chest. In every story the mouse loses.
> no 2 | b4 | Professor Hoot reads on the fence by the hen house all night. The fox says that he cannot work like this.
# special:quarrel:q:bridge-goat | both | w6 m-1 | g30 w-3
> yes 3 | w-2 | Nibbles tried Ben's bridge with turnip juice on it. He asked for a little more salt.
> no 3 | m1 | Grandma jumped over the gap in the goat's bridge. She holds the record and wants a medal.
# special:quarrel:f:bridge-goat:left | ask | g-40 | m-1
> yes 4 | g40 | Carts from two villages use Ben's stone bridge now. The goat stands there and takes the toll.
> no 0 | b-5 | The baker's horse cannot read. The brook is full of buns now.
# special:quarrel:f:bridge-goat:right | ask | g-40 w6 | m-1
! Maa! (He chewed a hollow stump into a very fine wooden stool. Buy his craft for forty coins?) | |
> yes 3 | m1 | The goat's stool has only three legs left. Nibbles says that the fourth was the best.
> no 0 | w-4 | He rated the castle fence on the way out. It was excellent, he says. It was.
# special:quarrel:q:spell-soup | both | b5 m-1 | g40 m-1
> yes 3 | m1 | One bowl of Rufus's stew is still up under the roof. It comes down to look at dinner.
> no 2 | g-10 | Some of the witch's gold is invisible. The tax man found it with his toe.
# special:quarrel:f:spell-soup:left | ask | g-20 b5 m1 | m-1
! I kept one spoon of floating stew, Your Majesty! Want loaves that hover on trays? The strings are twenty coins. | |
> yes 2 | b-2 | Two of the floating loaves left through the window. They went south with the geese.
> no 0 | b-3 | Only the spoon of stew did not listen. It flew out, and a basket of rolls went too.
# special:quarrel:f:spell-soup:right | tempt | g40 | m-1
> yes 2 | g-80 m-6 | The judge drank the witch's laughing tonic. He let every thief go, and they laughed, too.
> no 1 | w-4 | The witch's giggling broom swept the market in the night. It swept so well that two stalls are gone.
# special:quarrel:q:bell-nap | both | w4 m-1 | m3 g-20
> yes 3 | m1 | Baron Whiskers sleeps in the soup pot now. He says that it rings much less.
> no 2 | b-3 | The cat slept until three, so noon was at three. The town had lunch twice to be safe.
# special:quarrel:f:bell-nap:left | ask | g-30 | m-1
! Since the bell is a cat bed now, I ring a tin pan at noon! Buy me a louder one? The copper one is thirty coins. | |
> yes 3 | w6 | The woodcutters hear Alfred's new pan in the deep forest. They come running with all their wood.
> no 2 | w-4 | Alfred shouted the hour until he had no voice. The woodcutters still wait for noon, with their axes down.
# special:quarrel:f:bell-nap:right | gift | m2 | m-1
> yes 4 | m1 | Baron Whiskers paid with a second wool mouse. The king knows the wool. It was his sock.
> no 0 | b-3 | The cat has stopped work. The real mice heard of it before he was out of the door.
# special:quarrel:q:bent-coin | both | g30 m-2 | m3 g-20
> yes 3 | g10 | Marla now bites every coin herself. She has found two false ones and one biscuit.
> no 3 | g-20 | The whole town bites its coins now. The man who pulls teeth has sent the king a cake.
# special:quarrel:f:bent-coin:left | tempt | g40 b-2 | b2 m-1
> yes 3 | g-80 m-6 | Half the town paid its taxes in Marla's gold biscuits. The mice ate the treasury.
# special:quarrel:f:bent-coin:right | ask | w-7 g40 | m-1
> yes 2 | m1 | Every cloak in town has a wooden fox as a button. At night the foxes count the hens.
> no 3 | b4 | The ducks are proud of their fox buttons from Rusty. They lay their eggs by your kitchen door now.
# special:quarrel:q:hollow-log | both | w9 m-2 | g40 w-3
> yes 4 | m-1 | Filbert the squirrel has counted his nuts again. One is missing, and he looks at the king.
> no 3 | m1 | Filbert's bank in the log pays one acorn a year. People queue around the oak to join.
# special:quarrel:f:hollow-log:left | ask | b-7 w8 | m-1
> no 0 | w-4 | The twigs burned for a minute. Then the fire looked at your chairs, and got two.
# special:quarrel:f:hollow-log:right | ask | w-6 | m-1
> yes 3 | g40 | A robber broke into Filbert's acorn bank. He got a nut, and left his purse in the panic.
> no 0 | b5 | In the market he had to sneeze. There is nut bread in the whole town tonight.
# special:quarrel:q:visor-portrait | both | g30 m-1 | m3 g-20
> yes 3 | m1 | Sir Cedric stands beside his portrait all day and points. It is me, he says. Look closer.
> no 4 | g-10 | Paloma used up all the pink in the land for Sir Cedric's chin. The ears are still to come.
# special:quarrel:f:visor-portrait:left | ask | g-40 m2 | m-1
! I painted his chin so big it needed two canvases, Your Majesty! Buy the spare for forty coins? | |
> yes 3 | g20 | Guests pay to see Sir Cedric's left cheek by the stairs. They ask where the rest of him is.
> no 2 | b5 | Paloma hung her painted meadow in the stable. The cows look at it all day, and give twice as much milk.
# special:quarrel:f:visor-portrait:right | both | m2 g-10 | g10 m-1
! CLANG! I polished my helmet so bright it paints ME back! May I show the guard? More polish is ten coins. | |
> yes 2 | w-3 | All the guards were looking into Sir Cedric's shiny helmet. Somebody has stolen the gate.
`);

// ---- letters and visits of the four neighbours
COURT_TEXTS.push(`
# special:letter:hills-l-0 | ask | b-9 w8 | m-1
! King Duncan moved his castle because a sheep sneezed. May his hungry movers swap logs for your bread? | |
> yes 3 | m1 | King Duncan's castle is three hills away now. The sheep that sneezed has its own tower.
> no 0 | g-15 | Halfway up they sat down to rest. A castle now stands in the middle of your road.
# special:letter:hills-l-1 | both | g-30 w6 m1 | m-1
> no 2 | m2 w-3 | King Duncan's castle slid past the window. He waved, and took your fence along.
# special:letter:hills-l-2 | both | p-2 w7 | m-1
! King Duncan's kitchen landed on another hill! May some of your folk go and pass the soup? He pays in logs. | |
> no 2 | b4 | King Duncan's soup never got over the hill. He sent you the pot, with a sad note in it.
# special:letter:hills-l-3 | ask | b-8 w8 | m-1
> yes 3 | m1 | The hill sheep liked your bread. One of them has opened an inn and wears the apron.
> no 0 | b-4 | One sheep has kept hers on. She served herself in your cabbage bed, very politely.
# special:letter:hills-l-4 | risk | g-30 | m-1
! | Around the tower, and around again! I do hope that I can tie knots. |
> yes 3 65% | w9 m1 | King Duncan's tower stands still on your good rope. He sent you the wheels as firewood.
> yes 3 35% | w-3 m-2 | King Duncan tied his tower to your gate. This morning both of them were gone.
> no 3 | w6 | King Duncan's tower on wheels rolled past in the night. It lost a door, some shutters and a cuckoo clock.
# special:letter:hills-l-5 | both | w-6 g30 m1 | m-1
> no 2 | b3 | King Duncan waves to you with a soup ladle every noon. Today some of the soup arrived.
# special:letter:hills-l-6 | tempt | w9 b-4 | m-1
! A big, hungry hill-goose sits on our roof! We give you logs for biscuits. Then she may follow the biscuits. | |
> yes 3 | b-12 | The hill-goose found out where the biscuits come from. She lives in your pantry now.
> no 3 | b5 | The hill-goose laid an egg on King Duncan's roof. It rolled all the way down to you, and it is huge.
# special:letter:hills-l-7 | both | b-8 m2 w3 | b2 m-1
! Your Majesty, four goslings march behind King Duncan! May hill folk visit your hall, and share eight loaves? | |
> yes 2 | p1 | One of the hill folk missed the way home on purpose. He has brought his bagpipes.
> no 0 | - | No guests, so the bread is still in the pantry. The bagpipes played for the ducks.
# special:letter:hills-l-8 | both | w-6 g40 | m-1
> no 3 | m2 | King Duncan jumps over the puddle at his door every morning. Your people go and clap.
# special:letter:hills-end-good | ask | b-12 w7 g20 m2 | m-2
! Your Majesty, King Duncan built a grand bridge to your gate! Shall we hold a Hill Feast? You bring twelve loaves. | |
> no 0 | w5 | It lies there with a big bow on it. The bow looks a little sad.
# special:letter:hills-end-cross | gift | w5 b4 | m-2
! King Duncan rolled away in a huff, but in a circle. He is back, and he has peace cake. Will you have some? | |
> no 0 | w-3 | Over the cake he forgot the brake. His castle came down again, through your fence.
# special:letter:hills-visit-0 | both | w9 m-1 | m1 b-2
> yes 2 | g-20 | King Duncan's castle has left your lawn. The lawn went with it.
> no 0 | - | He had his tea behind the hedge. The children threw him cakes over the top.
# special:letter:hills-visit-1 | ask | b-8 g40 | m-1
> yes 3 | m1 | The sheep's carpet in the hall has begun to grow. It needs a haircut before Friday.
> no 0 | b-4 | All of them put it on at once and walked home side by side, through your oats.
# special:letter:isle-l-0 | tempt | g40 | m-1
> yes 2 | m-7 b-6 | There is no wind since Queen Soraya bottled it. The miller has to blow by himself.
> no 0 | b5 | Your breeze was so glad that it turned the mill twice as fast all afternoon.
# special:letter:isle-l-1 | ask | w-7 g40 | m-1
> no 0 | b4 | One jar fell over and broke. It was warm rain, just what your turnips had ordered.
# special:letter:isle-l-2 | risk | b-2 | m-1
! Your Majesty, a Tuesday fog escaped our shelf! Will you catch it for gold, in a bucket with two loaves in it? | I hold the bucket, and you run. It is over there! No, there! |
> yes 2 60% | g50 | The Tuesday fog is back in its jar. Queen Soraya paid by weight, and the fog was wet.
> yes 2 40% | m-3 | The Tuesday fog got into the castle. The king talked to a broom for an hour.
> no 1 50% | g-12 | In the Tuesday fog the toll man took a cow for a merchant. She did not pay, and the merchants went round.
> no 1 50% | g15 | A robber lost his way in the Tuesday fog. He knocked at the prison to ask, and he had his sack with him.
# special:letter:isle-l-3 | both | b-7 g50 | m-1
> no 2 | m2 | The isle's polite thunder came to town by itself. It said boom, excuse me, and wiped its feet.
# special:letter:isle-l-4 | both | p-2 g40 | m-1
> no 3 | b4 | Queen Soraya rules from a floating chair and likes it. She fishes there, and sent you some.
# special:letter:isle-l-5 | ask | w-6 g50 | m-1
> yes 3 | m-1 | Saucer-sailing has reached your own kitchen. The cook is a captain, and tea is not allowed.
> no 0 | g-10 | The admiral borrowed all your silver teaspoons. He hopes to bring back most of them.
# special:letter:isle-l-6 | tempt | g60 b-4 | m-1
> yes 3 | g-80 m-6 | The glowing gold from the isle has turned green. It smells of pickles, and no shop takes it.
> no 2 | g-15 | Queen Soraya glows after her pickles. A rich merchant ship took her for your lighthouse, and landed there.
# special:letter:isle-l-7 | both | w-7 g50 | m-2
> no 3 | w5 | The jealous wind took the roof off the isle's lighthouse. It landed in your yard, in one piece.
# special:letter:isle-l-8 | ask | b-9 m2 | m-1
> yes 4 | g30 | Your laugh sits in Queen Soraya's jar. Sailors pay a coin to hear the snort at the end.
> no 3 | g-20 | Another king has laughed into Queen Soraya's jar. It was at his own joke. Her ships trade with him now.
# special:letter:isle-end-good | gift | g50 m3 | m-2
> no 0 | b-3 | The jar tipped over. Now every gull on the coast thinks that your pantry is a ship.
# special:letter:isle-end-cross | both | g40 m-2 | m2 g-10
> no 0 | - | Half the town bought a ticket to hear your grumble. It was a very merry evening.
# special:letter:isle-visit-0 | tempt | g50 | m-1
! Your courtyard has rare Thursday sunlight! May I bottle it for gold? I will leave you a little. Perhaps. | Golden! Here are fifty island coins for the glow. |
> yes 2 | m-12 | Thursday was completely dark. Queen Soraya has the sun on a shelf and says thank you.
> no 2 | b5 | Queen Soraya left her painting of the Thursday sun by the hen house. The hens lay twice a day now.
# special:letter:isle-visit-1 | ask | w-8 g40 | m-1
! Your Majesty, my palm trees need eight planks for a treehouse! May I buy them from you? | |
> yes 4 | m1 | Queen Soraya rules from her treehouse now. Her ministers need a password and a biscuit.
> no 0 | g-15 | She got up, but not down. The trade papers for this week are in her pocket.
# special:letter:snow-l-0 | both | p3 m-3 | m2 p-1
! King Hugo (he is six) wants everybody in bed at seven, your people, too. Will you sign his treaty? | |
> yes 2 | b4 | The whole town goes to bed at seven now. Nobody eats at night, and the owl is very lonely.
> no 0 | - | Your town stayed up late to celebrate. One very tidy man moved to King Hugo.
# special:letter:snow-l-1 | ask | b-9 p3 | m-1
> yes 3 | m1 | The snow-folk cut your grass with nail scissors. Every blade has a number now.
> no 0 | b4 | The cows gave it full marks. They have never had such a tall lunch before.
# special:letter:snow-l-2 | ask | w-9 p3 | m-1
> yes 4 | g20 | The tidy snow-folk swept under your throne. They found coins, a key and a sleeping page.
> no 0 | w-5 | Soren had a new law with him, about borrowing logs. The ink was still wet.
# special:letter:snow-l-3 | both | g-40 p3 m-1 | m2 p-1
! Somebody threw a snowball without Form B! Will you pay for a whistle, and forbid it here as well? | |
> yes 2 | m2 | Every snowball needs a form now. The children found out that the forms fly very well, too.
> no 0 | - | Your town had a great snowball fight, without one form. A shocked clerk moved away.
# special:letter:snow-l-4 | both | b-7 p3 m-1 | b2 m-1
> yes 3 | g20 | King Hugo's inspectors found a mitten with two thumbs. The knitter paid the fine and waved.
> no 0 | - | No visitors, so there is bread left. And everybody had washed their mittens!
# special:letter:snow-l-5 | ask | w-7 g40 | m-1
> yes 3 | m1 | King Hugo tried the new grips on his throne. He sneezed twice and did not move an inch.
> no 3 | w-4 | King Hugo sneezed, and his throne slid over the border. It stopped in your woodshed, behind the wall.
# special:letter:snow-l-6 | both | b-9 p4 | b2 m-1
> yes 2 | m1 | King Hugo's folk danced here until eight. They say it was the wildest night of their lives.
> no 0 | - | The dinner for the guests is still in the pantry. So is the quiet. Nobody danced.
# special:letter:snow-l-7 | ask | g-40 m1 | m-2
> yes 4 | g30 | Sir Fluff the teddy bear has a crown again. He signed a trade with you, with his whole paw.
> no 0 | g-10 | Sir Fluff looked at your treasurer out of the bag. The treasurer is only human.
# special:letter:snow-l-8 | ask | b-9 p2 m1 | m-1
> yes 4 | g20 | Chapter Ten of King Hugo's rulebook is about you. It has one rule and four drawings.
> no 3 | g12 | The town has read Chapter Ten: please be neat. They swept the streets, and found a lot of lost coins.
# special:letter:snow-end-good | ask | p4 m2 b-10 | m-1
! King Hugo awards you Three Gold Stars and late bedtime! Will you take ten folk, and ten loaves to welcome them? | |
> no 0 | b-5 | The bakers ran out to admire it. They had just put the bread in the oven.
# special:letter:snow-end-cross | both | m-2 p3 g10 | m1 g-10
> no 0 | - | It smelled so good that half the town ran to the fence and bought a cup.
# special:letter:snow-visit-0 | ask | b-8 p3 | m-2
! Your Majesty, I came to inspect your hall! If you share warm cocoa and eight loaves, may six folk stay? | |
> yes 2 | m1 | King Hugo gave your hall four stars and one red mark. The red mark is for the cat.
> no 0 | g-10 | He found a cobweb on the porch and wrote out a fine. The spider had no money.
# special:letter:snow-visit-1 | both | w-5 g40 | m-1
> no 2 | w5 | King Hugo stopped his sled in a snowdrift. He walked home and left you the pieces.
# special:letter:marsh-l-0 | ask | g-30 b7 | m-1
> no 2 | b-3 | It was Tuesday, and the king wrote to the marsh to ask for bread. Queen Sybil had thanked him already.
# special:letter:marsh-l-1 | tempt | w-3 b7 | m-1
! Queen Sybil says YES to your next question, whatever it is! She also sells cakes for planks. Deal? | |
> yes 2 | g-80 | The king asked whether anybody needs gold. Queen Sybil had already said yes.
> no 3 | b-4 | The king asked if anybody else wanted cake. Out of the marsh came a loud YES, and then a hungry frog.
# special:letter:marsh-l-2 | ask | g-40 b8 | m-1
> yes 2 | m1 | A frog brought the king a letter from tomorrow. It says: do not sit on the blue chair.
> no 1 | b4 | It is tomorrow, and the frog has brought your own letter. It says: look behind the flour, there is bread.
# special:letter:marsh-l-3 | ask | w-4 b7 | m-1
> yes 4 | m-1 | It was Thursday, and Queen Sybil stepped on the king's toe. She is never wrong.
> no 4 | g-15 | It was Thursday, and the king wore thick boots. Queen Sybil has sent him the bill for her toe.
# special:letter:marsh-l-4 | risk | g-20 | m-1
! Our post-frog brings you sweet reed-buns for twenty coins, paid today! He is a good frog. He is also a hungry frog. | He hops off at once! Why is he licking his lips? |
> yes 2 60% | b10 m1 | The reed-buns from the marsh are very fresh. They will be baked next week.
> yes 2 40% | m-2 | The post-frog arrived without the reed-buns. He was round, and he was sorry.
> no 2 | b5 | The post-frog had eaten the list, so he went by heart. You got somebody else's buns, and they are good.
# special:letter:marsh-l-5 | ask | w-8 b5 g20 | m-1
> yes 2 | m1 | The king put on Queen Sybil's socks at noon. At one o clock it began to rain.
> no 0 | b-5 | It rained before Mirek was out of the gate. The flour was standing in the yard.
# special:letter:marsh-l-6 | both | p-2 b7 | m-1
> no 3 | g20 | Nobody helped the frogs with the mail. You got a purse that was meant for next year.
# special:letter:marsh-l-7 | both | g-30 b8 | m-1
! Your Majesty, the mist hid our stairs so we used yesterday's! Buy eight warm loaves for thirty coins? | |
> no 2 | m2 | Queen Sybil's court climbed yesterday's stairs. They came to visit you, but one day too early.
# special:letter:marsh-l-8 | ask | w-8 b8 | m-1
> yes 3 | m1 | You had a picnic with the marsh. Queen Sybil brought umbrellas, so of course it rained.
> no 0 | b-5 | Your cook went along with a full basket. A lily pad carries a frog, but not a cook.
# special:letter:marsh-end-good | gift | b10 g20 | m-2
> no 0 | w-4 | The wave was tiny at the barge. When it came to your pier, it had grown up.
# special:letter:marsh-end-cross | gift | b7 m1 | m-1
! Queen Sybil wrote a peace note before our little feud began! Will you share her warm frog-buns? | |
> no 0 | g-8 | The king ran back for it and slipped on the stone. His purse cannot swim.
# special:letter:marsh-visit-0 | ask | g-40 b8 | m-1
> no 1 | b-3 | At three o clock the king was so hungry that he ate for two. Queen Sybil had said so.
# special:letter:marsh-visit-1 | both | w-5 g40 | m-1
> no 4 | m2 | Queen Sybil's porch fell down on Friday at noon. She had sold tickets on Monday.
`);

// ---- secret guests: they come once, for something odd that the king has done, and they bring more than they take
COURT_TEXTS.push(`
# special:secret:nope-collector:0 | gift | g40 m1 | m1
> yes 3 | m1 | The king's tenth no hangs in a museum. People ask if they may touch it. It says no.
> no 0 | g15 | She wept with joy, paid for it, and asked for a small cold one to take home.
# special:secret:nope-collector:1 | gift | w7 m1 | g20
> yes 2 | m1 | Baroness Naught said yes to a cake, a cat and a boat. Now she cannot stop.
# special:secret:yes-chorus:0 | gift | p2 m1 | b3
# special:secret:yes-chorus:1 | both | m3 w-2 | g20 m-1
! I planted your spare yes, Your Majesty, and it grew a singing bush! Want seeds, and two planks for a fence? | |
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
! Your chests are filling up nicely, Your Majesty! May I still nap in one corner, with three loaves as a pillow? | |
> yes 3 | g-10 | Mote snores in the corner of the vault. Ten coins have moved out, because of the noise.
# special:secret:hundred-loaves:0 | ask | b-7 g60 | m-1
! One hundred loaves! I smelled your pantry from three hills away! Trade seven loaves for gold? | |
> yes 2 | m1 | Saffron made a crown out of your loaves. A duke wore it for an hour, and then he ate it.
> no 3 | b-6 | Saffron had bowed to your mountain of bread. Nobody ate it in time, and now it is a wall by the stable.
# special:secret:two-boots:0 | gift | w6 g20 | b3
> yes 2 | m1 | Soleman danced on the pier in his old boots. At midnight the moon asked for a slow dance.
# special:secret:two-boots:1 | risk | b-2 | b2
! I danced so hard on the pier that an old sea chest floated up! Split it with me, for two loaves and a strong arm? | |
> yes 2 70% | g60 | Soleman's sea chest was full of gold and one angry crab. Soleman got the crab.
> yes 2 30% | m-2 | Soleman's sea chest was full of wet left socks. He is very happy with his half.
# special:secret:midnight-guest:0 | gift | g30 m2 | m1
> no 1 | b-4 | The moon watched the gate, as Vesper had said. The guards watched the moon. Nobody watched the pantry.
# special:secret:grand-tour:0 | both | w8 | g20 m-1
> yes 3 | m-2 | All of the king's secret paths are on the new map. Forty people sat at his secret pond.
# special:secret:hundredth-guest:0 | gift | g40 m3 | g20 m1
`);

// ---- those who want to work at the court: they need their tools first, and then their wage every morning
COURT_TEXTS.push(`
# special:job:hire:cook | ask | w-9 | m-2
! My soup makes ovens sing! Hire me as Cook? I need nine logs for a new oven now, then one loaf a day. | |
> yes 3 | b8 | Nora's new oven sings in the morning. The bread comes out early to listen.
> no 0 | b-5 | Your old oven had heard about the singing. It tried too, and the bread is black.
# special:job:story:cook:0 | ask | w-6 b-3 m4 | m-1
! May I bake a giant soup loaf like a crown for the whole market? It needs a lot of flour and six logs of fire. | |
> no 0 | b4 | The flour was on the table already, so she baked. Round is a good shape, too.
# special:job:story:cook:1 | ask | b-8 g20 m3 | m-1
> yes 2 | b-2 | People still come for Nora's soup tasting. One man has tasted it nine times to be sure.
> no 0 | g-10 | The first guests had smelled it and were at the door. They ate at the inn instead.
# special:job:hire:jester | ask | g-50 m2 | m-1
! Even a No is funnier with bells, Your Majesty! Hire me? One suit full of bells now, then one gold a day. | |
> yes 2 | m2 | Bibo told the king's statue a joke. The pigeons laughed so much that they fell off.
> no 0 | b-4 | He did one anyway: through the door, down the steps, and into the egg seller.
# special:job:story:jester:0 | ask | g-20 m3 | m-1
! Your Majesty, my left bell fell into the soup! May I buy a louder brass bell for twenty coins? | |
> yes 2 | m-1 | Bibo's new bell rang all night. He was dreaming, he says, and it was a funny dream.
> no 0 | b-4 | The other bell was still in the soup. The cook poured out the whole pot to find it.
# special:job:story:jester:1 | ask | g-30 m4 | m-2
! I sewed a tiny puppet play about your royal crown! May I put on a show in the hall? The stage is thirty coins. | |
> yes 2 | g-20 | Bibo's puppet king gave everybody a free day. Half the town believed him and stayed at home.
> no 2 | g12 | Bibo's puppets did not stay in his pocket. They played at the market, and you get half of the hat.
# special:job:hire:spy | ask | g-50 | m-1
! I see what guests hide in their pockets! Hire me as Spy? A black cloak now, then ten gold a day. | |
> yes 3 | g40 | Sora followed a man who was tiptoeing. He had all of your spoons and one of your socks.
> no 0 | g-12 | The next guest walked out with a silver candlestick in his sleeve. The curtain sighed.
# special:job:story:spy:0 | tempt | g60 w-2 | m-1
! Psst! A smuggler lost his gold purse on your roof. He will miss it. May I borrow a ladder and take it? | |
> yes 3 | g-80 m-6 | The smuggler came back at night for his purse. He took the ladder, too, and he waved.
> no 2 | g25 | The smuggler came back for his purse and got stuck in your chimney. The guards had time to make tea first.
# special:job:story:spy:1 | ask | g-30 b5 w4 | m-1
! I found a dusty secret passage behind the pantry shelf! Shall I oil the hinges? Good oil is thirty coins. | |
> yes 4 | b-3 | Something uses Sora's secret passage at night. It says good evening, and it likes cheese.
> no 2 | g12 | A thief found the passage behind the pantry shelf, and then he met the spiders. He left without his sack.
# special:job:hire:treasurer | ask | g-50 | m-1
! Idle coins should make little coins! Hire me as Treasurer? An iron chest now, then ten gold a day. | |
> yes 4 | g50 | Orson put the coins to bed in the new iron chest. This morning there were more of them.
> no 0 | g-8 | At every step something fell out of the king's pocket. The abacus went click, click.
# special:job:story:treasurer:0 | ask | w-8 g50 | g-20
! | Sorted by shine! Fifty loose gold coins were under the rug. |
> no 0 | - | One coin rolled under the steps. It must be nice there, for all the others followed.
# special:job:story:treasurer:1 | tempt | g60 | m2
! I found an old tax jar under the floor! The note on it says: Please give this back. Shall we keep it? | | Then I will look for the owners. I hope they can still sign.
> yes 3 | g-50 m-12 | Somebody told the town about the old tax jar. A long queue of grandchildren is at the gate.
> no 2 | b6 | Orson gave back the money from the old tax jar. The grandchildren have baked for two days to thank you.
# special:job:hire:gardener | ask | w-8 m1 | m-1
! My watering can never misses a sprout! Hire me as Gardener? Eight planks for a tool shed now, then one bread a day. | |
> yes 4 | b6 | Caleb the gardener tells the cabbages good news only. They have grown very big ears.
> no 2 | b4 | The cabbages outside the gate have grown twice as fast since Caleb's chat. They want to hear the end of it.
# special:job:story:gardener:0 | ask | g-30 b3 m1 | m-1
! May I plant sweet mint along the castle wall so the hall smells fresh? The plants are thirty coins, Your Majesty. | |
> yes 4 | b2 | Caleb's mint has climbed over the wall and in through the window. Now it is in the soup.
> no 0 | g-15 | A rich merchant came in next. He sniffed, bowed, and went out again backwards.
# special:job:story:gardener:1 | gift | b8 m1 | m-2
> no 3 | g-10 | Caleb's pumpkin broke the scales at the heavy-melon show, and then the table. The bill came to the castle.
# special:job:hire:doctor | ask | g-50 m2 | m-2
! I count every sneeze and keep people well! Hire me as Doctor? A big box of bottles now, then ten gold a day. | |
> yes 3 | p2 | Doctor Selma's waiting room is full. Half of the people are well and only like her chairs.
> no 0 | b-5 | The baker sneezed, then his wife sneezed, then the dough. Nobody was there to count.
# special:job:story:doctor:0 | ask | b-4 g-10 m3 | m-1
! The castle guard has a squeaky cough! May I brew him honey tea? I need ten coins, and four loaves to dip. | |
> no 3 | m-2 | The guard's cough has reached the other guards. They do it one after another, like a song.
# special:job:story:doctor:1 | ask | b-7 g30 m1 | m-1
! I made a sweet berry tonic that people ask for twice! May I bottle it for town? My helpers eat seven loaves. | Healthy cheeks all round, and thirty gold from the market! |
> no 2 | b-3 | One bottle of berry tonic went pop in the medicine chest, and then they all did. The flour is pink now.
# special:job:hire:herald | ask | g-50 m1 | m-1
! I know who walks up the hill before dawn! Hire me as Herald? A shiny trumpet now, then ten gold a day. | |
> yes 2 | g30 | Dorian blew his trumpet beside the tax box. People paid quickly, so that he would stop.
> no 0 | b-5 | Nobody had told the cook that a duke was coming. The duke had brought his cousins.
# special:job:story:herald:0 | ask | g-30 m1 | m-1
! My trumpet banner is frayed from all the cheering, Your Majesty! May I sew silk tassels? Silk is thirty coins. | |
> yes 2 | g30 | A duke bowed to Dorian's silk tassels. He bowed so low that the coins fell out of his hat.
> no 0 | b4 | The pigeons have moved to the next town. For once the seeds stayed in the field.
# special:job:story:herald:1 | both | g40 m-2 | m1 g-5
! May I announce your breakfast with my trumpet? Traders will come to look. The town will wake up at six. | |
> no 0 | - | The town slept on and smiled. The traders heard nothing, and kept their coins.
# special:job:hire:apprentice | risk | w-8 | m-1
! I can turn old bread into wood, mostly! Hire me as Apprentice? A strong table now, then one gold a day. | |
> yes 3 65% | w13 m1 | Kip turned one old loaf into a cart full of wood. It still smells of raisins.
> yes 3 35% | m-2 b-2 | Kip turned his new table into bread. It was a good table, and it is bad bread.
> no 0 | b4 | It worked on the guards, too. They stand in open boots, and there is noodle soup.
# special:job:story:apprentice:0 | tempt | b8 | m-1
! Oops! The bucket in the well gives soup now, not water. May we share it in town? I can stop it. I think. | |
> yes 2 | m-12 | The whole well gives soup now. The town washed its shirts in it, and the dogs follow everyone.
> no 0 | b5 | It took him three tries. What came out in between was a very good leek soup.
# special:job:story:apprentice:1 | ask | g-30 w10 | m-1
! I finally learned a mending spell for cracked castle planks! May I buy a jar of star dust for thirty coins? | |
> yes 3 | m-1 | One of Kip's mended planks sneezes purple sparks. The cat goes the long way round.
> no 0 | w-4 | A cracked plank could not wait, and the cook went through it. He landed in the jam.
# special:job:hire:sleeper | ask | w-9 m2 | m-1
! Yawn... I nap so that you stay rested! Hire me as Royal Sleeper? Nine planks for a bed now, then one bread a day. | |
> yes 3 | m1 | Niels slept through a storm, two bells and his own birthday. He is the best in his job.
> no 0 | w-5 | He snores like a saw. The woodcutters think that the work is done, and went home.
# special:job:story:sleeper:0 | ask | g-20 m2 | m-1
! Your Majesty, my backup nap pillow went flat! May I buy twenty coins worth of goose down? | |
> no 2 | b4 | Niels lay awake without his pillow, so he heard the hen thief. He yawned at him until the man fell asleep.
# special:job:story:sleeper:1 | ask | b-7 g40 w2 | m-1
! I dreamed of a shortcut to the pier and drew a map! Shall we clear it? The workers will need lunch. | What a dream! Traders found forty gold and spare timber. |
> no 0 | b-4 | He fell asleep at once and walked in his dream. He woke up in the pantry, quite full.
# special:job:hire:goose | ask | w-8 | m-1
! My geese guard bread and fetch sticks! Hire me as Goose Trainer? A goose house now, then one bread a day. | |
> yes 3 | w5 b3 | Beryl's geese fetched forty sticks and a walking stick. The old man came with it.
> no 0 | b-5 | They marched back by way of the bakery. In step, so nobody dared to stop them.
# special:job:story:goose:0 | ask | w-7 g30 m1 | m-1
! | Up and over! Visitors threw thirty gold coins to watch! |
> no 3 | b-5 | Beryl's geese can jump over her boots now. The fence of your cabbage bed is not much higher.
# special:job:story:goose:1 | gift | g30 m1 | m-1
! | Salute, Honkers! Traders left thirty extra gold at the gate. |
> yes 3 | m1 | Beryl's lead goose saw her new ribbon in a puddle. Now she salutes the puddle.
> no 0 | g-8 | Then she took a ribbon herself. It was on a merchant's hat, and he sent you the bill.
`);

// ---- the scribe, the musicians and the builders. Most of them have other words when they ask again, so theirs stay as they are
COURT_TEXTS.push(`
# special:scribe:intro | ask | g-20 m2 | m-1
! Every great reign needs silly laws, Your Majesty! May I bring three decrees now and then? The ink is twenty coins. | |
> no 0 | g-8 | He tidied them with his elbow. The royal washing is blue now, all of it.
# special:scribe:after:upside-hats | tempt | g40 | m1
! Your people's coins fell out of their upside-down hats, Your Majesty! Shall I sweep them up for you? | |
> yes 2 | m-12 | People want the coins from their hats back. They stand at the gate and hold out the hats.
> no 0 | g15 | A pigeon has no pockets, so people were faster. Some of them even paid their taxes.
# special:scribe:after:goose-knights | ask | w-6 m2 | m-1
! Sir Honks-a-Lot refuses to take off his helmet, Your Majesty! May we build him a perch from six planks? | |
> yes 3 | m1 | Sir Honks-a-Lot guards the gate from his new perch. He lets in everybody who has bread.
> no 0 | g-8 | He turns round at the same spot every time. The rug has a hole there now.
# special:scribe:after:paper-crown | ask | g-20 m3 | m-1
! Children folded two hundred paper crowns, Your Majesty! May we hang them in town? The string is twenty coins. | |
> yes 2 | m-1 | It rained on the paper crowns. The colour came off, and half the town has blue ears.
> no 0 | b-4 | The ducks like it. They lay no eggs any more, and ask to be carried.
# special:scribe:after:silly-hats | ask | g-30 m2 | m-1
! People still wear teacups on their heads and spill tea! Shall we hand out dry towels, for thirty coins? | |
> yes 2 | m1 | The new tea towels are very popular. People now wear them on their heads, over the cups.
> no 0 | b-4 | So does the bread. The baker bent over the dough and forgot the cup on his head.
# special:musician:knight | ask | g-20 m1 | m-1
! I hit my own helmet, Your Majesty, and it sounds lovely! May I do it in your orchestra, for twenty coins? | |
> yes 3 | m1 | Sir Dunstan played his helmet so hard that it is stuck. He says that it sounds better now.
> no 0 | g-10 | In the market they heard it and thought of war. All the customers ran home.
# special:musician:clock | ask | g-30 m1 | m-1
! My cuckoo is always late, Your Majesty, but never out of tune! May she sing for you, for thirty coins? | |
> yes 4 | m1 | Wilma's cuckoo sang ten o clock at eleven. Everybody was on time for once.
> no 0 | g-10 | On the way she called closing time in the market. It was ten in the morning.
# special:musician:door | ask | w-4 m1 | m-1
! My door creaks so well that my family claps! May it play in your orchestra? I need four planks for a new one. | |
> yes 3 | m1 | Somebody knocked at the door in the orchestra. It was Humbert. He wanted to go home.
> no 2 | b4 | Humbert's door hangs at home again and creaks all night. The baker next door gets up early to escape it.
# special:builder:square | ask | g-50 m2 | m-2
! May I build a town square for fifty coins, Your Majesty? Here is the plan! The houses hang only on paper. | |
> yes 5 | p2 | A wagon got stuck in the puddle on the new square. The family liked it there and stayed.
> no 3 | g-20 | The lonely puddle has grown. The merchants drive around it now, and most of them drive around the town.
# special:builder:garden | ask | g-50 m1 | m-1
! Your Majesty, the nettles behind the castle wave at me. May I plant a garden there, for fifty coins? | |
> yes 5 | b8 | The first cabbages in Sorrel's garden are ready. Sorrel said goodbye to each of them.
> no 0 | b4 | The nettles kept waving, so the cook made soup of them. It tickles a little.
# special:builder:cellar | ask | g-50 | m-1
! Your Majesty, I knocked on the cellar floor. It knocked back! May I dig there? Lamps and rope are fifty coins. | |
> yes 3 | m3 | Digby knocked a song on the cellar floor. Something down there knocked the second verse.
> no 2 | b-5 | Something knocks under the thick rug in the cellar, and very politely. The cook will not go down for flour.
# special:builder:music | ask | g-40 w-4 m2 | m-1
! My orchestra has waited thirty years for its first note! May we have a room, for forty coins and four planks? | |
> yes 3 | m2 | Alfonso's orchestra has played its first note. Now they are resting before the second.
> no 0 | g-12 | They wait in front of the gate now. The market carts wait behind the big drum.
# special:builder:workshop | ask | g-40 w-5 | m-2
! My machine ate my house, and it is very sorry! May it live under your garden? I need forty coins and five planks. | |
> yes 4 | w10 | Gulp the machine ate an old fence and gave back new planks. And one surprised hedgehog.
> no 0 | w-6 | He ate the other side as well. Then he found your woodshed, and he is very sorry.
# special:builder:post | ask | g-40 w-4 | m-1
! My snails are the fastest post in the land! May they live under your castle wall, for forty coins and four planks? | |
> yes 6 | g40 m1 | The snail post has brought its first letter to the king. It says: we are on our way.
> no 4 | g15 | On the way out Mabel's snails found a lost letter from your aunt. The birthday money was still in it.
`);
