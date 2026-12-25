// What the countries around ours want: the requests of their messengers, of our own people who meet them at the border, the
// alliances, what an ally asks, the way into a war and the way out. How a row is written stands in court/weights.js. One line more
// belongs to every row here. It is read by realm/visitors.js:
//
// @ who | what they remember | yes | no | the words on the two buttons (optional)
//     who     envoy hills, ruler hills, or somebody of the stories: marla
//     yes, no what it does to the relations: "hills 12, woods -7". Nobody says it before the answer
//
// Nearly every answer pleases one country and annoys another one. The ids:
//   road-hills, salt ...   the general requests, in no order
//   pact-hills             the ruler offers an alliance
//   ally-hills-1, -2       what an ally wants, and what he shares
//   tension-hills-1 to -3  a complaint, trouble at the border, and the last question before a war
//   peace-hills            the way out of the war
const COUNTRY_TEXTS = [`
# special:country:road-hills | both | b-6 g10 | b3
! King Duncan wants to drive his little golf cars to the sea. May they cross your fields? | Splendid! He honks for every cow. | Then we carry them. My back has heard you.
> yes 0 | - | The golf cars took the short way, over the roots of King Alder's oldest tree.
> no 0 | - | Your fields stay whole. Gavin's men carry the little cars home by hand.
@ envoy hills | the road through your fields | hills 18, woods -10 | hills -14
# special:country:light-isle | ask | w-8 g-10 | w5
! Our queen sends out boats at night, for fish. They only find your rocks. Will you build a light for them? | Wonderful! We have one boat left to test it with. | Then we paint the rocks white. From below.
> yes 0 | - | The light shines as far as the Marsh. The frogs there cannot sleep.
> no 0 | - | A boat from the Isle has found the rocks. Its planks float to your shore.
@ envoy isle | the light on your rocks | isle 18, marsh -8 | isle -15
# special:country:wood-snow | ask | w-9 | p-2
! The hotel has ninety rooms and one stove. King Hugo has cold feet. Will you send us firewood? | He will thank you himself. I shall help him with the letters. | Then he must wear two pairs of socks. He will not like it.
> yes 0 | - | King Hugo is warm. King Duncan had asked for the same wood last week.
> no 0 | - | Some of your people walked north to warm the king's feet. They stay there.
@ envoy snow | the firewood | snow 18, hills -8 | snow -14
# special:country:dam-marsh | both | b-7 | b4
! You want to ask why my boots are wet. It is your new dam. Will you open it? | I know. I have told them already. | I know. I brought other boots.
> yes 0 | - | The dam is open, and your mill stands still. The Dunes wait for that water, too.
> no 0 | - | The dam stays shut. In the Marsh the beds have learned to swim.
@ envoy marsh | the dam | marsh 18, dunes -9 | marsh -15
# special:country:oaks-woods | ask | w-7 | w6
! Your men cut oaks on our side... The oaks have noticed. Will you call them back? | Good... They will tell the birches. | Then we count them again tomorrow... It is a sad job.
> yes 0 | - | The axes are quiet. King Duncan had ordered beams from exactly these oaks.
> no 0 | - | The axes go on. An acorn hits every one of your woodcutters, every day.
@ envoy woods | the oaks at the border | woods 18, hills -9 | woods -16
# special:country:well-dunes | ask | b-5 m-1 | g-6
! Our camels are only from the film, but they are really thirsty. May they drink from your well? | Then nobody dies in the second part! | Then we play the sad ending. I have it here.
> yes 0 | - | Forty camels stood at your well. Queen Soraya's sailors had to wait behind them.
> no 0 | - | The camels went around you. So did everything that they carried.
@ envoy dunes | the water for the camels | dunes 18, isle -8 | dunes -15
# special:country:sailors-isle | both | p-3 | p3
! Six guests of our ship sleep in your stable. They say that they live here now. Will you send them home? | They will be sad. For one day, then it is bingo night. | Then we eat their pudding. Tell them that. It will hurt.
> yes 0 | - | The guests went home. One of them had just asked a girl from the Hills to marry him.
> no 0 | - | The guests stay. One of them marries a girl from the Hills, on your square.
@ envoy isle | the six guests of the ship | isle 15, hills -8 | isle -15, hills 8
# special:country:cake-snow | ask | b-8 g-5 | b3
! It is King Hugo's birthday on Friday. It is his third one this year. Will you send him a cake? | He will be seven again! He is so proud. | I shall tell him that it fell into the snow. He will dig.
> yes 0 | - | The cake went past King Duncan's window. Nobody has ever sent him one.
> no 0 | - | You ate the cake yourself. King Hugo knows. Somebody always tells him.
@ envoy snow | the birthday cake | snow 18, hills -8 | snow -15
# special:country:deer-woods | both | b-6 | b10
! A white deer has run over the border... Your hunters have seen it, too. Will you let it go? | It will not say thank you... It is a deer. | Then I walk home... and I tell nobody why I cry.
> yes 0 | - | The deer is back in the woods. King Duncan had brought his own plate for it.
> no 0 | - | There was roast deer. King Duncan came for dinner, and nobody had asked him.
@ envoy woods | the white deer | woods 18, hills -9 | woods -20, hills 8
# special:country:donkey-dunes | both | g10 m-4 | g-6
! We make the second part of the film now. A donkey is the king in it. May he have your name? | You are a brave donkey! You die so beautifully! | Then the donkey gets another name. People will guess it.
> yes 0 | - | Everybody goes to look at the donkey king. The guards make the noises.
> no 0 | - | The posters were painted already. The painter sends you the bill.
@ envoy dunes | the donkey in the film | dunes 15 | dunes -12
# special:country:salt | tempt | g25 | g-5
! I have cheap salt from the Isle. The cook on the ship thinks that he still has it. Shall we sell it? | I knew it! You have the nose of a merchant. | So honest! You will be poor, and I shall visit you.
> yes 0 | - | The salt is sold. On the Isle a cook has put sugar into every soup.
> no 0 | - | Marla paid the cook after all. She sends half of the bill to you.
@ marla | the salt | isle -18 | isle 10
# special:country:sheep | tempt | b9 w2 | b-5
! Sixty sheep from the Hills eat our grass since last night. They are so fluffy. May I keep them? | I shall call them all Duncan, so nobody gets lost. | I bring them back. One of them cries. No, that is me.
> yes 0 | - | Nobody eats King Duncan's grass now. It is so high that he has lost every ball.
> no 0 | - | The sheep ate until evening. Then they went home, very slowly.
@ mira | the sixty sheep | hills -18 | hills 14
# special:country:cook | both | b9 | b-4
! The cook of the film people has run away. He stands in MY kitchen, and he cooks with FIRE. May he stay? | He puts pepper on the pepper, sire! I love him! | Out of my kitchen, then! After the soup.
> yes 0 | - | The new cook is wonderful. Queen Soraya has invited herself, with a spoon.
> no 0 | - | The cook went home to the Dunes. He took the pepper and left the dishes.
@ basil | the cook who ran away | dunes -16, isle 8 | dunes 14
# special:country:stone | both | p2 b5 | b-4
! According to this map the border stone stands in the wrong field. Shall I have it moved? Forty steps? | Precisely forty. I have a rope for it. | As you wish. I shall put the map back under the short table leg.
> yes 0 | - | The stone stands in the wet field now. A frog sat on it, and it is angry.
> no 0 | - | The stone stays. Queen Sybil had put a kettle on for the man with the rope.
@ oswin | the border stone | marsh -18 | marsh 9
# special:country:trees | tempt | w12 | w-3
! The straightest trees grow behind the border, in King Alder's woods. Nobody would see me. May I? | Quick and quiet. I shall wear my green hat. | I only asked. My saw asked.
> yes 0 | - | Hazel brought beautiful trees. A robin has seen everything, and it flew home.
> no 0 | - | A robin told King Alder that you said no. He was glad for a whole afternoon.
@ hazel | the trees behind the border | woods -20 | woods 10
# special:country:drawing | trap | g-8 | g-6
! I drew the hotel of the Snow, with all its doors! Shall I climb in tonight, and count their skis? | Tonight! I shall wear white. They will never see me! | Not even a small climb? Then I hang the drawing up somewhere.
> yes 0 | - | They found Sir Edgar in a snowman. The hotel sends you the bill for his room.
> no 0 | - | King Hugo got the drawing, in a golden frame. It hangs over his bed.
@ edgar | the man in the snowman | snow -18, woods -6 | snow 12
# special:country:song | both | g-4 m-3 | g6
! Everybody sings a new song about Queen Soraya's nose. It is a very good song. Shall we forbid it? | Good. I shall hum it, then. Without the words. | Good! It has nineteen verses, and she is only in eighteen.
> yes 0 | - | The song is forbidden. Now everybody wants to know the words.
> no 0 | - | The inn was full until morning. Queen Amara has asked for the notes.
@ calla | the song about the nose | isle 14, dunes -8 | isle -15, dunes 9
# special:country:parking | both | w-5 | b-5
! King Duncan has parked his castle in King Alder's woods. Both have written to you. Who is right? | King Duncan! I tell the trees. Not to their faces. | King Alder! Then somebody has to push. A lot.
> yes 0 | - | The castle stays between the trees. King Alder sends you no more wood.
> no 0 | - | King Duncan had to push his castle for two days. He ate your bread on the way.
@ calla | the castle between the trees | hills 16, woods -16 | hills -16, woods 16 | King Duncan / King Alder
# special:country:jar | both | b-5 | g-7
! Queen Soraya caught a snowstorm in a jar. King Hugo says that it is his. Who gets it? | The queen! I must go north and tell a child. Great. | The boy! I must carry a storm uphill. Great.
> yes 0 | - | Queen Soraya put the jar on her shelf. King Hugo does not speak to anybody today.
> no 0 | - | King Hugo opened the jar indoors. You pay for one window. And for the other nine.
@ calla | the snowstorm in the jar | isle 16, snow -16 | isle -16, snow 16 | The queen / The boy
# special:country:river | both | b-4 | w-4
! The Marsh has too much water, and the Dunes have none. Both want to turn the river. Who may do it? | The Marsh! They have dug already. They always know before. | The Dunes! I shall bring them a very small boat, as a joke.
> yes 0 | - | The river turns around the Marsh. In the Dunes they wash with sand again.
> no 0 | - | The river runs to the Dunes. The frogs of the Marsh have written a letter. It is wet.
@ calla | the river | marsh 16, dunes -16 | marsh -16, dunes 16 | The Marsh / The Dunes
`, `
# special:country:pact-hills | ask | b-9 | b-3
! My friend! If somebody climbs over your wall, I come and push him down. Will you do that for me? | HA! Then we eat on it! Where is the cheese? | No? Then I take the cheese along. For the pain.
> yes 0 | - | King Duncan is your ally. He ate the cake before anybody had cut it.
> no 0 | - | King Duncan rolled home in the evening. He did not wave.
@ ruler hills | your answer about the alliance | hills 5 | hills -12
# special:country:pact-isle | ask | g-12 b-4 | g-4
! Dear neighbour, my ship stands on sand, and you have no ship at all! Shall we stick together? | Marvellous! You sit at my table now. It leans a little. | Then I stay alone, dear neighbour. With a swimming pool.
> yes 0 | - | Queen Soraya is your ally. Your people may use the pool on Thursdays.
> no 0 | - | Queen Soraya left at once. She took back the chocolate from your pillow.
@ ruler isle | your answer about the alliance | isle 5 | isle -12
# special:country:pact-snow | ask | b-8 | w-3
! I need a tall friend. If somebody is mean to me, you come. If somebody is mean to you, I come! Deal? | Now you must spit in your hand. That is the law. I made it! | Then I do NOT need a friend. I have a sledge.
> yes 0 | - | King Hugo is your ally. He has told everybody that you are his army.
> no 0 | - | King Hugo went home without his gloves. He was in too much of a hurry.
@ ruler snow | your answer about the alliance | snow 5 | snow -13
# special:country:pact-marsh | ask | g-10 b-4 | b-3
! I have signed our alliance already, dear. For you, too. It saves time. Do you say yes now? | There. And you will be glad of it, in autumn. | I knew it, dear. I only wanted to see your face.
> yes 0 | - | Queen Sybil is your ally. The frogs at your gate salute now.
> no 0 | - | Queen Sybil has crossed out your name. She had written it in pencil.
@ ruler marsh | your answer about the alliance | marsh 5 | marsh -12
# special:country:pact-woods | ask | w-8 | w-3
! Two trees that stand close... do not fall in a storm. Shall we stand close? | Good... My roots shake hands with yours. | Then the wind has to choose... one of us.
> yes 0 | - | King Alder is your ally. A young oak stands before your gate this morning.
> no 0 | - | King Alder walked home. It took him the whole day, and he looked back twice.
@ ruler woods | your answer about the alliance | woods 5 | woods -12
# special:country:pact-dunes | ask | g-14 | g-4
! A film with one hero is short. Let us make a long one, with two! Will you stay in it to the end? | Then it begins with a feast. They all do. | A pity. You would have had a beautiful horse.
> yes 0 | - | Queen Amara is your ally. The first part is ready, and you are tall in it.
> no 0 | - | Queen Amara has found another hero. He is very handsome, and he is a goat.
@ ruler dunes | your answer about the alliance | dunes 5 | dunes -12
`, `
# special:country:ally-hills-1 | ask | p-2 w-6 | w-5
! King Duncan moves his castle today, and his rope is too short. Will you lend us strong arms? | Everybody pulls on three! We have lost count, but it rolls! | Then it stays where it is. In the middle of the road.
> yes 3 | w12 | You helped King Duncan to move his castle. He sends you the old terrace, in pieces.
> no 0 | - | The castle rolled back down the hill, and through your fence.
@ envoy hills | the day when the castle moved | hills 8 | hills -14
# special:country:ally-hills-2 | gift | b12 g-6 | g-5
! King Duncan has won the golf cup again. He played alone. Does your town come to the feast? | Bring spoons! And trousers with buttons. | Then he eats for two towns. He can do it. He will be ill.
> yes 0 | - | Your town came home at midnight, and everybody carried a pumpkin.
> no 0 | - | King Duncan ate for two towns. The doctor's bill came to you.
@ envoy hills | the feast for the golf cup | hills 8, snow -4 | hills -10
# special:country:ally-isle-1 | risk | w-6 | g-8
! Pirates have taken our lifeboat, with the pearls in it! They row badly. Will you send boats after them? | Quick! They must be nearly behind the first rock! | Then we shout at them. We have good voices for it.
> yes 2 65% | g30 | Your boats brought the lifeboat back. Queen Soraya shared the pearls with you.
> yes 2 35% | p-3 | Your boats chased the pirates. Some of your people liked it on their ship.
> no 0 | - | The pirates have the pearls now, and they buy your cheese with them.
@ envoy isle | the stolen lifeboat | isle 9 | isle -14
# special:country:ally-isle-2 | risk | b-5 | b-4
! We lend you our best wind for a week! But somebody must hold the lid down. Will you? | With both hands! And do not sneeze. | Then I hold it. I have held it since Monday.
> yes 2 70% | g24 | You held the lid on the wind of the Isle. Your ships have never been so fast.
> yes 2 30% | w-7 | You held the lid on the wind of the Isle. Then somebody sneezed. The roofs are being looked for.
> no 0 | - | The wind got out. It took the washing, and the bread from every window.
@ envoy isle | the wind in the jar | isle 8 | isle -9
# special:country:ally-snow-1 | ask | p-2 b-4 | w-4
! King Hugo builds the tallest snowman of the world. The upper half is missing. Will you send help? | Good. He says that they must bring a carrot. A LARGE one. | Then it is a very tall snow foot.
> yes 3 | p5 | You helped with the snowman. Your people came back with new friends, and with red noses.
> no 0 | - | The snowman fell over, on your side of the border. A shed was under it.
@ envoy snow | the tallest snowman | snow 9 | snow -14
# special:country:ally-snow-2 | ask | b-6 | b-2
! King Hugo sends you his best knight. She is eight. May she stay until spring? | She needs a story every evening. With a dragon. The dragon must win. | Then I take her home. She has already unpacked her frog.
> yes 4 | g18 | You kept King Hugo's best knight. She found the hole where the taxes fell through.
> no 0 | - | The knight has ridden home. She took a sandwich for every mile.
@ envoy snow | his best knight | snow 9, marsh -4 | snow -11
# special:country:ally-marsh-1 | ask | w-6 | b-2
! Your bridge breaks on Thursday. My queen has drawn a new one. Will you build it before that? | You will. I have walked over it already. | Then please do not send anybody over it on Thursday.
> yes 3 | b14 | You built the new bridge. The old one broke on Thursday, and all the carts came over dry.
> no 3 | w-11 | You did not believe in Thursday. On Thursday the bridge broke, at ten past four.
@ envoy marsh | the bridge | marsh 8 | marsh -9
# special:country:ally-marsh-2 | ask | b-4 | m1
! A thief comes into your cellar tomorrow night. May our frogs sit there until then? | They do not eat much. They stare. | Then lock the door. It will not help, but it is polite.
> yes 1 | g16 | You let the frogs into the cellar. The thief left without his sack, and without his boots.
> no 1 | b-10 | You sent the frogs away. The thief came at midnight, as he had been told to.
@ envoy marsh | the frogs in your cellar | marsh 8 | marsh -9
# special:country:ally-woods-1 | ask | p-2 b-4 | w-2
! A fire walks through our trees... It does not listen to us. Will you come with buckets? | Then run... I shall walk quickly. For me that is running. | Then we ask the rain... It is often late.
> yes 3 | w14 | You sent your buckets into the burning woods. King Alder gives you the trees that fell.
> no 3 | w-6 | You sent no buckets to the woods. The fire came over the border, and it asked nobody.
@ envoy woods | the fire in the woods | woods 14 | woods -18
# special:country:ally-woods-2 | ask | b-5 | b-1
! The birds look for new trees this spring... They sing at four in the morning. Do you want them? | Good... Go to bed early. For ever. | Then they fly on... You will sleep long, and hear nothing.
> yes 4 | b14 | You took the birds of the woods. They ate every beetle in the fields, and then they sang.
> no 4 | b-8 | You sent the birds away. Now the beetles sing. They know only one song.
@ envoy woods | the birds | woods 8 | woods -8
# special:country:ally-dunes-1 | risk | p-2 | g-7
! We carry the golden costumes through the hills tonight. We have no guards. Will you lend us yours? | Then it is a film about a quiet road. The best kind! | Then I make the sad face. You know it by now.
> yes 3 75% | g28 | You lent the film people your guards. They came home with a bag of gold each, and a camel joke.
> yes 3 25% | p-2 | You lent the film people your guards. Some of them only play guards now. They say that it is easier.
> no 0 | - | The film people were robbed at the third hill. They have filmed it.
@ envoy dunes | the guards for the costumes | dunes 9 | dunes -13
# special:country:ally-dunes-2 | ask | b-7 m4 | g-5
! Tonight my queen plays the whole film, with every role. She needs a town to look at it. Will you bring yours? | It takes until morning. There is a break, for crying. | Then she plays it for the chairs. She has ordered so many.
> yes 0 | - | Nobody has slept, and nobody has baked. Everybody asks how it goes on.
> no 0 | - | Queen Amara played it for the empty chairs. You pay for the chairs.
@ envoy dunes | the long film | dunes 9, isle -4 | dunes -10
`, `
# special:country:tension-hills-1 | ask | b-9 | b-5
! King Duncan has turned his castle around. You see only its back now. Will you say sorry, with bread? | Good! He can smell it already. He pretends that he cannot. | Then he shows you the back door as well.
> yes 0 | - | King Duncan's castle has turned a little. You can see one ear of it.
> no 0 | - | The shadow of his castle lies on your best field now. Nothing grows there.
@ envoy hills | your apology | hills 13 | hills -11
# special:country:tension-hills-2 | ask | g-20 | b-8
! Our men push your border stones a little every night. They are strong. Will you pay them to stop? | They stop. Their arms are tired, anyway. | Then you should sell the outer field while you have it.
> yes 0 | - | The stones stand still. Somebody has drawn a smile on one of them.
> no 0 | - | The border stones stand in your turnips this morning.
@ envoy hills | the border stones | hills 12 | hills -13
# special:country:tension-hills-3 | both | p-4 b-8 | m-3 b-4
! I need one more hole for my golf, and your meadow is perfect! Do I get it, the one under your east wall? | A good meadow! We speak again when I have mowed it. | THEN HOLD ON TO YOUR WINDOWS!
> yes 0 | - | King Duncan plays on your meadow now. The cows lie down when he shouts.
> no 0 | - | King Duncan has declared war on you. He has taken the big stick out of the bag.
@ ruler hills | the meadow under your east wall | hills 25, woods -5 | hills -10
# special:country:tension-isle-1 | ask | g-16 | b-7
! Queen Soraya has asked the fish to leave your harbour. They did. Will you pay for a letter to them? | It is a short letter. Fish cannot read long ones. | Then try carrots. They do not swim away.
> yes 0 | - | The fish are back. They keep to the left, to be safe.
> no 0 | - | The nets came up empty. In one of them was a note: NO.
@ envoy isle | the letter to the fish | isle 13 | isle -11
# special:country:tension-isle-2 | ask | g-14 b-5 | g-18
! Two of our lifeboats lie before your shore. They only look. Will you send them wine, so that they leave? | Red, please. They look at white too long. | Then they look on. They have brought chairs.
> yes 0 | - | The two boats left in the evening, in a very wide line.
> no 0 | - | No merchant dares to come past the two boats. The shore is so quiet.
@ envoy isle | the two lifeboats | isle 12 | isle -13
# special:country:tension-isle-3 | both | g-40 | m-3 w-5
! Dear neighbour, here I have the worst storm of the year. Do I get half of your harbour gold for it? | How reasonable! I put it back on the shelf. | How sad! Do step back from the window, dear neighbour.
> yes 0 | - | Queen Soraya counts your harbour gold. The jar stands next to her, and it hums.
> no 0 | - | Queen Soraya has declared war on you. The storm jar is open.
@ ruler isle | the harbour gold | isle 25, dunes -5 | isle -10
# special:country:tension-snow-1 | ask | w-6 | b-5
! King Hugo is not your friend any more. He said it twice. Will you send him a wooden horse? | He will say thank you. I shall stand behind him until he does. | Then I must tell him. I shall do it from the door.
> yes 0 | - | King Hugo rides the wooden horse indoors. He has said your name without a face.
> no 0 | - | There is a snowball in every soup of this town. Nobody saw who threw them.
@ envoy snow | the wooden horse | snow 13 | snow -11
# special:country:tension-snow-2 | ask | b-9 | b-8
! It snows on your fields, and on nobody else's. King Hugo stops it for a cake. Do you bake one? | With his name on it. With one G. He is strict about it. | Then I advise you to buy a shovel.
> yes 0 | - | It has stopped snowing. King Hugo licked the plate and sent it back.
> no 0 | - | The seed lies under the snow. King Hugo has built a fort in your field.
@ envoy snow | the snow on your fields | snow 12 | snow -13
# special:country:tension-snow-3 | both | g-15 m-4 | m-3 b-5
! I have a war hat now! Say before everybody that I am the tallest king. And I get a statue! Do you do it? | Louder! The people at the back did not hear it! | Then it is WAR! After my nap!
> yes 0 | - | You said it from the balcony. The statue is huge. It has no feet, to save time.
> no 0 | - | King Hugo has declared war on you. He had to ask how one spells it.
@ ruler snow | the statue of the tallest king | snow 25, hills -5 | snow -10
# special:country:tension-marsh-1 | ask | g-15 | b-5
! My queen is angry about something that you say next week. Will you pay for it now? | It is cheaper so. Next week you would shout. | You see? That was it. You were early.
> yes 0 | - | Next week you said nothing at all. Queen Sybil has written to praise you.
> no 0 | - | Your milk is sour in the morning, in every house. The frogs look innocent.
@ envoy marsh | what you said next week | marsh 13 | marsh -11
# special:country:tension-marsh-2 | ask | g-18 | g-16
! The fog on your roads is ours. Nobody has found your market since Monday. Will you pay it to leave? | It goes at six. It does not like mornings. | Then ring a bell. The merchants will find the bell.
> yes 0 | - | The fog has gone. In the middle of the road stood a man with a cart, for days.
> no 0 | - | The market was empty again. Two merchants have found each other, but not the town.
@ envoy marsh | the fog on your roads | marsh 12 | marsh -13
# special:country:tension-marsh-3 | both | b-10 p-3 | m-3 b-4
! I know your answer, dear, so I brought the army along. Do I get the low meadows? | Oh! Then I have to send them home. They had packed sandwiches. | There it is. They are so happy when I am right.
> yes 0 | - | The low meadows belong to the Marsh. They were wet before breakfast.
> no 0 | - | Queen Sybil has declared war on you. The letter has last week's date.
@ ruler marsh | the low meadows | marsh 25, dunes -5 | marsh -10
# special:country:tension-woods-1 | ask | w-6 b-2 | w-5
! King Alder does not speak to you any more... You have not noticed. Will you plant a tree for him? | He will watch it grow... In thirty years he is happy again. | Then the silence gets longer... It has roots, too.
> yes 0 | - | The little tree stands. King Alder has coughed in your direction.
> no 0 | - | The path to your wood store has grown over. In one night.
@ envoy woods | the little tree | woods 13 | woods -11
# special:country:tension-woods-2 | ask | w-9 | w-6 b-3
! The trees stand closer to your town than last week... Will you put the axes away? | They have heard it... They do not go back. But they stop. | Then sleep with the window shut... Branches are curious.
> yes 0 | - | The axes hang on the wall. A birch looks in through the kitchen window.
> no 0 | - | A tree stands in the middle of the market. Nobody has planted it.
@ envoy woods | the axes | woods 12 | woods -13
# special:country:tension-woods-3 | both | w-14 p-2 | m-3 w-5
! An oak is patient for a hundred years... They are over. Do you give me back the valley? | Then the houses there... will have very quiet neighbours. | Then I say it slowly... War.
> yes 0 | - | The valley belongs to the trees. The people there have moved, or they whisper.
> no 0 | - | King Alder has declared war on you. He has come down from his tree for it.
@ ruler woods | the valley | woods 25, hills -5 | woods -10
# special:country:tension-dunes-1 | ask | g-16 | g-8
! You are the bad king in our film now. If you send my queen blue silk, you are a good one. Do you send it? | Blue silk! It stands in the text already. | Then you stay the bad one. We found a very ugly beard for you.
> yes 0 | - | Queen Amara wears the blue silk. In the film you have a chin again.
> no 0 | - | Everybody talks about the bad king in the film. The merchants go elsewhere.
@ envoy dunes | the blue silk | dunes 13 | dunes -11
# special:country:tension-dunes-2 | ask | g-18 | b-9
! Our riders practise the big battle on your wheat. It is so flat! Will you pay for a proper field? | They will name a fall after you. The difficult one. | Then they stay on the wheat. It is flatter every day.
> yes 0 | - | The riders fall into the sand again. Nine of them can do the fall with your name.
> no 0 | - | The wheat is flat. The film people say that it looked wonderful.
@ envoy dunes | the battle on your wheat | dunes 12 | dunes -13
# special:country:tension-dunes-3 | both | g-40 | m-3 g-10
! In my film a proud king gives away his golden gate. Or he loses it. Do you give it to me? | A wise king! They live longer, and their films are shorter. | So it is the other film. I like it better.
> yes 0 | - | The golden gate stands in the desert now. There is no wall around it.
> no 0 | - | Queen Amara has declared war on you. Somebody shouted: ACTION!
@ ruler dunes | the golden gate | dunes 25, isle -5 | dunes -10
`, `
# special:country:peace-hills | ask | b-10 | b-6
! King Duncan has stood on guard for days, and his feet hurt. Shall we stop, and eat something? | He sits already! I heard the chair. | Then he eats standing. That makes him angrier.
> yes 0 | - | Peace with the Hills. Both armies ate at one table, and nobody knew how it had begun.
> no 0 | - | The war goes on. King Duncan's men eat your apples while they wait.
@ envoy hills | the peace | hills 5 | hills -5
# special:country:peace-isle | ask | g-15 | w-6
! The storm is back in its jar, and it is very tired. So are we. Shall we stop? | Then I turn the flag around. It is white on the back. | Then I must wake it up again. It bites.
> yes 0 | - | Peace with the Isle. The first ship brought back all your roofs.
> no 0 | - | The war goes on. The storm has found the shed with the good wood.
@ envoy isle | the peace | isle 5 | isle -5
# special:country:peace-snow | ask | g-8 b-4 | b-6
! King Hugo asked me what the war was about. I could not tell him. Shall we stop? | Then he may take the hat off. He sleeps in it. | Then I must think of a reason until bedtime.
> yes 0 | - | Peace with the Snow. King Hugo asks if you want to come out and play.
> no 0 | - | The war goes on. The snowballs have stones in them now.
@ envoy snow | the peace | snow 5 | snow -5
# special:country:peace-marsh | ask | b-8 | b-6
! My queen says that the war ends today. The army has unpacked already. Do you agree? | Of course you do. She sends her regards for Sunday. | How odd. Then it ends on another today.
> yes 0 | - | Peace with the Marsh. Queen Sybil had put it into her diary in spring.
> no 0 | - | The war goes on. The frogs sing the whole night, under every window.
@ envoy marsh | the peace | marsh 5 | marsh -5
# special:country:peace-woods | ask | w-8 | w-7
! The trees want to sleep... Drums are bad for the roots. Shall we stop? | Listen... No, there is nothing. That is peace. | Then they stay awake... Tired trees fall on things.
> yes 0 | - | Peace with the Woods. A blackbird sang first. Then everybody dared to.
> no 0 | - | The war goes on. Three trees fell on the wood store, one after the other.
@ envoy woods | the peace | woods 5 | woods -5
# special:country:peace-dunes | ask | g-14 | g-12
! My queen does not like this scene. She has played it twice. Shall we play a better one, with peace? | Then it begins with a sunrise. They sell well. | Then somebody must die in the next one. She has a list.
> yes 0 | - | Peace with the Dunes. In the film it took one minute, and you were very brave.
> no 0 | - | The war goes on. No caravan has come for days, and no salt.
@ envoy dunes | the peace | dunes 5 | dunes -5
`];
COURT_TEXTS.push(...COUNTRY_TEXTS);

// What some of them say before the question, see court/talk.js.
TALK_TEXTS.push(`
special:country:light-isle > I am Nadia of the Isle. Our ship has missed the harbour. | We live on it. It is a country now.
special:country:sailors-isle > It is Nadia of the Isle, from the ship on the sand. | I have counted the guests. Twice.
special:country:wood-snow > (nod) I am Soren of the Snow. I taught the children to ski, at the hotel. | One of them could read the house rules. So he is the king.
special:country:oaks-woods > I am Linden... I come from the Woods. | King Alder has sat on a tree for years there... so that nobody cuts it down.
special:country:deer-woods > (nod) Forgive me... I have run. For once.
special:country:well-dunes > I am Idris of the Dunes. We were making a film when the world ended. | Nobody has said CUT. So my queen is still the queen.
special:country:donkey-dunes > (hop) I bring good news, and a donkey!
special:country:dam-marsh > You are about to say good morning. Good morning. | I am Mirek of the Marsh. We were a bath, with warm mud.
special:country:cake-snow > King Hugo has sent me. He has sent me four times today.
special:country:road-hills > (hop) I am Gavin of the Hills. I carry the bag with the golf sticks. | King Duncan won the last cup. So he is the king!
special:country:salt > Close the door, please. | It is about salt. Nobody looks at salt.
special:country:sheep > (hop) They came to ME, sire. I only stood there.
special:country:drawing > (hop) A secret plan, sire! Only the whole guard knows it.
special:country:pact-hills > (hop) I left my castle outside. I hope that nobody wanted to use the road.
special:country:pact-snow > (hop) I walked here all by myself! He carried me a little.
special:country:pact-woods > This is the first time that I have come down from my tree... | The ground is harder than I remember.
special:country:pact-marsh > You wanted to offer me the good chair, dear. Thank you.
special:country:pact-isle > (hop) What a calm room! We must do something about that.
special:country:pact-dunes > Sit, sit! All good films begin with somebody who sits.
special:country:tension-hills-3 > (cross) I did NOT come to eat. | I have eaten.
special:country:tension-isle-3 > (cross) Dear neighbour. | I have stopped meaning it.
special:country:tension-snow-3 > (cross) Look at me when I am angry!
special:country:tension-marsh-3 > (shake) No, do not get up, dear. You would only sit down again.
special:country:tension-woods-3 > (cross) I have walked fast today... | That is a bad sign.
special:country:tension-dunes-3 > (cross) I shall be brief. | I am never brief.
`);
