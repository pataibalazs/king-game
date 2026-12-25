// What the rogues and the poor souls of court/rogues.js cost and what comes of them. How a row is written stands in
// court/weights.js. Mr. Hollow never lies, so he has no row with "?". Everybody who lies has one.
COURT_TEXTS.push(`
# special:regular:hollow-laugh | tempt | g150 | -
! I want the laughter of your market. I pay a lot of gold. Tomorrow it is gone. Will you sell it? | Signed. Please tell no jokes until I am outside. It breaks easily. | As you like. I heard it on the way in. It is very good laughter.
> yes 1 | m-12 | You sold the laughter. A man fell into the eggs at the market, and nobody laughed.
> no 1 | p2 | You kept the laughter. A family heard it from the road, turned round, and wants to stay.
# special:regular:hollow-smell | tempt | g130 | -
! I want the smell of your bakery. The baker stays, the smell goes. I pay a lot of gold. Will you sell it? | Signed. Breathe in one last time, if you want to. I can wait. | Then it flies about, and nobody pays for it.
> yes 2 | m-10 b-6 | You sold the smell of the bakery. Nobody comes in now, and the bread goes hard.
> no 0 | g20 | The smell flies as far as the road. A coach turns round and buys all the bread.
# special:regular:hollow-echo | tempt | g120 | -
! The children shout into the well, and the echo answers. I pay a lot of gold for it. Will you sell the echo? | Signed. The echo said "signed", too. That was its last word. | A pity. I said goodbye to it. It was very polite.
> yes 2 | m-10 | You sold the echo in the well. The children shouted, and nobody answered. They went home.
> no 2 | g16 | You kept the echo in the well. The children taught it a new word. Visitors pay to hear it.
# special:regular:hollow-names | tempt | g160 | -
! I want the names of all your cats and dogs. The animals stay here. I pay a lot of gold. Will you sell them? | Signed. That dog was called Biscuit. | Then good evening, Biscuit. You have been lucky.
> yes 1 | m-12 p-2 | You sold the names of the cats and dogs. People called: you! No animal came. Two people left.
> no 0 | b-3 | Biscuit is proud of his name. He takes the bread and the roast from the table.
# special:regular:hollow-sunday | tempt | g250 | -
! I want your Sunday. After Saturday comes Monday then, every week. I pay a lot of gold. Will you sell it? | Signed. Ring the bell once more, please. I want to hear what I buy. | I understand. I had a Sunday myself once. It had a late breakfast.
> yes 3 | m-18 p-4 | You sold the Sunday. After Saturday came Monday. Four people left, to look for a Sunday.
> no 3 | p2 | You kept the Sunday. A family came from a town where every day is Monday. They want to stay.
# special:regular:hollow-return | ask | g-60 | m-2
! Everything that I bought from you is in here. You can have it back, if you pay me gold. Will you buy it? | Count it, please. There is one laugh too many. It is mine. Keep it. | Then I sell it to a king in the south. He cannot sleep.
> yes 1 | m16 p3 | You bought back what Mr. Hollow took. A woman laughed in her sleep, and the street was happy.
> no 3 | p-2 | You did not buy it back from Mr. Hollow. A family went south. The wind there laughs like home.
# special:regular:hollow-spare | ask | g-60 | m-1
! It is a warm summer evening. Another king needed money. It costs you some gold. Will you buy it? | Open the sack in the square, slowly. There are crickets in it. | Then I sit in it alone. It was made for more people.
> yes 1 | m14 p3 | You bought a summer evening. The town sat outside all night, and three people stay for good.
> no 2 | p-1 | You did not buy the summer evening. It was warm behind the hill, and somebody moved there.
# special:regular:hollow-own | ask | m-3 | -
! Long ago I sold my own laugh. I miss it. People do not like me here. May I sit in your market and listen? | I take nothing with me. The guard has my sack. He may look into it. | No. Of course. I would not let me in, either.
> yes 3 | g200 m4 | You let Mr. Hollow listen. A hen sat down on his hat, and he laughed. He paid you 200 coins.
> no 2 | p-1 m-3 | You kept Mr. Hollow out. He sits outside, with one ear at the wall. People feel sorry for him.
# special:regular:hollow-night | tempt | g140 | -
! I want the last hour of every night. Your people get up without it. I pay a lot of gold. Will you sell it? | Signed. Good night. There is a little less of it now. | Then sleep on. I have not slept for years.
> yes 1 | m-12 | You sold the last hour of the night. Everybody got up too early, and everybody was angry.
> no 1 | b5 | You kept the last hour of the night. The bakers slept well, and the bread was never so big.
# special:regular:hollow-green | tempt | g180 | -
! I want the green of the grass. Then it is grey for the cows. I pay a lot of gold. Will you sell it? | Signed. You may keep the daisies. I do not take white. | Then it stays on the hill. Everybody can look at it for nothing.
> yes 2 | m-12 b-10 | You sold the green of the meadows. The grass is grey, and the cows do not want to eat it.
> no 2 | b6 | You kept the green of the meadows. The cows were so happy that they gave twice as much milk.
# special:regular:hollow-word | tempt | g120 | -
! I want the words "thank you". Nobody here can say them any more. I pay a lot of gold. Will you sell them? | You are welcome. That was the last one. | No? Thank you. There, I have said it for both of us.
> yes 2 | m-11 p-1 | You sold the words "thank you". People take their bread and do not know what to say.
> no 0 | g15 | The guard says: you are welcome. Mr. Hollow is so happy that he leaves some coins.

# special:regular:glove-glass | trap | g-40 | -
! Such a pretty window! Glass breaks so easily. Pay me some gold, and nothing happens to it. Will you pay? | So wise! Then nothing will happen. I promise it myself. | Oh, what a pity. And you sleep so well, I hear.
> yes 3 | m-2 | You paid Rosalind Glove for nothing. The whole street has heard it, and people shake their heads.
> no 1 | g-120 m-3 | You did not pay Rosalind Glove. Somebody took 120 coins in the night, and left a card: sorry!
# special:regular:glove-week | trap | g-80 | -
! It was hard work. Now I need a little more gold, and nothing happens again. Will you pay? | You are a dear. My sister needs new gloves as well. | Dear me. I do hope that your store has a good door.
> yes 3 | m-3 | You paid Rosalind Glove again. She has a new hat and a carriage. The town talks about it.
> no 1 | g-130 b-6 m-2 | You did not pay Rosalind Glove. Gold and hams are gone from the store. The floor was swept.
# special:regular:glove-roof | trap | g-160 | -
! Your roof could come off so easily! My big cousins saw it, too. Give me a lot of gold for them. Will you pay? | They will be so glad! They are large, but they cry easily. | Then I tell them that they may come and look at the roof.
> yes 3 | g-30 m-3 | You paid Rosalind Glove for your roof. Her nine cousins live at the inn now, and you pay for it.
> no 1 | g-160 w-6 m-3 | You did not pay Rosalind Glove. In the morning your roof lay in the garden, and gold was gone.
# special:regular:glove-chair | trap | g-200 | -
! Nothing has happened, and that has become expensive. I need a lot of gold this time. Will you pay? | I knew it. You and I and nothing, for ever. | No? After all that we have paid? I mean, that you have paid?
> yes 3 | m-4 | You paid Rosalind Glove again. Under your picture she wrote: my golden goose.
> no 1 | g-200 m-4 | You did not pay Rosalind Glove. The gold is gone. A card lay there: after all these years!
# special:regular:glove-bell | trap | g-200 | -
! A big bell can fall so suddenly! Give me a lot of gold, and I stop thinking about it. Will you pay? | There, I have stopped. Until next week, then. | Then I go on thinking. I think best in the dark.
> yes 3 | g-20 m-4 | You paid Rosalind Glove for the bell. It did not fall. But people walk around it now.
> no 1 | g-180 m-4 | You did not pay Rosalind Glove. The bell lay in the yard, and the gold chest was open.
# special:regular:glove-pity | trap | g-120 | -
! I cried into my soup, Your Majesty! Pay me now, and nobody climbs in at your window again. Will you pay? | Now you can sleep. I am near. Very near. | No again? Then I must look at that window myself. Tonight.
> yes 3 | m-3 | You paid Rosalind Glove after the robbery. At night she stood in your garden, counting windows.
> no 1 | g90 m9 | You did not pay. At midnight Rosalind Glove climbed in, and fell into a barrel. Now she is stuck.
# special:regular:glove-barrel | both | m-3 | m4 g-20
! It is charming here, only a little narrow. If you let me out, I am honest from Friday on. Will you? | You are a dear. Would somebody pull? At the hat, please. | I see. Then roll me away gently. I am a lady on all sides.
> yes 4 | g150 | You let Rosalind Glove out. She left 150 coins and her white gloves on your step.
> no 3 | m-2 | You had Rosalind Glove rolled away. She says sorry to every stone, and people pity her.
> no 0 | - | The men roll her away, and want extra pay. She says good morning to every stone.
# special:regular:glove-locks | trap | g-50 | m1
! I sell locks! Each one has two keys. One is for you, and one is for nobody. Will you buy a lock? | Thank you! And nobody thanks you, too. | Quite right. Then nobody will be sad.
> yes 2 | g-90 m-2 | You bought a lock from Rosalind Glove. Somebody had the second key, and took ninety coins.
> no 0 | g-10 | On the way out she looks at your candlesticks. One of them is missing now.
# special:regular:glove-dog | trap | g-60 | m1
! My dog Nothing is hungry. If you pay for his supper, Nothing bites the postman. Will you pay? | Good boy! He understands every coin. | Come, Nothing! He has seen the barrel in your yard. Now he is quiet.
> yes 2 | g-60 m-4 | You paid Rosalind Glove for her dog. He did bite the postman, and you paid the doctor, too.
> no 0 | g15 | On the way out the dog Nothing eats a bill of yours. Your clerks like him.
# special:regular:glove-cousin | trap | g-70 | m1
! I know all the thieves by their first names. If you pay me, I tell you who it is. Will you pay? | It is Rosalind. A lovely girl, they say. | Then be surprised. Some people like that.
> yes 1 | g-80 m-1 | You paid Rosalind Glove for the name of the thief. It was hers. She came, and took more gold.
> no 1 | w5 | You did not pay Rosalind Glove. The guards waited all night. The thief ran, and left a ladder.

# special:regular:balm-knees | trap | g-40 | m1
! You have royal knee fever! You feel nothing? That is the first sign! Will you buy this clear bottle? | One spoon before sleeping! You will feel just as you do now! | He says no! That is the second sign!
? g-40 m4 | -
> yes 2 | m-1 | You bought the doctor's bottle for your knees. It was water. Your knees are only wet.
> no 0 | g16 | A man had gold ready for the doctor. He heard your no, and pays his tax with it.
# special:regular:balm-moon | trap | g-50 | m1
! Your whole town has moon skin! I saw it at night! Everybody needs a spoon of this! Will you pay for it? | Shake the bottle first! Then shake the people! | Then go on shining! I have warned you!
? g-50 m4 | -
> yes 1 | b-8 p-2 m-9 | You bought the green bottle against moon skin. Now half the town is ill, and green in the face.
> no 1 | b6 | You did not buy the green bottle. The doctor poured it on the turnips. Now they shine at night.
# special:regular:balm-yawn | trap | g-40 | m1
! That is yawning sickness! Your guard has it, too! Will you buy this clear bottle, before the horses yawn? | Drink it quickly! And think of something exciting! | Then I must go, before I... aaah... you see?
? g-40 m4 | -
> yes 2 | m-1 | You bought the doctor's bottle against yawning. It was water. The guard drank it all.
> no 0 | g16 | The doctor falls asleep on your stairs. The guard makes him pay for the bed.
# special:regular:balm-whiskers | trap | g-60 | m1
! The cats here have loose whiskers! People can catch it! Will you buy a spoon for everybody? | The cats take it with fish! The people take it without! | As you like! But do not touch any cat!
? g-60 m4 | -
> yes 1 | b-10 p-2 m-10 | You bought the green bottle for the cats. The cats walked away. Everybody who drank is ill.
> no 0 | b5 | Nine cats bring the doctor to the gate. Then they catch the mice in your barn.
# special:regular:balm-heart | ask | g-70 m4 | -
! It is good for old hearts, Your Majesty. The whole town may have a drop. Will you buy it? | One drop for each! Only one! I shall count them! | No? How strange. Today I would have liked a yes.
> yes 2 | g140 p3 m10 | You bought the golden bottle, and it was real! The old people dance, and a duke bought a drop.
> no 3 | p-1 m-5 | You did not buy the golden bottle. Now the town has a cough. The next village is dancing.
# special:regular:balm-cold | ask | b-4 | m-1
! I have no bottle that helps against a cold. May I have some soup and bread from your kitchen? | It helps! What is in it? Soup? Why did nobody tell me? | Quite right. I would not trust me, either.
> yes 3 | g120 m3 | You gave the doctor soup. He slept for three days, and paid you for all his water bottles.
> no 2 | b-3 m-4 | You gave the doctor no soup. He sneezed all over the town. Now everybody has a cold.
# special:regular:balm-ears | trap | g-40 | m1
! Your ears are not friends! They look away from each other! Will you buy this clear bottle for them? | Three drops into the small ear! Or into the large one! | What? Did you say no? You see, it begins!
? g-40 m4 | -
> yes 2 | m-1 | You bought the bottle for your ears. It was water. They were always friends.
> no 0 | g15 | Your ears are fine. They hear some coins fall behind the throne.
# special:regular:balm-shadow | trap | g-50 | m1
! Your shadow is too thin! So are all the shadows here! Will you buy this green bottle for everybody? | Everybody into the sun, and drink! | Then do not stand in the wind with it!
? g-50 m4 | -
> yes 1 | b-8 p-1 m-9 | You bought the green bottle for thin shadows. Now the whole town lies down with a bad stomach.
> no 2 | g18 | You kept your thin shadow. At sunset a thief saw it, long and dark. He dropped his gold.
# special:regular:balm-toes | trap | g-60 | m1
! Count your toes! Ten? Everybody here has ten! It is catching! Will you buy a green spoon for everybody? | So many toes, for so little money! It is a present! | Then keep all ten! On your own feet!
? g-60 m4 | -
> yes 1 | b-9 p-2 m-10 | You bought the green bottle for toes. Everybody has ten toes still, and a green face.
> no 0 | g18 | He runs away so fast that he loses a boot. There is money in it.
# special:regular:balm-hiccup | ask | g-80 m4 | -
! It is against the old royal hiccups. It is good for the whole town, too. Will you buy it? | Slowly! It took longer to make than all the others! | Then I drink it myself... no. I have never dared to.
> yes 2 | g150 p3 m10 | You bought the old golden bottle, and it works! The whole town is well. Even the horses sing.
> no 3 | p-1 m-3 | You did not buy the old golden bottle. It went into a ditch. The frogs there look younger.

# special:regular:nella-oil | ask | g-20 | -
! My father can see my lamp from far away. But I have no more oil. Will you pay for some oil, please? | Thank you! I put the lamp in the window by the sea. | Then I burn butter. It smells bad, but it is light.
> yes 2 | m3 | You paid for Nella's oil. Her lamp shines by the sea. The fishermen say good night to it.
> no 1 | b-1 m-2 | You gave Nella no oil. She burned her butter. It was a very small light by the sea.
# special:regular:nella-wick | ask | g-20 | -
! Now the string in the lamp is too short. It burns my fingers. Will you pay for a new long one, please? | So long! That is enough until he is old. | Then I use my hair ribbon. It burns blue.
> yes 2 | m3 | You paid for Nella's lamp again. It burns higher. A captain has drawn it on his map.
> no 1 | w-2 m-2 | You did not help Nella's lamp. She burned her hair ribbon. The light was small and blue.
# special:regular:nella-boat | ask | g-60 | -
! Two times short, one time long! My father knocks like that! Will you pay for a boat to look for him? | They must call "Nella". Then he knows who sent them. | Then I answer him from my window, with the shutter.
> yes 3 | m4 | You paid for Nella's boat. It found an island and the footprints of one man. It looks on.
> no 1 | p-1 m-3 | You paid for no boat. All night Nella opened and closed her shutter, two times short, one long.
# special:regular:nella-again | ask | g-20 | -
! If he needs more time, then I need more oil. Will you pay for it, please? | Good. Then tonight is easy. | Then I hold up a spoon. The moon will shine on it.
> yes 2 | m3 | You paid for Nella's oil. The lamp by the sea still burns. Moths come from three villages.
> no 1 | g-5 m-2 | You gave Nella no oil. She stood on the roof all night. Her spoon shone in the moon.
# special:regular:nella-dark | ask | g-30 | -
! I am not angry with you. But my father cannot see the way home now. Will you pay for some oil, please? | Then he is only late, and not lost. | Then I call him. Very loudly, out of the window.
> yes 1 | m5 | You paid for Nella's oil. Her lamp burns again! The whole street got up to look at it.
> no 1 | g-15 m-5 | You gave Nella no oil. It was dark by the sea. A boat went past slowly, and did not stop.
# special:regular:nella-sit | ask | w-2 | -
! My house is so dark. May I sit by your fire until six? It needs a little more wood. | Thank you. I am as quiet as a chair. | That is all right. I know the way home in the dark.
> yes 1 | m4 | You let Nella sit by your fire. She fell asleep. The guard carried her home, with his lantern.
> no 1 | p-1 m-5 | You sent Nella home in the dark. The neighbours heard her count her steps, all alone.
# special:regular:nella-home | gift | p1 m12 | p1 m6
! My father saw my lamp from an island, and he came home! He is too tired to talk. Will you welcome him? | He says thank you. I can feel it in his hand. | He nods. Then we go home to rest. It is not far now.
> yes 3 | g120 m3 | You helped Nella's lamp. Her father brought a bag of pearls, and most of them are for you.
> yes 0 | - | The lamp by the sea is out tonight. Nella does not need it any more.
> no 0 | - | Two people sleep in the last house by the sea. Both of them snore.
# special:regular:nella-fish | gift | b8 | m-2
! My father caught this big fish for you. It looks at you. That is normal. Will you take it? | Say hello to it first. My father always does. | Then I let it swim. It will tell the other fish.
> no 2 | b-4 | You did not take Nella's fish. It told the others. Now the nets of the fishermen are empty.
> yes 0 | - | Nella's fish was enough for the whole kitchen. The cook had said hello to it.
# special:regular:nella-others | ask | g-20 | -
! So I light my lamp for all of them now. Will you pay for the oil, please? | Then nobody has to wait alone. | Then we sit together in the dark. We know songs.
> yes 3 | p2 m3 | You paid for Nella's oil. Two people in a small boat saw the lamp. They want to stay here.
> no 1 | p-1 m-2 | You gave Nella no oil. People sang by the sea in the dark. In the end it was only one voice.
# special:regular:nella-stars | ask | g-30 | m-1
! I want to look at them through a long glass. Everybody may use it. Will you pay for one? | If I see somebody up there, I wave. | Then I climb on my father. He is very high.
> yes 2 | m5 | You paid for Nella's long glass. She showed the moon to the whole town.
> no 0 | b-5 | He holds her up all night. In the morning he is too tired to go fishing.

# special:regular:marrow-boot | ask | g-20 | -
! I ask for a friend. He only needs one boot, the left one. Will you pay for it? | He is glad. He has told me so. I mean, he will tell me. | Understood. He can hop. He has done it before.
> yes 2 | m3 | You paid for a left boot. The sergeant wears it. His friend has the same size, he says.
> no 1 | g-8 m-2 | You paid for no boot. The prints in the mud are from a wooden leg and one bare foot. People talk about it.
# special:regular:marrow-soup | ask | b-5 | -
! My friend has not eaten since Tuesday. He says that he is used to it. Will you give him some bread? | I carry it to him. Slowly, so that nothing falls down. | He had thought so. He sends his respects.
> yes 2 | m4 | You gave bread for the sergeant's friend. The sergeant shared it with the whole poor street.
> no 1 | b-3 m-2 | You gave the sergeant's friend no bread. The sergeant stood at the bakery and only looked.
# special:regular:marrow-bed | ask | g-30 | -
! My friend sleeps in the stable. The horse has the only blanket. Will you pay for another one? | The horse will be glad, too. They are good friends. | Then he sleeps close to the horse. One side of it is warm.
> yes 2 | m3 | You paid for a blanket. In the stable it covers an old soldier and a horse.
> no 1 | w-3 m-3 | You paid for no blanket. The sergeant gave his coat to the horse. He was blue, but he saluted.
# special:regular:marrow-medal | ask | g-50 | -
! My friend got his medal on a bridge. Many others did not come back. Now he must sell it. Will you buy it? | He thanks you. He was never proud of it. He was only sad. | I think that he is glad. He holds his hand over it a lot.
> yes 1 | m6 | You bought the medal, and pinned it back on the sergeant's coat. His friend had to cry.
> no 1 | p-1 m-4 | You did not buy the medal. The sergeant sold it for soup, to a man with a cart.
# special:regular:marrow-bench | ask | g-40 b-3 | -
! There is no friend. It was always me. I am old and cold. A bench, a little gold and bread. May I stay? | Thank you. I do not know what else to say. | Understood. Please forget it. I was asking for a friend.
> yes 3 | g90 m8 | You let the sergeant stay. He never sleeps after three. So he stopped the thieves for you.
> no 2 | p-1 m-8 | You had no bench for the sergeant. He swept the stable and left the town at six.
# special:regular:marrow-again | ask | g-40 b-3 | -
! So I ask again, for a friend. A bench by your fire, a little gold and bread. May he stay now? | Then I tell him to sit down. There. He sits. | Then we walk over the bridge this time, my friend and I.
> yes 2 | m9 | You let the sergeant stay after all. He sits on the bench, very straight, also in his sleep.
> no 2 | p-1 m-7 | You had no bench for the sergeant. An old man walked over the bridge today, very slowly.
# special:regular:marrow-boy | ask | g-20 | m-1
! I ask for a friend. This time he is real! He is a boy of eleven, and he wants a drum. Will you pay for it? | He begins at five in the morning. I have told him: softly. | Then he takes a bucket. I had one myself.
> yes 2 | m4 | You paid for the boy's drum. He drums at the gate, and the old sergeant marches. One, two, tock.
> no 0 | b3 | The boy drums on a bucket at five. The bakers wake up, and bake more bread.
# special:regular:marrow-gate | ask | b-5 | -
! It is a family with a cow. They have no home, and they need some bread. May they come in? | Stand up straight, cow! You live here now! | I will tell them. Fighting on a bridge was easier.
> yes 2 | p3 m2 | You let in the family with the cow. They live here now. The cow is learning to salute.
> no 1 | p-2 m-3 | You sent the family with the cow away. They went on in the rain. The sergeant looked sad.
# special:regular:marrow-snow | ask | w-5 | m-2
! The guards stand at the gate all night, and they freeze. I know how that feels. May they have wood for a fire? | They may sing now. I have forbidden the sad songs. | Then I tell them about the bridge. After that nobody thinks of his toes.
> yes 2 | g60 m2 | You gave the guards wood for a fire. With warm fingers they caught a thief, and his gold.
> no 1 | g-15 | You gave the guards no wood. They were too cold to run. A thief walked past and said good evening.

# special:regular:grumble-milk | both | m-2 | g20
! Grumble did not take the milk! He drinks mud! If you think it was him, he pays. Do you believe Grumble? | Good king. Grumble dries a place on your floor. That one. | Here is the money. It is wet. Everything of Grumble is wet.
> yes 2 | b5 m6 | You believed Grumble about the milk. Three fat hedgehogs had drunk it! He got a cheese.
> no 2 | m-7 | You did not believe Grumble. But three hedgehogs had drunk the milk. Nobody said sorry to him.
> no 0 | - | Grumble pays you twenty coins. The clerk has to hang them up to dry.
# special:regular:grumble-socks | trap | m-2 | g20 m2
! All the socks are gone. Grumble never saw a sock! Not even a red one! If he lies, he pays. Do you believe him? | You do? Oh. Now Grumble has a stomach ache. | How did you know? Was it the feet?
? m-2 | g20
> yes 2 | m-7 | You believed Grumble about the socks. He had them all! His fence wears them, and people sneeze.
> no 0 | - | Grumble pays you twenty coins. They were in his left sock. It is a red one.
# special:regular:grumble-rain | both | m-2 | g20
! People say that Grumble made all this rain! Nobody can do that! If it was him, he pays. Do you believe him? | Grumble tells the rain. It does not listen to him, either. | Then Grumble says sorry for the rain. Somebody has to do it.
> yes 2 | m7 | You believed Grumble about the rain. The sun came back by itself. He lies in it and smiles.
> no 2 | m-7 | You did not believe Grumble. It still rains. He went to every door, and said sorry for it.
> no 0 | - | Grumble pays you twenty coins, one for every drop that he can count.
# special:regular:grumble-geese | trap | m-2 | g20 m2
! Somebody painted all the geese blue! Grumble was asleep, far away! If it was him, he pays. Do you believe him? | Thank you. Now Grumble goes to wash his hands. For no reason. | It was such a good blue. One goose had asked for it!
? m-2 | g20
> yes 2 | b-5 m-6 | You believed Grumble about the geese. Now the hens are blue, too, and lay no eggs.
> no 0 | - | Grumble pays you twenty coins, and they are blue. So is the clerk's thumb now.
# special:regular:grumble-bridge | both | m-2 | g20
! The bridge shakes. Grumble was under it, but he wanted to help! If not, he pays. Do you believe him? | Then Grumble goes back under the bridge. Quickly. | Then Grumble does not hold it any more. It was heavy.
> yes 2 | w4 m8 | You believed Grumble about the bridge. He had held it up with his head! He got a hat for it.
> no 1 | g-90 m-8 | You did not believe Grumble. He had held up the bridge with his head. Now it fell down.
> no 0 | - | Grumble pays you twenty coins, one by one. Outside the bridge says crack.
# special:regular:grumble-birthday | ask | b-4 | -
! Grumble does not know his birthday. Could it be today? He wants bread, a candle and a song. May he? | Today! So this is how today feels! | Tomorrow, then. Or later. Grumble is good at waiting.
> yes 1 | m10 | You gave Grumble a birthday. The whole town sang. He ate the candle first, and then he cried.
> no 1 | g-10 m-5 | You gave Grumble no birthday. He lit a candle in the swamp, and sang for himself.
# special:regular:grumble-cake | trap | m-2 | g20 m2
! The mayor's cake is gone. Grumble hates cake with eleven cherries! If it was him, he pays. Do you believe him? | Burp. That was the swamp. | It had twelve. One fell down. Grumble is only guessing.
? m-2 | g20
> yes 2 | b-8 m-4 | You believed Grumble about the cake. Now two more cakes are gone, and a pudding.
> no 0 | - | Grumble pays you twenty coins. One of them has a cherry on it.
# special:regular:grumble-howl | both | m-2 | g20
! People say that Grumble does it. But he only howls inside! If it was him, he pays. Do you believe him? | Thank you! Grumble says it loudly, so that you can hear it. | Then Grumble howls now. Then it is true at last.
> yes 2 | g40 m5 | You believed Grumble about the howling. It was wind in a chimney. There was gold in it, too.
> no 2 | m-7 | You did not believe Grumble. The howling was only the wind. He hides deep in the swamp now.
> no 0 | - | Grumble pays you twenty coins. Then he howls. It is a very small howl.
# special:regular:grumble-candles | trap | m-2 | g20 m2
! The town hall candles are gone. Grumble always has bright teeth! If it was him, he pays. Do you believe him? | Good. Do not sit so near. Grumble is a little hot. | They tasted very good. Somebody told Grumble.
? m-2 | g20
> yes 2 | g-60 m-4 | You believed Grumble about the candles. Now he has eaten them all. He shines at night.
> no 0 | - | Grumble pays you twenty coins. There is a lot of wax on them.

# special:regular:wenna-friday | ask | g-40 | -
! I have no money, so they will sell my house. Will you pay for me? I give you this spoon. It is worth nothing. | Agatha says thank you. It sounds like honk, but I know her. | Never mind, my boy. Keep the spoon. You always need a spoon.
> yes 2 | m3 | You paid for old Wenna's house. She still lives there, and she has baked a cake.
> no 1 | w-2 m-2 | You did not pay for old Wenna. She sold her table to keep the house. She eats on the floor.
# special:regular:wenna-roof | ask | w-5 | -
! My roof has a hole. Will you give me wood for it? I pay with a button. It is worth nothing. | Agatha has bitten the button for you. It is a real button. | Then I move the bed, my boy. The rain is faster than I am.
> yes 2 | m3 | You gave old Wenna wood for her roof. It is dry. Agatha sat on it and told everybody.
> no 1 | p-1 m-3 | You gave old Wenna no wood. She sleeps under an umbrella, and the goose has most of it.
# special:regular:wenna-list | ask | g-50 | -
! The man wrote down Agatha, too! If you pay, I can keep her. I give you a key. It fits nothing. Will you pay? | She is not a chair. She only stands about. | Then she is a chair, on paper. I shall not tell her.
> yes 2 | m4 | You paid for Agatha the goose. She may stay with Wenna. She bit the clerk, to say goodbye.
> no 1 | g-6 m-3 | You did not pay for Agatha the goose. She has a number now. Wenna washes it off every evening.
# special:regular:wenna-sale | ask | g-120 | -
! A lot of gold would save it. I only have the ugly stone under Agatha. It is worth nothing. Will you pay? | You need two men to lift the stone. Agatha has kept it warm. | You did what you could, my boy. People always say that.
> yes 4 | g320 m6 | You saved Wenna's house, and took her ugly stone. It is a green jewel! A trader paid for it.
> no 1 | p-1 m-7 | You did not save old Wenna's house. She closed the door softly, and left with her goose.
# special:regular:wenna-rich | gift | m6 | m-3
! I said that it was worth nothing. I am so sorry! But I miss my old spoon. May I have it back? | Agatha will be so pleased. She has missed it at supper. | You are right, my boy. I gave it to you. Then it is yours.
> yes 2 | b8 m2 | You gave Wenna her old spoon back. She cooked for the whole street, and for you.
> no 2 | b-3 | You kept Wenna's old spoon. It bends when your cook uses it, and the soup burned.
# special:regular:wenna-road | ask | w-3 b-4 | -
! May we live in a corner of your stable? We need some wood and bread. I give you the ugly stone for it. | A roof, and a horse under it! We never had it so good. | Then we walk on a little, my boy. Geese do that.
> yes 4 | g200 m5 | You let Wenna live in the stable. The horse kicked her ugly stone. It is a green jewel!
> no 2 | p-1 m-7 | You had no room for old Wenna. She walked away to the south, with her goose beside her.
# special:regular:wenna-egg | gift | b5 | m-2
! Agatha has laid an egg! It is worth an egg. That is the best thing that I ever brought you. Will you take it? | Carry it with both hands. It is as big as your crown. | Agatha will ask me. I shall say that you have eaten.
> no 0 | b-3 | Agatha does not believe your no. She looks through your whole kitchen, and eats.
> yes 0 | - | One goose egg, and there was cake for the whole castle! Agatha came to look.
# special:regular:wenna-scarf | ask | g-20 | m-2
! I want to make a scarf for you. It is round, and it is worth nothing. Will you pay for the wool? | It has no beginning, my boy. You can start anywhere. | Then Agatha gets it. She has the neck for it.
> yes 2 | m5 | You paid for the wool of Wenna's scarf. You wore it all day. Now everybody wants a round one.
> no 3 | g12 | You wanted no scarf. So Agatha the goose wore it at the market. Now everybody buys wool.
# special:regular:wenna-gander | ask | w-3 | m-1
! Agatha is in love with the weathercock up there! Will you give me wood for a ladder, to bring him down? | She has combed herself. I did not know that she could. | Then she looks up at him. Many people live like that.
> yes 2 | m5 | You gave wood for a ladder. The weathercock is on the meadow, and Agatha brings him grass.
> no 2 | b-6 | You left the weathercock up there. Agatha shouted until he turned. The farmers sowed too early.

# special:regular:jory-leg | trap | g-30 | -
! A cart went over this leg! Or was it a boat? It hurts so much! Will you give a poor man some gold? | Bless you! I could dance! I mean, others could! | So young, and so hard! Then I limp on! Look how I limp!
? g-30 m3 | -
> yes 1 | g-20 m-2 | You paid poor lame Jory. He danced on a table at the inn, and it broke. You got the bill.
> no 0 | g14 | On the stairs Jory limps with the wrong leg. People laugh and throw coins.
# special:regular:jory-eye | trap | g-30 | -
! I see nothing at all, kind sir! And what a fine red carpet! Will you give a poor blind man some gold? | Bless you! One of the coins is bent, I see! I mean, I feel! | I saw that coming! With my ears!
? g-30 m3 | -
> yes 1 | g-20 m-3 | You paid blind Jory. He played darts at the inn, and won three times. The drinks were on you.
> no 0 | g-8 | Jory finds the door at once. On the way he finds your silver bell, too.
# special:regular:jory-limp | trap | g-40 | -
! My leg hurts more every day! It was this leg, was it not? Will you give a poor lame man some gold? | Bless you! It is better already! Both legs are! | Both my legs will remember this!
? g-40 m3 | -
> yes 1 | g-30 m-3 | You paid lame Jory. He took the best room of the inn, up a lot of stairs. You got the bill.
> no 0 | b-3 | Jory limps out very slowly. He passes the kitchen twice, and takes a pie.
# special:regular:jory-patch | trap | g-40 | -
! My eyes go out when I see somebody with money! Will you give a poor blind man some gold? | Bless you! I shall never forget your face! If I ever see it! | You look very closely, sir! That is terrible for my work!
? g-40 m3 | -
> yes 1 | g-30 m-3 | You paid blind Jory. At the inn he bought a painting. He had looked at it for an hour.
> no 1 | g18 | You did not pay blind Jory. He found your purse, read your name on it, and brought it back.
# special:regular:jory-bow | ask | g-20 | m1
! I am not poor and lame. I am an actor! (He bows.) Will you pay some gold for an honest play? | Honest money! How strange it feels! It is heavier! | Quite right! Never pay before the last act!
> yes 2 | m9 | You paid Jory the actor. He played a king, two thieves and a horse. People cried with joy.
> no 2 | g-16 | You did not pay Jory the actor. He played in the next town. Our people went there to shop.
# special:regular:jory-widow | trap | g-30 | m1
! My Jory was so handsome! And so clever! Will you give his widow some gold, for the eight children? | He would have liked you! He was a clever man! | Jory always said that you have sharp eyes! Always!
? g-30 m3 | -
> yes 1 | g-20 m-2 | You paid Jory's widow. At the inn she drank to her dead Jory. She had a beard.
> no 0 | b4 | The widow's veil gets stuck in the door. Under it are a beard and a ham.
# special:regular:jory-deaf | trap | g-40 | m1
! I am as deaf as a stone! You must shout! Gold would help my left ear! Will you give a poor man some? | No need to shout, sir! I mean, what? | I heard that! With my heart!
? g-40 m3 | -
> yes 1 | g-30 m-2 | You paid deaf Jory. At the inn somebody whispered: free beer. Jory was the first one there.
> no 0 | g15 | The clerk whispers the word tax. Jory runs, and loses his hat full of coins.
# special:regular:jory-cured | trap | g-40 | m1
! It is terrible! Nobody gives money to a healthy man! Will you give me some gold, because I am well? | You are too good, sir! That is your only illness! | Nobody has a heart for the healthy!
? g-40 m2 | -
> yes 1 | g-30 m-2 | You paid healthy Jory. He danced all night at the inn. Today his head hurts. That is real.
> no 3 | w5 | You did not pay healthy Jory. So he had to work. He chopped your wood, and bowed nine times.
`);
