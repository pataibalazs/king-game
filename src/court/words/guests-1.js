// What the first and the later visits of the guests cost, part one: from Anselm Almost to Stanley Ouch
COURT_TEXTS.push(`
# anselm-almost#0 | tempt | g50 | m-1
! My map is nearly right! May I sell it and share the money with you? |  |
> yes 3 | p-5 m-9 | You let Anselm sell his map. Families looking for your castle are stuck at sea.
> no 0 | g15 | His map led him into the treasury. He took it for an inn and paid for the night.
# anselm-almost#1 | ask | w-6 p3 | p-2
! I need planks and a strong duck. May I move the pond? |  |
> no 0 | - | A wet family climbed out of the pond and moved away, to a town with a better map.
# anselm-almost#2 | both | m3 | g30 m-2
! I'll pay you back if you say no. May I leave the extra land on my map? |  | Then here is your money. And I must rub out Pudding Hill. I liked it.
> yes 4 | g-30 | You kept the bigger map. Your neighbours want rent for their land.
> no 0 | - | He paid for his mistake. But half the town had packed a picnic for Pudding Hill.
# anselm-almost#3 | trap | b-3 p-2 | m1
! I'll need bread for the trip. May I take your men and my map to find them? | This way, men! No, this way! Is that the sea again? | Then please wave, in case they can see us.
? b-3 g40 | m1
> yes 4 | m-3 | One of the men came home. He says that Anselm is still turning the map around.
> no 2 | g30 | The lost neighbours came after all. They had thrown away the map and asked a cow.
# esme-gustaway#0 | risk | g-20 | p-1
! My wind can turn a mill or knock down a chimney. Will you buy a bag? |  |
> yes 2 60% | b12 | You bought a bag of wind from Esme. It turned the mill all night. We have a lot more bread!
> yes 2 40% | m-3 | You bought a bag of wind from Esme. It burst! All the clean washing flew away.
> no 0 | - | The porter held her foot. A gust came out of the bag, and now he is gone, too.
# esme-gustaway#1 | tempt | g50 | m1
! Shall we make the owners pay to get their hats back? |  | Then I will give them back for nothing. The bird stays in his.
> yes 2 | m-14 | People had to pay for their own hats. Now nobody takes them off when you go by.
> no 0 | g18 | The owners passed one of the hats round for you. It came back full.
# esme-gustaway#2 | ask | g-40 | b-2
! Will you pay for oxen to fetch your roof? |  |
> yes 2 | w12 | Your roof is home again. It has brought a chimney that is not ours, and a stork.
> no 2 | b-4 | It rained through the hole in your roof. The bread is soup now, but without a bowl.
> no 0 | - | The first cloud has already come in. It is raining on the breakfast rolls.
# edwin-nightlight#0 | ask | g-20 | b-3
! Will you buy a candle for my bedside? |  |
> yes 3 | b8 | A lost fishing boat saw Edwin's small candle and came home. It was full of herrings.
> no 0 | - | Edwin hummed all night. The baker did not hear the oven bell, and the rolls are black.
# edwin-nightlight#1 | both | b-4 m2 | m-1
! Your pantry guard looks brave. The food would be unguarded. May he come with me? |  | Then I will hum at the shadows. Very, very loudly.
> yes 1 | m1 | The brave guard met Edwin's monster. It was a coat. He arrested it all the same.
> no 2 | b4 | Edwin hummed so loudly last night that all the mice moved out of your pantry.
# edwin-nightlight#2 | ask | b-5 m4 | m-2
! The seal eats a lot of bread. May I keep him and feed him here? |  |
> no 0 | b-4 | On the way out the seal passed the pantry. He walks slowly, but he eats fast.
# edwin-nightlight#3 | gift | m3 | m-1
! May I wake everyone and show them the stars? | Up, up, everybody! It was there all those years! | Then go outside and look! You may borrow Teddy.
> no 0 | b-3 | He began with the baker. The baker looks up, and says "Oh", and the oven goes out.
# dagmar-deepboot#0 | trap | b-6 m-2 | m1
! I bet there's gold under it! May I pull the plug? | Stand back, everybody! Glug. |
? g40 | m1
> yes 1 | w-4 | The lake ran into the miller's cellar. He came to work by boat, up the stairs.
> no 2 | w5 | You left the plug in. Dagmar brought up a sunken boat for firewood instead.
# dagmar-deepboot#1 | tempt | g60 | m1
! Shall we sell everything I found in the lake? | One crown fits you! The piano is a bit wet inside. | Then I will hand out the boots. Who is "Bert, left"?
> yes 3 | m-16 | Half the town stood at the boot stall today. On one leg, reading their own names.
> no 0 | b4 | Bert hopped in at once. He was so glad of his left boot that he gave you his lunch.
# dagmar-deepboot#2 | both | w-6 m3 | b7 m-3
! We can fry the fish or save them. Shall I plug the lake with your logs? |  | Then please knock before you have a bath. And bring a pan.
> no 0 | - | There is fried fish for everybody. But the town had begun to call them by name.
# dagmar-deepboot#3 | trap | p-2 m-2 | m1
! The plug of the sea is as big as a church. May I give it a little pull? | Hold on tight! Oh. That was more than a little pull. |
> yes 2 | b-4 | The sea has gone down by one step. The harbour is a meadow now, with surprised crabs.
> no 2 | g25 | You left the sea plug alone. The harbour master sent a wet purse of gold.
# dash-mudgallop#0 | risk | b-2 | p-1
! My snail eats bread and takes wide turns. May he race in town if you feed him? | WHOOOSH! Are we past you yet? |
> yes 2 60% | g50 | You let Dash race his snail in town. Many guests came with gold. The snail is still running!
> yes 2 40% | m-3 | You let Dash race his snail in town. It ran over the wedding carpet. The bride slipped and fell.
> no 0 | - | A guard did not jump aside in time. He had an hour. He has gone home to lie down.
# dash-mudgallop#1 | ask | g-20 p3 | p-1
! We'll need money for lettuce. May we race again? |  |
> no 0 | - | The snail's trainer has given notice. From tomorrow he trains the mushroom.
# dash-mudgallop#2 | both | g30 m-1 | m2 p-1
! You could laugh and let us go. Shall I pay the fine instead? | Here's your money! I'll frame the fine! | Free! But your guard looks sad. He says he is going home.
> no 0 | - | The whole town laughs. The guard walked home so fast that he should pay a fine.
# dash-mudgallop#3 | gift | g40 | b-4
! May I pay for everything he ate? |  | Then we must flee! Quick! Quick!
> no 0 | - | At supper time they had fled as far as the kitchen door. The snail felt better then.
# aziza-manydunes#0 | ask | g-20 b9 | p-1
! Will you buy his dates so he can stand again? |  |
> no 0 | - | The stable boy could not look on. He carries half the dates now, and goes with them.
# aziza-manydunes#1 | risk | m1 | m-2
! Little Mountain can't see out of your crown. May he wear it round town? |  |
> yes 1 70% | m2 | You let Aziza's small camel wear your crown. He walked round the market, and everybody laughed.
> yes 1 30% | g-50 | You let Aziza's small camel wear your crown. He fell into the well. The jewels are gone.
> no 1 | b5 | You kept your crown. Mountain carried a bun instead. The crowd threw him more!
# aziza-manydunes#2 | ask | w-6 g60 | p-2
! Mountain's mother will pay to see where he works. May I have planks to widen your door? |  |
> no 0 | - | The doorkeeper told her. He and his brother are still running, and she only said "Oh".
# aziza-manydunes#3 | both | m2 g-20 | g20 m-2
! Nobody can get past to pay the gate tax. May he sleep there? |  |
> no 0 | - | The butterfly walked. The merchants pay at your gate again, but nobody says hello.
# caspar-corkwell#0 | ask | b-5 m1 | m-2
! We take bread for the postage. May I read myself to you? |  |
> yes 4 | g40 | Caspar's island thanks you for the soup. They sent forty coins in a bottle, and a button.
> no 0 | g-15 | A letter that nobody takes costs double. The postman was at the gate at once.
# caspar-corkwell#1 | gift | g40 | p-1
! We pay for every word. Will you write your reply on my shirt? |  |
> no 0 | - | Your young scribe cannot bear a blank page. He went along, with all his pens.
# caspar-corkwell#2 | risk | m1 | m-1
! Shall I pull the cork and let her out? |  |
> yes 2 50% | b9 | You let Caspar's aunt out of the bottle. She works in your kitchen now. We have much more bread!
> yes 2 50% | m-4 | You let Caspar's aunt out of the bottle. She told the whole town about all your mistakes.
> no 2 50% | g-15 | You did not let Caspar's aunt out of the bottle. She shouted all night, and your windows broke.
> no 2 50% | b4 | You did not let Caspar's aunt out. She shouted recipes through the bottle. The cook baked them all!
# caspar-corkwell#3 | both | p5 b-8 m-2 | m-1
! We'll need bread when we land. May we sail here in your empty bottles and stay? |  |
> yes 3 | g20 | Caspar's grandma sells her jam jar as a boat. "Only one owner," she says, "and very dry."
> no 3 | b5 | You kept your bottles. The islanders sent you their sandwiches for the trip.
# delphine-splashwell#0 | tempt | g50 | p-1
! I'll pay well! I can't steer. May I roll round your kingdom? |  |
> yes 1 | w-9 m-9 | You let the mermaid roll about. Her barrel broke eleven fences and ruined a tea party.
> no 0 | - | The man who turned her round had no brakes, either. They were last seen on the hill.
# delphine-splashwell#1 | gift | m2 p1 | m-1
! I've only got a tail. May I see one of your knees? |  |
> no 0 | w2 | Delphine asked the chair to bend a knee. It did, politely, and now it is firewood.
# delphine-splashwell#2 | both | b-4 m2 | b6 m-1
! You'll need bread for supper without me. May I climb out? |  | I stay in? Oh, good. Then he may warm it up a bit more.
> no 1 | m-2 | The fish soup sang all through supper. Nobody asked for a second plate.
> no 0 | - | There is a big pot of fish soup. It hums, and it asks for more pepper.
# delphine-splashwell#3 | tempt | g40 | m-1
! The bakery's at the bottom. May we pay to race down your hill? |  |
> yes 1 | b-12 m-7 | The bath tub won the race, and the bakery came second. All the rolls taste of soap.
> no 1 | g-15 | You stopped the hill race. The mermaids raced indoors and broke your stairs.
# bastian-paddlefoot#0 | ask | w-3 | p-1
! Passengers pay when we land. May I have planks to make a puddle ferry? |  |
> yes 2 | g40 | The puddle ferry sank today. All the guests stood up, paid, and walked the rest.
> no 0 | - | The first guest had waited since breakfast. He has gone to live in a dry country.
# bastian-paddlefoot#1 | ask | w-10 | m-2
! A bigger ferry will earn money every day. May I use your planks to build one? |  |
> yes 4 | p2 m1 | The new puddle ferry is longer than the puddle. Two people have moved in on the deck.
> no 0 | g-12 | The duck threw him off, right at your gate. You had to buy him dry trousers.
# bastian-paddlefoot#2 | risk | b-2 | p-1
! The duck wants to be captain, and she wants her wages in bread. Shall I give her the job? |  |
> yes 3 60% | g50 | You gave the duck a job as captain. She sails rich people over a puddle. They pay a lot!
> yes 3 40% | m-3 | You gave the duck a job as captain. She flew south for the winter. Her guests are very cross.
> no 0 | - | One guest got so dizzy that he walked home the wrong way. He is still walking.
# emmet-undercanvas#0 | ask | b-4 m1 | m-2
! I'm hungry. May I have some soup with seven spoons? |  |
> yes 1 | w6 | The one man in the tent said thank you. He carried in your logs, with sixteen hands.
> no 0 | p-1 | A guard looked into the tent to count him. He liked it in there and has not come out.
# emmet-undercanvas#1 | ask | w-5 p1 m1 | p-1
! May I have wood to make my tent bigger? |  |
> no 0 | - | Emmet's left side was somebody else, with a grey moustache. He packed a bag and left.
# emmet-undercanvas#2 | both | p9 b-12 m-3 | g20 m-2
! We'll need lots of bread for the goat. May we all live here? |  | Then I am one person again. Hello! Here is some money for the soup.
> no 0 | - | He paid for one bowl, out of eleven pockets. The town already misses the goat.
# emmet-undercanvas#3 | both | b-4 m1 | b5 m-2
! Grandpa wants four dinners for himself. Shall we believe him and feed him? |  | Then we pull! Out come Grandpa, his cheese, and a lot of bad words.
> yes 2 | m1 | Grandpa ate all four dinners by himself. He really was alone in there.
> no 0 | - | The cheese feeds the whole kitchen. The bad words have reached the school.
# agatha-longreed#0 | ask | g-20 b10 | b-2
! I'll pick your highest apples. Will you pay for a new foot for my stilt? | Catch! Catch! You're not very good at this. |
> no 0 | - | She looked in at the cook. He screamed, and the pies went out by the other window.
# agatha-longreed#1 | risk | w-4 | p-1
! Turns are tricky. May I use your planks for stilt lessons for the guards? |  |
> yes 3 60% | w11 | You let your guards learn to walk on stilts. From up there they saw a thief with our lost logs!
> yes 3 40% | m-2 | You let your guards learn to walk on stilts. They walked into all the washing. People are cross.
> no 0 | - | A guard went out to look at the cow. The farmer needed a man, and the cow liked him.
# agatha-longreed#2 | trap | m-2 | m1
! The stork made me ask you. Will you let him marry me? |  |
? m3 | m1
> yes 3 | w-5 | Agatha's stork has built a nest on your chimney, with your fence. The smoke stays in.
> no 0 | w5 | The stork took it like a gentleman. He pulled down his new nest and left it here.
# agatha-longreed#3 | both | m3 b-4 | b4 m-2
! You'll lose the pears she picks for your bread. May she walk on the ground? |  |
> no 0 | - | She picked all the high pears for you. One of them fell on you, and not by accident.
# conrad-halloo#0 | tempt | g40 | p-1
! I'll pay well. Well. Ell. May I shout in your cellar among the jam jars? |  |
> yes 1 | b-10 m-7 | All the jam jars in your cellar have cracked. Cracked. Acked. Even the plums heard it.
> no 0 | - | He hired your doorman instead. The man always says everything twice. Twice.
# conrad-halloo#1 | risk | - | m-1
! The echo might cook or he might just shout. May I open the jar? |  |
> yes 2 50% | b11 | You let Conrad open the jar. The old cook's voice came out. It shouts, and our cooks bake fast!
> yes 2 50% | m-3 | You let Conrad open the jar. The old cook's voice shouts all day: "Who ate my pie?" People are tired of it.
> no 2 60% | b4 | You did not open Conrad's jar. The voice in it still wanted its pie. So somebody left us a pie!
> no 2 40% | b-3 | You did not open Conrad's jar. The voice in it shouted all day. Our cook got nervous and burnt three pies.
# conrad-halloo#2 | ask | w-5 m1 | m-1
! May I have oak planks for a barrel to catch it? |  |
> no 1 | b-5 | Your echo said yes all day long. There are now nine Royal Tasters of Pie.
# conrad-halloo#3 | trap | m-2 | m1
! Just speak, even with your mouth full! May I share your wise words in every market? |  |
? m3 | m1
> yes 3 | m-4 | Your echo is in every market now. It says: "Is it lunch yet?" King Duncan has bought two.
> no 3 | g18 | Your "No" sells well at the markets. Shy people take Conrad's jar home and open it when the aunts come.
# earl-pinchpot#0 | ask | w-2 | g-20
! May I have some wood to plug the spout? |  |
> yes 2 | g30 | The earl has paid for his cork with a silver spoon. It was his bed, so be kind to it.
> no 0 | - | He sneezed tea all over the golden carpet. The cleaner charges by the spot.
# earl-pinchpot#1 | tempt | g40 | m-1
! I'll pay you well. Will you ban tea? | Not one cup! I will sleep like a baby in a tea pot. | Then stir gently, at least.
> yes 2 | m-16 | No tea for two days! Forty aunts are at your gate with empty cups, and they look at you.
> no 0 | g18 | Forty aunts had listened at the door. They passed the sugar bowl round, and it rang.
# earl-pinchpot#2 | both | b-5 p1 m1 | b4 m-1
! The cook says you'll lose your soup. May I live in your soup pot? |  |
> no 0 | - | The cook made a big soup, for joy. The earl looks on from his spout, and sighs.
# earl-pinchpot#3 | both | p5 b-7 m-1 | m-1
! Your cups must go on the floor. May they live in your cupboard and have some bread? |  |
> yes 2 | m-1 | You drank your tea this morning, and a cousin of the earl shouted "Occupied!"
> no 3 | b4 | The earl's cousins live at the sweet shop now. They pay their rent in sugar.
# alma-fairweather#0 | ask | w-4 m1 | m-2
! Puff can practise climbing here. May I have planks for a ladder? |  |
> yes 2 | b7 | Puff got as high as a chair and rained for joy. Beans are growing out of your carpet.
> no 0 | b-3 | Puff the cloud held in all his rain, for fear. He was over the flour when he let go.
# alma-fairweather#1 | gift | m3 | m-1
! Would you like to hear his tiny thunder? |  |
> no 0 | g12 | A pink sky at noon! All the painters came running, and they stayed for supper.
# alma-fairweather#2 | ask | g-20 b10 | b-5
! Puff could water your dry fields. Will you buy him a longer string? |  |
> no 0 | - | On the short string he only rains on her hat. The beans in the dry fields look on.
# alma-fairweather#3 | both | b6 m-3 | m1
! The clouds will water your plants, your bed and you. May they come inside? |  |
> no 2 | g-20 | Forty clouds lay in the street as fog. Two tax men met in it and taxed each other.
# archibald-firstfoot#0 | trap | w-2 m-2 | m1
! Anything under my flag belongs to me. May I use your wood to put it up? |  |
? w-2 m2 | m1
> yes 3 | g-40 | You let Archibald fly his flag. Now he wants rent for your castle.
> no 0 | w3 | His flag pole will not come out of the floor again. He says that you may discover it.
# archibald-firstfoot#1 | gift | m1 | m-1
! A woman is washing socks in it. Shall I tell her there's a river? |  |
> yes 2 | g30 | The woman at the river was so proud of being discovered that she takes entry money.
> no 2 | g-8 | The washerwoman heard last of all that her river had been discovered. She charges double for your socks now.
# archibald-firstfoot#2 | tempt | g40 | m-1
! May I sell tickets to watch them queue? |  |
> yes 2 | m-14 | Strangers threw nuts at the people in your queue. The miller caught two, but he is not happy.
> no 0 | b4 | He left the nuts that strangers were to throw at them. They taste better at a table.
# archibald-firstfoot#3 | ask | b-4 p2 m1 | m-2
! I've also discovered hunger. May I stay here and have some bread? |  |
> no 0 | b-4 | He discovered yours. He put a small flag into it, and then it was his.
`);
COURT_TEXTS.push(`
# hulda-underbridge#0 | ask | w-7 p4 | p-2
! My bridge ends halfway across the river. May I have wood to finish it? |  |
> no 0 | - | The brothers who sell nets jumped. They like it on the other side, and stay there.
# hulda-underbridge#1 | both | b7 m-2 | m2 b-5
! The poor woman there must bake them. May I charge a pancake for each crossing? | One pancake for each crossing! She has run out of eggs and of nice words. | Then nobody pays, and everybody just eats. She likes the company.
> no 0 | - | The whole street came over for pancakes. First the flour went, and then the jam.
# hulda-underbridge#2 | risk | - | p-1
! Some like a fright. Some have weak hearts. May I growl once a day? | Grrr! Oh dear. Are you all right? Do sit down. |
> yes 2 60% | g40 | You let Hulda growl at people on her bridge. They love it! They pay to cross it twice.
> yes 2 40% | p-1 m-2 | You let Hulda growl at people on her bridge. A tailor was so afraid that he ran away for ever.
> no 0 | - | The wave was worse than the growl. A pastry cook saw it and has moved to the hills.
# count-jasper-beetroot#0 | tempt | b9 | m-1
! You get all the carrots. May I work in your field at night? |  |
> yes 3 | b-10 m-7 | All your beetroots are as white as snow. Each of them has two small holes.
> no 2 | b5 | The count did ask a carrot, at midnight. The whole bed was so shocked that it jumped out of the ground.
# count-jasper-beetroot#1 | both | b-5 m2 | b2 m-1
! Eat all the garlic bread yourself! May I hide behind the throne until you're done? |  | Then I will hang from the lamp again, and your guests can chew at me.
> no 0 | - | The guests saw him up there and lost their hunger. There is garlic bread left over.
# count-jasper-beetroot#2 | both | m2 | m-2
! Tell me the truth, friend. Does my hair look all right? |  |
> yes 2 | g-20 | The count went to a ball with a nest in his hair. He wants the money for his ticket back.
> no 3 | g30 | The count had his hair cut, after three hundred years. The barber found a gold ring and an owl.
# count-jasper-beetroot#3 | ask | g-20 b9 | b-3
! I'll dig up more potatoes after some sleep. Will you buy me thick curtains? |  |
> no 0 | - | The cook came for her coat and found a count in it. She was carrying the pies.
# juno-the-small-moon#0 | ask | w-7 m5 | m-3
! May I have planks for a ladder back to the sky? |  |
> no 1 | b5 | The moon shone in your bedroom all night. The hens took it for another day, and laid another round of eggs.
# juno-the-small-moon#1 | trap | m-3 | m1
! I only weigh as much as a church. Could your guards toss me back up into the sky? | One, two, three! Wheeeee! |
? m3 | m1
> yes 1 | g-30 | All your guards lie in bed since they threw the moon. The doctor charges by the back.
> no 1 | g-10 | It was very dark last night without the small moon. An owl did not see your window, but she heard it.
# juno-the-small-moon#2 | gift | m3 | m-1
! May I look in at your window at night? |  |
> no 0 | g-10 | They do not quite meet in the middle. You had to order new ones, with stars on.
# juno-the-small-moon#3 | both | m4 b-4 | w4 m-2
! The bakers will be too tired to bake your bread tomorrow. May everyone stay up to watch me? |  |
> yes 2 | w-4 | The town looked at the moon until four. Today the woodcutter leaned on a tree, and both snored.
> no 0 | - | The woodcutter slept and is up early. The children had already painted their lamps.
# knut-rattleby#0 | ask | w-5 m4 | m-2
! May I have logs to make a fire? | Listen! My teeth have stopped. Oh. There they go. |
> no 0 | g12 | Knut clacks with a very good beat. The weavers next door have never worked so fast.
# knut-rattleby#1 | ask | b-5 w8 | p-1
! After a meal I'll carry in your wood. May I have potatoes? |  |
> no 0 | - | The new maid had asked where the soup went, and he showed her. She has gone home.
# knut-rattleby#2 | both | b-4 m2 | m-1
! May your guards trade bread and sausage for my bone? | Good dog! Wait! He's running away with the rest of me! |
> no 3 | b5 | The dog looked everywhere for a good place for Knut's bone. He has dug up all your potatoes.
# fenella-molar#0 | ask | w-7 | m-1
! I'll pay rent every day. May I use your planks for shelves to store teeth here? |  |
> yes 3 | m2 | Fenella's teeth chatter on their shelves at night. The babies think it is rain, and sleep.
> no 1 | b-4 | Fenella left one bag of teeth open in your kitchen overnight. The ham is gone, and very neatly.
# fenella-molar#1 | tempt | g50 | m-1
! A rich man wants the tooth. Shall we sell it to him? | Sold! Mind the hole in it. He loved sweets. |
> yes 3 | w-10 m-9 | The giant came for his tooth. He knocked first, and that was the end of your gate.
> no 3 | b7 | The giant has his tooth back and can chew again. He sent you half of his lunch, on two carts.
# fenella-molar#2 | both | w6 m-3 | m2 w-3
! My wall saves wood but bites the milkman. May it stay? |  |
> yes 4 | g30 | The wall of teeth bit a thief last night. He left us his purse, his lamp and his trousers.
> no 0 | - | The piano needed a wooden lid, or it would sing along. The milkman dances at last.
# ingrid-insole#0 | ask | w-5 m3 | m-2
! May I have planks for a roof over my boot? |  |
> no 2 | b5 | It rained into Ingrid's pot until the soup came down the hill. The whole lower town ran out with bowls.
# ingrid-insole#1 | ask | w-3 | p-1
! May I have wood for a huge sign saying someone lives here? |  |
> yes 3 | w10 | The giant has read the sign on his old boot. He said sorry with a whole tree and hopped home.
> no 0 | - | A guard walked her home and met the next foot first. He now lives under a bridge.
# ingrid-insole#2 | tempt | p3 g20 | m-1
! We'll all pay rent. May my sisters move into the right boot? |  | Then they must stay in the glove.
> yes 4 | p-8 m-7 | The giant put on both boots and went for a walk. Ingrid waved from the left one.
> no 3 | g20 | The giant found his right boot, and nobody was in it. He left a golden button as thanks, as big as a plate.
# hubert-toadstool#0 | both | p3 b-4 m-1 | b8 m-3
! May we hide in your cellar and eat some bread? |  | Faster, boys! She's coming!
> no 0 | - | The lady met them at the gate. There is supper for all, but nobody looks at his plate.
# hubert-toadstool#1 | tempt | g40 | m1
! The fairies pay well. Anyone who steps inside must dance all week. May they stay? |  |
> yes 2 | b-12 m-6 | The baker stepped into the fairy ring. He waves each time he comes round, but he bakes nothing.
> no 0 | g12 | The fairies fell at every corner and gave up. They dropped a lot of very small money.
# fenwick-furlong#0 | risk | - | p-1
! May I hide here till the full moon passes? | Quick, lock the door! Please. Oh no, it's started! |
> yes 2 60% | m3 | You let Fenwick hide here at full moon. He was a very nice wolf! He ironed all your flags.
> yes 2 40% | b-8 | You let Fenwick hide here at full moon. He asked the whole street to supper. They ate your bread.
> no 0 | - | He held the town gate open so politely that the barber had to go through it.
# fenwick-furlong#1 | ask | b-4 | b-3
! May I hide here with a cake to keep him busy? |  |
> yes 3 | g50 | The polite man thanked everybody who had ever paid a tax. Some cried and paid twice.
> no 0 | - | The polite man baked the cake himself, so as not to be a trouble. With your flour.
# frank-glassby#0 | ask | m-2 | p-1
! Your guests might cry a little. May I hang in your hall? |  |
> yes 3 | g50 | The mirror told a duke that his purse has a hole. He was so glad that he shared the rest.
> no 0 | - | On the way out he told a footman the truth about his singing. The footman left, too.
# frank-glassby#1 | both | b6 m-2 | m1
! Your cook will be proud. The guards will cry. May I tell them the truth? |  |
> no 2 | b-4 | The cook knows that you told nobody how strong she is. It is cabbage again. Tomorrow, too.
# frank-glassby#2 | tempt | g50 | m1
! The mayor will pay us to keep quiet. Shall I hold my tongue just once? | I won't say a word. | Mr Mayor, your trousers are open at the back. Nice little ducks!
> yes 1 | m-14 | The mayor gave his long speech with open trousers. Now he asks who knew about it.
> no 0 | g15 | The mayor ran to your tailor at once. He bought two pairs, and a very long coat.
# frank-glassby#3 | risk | g-20 | m-1
! I might see more. Maybe too much. Will you pay for new glass? |  |
> yes 3 60% | g50 | You bought Frank new glass. Now the count can see himself in it. He was so happy that he paid in gold!
> yes 3 40% | m-3 | You bought Frank new glass. Now he sees everything, and he tells all secrets. People are cross.
> no 0 | b4 | The count had only heard "elegant". He bowed, and left you a sack of his family.
# fridolin-flurry#0 | risk | b-1 | p-1
! I'd like some bread too. May I wait for spring in your warm kitchen? |  |
> yes 3 50% | m4 | You let Fridolin the snowman wait in your kitchen. Spring came, and he gave her his carrot. How sweet!
> yes 3 50% | b-8 | You let Fridolin the snowman wait in your kitchen. He melted near the oven. Our flour is all wet.
> no 0 | - | The kitchen boy was to give the letter to spring. He has gone south to look for her.
# fridolin-flurry#1 | trap | g-50 m-2 | p-1
! Just buy me ice every day and a fan. Everyone will love it! May I stay for summer too? | Thank you! Only one question: what is a sunburn? |
? g-40 m3 | p-1
> no 0 | - | The ice man was already at the gate with eleven carts. He drove on to a warmer king.
# fridolin-flurry#2 | both | w-5 m3 | w2 m-2
! You'll need new planks for the floor. May I stay with the children? |  |
> no 0 | - | He left his arms and his broom in the wood basket. The children waved for him.
# jellaby-of-the-jar#0 | gift | b8 | p-1
! I grant three wishes, all about jam. Would you like some jam for your first wish? |  |
> no 0 | - | The maid closed the jar. First she wanted to lick the lid. Now she sits in the jam.
# jellaby-of-the-jar#1 | trap | b3 m-3 | b2
! I can cover just the bread or even the cats! Want heaps of jam on everything? |  |
? b9 | b2
> yes 1 | m-4 | Two neighbours shook hands on Monday, with jam. They have to do everything together now.
> no 0 | - | There is fresh bread with jam. And you can still sit down afterwards.
# jellaby-of-the-jar#2 | ask | w-4 b10 | b-5
! I'll fill it with jam! Will you use your wood to wish me a barrel? |  |
> no 0 | - | The jam went with him, out of loyalty. All that is left in the pantry is mustard.
# gloria-glimmer#0 | ask | m-1 | m-2
! I only scream until midnight. May I sleep in your room? |  |
> yes 2 | g50 | A robber climbed in while Gloria was screaming. He threw his sack at her and ran.
> no 0 | b-4 | She ran off with her eyes shut, through a wall and the cook. The cook had the eggs.
# gloria-glimmer#1 | trap | g-40 | -
! Everyone will cheer! Shall I throw your best vase at it? | Take THAT! Oh. Now there are forty of them. |
? m3 | -
> yes 1 | m-4 | Gloria met forty small ghosts in the broken mirror. She has moved into a jug, for good.
> no 0 | g20 | Your best vase stayed whole. The maid had to dust it, and found a purse in it.
# gloria-glimmer#2 | both | m2 b-4 | b3 m-1
! Everyone will miss work, even your bakers. May I teach them to be brave at midnight? |  |
> yes 3 | g20 | The brave children looked under all the beds in town. They found many coins, and Uncle Otto.
> no 0 | - | The children slept well and pulled up a whole field. They said "boo" to each turnip.
# gordon-drizzle#0 | both | m2 w-5 | w3 m-2
! The roof will leak and need new beams. May I have a week off? |  |
> no 0 | - | The beams stay dry, so the new ones can go to the stove. He spat in your direction.
# gordon-drizzle#1 | gift | m2 | m-1
! Would you like this shell from my holiday? |  |
> yes 3 | g20 | A duke held Gordon's shell to his ear and heard him snore. He wants to buy the other half.
> no 0 | g-10 | The pigeons did not want it, either. They dropped it, and your window was in the way.
# gordon-drizzle#2 | ask | w-4 p1 m2 | m-2
! The bucket needs planks for a little roof. May I stay on holiday? |  |
> no 2 | b-4 | Gordon and the bucket do not speak. Each waits for the other to begin, and the rain comes into your pantry.
# hob-nob-and-jib#0 | ask | g-30 p2 m1 | m-2
! Will you buy us coats so we can stop sharing? | Hooray! But now nobody's tall! Quick, back in! |
> no 0 | g-12 | On the stairs the belly went left and the feet went right. Between them was a mirror.
# hob-nob-and-jib#1 | risk | m1 | p-1
! Everyone can bet on who wins! May they race across the market? | On your marks! No, Nob, that is MY leg! | Then I go on standing on Nob. Sorry, Nob.
> yes 1 50% | g40 | You let Hob, Nob and Jib race at the market. People made bets, and you got half of the gold!
> yes 1 50% | b-8 | You let Hob, Nob and Jib race at the market. They all fell into the egg stall. What a mess!
> no 0 | - | A man had come all the way to take the bets. He took the next cart home instead.
# hob-nob-and-jib#2 | trap | g-20 | p-1
! We can see over and under it! Will you pay us to guard your gate? | Attention! Jib, that means you, too. Yes, down there. |
? g-20 m2 | p-1
> yes 2 | b-9 | A thief walked past the new guards at belly height. Nob said good evening to him.
> no 0 | - | The old gatekeeper had already said goodbye to everybody. So now he has to go.
# hob-nob-and-jib#3 | risk | b-3 | m-1
! Our coat's a little dry. May Jib have a birthday cake with candles? | Blow, Jib, blow! Oh. There goes my shoelace. |
> yes 1 60% | m4 | You gave Jib a birthday cake with candles. He blew them all out. Everybody sang for him!
> yes 1 40% | w-5 m-1 | You gave Jib a birthday cake with candles. The long coat caught fire. A bench burnt, too.
> no 1 | g12 | Hob passed a birthday bun down to Jib, but it never got past Nob. In the end they bought the whole tray.
# ignatius-lock#0 | risk | b-2 | p-1
! I eat bread every day. May I guard your gold inside me? |  |
> yes 3 60% | g50 | You let Ignatius the chest guard your gold. Everybody is afraid of him. Even old debts got paid!
> yes 3 40% | g-50 | You let Ignatius the chest guard your gold. He guards it from you, too! You cannot get it back.
> no 0 | - | He gave the porter a kiss goodbye. The porter wants to work far away from furniture.
# ignatius-lock#1 | tempt | g60 | m2
! The baker's name is on it. Shall we keep the money? |  | Then the baker can have it back. It is only a bit wet.
> yes 2 | m-16 | The baker saw his own purse on your belt. It was the money for his daughter's wedding.
> no 2 | b6 | The baker has his purse back, and his daughter got married today. The top half of the cake is for you.
# ignatius-lock#2 | both | g-30 m1 | g20 m-2
! Will you forgive me and let me keep what I ate? |  |
> yes 4 | g20 | The cursed chest was so glad about your kind words that it cried. Coins, mostly.
> no 0 | - | It all came up again, and rolled. The guests in the front row would like a towel.
# opal-knockwell#0 | trap | g-40 | m-1
! No wall needed! Will you buy a fine wooden door? |  |
? g-40 w7 | m-1
> yes 2 | m-3 | Your new door stands alone in the hall. Eight people are waiting behind it to be let out.
> no 0 | w5 | Her door does not fit through your door. She left it here, and it burns very well.
# opal-knockwell#1 | ask | w-7 g60 | p-2
! May I use your planks to sell him four walls too? |  |
> no 0 | - | The man with the new door knocked all day. Nobody was in, so he has moved away.
# opal-knockwell#2 | tempt | g40 | p-1
! Nobody's noticed they can walk round it. Shall we charge them to go through? |  |
> yes 2 | m-14 | A child walked around the door in the field. The whole queue watched, and nobody said a word.
> no 0 | - | The last man had just gone through. Now nobody knows on which side he is.
# opal-knockwell#3 | both | m2 b-4 | b2 m-1
! A door for the mouse leads straight to your cheese and bread. May I cut him a tiny one? |  |
> no 0 | - | The cheese is still whole. But the bell rings all night, and it is always the mouse.
# lord-ludo-crustworth#0 | ask | b-5 m3 | m-1
! We'll need your bread for samples. May I show everyone how to make sandwiches? |  |
> no 2 | b-4 | Lord Ludo's secret is out. It was the crumbs. Now the whole town eats in bed, and half of it gets lost there.
# lord-ludo-crustworth#1 | both | g40 m-2 | m1 b-3
! The children love it. May I make a law and fine him? |  |
> no 0 | - | The children hold it with both hands and drop half. The dogs have never been so happy.
# lord-ludo-crustworth#2 | trap | b-5 m-1 | m1
! Even the bakers will be glad of a rest. May everyone stop work to mourn my sandwich? |  |
? m3 | m1
> yes 1 | b-5 | The town was sad about a sandwich all day. The dough was left alone and climbed out the window.
> no 0 | b5 | So nobody stopped work. The dough stayed in its bowl and will be rolls by noon.
# lord-ludo-crustworth#3 | ask | b-6 | p-1
! I'll put an extra slice in the middle! May I try it with your bread? |  |
> yes 4 | g60 | The sandwich with THREE breads is here! Nobody can open the mouth so far, so they pay to look.
> no 0 | - | His servant was ready. He has left to look for a king with a bigger mouth.
# phoebe-lickwell#0 | ask | g-50 | m-1
! We earn money on every letter. Will you pay to print your face on stamps? |  |
> yes 3 | m2 p1 | People lick the back of your head every day now. An aunt got a letter and moved here at once.
> no 3 | g-12 | All the letters with the duck on them flew south to the pond. The postman had to buy boots and a net.
# phoebe-lickwell#1 | tempt | g50 | m-1
! Rich buyers love seeing your legs in the air. Shall we sell the stamps? |  |
> yes 3 | m-14 | Everybody has your upside-down stamp now. When you walk by, people stand on their heads.
> no 0 | g-12 | The printer turned every single one by hand. He charges by the turn.
# phoebe-lickwell#2 | ask | b-4 g40 | g-20
! Everyone will need food for missing lunch. May they all lie down and look for my stamp? |  |
> no 0 | - | A guest came in and sat down. He has gone again, with your dear stamp on his trousers.
`);
COURT_TEXTS.push(`
# quentin-linger#0 | gift | m2 | m-1
! May Bernard and I join the queue again? |  |
> no 1 | g10 | Quentin was done here too early, so he queued at every stall in the market. At the front he always had to buy.
# quentin-linger#1 | tempt | g50 | m-1
! Nobody knows what we're waiting for. Shall we sell tickets before they ask? |  |
> yes 1 | m-16 | The first man in the queue got to the front at last. It was a wall. He had brought flowers.
> no 1 | g15 | The queue behind Quentin stood there until dark. People got hungry, and your baker sold out three times.
# quentin-linger#2 | both | b5 m-1 | m1 b-3
! The baker will pay in rolls. Shall we fine him for serving a wooden man first? | Here come the rolls. Bernard, wait your turn! | The baker didn't even blink. He knows what he did.
> no 0 | - | The baker likes a quiet customer. He gave Bernard all the rest for nothing.
# quentin-linger#3 | ask | w-5 g50 | g-10
! I'd pay to stand in it! May I have wood for posts to start a queue? |  |
> no 0 | - | He waits in the doorway. The merchants with the taxes wait behind him, very politely.
# osmund-threeroof#0 | ask | w-8 p5 | p-2
! May we have planks to build another house in Nook? |  |
> no 0 | - | A family had already packed for house number four. They have gone to a town with five.
# osmund-threeroof#1 | trap | g-30 m-1 | m-1
! The village will love it! Will you pay for a gold chain for her? | It goes round her four times. She has already pecked it. |
? g-30 m3 | m-1
> yes 3 | m-3 | The hen of Nook has sold her golden chain for corn. The corn is gone, too. She looks round.
> no 0 | b3 | He left both votes with your cook. They were very fresh.
# osmund-threeroof#2 | both | m2 b-5 | w6 m-2
! Our hen will stop laying eggs for your baker. May I be mayor again? |  |
> no 0 | - | The hen stays mayor. All of Nook chops from four on, and yawns. We can hear it here.
# osmund-threeroof#3 | ask | w-7 | p-1
! May we have planks for a town gate? |  |
> yes 4 | g50 | Nook has a gate now, but no wall. Everybody goes through it and pays, because it looks so grand.
> no 0 | - | One of them walked in, looked round, and walked out again. The road goes both ways.
# ned-nearly#0 | trap | b-7 m-1 | -
! Everyone will love the soup I'll give away! May I take your place while you nap? |  |
? m2 | -
> yes 1 | g-30 | The false king gave free soup to everybody who can hold a spoon. They have kept the spoons.
> no 0 | b3 | He left his crown on the table for you. It came from the baker, and it is still warm.
# ned-nearly#1 | risk | - | p-1
! I don't always check what's inside. May I open more things for you? |  |
> yes 2 60% | m3 | You let Ned open things for you. He opened a jar of jam. Eighty people clapped, and his mum cried.
> yes 2 40% | b-8 | You let Ned open things for you. He opened the gate of the goose farm. The geese ate our cabbages.
> no 0 | - | Ned had tied the ribbon to a merchant's coat. The man is gone, bow and all.
# ned-nearly#2 | tempt | g60 | m1
! Would you like the bag of gold he gave me? | He bowed as well. I will keep the bow. | Then I will run after him. This beard is not made for running.
> yes 3 | w-12 m-9 | The duke came with a cart to fetch your stairs. It seems that you sold them to him.
> no 2 | g20 | The duke got his bag back from a panting man with half a beard. He laughed so much that he paid for the show.
# ned-nearly#3 | ask | b-4 g50 | g-20
! I'll need lots of your dinner soup. Shall I dip my beard again for money? |  |
> no 0 | - | The guests had come to see the beard. They put their coins back into their pockets.
# judge-lettice-marrow#0 | both | m3 b-5 | b6 m-2
! Nobody can eat the vegetables until I decide. May I judge who's right? |  |
> no 0 | - | The soup is excellent. But half the kitchen had bet on the tomato.
# judge-lettice-marrow#1 | ask | b-3 m3 | m-2
! That means no onion soup for supper. May I lock up all the onions? |  |
> no 0 | g-10 | The onion is back at the market. Nobody can see the prices for tears.
# judge-lettice-marrow#2 | trap | g-40 m-1 | b1
! Think how everyone will smile! Will you pay for a tiny gold crown? |  |
? g-40 m3 | b1
> yes 3 | m-3 | More people bow to the potato than to you. They say it makes fewer mistakes.
> no 0 | - | The cook made you a potato cake from it. You left the nose on your plate.
# judge-lettice-marrow#3 | both | m2 b-3 | b6 m-2
! You'll miss out on bean soup for lunch. May I send the beans home? |  |
> no 3 | m1 | The man with the beans in his bed has given up his job. He sells soup out of the window.
> no 0 | - | The cook picks the bed for her soup. The man had hoped to get up first.
# olive-squeezley#0 | ask | w-4 g40 | p-1
! I'll pay you for planks for a very big door. May I open an office here? |  |
> no 0 | - | One of your scribes is a maybe, too. He went with Olive to office number eleven.
# olive-squeezley#1 | gift | g30 | p-1
! You'll get a share of my sales. Shall I give myself my job back? |  |
> no 0 | - | Now she has two stalls and shouts at both. The cider man packed up and left town.
# olive-squeezley#2 | tempt | g50 | m-1
! The story isn't true. May I charge double for the water? |  |
> yes 2 | m-16 | The town has found out about the water. There was no pirate in the story, either.
> no 0 | g14 | The story has a desert in it. Afterwards the whole queue ran to the inn to drink.
# olive-squeezley#3 | risk | w-3 | m-1
! May I have wood to build a new shop? |  |
> yes 3 60% | g60 | You gave Olive wood for a new shop. Her frog looks at people until they buy more. You get gold!
> yes 3 40% | m-3 | You gave Olive wood for a new shop. Her frog ran away with the money box. Olive is very sad.
> no 0 | b4 | The frog found new work before she did. He keeps the flies off your cakes.
# magnus-oompah#0 | ask | w-4 m4 | m-1
! My tuba shakes windows loose. With planks to hold them in, may I play here tonight? |  |
> no 0 | g-10 | Magnus played one small note. It went round the hall twice and took a lamp with it.
# magnus-oompah#1 | ask | g-20 | m-1
! Will you buy me a tiny flute so she can see me? |  |
> yes 2 | m3 | Magnus played his tiny flute, and his wife saw his face. "Oh," she said. "There is more of you."
> no 1 | b-4 | Magnus's wife kissed the tuba good night, and it kissed back. The bakery next door lost a whole tray of buns.
# magnus-oompah#2 | tempt | w11 | -
! The sheep field is right behind the old trees. May I blow them down for firewood? |  |
> yes 1 | b-12 m-7 | One pah too many: eleven sheep flew over the hill. They can stand again, but do not want to.
> no 0 | b-4 | He blew once. The cook is still looking for the dumplings, and for the table.
# magnus-oompah#3 | gift | m3 | m-2
! May I play the "pah" so everyone can sleep? |  |
> no 1 | b-4 | The town lay awake all night and waited for the pah. This morning the baker put salt on the jam rolls.
# odette-shushby#0 | ask | m-1 | m-2
! Everyone would have to whisper till noon. May I push the babies round your hall? |  |
> yes 3 | p2 | Two more mothers have heard about your quiet hall. They have moved here, on tiptoe.
> no 0 | b-3 | Number three woke the other four. In the kitchen the big cake heard them and sat down.
# odette-shushby#1 | ask | b-5 m3 | m-2
! My babies all said their first word today. It was "no"! May we have bread? |  |
> no 0 | p-1 | All five said it back to you, for an hour. A footman has gone home to his own mum.
# odette-shushby#2 | trap | b-7 | m1
! The baby with the beard promises to make us all smile. May he have all your milk and honey? | Here is your bottle, little one. ...He burps like a bear. | Out, Uncle Bert! You are fifty-two!
? b-7 m3 | m1
> yes 2 | b-6 m-2 | The baby with the beard has asked for cheese, slippers and a chair by the fire.
> no 0 | b4 | Uncle Bert had to turn out the pram. Your honey was in it, and two of your hams.
# odette-shushby#3 | both | m3 | m-2
! Nobody would watch your silver. May I borrow your guards to catch the babies? |  |
> yes 1 | g-40 | Five guards ran after five babies. They held the door for a thief with your silver.
> no 2 | g20 | One of Odette's babies crept under your throne. She came out with coins and an old sweet.
# lola-lightfinger#0 | gift | g40 | g-20
! Otherwise I'll sink it in the river. May I put it back? |  |
> no 0 | - | She carried it all home again. You waved after your own candlesticks, and the goose.
# lola-lightfinger#1 | both | m-2 | m1
! Your guards slept through it all. Shall I tell them? | They woke up! They were very red under their helmets. | Good. Let them sleep. I also washed the cups.
> yes 3 | g40 | Your guards have not blinked since Lola's visit. They caught two thieves and a surprised cook.
> no 3 | g-20 | Your guards slept so well that somebody took the clock. For once it was right.
# lola-lightfinger#2 | risk | m1 | p-1
! Shall the town leave its windows open for me to wash up? |  |
> yes 2 60% | m2 | You told the town to leave its windows open for Lola. She washed all the plates! People are happy.
> yes 2 40% | g-50 | You told the town to leave its windows open for Lola. Other thieves came in, too, and took your gold.
> no 0 | - | She sighed at one window on the way home. The man behind it is packing.
# lola-lightfinger#3 | ask | g-20 p1 | g-30
! Will you pay me for quiet work with lots of keys? |  |
> yes 4 | g40 | Lola has all the keys now, and she counted your gold. You have more than you thought.
> no 0 | - | She tidied your treasury, too. It looks lovely, and nobody can find half of it.
# little-lorimer#0 | trap | b1 m-3 | m-1
! You ordered it when you were six. A lovely breakfast! Shall I open it? | Mind your nose! | Then I will carry it down again. See you in spring!
? b1 m1 | m-1
> yes 1 | g-30 | The egg was opened yesterday. The hall is closed, and the guards want new noses.
> no 2 | b5 | Lorimer put your old egg down in the yard to rest. The foxes have left the country, and the hens lay again.
# little-lorimer#1 | ask | g-20 m4 | m-2
! Will you make me a big page boy and raise my pay? |  |
> no 4 | g-20 | Lorimer's mother came about her boy. She is a hundred and three. You said "Yes, ma'am" and paid for her cart.
# little-lorimer#2 | both | g-20 m2 | m-2
! Will you buy me long trousers to cover them? |  |
> no 3 | g30 | People come from far away to see old Lorimer's knees. He shows them for a coin, sitting down.
# little-lorimer#3 | gift | m2 | m-1
! May I show him the way up the stairs? |  |
> yes 5 | m1 | The new page boy, who is seventy-one, is on stair four hundred. He sends his love.
> no 0 | b-3 | He is seventy-one, and he found it at once. Nobody can find the pudding now.
# pascal-snugg#0 | trap | g-40 | p-1
! This bed is lovely! You only pay by the hour. May I test it till spring? |  |
? g-40 m2 | p-1
> yes 3 | g-30 | Pascal tested your bed all week without a break. He has sent a second bill for the nights.
> no 0 | - | A guard pulled, and noticed how warm it was. He tests beds now, for somebody else.
# pascal-snugg#1 | risk | - | m-1
! Shall the guards follow the crumbs to see who ate in bed? |  |
> yes 1 60% | b10 | You let the guards follow the crumbs. They found the old cook's secret cheeses behind a wall!
> yes 1 40% | m-3 | You let the guards follow the crumbs. They led to your own bed! Now the whole town laughs.
> no 2 50% | b4 | You did not send the guards after the crumbs. The hens followed them, and laid eggs in Pascal's bed!
> no 2 50% | b-3 | You did not send the guards after the crumbs. Ants found them. Then the ants found your pantry.
# pascal-snugg#2 | both | m3 | m-2
! The mice will be pleased. May they test beds with me for an hour? |  |
> yes 1 | b-7 | All your guards slept like stones. The mice had a ball in the pantry, with a buffet.
> no 2 | b4 | The mice ran into a guard who sleeps standing up. They were so scared that they left a cheese.
# pascal-snugg#3 | ask | w-4 m4 | m-1
! May I have planks for a fence round the bed? |  |
> no 1 | g-12 | Pascal was tied in well. When he fell out of bed last night, the bed came along. There is a hole in the floor.
# polly-popwell#0 | risk | b-2 | p-1
! I'll use a lid! May I trade your bread for corn and heat it again? |  |
> yes 1 60% | b13 | You let Polly heat her corn. One sack filled three tubs and a bath! We have a lot to eat.
> yes 1 40% | w-7 | You let Polly heat her corn. It went bang! The roof and the chimney are broken.
> no 0 | - | One last corn had not jumped yet. Then it did. The maid jumped further, and is gone.
# polly-popwell#1 | ask | b-5 g50 | g-10
! May I trade bread for corn to sell at the show? |  |
> no 0 | - | The puppets were not funny. The people wanted their money back. The crocodile bowed.
# polly-popwell#2 | ask | g-20 b8 | b-4
! The town could eat its way in. Will you buy salt? |  |
> no 0 | - | He does his best. But nobody is at the stove, and your roast has become coal.
# brother-quincy-blotwell#0 | trap | m1 | m-1
! The book needs a battle. May I write that you beat King Hugo and his pet monster? |  |
? m4 | m-1
> yes 4 | g-50 m-4 | King Hugo has read about the battle that he lost. He cannot remember it, and he is on his way.
> no 3 | g20 | King Hugo has read your book, all forty-one pages of sitting. He slept so well that he sent a present.
# brother-quincy-blotwell#1 | ask | w-8 | p-1
! May we build the monster from your wood? |  |
> yes 3 | g60 | The wooden monster is up. A small girl patted it, its head fell off, and she got a prize.
> no 0 | - | The old man with one shoe went after it. He is sure that it still has the other one.
# brother-quincy-blotwell#2 | gift | m2 | m-1
! May I write that you were born on a very dark night? |  |
> no 3 | g-8 | Brother Quincy wrote that you were born under a blot. Kind people sent blotting paper. You paid the postman.
# brother-quincy-blotwell#3 | ask | b-7 | p-1
! May I give your bread to the monks copying your book? |  |
> yes 4 | g60 | Nine monks have copied the book about you. One got bored, and in his book you can fly.
> no 0 | - | The monks walked on, and your best scribe went along. He can spell "sat" now.
# marigold-brolly#0 | both | b6 m-2 | m2 b-4
! Farmers want rain. Brides want sunshine. May I put the umbrellas down? |  |
> no 0 | - | The brides dance in the sun. The beans have lain down and will not get up again.
# marigold-brolly#1 | ask | w-3 m2 | m-1
! May I have wood for a new stick and mend your umbrella? |  |
> no 2 | g-12 | It rained, and you kept to the left under your old umbrella. The right half of your velvet coat has shrunk.
# marigold-brolly#2 | tempt | m3 | m-1
! The children are sitting on top! There's a little wind. May they stay? |  |
> yes 1 | p-5 w-8 | The wind came at noon. Two hundred umbrellas left the country, and some had people on them.
> no 2 | w5 | The wind came at noon, but every umbrella was shut. It played with old branches instead, and left them here.
# marigold-brolly#3 | tempt | g60 | m1
! Shall I make him pay all the rent for the umbrella? |  |
> yes 2 | p-6 m-7 | The man with the umbrella has paid. He moved to a dry country, with all nine children.
> no 3 | p2 | The grey man was allowed to keep his umbrella. His cousins heard how kind we are and moved here, under one.
# umberto-wrongturn#0 | ask | b-3 p1 m1 | p-1
! Wark! (He thinks this is the South Pole. May he stay for bread and fish?) |  |
> no 0 | - | A shepherd went along to show him the way. Now there are two of them with a map.
# umberto-wrongturn#1 | both | b-4 m2 | b3 m-2
! Wark! (The butter for your bread must go. May he live in your ice cellar?) |  |
> no 0 | - | The butter stays cool and will last. But nobody can eat it while he looks at them.
# umberto-wrongturn#2 | both | p6 b-12 m-1 | m-2
! Wark! (May the penguins come in and share your bread?) |  |
> no 2 | g20 | Two hundred penguins have gone home. Each left a small stone at your gate. Some are silver.
# umberto-wrongturn#3 | risk | w-2 | m-1
! Wark! (Nobody could walk downstairs. May they use your planks to make an ice slide?) |  |
> yes 1 60% | g50 | You let the penguins make an ice slide on your stairs. The tax man paid to slide eleven times!
> yes 1 40% | m-3 | You let the penguins make an ice slide on your stairs. A bishop fell all the way down. He is cross.
> no 0 | w-4 | It is quiet, yes. But some of the roof went down with them.
# sidney-sidestep#0 | ask | g-20 m3 | m-1
! Clack! (Will you pay for another carpet going sideways?) |  |
> no 0 | g-10 | Your pictures hung along that wall. So did the good plates.
# sidney-sidestep#1 | trap | m-2 | g-10
! Clack! (He's never cut hair. He promises a lovely trim. Would you like one?) |  |
? m3 | g-10
> yes 2 | g-30 | Your new hair ends in the middle. The hat maker worked all night and sent a proud bill.
> no 0 | - | Sidney trimmed your dear long curtain. Now the window has cold knees.
# sidney-sidestep#2 | ask | w-6 m4 | p-1
! Clack! (May he use your planks to build a wider gate?) |  |
> no 0 | - | The last guard would not wait for his turn. He walked off, sideways, along the river.
# sidney-sidestep#3 | tempt | g60 | m-1
! Clack! (The pirate shouted that he has brothers. Would you like his purse?) |  |
> yes 4 | b-12 m-9 | The pirate came back with six brothers and a bandage on his nose. They have emptied your pantry.
> no 4 | b6 | The crab gave the pirate his purse back. The six brothers came all the same, with a barrel of herrings.
`);
COURT_TEXTS.push(`
# sabrina-stilts#0 | risk | g-10 | p-1
! Hronk! (She teaches guards to stand on one leg by the fountain. Will you pay for lessons?) |  |
> yes 2 60% | b10 | You let Sabrina teach your guards to stand on one leg. It is less work, so they eat less bread!
> yes 2 40% | w-4 m-2 | You let Sabrina teach your guards to stand on one leg. One fell asleep and fell into the fountain.
> no 0 | - | A guard had tried it behind her back. He could not stop, and hopped out of the gate.
# sabrina-stilts#1 | tempt | g50 | m1
! Hronk! (Winter is far away, she thinks. May she sell the spare boots?) |  |
> yes 4 | g-80 m-7 | It snowed last night. Thirty guards stand in the yard and take turns with one warm sock.
> no 4 | g15 | It snowed last night. The guards took the tulips out of their boots and put their feet in. Tulips sell well.
# sabrina-stilts#2 | ask | g-30 m2 | m-1
! Hronk! (Will you pay for the broken vases?) |  |
> no 3 | m-2 | Somebody sat down on the place where the flamingo had hidden the broken vases.
# walter-tuskington#0 | both | b-3 m2 | b2 m-1
! Hrrumf! (Your salad for lunch would have to wait. May he comb it with your rake?) |  |
> no 0 | - | The rake stayed with the salad, and there is a big bowl. The hedge has fainted.
# walter-tuskington#1 | ask | w-5 p1 m2 | m-2
! Hrrumf! (May he use oak planks for a big second prize?) |  |
> no 0 | b5 | The one who came second cried again, for joy. He ran home and came back with fish.
# walter-tuskington#2 | trap | b4 | -
! Hrrumf! (He promises a feast. Would you like some fish?) |  |
? b9 | -
> yes 1 | b-6 m-7 | Everybody who ate Walter's fish is lying down. The cat had only sniffed it and walked away.
> no 0 | g18 | That let the smell out. A thief in the queue gave everything back, just to leave.
# ruby-plus-four#0 | gift | m2 | m-1
! Bzip! (They climbed on each other to see you. May they sit on your armrest?) |  |
> no 0 | b-3 | The ladybirds had come to warn you. There are beetles in the flour.
# ruby-plus-four#1 | ask | w-9 | b-5
! Bzip! (They need planks for houses with chimneys. May they move into your garden?) |  |
> yes 3 | b6 | A town of small red houses stands between your cabbages. One of them has a balcony.
> no 0 | - | Now they sit down to your cabbages. They have asked their cousins to join them.
# ruby-plus-four#2 | risk | m1 | m-1
! Bzip! (They tickle. You mustn't laugh! Will you hold the others while they swap?) |  |
> yes 1 60% | b7 | You held the ladybirds and did not laugh. The one on top saw a field of peas. We had forgotten it!
> yes 1 40% | m-4 | You held the ladybirds, but they tickled and you laughed. Four of them fell into the soup. They are cross.
> no 0 | b-2 | Then she sits down, and so do the others. There was a strawberry tart below them.
# tuppence-toot#0 | trap | w-6 m-1 | m1
! Toot! (She promises it'll be fun. Shall we let the mouse in?) | TOOT! (She hides behind you. Then behind the cupboard. Then under it.) |
? m3 | m1
> yes 1 | w-6 | Tuppence met the mouse and left the castle. Not by the door. There are now two doors.
> no 0 | b-4 | She sat down on the cakes in terror. The mouse was not even in town.
# tuppence-toot#1 | both | b8 m-2 | m1 b-2
! Toot! (May she keep watering your garden?) |  |
> no 0 | - | The gardener dances in dry socks. The beans look at the sky.
# tuppence-toot#2 | gift | m3 | m-1
! Toot! (Will you come with her to say hello to the mouse?) |  |
> no 0 | b-3 | It shook hands very well, so she said hello to the whole sack. It is mash now.
# yolanda-clapper#0 | ask | b-4 m2 | m-1
! Arf! (She'd like fish for supper. May she stay for your speech?) |  |
> yes 2 | m1 | You coughed in your speech, and the seal clapped. Then the whole square shouted "More!"
> no 1 | g-12 | The seal clapped at an auction yesterday. You are now the owner of a broken cart and half a goose.
# yolanda-clapper#1 | ask | b-6 m4 | m-2
! Arf! (Will you feed them fish while they clap for you?) |  |
> no 0 | b-4 | The cook thought that it was for her soup. She has poured it away and gone to bed.
# yolanda-clapper#2 | risk | - | m-1
! Arf! (Fish can make her drop things. May she balance your crown on her nose?) |  |
> yes 1 60% | m4 | You let Yolanda the seal try your crown. It turned on her nose for an hour. Everybody clapped!
> yes 1 40% | g-40 | You let Yolanda the seal try your crown. She saw a fish and dropped it. The crown must be repaired.
> no 0 | g-10 | He salutes too far to the left. That is where the big lamp was.
# yolanda-clapper#3 | ask | w-6 g50 | p-1
! Arf! (Visitors will pay to watch. May she have wood for a stage?) |  |
> no 0 | - | The cook's boy joined in as well. He has left for the big city, to be famous.
# zebulon-soon#0 | both | m2 g-20 | g20 m-2
! Goooo... (He may take days. You'll miss the tax money. Will you wait for the rest?) |  |
> no 0 | - | The tax payers could walk round him and pay. But all of them wanted to know the end.
# zebulon-soon#1 | ask | b-3 m1 | m-2
! ood moooor... (He needs a break. May he have a leaf and some bread?) |  |
> yes 5 | m1 | The leaf has reached Zebulon's mouth. He has begun to say "Thaaa...", and we all wait for it.
> no 4 | b-3 | Zebulon has been reaching for a leaf since your no. Today his hand arrived, in the salad. It is still there.
# zebulon-soon#2 | gift | m2 | m-1
! ning! (He said "good morning". It's evening now. May he start another sentence?) |  |
> no 0 | g-8 | The queue had placed bets on his next word. You have to give the money back.
# reginald-blinkley#0 | tempt | g50 | m1
! I have gold for a poor widow. May I leave it in your drawer till the king returns? | How helpful! At home, the cupboards never say a word. |
> yes 3 | m-16 | The widow came for the gold in your drawer. The town knows that its king played a cupboard.
> no 2 | b5 | The poor widow got her gold from the man with the thick glasses. She baked a pie for the honest cupboard.
# reginald-blinkley#1 | ask | b-3 | p-1
! I'm hungry. May I take some biscuits from your drawer while I wait? |  |
> yes 1 | g40 | The man with the thick glasses paid for his biscuit. The coins were in your left ear.
> no 0 | - | On the way out he took a thin footman for his umbrella. It did not rain, luckily.
# reginald-blinkley#2 | gift | m2 | m-1
! May I still talk to the real cupboard? |  |
> no 0 | g-10 | It was not busy at all. It was so hurt that its door dropped off, and then the cups.
# yep-and-nope#0 | ask | b-4 m4 | m-2
! We love it here! We don't! Say yes! Say no! May we stay for dinner? |  |
> no 0 | b-4 | Yep went home. Nope did not. He stayed for dinner and hated every plate of it.
# yep-and-nope#1 | trap | w-6 | m-1
! We'll earn you gold! We'll agree! We won't! May we build a signpost with your wood? |  |
? w-6 g40 | m-1
> yes 2 | g-30 m-3 | The new signpost says left on the right and right on the left. Four merchants live under it.
> no 3 | g15 | Yep and Nope still show people the way at your gate, both at once. Most travellers give up and take a room.
# yep-and-nope#2 | tempt | w5 g30 | m1
! I'll sell you our wool very cheaply. Will you buy it before Nope wakes? | Done! Shhh! Brrr. WHO TOOK MY COAT? |
> yes 1 | g-60 m-9 | Nope woke up cold and called the judge. Yep was his only witness, and said that it was true.
> no 0 | b4 | He was so glad of his coat that he gave you a cheese. Yep tried to sell that, too.
# yep-and-nope#3 | gift | m2 | m-1
! We wrote you a poem! I crossed it out! Will you read what's left? |  |
> no 0 | b-3 | It was on the back of the baker's list. Now nobody knows what to bake.
# yep-and-nope#4 | risk | m1 | m-1
! May we sit on your best chair while we still agree? |  |
> yes 1 60% | m3 | You let Yep and Nope sit on your best chair. They did not quarrel for an hour! People came to see it.
> yes 1 40% | w-9 | You let Yep and Nope sit on your best chair. One sat down, one stood up, and the chair broke.
> no 1 | g12 | Yep and Nope could not have your best chair, so they bought one in town. Then they bought another, far away.
# trudy-tremble#0 | both | m2 b-4 | b3 m-2
! Your soup will get cold before lunch. Could you please send all the spoons outside? | Thank you. One, two, three. Where's the fourth spoon? |
> no 0 | - | The soup was eaten hot, with all the spoons. Nobody looked her in the eye.
# trudy-tremble#1 | both | m2 | m-1
! I'm a little sticky. May I sleep in your treasure room? |  |
> yes 3 | g-30 | The gold has been sticky since the jelly slept on it. The tax man left with coins on his elbow.
> no 2 | b4 | The jelly hid in the pickle jar. The jar shook at supper, so nobody took a single pickle.
# trudy-tremble#2 | risk | - | m-1
! Shall I trust him and be his friend? |  |
> yes 2 70% | m2 p1 | You told Trudy to trust the boy with the spoon. They are friends now! His family lives here, too.
> yes 2 30% | m-4 | You told Trudy to trust the boy with the spoon. He took a bite of her! She is sad, and he is sorry.
> no 0 | b-3 | The boy walked behind her with his spoon, as far as your kitchen. There was pudding.
# vincent-notmoth#0 | trap | g-40 | m1
! I'll pay to stand by the lamp. May I stand there beside all your fur coats? |  |
? g10 m2 | m1
> yes 1 | g-20 m-3 | The normal man has flown home. So have the elbows, the collars and the backs of your coats.
> no 0 | g15 | Your fur coats kept their elbows. A cold duke saw them and bought the ugly one.
# vincent-notmoth#1 | ask | g-30 m4 | p-2
! I'll chew slowly. Will you buy me another wool coat? |  |
> no 0 | - | The shepherds saw how he looked at their jumpers. They left, buttoned up to the nose.
# vincent-notmoth#2 | risk | - | p-1
! The rest of me is hungry too. May I go in and fetch my arm? |  |
> yes 1 60% | b9 | You let Vincent into your pantry to get his arm. The arm chased all the mice away. Our food is safe!
> yes 1 40% | b-9 | You let Vincent into your pantry to get his arm. The rest of him was hungry. He ate a lot of bread.
> no 0 | - | The arm came out by itself and patted the pantry maid. She is over the border by now.
# vincent-notmoth#3 | both | p5 b-5 m-1 | m-1
! My children need food and eat a jumper a day. May we stay here with them? |  |
> yes 5 | g-30 | Vincent has eight hundred children now. Each of them is one normal man. Hide your scarf.
> no 4 | g20 | Some of Vincent wrote to you from the south. The letter has holes, but there was a coin in it.
# rollo-stayput#0 | trap | g-30 m-1 | b2
! This silver spoon has always been in my pocket. May I keep it? | Good. Stones love silver. Please look out of the window. | Then a stone will now get up and put it back. Oh, my knees.
? m1 | b2
> yes 2 | g-30 | The stone by the door has moved again. This time the silver plates have moved with it.
> no 0 | - | He put back the spoon. Then he put back the rolls from under his hat.
# rollo-stayput#1 | ask | w-3 m2 | p-1
! May I have wood for a stand so I'm easy to see? |  |
> no 0 | - | A footman shut his eyes, counted, and walked. He was last heard at six hundred.
# rollo-stayput#2 | both | g30 m-2 | m1
! The pie thief would pay up. Nobody would trust me again. Shall I tell you who it was? |  |
> no 3 | b-4 | The pie thief feels safe now, and two more pies are gone. The stone looks at you in a funny way.
# rollo-stayput#3 | ask | w-3 m3 | m-1
! May I have planks to make myself a chair? |  |
> no 2 | g-12 | The man of stone fell asleep on his feet and fell against the next statue. That one was real, and dear.
# snaffle-leftsock#0 | gift | m3 | m-2
! May I give everyone their missing socks back? |  |
> no 2 | g-12 | Everybody in town has one cold foot, so you had to send for the doctor. He came with one sock, too.
# snaffle-leftsock#1 | tempt | g50 | m-1
! Dots with ducks! May I mix up all the socks in town for money? | Stripes with dots! It is art! Do not tell them who did it. |
> yes 2 | m-18 | Nobody has come to work today. The whole town sits on the floor and looks for the other duck.
> no 2 | g18 | You came to the market in one duck and one stripe. By noon the sock shop had sold everything, one by one.
# snaffle-leftsock#2 | both | g-20 m2 | g20 m-2
! Your sock is made of gold thread. May I keep him? |  |
> no 0 | - | Gold is gold. But the whole castle heard the two socks say goodbye.
# general-balthazar-grind#0 | risk | b-1 | p-1
! We might spoil some food. May we train beside your soup pot? |  |
> yes 2 60% | g50 | You let the General train his army of pepper in your kitchen. It caught a spy! He sneezed, and he paid.
> yes 2 40% | b-9 | You let the General train his army of pepper in your kitchen. It fell into the soup. Nobody can eat it.
> no 0 | - | The salad gave up at once. So did the kitchen boy, who has sneezed all the way home.
# general-balthazar-grind#1 | ask | b-6 p2 m1 | m-3
! May our old enemies stay for lunch? |  |
> no 0 | g-10 | The old enemies cried into your silk handkerchiefs. You do not want them back.
# general-balthazar-grind#2 | both | m2 | b3 m-2
! Salt is only a shaker, but she attacks everything! Shall I make her a general? |  |
> yes 2 | b-4 | General Salt has attacked the porridge. It gave up before breakfast, and so did we.
> no 0 | - | The porridge was left in peace, and there is plenty. It tastes of nothing at all.
# general-balthazar-grind#3 | ask | g-20 b10 | b-4
! I'll make even last week's cabbage worth eating! Will you buy me pepper? |  |
> no 0 | - | The cabbage saw that he was empty. Nobody could eat it now, so the goats did.
# clementine-candlewick#0 | both | m-2 | m2
! May I hide here until the children leave? |  | Then please be quick, children. And not so wet this time.
> yes 2 | b8 | The cake in your hall has said thank you. She sent two trays of buns and calls them cousins.
> no 2 | w-4 | Forty children blew out one cake together. They also blew down the roof of the flower stall.
# clementine-candlewick#1 | ask | g-20 m4 | p-1
! Will you pay for a little birthday party for me? |  |
> no 0 | - | A footman was so ashamed that he ran out to buy her a present. He is still choosing.
# clementine-candlewick#2 | ask | b-4 p1 m1 | m-2
! My tiny cake will need food too. May she live here with me? |  |
> no 0 | b-3 | The small cake asks every bun if he is her dad. Nobody has the heart to eat them now.
# clementine-candlewick#3 | tempt | b11 | m1
! Shall we sell slices of me to feed the town? |  |
> yes 3 | b-4 m-14 | The left side of the cake has not grown back. She walks in small circles, and children cry.
> no 0 | b5 | She was so glad to stay whole that she told the cook her recipe. All but one thing.
# ivy-neverfound#0 | gift | w5 | w-2
! You can keep my spare branches. May I hide by your wall? |  |
> no 0 | - | She took some branches along, to look more real. They came from your woodpile.
# ivy-neverfound#1 | ask | g-10 m2 | m-1
! I can't tell him to stop. Will you buy me a towel? |  |
> no 0 | b5 | She drips on the beans beside her. They have never had it so good.
# ivy-neverfound#2 | risk | - | m-1
! The gardener might hear too. May I cough to help him find me? |  |
> yes 1 50% | g50 | You let Ivy cough in her bush. The old man still did not find her. But he bought a lot at our market!
> yes 1 50% | m-3 | You let Ivy cough in her bush. The gardener heard it and called the doctor. Now she must take a hot bath.
> no 2 60% | g12 | You did not let Ivy cough. The old man still looks for her at the market. He always buys something.
> no 2 40% | m-2 | You did not let Ivy cough. The gardener cut her bush into a swan. The old man walked past her twice.
# ivy-neverfound#3 | both | m3 w-5 | w3 m-2
! It's my turn to look for him. Planks might break. May I search under your floor and inside walls? |  | I'll count to a million first. One, two.
> no 0 | - | The floor stays, and the spare boards burn well. He still hides, and nobody comes.
# sir-egmont-softshell#0 | ask | b-4 p2 | p-1
! My soldiers need bread. May we serve you far from breakfast? |  |
> no 0 | - | Your drummer has always wanted an army of his size. He went along, on tiptoe.
# sir-egmont-softshell#1 | trap | p-2 | m1
! I'll win you gold! May I lead the army down the steepest hill for speed? |  |
? g40 | m1
> yes 2 | m-5 | Sir Egmont led your army down the steep hill. He rolled, they ran, and nobody could stop.
> no 2 | w5 | Sir Egmont tried the steep hill alone. He rolled through a row of dead trees, and only the trees cracked.
# sir-egmont-softshell#2 | risk | b-5 | p-1
! No butter this time! May I have bread for new soldiers? |  |
> yes 3 60% | g70 | You gave Sir Egmont bread for new toast men. They stopped a robber at the bridge and took his gold!
> yes 3 40% | m-2 | You gave Sir Egmont bread for new toast men. The ducks came back and ate them all. He is sad.
> no 0 | - | The baker's boy joined up on the spot. He smells of toast, and that is enough.
# leopold-longstring#0 | risk | - | p-1
! The wind is strong and her string is thin. May I fly her from your highest tower? |  |
> yes 1 60% | b8 | You let Leopold fly his child from your tower. From up there she saw our lost cow. It was on holiday!
> yes 1 40% | g-40 | You let Leopold fly his child from your tower. She landed on King Hugo's supper. You had to pay for it.
> no 0 | - | Your tall clerk did not duck. He holds on to her foot, and they are over the hill.
# leopold-longstring#1 | both | w8 | m-2
! Shall I cut down the tree to get her back? |  |
> yes 4 | m-3 | There are no cherries this year. There is a fine new table, but nothing red to put on it.
> no 2 | b6 | Leopold's child came down when she could eat no more. The rest of the cherries fill nine jars.
# leopold-longstring#2 | tempt | b11 | m-1
! May my daughter fly over the border again with a bag for more food? | Higher! And we could do with a sausage, dear! |
> yes 3 | g-80 m-7 | The neighbours followed the long string. At the end of it sat a child, you and their cheese.
> no 0 | b-3 | "Cheese wants bread," said the child, and she flew one round through your pantry.
# leopold-longstring#3 | gift | m2 | m-1
! There's no wind today, so she'll pull me. May we run round your hall? |  |
> no 1 | g-10 | Leopold had tied his child to your curtains while they waited for wind. It came at four in the morning.
`);
COURT_TEXTS.push(`
# josephine-onestep#0 | ask | w-4 m2 | m-3
! May I have wood for a little crown? |  |
> no 2 | w-5 | Without a new queen, our side has lost at chess. The other side took a wooden tower home, and it was yours.
# josephine-onestep#1 | gift | m2 | m-1
! A chess queen can move as far as she likes. May I go to the window? |  |
> no 1 | b-3 | The small queen is now in the middle of the hall. All must bow to her there, even the man with the soup.
# josephine-onestep#2 | risk | m1 | p-1
! The winner gets a field of corn. I feel lucky. Shall I move? |  |
> yes 3 50% | b13 | You told Josephine to make her move. She won the game! The field of corn is ours.
> yes 3 50% | w-8 m-2 | You told Josephine to make her move. It was a bad one. The other side won your wooden tower.
> no 0 | - | Your score keeper has a wife at home. He went to see if she still remembers him.
# josephine-onestep#3 | both | p6 b-10 m-1 | m-2
! Queens eat a lot of food. May my sisters come and stay? |  |
> no 3 | b6 | Josephine's sisters stopped in your corn field, in a row. The crows have never been so afraid.
# dudley-drone#0 | ask | m-1 | m-2
! My scream will hurt your ears a little. Will you hug me? | WAAAAAH! Sorry. That was a very good hug. |
> yes 2 | b7 | A shepherd heard you hug the bagpipe. He cried, brought a cheese, and stood in line for a hug.
> no 0 | b-3 | He sighed instead, only once. The milk has gone sour as far as the mill.
# dudley-drone#1 | trap | b-4 m-2 | m-1
! I'll bring them back for a feast! May I call them very loudly? |  |
? b9 | m-1
> yes 2 | b-7 | Dudley called the sheep. They are in the next kingdom but one now, and your hens went with them.
> no 2 | b5 | It was so quiet on the hill that the lost sheep came back by themselves. The shepherd sent you a cheese.
# dudley-drone#2 | tempt | g50 | -
! Everyone runs when I play. Enemies drop their gold! May I play there day and night? |  |
> yes 2 | p-5 m-12 | No enemy came to the gate this week. No guests came, either, and three neighbours have moved.
> no 2 | g18 | Nobody screams at your gate, and people have noticed. A whole wedding party stopped here and slept at the inn.
# dudley-drone#3 | risk | - | p-1
! I can almost whisper now. May I play the town to sleep tonight? |  |
> yes 1 50% | m4 | You let Dudley play the town to sleep. Everybody slept until ten! Even the rooster was late.
> yes 1 50% | w-6 m-2 | You let Dudley play the town to sleep. At midnight he got loud. The wooden shutters fell off!
> no 0 | - | The hill stayed. The hermit who lived on it did not.
# clara-and-casimir#0 | ask | w-4 m3 | m-1
! A polka needs a bigger box. May we have wood for one? |  |
> no 0 | g10 | An old man at the door knew that song. He danced with his wife, and paid for two.
# clara-and-casimir#1 | gift | m3 | m-1
! Will you ask my dancing partner her name? |  |
> no 0 | g-8 | Casimir thought about her name and missed a step. The box fell on your best cups.
# clara-and-casimir#2 | both | b5 m-1 | m2 b-6
! A long wedding means we eat it. Shall we marry quickly and leave you the cake? | Yes! Kiss! Tum, tum. And stop. | Then the long one! We will turn the key a hundred times. Bring forks!
> yes 1 | m1 | Clara and Casimir are married. The bishop said "Dear friends", and then it was over.
> no 0 | - | Everybody danced, ate, and turned the key again. Of the cake there is only a plate.
# clara-and-casimir#3 | tempt | m3 | m-1
! You'll hear our song all the time! May we leave the lid open day and night? |  |
> yes 3 | g-50 m-16 | The same little song for three days! The guards march to it, chew to it and hate it.
> no 2 | g15 | With the lid shut, the music box is a secret. Guests pay a coin to lift it once, and they whisper.
# cornelius-dill#0 | ask | b-3 | p-1
! May I trade your bread for enough sugar to bathe in? |  |
> yes 2 | m3 | The pickle had a bath in sugar. "Who is that sweet gentleman?" the cucumber asked everybody.
> no 0 | - | The man who guards the pantry had to listen to it. He now guards something dry.
# cornelius-dill#1 | risk | m1 | m-1
! Will you come with me to meet him? |  |
> yes 1 60% | b9 | You went with Cornelius to the big melon. The melon said yes and cried for joy. It is very good juice!
> yes 1 40% | w-9 | You went with Cornelius to the big melon. The melon said no and rolled. He broke a fence and two sheds.
> no 1 | b5 | The melon rolled at Cornelius, missed him and hit an apple tree. He is sorry, and the apples are yours.
# cornelius-dill#2 | both | b-6 m2 | b4 m-2
! You'll lose the jam for your bread. May we move into your big jam jar? |  |
> no 0 | - | The jam stays, and there is plenty of it. But one can hear them kiss at breakfast.
# cornelius-dill#3 | trap | m-2 | m1
! My pickles are round, wet and quick. Everyone will laugh! May they run round your smooth hall? | Slowly, children! I don't think they know that word. |
? m4 | m1
> yes 1 | g-50 | Forty pickles ran through your hall. Three servants slipped, and so did all the good plates.
> no 0 | b-3 | Thirty-nine went in. The cook found the last one with her foot, and she had the gravy.
# miss-harriet-halt#0 | tempt | g50 | m-1
! May I watch the town and fine anyone who breaks rules? |  |
> yes 2 | m-18 | Miss Harriet has shown the yellow card to a baby, a duck and the sunset. The duck has to pay.
> no 0 | g15 | Miss Harriet read rule 412: do not shout at kings. She fined herself and paid at once.
# miss-harriet-halt#1 | both | w5 m-1 | m2 w-3
! The mice are already clapping. May I send your cat outside? |  |
> yes 3 | b-3 | The cat is outside, and the mice know it. Last night they ate at the table, with napkins.
> no 0 | - | The cat stretched, and then she did the last table leg. The children cheered.
# miss-harriet-halt#2 | trap | m-2 | m-1
! I'll save the crops! May I whistle all night until the clouds say sorry? | TWEET! That dark one there, come here! TWEET! TWEET! |
? b6 | m-1
> yes 2 | b-9 | Harriet whistled at the clouds all night. They all came to see who it was, and sat on the hay.
> no 0 | b5 | It rained on her notes, and on your dry beans. Only the beans were glad.
# miss-harriet-halt#3 | both | p-1 m2 | g30 m-2
! Otherwise I'll stay and keep collecting fines. May I send myself home? |  |
> no 0 | - | On her way to the gate she thanked nine more in the same way. All of them had to pay.
# cosmo-clatterband#0 | risk | w-2 | p-1
! People danced when I fell downstairs. Your stairs will lose planks. May I fall here too? | Crash! Ding! Boom! And now the slow part. |
> yes 1 60% | g60 | You let Cosmo fall down your stairs. It sounded like music! People paid to hear it four times.
> yes 1 40% | w-9 | You let Cosmo fall down your stairs. The stairs fell down with him. We need wood for new ones.
> no 0 | - | The stable boy followed him out, dancing. He did not even want to.
# cosmo-clatterband#1 | both | p2 m-1 | m1 p-1
! May the couple stay married? |  |
> no 0 | - | Cosmo played the wedding backwards. It worked! He danced west, and she danced home.
# cosmo-clatterband#2 | ask | w-3 m4 | m-2
! May I have planks to build a chair? |  |
> no 0 | g-12 | It gave way beside your glass cupboard. That was the longest ding of his life.
# cosmo-clatterband#3 | both | m2 | m-2
! My street could rest and you could dance. May I sleep here? |  |
> yes 1 | g-30 | Cosmo turned over in bed at two. The guards danced, the cook danced, and the lamps fell down.
> no 1 | g30 | The whole street danced again last night, in nightshirts. The inn has never sold so much.
# lorenzo-longspoon#0 | ask | b-6 m5 | m-2
! May I feed the old folk in town with your soup? |  |
> no 0 | b-4 | He bent down to smell it. The other end of the spoon swept a whole shelf clean.
# lorenzo-longspoon#1 | ask | b-4 p2 m1 | p-1
! Could we share supper from opposite ends of your table? |  |
> no 0 | - | The man who lives between them has moved. He had gravy on his hat every evening.
# lorenzo-longspoon#2 | both | w-8 m3 | g30 m-2
! A long table would block the market road. May we use your wood for one? | Pass the salt, please! It'll be here by Tuesday. |
> no 0 | - | The market road stays open, and the merchants pay. But it rains peas on them.
# lorenzo-longspoon#3 | trap | m-1 | m1
! We'll cheer him up! Shall we all help him eat? | We are eleven spoons! He cannot shut his mouth now. |
? m3 | m1
> yes 2 | p-3 m-2 | The man with the short spoon has moved away, with his brothers. He left a note: "I was full."
> no 3 | b5 | The man with the short spoon was left in peace. Today he came out by himself, and he had baked a pie.
# milo-lastflake#0 | ask | g-20 m3 | m-1
! I want to throw my snowball at your best robe. You'll have to pay to wash it. May I? |  |
> no 0 | g-10 | Milo's snowball sat on your tax list. It melted, and nobody can read the list now.
# milo-lastflake#1 | both | b-4 m2 | b3 m-2
! The fish must move out for him. May my snowball live in your ice cellar? |  |
> yes 3 | m1 | The cook served Milo's snowball as a pudding by mistake. It came back with one small spoon mark.
> no 0 | - | The fish stays fresh. But the cook hears a small voice ask: "Are you too hot?"
# milo-lastflake#2 | trap | b-6 | m1
! The guards will need food. My snowball is a tiny storm! May they carry him uphill to eat snow? | Hooray! Everybody put on two hats! | Then he can have my ice cream. All of it. Nearly.
? b-6 m3 | m1
> yes 4 | p-2 m-3 | The guards brought a fat snowball home. Two of them stayed up there and herd goats now.
> no 0 | b-3 | The ice cream was for the whole table. The snowball is nice and round again.
# milo-lastflake#3 | risk | - | m-1
! My snowball looks just like the others. May he go out to play? | There he goes! Wait. Which one was he? |
> yes 1 60% | m4 | You let Milo's snowball play in the snow. Milo found him again! Everybody was happy for them.
> yes 1 40% | w-6 m-2 | You let Milo's snowball play in the snow. The whole hill of snow came back with him. It broke the shed.
> no 1 | w-4 | Milo's snowball could not go out, so the children brought the snow in. It took a big fire to find the chairs.
# fabian-faraway#0 | ask | b-4 p1 m2 | p-1
! May I stop running and have some bread? |  |
> no 0 | - | Your postman thought that it was a race and ran along. He is second.
# fabian-faraway#1 | trap | m-2 | g20
! The man must be a trick! I'll win you gold. Shall I run faster? | Ha! He is crying now. That is a trick, too! |
? g40 | g20
> yes 2 | g-40 | Fabian ran away from his prize so fast that the man with the ribbon wants new shoes from you.
> no 0 | - | The man with the ribbon could sit down at last. He paid you for holding the winner.
# fabian-faraway#2 | tempt | b10 | m1
! I'll share it with you. May I still have the prize? |  |
> yes 3 | m-16 | The second man saw Fabian eat the prize goose. He runs around the church now, and will not stop.
> no 2 | b5 | The second man won the goose after all. He heard who said no, and brought you an egg as big as a hat.
# fabian-faraway#3 | ask | b-9 | p-1
! I'll need a huge breakfast. May I carry letters in my sleep for money? |  |
> yes 3 | m3 | The night post is so fast that an aunt got the answer first and had to think of a question.
> no 0 | - | The porter tied the knot round his own foot as well. They left at a good speed.
# stanley-ouch#0 | trap | g-40 | m-1
! I'll hold it for you! Will you buy a balloon? |  |
? g-40 m3 | m-1
> yes 1 | m-4 | Your new balloon got as far as the second chair. Everybody heard the bang and hid in the cellar.
> no 0 | g12 | Now people bet on how long those two will live. Your treasurer holds the money.
# stanley-ouch#1 | tempt | g50 | p-1
! The tailor will pay you well. He's clumsy and likes to sit down. May I be his pin cushion? |  |
> yes 2 | m-16 | The tailor sat down on his new pin cushion. He stands now, and all the trousers are late.
> no 0 | - | The tailor's boy is tired of finding the pins with his feet. He wants to be a sailor.
# stanley-ouch#2 | ask | g-20 m4 | m-2
! You'll need to buy new cushions. May he visit me? |  |
> no 2 | g-12 | The hedgehog waved so hard to Stanley that he rolled down his hill. Your best sheets were out to dry.
# stanley-ouch#3 | risk | g-20 | m-1
! No sharp things, please. Will you pay for our wedding? |  |
> yes 2 50% | m5 | You paid for the wedding of Stanley and his balloon. It was lovely! He kissed her very carefully.
> yes 2 50% | m-3 | You paid for the wedding of Stanley and his balloon. Somebody threw rice. Bang! Now she is very small.
> no 2 | g10 | Stanley bought his balloon a longer string. Then a hat, and a very small umbrella. The shop likes her, too.
`);
