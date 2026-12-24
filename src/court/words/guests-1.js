// What the first and the later visits of the guests cost, part one: from Anselm Almost to Stanley Ouch
COURT_TEXTS.push(`
# anselm-almost#0 | tempt | g50 | m-1
! My new map is nearly right, Your Majesty! Only your castle is in the sea. May I sell it to everybody? You get half!
> yes 3 | p-5 m-9 | Three families looked for your castle with the new map. They are in a boat now, and very cross.
# anselm-almost#1 | ask | w-6 p3 | p-2
! Everybody who has my map walks into the duck pond, Your Majesty. May I move the pond? I need planks and a strong duck.
# anselm-almost#2 | both | m3 | g30 m-2
! I drew your kingdom twice as big by mistake! Half belongs to the neighbours. Shall it stay, or do I pay you back? | | Then here is your money. And I must rub out Pudding Hill. I liked it.
> yes 4 | g-30 | The neighbours have seen the big map. They ask for rent for the half that is theirs.
# anselm-almost#3 | trap | b-3 p-2 | m1
! Our neighbours got lost with my map, Your Majesty. Shall I look for them with your best men? I will take my map along! | This way, men! No, this way! ...Is that the sea again? | Then please wave, in case they can see us.
? b-3 g40 | m1
> yes 4 | m-3 | One of the men came home. He says that Anselm is still turning the map around.
> no 2 | g30 | The lost neighbours came after all. They had thrown away the map and asked a cow.
# esme-gustaway#0 | risk | g-20 | p-1
! Fresh wind, Your Majesty! I caught it on a mountain. It pushes mills, or it pushes over chimneys. Will you buy a bag?
> yes 2 60% | b12 | The bag of wind turned the mill all night. The miller held on to his hat and danced.
> yes 2 40% | m-3 | The bag of wind burst beside the washing lines. Granny's nightshirt has crossed the border.
# esme-gustaway#1 | tempt | g50 | m1
! Your bag of wind blew forty hats into your garden, Your Majesty! Shall we sell them back to their owners? | | Then I will give them back for nothing. The bird stays in his.
> yes 2 | m-14 | People had to pay for their own hats. Now nobody takes them off when you go by.
# esme-gustaway#2 | ask | g-40 | b-2
! You opened my bag indoors. Your roof is in the next kingdom, and it rains on the bread! Shall I hire six oxen and fetch it?
> yes 2 | w12 | Your roof is home again. It has brought a chimney that is not ours, and a stork.
> no 2 | b-4 | It rained through the hole in your roof. The bread is soup now, but without a bowl.
# edwin-nightlight#0 | ask | g-20 | b-3
> yes 3 | b8 | A lost fishing boat saw Edwin's small candle and came home. It was full of herrings.
# edwin-nightlight#1 | both | b-4 m2 | m-1
! The candle makes shadows, Your Majesty! May the guard of your pantry come with me? He looks so brave. | | Then I will hum at the shadows. Very, very loudly.
> yes 1 | m1 | The brave guard met Edwin's monster. It was a coat. He arrested it all the same.
> no 2 | b4 | Edwin hummed so loudly last night that all the mice moved out of your pantry.
# edwin-nightlight#2 | ask | b-5 m4 | m-2
! There WAS something under my bed, Your Majesty! It is a seal. He eats like four men. May I keep him?
# edwin-nightlight#3 | gift | m3 | m-1
! I looked out at night, Your Majesty. The dark is full of stars! May I wake everybody and show them? | Up, up, everybody! It was there all those years! | Then go outside and look! You may borrow Teddy.
# dagmar-deepboot#0 | trap | b-6 m-2 | m1
! At the bottom of your lake there is a plug on a chain, Your Majesty! A sign says "Better not". May I pull it?
? g40 | m1
> yes 1 | w-4 | The lake ran into the miller's cellar. He came to work by boat, up the stairs.
# dagmar-deepboot#1 | tempt | g60 | m1
! The lake is gone! I found 300 boots with names in them, two crowns and a piano. Shall we sell it all? | One crown fits you! The piano is a bit wet inside. | Then I will hand out the boots. Who is "Bert, left"?
> yes 3 | m-16 | Half the town stood at the boot stall today. On one leg, reading their own names.
# dagmar-deepboot#2 | both | w-6 m3 | b7 m-3
! The fish live in your bath, Your Majesty, and want their lake back. Shall I plug it with your logs? Or do we fry them? | | Then please knock before you have a bath. And bring a pan.
# dagmar-deepboot#3 | trap | p-2 m-2 | m1
! There is a plug at the bottom of the sea, too, Your Majesty! It is as big as a church, and it hums. May I pull a bit? | Hold on to something! ... Oh. That was more than a bit.
> yes 2 | b-4 | The sea has gone down by one step. The harbour is a meadow now, with surprised crabs.
# dash-mudgallop#0 | risk | b-2 | p-1
! Hold on to your crown! We nearly reached walking speed! May my snail race through town? He turns badly, but bravely.
> yes 2 60% | g50 | The snail race brought a crowd with full purses. The snail is expected around Thursday.
> yes 2 40% | m-3 | The snail raced over the wedding carpet. The bride slid into church and out again.
# dash-mudgallop#1 | ask | g-20 p3 | p-1
! We came second, Your Majesty. A mushroom was first. May we have one more try, and some coins for lettuce?
# dash-mudgallop#2 | both | g30 m-1 | m2 p-1
! Your guard fined us, Your Majesty! Too fast, at last! Shall I pay, or do you laugh at him and let us go? | It says: "Move, please." I will frame it! | Free! But your guard looks sad. He says he is going home.
# dash-mudgallop#3 | gift | g40 | b-4
# aziza-manydunes#0 | ask | g-20 b9 | p-1
! This is Mountain, Your Majesty, my whole caravan! Will you buy his dates? Then he can stand up again.
# aziza-manydunes#1 | risk | m1 | m-2
! The big camels laugh at Mountain, Your Majesty. May he carry your gold crown around town? He cannot see out of it.
> yes 1 70% | m2 | The crown walked across the market by itself. Everybody bowed, and one man fainted.
> yes 1 30% | g-50 | The crown walked into the well. The small camel can swim. The jewels cannot.
# aziza-manydunes#2 | ask | w-6 g60 | p-2
! Mountain's mother wants to see where he works, Your Majesty. She is rich, but wider than your door. May she come in?
# aziza-manydunes#3 | both | m2 g-20 | g20 m-2
! A butterfly sat down on Mountain, and that was one too many. May he sleep in your gate? No merchant can get past him.
# caspar-corkwell#0 | ask | b-5 m1 | m-2
> yes 4 | g40 | Caspar's island thanks you for the soup. They sent forty coins in a bottle, and a button.
# caspar-corkwell#1 | gift | g40 | p-1
! They loved your soup, Your Majesty! My shirt is still empty. Will you write back on it? We pay by the word.
# caspar-corkwell#2 | risk | m1 | m-1
! Your answer is here, Your Majesty! It is my aunt, in the big bottle. She already knocks. Shall I pull the cork?
> yes 2 50% | b9 | The aunt from the bottle has taken over your kitchen. Even the soup stands up straight.
> yes 2 50% | m-4 | The aunt from the bottle has told the whole town what you spelled wrong. It took all day.
# caspar-corkwell#3 | both | p5 b-8 m-2 | m-1
! My whole island wants to move here, Your Majesty! They are hungry, and they all sing. May I have your empty bottles?
> yes 3 | g20 | Caspar's grandma sells her jam jar as a boat. "Only one owner," she says, "and very dry."
> no 3 | b5 | Caspar's island stayed at home. They sent the sandwiches that they had packed for the trip.
# delphine-splashwell#0 | tempt | g50 | p-1
! I need a holiday from the sea! May I roll around your kingdom in my barrel? I pay well, but I cannot steer.
> yes 1 | w-9 m-9 | The barrel with the mermaid took the short way: eleven fences and one tea party.
# delphine-splashwell#1 | gift | m2 p1 | m-1
# delphine-splashwell#2 | both | b-4 m2 | b6 m-1
! The cook put salt and carrots into my barrel, Your Majesty. He smiled! May I climb out? He says that supper is off, then. |  | I stay in? Oh, good. Then he may warm it up a bit more.
> no 1 | m-2 | The fish soup sang all through supper. Nobody asked for a second plate.
# delphine-splashwell#3 | tempt | g40 | m-1
! My sister is here with a bath tub and a sail. May we race down your hill? We pay you! The bakery is at the bottom.
> yes 1 | b-12 m-7 | The bath tub won the race, and the bakery came second. All the rolls taste of soap.
# bastian-paddlefoot#0 | ask | w-3 | p-1
! My village has no river, so I wear my boat. May I have some planks and ferry people over puddles? They pay on landing.
> yes 2 | g40 | The puddle ferry sank today. All the guests stood up, paid, and walked the rest.
# bastian-paddlefoot#1 | ask | w-10 | m-2
! The puddle ferry is full every morning! May I build a big one with a deck? It eats a small forest, but it pays daily.
> yes 4 | p2 m1 | The new puddle ferry is longer than the puddle. Two people have moved in on the deck.
# bastian-paddlefoot#2 | risk | b-2 | p-1
! The duck wants to be captain, Your Majesty. She has a whistle, but she looks south all day. Shall I let her?
> yes 3 60% | g50 | Captain Duck has found a puddle that nobody knew. Rich people wait in line for it.
> yes 3 40% | m-3 | Captain Duck has sailed south for the winter. Her guests only wanted to go to church.
# emmet-undercanvas#0 | ask | b-4 m1 | m-2
> yes 1 | w6 | The one man in the tent said thank you. He carried in your logs, with sixteen hands.
# emmet-undercanvas#1 | ask | w-5 p1 m1 | p-1
# emmet-undercanvas#2 | both | p9 b-12 m-3 | g20 m-2
! Fine, Your Majesty, we are eleven. And a goat that eats for five, and sings. May all of me live here? | | Then I am one person again. Hello! Here is some money for the soup.
# emmet-undercanvas#3 | both | b-4 m1 | b5 m-2
! Grandpa is still in the tent. He says he is one person, but he wants four dinners! Shall we believe him? | | Then we pull! Out come Grandpa, his cheese, and a lot of bad words.
> yes 2 | m1 | Grandpa ate all four dinners by himself. He really was alone in there.
# agatha-longreed#0 | ask | g-20 b10 | b-2
! In the marsh we all walk like this, Your Majesty. May I pick the highest apples for you? A stilt needs a new foot first.
# agatha-longreed#1 | risk | w-4 | p-1
! Your guards cannot see far, Your Majesty. Shall I teach them to walk on stilts? Turning around is the hard part.
> yes 3 60% | w11 | The guards on stilts saw a robber behind the hill, with all our lost logs. He gave up.
> yes 3 40% | m-2 | The guards on stilts walked into every washing line. One is dressed as a bride.
# agatha-longreed#2 | trap | m-2 | m1
! A stork wants to marry me, Your Majesty! (She shakes her head.) I said I must ask you. (She shakes it harder.) May he?
? m3 | m1
> yes 3 | w-5 | Agatha's stork has built a nest on your chimney, with your fence. The smoke stays in.
# agatha-longreed#3 | both | m3 b-4 | b4 m-2
! My daughter wants to walk on the ground, Your Majesty! But then who picks the high pears? Shall I let her?
# conrad-halloo#0 | tempt | g40 | p-1
! I collect echoes, Your Majesty. Majesty. May I shout in your cellar, between the jam jars? I pay well. Well. Ell.
> yes 1 | b-10 m-7 | All the jam jars in your cellar have cracked. Cracked. Acked. Even the plums heard it.
# conrad-halloo#1 | risk | - | m-1
! This echo is a hundred years old! It is an angry cook. He may cook, or he may only shout. May I open the jar?
> yes 2 50% | b11 | The echo of the old cook shouts at the new ones. They have never baked so fast. Fast. Ast.
> yes 2 50% | m-3 | The echo asks everybody who ate the pie. By noon, seven people had confessed.
# conrad-halloo#2 | ask | w-5 m1 | m-1
! An echo got out! It says yes to everybody, in your voice. May I have oak for a big barrel and catch it?
> no 1 | b-5 | Your echo said yes all day long. There are now nine Royal Tasters of Pie.
# conrad-halloo#3 | trap | m-2 | m1
! Say something wise, Your Majesty, and I will play it in every market! Oh, just start, even with your mouth full.
? m3 | m1
> yes 3 | m-4 | Your echo is in every market now. It says: "Is it lunch yet?" King Duncan has bought two.
# earl-pinchpot#0 | ask | w-2 | g-20
> yes 2 | g30 | The earl has paid for his cork with a silver spoon. It was his bed, so be kind to it.
# earl-pinchpot#1 | tempt | g40 | m-1
! Somebody poured hot water on me, Your Majesty. And lemon! I pay you to forbid all tea. Is it a deal? | Not one cup! I will sleep like a baby in a tea pot. | Then stir gently, at least.
> yes 2 | m-16 | No tea for two days! Forty aunts are at your gate with empty cups, and they look at you.
# earl-pinchpot#2 | both | b-5 p1 m1 | b4 m-1
! I have grown, Your Majesty. My tea pot is tight at the elbows. May I live in your soup pot? The cook says no. Loudly.
# earl-pinchpot#3 | both | p5 b-7 m-1 | m-1
! My twelve cousins need homes too, Your Majesty. May they have your cupboard? Your cups would have to live on the floor.
> yes 2 | m-1 | You drank your tea this morning, and a cousin of the earl shouted "Occupied!"
> no 3 | b4 | The earl's cousins live at the sweet shop now. They pay their rent in sugar.
# alma-fairweather#0 | ask | w-4 m1 | m-2
! Puff is a cloud, Your Majesty, but he is afraid of heights. May he practise in your hall? He drips when he is scared.
> yes 2 | b7 | Puff got as high as a chair and rained for joy. Beans are growing out of your carpet.
# alma-fairweather#1 | gift | m3 | m-1
# alma-fairweather#2 | ask | g-20 b10 | b-5
! Puff flew over a chimney today, all alone! May I have a longer string for him? Then he can rain on your dry fields.
# alma-fairweather#3 | both | b6 m-3 | m1
! Puff has forty friends now, all afraid of heights! May they come in? They water the plants, and you, and your bed.
> no 2 | g-20 | Forty clouds lay in the street as fog. Two tax men met in it and taxed each other.
# archibald-firstfoot#0 | trap | w-2 m-2 | m1
! I have discovered this castle, Your Majesty! May I put up my flag? What has my flag on it is mine, but that is just a rule.
? w-2 m2 | m1
> yes 3 | g-40 | Archibald's flag is on your roof. He has sent you the rent for living in his castle.
# archibald-firstfoot#1 | gift | m1 | m-1
> yes 2 | g30 | The woman at the river was so proud of being discovered that she takes entry money.
# archibald-firstfoot#2 | tempt | g40 | m-1
! I found a people who stand in line all day to talk to a man with a gold hat! May I sell tickets to watch them?
> yes 2 | m-14 | Strangers threw nuts at the people in your queue. The miller caught two, but he is not happy.
# archibald-firstfoot#3 | ask | b-4 p2 m1 | m-2
`);
COURT_TEXTS.push(`
# hulda-underbridge#0 | ask | w-7 p4 | p-2
# hulda-underbridge#1 | both | b7 m-2 | m2 b-5
! Now my bridge is too long. It ends in a kitchen! May I take a toll there? One pancake each, and the poor woman bakes them. | One pancake for each crossing! She has run out of eggs and of nice words. | Then nobody pays, and everybody just eats. She likes the company.
# hulda-underbridge#2 | risk | - | p-1
! Everybody says hello to me now. Me, a troll! May I growl once a day? Some will love it. Some have weak hearts.
> yes 2 60% | g40 | People cross Hulda's bridge twice now, and pay twice, to be growled at again. She is blushing.
> yes 2 40% | p-1 m-2 | Hulda growled at a tailor, and he ran. He is still running, she says, and she is so sorry.
# count-jasper-beetroot#0 | tempt | b9 | m-1
! I only drink beetroot juice, Your Majesty, I swear! May I work in your field at night? You get all the carrots.
> yes 3 | b-10 m-7 | All your beetroots are as white as snow. Each of them has two small holes.
# count-jasper-beetroot#1 | both | b-5 m2 | b2 m-1
! Garlic bread on your table, Your Majesty! May I hide behind the throne while you eat it all? Your guests get none. | | Then I will hang from the lamp again, and your guests can chew at me.
# count-jasper-beetroot#2 | both | m2 | m-2
! No mirror will show me, Your Majesty. Tell me, as a friend: is my hair all right? The bats only giggled.
> yes 2 | g-20 | The count went to a ball with a nest in his hair. He wants the money for his ticket back.
> no 3 | g30 | The count had his hair cut, after three hundred years. The barber found a gold ring and an owl.
# count-jasper-beetroot#3 | ask | g-20 b9 | b-3
! I cannot sleep at noon, the birds are so happy! May I have thick curtains? A rested count digs up more potatoes.
# juno-the-small-moon#0 | ask | w-7 m5 | m-3
# juno-the-small-moon#1 | trap | m-3 | m1
! The ladder was one step too short! Could all your guards throw me? I am a small moon. I only weigh as much as a church.
? m3 | m1
> yes 1 | g-30 | All your guards lie in bed since they threw the moon. The doctor charges by the back.
# juno-the-small-moon#2 | gift | m3 | m-1
# juno-the-small-moon#3 | both | m4 b-4 | w4 m-2
! On Friday I will be big and round, Your Majesty! May everybody stay up and look? On Saturday nobody will work.
> yes 2 | w-4 | The town looked at the moon until four. Today the woodcutter leaned on a tree, and both snored.
# knut-rattleby#0 | ask | w-5 m4 | m-2
! The wind blows right through me, Your Majesty! May I have logs for a fire? My teeth keep the whole street awake.
# knut-rattleby#1 | ask | b-5 w8 | p-1
! I tried hot soup, but it all ran into my socks. May I have potatoes? With something in me I can carry in your wood.
# knut-rattleby#2 | both | b-4 m2 | m-1
! One bone flew off when I danced, and a dog has it now! May your guards swap it for your Sunday sausage?
> no 3 | b5 | The dog looked everywhere for a good place for Knut's bone. He has dug up all your potatoes.
# fenella-molar#0 | ask | w-7 | m-1
! I have nine thousand teeth at home. May I keep some here? They need shelves, half a forest of them. But I pay every day.
> yes 3 | m2 | Fenella's teeth chatter on their shelves at night. The babies think it is rain, and sleep.
# fenella-molar#1 | tempt | g50 | m-1
! This one is from a giant, and a rich man wants to buy it! The giant is still looking for it, on his knees. Shall we sell? | Sold! Mind the hole in it. He loved sweets. |
> yes 3 | w-10 m-9 | The giant came for his tooth. He knocked first, and that was the end of your gate.
# fenella-molar#2 | both | w6 m-3 | m2 w-3
! I built you a wall of teeth, Your Majesty. So white, so strong! But it bites the milkman. May it stay?
> yes 4 | g30 | The wall of teeth bit a thief last night. He left us his purse, his lamp and his trousers.
# ingrid-insole#0 | ask | w-5 m3 | m-2
# ingrid-insole#1 | ask | w-3 | p-1
! The giant tried on my house last night, Your Majesty! I was in it! May I have wood for a very big sign?
> yes 3 | w10 | The giant has read the sign on his old boot. He said sorry with a whole tree and hopped home.
# ingrid-insole#2 | tempt | p3 g20 | m-1
! I found the right boot, Your Majesty! The giant is looking for the pair. May my sisters move in? We all pay rent.
> yes 4 | p-8 m-7 | The giant put on both boots and went for a walk. Ingrid waved from the left one.
# hubert-toadstool#0 | both | p3 b-4 m-1 | b8 m-3
! A lady with a frying pan is following us. She says there is supper for the whole castle! May we hide in your cellar? | | Walk on, boys! Faster! ...Oh. She has butter with her, too.
# hubert-toadstool#1 | tempt | g40 | m1
! My boys stood in a circle, and now fairies dance in it! They pay. But who steps in must dance for a week. May they stay?
> yes 2 | b-12 m-6 | The baker stepped into the fairy ring. He waves each time he comes round, but he bakes nothing.
# fenwick-furlong#0 | risk | - | p-1
! At full moon I turn into a very polite man. He is awful! He tidies up and invites everybody. May I hide here?
> yes 2 60% | m3 | The polite man ironed all your flags at night and wrote a thank-you letter to the stove.
> yes 2 40% | b-8 | The polite man invited the whole street to supper. At your table. With seconds.
# fenwick-furlong#1 | ask | b-4 | b-3
! It is full moon again! May I hide, with a cake? Without cake he writes thank-you letters to the whole town.
> yes 3 | g50 | The polite man thanked everybody who had ever paid a tax. Some cried and paid twice.
# frank-glassby#0 | ask | m-2 | p-1
! I always tell the truth, so nobody keeps me long. May I hang in your hall? Your guests may cry a little at first.
> yes 3 | g50 | The mirror told a duke that his purse has a hole. He was so glad that he shared the rest.
# frank-glassby#1 | both | b6 m-2 | m1
! Your guards asked me who is the strongest, Your Majesty. It is the cook. She will be proud, they will cry. May I say it?
> no 2 | b-4 | The cook knows that you told nobody how strong she is. It is cabbage again. Tomorrow, too.
# frank-glassby#2 | tempt | g50 | m1
! A mayor will pay us if I am quiet about his trousers, Your Majesty. Shall I shut up, just this once? | My glass is closed. | Then: open at the back, Mr Mayor, and there are small ducks on it. Next!
> yes 1 | m-14 | The mayor gave his long speech with open trousers. Now he asks who knew about it.
# frank-glassby#3 | risk | g-20 | m-1
! A pale count looked into me, and I only saw a beetroot! May I have new glass? Better glass sees more. Or too much.
> yes 3 60% | g50 | The count can see himself at last. He paid in old gold and has not left the mirror since.
> yes 3 40% | m-3 | The new glass sees what people had for lunch, and says it. The tax man had your lunch.
# fridolin-flurry#0 | risk | b-1 | p-1
! Everybody talks about spring. I have never met her. May I wait for her in your kitchen? It is warm, but I am brave.
> yes 3 50% | m4 | The snowman gave spring his carrot. She gave him a flower, and he has blushed to the ground.
> yes 3 50% | b-8 | The snowman leaned on the oven for a chat with the cook. The flour is a pond now.
# fridolin-flurry#1 | trap | g-50 m-2 | p-1
! I met spring, Your Majesty! May I stay for summer, too? I only need eleven carts of ice a day, and a fan. | Thank you! Only one question: what is a sunburn? | 
? g-40 m3 | p-1
# fridolin-flurry#2 | both | w-5 m3 | w2 m-2
! I became a lake in your hall! The children built me again and love me, but your floor has begun to swim. May I stay?
# jellaby-of-the-jar#0 | gift | b8 | p-1
# jellaby-of-the-jar#1 | trap | b3 m-3 | b2
! Wish two, Your Majesty! I can put jam on your bread, or on EVERYTHING. Chairs, stairs, cats. Everything, yes?
? b9 | b2
> yes 1 | m-4 | Two neighbours shook hands on Monday, with jam. They have to do everything together now.
# jellaby-of-the-jar#2 | ask | w-4 b10 | b-5
! Last wish, Your Majesty! My jar is empty now, and it echoes. Will you wish me a whole barrel? It has to be real wood.
# gloria-glimmer#0 | ask | m-1 | m-2
! People have seen a ghost here, Your Majesty! I am so scared. May I sleep in your room? I only scream until midnight.
> yes 2 | g50 | A robber climbed in while Gloria was screaming. He threw his sack at her and ran.
# gloria-glimmer#1 | trap | g-40 | -
! I met a ghost last night, in the hall mirror! It copied all I did! Shall I throw your best vase at it? | Take THAT! ...Oh. Now there are forty of them. |
? m3 | -
> yes 1 | m-4 | Gloria met forty small ghosts in the broken mirror. She has moved into a jug, for good.
# gloria-glimmer#2 | both | m2 b-4 | b3 m-1
! The children want to learn how to be brave, from ME! At midnight. Then nobody will help on the fields. May I?
> yes 3 | g20 | The brave children looked under all the beds in town. They found many coins, and Uncle Otto.
# gordon-drizzle#0 | both | m2 w-5 | w3 m-2
! I have spat rain off the church roof for 400 years. May I have a week off? The roof will leak, and the beams are old.
# gordon-drizzle#1 | gift | m2 | m-1
> yes 3 | g20 | A duke held Gordon's shell to his ear and heard him snore. He wants to buy the other half.
# gordon-drizzle#2 | ask | w-4 p1 m2 | m-2
! A bucket does my job now, and does it better! May I stay on holiday? The bucket only asks for a little roof.
# hob-nob-and-jib#0 | ask | g-30 p2 m1 | m-2
# hob-nob-and-jib#1 | risk | m1 | p-1
! My belly and my feet had a fight, Your Majesty! May they run a race across the market? People could bet on one of me. | On your marks! No, Nob, that is MY leg! | Then I go on standing on Nob. Sorry, Nob.
> yes 1 50% | g40 | The feet beat the belly by one market stall. The head bet on both and gave you half.
> yes 1 50% | b-8 | The man in the long coat ran in three directions at once. The egg stall stood in the middle.
# hob-nob-and-jib#2 | trap | g-20 | p-1
! We can look over your gate and under it, Your Majesty! May we guard it? Nobody comes in high or low. | Attention! Jib, that means you, too. Yes, down there. |
? g-20 m2 | p-1
> yes 2 | b-9 | A thief walked past the new guards at belly height. Nob said good evening to him.
# hob-nob-and-jib#3 | risk | b-3 | m-1
! It is Jib's birthday, Your Majesty! He is the feet. May he have a cake with candles? Our coat is a little dry.
> yes 1 60% | m4 | Jib blew out all his candles, and the shoelaces of six guests. Everybody sang to the feet.
> yes 1 40% | w-5 m-1 | Jib's candles met the long coat. We put it out with punch, and the bench is gone.
# ignatius-lock#0 | risk | b-2 | p-1
! I am a cursed chest, Your Majesty. I bite, but only a little! May I guard your gold? From the inside?
> yes 3 60% | g50 | Nobody dares to go near your gold. Even the bill from the candle maker came back paid.
> yes 3 40% | g-50 | The cursed chest guards your gold very well. It will not let you near it, either.
# ignatius-lock#1 | tempt | g60 | m2
! A thief put his hand in me and left all this behind! The baker's name is on the purse. Shall we keep it? | | Then the baker can have it back. It is only a bit wet.
> yes 2 | m-16 | The baker saw his own purse on your belt. It was the money for his daughter's wedding.
# ignatius-lock#2 | both | g-30 m1 | g20 m-2
> yes 4 | g20 | The cursed chest was so glad about your kind words that it cried. Coins, mostly.
# opal-knockwell#0 | trap | g-40 | m-1
! I sell doors from door to door, but everybody has one! Do you need one more? It needs no wall. It is very free.
? g-40 w7 | m-1
> yes 2 | m-3 | Your new door stands alone in the hall. Eight people are waiting behind it to be let out.
# opal-knockwell#1 | ask | w-7 g60 | p-2
# opal-knockwell#2 | tempt | g40 | p-1
! I left one door in the middle of a field, and now there is a queue! Shall we take a coin from each? They do not look left.
> yes 2 | m-14 | A child walked around the door in the field. The whole queue watched, and nobody said a word.
# opal-knockwell#3 | both | m2 b-4 | b2 m-1
! The cat has a door in the door. Now the mouse wants one in the cat's door! It leads to the cheese. May I saw?
# lord-ludo-crustworth#0 | ask | b-5 m3 | m-1
! I put ham between two breads, and it changed my life. May I tell the world? The world will want to try one.
# lord-ludo-crustworth#1 | both | g40 m-2 | m1 b-3
! A man in town puts the bread INSIDE the ham! May I write a law with a big fine? All the children eat it his way.
# lord-ludo-crustworth#2 | trap | b-5 m-1 | m1
! My best sandwich fell down, Your Majesty, on the open side. May the whole town stop work and be sad for a day?
? m3 | m1
> yes 1 | b-5 | The town was sad about a sandwich all day. The dough was left alone and climbed out the window.
# lord-ludo-crustworth#3 | ask | b-6 | p-1
> yes 4 | g60 | The sandwich with THREE breads is here! Nobody can open the mouth so far, so they pay to look.
# phoebe-lickwell#0 | ask | g-50 | m-1
! May we print a stamp with your face for all letters? The printing press is dear, but every letter pays us a bit.
> yes 3 | m2 p1 | People lick the back of your head every day now. An aunt got a letter and moved here at once.
# phoebe-lickwell#1 | tempt | g50 | m-1
! They printed you upside down, with your legs in the air! Rich people laugh and want to buy it. Shall we sell them all?
> yes 3 | m-14 | Everybody has your upside-down stamp now. When you walk by, people stand on their heads.
# phoebe-lickwell#2 | ask | b-4 g40 | g-20
! I lost a tiny, very dear stamp in this hall. May everybody lie down and look? They will miss lunch and get hungry.
`);
COURT_TEXTS.push(`
# quentin-linger#0 | gift | m2 | m-1
# quentin-linger#1 | tempt | g50 | m-1
! Thirty people stand behind me, Your Majesty, and nobody knows what for. Shall we sell them tickets, before they ask?
> yes 1 | m-16 | The first man in the queue got to the front at last. It was a wall. He had brought flowers.
# quentin-linger#2 | both | b5 m-1 | m1 b-3
! The baker served Bernard before me, and Bernard is made of wood! Shall the baker pay a fine in rolls? He will be hurt.
# quentin-linger#3 | ask | w-5 g50 | g-10
! A good queue needs a rope and two posts, Your Majesty. May I have the wood? People would pay to stand in it! I would.
# osmund-threeroof#0 | ask | w-8 p5 | p-2
# osmund-threeroof#1 | trap | g-30 m-1 | m-1
! We held an election, and the hen won. She looks at my chain as if it were corn. May I buy her a golden one? | It goes round her four times. She has already pecked it. |
? g-30 m3 | m-1
> yes 3 | m-3 | The hen of Nook has sold her golden chain for corn. The corn is gone, too. She looks round.
# osmund-threeroof#2 | both | m2 b-5 | w6 m-2
! Her first law: get up at four and chop wood! We chop a lot, and we cry. May I be mayor again? She will not lay for us then.
# osmund-threeroof#3 | ask | w-7 | p-1
> yes 4 | g50 | Nook has a gate now, but no wall. Everybody goes through it and pays, because it looks so grand.
# ned-nearly#0 | trap | b-7 m-1 | -
! Nobody can tell us apart! May I sit up there while you have a nap? I will only talk about soup. And give some away.
? m2 | -
> yes 1 | g-30 | The false king gave free soup to everybody who can hold a spoon. They have kept the spoons.
# ned-nearly#1 | risk | - | p-1
! I opened a bridge for you, and they cheered! It was a plank. May I open more things? I do not always ask what is inside.
> yes 2 60% | m3 | Ned opened a jar of jam in your name. Eighty people clapped, and his mother cried.
> yes 2 40% | b-8 | Ned opened a small green gate in your name. It was the goose farm. They ate the cabbages.
# ned-nearly#2 | tempt | g60 | m1
! A duke gave me a bag of gold. He thought I was you! I only had to promise him something big. Do you want the bag? | He bowed as well. I will keep the bow. | Then I will run after him. This beard is not made for running.
> yes 3 | w-12 m-9 | The duke came with a cart to fetch your stairs. It seems that you sold them to him.
# ned-nearly#3 | ask | b-4 g50 | g-20
! My beard fell into the soup last night, and your guests threw coins! Shall I do it again? It takes a lot of soup.
# judge-lettice-marrow#0 | both | m3 b-5 | b6 m-2
! The tomato says it is a fruit. The carrots are furious. May I judge them? Then nobody may eat them until I am done.
# judge-lettice-marrow#1 | ask | b-3 m3 | m-2
! An onion made the whole market cry, Your Majesty. May I lock it up, with all its friends? No onion soup, then.
# judge-lettice-marrow#2 | trap | g-40 m-1 | b1
! This potato has your nose, and people laugh already. Now it wants a small crown of real gold! Shall we allow it?
? g-40 m3 | b1
> yes 3 | m-3 | More people bow to the potato than to you. They say it makes fewer mistakes.
# judge-lettice-marrow#3 | both | m2 b-3 | b6 m-2
! The beans climbed over a wall at night, into a man's bed! May I send them home? They would have made nine soups.
> no 3 | m1 | The man with the beans in his bed has given up his job. He sells soup out of the window.
# olive-squeezley#0 | ask | w-4 g40 | p-1
! My company has one lemon and eleven offices. May I open the twelfth here? I need a desk, a bell and a very big door.
# olive-squeezley#1 | gift | g30 | p-1
! I had a meeting with myself and I was late, so I lost my job! Shall I take me back? You get a part of all I sell.
# olive-squeezley#2 | tempt | g50 | m-1
! The lemon is gone, Your Majesty, so I sell water with a story. It is not a true story. May I ask double for it?
> yes 2 | m-16 | The town has found out about the water. There was no pirate in the story, either.
# olive-squeezley#3 | risk | w-3 | m-1
! I sold my whole company for a frog, Your Majesty. A good frog! He jumps a lot. May I have wood for a new shop?
> yes 3 60% | g60 | Olive's frog sits on the money box and looks at people until they buy a second cup.
> yes 3 40% | m-3 | Olive's frog has left with the money box. She is out by the pond, calling every frog by name.
# magnus-oompah#0 | ask | w-4 m4 | m-1
! Oom-pah! I am back here, behind the tuba. May I play in your hall tonight? The windows will fall out, but softly.
# magnus-oompah#1 | ask | g-20 | m-1
> yes 2 | m3 | Magnus played his tiny flute, and his wife saw his face. "Oh," she said. "There is more of you."
# magnus-oompah#2 | tempt | w11 | -
! The flute broke when I breathed in! May I blow over the old dry trees? The sheep field is right behind them.
> yes 1 | b-12 m-7 | One pah too many: eleven sheep flew over the hill. They can stand again, but do not want to.
# magnus-oompah#3 | gift | m3 | m-2
# odette-shushby#0 | ask | m-1 | m-2
! Five babies, never all asleep! May I push them round your hall? Everybody would have to whisper until noon.
> yes 3 | p2 | Two more mothers have heard about your quiet hall. They have moved here, on tiptoe.
# odette-shushby#1 | ask | b-5 m3 | m-2
# odette-shushby#2 | trap | b-7 | m1
! There are six in here today, and one has a beard! He says he is a baby and needs all your milk and honey. May he? | Here is your bottle, little one. ...He burps like a bear. | Out, Uncle Bert! You are fifty-two!
? b-7 m3 | m1
> yes 2 | b-6 m-2 | The baby with the beard has asked for cheese, slippers and a chair by the fire.
# odette-shushby#3 | both | m3 | m-2
! They can walk now! In five directions! May I borrow five guards, Your Majesty? Nobody would watch your silver, then.
> yes 1 | g-40 | Five guards ran after five babies. They held the door for a thief with your silver.
> no 2 | g20 | One of Odette's babies crept under your throne. She came out with coins and an old sweet.
# lola-lightfinger#0 | gift | g40 | g-20
! I stole all this from you on Monday, Your Majesty, and I cannot sleep. May I put it back? Or shall I sink it in the river?
# lola-lightfinger#1 | both | m-2 | m1
! I climbed in to steal your clock, but it was broken, so I mended it. All your guards slept. Shall I tell them? | They woke up! They were very red under their helmets. | Good. Let them sleep. I also washed the cups.
> yes 3 | g40 | Your guards have not blinked since Lola's visit. They caught two thieves and a surprised cook.
> no 3 | g-20 | Your guards slept so well that somebody took the clock. For once it was right.
# lola-lightfinger#2 | risk | m1 | p-1
! I broke into nine houses last night and washed all the plates. Shall the town leave its windows open for me?
> yes 2 60% | m2 | Half the town leaves its windows open for Lola. One man has put out his plates and his trousers.
> yes 2 40% | g-50 | Other thieves have found the open windows. The plates are clean, and so are the drawers.
# lola-lightfinger#3 | ask | g-20 p1 | g-30
> yes 4 | g40 | Lola has all the keys now, and she counted your gold. You have more than you thought.
# little-lorimer#0 | trap | b1 m-3 | m-1
! Here is your egg! You asked for it when you were six. I am a little slow on the stairs. Shall I open it now? | Mind your nose! | Then I will carry it down again. See you in spring!
? b1 m1 | m-1
> yes 1 | g-30 | The egg was opened yesterday. The hall is closed, and the guards want new noses.
# little-lorimer#1 | ask | g-20 m4 | m-2
! They said I will be promoted when I am big, Your Majesty. I am eighty-four now! May I? Big page boys get wages.
# little-lorimer#2 | both | g-20 m2 | m-2
! I am the BIG page boy now, but my trousers are still short, and people point at my knees. May I have long ones?
> no 3 | g30 | People come from far away to see old Lorimer's knees. He shows them for a coin, sitting down.
# little-lorimer#3 | gift | m2 | m-1
> yes 5 | m1 | The new page boy, who is seventy-one, is on stair four hundred. He sends his love.
# pascal-snugg#0 | trap | g-40 | p-1
! I test the royal beds, and this one is too good. May I stay in until spring? You only pay me by the hour.
? g-40 m2 | p-1
> yes 3 | g-30 | Pascal tested your bed all week without a break. He has sent a second bill for the nights.
# pascal-snugg#1 | risk | - | m-1
! There is a crumb in bed nine! A big one! There are more on the floor. Shall the guards see who they lead to?
> yes 1 60% | b10 | The crumbs led to a loose stone in the wall. Behind it sat the old cook's secret cheeses.
> yes 1 40% | m-3 | The crumbs led to the royal pillow. The guards looked at you, and nobody said anything.
# pascal-snugg#2 | both | m3 | m-2
! Your guards look so tired! May they test some beds with me? One hour each. The mice in the pantry will be pleased.
> yes 1 | b-7 | All your guards slept like stones. The mice had a ball in the pantry, with a buffet.
> no 2 | b4 | The mice ran into a guard who sleeps standing up. They were so scared that they left a cheese.
# pascal-snugg#3 | ask | w-4 m4 | m-1
# polly-popwell#0 | risk | b-2 | p-1
! I left corn by your kitchen fire, and it jumped at me! May I do it again? With a full sack, and maybe a lid?
> yes 1 60% | b13 | One sack of Polly's corn has filled three tubs and a bath. The cook has taken off his helmet.
> yes 1 40% | w-7 | Polly's corn left through the roof. It took the lid along, the chimney, and a pigeon.
# polly-popwell#1 | ask | b-5 g50 | g-10
# polly-popwell#2 | ask | g-20 b8 | b-4
! The kitchen is full up to the ceiling, and the cook is in there! May I buy salt, so the town can eat its way to him?
# brother-quincy-blotwell#0 | trap | m1 | m-1
! I write down all that you do. Page one to forty: "He sat." May I add a battle? You beat King Hugo and his pet monster.
? m4 | m-1
> yes 4 | g-50 m-4 | King Hugo has read about the battle that he lost. He cannot remember it, and he is on his way.
# brother-quincy-blotwell#1 | ask | w-8 | p-1
> yes 3 | g60 | The wooden monster is up. A small girl patted it, its head fell off, and she got a prize.
# brother-quincy-blotwell#2 | gift | m2 | m-1
# brother-quincy-blotwell#3 | ask | b-7 | p-1
> yes 4 | g60 | Nine monks have copied the book about you. One got bored, and in his book you can fly.
# marigold-brolly#0 | both | b6 m-2 | m2 b-4
! I carry umbrellas for the whole town, so it never rains. The farmers beg, the brides say no! May I put them down?
# marigold-brolly#1 | ask | w-3 m2 | m-1
! One old umbrella is yours, Your Majesty. It has a hole and a tiny crown. May I mend it? It needs a good new stick.
# marigold-brolly#2 | tempt | m3 | m-1
! I opened all two hundred to dry them, and the children sit on top! May they stay? There is only a little wind.
> yes 1 | p-5 w-8 | The wind came at noon. Two hundred umbrellas left the country, and some had people on them.
# marigold-brolly#3 | tempt | g60 | m1
! A man brought back an umbrella after thirty years! He owes us 900 coins, and he has nine children. Shall he pay?
> yes 2 | p-6 m-7 | The man with the umbrella has paid. He moved to a dry country, with all nine children.
# umberto-wrongturn#0 | ask | b-3 p1 m1 | p-1
# umberto-wrongturn#1 | both | b-4 m2 | b3 m-2
! Wark. (For a South Pole, it is rather warm. May he move into your ice cellar? The butter would have to move out.)
# umberto-wrongturn#2 | both | p6 b-12 m-1 | m-2
! Wark! (He sent a postcard home. Two hundred penguins are at your gate, with their own forks. May they come in?)
> no 2 | g20 | Two hundred penguins have gone home. Each left a small stone at your gate. Some are silver.
# umberto-wrongturn#3 | risk | w-2 | m-1
! Wark! (Your stairs would make a fine ice slide. The penguins have a bucket ready. Nobody could walk down, though.)
> yes 1 60% | g50 | The tax man has gone down your ice slide eleven times. He paid for all of them.
> yes 1 40% | m-3 | A bishop came down your ice slide on his back, with a lit candle in each hand. He wants a word.
# sidney-sidestep#0 | ask | g-20 m3 | m-1
# sidney-sidestep#1 | trap | m-2 | g-10
! Clack, clack! (He cuts ropes, hedges and once a table. He has never cut hair. Would you like a haircut?)
? m3 | g-10
> yes 2 | g-30 | Your new hair ends in the middle. The hat maker worked all night and sent a proud bill.
# sidney-sidestep#2 | ask | w-6 m4 | p-1
# sidney-sidestep#3 | tempt | g60 | m-1
! Clack! (He held a pirate by the nose until he dropped his purse. The pirate shouted that he has brothers. Want it?)
> yes 4 | b-12 m-9 | The pirate came back with six brothers and a bandage on his nose. They have emptied your pantry.
`);
COURT_TEXTS.push(`
# sabrina-stilts#0 | risk | g-10 | p-1
! Hronk! (One leg is plenty, she says. May she teach your guards to stand like that? In full armour, by the fountain?)
> yes 2 60% | b10 | Your guards stand on one leg now. The other leg rests, so they eat only half as much.
> yes 2 40% | w-4 m-2 | One guard fell asleep on one leg. We fished him out of the fountain with the flag pole.
# sabrina-stilts#1 | tempt | g50 | m1
! Hronk! (It works! Thirty guards need only thirty boots. May she sell the other thirty? Winter is far away, she thinks.)
> yes 4 | g-80 m-7 | It snowed last night. Thirty guards stand in the yard and take turns with one warm sock.
# sabrina-stilts#2 | ask | g-30 m2 | m-1
! Hronk... (One guard sneezed. All thirty fell over, one by one, into the potter's stall. Will you pay for his vases?)
> no 3 | m-2 | Somebody sat down on the place where the flamingo had hidden the broken vases.
# walter-tuskington#0 | both | b-3 m2 | b2 m-1
! Hrrumf! (He won a moustache contest and lost his comb. May he use your garden rake? The salad would have to wait.)
# walter-tuskington#1 | ask | w-5 p1 m2 | m-2
! Hrrumf. (The one who came second cries every night. May he have a cup as well? A big one, of your best oak?)
# walter-tuskington#2 | trap | b4 | -
! Hrrumf! (People pay one fish to touch the moustache. He has too many, from this summer and the last. Want some?)
? b9 | -
> yes 1 | b-6 m-7 | Everybody who ate Walter's fish is lying down. The cat had only sniffed it and walked away.
# ruby-plus-four#0 | gift | m2 | m-1
# ruby-plus-four#1 | ask | w-9 | b-5
! Bzip! (They eat what eats your cabbages. May they move into the kitchen garden? Each wants a house with a chimney.)
> yes 3 | b6 | A town of small red houses stands between your cabbages. One of them has a balcony.
# ruby-plus-four#2 | risk | m1 | m-1
! Bzip! (The one at the bottom wants to be on top for once. Will you hold the others? They tickle, and you may not laugh.)
> yes 1 60% | b7 | The ladybird from the bottom stood on top and saw a field of ripe peas we had forgotten.
> yes 1 40% | m-4 | You laughed, and four ladybirds fell into the soup. They can swim now, but they are cross.
# tuppence-toot#0 | trap | w-6 m-1 | m1
! Toot! (She is afraid of nothing. Nothing at all! She only asks from behind the curtain. Shall we let the mouse in?) | TOOT! (She hides behind you. Then behind the cupboard. Then under it.) |
? m3 | m1
> yes 1 | w-6 | Tuppence met the mouse and left the castle. Not by the door. There are now two doors.
# tuppence-toot#1 | both | b8 m-2 | m1 b-2
! Toot! (She waters your garden with her nose. The beans love it, the gardener is wet to the ears. Shall she go on?)
# tuppence-toot#2 | gift | m3 | m-1
# yolanda-clapper#0 | ask | b-4 m2 | m-1
! Arf! Arf! (She claps at everything you say. May she stay for your next speech? She works for herrings.)
> yes 2 | m1 | You coughed in your speech, and the seal clapped. Then the whole square shouted "More!"
# yolanda-clapper#1 | ask | b-6 m4 | m-2
# yolanda-clapper#2 | risk | - | m-1
! Arf! (She can balance anything on her nose, if nobody carries a fish past her. May she try your crown?)
> yes 1 60% | m4 | The crown turned on the seal's nose for an hour. Now all your guards want a seal.
> yes 1 40% | g-40 | The fish woman walked by, and the seal looked. Your crown has a flat side now.
# yolanda-clapper#3 | ask | w-6 g50 | p-1
# zebulon-soon#0 | both | m2 g-20 | g20 m-2
! Goooo... (He has begun a sentence. It may take days, and the tax payers stand behind him. Would you like the rest?)
# zebulon-soon#1 | ask | b-3 m1 | m-2
> yes 5 | m1 | The leaf has reached Zebulon's mouth. He has begun to say "Thaaa...", and we all wait for it.
# zebulon-soon#2 | gift | m2 | m-1
# reginald-blinkley#0 | tempt | g50 | m1
! Good day, dear cupboard! I have a bag of gold for a poor widow. May I leave it in your drawer until the king is back? | How helpful! At home, the cupboards never say a word. |
> yes 3 | m-16 | The widow came for the gold in your drawer. The town knows that its king played a cupboard.
# reginald-blinkley#1 | ask | b-3 | p-1
> yes 1 | g40 | The man with the thick glasses paid for his biscuit. The coins were in your left ear.
# reginald-blinkley#2 | gift | m2 | m-1
# yep-and-nope#0 | ask | b-4 m4 | m-2
# yep-and-nope#1 | trap | w-6 | m-1
! Left! Right! We stood at your gate for three days. May we build the town a signpost? We will agree on it! We will not!
? w-6 g40 | m-1
> yes 2 | g-30 m-3 | The new signpost says left on the right and right on the left. Four merchants live under it.
# yep-and-nope#2 | tempt | w5 g30 | m1
! We sell our wool, Your Majesty, very cheap! Nope is asleep and must not hear it, so please be quick. Will you buy it?
> yes 1 | g-60 m-9 | Nope woke up cold and called the judge. Yep was his only witness, and said that it was true.
# yep-and-nope#3 | gift | m2 | m-1
# yep-and-nope#4 | risk | m1 | m-1
! We agree on something, Your Majesty: you are nice! May we sit on your best chair, before it is over? It has begun!
> yes 1 60% | m3 | Yep and Nope agreed for a whole hour. Children were lifted up so that they could see it.
> yes 1 40% | w-9 | Yep sat down and Nope stood up, both at once. Your best chair did what it could.
# trudy-tremble#0 | both | m2 b-4 | b3 m-2
! I came on my own plate, Your Majesty. Could all the spoons please leave the room? The soup would get cold, I know.
# trudy-tremble#1 | both | m2 | m-1
! The cook said "Hello, sweet thing"! May I sleep in the treasure room? I am a little sticky, but only where I touch.
> yes 3 | g-30 | The gold has been sticky since the jelly slept on it. The tax man left with coins on his elbow.
> no 2 | b4 | The jelly hid in the pickle jar. The jar shook at supper, so nobody took a single pickle.
# trudy-tremble#2 | risk | - | m-1
> yes 2 70% | m2 p1 | Trudy and the boy with the spoon dug a hole. His whole family has come to look at it.
> yes 2 30% | m-4 | The boy with the spoon took one small bite. Trudy says he was sorry, and that she was lemon.
# vincent-notmoth#0 | trap | g-40 | m1
! I am one normal man, Your Majesty, and not four hundred moths. May I stand by the lamp, next to all your fur coats?
? g10 m2 | m1
> yes 1 | g-20 m-3 | The normal man has flown home. So have the elbows, the collars and the backs of your coats.
# vincent-notmoth#1 | ask | g-30 m4 | p-2
! I bought a wool coat, as men do. It was delicious. May I have another one, Your Majesty? I will chew slowly.
# vincent-notmoth#2 | risk | - | p-1
! My left arm flew into the pantry, as arms do. May I go and get it? The rest of me is quite hungry, too.
> yes 1 60% | b9 | Vincent's arm had flown at every mouse in the pantry. The mice have packed their things.
> yes 1 40% | b-9 | Vincent's arm did not want to leave the flour. So the rest of the man joined it.
# vincent-notmoth#3 | both | p5 b-5 m-1 | m-1
! It is spring, and some of me got married. May all of me stay here, with the children? They eat a jumper a day.
> yes 5 | g-30 | Vincent has eight hundred children now. Each of them is one normal man. Hide your scarf.
> no 4 | g20 | Some of Vincent wrote to you from the south. The letter has holes, but there was a coin in it.
# rollo-stayput#0 | trap | g-30 m-1 | b2
! I am a stone, Your Majesty. I have always been here. So has this silver spoon in my pocket. All right? | Good. Stones love silver. Please look out of the window. | Then a stone will now get up and put it back. Oh, my knees.
? m1 | b2
> yes 2 | g-30 | The stone by the door has moved again. This time the silver plates have moved with it.
# rollo-stayput#1 | ask | w-3 m2 | p-1
! Yesterday I was by the door, and two dukes fell over me. May I stay over here, on a nice wooden stand? I am a stone.
# rollo-stayput#2 | both | g30 m-2 | m1
! People sit on me and tell me secrets. Do you want to know who ate the pie? They would pay, but never trust a stone again.
> no 3 | b-4 | The pie thief feels safe now, and two more pies are gone. The stone looks at you in a funny way.
# rollo-stayput#3 | ask | w-3 m3 | m-1
# snaffle-leftsock#0 | gift | m3 | m-2
# snaffle-leftsock#1 | tempt | g50 | m-1
! Every sock has a partner again. Boring! Rich people pay for odd ones: dots with ducks! May I mix up all the socks in town? | Stripes with dots! It is art! Do not tell them who did it. |
> yes 2 | m-18 | Nobody has come to work today. The whole town sits on the floor and looks for the other duck.
# snaffle-leftsock#2 | both | g-20 m2 | g20 m-2
! I found a sock with no partner at all. I know how that feels. It is made of gold thread, and it is yours. May I keep it?
# general-balthazar-grind#0 | risk | b-1 | p-1
! My army does not shoot, Your Majesty. It sneezes! May I train it in your kitchen, close to the big soup pot?
> yes 2 60% | g50 | A spy looked in at the kitchen window during the training. He is still sneezing, and has paid.
> yes 2 40% | b-9 | The pepper army has won the battle against your soup. Three spoons ran away, and one is a hero.
# general-balthazar-grind#1 | ask | b-6 p2 m1 | m-3
# general-balthazar-grind#2 | both | m2 | b3 m-2
! Salt wants to be a general, too, Your Majesty. She is only a shaker, but she attacks everything! Shall I allow it?
> yes 2 | b-4 | General Salt has attacked the porridge. It gave up before breakfast, and so did we.
# general-balthazar-grind#3 | ask | g-20 b10 | b-4
! I am empty! A general without one single grain! May I buy a small bag? I can make even last week's cabbage taste of war.
# clementine-candlewick#0 | both | m-2 | m2
! Everybody sings to me and then blows into my face! May I hide here? Forty children are outside, with forks. | | Then please be quick, children. And not so wet this time.
> yes 2 | b8 | The cake in your hall has said thank you. She sent two trays of buns and calls them cousins.
> no 2 | w-4 | Forty children blew out one cake together. They also blew down the roof of the flower stall.
# clementine-candlewick#1 | ask | g-20 m4 | p-1
# clementine-candlewick#2 | ask | b-4 p1 m1 | m-2
# clementine-candlewick#3 | tempt | b11 | m1
! Somebody ate my left side, and it grew again! It grew a little less than before. Shall we sell me by the slice?
> yes 3 | b-4 m-14 | The left side of the cake has not grown back. She walks in small circles, and children cry.
# ivy-neverfound#0 | gift | w5 | w-2
! Shh! I have been hiding since I was six. May I stand by your wall? You can have all the branches I do not need.
# ivy-neverfound#1 | ask | g-10 m2 | m-1
# ivy-neverfound#2 | risk | - | m-1
! The boy who has to find me is a grandfather now. May I give him a hint? One cough! But the gardener has sharp ears.
> yes 1 50% | g50 | The old man heard the bush cough. He bought it a scarf and cough drops, and went on looking.
> yes 1 50% | m-3 | The bush coughed, and the gardener sent for the doctor. She has to be boiled twice a day.
# ivy-neverfound#3 | both | m3 w-5 | w3 m-2
! He found me, after sixty years! Now it is my turn to look. May I look under your floor, and behind every wall?
# sir-egmont-softshell#0 | ask | b-4 p2 | p-1
# sir-egmont-softshell#1 | trap | p-2 | m1
! I fell into a hot bath, and now I am hard-boiled! May I lead the army? Down the steepest hill, for speed!
? g40 | m1
> yes 2 | m-5 | Sir Egmont led your army down the steep hill. He rolled, they ran, and nobody could stop.
# sir-egmont-softshell#2 | risk | b-5 | p-1
! The ducks ate half my men, Your Majesty! They are made of toast. May I have bread for new ones? No butter this time!
> yes 3 60% | g70 | Ten men of toast held the bridge against a robber. He had just had lunch, luckily.
> yes 3 40% | m-2 | The ducks came back with their cousins. They thank you for the second course.
# leopold-longstring#0 | risk | - | p-1
! What a wind! I am flying my child today. May we use your highest tower? It is a strong wind and a thin string.
> yes 1 60% | b8 | The flying child saw your lost cow from the tower. The cow says that she was on holiday.
> yes 1 40% | g-40 | The flying child landed at King Hugo's supper. He sent her back with a bill for three puddings.
# leopold-longstring#1 | both | w8 | m-2
! My child is stuck in a tree again! It is your only cherry tree, and she is eating. Shall I cut it down for you?
> yes 4 | m-3 | There are no cherries this year. There is a fine new table, but nothing red to put on it.
> no 2 | b6 | Leopold's child came down when she could eat no more. The rest of the cherries fill nine jars.
# leopold-longstring#2 | tempt | b11 | m-1
! She flew over the border and came home with a cheese! Nobody saw her. May she go again, with a bag? | Higher! And we could do with a sausage, dear! |
> yes 3 | g-80 m-7 | The neighbours followed the long string. At the end of it sat a child, you and their cheese.
# leopold-longstring#3 | gift | m2 | m-1
`);
COURT_TEXTS.push(`
# josephine-onestep#0 | ask | w-4 m2 | m-3
! Six steps, Your Majesty, and never back! They say I am a queen now. May I have a small crown? Wood will do.
# josephine-onestep#1 | gift | m2 | m-1
# josephine-onestep#2 | risk | m1 | p-1
! The other side has waited for my next move since spring. The winner gets a field of corn. Shall I make it? I feel lucky.
> yes 3 50% | b13 | Josephine took one step, and the other side fell over by itself. The field of corn is ours.
> yes 3 50% | w-8 m-2 | Josephine took one step, and it was the wrong one. The other side has won your wooden tower.
# josephine-onestep#3 | both | p6 b-10 m-1 | m-2
! My seven sisters want to be queens, too! They are on their way, and queens eat like queens. May they come?
> no 3 | b6 | Josephine's sisters stopped in your corn field, in a row. The crows have never been so afraid.
# dudley-drone#0 | ask | m-1 | m-2
! When somebody hugs me, I scream, Your Majesty. So nobody hugs me twice. Will you? It will hurt your ears a little.
> yes 2 | b7 | A shepherd heard you hug the bagpipe. He cried, brought a cheese, and stood in line for a hug.
# dudley-drone#1 | trap | b-4 m-2 | m-1
! The shepherd hugs me every evening, and now his sheep have run away. I wonder why! May I call them, very loudly?
? b9 | m-1
> yes 2 | b-7 | Dudley called the sheep. They are in the next kingdom but one now, and your hens went with them.
# dudley-drone#2 | tempt | g50 | -
! Your guards want me! When I scream, everybody runs, and the enemy drops his purse. May I play at the gate day and night?
> yes 2 | p-5 m-12 | No enemy came to the gate this week. No guests came, either, and three neighbours have moved.
# dudley-drone#3 | risk | - | p-1
! I have learned to whisper, Your Majesty! Nearly. It took all winter. May I play the whole town to sleep tonight?
> yes 1 50% | m4 | The bagpipe whispered, and the whole town slept until ten. Even the rooster was late.
> yes 1 50% | w-6 m-2 | The bagpipe whispered until midnight, and then it forgot itself. All the shutters are off.
# clara-and-casimir#0 | ask | w-4 m3 | m-1
! We have danced to one song for sixty years, Your Majesty! May we have a polka? It needs a bigger wooden box.
# clara-and-casimir#1 | gift | m3 | m-1
# clara-and-casimir#2 | both | b5 m-1 | m2 b-6
! We want to marry, but our song is only a minute long! A quick wedding, and you keep the cake? Or the long one, with it? | | Then the long one! We will turn the key a hundred times. Bring forks!
> yes 1 | m1 | Clara and Casimir are married. The bishop said "Dear friends", and then it was over.
# clara-and-casimir#3 | tempt | m3 | m-1
! When the lid is shut we stand in the dark. May it stay open, day and night? Then you will hear our song all the time!
> yes 3 | g-50 m-16 | The same little song for three days! The guards march to it, chew to it and hate it.
# cornelius-dill#0 | ask | b-3 | p-1
! I love a cucumber, Your Majesty. She is so fresh, and I am so sour! May I have a bath full of sugar and visit her?
> yes 2 | m3 | The pickle had a bath in sugar. "Who is that sweet gentleman?" the cucumber asked everybody.
# cornelius-dill#1 | risk | m1 | m-1
! She likes me! But her father is a melon, he is huge, and he rolls when he is angry. Will you come along?
> yes 1 60% | b9 | The melon said yes and cried with joy. We caught it all in buckets. It is very good juice.
> yes 1 40% | w-9 | The melon said no and rolled. He rolled over the pickle, a fence and two sheds.
# cornelius-dill#2 | both | b-6 m2 | b4 m-2
! We are married, Your Majesty, and now she is a pickle, too! May we have the big jam jar? The jam would have to go.
# cornelius-dill#3 | trap | m-2 | m1
! We have forty little pickles! They are round, wet and very quick, and your hall is so smooth. May they run around? | Slowly, children! ...I do not think that they know that word. |
? m4 | m1
> yes 1 | g-50 | Forty pickles ran through your hall. Three servants slipped, and so did all the good plates.
# miss-harriet-halt#0 | tempt | g50 | m-1
! Yellow card! You yawned twice. May I keep an eye on the whole town? Everybody who breaks a rule pays, and I know 900.
> yes 2 | m-18 | Miss Harriet has shown the yellow card to a baby, a duck and the sunset. The duck has to pay.
# miss-harriet-halt#1 | both | w5 m-1 | m2 w-3
! Your cat scratched every chair in the castle, and got the red card. May I send her out? The mice are already clapping.
> yes 3 | b-3 | The cat is outside, and the mice know it. Last night they ate at the table, with napkins.
# miss-harriet-halt#2 | trap | m-2 | m-1
! It rained on my match, Your Majesty! May I whistle at the clouds, all night, until they say sorry? | TWEET! That dark one there, come here! TWEET! TWEET! |
? b6 | m-1
> yes 2 | b-9 | Harriet whistled at the clouds all night. They all came to see who it was, and sat on the hay.
# miss-harriet-halt#3 | both | p-1 m2 | g30 m-2
! I walked on the grass and showed myself the red card! May I send myself home? Or I stay, and go on taking fines.
# cosmo-clatterband#0 | risk | w-2 | p-1
! I fell down the stairs at the inn, and people danced! May I fall here, too? The drum is heavy, and your stairs are old.
> yes 1 60% | g60 | Cosmo fell down your stairs four times. The last time was because everybody shouted "Again!"
> yes 1 40% | w-9 | Cosmo fell down your stairs, and the stairs came along. You live upstairs for now.
# cosmo-clatterband#1 | both | p2 m-1 | m1 p-1
! I scratched my nose at a party, and it was the wedding march! Two people are married now, by mistake. May it stay so?
# cosmo-clatterband#2 | ask | w-3 m4 | m-2
# cosmo-clatterband#3 | both | m2 | m-2
! When I creep home at night, the whole street has to dance! May I sleep here? Then they can rest, and you can dance.
> yes 1 | g-30 | Cosmo turned over in bed at two. The guards danced, the cook danced, and the lamps fell down.
> no 1 | g30 | The whole street danced again last night, in nightshirts. The inn has never sold so much.
# lorenzo-longspoon#0 | ask | b-6 m5 | m-2
! My spoon is so long that I can feed everybody but me! May I feed the old people in town with your soup, Your Majesty?
# lorenzo-longspoon#1 | ask | b-4 p2 m1 | p-1
! I met a woman with a very long fork! May we sit at the two ends of your table? With a big supper in the middle?
# lorenzo-longspoon#2 | both | w-8 m3 | g30 m-2
! The whole street eats like that now, and nobody is hungry! May we have a very long table? It would shut the market road.
# lorenzo-longspoon#3 | trap | m-1 | m1
! A man came with a short spoon and eats alone. He says that he likes it. He says it louder each time! Shall we all help? | We are eleven spoons! He cannot shut his mouth now. |
? m3 | m1
> yes 2 | p-3 m-2 | The man with the short spoon has moved away, with his brothers. He left a note: "I was full."
# milo-lastflake#0 | ask | g-20 m3 | m-1
! This is the last snowball of the winter, and I kept it for you! May I throw it at your best robe, please?
# milo-lastflake#1 | both | b-4 m2 | b3 m-2
! I scraped him off your robe, and he is fine! May he live in your ice cellar? The cook wants that place for the fish.
> yes 3 | m1 | The cook served Milo's snowball as a pudding by mistake. It came back with one small spoon mark.
# milo-lastflake#2 | trap | b-6 | m1
! He got thin on Sunday! May ten guards carry him up the mountain to eat snow? There is only a small storm up there. | Hooray! Everybody put on two hats! | Then he can have my ice cream. All of it. Nearly.
? b-6 m3 | m1
> yes 4 | p-2 m-3 | The guards brought a fat snowball home. Two of them stayed up there and herd goats now.
# milo-lastflake#3 | risk | - | m-1
! It is snowing! He has never had so many friends. May he go out and play? He looks a bit like all the others.
> yes 1 60% | m4 | Milo found his snowball again among a million others. It was the only one that knew its name.
> yes 1 40% | w-6 m-2 | Milo called his snowball, and the whole hill came. It has parked on top of the wood shed.
# fabian-faraway#0 | ask | b-4 p1 m2 | p-1
# fabian-faraway#1 | trap | m-2 | g20
! A man with a long ribbon runs after me. He shouts "Stop, you have won!" It must be a trick! Shall I run faster? | Ha! He is crying now. That is a trick, too! |
? g40 | g20
> yes 2 | g-40 | Fabian ran away from his prize so fast that the man with the ribbon wants new shoes from you.
# fabian-faraway#2 | tempt | b10 | m1
! The race went once around a church! I missed that turn. The second man did not. May I still have the prize? You get half.
> yes 3 | m-16 | The second man saw Fabian eat the prize goose. He runs around the church now, and will not stop.
# fabian-faraway#3 | ask | b-9 | p-1
! My legs run on when I sleep! May I take the post along, for coins? I only wake up very hungry. I could eat a bakery.
> yes 3 | m3 | The night post is so fast that an aunt got the answer first and had to think of a question.
# stanley-ouch#0 | trap | g-40 | m-1
! I am a cactus, and I had ninety balloons this morning. Now I have three. Will you buy one? I will hold it for you.
? g-40 m3 | m-1
> yes 1 | m-4 | Your new balloon got as far as the second chair. Everybody heard the bang and hid in the cellar.
# stanley-ouch#1 | tempt | g50 | p-1
! The tailor needs a pin cushion, and he pays you well for me! He is a little clumsy and likes to sit down. May I go?
> yes 2 | m-16 | The tailor sat down on his new pin cushion. He stands now, and all the trousers are late.
# stanley-ouch#2 | ask | g-20 m4 | m-2
! I met a hedgehog, Your Majesty! We shook hands. We both said ouch. May he visit me? You will need new cushions.
# stanley-ouch#3 | risk | g-20 | m-1
! One balloon has stayed with me for a week! She is so brave. May we marry? The guests must leave all sharp things outside.
> yes 2 50% | m5 | Stanley and his balloon are married. He kissed her from the other side of the room.
> yes 2 50% | m-3 | Somebody threw rice at Stanley's wedding. The bride is much smaller now, but still in love.
`);
