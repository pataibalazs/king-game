// The small cast of today: these guests come to the king and nobody else, besides the tax collector and the angry villagers.
// Everybody else who was ever in the game stays known, so that older kingdoms can still be opened, but is not planned any more.
// Head line: "# id | name | group in the book of faces | rank | role | days until the next visit | how prices are told | when a yes pays"
// The ids are older than some of the names. They stay, because kingdoms and rankings are saved with them.
// Every other line is one visit: "words | thanks | sorry | what a yes changes / what a no changes | evening line for a yes | for a no"
// g gold, b bread, w wood, p people, h happiness; without an h the happiness follows from the role, see realm-rules.js.
const TODAYS_CAST_TEXT = `
# granny-purl | Granny Turbo | village |  | funny | 4 | hints | evening
World record, dear! The longest scarf ever knitted on one leg. I only need a little wool money. Yes? | Start the clock! And hold my tea. | Then I shall train on the stairs again. | g-30
Yesterday I sneezed at the finish! Now fifty pancakes in one minute. The flour costs a few coins. May I? | Three, two, one... where are my glasses? | I will be back, dear. Faster. | g-30
Fastest granny down the castle hill! On a tea tray! It needs wheels, and wheels need coins. Yes? | If you hear a scream, that is joy. | Then I go without wheels. And without brakes. | g-30
Longest nap on one chair, dear! I trained for years. A good cushion costs a few coins. May I? | Wake me when I am famous. | Then I nap for free. It does not count. | g-30
Most cats on one granny! The record is eleven. The fish costs me a small purse. Will you help? | Twelve! Thirteen! Ow. Fourteen! | Then they sit on somebody else. | g-30
# paloma-daub | Coco Splatt | court | court | funny | 5 | says | now
I threw paint at a wall, Your Majesty, and the wall won. One hundred gold, with the wall. Yes? | You understand me! Nobody else does. Not even me. | Then I shall sell it to somebody with a worse wall. | g-100 h4
This one is bigger, wetter, and I do not know which side is up. Two hundred and fifty gold? | Turn it every Monday. It gets bored. | The painting is crying. No, wait. It is still wet. | g-250 h8
People want to look at your pictures and laugh, Your Majesty. They will even pay for it! May they come in? | They laughed for an hour. Art is alive! | Then nobody laughs. How sad. How deep. | g60 | People paid to laugh at the pictures. One laughed at the wrong wall.
I shall paint you, Your Majesty! From behind. It is your better side. Eighty gold. Shall I? | Do not turn around. Not for three days. | Then I paint the chair. It holds still. | g-80 | The king sat with his back to Coco all day. The picture is very honest.
A rich lady wants my old apron. She thinks it is a picture! Shall I sell it and share with you? | She hung it over the fireplace. Upside down. | Then I wipe my brushes on it again. | g90 | A rich lady bought an apron and hung it over her fireplace.
# odo-bigpumpkin | Big Gourdon | village |  | trade | 4 | says | now
I only watered it, Your Majesty. Now it follows me everywhere. Thirty gold, and it is yours. Quick! | Free! Do not look it in the eye. | Then we go home. It walks slowly. | g-30 b25 h3 | A pumpkin moved into the castle. It chose the room itself.
This carrot goes right through the hill, Your Majesty. Sixty gold, and you own both ends. Shall I pull? | Pull slowly. The hill is still on it. | Then I leave it in. It was holding up the hill. | g-60 b50 h3 | A giant carrot came out of the hill. All the rabbits came with it.
A cabbage rolled over my barn, Your Majesty. May I sell it leaf by leaf at your gate? We share the money! | One leaf is enough for a family. Or for a tent. | Then we live in it. It has many rooms. | g75 b4 | The whole town ate cabbage at the gate. One man is still inside it.
Do not laugh, Your Majesty. This is a carrot. You can hold it in one hand. Ten gold for it? | Thank you. We do not talk about this at home. | Then I plant it again. It needs the practice. | g-10 b7 h1 | Big Gourdon brought a small carrot. The people came to stare at it.
The next pumpkin has a door, Your Majesty. I did not make the door. Sixty gold. Will you take it? | Knock first. They are having supper. | Then I move in. It is warm inside. | g-60 p2 h3 | The new pumpkin has a door. Please knock.
This carrot won first prize at the fair! It is taller than the judge. Do you want half of the money? | We are both very proud. The carrot more. | Then the carrot keeps it. It has earned it. | g90 | The prize carrot did not fit through the gate. The prize money did.
It was a dry month, Your Majesty. This cabbage is as small as a cabbage. Fifteen gold for it? | It even fits into a pot. I have never seen that. | It is still young. It may grow. | g-15 b10 h1 | The cabbage of Big Gourdon fits into a pot. He is taking it well.
My melon pushes the church, Your Majesty. A little more every day. Forty gold for a strong fence? | Thank you! The priest says thank you, too. | Then the church has to move. | g-40 | The church has room again. The melon is not sorry.
I can sell pumpkin soup at your gate, Your Majesty. The pot is as big as a pond. We share. May I? | They are swimming in it. Is that allowed? | Then I eat it all. See you in spring. | g75 b4 | Two people swam in the pumpkin soup. A third one is looking for his shoe.
This is my smallest pumpkin, Your Majesty. My wife thought it was a button. Twenty gold for it? | Carry it in your pocket. It likes that. | Then it stays on the shelf. Next to the cups. | g-20 b14 h1 | A small pumpkin came to the castle. Nobody had to move the furniture.
# a-quiet-stranger | Diogenes | village |  | villager | 3 | none | now
I look for an honest man, with a lamp, at noon. May I look in here? I did not bring much oil. | Hm. It flickered. That is a good sign. | An honest no! I nearly found one. | h4
You own a castle, and it keeps you awake. I own a barrel, and I sleep. May I tell your people? | They laughed. Then they went quiet. That is how it works. | Then I tell the barrel. It is a good listener. | h4
I had a cup. Then I saw a child drink from its hands. I threw the cup away. May I teach that? | Now they have less, and miss nothing. | Keep your cups. Soon the cups keep you. | h4
You could give me anything, king? Then take one step to the left. You stand in my sun. Will you? | Thank you. No king has ever given me more. | Then I wait. The sun moves. Kings do, too. | h4
A man is an animal with two legs and no feathers, they say. I brought a plucked hen. May I show it? | Behold, a man! They will talk about it for days. | Then we eat the philosopher. | h4
I beg from statues, so that I get used to a no. May I sit with yours? | It said no. We understand each other. | You are good at this. The statue is better. | h4
They ask where I come from. From the whole world, I say. May I say it at your market? | A child asked if the world has a door. Good child. | Then I come from the barrel. That is shorter. | h4
# midnight-mittens | Midnight Mittens | animals |  | funny | 4 | none | evening
Mrow. (He asks for a law: black cats bring GOOD luck. He has already put his paw on the paper.) | Mrow! (He walks across your path. Twice.) | (He walks under a ladder and looks at you.) | h2
Mrow? (He wants to go out tonight. He will bring you something. He does not say what.) | (He is gone. One candle, too.) | (He sits down in front of the door. For hours.) | -
Mrrr. (He knows a house where nobody locks the cupboard. Shall he have a look?) | (He comes back through the wall. How?) | (He washes one paw. Slowly. At you.) | -
# chancellor-quillby | Lord Redtape | court | court | villager | 4 | says | now
This is the form for asking for a form. A shelf for the others is four logs and twenty gold. May we? | Sign here. And here. And here, that you signed here. | A no needs form nine. I have it with me. | g-20 w-4 h2
A new law, Your Majesty: puddles must keep to the left. The signs are forty gold. Will you sign it? | I shall read it aloud to the puddles. | Then the puddles have won. | g-40 h3
I found a law from your grandfather. Everybody with a loud goose must pay. Shall I collect it? | The geese are furious. I have it in writing. | Then the geese are free. And loud. | g70 | All the loud geese have paid. They are not quieter.
Nobody stands in line properly. I need a rope, a bell and thirty gold. Shall there be order? | Now they queue for the queue. Beautiful. | Then they stand as they like. I cannot look. | g-30 | There is a queue for the queue now. Everybody is very proud.
I counted the stamps, Your Majesty. We have too many! A collector pays well. May I sell some? | He licked one. He is very happy. | Then I count them again. With joy. | g55 | Somebody bought a bag of old stamps. He has not been seen since.
# griselda-the-witch | Brock Chain | special |  | trade | 4 | says | evening
Bro. Your Majesty. Bro. Give me ALL your gold and I make it ten times more. By tonight. You in? | Legend! Do not look at it. Nobody look at it. | Enjoy being poor in a castle, bro. | - | All the gold left the castle on a very thick chain.
Last time was just a dip, bro. ALL your gold, one more time. This is so early. Are you in? | To the moon! It is out there, I checked. | You will tell your grandchildren about this no. | - | The gold is gone again. The man with the chain calls it a dip.
Bro, I wrote a paper. It has one page and it says YES. ALL your gold, and we are both kings. Deal? | You did not read it. That is trust, bro. | It is okay, bro. Not everybody can be early. | - | The king has put all his gold into one page of paper.
# scarlet-the-pirate | Captain Forgetbeard | special |  | trade | 5 | hints | evening
I buried a treasure! A huge one! Under a tree. Or a cow. Digging costs a handful of gold. Shall I? | Arr! Which way is out? | No to what? What did I ask? | g-40 | There are holes under every tree now. One cow looks worried.
Every knot in my beard reminds me of something. This one says: treasure! A few coins for a search? | And this knot says: buy milk. | Then I tie a knot, so I remember to ask again. | g-40 | A captain is digging. He has asked twice what for.
Good news, I found the map! It is a map of this room. A little gold, and I try the garden. Yes? | X marks the spot! Oh. That is jam. | Have we met? | g-40 | Somebody dug up the garden. The potatoes were very surprised.
My parrot knows where it is! But I forgot where the parrot is. Some gold for two searches? | Polly! Treasure! Whoever answers first! | Then I wait until one of them comes home. | g-40 | A captain calls for his parrot. A parrot calls for his captain.
# sir-cedric-clatterby | Sir Bastian Steele | court | noble | villager | 4 | says | now
Trouble at the market, Your Majesty! Two men and one cabbage. Sixty gold, and I end it. Shall I? | Consider it ended. And the cabbage saved. | As you wish. I hear breaking plates. | g-60 h8 / h-5 | The market is quiet again. The cabbage is safe. | Two men still fight over one cabbage. The cabbage is losing.
Riots at the bridge, Your Majesty. Eighty gold, and I ride at once. My cape is already moving. Yes? | Ha! Hold my other sword. | Then I shall stand here and look worried. | g-80 h8 / h-5 | The riots at the bridge are over. A cape was seen. | They riot at the bridge. The bridge has not done anything.
They are throwing chairs at the inn. Good chairs! One hundred gold, and there will be sitting. Yes? | Tonight, everybody sits. | Then duck when you pass the inn. | g-100 h8 / h-5 | Everybody at the inn is sitting down. Nobody dares to stand up. | Chairs fly out of the inn. Some of them were good chairs.
I caught three robbers, Your Majesty. They were robbing each other. Will you keep their chest? | It is heavy. They carried it here themselves. | Then I give it back. They will start again. | g85 | Three robbers lost a chest that was not theirs.
A dragon was seen, Your Majesty! Or a big goose. Seventy gold, and I find out. May I ride? | It was a goose. It nearly won. | Then we lock the pond and hope. | g-70 h8 / h-5 | The dragon was a goose. It nearly won. | Nobody goes to the pond any more. Something there says honk.
# count-valentin-plumeworth | Giga Chadwick | special |  | funny | 4 | hints | evening
I sold my shirt, Your Majesty. It was holding me back. For a purse of gold I train your people. Yes? | Day one: lift the horse. Day two: thank the horse. | I respect that. (He flexes, but sadly.) | g-40 p3
Your jaw is a four. I can make it a six. My advice costs less than a good horse. Shall we begin? | Chin up. More. Now you look at the ceiling. Perfect. | Spoken like a four. | g-40 p3
They ask me how I sleep. Standing up, Your Majesty. The next secret costs the same. Are you ready? | Eat eleven eggs. Then ask the hen for forgiveness. | Then sit. Kings are good at sitting. | g-40 p3
Some ladies pay to watch me chop wood. They bring chairs. May I do it in your yard? | Nobody needs the wood. Everybody needs more of it. | Then I chop at night. The owls will come. | g55 w5
I carried your bridge to the other side of the river. It looks better there. A purse for bringing it back? | One hand is enough. The other one waves. | Then buy a boat. | g-40 p3
# florian-holdstill | Isabella Rose | court | noble | villager | 4 | hints | now
My hair needs honey, Your Majesty. Not to eat. To shine. It costs a small purse. Would you? | Feel the wind? That is me, turning my head. | Then I must shine from the inside. It is slower. | g-40 h2
Rose water, for my cheeks. The roses asked for me by name. They are not cheap. May I? | Somebody fainted outside. I am so sorry. Again. | The roses will hear about this. | g-60 h2
My mirror cracked. It could not take any more. A better one costs a fine full purse. Would you? | It says that I am the fairest. It is new, but honest. | Then I look into the pond. The fish stare back. | g-80 h2
One bath in milk, and I am ready for something great. It costs more than the cow. Will you help me? | Thank you, Your Majesty. Tomorrow I must ask you something. | Then I bathe in water, like a duck. | g-120 h2 | The king paid for a whole bath of milk. The cow was not asked.
You have been so kind to my hair. Now my heart asks, too. Your Majesty... will you marry me? | Yes? YES! Mind the hair, darling. | (One perfect tear. She checks it in the mirror.) | h10
# fungilina | Fungilina | special |  | funny | 5 | none | now
I found this one behind the moon, dear. It is only a bit purple. Will you eat it? | Good? Now listen to the colours. | Then I eat it. Good evening, purple king. | h5
This mushroom sang all night, dear. Now it wants to meet your tummy. One bite? | Say hello to the walls. They say hello to you. | Shh, little one. The king is shy. | h5
Red ones make you big, and blue ones make you small. I forgot what this one does. Shall we see? | Oh! THAT one. Hold on to your beard. | A careful king. How grey. | h5
# doc-tremor | Doc Tremor | special |  | funny | 5 | hints | now
One sip, and nothing will be hard any more! I mean the walls. It costs a few coins. Cheers? | Do not lean on anything. Or do. It is fun. | More for me! (He falls through the floor a little.) | g-15 h6
I made it stronger, Your Majesty. The last king is still waving. The bottle costs a few coins. Bottoms up? | THERE it goes! Hold on to the throne! | Then I pour it into the river. Watch the bridge. | g-15 h6
New taste: earthquake with a little lemon! The lemon was not free. Will you try it? | You can taste the lemon when the floor comes back. | Then I give it to the cook. Soup for everybody. | g-15 h6
# chestnut | Chestnut | animals |  | villager | 4 | hints | now
Neigh! (There is a race on Sunday. She has never won. The others are only much faster. May she run?) | (She came last. But somebody had put money on last!) | (She runs around the well instead. She wins.) | g60
Neigh! (She has been a good horse for nine years. She would like a few apples.) | Neeeigh! (She nods. Horses are very good at nodding.) | (She looks at you for a very long time.) | b-3
Neigh! (Those were fine apples. For a few more, she will pull a cart to the market.) | (She takes the long way, past the orchard.) | (She sits down on the cart.) | g45 b-4
Neigh! (The forest road is full of fallen trees. She could pull some home. For an apple or two?) | (She also brought a small house. It was in the way.) | (The trees stay. A bird thanks you.) | w8 b-2
# bumbles | Bumbles | animals |  | funny | 4 | hints | now
Bzzz! (He is too round to fly, but nobody told him. More flowers, please? They cost a pinch of gold.) | Bzzzzz! (He bumps into the window, very happily.) | (He sits down on your nose and waits.) | g-15
Bzzz?! (Somebody told him that he cannot fly. He brought honey. Will you say that it is fine?) | BZZZ! (He flies into the wall, happily.) | (He walks home. It takes him all day.) | b5
Bzzz! (He made too much honey and fell in. People would buy it. May he sell it at the gate?) | (Everybody wants the jar with him in it.) | (He eats it all. Now he is even rounder.) | g40 b3
# bridget-again | Bridget Again | village |  | villager | 3 | says | evening
I am getting married tonight, Your Majesty! He is the one! The cake is forty gold. Will you help? | You must come! Sit on the left. The right is full of aunts. | Then we marry without a cake. He will cry. | g-40 h4 | Bridget got married! The cake had seven floors. He fell asleep on the third.
It is over. He chewed too loudly. But tonight I marry the baker! The dress is sixty gold. May I? | This time it is for ever! I have a feeling. | Then I wear the old one. It knows the way. | g-60 h5 | Bridget married the baker! He threw bread at everybody, with love.
The baker is gone. He loved the dough more. Tonight it is the fisherman! Fifty gold for flowers? | He smells of the sea, and I smell of roses. It will be fine. | Then he brings seaweed. It is nearly a flower. | g-50 h4 | Bridget married the fisherman! It rained. He was the only one who liked it.
The fisherman went out for milk. By boat. Tonight I marry his brother! Seventy gold for the music? | They know our song by now. They have played it a lot. | Then somebody has to hum. | g-70 h5 | Bridget married the brother of the fisherman! The band played her usual song.
We divorced at breakfast. It was a good breakfast. Tonight is the big one! Eighty gold for a carriage? | The horses know the way to the church. They go alone. | Then I walk. In these shoes. For love. | g-80 h6 | Bridget got married again! The priest only said: as always.
# sir-evenfall | Sir Evenfall | court | noble | trade | 3 | says | evening
A dragon sleeps on two sacks of gold, Your Majesty. Forty gold, and I am back by tonight. Shall I ride? | I ride. Two swords, two shadows, two sandwiches. | Then the dragon sleeps on. So do I. | g-40 | Sir Evenfall rode out to a dragon. He took two sandwiches.
The moon owes me a favour, and a giant owes me a purse. Sixty gold for the road? I am home by tonight. | If I am late, eat both halves of my soup. | The giant says thank you. Loudly. | g-60 | Sir Evenfall went to see a giant about a purse.
Two ghosts, one treasure. They argue, I carry. Eighty gold for the rope, and it is over by tonight. Yes? | They will not see me. I wear the night. | Then they keep arguing. You can hear it from here. | g-80 | Sir Evenfall crept into a house with two ghosts and a rope.
A troll takes a toll in both directions. Fifty gold, Your Majesty, and tonight the toll is ours. May I? | Both directions. That is twice the toll. | Then use the other bridge. There is no other bridge. | g-50 | Sir Evenfall and a troll talked about the toll. It was not a long talk.
# sir-oddbright | Sir Oddbright | court | noble | trade | 3 | says | evening
One dragon, one knight, one lunch, Your Majesty! Forty gold, and I am back by tonight. May I? | Three cheers for me! I will start. Hurrah! | Then I polish my helmet. For the fifth time. | g-40 | Sir Oddbright rode out to a dragon. The whole valley heard him sing.
Three robbers hide a chest in the hills! Sixty gold, Your Majesty, and I bring it home by tonight. Yes? | I shall surprise them. I sing when I ride. | They will be so sad. They made tea. | g-60 | Sir Oddbright visited three robbers. They had made tea.
A tower with seven locks and a treasure on top! Eighty gold for a ladder, and I am down by tonight. Yes? | Seven locks! One of them must be open. | Then I climb your tower. The view is free. | g-80 | Sir Oddbright carried a very long ladder through a very small gate.
A giant has a purse under one of his five toes! Fifty gold, and I tickle him until tonight. May I? | If you hear a sneeze, run. | Then he keeps standing on it. He has big feet. | g-50 | Sir Oddbright tickled a giant. The ground shook a little.
# telon-pusk | Telon Pusk | special |  | trade | 5 | says | now
I build a data center, Your Majesty. A barn full of thinking boxes! Three hundred gold. Shall we? | It hums. It will always hum. You get used to it. Or not. | Then I build it on the moon. Next year. Surely. | g-300 | The data center hums. Nobody knows the tune.
The boxes think faster now, but they are thirsty. Four hundred gold for a bigger barn. Do I build it? | It drinks the small lake. We still have the big one. | You will be sorry in the future. I was there. | g-400 | The new data center drank the small lake. The ducks have moved.
Five hundred gold, and the barn is as big as the town! It nearly IS the town. Are you in? | People ask what it thinks about. Mostly about cats. | Then I sell hats again. | g-500 | The data center is as big as the town now. It thinks about cats.
# dozy-dave | Dozy Dave | village |  | funny | 4 | says | now
I nearly got up today, Your Majesty. It was awful. Twenty gold, and I stay in bed. Yes? | Good night. What time is it? Never mind. | Then I lie down here. The floor is fine. | g-20 h6
My bed has a hole. I fell through it and slept on. Thirty gold for a new one? | I will test it. For about a week. | The hole is warm, too. | g-30 h6
I have a plan for tomorrow: nothing. It needs forty gold and soft slippers. May I? | I started early. I am doing nothing right now. | Then I have to do something. I must lie down first. | g-40 h6
# shady-sid | Shady Sid | special |  | trade | 5 | none | now
Psst. I was never here. A small market, only at night. You get a share every evening. Deal? | You did not see me. I did not see you. Lovely. | What market? I sell... fog. Good night. | h-8 | A market opens at night. Nobody has seen it. Everybody was there.
Psst. I have clocks, cheese, and one clock made of cheese. Your share comes every evening. Deal? | If anybody asks: the cheese was like that. | Then I was a coat stand all along. | h-8 | Somebody sells clocks made of cheese at night. They run a little soft.
Psst. Somebody lost a statue. I found it before he lost it. The usual share. Deal? | It looks like you. A bit. In the dark. | I put it back. Nearly in the same place. | h-8 | A statue is for sale at night. It looks a bit like the king.
# coughing-carl | Coughing Carl | village |  | trade | 6 | none | now
It is only a cough, Your Majesty. And the spots. And the green. I pay very well if I may come in! | Thank you! Where does everybody drink from? | Understood. I cough at the next castle. | g100 h-2 / h2 | The new one drank from the well. Everybody drinks from the well.
I feel much better! Only the left half is green now. I pay well for a bed in town! | So kind! Let me shake everybody's hand. | Then I sleep in the ditch. The frogs left. | g100 h-2 / h2 | Somebody green shook every hand in town.
The doctor said I am special. Then he ran. I pay well, and I stay only one night. Yes? | I brought a cake. I blew out the candles myself. | You are the ninth king. The others ran, too. | g100 h-2 / h2 | There was cake for everybody. It was a little damp.
# brother-gabriel | Brother Gabriel | village | church | villager | 3 | none | now
Peace, Your Majesty. I ask for no gold. I only have a few good words, and they are free. May I? | (He reads. The hall goes quiet.) | Then I keep them warm for you. Peace. | h5
I walked all night, and the road was kind. May I read something to your people? It is short. | (He reads. Somebody takes off his hat.) | Then I read it to the road. It listens well. | h5
There was a quarrel at your gate. I have a line for days like this. May I read it? | (He reads. Two people shake hands.) | Then I sit down between them. That helps, too. | h5
You look tired, Your Majesty. I bring no advice, only one good sentence. Would you like to hear it? | (He reads slowly. Nobody coughs.) | Then rest. That is a good word as well. | h5
An old woman gave me bread today and asked for a verse. There is enough for two. May I? | (He reads. It smells a little of bread.) | Then I give you the bread. Peace. | h5
It is dark early these days. I carry no lamp, but I know a line about light. May I? | (He reads. The candles stand very still.) | Then I wait until the morning. It always comes. | h5
A child asked me what is worth more than gold. I know a good answer. May I read it out? | (He reads. The child nods, as if she knew.) | Then she will find it alone. Children do. | h5
Your people carry a lot, Your Majesty. My words weigh nothing. May I share a few? | (He reads. Some shoulders drop a little.) | Then I carry a basket for somebody. Peace. | h5
I met a man who was angry with everybody. We talked until sunrise. May I tell you how it ended? | (He reads. It ended well.) | Then I tell you when you are ready. | h5
I leave no bill and no flyer, Your Majesty. Only a verse, and then I walk on. May I? | (He reads. The door stays open for a while.) | Then I only walk on. God bless you. | h5
# grumbold | Grumbold | special |  | trade | 6 | says | now
I AM HUNGRY, SMALL KING. FIFTEEN LOAVES, OR I EAT SOME OF YOUR PEOPLE. BREAD? | MMH. CRUSTY. I LIKE YOU. | THEN PEOPLE. THEY ARE CRUSTY, TOO. | b-15 / p-2 | Grumbold ate a whole cart of bread. Then he wiped his mouth with the cart. | Grumbold ate some of our people. He says that they were crusty.
I TRIED SALAD. IT RAN AWAY. IT WAS A GARDENER. TWENTY LOAVES INSTEAD? | GOOD. THE GARDENER SAYS THANK YOU. | THEN I LOOK FOR HIM AGAIN. | b-20 / p-2 | Grumbold left the gardener alone and ate the bread. The gardener cried a little. | Grumbold came for salad again. Some of our people are gone.
IT IS MY BIRTHDAY. I AM SIX HUNDRED. TWENTY-FIVE LOAVES, OR YOUR GUESTS. WELL? | NOBODY EVER BAKED FOR ME. I HAVE SMOKE IN MY EYE. | THEN I INVITE THEM MYSELF. | b-25 / p-2 | Grumbold had a birthday. He blew out the candles, and the bakery. | Grumbold invited some of our people to dinner. They were the dinner.
# horrible-beast | The Horrible Beast | special |  | trade | 7 | says | now
ROAR! I am a real monster! One hundred and fifty gold, or I eat HALF of the village! (Hihi.) | ROAR! Thank you! I mean: ROAR! (Run, run, run!) | Roar? Oh. (He said no. What do we do now?) | g-150 / h3 | Children bought all the sweets in town. They paid in gold and giggled. | Somebody giggled behind the barn: He nearly believed us!
ROAR! I am a DIFFERENT monster! Two hundred gold, or half of the village is gone! (Stop pushing!) | ROAR! (We can buy a pony! Two ponies!) | Then I eat them... tomorrow! (I must be home by six.) | g-200 / h3 | Some children ride a new pony through the town. They paid in gold and giggled. | Somebody giggled behind the barn: Next time I am the head!
ROAR! I am the father of the other two! Two hundred and fifty gold, or I am VERY hungry! (Ow, my foot!) | ROAR! (I told you! The deep voice works!) | Grr. (He knows. He looked at our shoes.) | g-250 / h3 | The children own a sweet shop now. They laugh about it all day long. | Somebody giggled behind the barn: We need longer trousers!
# timber-tom | Timber Tom | village |  | villager | 4 | says | now
I cut wood, Your Majesty. Two gold a log. You say how many, I say ouch. Do we start? | Timber! Sorry. I always say that. | Then the trees are happy. I am not. | g-2 w1 h1 / h-1
My axe is sharp today, Your Majesty. Two gold a log, and you say how many. Shall I? | Done. The forest asked who sent me. I said you. | Then I cut my toenails. It is louder. | g-2 w1 h1 / h-1
# crumbs | Crumbs | village |  | villager | 4 | says | now
The oven is hot, Your Majesty! Two gold a loaf, and you say how many. Shall I bake? | Careful, hot! I say that to the bread, too. | Then I eat the dough. Again. | g-2 b1 h1 / h-1
I got up at three, Your Majesty. Nobody asked me to. Two gold a loaf. Do you want some? | Fresh! If it squeaks, that is the crust. I hope. | Then I go back to bed. It smells of bread there. | g-2 b1 h1 / h-1
# doctor-pricey | Doctor Pricey | village |  | trade | 6 | says | now
I cure everybody, Your Majesty. All of them, before supper. One hundred gold. Shall I open my door? | Say aah. That was two gold. I am joking. It was three. | Then stay healthy. All of you. Good luck. | g-100 h10 | The doctor opened his door for a day. The whole street said aah.
They sneeze again, Your Majesty. I can hear it from here. One hundred and twenty gold, and it stops? | The next one, please! And the next bill! | I leave you an apple. That is all I can do for free. | g-120 h12 | The doctor was back. Nobody is ill, but everybody has a bill.
# professor-oops | Rick | special |  | trade | 6 | says | now
I built something, Your Majesty. You would not understand it. Sixty gold. Can we get this over with? | Do not touch it. Do not thank me, either. | Fine. I had already forgotten you. | g-60 | Something new hums behind the castle. It hops a little, too.
The last one was perfect, Your Majesty. You held it wrong. Sixty gold for a better one. Yes? | It works. Of course it works. Probably. | Then stay in the dark ages. It suits you. | g-60 | A new invention stands in the yard. The lid is already gone.
# glitchy-glenn | Glitchy Glenn | village |  | trade | 6 | none | evening
G-good day, Your Majesty. I would like to l-live here. I pay well. My head is only sometimes over there. | Thank y-y-you! I will be very n-normal. Mostly. | I under-under-understand. I walk out through the wall. | h0 / h2
Hello again. Hello again. The other half of my house wants to m-move in, too. I pay well! May it? | I love my new half. I am in the k-kitchen. And in the roof. | Then I f-fall through the floor. It is quicker. | h0 / h2
# just-norman | Just Norman | village |  | funny | 5 | none | now
This is a game, Your Majesty. Nobody here is real. I am code, too. I know a bug that makes gold. Shall I? | There. From nowhere. I will tell everybody how it works. | You had to say that. It is one of two buttons. | g10 h-1 / h1
Nobody in this hall feels anything. I checked the code. The gold bug still works, by the way. Again? | See? Now I go and tell the baker that he is a list. | Fine. I walk to the right now. We all do. | g10 h-1 / h1
Did you notice that seven people come every day? Never eight. I can press the gold bug once more. Yes? | It worked. I told the queue. They took it badly. | Then I wait outside. There is no outside, by the way. | g10 h-1 / h1
# the-dark-one | The Dark One | special |  | funny | 12 | none | now
国王，你怕黑吗？ | 给你。 | …… | g200 h0 / h-2 | A heavy purse stood in the dark. Nobody had put it there. | All the candles went out for a moment. Nobody saw why.
# don-banana | Don Banana | special |  | trade | 6 | says | now
I am Don Banana, CEO of all bananas. Forty gold for a crate. Do not ask if I know them. Deal? | A pleasure. Eat them before they get brown. | You will hear from my lawyers. They come in bunches. | g-40 b20 h2 / h-1 | A crate of bananas came to the castle. Nobody saw who brought it.
Your people still talk about pears, Your Majesty. I can make that stop. Sixty gold for two crates. Yes? | Breakfast: banana. Dinner: banana. You get used to it. | Mind the floor when you stand up. Somebody dropped a peel. | g-60 b30 h2 / h-1 | Everybody had bananas for supper. Nobody talks about pears any more.
My lawyers are bananas, too. They say: eighty gold, three crates, and never ask about the third. Well? | It was bananas. It is always bananas. | Then we leave. All of us, in one bunch. | g-80 b45 h3 / h-1 | The third crate was full of bananas as well. The town is almost disappointed.
# adam-wondra | Adam Wondra | special |  | trade | 9 | says | now
I want to open a boulder bar, Your Majesty. Beer below, wall above. One hundred and fifty gold? | We open tonight. Please climb first, and drink later. | Then I climb your castle. It is free, and it has holds. | g-150 h0 / h-1 | The boulder bar is open. The first guest came down faster than planned.
The bar was full, Your Majesty. One more wall for one hundred and fifty gold? | It leans a little. That makes it better. | Fine. I will hang around a bit longer. | g-150 h0 / h-1 | The boulder bar has a second wall. It leans over the tables now.
# barnaby-bugg | Gubert | special |  | trade | 9 | hints | now
I have four thousand beetles and no roof, Your Majesty. A museum for a full purse? They eat very little. | Doors open at nine. Mind the floor. It moves. | Then they all come home with me again. All of them. | g-80 h0 / h-1 | The beetle museum is open. Please count your buttons when you leave.
Horst got a prize for the best horn, Your Majesty. He wants a room of his own. A full purse? | He says thank you. That was the clicking. | I will tell him. Please do not look him in the eyes. | g-80 h0 / h-1 | A beetle called Horst has his own room now. It has a balcony.
# zark-muckerberg | Zark Muckerberg | special |  | trade | 9 | none | now
Your people could see each other's dinners all day, Your Majesty. It is free, and I pay YOU. May I? | Great. They have already stopped talking. | I understand. I have read your diary, so I knew. | h0 / h1 | Everybody looks at the dinner of somebody else. Their own gets cold.
Now everybody can compare their hut with a castle, Your Majesty. I pay every evening. Shall I start it? | Perfect. Nobody will look up again. | No problem. I will ask again tomorrow. And tonight. | h0 / h1 | A whole street compared its huts with the castle. Nobody waved today.
# lumber-jill | Lumber Jill | village |  | villager | 6 | says | now
I cut all this before breakfast, Your Majesty. Twenty gold for the whole cart. Do we have a deal? | Good. Mind your toes. | Your loss. It was very straight wood. | g-20 w15 h0 / h-1
I named this tree after you, Your Majesty. Then I cut it down. Twenty gold for all of him. Deal? | He was a good tree. A bit loud. | Then you stay in my garden. | g-20 w15 h0 / h-1
This oak was very old, Your Majesty. It had enough of everybody. Twenty gold, and it is yours. Yes? | Do not put it near other oaks. They talk. | Then I make a chair of it. For me. | g-20 w15 h0 / h-1
# queen-mimi-the-small | Queen Mimi the Small | village |  | funny | 5 | says | now
I am queen of our back garden. May I try your throne? I need three loaves, to put under my feet. | Bring me a pancake! Oh, this is good. | My kingdom will hear about this. Both hens. | b-3
My teddy is now my ambassador. He needs a chair at your table. A high one, for twenty-five gold. | He says thank you. He is shy. | He heard that, you know. | g-25
My army needs hats, Your Majesty. It is six snails. The hats are small. Ten gold, from queen to king? | They will march at once. You will see it by Friday. | Then they go to war without hats. | g-10
I want to build a wall around my garden. The hens agree. Six logs, please. We can still wave. Yes? | You may visit. Knock, and bring cake. | Then I draw the wall. With a stick. | w-6
# sir-osbert-rustwick | Sir Osbert Rustwick | court | noble | funny | 6 | hints | evening
I hear shouting in the village, Your Majesty. I could squeak at them. A little gold for oil, and I go? | I am on my way! You will hear me for an hour. | Then I sit. That squeaks, too. | g-15
I am dressed for a parade, so they may listen to me. A few coins for the oil, and I calm the people? | Chest out. Knees... knees later. | What a waste of a good cloak. | g-15
I ended the Soup Riot, Your Majesty. I fell on the soup. Shall I try it again, for a small purse? | Clear the stairs! This takes a while. | As you wish. My knees say thank you. | g-15
# sir-pip-of-the-pot | Sir Pip of the Pot | village |  | villager | 5 | says | evening
I am a very brave knight! I go on a quest until supper. May I have three loaves, for the long road? | To the end of the street! And back! | I will be bigger on Thursday. Ask me then. | b-3
There is a dragon behind our shed, Your Majesty. It says meow. Ten gold for a sword? A wooden one? | Hold my pot! No, wait. I need the pot. | Then I will talk to it. Bravely. | g-10
A knight needs a castle, Your Majesty. Mine is a table with a blanket. May I have five logs? | You may visit. The password is soup. | Then the dragon will simply walk in! | w-5
# linus-hum | Linus Hum | special |  | villager | 5 | says | now
My bees made far too much honey, Your Majesty. Twenty gold for a whole pot? It goes on everything. | Sticky fingers are a royal right! | Then I will eat it myself. With a big spoon. | g-20 b14 h2
The bees were in your roses, Your Majesty. The honey is the best yet. Thirty gold for the big pot? | They say thank you for the roses. | I shall tell them gently. They take things personally. | g-30 b20 h3
This honey is so thick that it stands by itself. Twenty gold, and I leave it standing here. Yes? | Do not lean on it. I leaned on it. | Then it walks home with me. Slowly. | g-20 b14 h2
# nanette-slick | Nanette Slick | special |  | trade | 5 | hints | now
Everybody buys racing snails, Your Majesty! Thunder is the fastest. A few coins, and he is yours? | He likes you! He has just moved! Did you see it? | Tomorrow you will wish that you had! | g-40 / h-1 | The royal racing snail has started. It is expected at the finish in spring.
Thunder needs somebody to race against, Your Majesty. This is Lightning. He costs a full purse. Yes? | And they are off! Come back on Sunday. | Then Thunder wins. He always wins alone. | g-50 / h-1 | Thunder and Lightning had a race. Both of them fell asleep at the start.
This is the Emperor, the best snail of all! Nobody else has asked yet. A heavy purse, Your Majesty? | Sold! I must go! Do not ask me where! | Nobody wants him. Look at his little face. | g-60 / h-1 | The Emperor won the great snail race. He was the only one who came.
# osmund-threeroof | Osmund Threeroof | village |  | funny | 5 | hints | now
Nook has three houses, Your Majesty. You have a few more. Let us unite! A few coins for the flag? | We are one! I must tell the hen. She has a house, too. | The hen said you would say no. She is never wrong. | g-20 h4 / h-1
The hen has signed for the union. She owns the third house. Now a few coins for the great feast? | All of Nook will come. We need four chairs. | Then she takes her signature back. It was a footprint. | g-25 h5 / h-1
We are one country now, Your Majesty. Nook would like to be the capital. A few coins for the sign? | It is larger than the village. We are so proud. | The hen is very disappointed. I can tell by the eggs. | g-20 h4 / h-1
The hen says that your city may keep its name. A few coins, and we take the border away. It is a stick. | It is gone! I can see your castle from here! | Then the stick stays. Please step over it. | g-15 h4 / h-1
# old-nemo | Old Nemo | village |  | villager | 5 | says | now
Fish jump into my boat before I even say good morning! Would you take a barrel, for ten gold? | Still fresh! That one winked at you. | Back into the sea, my friends! | g-10 b14
Today a fish brought its whole family, Your Majesty. Fifteen gold for all of them. Even the uncle? | The uncle talks a lot. Eat him first. | I will tell them that the king is shy. | g-15 b20
My boat is so full of fish that I have to swim beside it. May I have eight logs, for a larger one? | The first catch is already on your table! | Then I keep swimming. The water is nice. | w-8 b14
# mawrice | Mawrice | special |  | trade | 8 | none | now
Good day, Your Majesty. I would like three of your people. No reason. Just like that. May I? | Thank you. I will be gentle. Mostly. | Then I howl all night. I am very good at it. | p-3 h0 / h-4 | Mawrice took three people home. He asked them if they were warm enough. | Mawrice howled all night. Nobody slept, but everybody is still here.
The last three were lovely, Your Majesty. Nobody complained afterwards. Three people more, please? | You are a good host. I mean it. | Not even a small one? How rude. | p-3 h0 / h-4 | Three people went for a walk with a mountain. The mountain came back. | Mawrice was offended. He told the whole valley, very loudly.
I am not even hungry, Your Majesty. I only like to have people around. Three people. Yes? | We will have such a nice evening. | Then I sit under your window and sigh. | p-3 h0 / h-4 | Mawrice had guests. He says that they were delicious. He means delightful. | Somebody sighed under all the windows. Two of them fell out.
# ragnar-lothbrok | Ragnar Lothbrok | special |  | trade | 9 | says | now
I came to plunder, king. But my back hurts. One hundred gold, and I tell everybody that I did it. Deal? | Good. I will burn something small. For the look. | Then I start with the first house. Stand back. | g-100 h0 / p-2 | Ragnar burned an old broom and sailed home. He looked very pleased. | Ragnar plundered the village. Some people did not run fast enough.
It is me again. The sea was boring. One hundred and twenty gold, or my axe gets a walk. What do you say? | You are the nicest victim I have. | My axe says thank you. It loves walks. | g-120 h0 / p-2 | Ragnar took the gold and left a good review of the kingdom. | Ragnar took his axe for a walk. The village is a lot quieter now.
My mother asks if I plunder enough. One hundred and forty gold, and she is proud of me. Yes? | I will tell her that you cried. | Nobody disappoints my mother. | g-140 h0 / p-2 | The mother of Ragnar is proud. She hung the purse over the fireplace. | Ragnar plundered for his mother. She asked if he had worn a scarf.
# attila-the-hungry | Attila the Hungry | special |  | trade | 7 | says | now
Nice hall. My horse likes it. Eighty gold, king, and we ride on. He does not like to wait. Well? | We were never here. The floor will tell another story. | Then I ride through your village. Slowly. | g-80 h0 / p-3 h-2 | A rider left the hall without a single arrow. The horse had left something. | Attila rode home through the village. His arrows were faster than he was.
The grass is gone, and so is my patience. Eighty gold for the road, or I practise a little. Which one? | My horse bows. He does not do that for everybody. | Then I practise. Your village is a good place for it. | g-80 h0 / p-3 h-2 | Attila rode on. The grass is already growing again. | Attila practised a little. Three people did not duck.
My grandfather took half of the world. I only take eighty gold. That is polite, is it not? | A clever king. There are not many left. | Then I am less polite. He would be proud. | g-80 h0 / p-3 h-2 | Attila took his gold and thanked the king. His grandfather never did that. | Attila was less polite in the village. His grandfather would be proud.
# monky | Monky | village |  | villager | 5 | says | now
I found a riot behind the bakery, Your Majesty. Sixty gold, and I end it with one stick. Yes? | It is over. They are all sitting down now. | Then I only watch. It is a good riot. | g-60 h8 / h-1 | One man with a stick ended a riot. The stick did not even touch anybody.
Twelve angry men, one bucket, Your Majesty. I have seen worse. Sixty gold, and it is quiet? | Done. The bucket has said sorry. | As you wish. I will stretch meanwhile. | g-60 h8 / h-1 | Twelve angry men are friends now. They share the bucket.
I hear shouting in the east, Your Majesty. My stick hears it, too. Sixty gold. Shall we go? | Nobody was hurt. Only their feelings. | My stick is disappointed in you. | g-60 h8 / h-1 | It is quiet in the east again. Somebody is even whistling.
# al-liance | Al Liance | court | court | trade | 12 | hints | now
I know everybody, Your Majesty. Nobody knows why. Hire me for a chest of gold? | Splendid! I have already packed. I always have. | Then I will be friends with your neighbours. Only them. | g-120 h0 / h-1 | Al Liance left through all the gates at once. He has friends behind each of them.
The desert sends greetings, Your Majesty. The mountains, too. A chest of gold for more friends? | I shake hands with both hands. It saves time. | They will be so sad. I will tell them slowly. | g-120 h0 / h-1 | Al Liance travels again. Four countries have put the kettle on.
They all ask about you, Your Majesty. A chest of gold, and I say something nice? | I will say that you are tall. | Then I will only say that you exist. | g-120 h0 / h-1 | Now the whole world believes that the king is tall.
# sir-rave-of-the-crab | Sir Rave of the Crab | animals |  | funny | 8 | says | evening
Clack! (Sir Rave wants to give a party for the whole town. It costs two hundred gold. Do we dance?) | CLACK! (He is already dancing. Sideways.) | Clack. (He turns the music off. It was very quiet music.) | g-200 h20 / h-2 | The whole town danced until morning. Everybody walks sideways now. | There was no party. A crab swept the empty square alone.
Clack clack! (The last party is still going on in one cellar. Two hundred gold for a new one?) | Clack! (Everybody is invited. The hens, too.) | Clack... (He takes his shells and leaves along the wall.) | g-200 h20 / h-2 | Even the hens danced. One of them was really good. | The people had already put on their good shoes.
Clack! (He has a plan: louder. It costs two hundred gold, and the windows may break. Yes?) | CLACK CLACK! (The first window is gone. It is going well.) | Clack. (He dances alone in the yard. It is a sad dance.) | g-200 h20 / h-2 | The party was heard on the other side of the hills. They asked for more. | A crab danced alone in the yard. Three children cried.
# kingsley-knockoff | Kingsley Knockoff | special |  | trade | 7 | says | evening
I look exactly like you, Your Majesty. For eighty gold I go down and speak in your name. You can rest? | Very good. I mean: very good, says the king. | Then I am only a man with a crown. Again. | g-80 h0 / h1 | The king was seen in the town. He was also seen on his throne. | A man with a crown went home on foot. People waved at him, just in case.
It went so well last time! They still talk about it. Eighty gold, and I say a few more things for you? | I will be very generous. In your name. | As I wish. I mean, as you wish. | g-80 h0 / h1 | The king gave a long speech at the well. The king knows nothing about it. | A man with a crown asked for a discount at the bakery. He got none.
The people love us, Your Majesty. Me a little more. Eighty gold for one more speech. What can go wrong? | I have not written anything down. It comes from the heart. | The other king is sad now. | g-80 h0 / h1 | There were two kings today. Only one of them had a plan. | The other king spoke to the pigeons. They left early.
# doctor-downside | Doctor Downside | special |  | trade | 10 | says | now
You are all upside down, Your Majesty. I can help. My device costs only one hundred and fifty gold. Yes? | Hold on to something. Not to me. | Then stay down there. Up there. Whatever. | g-150 h0 / h-1 | The new device works. Nobody knows what it is good for. | The children would have loved to float. Now they have to jump.
Your chair could float, Your Majesty! Nobody could sit on it. One hundred and fifty gold for the device? | It works! What is it good for? Good question. | You will regret it when everything falls. | g-150 h0 / h-1 | A chair hangs under the ceiling. Everybody agrees that it is up there. | The chair stays on the floor. Doctor Downside calls that old fashioned.
The new one is larger and does the same. One hundred and fifty gold, and a little oil. Shall I bring it? | Please do not look for the switch. There is none. | I would shake my head. But then I start to spin. | g-150 h0 / h-1 | The larger device is here. It does the same, but louder. | Doctor Downside shook his head and is still spinning.
`;

// Who is still the way he was, see stories.js and the files of the cast.
const UNCHANGED_GUESTS = ['goldie-the-wish-fish'];

// Who is not ready yet. They do not come to the king, and the page of the characters says that they will.
const COMING_SOON = new Set(['professor-oops']);

// Whoever leaves something to luck. It is decided with the yes and seen in the evening. "share" is how often it goes well.
// onDays: no luck at all, but a quest that only goes well on 'even' or on 'odd' days of the kingdom; pays: so many times the price
// from: the first visit with luck, isLast: nobody comes again after he was lucky, times: so many times the gold that he took
const LUCK = {
  'granny-purl': {
    share: 0.1, isLast: true,
    good: { change: { gold: 400 }, lines: ['WORLD RECORD! The prize is yours, dear. I am retiring!'] },
    bad: { change: { happiness: 1 }, lines: ['So close! The judge fell asleep first.', 'One second too slow. I waved at somebody.'] },
  },
  'scarlet-the-pirate': {
    share: 0.1, isLast: true,
    good: { change: { gold: 500 }, lines: ['THE TREASURE! It was under my hat! Half of it is yours!'] },
    bad: { change: { happiness: 1 }, lines: ['I found a boot! It is mine. I was looking for that, too.', 'I dug all day. Then I remembered. It was another island.'] },
  },
  'griselda-the-witch': {
    share: 0.1, times: 10,
    good: { change: {}, lines: ['TEN TIMES, BRO! I am as surprised as you are!'] },
    bad: { change: {}, lines: ['So, bro. Funny story. It is gone. But we made friends!', 'Bro, it is not gone. It is just not here. Or anywhere.'] },
  },
  'sir-evenfall': {
    onDays: 'even', pays: 2.5,
    good: { change: {}, lines: ['The quest is done. I counted the gold in pairs.', 'I won. Two of them ran away. I had not even started.'] },
    bad: { change: {}, lines: ['The gold is gone, and so is one glove. It was an odd day.', 'The road was odd today. I come home with nothing.'] },
  },
  'sir-oddbright': {
    onDays: 'odd', pays: 2.5,
    good: { change: {}, lines: ['VICTORY! Three times around the castle with the gold!', 'I won! The odds were with me!'] },
    bad: { change: {}, lines: ['We were even. Then I fell off the horse. The gold is gone.', 'I came second. There were two of us. The gold is gone.'] },
  },
  // The old knight is not worth much, but now and then he really ends the unrest.
  'sir-osbert-rustwick': {
    share: 0.35,
    good: { change: { happiness: 9 }, lines: ['They heard my knees and thought it was an army. Everybody went home!', 'They stopped shouting to help me up the hill. Now we are friends.'] },
    bad: { change: { happiness: 1 }, lines: ['I arrived, Your Majesty. It was already over. It was over yesterday.', 'I fell asleep on the way. The people put a blanket on me.'] },
  },
  'sir-pip-of-the-pot': {
    share: 0.4,
    good: { change: { gold: 20, happiness: 1 }, lines: ['I found a treasure! It was under our stove! Mother does not know yet.', 'The dragon gave up! It gave me its gold. And a mouse.'] },
    bad: { change: { happiness: 1 }, lines: ['The quest is over. I had to be home for supper. We had soup.', 'I won against a bush. It started it.'] },
  },
  // Whatever he says in the name of the king, it ends badly: one of these, and nobody knows which.
  'kingsley-knockoff': {
    outcomes: [
      { change: { happiness: -8 }, lines: ['I told them what you really think of their hats. In your name. They did not clap.', 'I called the baker a potato, says the king. It was meant kindly. By me.'] },
      { change: { gold: -60 }, lines: ['I promised a coin to everybody who waved. In your name. Everybody waved.', 'The king pays for all the drinks, I said. They were very thirsty, says the king.'] },
      { change: { bread: -20 }, lines: ['I invited the whole town to supper. In your name. They have already eaten it.', 'Free bread for everybody, I said! They cheered. The cellar is a bit empty now.'] },
      { change: { people: -3 }, lines: ['I sent three people on a holiday. For ever. In your name. They have packed.', 'I made three people kings of other countries. In your name. They have left.'] },
    ],
  },
  'midnight-mittens': {
    share: 0.5, from: 1,
    good: { change: { gold: 25 }, most: 60, lines: ['(A purse lies on your pillow. It is a little wet.)'] },
    bad: { change: { happiness: 1 }, lines: ['(A mouse lies on your pillow. He is very proud.)'] },
  },
};

// Takes everything the king has, but not more than he can carry. Whoever has nothing gets a coin or two himself.
const TAKES_ALL = {
  guest: 'griselda-the-witch',
  most: 300,
  tooRich: { words: 'Bro. That is a LOT of gold. I can only carry three hundred. By tonight it is ten times more. You in?' },
  poor: { words: 'Bro. You have no gold? Respect. That is very early. Take ten of mine. For the look. Okay?', thanks: 'Now we are both investors.', sorry: 'Proud and poor. That is a whole brand, bro.', change: { gold: 10 } },
};

// Long missions: with a yes they run for many evenings, and the king can stop them early, see missions.js. "everyEvening" has
// one entry for each visit. "penalty" is what somebody takes who was stopped. isOpen: it never ends by itself.
const OPEN_END = 999; // evenings
const MISSIONS = {
  'telon-pusk': { title: 'Data center', evenings: 14, everyEvening: [{ gold: 40, happiness: -2 }, { gold: 50, happiness: -2 }, { gold: 65, happiness: -2 }], penalty: 200 },
  'shady-sid': { title: 'Night market', evenings: 4, everyEvening: [{ gold: 25 }, { gold: 30 }, { gold: 35 }], penalty: 100 },
  'professor-oops': { title: 'An invention', evenings: 10, isInvention: true, penalty: 30 },
  'adam-wondra': { title: 'Boulder bar', evenings: 12, nights: 'boulder-bar', penalty: 100 },
  'barnaby-bugg': { title: 'Beetle museum', evenings: 12, everyEvening: [{ gold: -10, happiness: 2 }, { gold: -10, happiness: 2 }], penalty: 60 },
  'zark-muckerberg': { title: 'Fakebook and Instaglum', evenings: 14, everyEvening: [{ gold: 30, happiness: -3 }, { gold: 30, happiness: -3 }], penalty: 150 },
  'al-liance': { title: 'Friends everywhere', evenings: 12, isJourney: true, penalty: 80 },
  'doctor-downside': { title: 'Antigravity device', evenings: OPEN_END, isOpen: true, everyEvening: [{ gold: -15 }, { gold: -15 }, { gold: -15 }], penalty: 0 },
};

// What the owner of a mission says on every evening of it.
const EVENING_LINES_OF_MISSIONS = {
  'doctor-downside': [
    'Tonight your soup floats, Your Majesty. The spoon does not. That is fifteen gold.',
    'The cat floats now. She acts as if she had planned it. The device needs oil.',
    'One sock went up to the ceiling. Nobody knows whose. The device is very hungry.',
    'It works perfectly! A hen is on the roof. From below. The bill is on the roof, too.',
    'All the hats are under the ceiling. Everybody looks up to you now.',
  ],
};
// What happens only once, in the evening after the yes. It has a card with a picture, see deals/pictures.js. "lines" has one for
// each visit.
const EVENING_EVENTS = {
  'glitchy-glenn': {
    title: 'A house for Glenn', change: { gold: 150, happiness: -8 },
    lines: [
      'I moved in! Here is the r-rent. My house is only half l-loaded, but the screaming is complete.',
      'My neighbours saw the new half t-tonight. They ran. They forgot their shoes. Here is the r-rent.',
    ],
  },
};
const EVENINGS_THAT_COUNT = 30; // of a mission without an end, for the most that it can cost

// The diplomat travels. On most evenings he makes a friend, and every friend sends gold on every evening from then on. Now and
// then somebody sends a present as well. Everything is decided with the yes.
const JOURNEY = {
  share: 0.7, goldOfFriend: 4, presentEvery: 4,
  friends: [
    'I had tea with the queen of the desert. We have a friend there now.',
    'I lost at cards against the northern king. On purpose. He loves us.',
    'I sang with the mountain people. They want me to stop, but they like you.',
    'I praised a very ugly bridge. The whole country hugged me.',
    'I danced at three weddings. We are related to an island now.',
    'I listened to a duke for nine hours. He calls us his best friends.',
  ],
  troubles: [
    'I called the wrong man king. The right one saw it. No new friend today.',
    'I sat on a hat today. It was a very important hat.',
    'I said that their soup was interesting. That means something else there.',
  ],
  presents: [
    { change: { bread: 12 }, line: 'Our friends sent a whole cart of bread. It speaks a little French.' },
    { change: { wood: 10 }, line: 'Our friends sent wood. It was a bridge. They have built a nicer one.' },
    { change: { happiness: 4 }, line: 'Our friends sent an elephant for one evening. Everybody has touched it.' },
  ],
};

// Missions with good and bad evenings: "share" says how often an evening is a good one, and "lines" what went wrong on a bad one.
const NIGHTS = {
  'boulder-bar': {
    share: 0.7, good: { gold: 35 }, bad: { gold: -15, happiness: -1 },
    lines: [
      'Somebody jumped for the top and landed in the soup. I paid for the soup.',
      'We found out that the wall was not a wall. It was the door. I paid for the door.',
      'A man has been hanging up there since lunch. We had to buy a longer ladder.',
      'Free beer for everybody who reaches the top! Everybody reached the top.',
    ],
  },
};

// What he builds for the king. In the evening it turns out whether it is a good one ("share" says how often), and then it runs
// for some evenings like any other mission.
const INVENTIONS = {
  share: 0.6,
  good: [
    { title: 'Coin washer', everyEvening: { gold: 12 }, line: 'It washes coins, and more come out than go in. Do not ask. You would not follow.' },
    { title: 'Tickle engine', everyEvening: { happiness: 3 }, line: 'It tickles the whole town at once. They love it. I find it embarrassing.' },
  ],
  bad: [
    { title: 'Coin eater', everyEvening: { gold: -8 }, line: 'It eats coins. I built the mouth first. Even I make a mistake. Once.' },
    { title: 'Toast cannon', everyEvening: { bread: -3 }, line: 'It shoots our bread at the moon. The moon is not even hungry. Nor grateful.' },
    { title: 'Screaming clock', everyEvening: { happiness: -2 }, line: 'It tells the time. It screams it. All night. You wanted a clock.' },
  ],
};

// They sell as many pieces as the king wants: after a yes they ask for the number. The change of a visit is that of one piece.
const SELLERS = {
  'timber-tom': { good: 'wood', price: 2, most: 30, asks: ['How many logs? I can carry thirty.', 'How many? The forest is listening.'] },
  crumbs: { good: 'bread', price: 2, most: 30, asks: ['How many loaves? Thirty is all the oven can take.', 'How many? Say a number. I love numbers. They are round.'] },
};

// With them the king has a third button: he can flirt. It is a no with other words, one answer for each visit.
const FLIRTS = {
  'lumber-jill': {
    change: { happiness: 1 }, // the whole court has heard it
    replies: [
      'That is sweet, Your Majesty. But I only work with wood.',
      'Still only wood, Your Majesty. You are more of a marble man.',
      'You are not even a little bit wooden, Your Majesty. Sorry.',
    ],
  },
};

// What somebody carries, one name for each visit, when it is not always the same: Big Gourdon has only one harvest at a time.
// The look with such a thing is TODAYS_LOOKS["<guest id> <name>"]; without a name it is the usual look.
const CARRIES = {
  'odo-bigpumpkin': ['', 'carrot', 'cabbage', 'small-carrot', '', 'carrot', 'small-cabbage', 'melon', '', 'small-pumpkin'],
};

// Asks several things in a row, and only the right answers bring something. All of them together are one decision.
const QUESTIONS = {
  'the-dark-one': { asks: ['国王，你怕黑吗？', '你看得见我的脸吗？', '你要我走吗？', '那么，你要我的金子吗？'], rightAnswers: [false, false, false, true] },
};

// Whoever gets nothing eats a part of the people, but never the last ones.
const EATERS = { grumbold: { share: 0.1, least: 2 }, 'ragnar-lothbrok': { share: 0.05, least: 2 }, 'attila-the-hungry': { share: 0, least: 3 } };

// Whose party makes everybody happy, also those who are happy already.
const PARTY_GUESTS = ['sir-rave-of-the-crab'];

// Nobody wants to see them too often: they never come before their time.
const GUESTS_WITH_PATIENCE = [...Object.keys(EATERS), 'mawrice', 'monky', 'kingsley-knockoff'].filter((id) => id !== 'grumbold');

// He comes when the people are unhappy, before all the others. In good times he only comes now and then. After his work the angry
// villagers stay at home for some days.
const PEACEMAKER = { guest: 'monky', restInGoodTimes: 10, calmEvenings: 5 };

// Whoever brings an illness: in the evening so large a part of the people dies.
const ILLNESS = {
  'coughing-carl': { least: 0.2, most: 0.25, lines: ['I only shook a few hands. Then a few more. So many people died in the night. I am sorry.', 'I drank from the well first. Then everybody else did. Many of them are dead now.'] },
};

// Whose yes changes the whole picture for a while, see magic-view.js.
const MAGIC_OF_GUESTS = { fungilina: 'funky', 'doc-tremor': 'quake' };

// What somebody adds after his thanks, one thought for each visit: Diogenes his philosophy, Brother Gabriel a verse.
const WISDOM_OF_GUESTS = {
  'a-quiet-stranger': [
    'You said yes and did not ask what honest means. Only honest men forget to ask that.',
    'Whoever owns a lot has many small masters. Count your chairs tonight, king. Then count who sits.',
    'Everything you own has a tiny hand. You think you hold it. Look again who holds whom.',
    'The sun has no throne, and still everybody looks up. Think about that when you sit down.',
    'If a hen can be a man, then a man with a crown can be anything. Even a good king.',
    'Whoever can live with a no is free. Whoever only hears yes has never met anybody.',
    'A border is a line that birds cannot read. I often wonder which of us is the clever one.',
  ],
  // verses of the New Testament, World English Bible (free to use)
  'brother-gabriel': [
    "Love is patient and is kind; love doesn't envy. Love doesn't brag, is not proud. (1 Corinthians 13:4)",
    "Blessed are the peacemakers, for they shall be called children of God. (Matthew 5:9)",
    "Ask, and it will be given you. Seek, and you will find. Knock, and it will be opened for you. (Matthew 7:7)",
    "Come to me, all you who labor and are heavily burdened, and I will give you rest. (Matthew 11:28)",
    "As you would like people to do to you, do exactly so to them. (Luke 6:31)",
    "The light shines in the darkness, and the darkness hasn't overcome it. (John 1:5)",
    "But now faith, hope, and love remain—these three. The greatest of these is love. (1 Corinthians 13:13)",
    "Rejoice in the Lord always! Again I will say, Rejoice! (Philippians 4:4)",
    "Don't be overcome by evil, but overcome evil with good. (Romans 12:21)",
    "There is no fear in love; but perfect love casts out fear. (1 John 4:18)",
  ],
};

// The queen: with the yes to this visit she stays, and this comes at the end of every day.
const WEDDING = { guest: 'florian-holdstill', visit: 4, everyEvening: { happiness: 1 }, line: 'The king is married! Everybody threw rice. The hens stayed until late.' };

const CHANGE_LETTERS = { g: 'gold', b: 'bread', w: 'wood', p: 'people', h: 'happiness' };

function readCastChange(text) {
  const words = text.split(' ').filter((word) => word && word !== '-');
  const pairs = words.map((word) => [CHANGE_LETTERS[word[0]], Number(word.slice(1))]);
  return Object.fromEntries(pairs);
}

function readCastVisit(cells) {
  const [words, thanks, sorry, changes, yesNews = '', noNews = ''] = cells;
  const [yesText, noText = ''] = changes.split('/');
  const change = readCastChange(yesText);
  const changeIfRefused = readCastChange(noText);
  const news = {};
  if (yesNews) news.yes = yesNews;
  if (noNews) news.no = noNews;
  return { words, thanks, sorry, change, changeIfRefused, news, gift: '', effect: '' };
}

// What a quest brings home: the price again, and more.
const questReward = ({ pays }, { change }) => ({ gold: Math.round(-change.gold * pays) });

// The most that luck can bring with a yes; the ranking has to know it.
function mostLuckOf(id, visit) {
  const luck = LUCK[id];
  if (!luck) return {};
  if (luck.outcomes) return {};
  if (luck.pays) return questReward(luck, visit);
  if (luck.times) return { gold: luck.times * TAKES_ALL.most };
  return { gold: luck.good.most ?? luck.good.change.gold ?? 0 };
}

// What a mission brings and costs on every evening of it.
function missionOf(id, index) {
  const { evenings, everyEvening, nights, isOpen = false } = MISSIONS[id];
  if (nights) return { evenings, everyEvening: NIGHTS[nights].good, nights: NIGHTS[nights], isOpen };
  return { evenings, everyEvening: everyEvening[index], isOpen };
}

const mostGoldOfInventions = () => {
  const { evenings } = MISSIONS['professor-oops'];
  const missions = INVENTIONS.good.map(({ everyEvening }) => goldOfMission({ evenings, everyEvening }));
  return Math.max(...missions);
};

// A new friend on every single evening.
const mostGoldOfJourney = ({ evenings }) => {
  const evening = Array.from({ length: evenings }, (_, index) => (index + 1) * JOURNEY.goldOfFriend);
  return evening.reduce((sum, gold) => sum + gold, 0);
};

const goldOfMission = ({ evenings, everyEvening }) => evenings * Math.max(0, everyEvening.gold ?? 0);

// The most gold that a yes can cost all in all: the price and every evening of a mission. The ranking has to know it, because whoever has paid so much can be in debt, and then the tax collector pays the debt.
function mostPriceOf(id, visit) {
  const { gold = 0 } = visit.change;
  const atOnce = Math.max(0, -gold);
  if (id === TAKES_ALL.guest) return TAKES_ALL.most;
  if (id in SELLERS) return atOnce * SELLERS[id].most;
  const outcomes = LUCK[id]?.outcomes ?? [];
  const worstOutcome = Math.max(0, ...outcomes.map(({ change }) => -(change.gold ?? 0)));
  if (!(id in MISSIONS) || MISSIONS[id].isJourney) return atOnce + worstOutcome;
  const { isInvention, isOpen } = MISSIONS[id];
  const evenings = isOpen ? EVENINGS_THAT_COUNT : MISSIONS[id].evenings;
  const worstEvenings = isInvention ? INVENTIONS.bad.map(({ everyEvening }) => everyEvening) : [visit.mission.nights?.bad ?? visit.mission.everyEvening];
  const perEvening = worstEvenings.map(({ gold: amount = 0 }) => amount);
  const mostPerEvening = Math.max(0, ...perEvening.map((amount) => -amount));
  return atOnce + mostPerEvening * evenings;
}

function addTodaysExtras(id, visit, index) {
  if (id in SELLERS) {
    const { asks, ...seller } = SELLERS[id];
    visit.sells = { ...seller, ask: asks[index] };
  }
  if (id in FLIRTS) visit.flirt = { reply: FLIRTS[id].replies[index], change: FLIRTS[id].change };
  if (id in CARRIES) visit.carries = CARRIES[id][index];
  if (id in QUESTIONS) visit.questions = QUESTIONS[id];
  if (id in EATERS) visit.eats = EATERS[id];
  if (PARTY_GUESTS.includes(id)) visit.isParty = true;
  if (id === PEACEMAKER.guest) visit.keepsCalm = true;
  if (MISSIONS[id]?.isInvention) Object.assign(visit, { isInvention: true, mostLuck: { gold: mostGoldOfInventions() } });
  else if (MISSIONS[id]?.isJourney) Object.assign(visit, { isJourney: true, mostLuck: { gold: mostGoldOfJourney(MISSIONS[id]) } });
  else if (id in MISSIONS) {
    const mission = missionOf(id, index);
    Object.assign(visit, { mission, mostLuck: { gold: goldOfMission(mission) } }); // the ranking has to know it
  }
  if (id in EVENING_EVENTS) {
    const { change, lines } = EVENING_EVENTS[id];
    Object.assign(visit, { event: { change, line: lines[index] }, mostLuck: { gold: change.gold } });
  }
  if (id in ILLNESS) visit.isIll = true;
  const isLucky = id in LUCK && index >= (LUCK[id].from ?? 0);
  if (isLucky) Object.assign(visit, { isLucky, mostLuck: mostLuckOf(id, visit) });
  if (id in WISDOM_OF_GUESTS) visit.wisdom = WISDOM_OF_GUESTS[id][index];
  if (id === TAKES_ALL.guest) visit.takesAll = true;
  if (id in MAGIC_OF_GUESTS) visit.magic = MAGIC_OF_GUESTS[id];
  if (id === WEDDING.guest && index === WEDDING.visit) Object.assign(visit, { isWedding: true, news: { yes: WEDDING.line } });
  visit.mostPrice = mostPriceOf(id, visit);
  return visit;
}

function readTodaysCast() {
  const cast = new Map();
  let guest = null;
  TODAYS_CAST_TEXT.trim().split('\n').forEach((line) => {
    const cells = line.replace(/^# /, '').split('|').map((cell) => cell.trim());
    if (line.startsWith('# ')) {
      const [id, name, group, rank, role, days, talk, timing] = cells;
      guest = { id, name, group, rank: rank || undefined, role, days: Number(days), talk, timing, visits: [] };
      cast.set(id, guest);
      return;
    }
    const visit = readCastVisit(cells);
    const visitWithExtras = addTodaysExtras(guest.id, visit, guest.visits.length);
    guest.visits.push(visitWithExtras);
  });
  return cast;
}

const TODAYS_CAST = readTodaysCast();
const COMES_TO_COURT = new Set([...TODAYS_CAST.keys(), ...UNCHANGED_GUESTS].filter((id) => !COMING_SOON.has(id)));

// The tables of the other files say the same about them.
TODAYS_CAST.forEach(({ id, role, talk, timing }) => {
  GUEST_ROLES[id] = role;
  GUEST_TIMINGS[id] = { timing };
  delete LASTING_SIZES[id];
  if (talk === 'none') delete PRICE_TALK[id];
  else PRICE_TALK[id] = talk;
});

// ---- luck and the rest of what their answers do
function pickLine(lines) {
  const index = Math.floor(Math.random() * lines.length);
  return lines[index];
}

function goodLuckChange(luck, request) {
  const { times, pays, good } = luck;
  if (pays) return questReward(luck, request);
  if (times) return { gold: -request.change.gold * times };
  const { change, most } = good;
  if (!most) return change;
  const steps = (most - change.gold) / 5;
  const extra = Math.floor(Math.random() * (steps + 1)) * 5;
  return { gold: change.gold + extra };
}

function goesWell({ share, onDays }, day) {
  if (!onDays) return Math.random() < share;
  const isEvenDay = day % 2 === 0;
  return isEvenDay === (onDays === 'even');
}

// What the evening of this day brings after a yes, or null: { change, line, isGood, isLast }
function drawLuck(request, day) {
  const luck = LUCK[request.id];
  if (!luck || !request.isLucky) return null;
  if (luck.outcomes) {
    const { change, lines } = pickLine(luck.outcomes);
    return { change, line: pickLine(lines), isGood: false, isLast: false };
  }
  const isGood = goesWell(luck, day);
  const side = isGood ? luck.good : luck.bad;
  const change = isGood ? goodLuckChange(luck, request) : side.change;
  return { change, line: pickLine(side.lines), isGood, isLast: isGood && Boolean(luck.isLast) };
}

// The share of the people who will die this evening is decided with the yes.
function illnessOf(id) {
  const { least, most, lines } = ILLNESS[id];
  const illShare = least + Math.random() * (most - least);
  return { left: {}, evenings: 1, illShare, line: pickLine(lines) };
}

// What the yes to an inventor starts. Nobody knows it before the evening.
function inventionOf(id) {
  const { share, good, bad } = INVENTIONS;
  const isGood = Math.random() < share;
  const { title, everyEvening, line } = pickLine(isGood ? good : bad);
  const { evenings } = MISSIONS[id];
  return { ...effectOfMission({ evenings, everyEvening }), title, line, isSecret: true };
}

// Where a diplomat goes, evening by evening: { change, line, friends }.
function journeyOf(id) {
  const { evenings } = MISSIONS[id];
  const { share, goldOfFriend, presentEvery, friends: friendLines, troubles, presents } = JOURNEY;
  const diary = [];
  let friends = 0;
  for (let evening = 1; evening <= evenings; evening += 1) {
    const isFriendly = Math.random() < share;
    if (isFriendly) friends += 1;
    const gold = friends * goldOfFriend;
    const fromFriends = gold > 0 ? { gold } : {};
    const hasPresent = evening % presentEvery === 0 && friends > 0;
    const present = hasPresent ? pickLine(presents) : null;
    const line = present?.line ?? pickLine(isFriendly ? friendLines : troubles);
    diary.push({ change: { ...fromFriends, ...present?.change }, line, friends });
  }
  const wholeGold = diary.reduce((sum, { change }) => sum + (change.gold ?? 0), 0); // still to come, as with every mission
  const left = wholeGold > 0 ? { gold: wholeGold } : {};
  return { left, evenings, isMission: true, diary };
}

// The angry villagers stay at home while this runs.
const calmOf = () => ({ left: {}, evenings: PEACEMAKER.calmEvenings, cost: {}, keepsCalm: true });

// ---- as many as the king wants
function mostPiecesOf({ sells: { price, most } }, { gold }) {
  const canPay = Math.floor((gold - STOCK_LIMITS.gold) / price);
  return Math.max(0, Math.min(most, canPay));
}

function withPieces(request, count) {
  const { good, price } = request.sells;
  const change = { ...request.change, gold: -price * count, [good]: count };
  return { ...request, change };
}

// The king has flirted instead of an answer.
function withFlirt(request) {
  const { reply, change } = request.flirt;
  return { ...request, sorry: reply, changeIfRefused: change, isFlirt: true };
}

// How many somebody eats depends on how many there are now.
function hungryRequest(request, { people }) {
  const { share, least } = request.eats;
  const wanted = Math.max(least, Math.round(people * share));
  const mayGo = Math.max(0, people - UNREST_RULES.peopleWhoStay);
  const eaten = Math.min(wanted, mayGo);
  const { people: usually, ...others } = request.changeIfRefused;
  const changeIfRefused = eaten > 0 ? { ...others, people: -eaten } : others;
  return { ...request, changeIfRefused };
}

// He asks for what the king has in this moment.
function requestForAll(request, { gold }) {
  const { most, tooRich, poor } = TAKES_ALL;
  const visits = TODAYS_CAST.get(TAKES_ALL.guest).visits;
  const usual = visits.find(({ thanks }) => thanks === request.thanks) ?? visits[0];
  if (gold <= 0) return { ...request, ...poor, isLucky: false };
  const words = gold > most ? tooRich.words : usual.words;
  return { ...request, words, change: { gold: -Math.min(gold, most) } };
}
