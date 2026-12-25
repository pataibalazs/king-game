// Everything that is said in "The long swap": a boy gives the king a button for an old spoon, and from then on somebody always wants
// what hangs on the hook beside the throne. Who wants what is in court/swap.js, the drawings are in court/swap-looks.js.
// Rows as in court/weights.js and court/talk.js. What a swap is worth can be heard, but nobody says it.
COURT_TEXTS.push(`
// ---- the boy
# special:swap:start | ask | - | -
! I would like to have your old spoon. I give you my button for it. Do we swap? | Thank you! Look after my button. It is the best one I have. | Then I ask you again when I am a bit taller.
> yes 1 | b2 m1 | You swapped with Wilkie. He cooked soup with your old spoon. His mother sent you some bread.
> no 1 | b-1 | You did not swap with Wilkie. He eats soup with a crust now, and he needs a lot of crusts.
# special:swap:again | ask | - | -
! I still have the button. You still have the spoon. Do we swap today? | Yes! Hang it up, so that everybody can see it! | Then I keep it. It is a good button.
> yes 1 | b2 m1 | You swapped with Wilkie. He cooked soup with your old spoon. His mother sent you some bread.
> no 1 | b-1 | You did not swap with Wilkie. His spoon is a crust, and he always eats the spoon.

// ---- for the button
# special:swap:tegan | both | - | -
! I give you one warm sock for the button. The other sock is lost. Do we swap? | Now the coat closes! The sock is still warm from my foot. | Then the coat stays open, and so does my nose.
> yes 1 | g10 | You gave Tegan the button. Her coat is finished. A cold rider bought it, and you got a part.
> no 1 | w-1 | You kept the button. Tegan closed her coat with a piece of your fence.
# special:swap:fitch | both | - | -
! He needs a second eye. I give you a snowball from last winter for it. Do we swap? | He can see! He looks at you! The snowball likes it cold. | Then he only sees half of the summer.
> yes 1 | m1 g10 | You gave Fitch the button. His snowman has two eyes now, and people pay to be looked at.
> no 1 | w-1 | You kept the button. Fitch gave his snowman an eye of your firewood.
# special:swap:posy | both | - | -
! The robe of the judge fell open in court. The button saves him. I have his old wig. Do we swap? | The law is closed again! Please do not comb the wig. | Then he must hold the law together with his hands.
> yes 1 | g10 | You gave Posy the button. The judge was so glad that he forgot to send you a bill.
> no 1 | g-10 | You kept the button. The robe of the judge fell open again, and he sent you the bill.

// ---- for the warm sock
# special:swap:hamish | both | - | -
! I have only one foot, and it is cold. I give you the front half of my boat. Do we swap? | It fits! For once nothing is left over. | Then it stays cold, and I stay on land.
> yes 1 | b2 | You gave Hamish the sock. With a warm foot he went fishing again. You got the biggest fish.
> no 1 | w-1 | You kept the sock. Hamish warmed his foot at your fire, and he used a lot of wood.
# special:swap:alpin | both | - | -
! The sock is for my cheese. It moves, and at night it is cold. It wants to live here. Do we swap? | It goes to you by itself. Look, it is happy! | It heard you. Now it is sad, and it smells.
> yes 1 | m1 | You gave Alpin the sock. Children come to the hall now. They want to see the cheese that moves.
> no 1 | b-1 | You kept the sock. The cheese of Alpin was cold, so it crept into your bread box.
# special:swap:rhoda | both | - | -
! I need a sock to close my jar. You get my oldest pickle for it. Do we swap? | Good. Now nothing can get out. I hope. | Then the jar stays open. Do not walk past it.
> yes 1 | b2 | You gave Rhoda the sock. Her jar is closed, and the kitchen gave you soup because it can breathe again.
> no 1 | b-1 | You kept the sock. The jar of Rhoda is open, and the bread near it tastes of pickle.

// ---- for the old snowball
# special:swap:thora | both | - | -
! I collect old winters, and this one is missing. I give you a spare hour in a bottle. Do we swap? | Last winter! I even remember that cough. | Then I must wait for the next one.
> yes 1 | g10 | You gave Thora the snowball. She shows her winters to visitors, and you get a part of the money.
> no 1 | w-1 | You kept the snowball. Thora waited beside it for a day and burned your wood while she waited.
# special:swap:sukey | ask | - | -
! I have never touched snow. I give you my key for it. It opens nothing. Do we swap? | It bites! It is lovely! Look, it is getting smaller! | Oh. Then I wait for winter. That is long.
> yes 1 | m3 | You gave Sukey the snowball. It lasted until noon. She tells everybody about it, again and again.
> no 1 | b-1 m-1 | You kept the snowball. Sukey put her hands into your flour and played that it was snow.

// ---- for the wig
# special:swap:clovis | both | - | -
! With this wig I look clever. I am a baron, but only on Tuesdays. You get the title. Do we swap? | I feel clever already! What did I want to say? | Then I must go on being clever from the inside.
> yes 1 | g10 | You gave Clovis the wig. He looks so clever that people pay him to be quiet.
> no 1 | w-1 | You kept the wig. Clovis made one of wood. It was your wood.
# special:swap:merle | both | - | -
! My geese sleep badly. The wig is a perfect nest. You get the goose that counts. Do we swap? | They sit in it already! They look like three judges. | Then they sleep on my own head again.
> yes 1 | b2 | You gave Merle the wig. Her geese sleep well in it, and she brought you eggs.
> no 1 | b-1 | You kept the wig. The geese of Merle made a nest of your bread.

// ---- for the front half of the boat
# special:swap:ruan | both | - | -
! I have the back half, and you have the front half! I want both. So do we swap our halves? | Now I have the front half! And you have... oh. Oh no. | You are right. I must think about it again.
> yes 1 | m2 | You swapped halves with Ruan. Now he has your half, and you have his. The whole harbour laughs.
> no 1 | w-1 | You kept your half of the boat. Ruan built the missing half himself. He took your wood for it.
# special:swap:jennet | both | - | -
! My hens need a roof, and this is a good one. I give you an egg of gold for it. Do we swap? | They sit under it already! Do not scratch the egg. | Then they stay wet, and wet hens are angry hens.
> yes 1 | m1 | You swapped with Jennet and got her egg. One corner of it is white. It is only painted.
> no 1 | b-1 | You kept your thing. The wet hens of Jennet moved into your bakery.

// ---- for the back half of the boat
# special:swap:isidor | both | - | -
! I play at night, so I need a bed that rocks. I give you my violin for it. Do we swap? | Now I sleep like a fish! Tune the violin on Sundays. | Then I sleep on my violin. It hurts both of us.
> yes 1 | m2 | You swapped with Isidor. He sleeps so well now that he plays the right notes.
> no 1 | w-1 | You kept your thing. Isidor sleeps on your wood pile now, and he snores in four voices.
# special:swap:mungo | both | - | -
! I am dirty, and this is a fine bath. I dig, so I drew a map of your cellar. Do we swap? | I will be white! My wife will not know me! | Then I stay black. It is also a colour.
> yes 1 | w1 m1 | You gave Mungo a bath. He is clean, and his wife asked him who he is. He dug out some wood for you.
> no 1 | b-1 | You gave Mungo no bath. He leaned on your bread shelf, and now all the bread is black.

// ---- for the living cheese
# special:swap:orrin | both | - | -
! All mice follow this cheese. I walk out of town with it. You get my lantern full of moonlight. Do we swap? | Come, my little ones! And you, too, cheese! | Then they stay. They will be very glad.
> yes 1 | b3 | You gave Orrin the cheese. All the mice went after him, and your bread is safe.
> no 1 | b-2 | You kept the cheese. The mice of Orrin stayed for it, and they ate bread with it.
# special:swap:ragna | ask | - | -
! My son is a giant, and he is hungry. I give you one of his old boots. Do we swap? | One bite, and he will sleep! Do not look into the boot. | Then he goes to bed hungry. We will all hear it.
> yes 1 | w3 m1 | You gave Ragna the cheese. Her big son said thank you and put a tree at your gate.
> no 1 | w-2 | You kept the cheese. The hungry son of Ragna chewed on your fence all night.

// ---- for the old pickle
# special:swap:verity | both | - | -
! Only a very old pickle stops my hiccups. You get my uncle in a frame. Do we swap? | Brr! It works. Nobody liked that uncle anyway. | Hic. You will hear from me. Hic.
> yes 1 | g20 | You gave Lady Verity the pickle. The hiccups are over. She paid for the glass that she broke before.
> no 1 | g-10 | You kept the pickle. Lady Verity had hiccups at your window, and the window is broken.
# special:swap:enoch | ask | - | -
! My grandfather made this pickle. He is dead, and I miss him. I have only a cuckoo. Do we swap? | It smells like his kitchen. Thank you, sir. | I understand. Can I smell it once more?
> yes 1 | m3 | You gave Enoch the pickle of his grandfather. He did not eat it. It stands beside his bed.
> no 1 | b-1 m-2 | You kept the pickle. Enoch comes every day to smell it, and the kitchen gives him bread.

// ---- for the good umbrella
# special:swap:jessamy | ask | - | -
! My husband made this umbrella. He put our names in the handle. I have only the key of our old house. Do we swap? | There they are. Jessamy and Tom. Thank you, sir. | Then keep it dry inside, please. He liked that.
> yes 1 | m4 | You gave Jessamy the umbrella of her husband. She opens it on sunny days, too.
> no 1 | b-1 m-2 | You kept the umbrella. Jessamy stands at your window when it rains. The cook brings her bread.
# special:swap:lowen | both | - | -
! This cloud follows me and rains on my head. You get it on a string for your umbrella. Do we swap? | Dry! I am dry! Hold the string well. | Then I go home, and it comes with me. Of course.
> yes 1 | b2 | You gave Lowen the umbrella. He is dry now, and he brought you mushrooms from his hat.
> no 1 | b-1 | You kept the umbrella. Lowen waited in your bakery, and his cloud waited with him.

// ---- for the goose that counts
# special:swap:blythe | both | - | -
! I teach numbers, and I cannot count. This goose can. You get my school bell. Do we swap? | Children, this is your new teacher. Sit down! | Then two and two stays a secret.
> yes 1 | m2 | You gave Blythe the goose. The children learn numbers now. All of them are wrong by one.
> no 1 | g-10 | You kept the goose. Blythe counted the money for the school herself, and you had to pay the rest.
# special:swap:reynaud | trap | - | -
! I love geese. I love them very much. I give you an egg of gold for yours. Do we swap? | Come, my dear. It is nearly time for dinner. | What a pity. I am so hungry. For a friend, I mean.
> yes 1 | m-2 | You gave Mr. Reynaud the goose. She counted his teeth and came home to Merle. The egg is only painted.
> no 1 | b-1 | You kept the goose. Mr. Reynaud was still hungry, and he visited your kitchen at night.

// ---- for the door without a house
# special:swap:gethin | both | - | -
! My house has no door. A horse walked in, and it only walks backwards. You get the horse. Do we swap? | A door! Now I can be at home! Knock before you come. | Then I go home. If there is still a chair free.
> yes 1 | b2 | You gave Gethin the door. He closed it for a whole day. Then he asked you to dinner.
> no 1 | w-1 | You kept the door. Gethin closed the hole in his house with your wood.
# special:swap:saskia | both | - | -
! I keep an echo in a jar. It wants to hear a door slam. Give me the door, and you get the echo. Do we swap? | Bang! Oh, that was good. Bang! Bang! | Then it goes on saying hello. All day. Hello.
> yes 1 | m1 | You gave Saskia the door. She slams it once a day, and then she is friendly to everybody.
> no 1 | g-10 | You kept the door. Saskia slammed yours. The glass in it was old and dear.

// ---- for the echo in a jar
# special:swap:anders | both | - | -
! Our mountain has lost its echo, so no travellers come. I found a dragon tooth there. Do we swap? | I let it out at the top. Listen on Sunday! | Then I must shout back myself. Every day.
> yes 1 | g20 | You gave Anders the echo. The mountain answers again. Travellers came through your town to hear it.
> no 1 | g-10 | You kept the echo. No travellers go to the mountain of Anders now, and none come past your inn.
# special:swap:delia | ask | - | -
! I sang in big halls. Now nobody answers me any more. I give you my violin. Do we swap? | It answered! Did you hear? It wants one more song! | Then I sing for the wall. It is a kind wall.
> yes 1 | m3 | You swapped with Delia, and somebody answers when she sings. The whole street listens again.
> no 1 | b-1 m-1 | You did not swap with Delia. She sang so sadly that the baker forgot his oven.

// ---- for the violin
# special:swap:tansy | ask | - | -
! I practise on a broom, one hour every day. I give you the hour for the violin. Do we swap? | It has strings! The broom only had dust! | Then I go on. I am very good on the broom.
> yes 1 | m3 | You gave Tansy the violin. She played on the market, and nobody wanted to go home.
> no 1 | w-1 | You kept the violin. Tansy played so hard that the broom broke. She got a new one from you.
# special:swap:rollin | both | - | -
! I won a title at cards. I am a baron, but only on Tuesdays. I would like to make music. Do we swap? | Music at last! Good luck, baron. Mind the Tuesdays. | Then I play cards again. That ends badly for others.
> yes 1 | b1 | You gave Rollin the violin. He plays so badly that people give him bread to stop. You got a part.
> no 1 | g-10 | You kept the violin. Rollin played cards with your guards, and he won their wages.

// ---- for the dragon tooth
# special:swap:hobart | both | - | -
! I told my wife that I fought a dragon. I need the tooth. You get a medal for brave men. Do we swap? | It was a terrible fight! In a way. | Then I must tell her the truth. That needs courage.
> yes 1 | g10 | You gave Sir Hobart the tooth. He tells his story at the inn every night, and the inn pays you.
> no 1 | m1 w-1 | You kept the tooth. Sir Hobart told his wife the truth. She laughed, and he had to cut your wood.
# special:swap:rafferty | both | - | -
! I am the tooth fairy. Yes, really. I came on a cloud, and you can have it. Do we swap? | The biggest one ever! It goes under my own pillow. | Then I fly home without a tooth. The others will laugh.
> yes 1 | g20 | You gave Rafferty the dragon tooth. In the morning there was gold under your pillow.
> no 1 | g-10 | You kept the tooth. Rafferty took back the coin from under your pillow. It was an old one.

// ---- for the cloud on a string
# special:swap:dinah | ask | - | -
! My garden is dry, and I cannot carry more water. I give you a giant's boot full of earth. Do we swap? | Look, the beans are standing up! | Then I carry water again. Good day, sir.
> yes 1 | b3 | You gave Dinah the cloud. Her garden is green, and there are beans at your gate.
> no 1 | b-2 | You kept the cloud. The garden of Dinah is dry, and the market has no beans.
# special:swap:emeric | both | - | -
! I paint clouds, and they never sit still. This one is on a string! I have an uncle in a frame. Do we swap? | Do not move! Not you, sir. The cloud. | Then I paint rain. It holds still if I paint fast.
> yes 1 | g10 | You gave Emeric the cloud. The picture is finished and sold. You got a part, and it is a bit wet.
> no 1 | m-1 g-10 | You kept the cloud. Emeric painted you instead, and you had to pay for the picture.

// ---- for the map of the king's own cellar
# special:swap:nimble | trap | - | -
! I love cellars. Above all yours. At night I like to look at maps. I give you a violin. Do we swap? | Wonderful. And the kitchen is on the left? | What a pity. Then I must ask somebody else.
> yes 1 | b-4 m-1 | You gave Mr. Nimble the map of your cellar. He came at night, and now some bread is gone.
> no 1 | b-1 | You kept the map. Mr. Nimble got lost in your cellar, and he ate while he waited for help.
# special:swap:gwenda | ask | - | -
! My husband went down to your cellar on Tuesday. He is still there! I have only this lantern. Do we swap? | Left, left, and at the ham right! Hold on, Bert! | Then I call down the stairs again. Bert!
> yes 1 | b2 m2 | You gave Gwenda the map. She found her husband beside the ham. He had even counted your bread.
> no 1 | b-3 m-1 | You kept the map. The husband of Gwenda came out by himself, and he had eaten well.

// ---- for the horse that only walks backwards
# special:swap:gowan | both | - | -
! I ride in races. If I sit the wrong way round, it runs forwards! You get my old medal. Do we swap? | Hold on, tail! I mean, head! Off we go! | Then I run myself. I also do that badly.
> yes 1 | g20 | You gave Gowan the horse. He won, because nobody else wanted to look into its eyes. You got a part.
> no 1 | g-10 | You kept the horse. Gowan ran in the race himself. You had bet on him.
# special:swap:kezia | both | - | -
! I forgot something at home, so I must go back. This horse is made for it! I have a pickle. Do we swap? | Now I remember! I forgot to say goodbye. Goodbye! | Then I walk home and forget it again.
> yes 1 | b2 | You gave Kezia the horse. At home she found your cake pan, which she had also forgotten.
> no 1 | b-1 | You kept the horse. Kezia forgot why she was here, and she stayed for lunch.

// ---- for the bell that is silent when somebody lies
# special:swap:ubald | trap | - | -
! I am the mayor next door. I never lie. I only want it because it is pretty. I have a live cheese. Do we swap? | Good. The lake is deep. For fishing, I mean. | It did not ring just now? It must be broken.
> yes 1 | m-2 g10 | You gave Mayor Ubald the honest bell. It lies in his lake now. The fish do not lie any more.
> no 1 | g-10 | You kept the honest bell. Mayor Ubald sent you a bill for the time that he had lost.
# special:swap:senna | ask | - | -
! Does he love me? I will ask him beside the bell. You get my best umbrella. Do we swap? | Now I ask him. My heart rings already. | Then I must simply believe him. That is hard.
> yes 1 | m3 b2 | You gave Senna the bell. She asked him, and it rang. You got a big piece of the wedding cake.
> no 1 | b-1 | You kept the bell. Senna asked him without it. He said yes, but she ate a whole loaf before.

// ---- for the title of a baron on Tuesdays
# special:swap:zeb | both | - | -
! My donkey only obeys other barons. So he must be one, too. You get his stable door. Do we swap? | Good morning, baron! Look, he nods! | Then he stays where he is. That is on your bridge.
> yes 1 | w2 | You gave Zeb the title. Baron Donkey is proud now, and he carried wood for you. On Tuesday.
> no 1 | g-10 | You kept the title. The donkey of Zeb stood on your bridge, and no trader could pass.
# special:swap:cosette | ask | - | -
! My father says: a baron, or no wedding. My Paul is a gardener. I have a dragon tooth. Do we swap? | A baron on Tuesdays! We marry on a Tuesday! | Then we run away tonight. Please do not tell him.
> yes 1 | m4 | You gave Cosette the title for her Paul. They married on a Tuesday. He was a very good baron.
> no 1 | p-1 | You kept the title. Cosette and her Paul ran away at night, and he was your best gardener.

// ---- for the spare hour
# special:swap:lorcan | both | - | -
! I am always one hour late. My horse walks backwards. You get the horse for the hour. Do we swap? | Now I am on time! What do people do then? | Then expect me later. One hour later.
> yes 1 | g10 | You gave Lorcan the hour. He came on time to pay his tax. The tax man had to sit down.
> no 1 | g-10 | You kept the hour. Lorcan came one hour late to pay his tax. The office was closed.
# special:swap:morag | ask | - | -
! I have nine children, and I am so tired. I only want to sleep for an hour. I have a warm sock. Do we swap? | I sleep now. Right here. Please do not cough. | Then I go home. I hear them already.
> yes 1 | m4 | You gave Morag the hour. She slept, and nine children were quiet. Nobody knows how.
> no 1 | b-2 | You kept the hour. Morag fell asleep on your steps, and nine children looked for food in your kitchen.

// ---- for the key to nothing
# special:swap:ansel | both | - | -
! My house burned down. Only the door is left, and it is locked. This key could fit! Do we swap? | Click. It is open! Now I only need a house. | Then I climb over it. There is nothing beside it.
> yes 1 | m2 | You gave Ansel the key. The door is open, and now he builds the house around that door.
> no 1 | w-1 | You kept the key. Ansel broke the lock and made a new one of your wood.
# special:swap:bodkin | both | - | -
! I open locks, and this key is new to me. I found a sealed secret in an old lock. Do we swap? | Such teeth! I will not sleep tonight. | Then I look at yours from here. Nice locks you have.
> yes 1 | g10 | You gave Bodkin the key. It opened an old box, and there was a little gold in it for you.
> no 1 | g-10 | You kept the key. Bodkin tried all your locks out of sorrow. Two are broken now.

// ---- for the golden egg
# special:swap:hester | both | - | -
! My hen says that this is her egg. She is very sure. I have an old pickle for you. Do we swap? | Look, she sits down. She does not care what it is made of. | She will never forget this. I know her.
> yes 1 | b3 | You gave Hester the golden egg. Her hen is so proud that she lays every day, and you get some.
> no 1 | b-1 | You kept the golden egg. The hen of Hester took a loaf from your table and sits on that.
# special:swap:wybert | risk | - | -
! I buy gold. I do not have to look at it twice. You get a map of your own cellar. Do we swap? | Gold! I smell it! It smells a bit of paint. | You will be sorry. Nobody has such eyes as I have.
> yes 1 | m1 | You gave Wybert the golden egg. He sold it to a man with even better eyes.
> no 1 | g-10 | You kept the golden egg. Wybert told everybody that your gold is false, and one trader left.

// ---- for the uncle in a frame
# special:swap:effie | both | - | -
! That is my Uncle Bertie! We looked for him everywhere! I give you his wig for it. Do we swap? | Come home, uncle. Your soup is cold. | Then we visit him here. There are fourteen of us.
> yes 1 | m2 | You gave Effie her uncle in a frame. He sits at the table again, and nobody talks with a full mouth.
> no 1 | b-2 | You kept the uncle in a frame. His family came to visit him here, and they stayed for dinner.
# special:swap:draven | both | - | -
! My inn is haunted, but too friendly. This uncle has a terrible look. I have an honest bell. Do we swap? | Hang him over the stairs! Oh, I do not like it. Wonderful. | Then I pull faces myself. My jaw hurts.
> yes 1 | g10 | You gave Draven the uncle in a frame. His guests scream every night, and they come again. You got a part.
> no 1 | g-10 | You kept the uncle in a frame. The inn of Draven is not scary now, and it pays less tax.

// ---- for the boot of a giant
# special:swap:nance | ask | - | -
! We have no house, and it is cold. We could live in this boot. We have only a goose. Do we swap? | A roof! And a window, if I cut one. Thank you! | Then we walk on. Come, children. Hold hands.
> yes 1 | p2 m2 | You gave Nance the boot. She lives in it with her children. There are curtains in the holes.
> no 1 | p-1 m-2 | You kept the boot. Nance and her children walked on, and a good neighbour went with them.
# special:swap:cordwin | both | - | -
! I make shoes, and this boot will last for years. I have a cuckoo that lost its clock. Do we swap? | So much leather! I start at the toe. | Then I go on making small shoes.
> yes 1 | g10 | You gave Cordwin the boot. He made shoes for a whole street, and you got a part.
> no 1 | g-10 | You kept the boot. Cordwin has no leather, and your own shoes have to wait. You bought others.

// ---- for the lantern full of moonlight
# special:swap:obadiah | ask | - | -
! I am the night watchman, and I am afraid of the dark. Do not tell anybody. I have a sealed secret. Do we swap? | It is so bright! Good night, everybody! | Then I sing again tonight. It helps me. Only me.
> yes 1 | m2 g10 | You gave Obadiah the lantern. He walks through all the streets now, and he found a lost purse.
> no 1 | g-10 | You kept the lantern. Obadiah stayed under his blanket, and somebody stole the lamp at the gate.
# special:swap:selene | both | - | -
! There is a hole in the moon. My light is in that lantern. I give you a cloud for it. Do we swap? | Thank you. Look up tonight. | Then it stays dark up there. I will manage.
> yes 1 | g20 | You gave Selene the lantern. The moon was very bright, and the fishermen came home with full nets.
> no 1 | b-2 | You kept the lantern. Selene had no light for the moon, and the fishermen found nothing.

// ---- for the cuckoo without a clock
# special:swap:ignace | both | - | -
! My clock lost its cuckoo, so it does not know when to stop. It has one hour too many. Do we swap? | Go in, little one. Your door is still open. | Then it stays thirteen o'clock at my house.
> yes 1 | g10 | You gave Ignace the cuckoo. His clock is right again. He sold it, and you got a part.
> no 1 | b-1 | You kept the cuckoo. The clock of Ignace struck thirteen, and the baker went home too early.

// ---- for the sealed secret
# special:swap:dulcie | both | - | -
! I cannot sleep. What is in it? I listened at this door for years, and you can have it. Do we swap? | Oh! No! With the GARDENER? Oh! | You are cruel. I will find out. I always do.
> yes 1 | m1 | You gave Dulcie the secret. The whole town knows it now. It was only a recipe for beans.
> no 1 | m-1 g-10 | You kept the secret. Dulcie made up a worse one, and you paid to stop it.
# special:swap:corwin | ask | - | -
! I wrote that. It is about me, and I am ashamed. You get a good umbrella if nobody reads it. Do we swap? | You did not read it? You are a real king. | Then please do not laugh when you open it.
> yes 1 | m3 w1 | You gave Corwin his secret back. He burned it, and he whistled. He brought you wood for the next fire.
> no 1 | m-2 b-1 | You kept the secret. Corwin does not come to the market any more, and he baked the best bread.

// ---- for the medal for brave men
# special:swap:rurik | ask | - | -
! This medal was mine. I sold it for bread. I have only my horse, and it walks backwards. Do we swap? | It still knows my coat. Thank you, sir. | It hangs well there. Better than on me.
> yes 1 | m4 | You gave Rurik his medal back. He stood at the gate in the rain all night. Nobody had asked him.
> no 1 | b-1 m-2 | You kept the medal. Rurik comes to look at it every day, and the guards give him their bread.
# special:swap:piers | both | - | -
! They paint me today, and I have no medal. I was at sea once. I have the back half of a boat. Do we swap? | Do I look brave? Is that a wasp? Help! | Then I hold a big hat in front of my coat.
> yes 1 | g10 | You gave Captain Piers the medal. The picture shows a hero. The wasp is in it, too. You got a part.
> no 1 | g-10 | You kept the medal. Captain Piers cried so loudly that you paid for a very big hat.

// ---- those who take whatever hangs there. Their questions are in SWAP_WORDS.asks
# special:swap:lavinia | both | - | -
> yes 1 | g10 | You swapped with Lavinia of the theatre. Your old thing got more applause than she did. You got a part.
> no 1 | w-1 | You did not swap with Lavinia. Her theatre built the missing thing itself, with wood from your yard.
# special:swap:osric | both | - | -
> yes 1 | g10 | You swapped with Osric. He has a room full of things now, and he sleeps outside. He paid you for it.
> no 1 | g-10 | You did not swap with Osric. He collected something else. It was the handle of your door.
# special:swap:jethro | both | - | -
> yes 1 | b2 | You swapped with Jethro of the lost things. A happy man found his old treasure there. He gave you bread.
> no 1 | g-10 | You did not swap with Jethro. Somebody asked for a lost thing, and you had to pay for it.

// ---- the big offers. Their questions are there, too
# special:swap:ship | tempt | - | -
> no 1 | w-2 | You did not swap with Captain Isla. Her ship turned round and took a piece of the pier with it.
# special:swap:island | tempt | - | -
> no 1 | b-2 | You did not swap with Ferrant. His island floated past, and all your fishermen went to look at it.
# special:swap:dragon | tempt | - | -
> no 1 | w-3 | You did not swap with Emberly. Her dragon sighed at your gate, and there was fire in the sigh.
# special:swap:cheese | tempt | - | -
> no 1 | b-2 | You did not swap with Master Colby. All your bread is lonely now. It had heard about the cheese.
# special:swap:house | tempt | - | -
> no 1 | w-2 | You did not swap with Mabyn. The others finished the house without you, but with your wood.
# special:swap:star | tempt | - | -
> no 1 | g-20 | You did not swap with Halley. The star fell out of the bucket again, on the roof of a rich man.
# special:swap:scraps | both | - | -
> no 1 | g-10 | You did not swap with Tobiah. He threw the button into your well, and somebody had to go down.

// ---- the boy comes back
# special:swap:boy-ship | ask | - | -
! I gave you a button, and now you have a ship. May I be its captain on Sundays? | Then I need a hat! And a beard! | Then I wave from the shore. I wave very well.
> yes 1 | g25 b6 m5 | You let Wilkie be captain on Sundays. He sailed out and came back with so many fish that the ship sang.
> no 1 | g25 m1 b-2 | You did not let Wilkie be captain. The ship brings gold, but the sailors ask where the boy is.
# special:swap:boy-island | ask | - | -
! I gave you a button, and now you have an island. May I give it a name? | It is called Button. Now it is on every map! | Then it is called Island. That is also true.
> yes 1 | g25 m6 | You let Wilkie name the island. It is called Button now. Everybody wants to spend a day on Button.
> no 1 | g25 w-2 m1 | You did not let Wilkie name the island. Traders look for a place without a name, and some get lost.
# special:swap:boy-dragon | ask | - | -
! I gave you a button, and now a dragon is your friend. May I ride on him once? | He says yes! He says it with smoke! | He says that he is sad. He says it with smoke, too.
> yes 1 | g30 w5 m4 | You let Wilkie ride on the dragon. They flew around the tower and put a very big tree at your gate.
> no 1 | g30 w-2 m1 | You did not let Wilkie ride on the dragon. The dragon guards your gold, but he sighs, and it burns.
# special:swap:boy-cheese | ask | - | -
! I gave you a button, and now you have a tower of cheese. Do we share it with everybody? | Bring bread! Bring a ladder! | Then you need a big mouth, sir.
> yes 1 | b14 m7 | You shared the tower of cheese, as Wilkie wished. The whole town ate, and there is still a second floor.
> no 1 | b14 g20 m-2 | You did not share the tower of cheese with everybody. You sell it, and it looks at you sadly.
# special:swap:boy-house | ask | - | -
! I gave you a button, and now everybody has built a house. May my mother and I live there? | We bring the spoon! It was yours! | Then we visit them. They have asked us already.
> yes 1 | p4 g20 m5 | You let Wilkie and his mother live in the swap house. Friends came with them. There is always soup.
> no 1 | p2 g30 m-1 | You did not let Wilkie live in the swap house. Strangers moved in. They swap everything, also the stairs.
# special:swap:boy-star | ask | - | -
! I gave you a button, and now you have a star. May I make a wish? | I have wished. I cannot tell you. It is about you. | Then I wish for a yes, next time.
> yes 1 | g25 b6 m6 | You let Wilkie make a wish. In the morning there was gold on all the steps. He only smiled.
> no 1 | g25 m1 b-2 | You did not let Wilkie make a wish. The star shines, but the cook says that it curdles the milk.
# special:swap:boy-button | ask | - | -
! My button! You still have it! Everybody else would have lost it. May I have it back for my coat? | It fits! I am a big boy now, and it still fits! | Then you keep it. It has a good home.
> yes 1 | g20 m9 | You gave Wilkie his button back. He told everybody about it, and now they trust you with everything.
> no 1 | g20 m3 b-1 | You kept the button of Wilkie. He is proud. He shows his friends the hook and says: that is mine.
# special:swap:boy-kept | ask | - | -
! I gave you a button, and you stopped at this. I like it, too. Shall I tie a ribbon round it? | There. Now it is not a thing. It is your thing. | Then it stays as it is. That is also nice.
> yes 1 | g20 m6 | You let Wilkie tie a ribbon round it. People come to see the only thing that a king did not swap.
> no 1 | g20 m2 w-1 | You wanted no ribbon. Wilkie tied it round your fence. It looks happy, but it leans.
`);

TALK_TEXTS.push(`
special:swap:start > (hop) Good day. I am Wilkie. I am small, but I am good at swapping. | This is my best button. It fell off the coat of a sailor.
special:swap:again > I am Wilkie, the boy with the button. You did not want to swap. | (hop) I have grown since then. A little.

special:swap:tegan > I am Tegan, and I knit coats. | (nod) This coat is finished. It only needs a button. Yours has the right colour.
special:swap:fitch > I am Fitch. I have a snowman in my cellar. | He has only one eye. He bumps into the potatoes.
special:swap:posy > I am Posy, the tailor of the judge. Something terrible has happened.
special:swap:hamish > I am Hamish, an old sailor. My ship broke in two. | (nod) That is a very good sock on your hook, sir.
special:swap:alpin > I am Alpin. I make cheese in the hills. | (hop) Do not be afraid. It only wants to say hello.
special:swap:rhoda > I am Rhoda. I put things into jars. | One jar is very old, and its lid has run away.
special:swap:thora > I am Thora Almsley. I keep every winter in a box, with its name on it.
special:swap:sukey > I am Sukey. I live in the south, where it is always warm. | (hop) Is that snow? Is that real snow?
special:swap:clovis > I am Clovis. I have good ideas, but no hair. | People listen to hair, sir.
special:swap:merle > I am Merle. I look after the geese of the whole village.
special:swap:ruan > I am Ruan. I found half a boat on the beach. | (hop) And now I see the other half on your hook!
special:swap:jennet > I am Jennet, and I have thirty hens. | It rains into the hen house. They look at me when it rains.
special:swap:isidor > I am Isidor. I play the violin until the stars go home. | Then I am tired, and I have no bed.
special:swap:mungo > I am Mungo, and I dig. I have not seen my own hands since spring.
special:swap:orrin > I am Orrin. I catch mice, and I never hurt them. | You have many. I can hear them talk about your hook.
special:swap:ragna > I am Ragna. You have heard my son. | He is the noise that you thought was thunder.
special:swap:verity > I am Lady Verity Hale. Hic. | (hop) It began on Monday. Hic. I have broken every cup.
special:swap:enoch > I am Enoch. I know that smell. | (nod) It is the smell of Sundays, when I was a boy.
special:swap:jessamy > I am Jessamy. Excuse me. I only came in because it rained. | (nod) And then I saw your umbrella.
special:swap:lowen > I am Lowen. I am sorry about the wet floor. | (shake) It is not me. It is the cloud.
special:swap:blythe > I am Blythe, the teacher. There are many children in my school. | I do not know how many. That is the problem.
special:swap:reynaud > I am Mr. Reynaud. What a lovely goose. | (nod) So round. So soft. Is she alone at night?
special:swap:gethin > I am Gethin. I built my house myself, and I forgot something. | At dinner there are always strangers at my table.
special:swap:saskia > I am Saskia Vault. I collect sounds. | The best ones I keep in jars.
special:swap:anders > I am Anders from the high mountain. | You shout up there, and nothing comes back. People go home sad.
special:swap:delia > I am Delia Trill. You are too young to know me. | (nod) That thing on your wall gives an answer when somebody sings. I have heard it.
special:swap:tansy > I am Tansy. I want to play music. | (nod) I practise a lot. The floor is very clean.
special:swap:rollin > I am Rollin. I play cards, and I win. | It makes me no friends. Music makes friends.
special:swap:hobart > I am Sir Hobart Boaste. You have heard of my fight with the dragon. | (shake) No? Good. Then we can talk.
special:swap:rafferty > I am Rafferty. I come at night, for teeth. | (cross) Why does everybody think that I am small?
special:swap:dinah > I am Dinah. I grow beans for the market. | It has not rained on my side of the hill for weeks.
special:swap:emeric > I am Emeric, the painter. I paint the sky. | (cross) It moves all the time. It has no manners.
special:swap:nimble > I am Mr. Nimble. I wear this mask because of the sun. | (nod) What a fine map. Is that the way to the ham?
special:swap:gwenda > I am Gwenda. My Bert only wanted to look at your wine.
special:swap:gowan > I am Gowan Spurr. I have ridden in every race. | (nod) I was last in every race.
special:swap:kezia > I am Kezia. I was nearly here, and then I remembered something. | (shake) Now I do not know any more what it was.
special:swap:ubald > I am Mayor Ubald Truscott, a very honest man. | (glare) Why is it so quiet in here?
special:swap:senna > I am Senna. Somebody says that he loves me. | He also says that he can cook.
special:swap:zeb > I am Zeb, and I have a donkey. | (cross) He listens to nobody who is less than a baron.
special:swap:cosette > I am Cosette. I love Paul, and my father loves titles.
special:swap:lorcan > I am Lorcan. Am I too late? | (nod) I wanted to come an hour ago.
special:swap:morag > I am Morag. Shh. Not so loud. | (nod) Is that really a spare hour? Nobody has used it?
special:swap:ansel > I am Ansel. My house is gone. | I knock at my door every evening. It is a habit.
special:swap:bodkin > I am Bodkin Latch. I know every lock in this town. | (nod) Only by day, sir.
special:swap:hester > I am Hester, and this is not my idea. | My hen has looked through your window for days.
special:swap:wybert > I am Wybert Carat. I know gold when I see it. | (nod) I see it on your hook.
special:swap:effie > I am Effie. Turn him to the light, please. | (hop) The nose! The angry eyebrows!
special:swap:draven > I am Draven. I have an old inn with a ghost. | (shake) He brings the guests breakfast. It ruins me.
special:swap:nance > I am Nance. These are my children. The others wait outside. | (nod) We have looked at that boot for a long time.
special:swap:cordwin > I am Cordwin, the shoemaker. That is the biggest boot of my life.
special:swap:obadiah > I am Obadiah, your night watchman. | At night I sing very loudly. You know why now.
special:swap:selene > I am Selene. We know each other. I look into your window at night.
special:swap:ignace > I am Ignace. I make clocks. | (hop) That is my cuckoo! He flew away on Sunday, at three.
special:swap:dulcie > I am Dulcie. I know everything about everybody. | (cross) Only not what is in that letter.
special:swap:corwin > I am Corwin, and I bake. | (shake) Please do not hold that letter against the light.
special:swap:rurik > I am Rurik. I was a soldier for thirty years. | (nod) You have something on your hook that I know.
special:swap:piers > I am Captain Piers Flinch. Is that dog tied up? | I am very brave, but not today.
special:swap:lavinia > I am Lavinia Stagg from the theatre. We play tonight, and something is missing.
special:swap:osric > I am Osric. I collect things that hang on hooks.
special:swap:jethro > I am Jethro. I look after everything that people lose. | (nod) Umbrellas, mostly. And one grandfather.

special:swap:ship > I am Captain Isla Tallmast. I have two ships and one crew. | (nod) My crew has heard of your hook.
special:swap:island > I am Ferrant. I live alone on an island. | It is very quiet there. It is so quiet that I came here.
special:swap:dragon > I am Emberly. I speak for a dragon. He is shy. | He sits behind your gate. You can see the smoke.
special:swap:cheese > I am Master Colby. I have made cheese for forty years. | (cross) I never sold one. Now I cannot find my bed.
special:swap:house > I am Mabyn. You do not know me, but you know my friends. | (hop) You have swapped with all of them!
special:swap:star > I am Halley. I sweep the sky. | (nod) Last night something fell into my bucket.
special:swap:scraps > I am Tobiah. I pick up what others throw away. | Look what I found in the street today.

special:swap:boy-ship > (hop) It is me, Wilkie! I gave you my button for a spoon. | I am taller now. Is that ship really from my button?
special:swap:boy-island > (hop) It is me, Wilkie! I gave you my button for a spoon. | I am taller now. Can one walk around the whole island?
special:swap:boy-dragon > (hop) It is me, Wilkie! I gave you my button for a spoon. | I am taller now. The dragon is taller still.
special:swap:boy-cheese > (hop) It is me, Wilkie! I gave you my button for a spoon. | I am taller now. I could smell the tower from the bridge.
special:swap:boy-house > (hop) It is me, Wilkie! I gave you my button for a spoon. | I am taller now. Everybody in the new house knows my name.
special:swap:boy-star > (hop) It is me, Wilkie! I gave you my button for a spoon. | I am taller now, but I still cannot reach the star.
special:swap:boy-button > (hop) It is me, Wilkie! I gave you my button for a spoon. | I am taller now. I wanted to see what became of it.
special:swap:boy-kept > (hop) It is me, Wilkie! I gave you my button for a spoon. | I am taller now. They say that you will not swap any more.
`);

const SWAP_WORDS = {
  title: 'The Long Swap',
  buttons: { yes: 'Swap', no: 'Keep it' },
  boyButtons: { yes: 'Yes', no: 'No' },
  // What stands on the ribbon after an answer.
  told: {
    start: { yes: 'Your old spoon goes away. A {new} hangs on the hook beside your throne.', no: 'Your old spoon stays in the kitchen. Wilkie takes his button home.' },
    swap: { yes: 'The {old} goes away. The {new} hangs on your hook now.', no: 'The {old} stays on your hook. Somebody else will want it.' },
    stops: 'The {old} stays. The word goes round that you do not swap any more.',
    boy: { yes: 'Wilkie goes home with a very big smile.', no: 'Wilkie goes home. He looks back at your hook once more.' },
  },
  // Those who take whatever hangs there: { ask, thanks, sorry }.
  asks: {
    lavinia: ['In our play somebody needs the {old}. You get the wig of our judge for it. Do we swap?', 'It has the best part! Better than mine!', 'Then we play it without, and I say: imagine it.'],
    osric: ['I do not have the {old} yet. I give you a sealed secret for it. Do we swap?', 'Number four hundred! Now the bed must go out.', 'Then I only collect the hook. In my heart.'],
    jethro: ['Somebody has lost just such a thing as the {old}. You get an uncle in a frame. Do we swap?', 'He will cry when he sees it. They always cry.', 'Then he goes on looking. He looks under everything.'],
    ship: ['They want the {old}, and nothing else. I give you my second ship for it. Do we swap?', 'She is yours! She likes a song in the morning.', 'Then I must tell my crew. They will cry like the sea.'],
    island: ['With the {old} I would never be lonely. I give you the island for it. Do we swap?', 'It is small, but it floats! Knock on the palm tree first.', 'Then I row home. It is still very quiet there.'],
    dragon: ['He dreams of the {old}. He would be your friend for ever. Do we swap?', 'He blushes! With a dragon that is a bit dangerous.', 'I will tell him gently. Please take the flags down.'],
    cheese: ['The {old} would look so good in my empty room. You get the whole tower of cheese. Do we swap?', 'Careful! It has nine floors, and the ninth is soft.', 'Then I sleep on the cheddar again.'],
    house: ['We build a house together, and only the {old} is missing. Then it is your house, too. Do we swap?', 'Now it is finished! Come and see who is at the window!', 'Then we leave a hole there and think of you.'],
    star: ['It is a star. I cannot put it back without the {old}. If I get that, you may keep her. Do we swap?', 'She likes you! She is warm, and she hums at night.', 'Then she must stay in the bucket. She will not like it.'],
    scraps: ['It is only an old button. But it looks at me. I would rather have the {old}. Do we swap?', 'Funny. It jumped into your hand by itself.', 'Then I throw it away again. Poor button.'],
  },
  // How it ends: what one tells to others.
  ends: {
    ship: 'A Button Goes to Sea', island: 'The Isle of Button', dragon: 'Friends with Fire', cheese: 'Nine Floors of Cheese', house: 'Everybody Moves In', star: 'The Star in the Bucket',
    button: 'The Very Same Button', kept: 'The Thing He Would Not Swap',
  },
  // On some evenings a thing does something: [change, line].
  evenings: {
    cheese: ['b-1', 'The living cheese had visitors: four mice. They brought their own bread. It was yours.'],
    goose: ['b1', 'The goose laid an egg on your hook. She counted it and said: two.'],
    cloud: ['w-1', 'The cloud on your hook rained on the wood. Now you have less dry wood.'],
    lantern: ['g5', 'Somebody found the way home by your lantern. He left a coin under it.'],
    egg: ['g5', 'A visitor paid to look at the golden egg. He did not look at the bottom.'],
    horse: ['b-1', 'The horse on your hook ate some bread. It started with the end.'],
    violin: ['b1', 'The violin played by itself at supper. The baker danced and gave you his last loaf.'],
    portrait: ['g5', 'The uncle in the frame looked at a guest until he paid his debts.'],
    bell: ['g5', 'A trader stood under the honest bell. He gave you the money that he had forgotten.'],
    snowball: ['w-1', 'The old snowball was cold, so the guard made a bigger fire.'],
    umbrella: ['w1', 'It rained through the roof. Your umbrella hung in the right place, and the wood stayed dry.'],
    hour: ['b1', 'The baker borrowed your spare hour and baked one more bread.'],
  },
};
