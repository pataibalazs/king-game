// What the regulars of court/regulars.js cost and what comes of them. How a row is written stands in court/weights.js.
// The dragon has the same five moods for each of three walls, so his rows are put together here.
{
  const HUNGRY = [
    // mood, what a yes costs, what comes of it
    ['first', 'b-7', ''],
    ['more', 'b-5 g-7', ''],
    ['most', 'b-8 g-6', ''],
    ['no-1', 'b-7', ''],
    ['no-2', 'b-7', ''],
  ];
  const SNEEZES = { open: 'w-5 m-1', half: 'w-2', high: 'w-1 m1' }; // no wall yet, two or more pieces, all five
  // Without a wall the first bread is cheaper than a sneeze. That is how it begins.
  const sortOf = (wall, mood) => (wall === 'open' && !['more', 'most'].includes(mood) ? 'ask' : 'trap');
  COURT_TEXTS.push(Object.entries(SNEEZES).flatMap(([wall, sneeze]) => (
    HUNGRY.map(([mood, price]) => `# special:regular:smoulder-${mood}-${wall} | ${sortOf(wall, mood)} | ${price} | ${sneeze}`)
  )).join('\n'));
}
COURT_TEXTS.push(`
# special:regular:advisor-hello | gift | m2 | m1
> no 0 | g2 | The guard had bet on a yes. He pays Ottoline, and she pays your chest.
# special:regular:advisor-chair | gift | m2 | m1
> no 0 | w1 | The gate can wait, then. Its first plank goes back into the shed.
# special:regular:advisor-price | gift | m2 | m1
> no 0 | b2 | On the back of the list is an old debt. The baker pays it today, in buns.
# special:regular:advisor-lamps | both | g50 m-2 | m3 g-20
# special:regular:advisor-clerks | both | m4 g-30 | g40 m-2
! I have served three kings, sir. The first one hated free days. My clerks ask for one. It costs thirty coins. | |
# special:regular:advisor-curtains | both | g50 m-2 | m2 g-20
# special:regular:advisor-bell | both | g40 m-2 | m3 g-20
# special:regular:advisor-statue | both | g60 m-3 | m3 g-20
# special:regular:advisor-line | both | m3 g-20 | g30 m-1
! There is a line in my ledger that I never read out, sir: one cushion, missing. It costs us twenty coins. Shall I? | |
# special:regular:advisor-cushion | both | m4 g-20 | g20 m-1
# special:regular:advisor-doors | both | g50 m-3 | m3 g-20
# special:regular:advisor-fiddler | both | m4 g-30 | g20 m-1
# special:regular:advisor-cake | both | g40 m-2 | m4 b-3

# special:regular:perhaps-midnight | risk | g-30 | -
> yes 1 85% | g60 | The coin came down at midnight: heads! Sixty coins lie on your carpet.
> yes 1 15% | m-1 | The coin came down at midnight and rolled under the door. Nobody has seen it since.
> no 1 | g-10 | The coin fell for the guard at midnight. He has bought a feather for his helmet, and the bill says: uniform.
# special:regular:perhaps-brother | risk | g-30 | -
> yes 1 15% | g60 | The coin stood on its edge for an hour. Then it fell for you, and even it was surprised.
> yes 1 85% | m-1 | Tails. The guard was there, and he said a word that he had learned at sea.
> no 0 | g10 | She throws it anyway. Tails! The clerks had bet on your no, and they share.
# special:regular:perhaps-inn | risk | g-30 | -
> yes 1 85% | g60 | Heads! Madame Perhaps paid at once, in very small coins and one spoon.
> yes 1 15% | m-1 | Tails. Madame Perhaps looked at her coin for a long time, as at a friend who has lied.
> no 2 | w-3 | The inn without a roof was full all night. In the morning all the guests came to you, to get dry by the fire.
# special:regular:perhaps-lost | risk | g-30 | -
> yes 1 15% | g60 | Heads! Madame Perhaps had to sit down. Then she paid you with her last hat.
> yes 1 85% | m-1 | Tails. Your coins left with Madame Perhaps, arm in arm.
> no 3 | b4 | The mother of Madame Perhaps has written: somebody says no to my girl at last. There was a cake with it.
# special:regular:perhaps-horse | risk | g-40 | -
> yes 1 15% | g70 | You blew on the coin, and it fell for you. The whole hall wants to blow now.
> yes 1 85% | m-1 | Tails. You had blown on the coin, and now it has a cold as well.
> no 2 | w4 | At the inn everybody blew on the coin, and it was tails each time. The losers are chopping your wood now.
# special:regular:perhaps-supper | ask | b-5 | m-2
> yes 2 | g60 m1 | Under her empty plate Madame Perhaps has left sixty coins, and a note: sure, for once.
> no 0 | b-5 | The guard has heard it. His supper goes out by the back door, and then yours.
# special:regular:perhaps-you | risk | g-40 | -
> yes 1 85% | g70 | Heads again! Madame Perhaps bows to her coin, and then to you.
> yes 1 15% | m-1 | Tails. It happens, said Madame Perhaps, and she looked quite surprised.
> no 1 | w-4 | The carpenter took your bet, and it was heads. He is rich until Sunday, so nobody saws your planks.
# special:regular:perhaps-stone | risk | g-30 | -
> yes 1 85% | g60 | The coin fell into your crown, heads up. The carpet has sixty coins more.
> yes 1 15% | m-1 | The coin fell into the soup. It said tails, and it tasted of leek.
> no 0 | b-3 | It is the one in your guest room. She has been there for a week, with breakfast.
# special:regular:perhaps-fingers | risk | g-30 | -
> yes 1 15% | g60 | Heads, against all reason! Madame Perhaps has asked for a glass of water.
> yes 1 85% | m-1 | Tails. The fingers of Madame Perhaps are warm now. So is her purse.
> no 0 | g10 | In the left one she finds your silver spoon. She is as surprised as anybody.
# special:regular:perhaps-nose | risk | g-30 | -
> yes 1 15% | g60 | Heads! The whole inn is angry now, because it had said no.
> yes 1 85% | m-1 | Tails. The people at the inn have bought a cake, to celebrate their noses.
> no 0 | b4 | Down at the inn they hear of it, and they are proud. A ham comes up, for the family.

# special:regular:odo-flour | gift | b14 m2 | m-2
> no 2 | w-3 | It rained on the seven sacks at your gate. The gate stuck fast in the dough, and one board has stayed in it.
# special:regular:odo-mice | gift | b6 | m-1
> no 2 | b-3 | The mice liked their flour party at the mill so much that they gave another one. It was in your pantry.
# special:regular:odo-wheel | ask | w-4 | m-1
> yes 3 | b10 | The mill has all its teeth again, and Odo has sent you the first ten loaves.
> no 3 | b-6 | Odo's mill wheel turns with two teeth less. It jumps over every ninth sack, and that one is always yours.

# special:regular:smoulder-respect | ask | w-3 | m-1
! Little king. Three noes. I have thought about it. You are not afraid. May I warm your baths, with three logs? | |
> yes 1 | m5 g30 | The baths are warm for the first time since your grandfather. People pay to get in!
> no 2 | g-14 | The baths were so cold that the bath master has gone home. He took his wages with him, and the only sponge.
# special:regular:smoulder-oven | ask | w-2 | m-1
! Little king. Your baker is cold in the morning. For two logs I could lie next to his oven. I AM an oven. | |
> yes 2 | b12 | The dragon lies behind the bakery. The bread is ready before the baker is.
> no 1 | b-5 | The baker had cold fingers again this morning. The dough took one look at them and did not get up.
# special:regular:smoulder-owls | ask | w-2 | m-1
! Little king. Something moves in my left ear. It is a family of owls. May they stay? They need a shelf of two planks. | |
> yes 3 | m4 | Four small owls live in the dragon's left ear. He walks very slowly, so they can sleep.
> no 0 | b4 | They fly into your barn, and the mice leave it by the other door.
# special:regular:smoulder-bed | gift | p3 m3 | m-2
> no 2 | w-4 | The dragon turned over in his sleep, next to the wall. A piece of the wall turned over with him.
# special:regular:smoulder-washing | ask | b-3 | m-1
> yes 1 | m4 | All the washing of the town dried in one sigh. Some shirts are now for children.
> no 0 | g-10 | The whole street comes in wet shirts and sneezes. You pay for the onion tea.
# special:regular:smoulder-toast | ask | b-4 | m-1
> yes 1 | m4 g20 | The whole town had toast at the same moment. Strangers paid to hold the butter.
> no 0 | g-10 | The man with the butter was ready, too. He leaves you the bill, and takes the butter.
# special:regular:smoulder-cake | gift | m3 | m-1
> no 1 | g-10 | The song of the dragon has cracked two windows. The oldest woman says that it was worth it. So does the bill.

# special:regular:bramble-1 | ask | w-6 | m-1
> yes 2 | m2 | One piece of wall stands on the meadow, alone. The cows go to look at it.
> no 0 | w-2 | He draws it on your big table, with a nail. The table needs a new top now.
# special:regular:bramble-2 | ask | w-6 | m-1
> yes 2 | m2 | Two pieces of wall stand on the meadow. Two people have already met behind it.
> no 0 | b3 | So he gives his one wall a roof. By the evening some goats live there and pay in milk.
# special:regular:bramble-3 | ask | w-6 | m-1
> yes 2 | m2 | The third piece stands. The colonel shouted at the wall for an hour, and it did not move.
> no 0 | b-5 | The horse goes and hides in your pantry. He hides there with his mouth open.
# special:regular:bramble-4 | ask | w-6 | m-1
> yes 2 | m2 | The wall has a door now. The colonel went through it eleven times and saluted himself.
> no 0 | b-4 | The cook throws too far, all evening. The sheep behind the wall are very grateful.
# special:regular:bramble-5 | ask | w-6 | m-1
> yes 2 | m4 | The wall is ready. The whole town went to look at it, and nobody could see over it.
> no 0 | g12 | He stands in it and asks for a toll. People pay, because he shouts so nicely.
# special:regular:bramble-again | ask | w-6 | m-1
> yes 2 | m2 | The hole in the wall is closed. The colonel has given it a small medal.
> no 0 | w-4 | It is cold in the hole. In the evening he burns the chair, and salutes it.
# special:regular:bramble-parade | ask | b-4 | m-1
> yes 1 | m4 | Both soldiers walked along the wall with a drum. The drum was the better soldier.
> no 0 | b4 | They say boom so well that robbers behind the hill run off, without their lunch.
# special:regular:bramble-sleeper | gift | m4 | m-2
> no 1 | b-3 | The colonel let himself out after an hour, for good behaviour. He had eaten for two: guard and prisoner.
# special:regular:bramble-moss | ask | w-3 | -
> yes 2 | m3 | The moss is gone. The colonel has kept a little of it in a glass, as a prisoner.
> no 3 | w-6 | The moss has won, and a piece of the wall lay down. It looked very comfortable.
# special:regular:bramble-flag | ask | g-20 | m-1
> yes 1 | m4 | A flag flies on the wall. It shows a hedgehog, for the lion was too difficult.
> no 2 | g12 | Travellers saw the colonel's shirt on the wall and took us for a laundry. They pay well for clean socks.
# special:regular:bramble-goats | both | b6 m-1 | m2 b-1

# special:regular:thimblewick-gutter | ask | w-4 | -
> yes 2 | m1 | The rain runs down where it should. Mrs. Thimblewick opened a window to listen to it.
> no 2 75% | w-9 m-1 | The gutter came down in the night, and it brought the balcony along.
# special:regular:thimblewick-step | trap | w-5 | m1
> no 2 | g18 | A thief came up the stairs at night. The third step squeaked. He said sorry, and left without his sack.
# special:regular:thimblewick-crack | ask | w-5 | -
> yes 2 | m2 | The kitchen has a new beam. Mr. Thimblewick may use his arms again.
> no 2 75% | b-9 m-1 | The kitchen ceiling is in the soup. Mr. Thimblewick is well, but very white.
# special:regular:thimblewick-moth | trap | g-30 | m1
> no 3 | g15 | A learned man has come to see the old moth in the blue curtain. He paid, and he whispered the whole time.
# special:regular:thimblewick-pipe | ask | g-20 | -
> yes 2 | m2 | The pipe is mended, and Mr. Thimblewick has his thumb back. It is very clean.
> no 2 75% | b-8 w-3 | Mr. Thimblewick scratched his nose, with the wrong thumb. The cellar is now a lake.
# special:regular:thimblewick-holiday | gift | m4 | -
> no 0 | b-2 | He holds on, and hums. His wife feeds him from your pot, with a very long spoon.
# special:regular:thimblewick-chimney | ask | w-4 | -
> yes 2 | m2 | They took a stork, two hats and a long letter out of the chimney. It draws again.
> no 1 75% | b-6 m-2 | The chimney said hm for the last time. Now everything in the kitchen is black.
# special:regular:thimblewick-paint | trap | g-30 | m1
> no 2 | g16 | A painter pays by the spoon for the old green on your back door. New green, he says, tells lies.
# special:regular:thimblewick-stairs | ask | w-5 | -
> yes 2 | m2 | The tower has all its stairs. The bell ringer walked up and down, only for joy.
> no 2 75% | g-50 m-1 | The bell ringer has found the place without a stair. The doctor sent you a bill.
# special:regular:thimblewick-clock | trap | g-30 | m1
> no 0 | b5 | The clock is still late, so the bread stays in longer. It has never been so good.

# special:regular:grizel-wheat | ask | g-30 | m-1
> yes 1 | b13 | The wheat grew in the night. The farmers had to look for their houses in the morning.
> no 3 | b-5 | The wheat is so short that the farmers cut it on their knees. One of them fell asleep down there.
# special:regular:grizel-hens | trap | g-30 | m-1
> yes 1 | m-2 b-2 | The hens have laid golden onions. The cook is crying, and the hens are very proud.
> no 0 | b5 | The hens have heard it. They are so relieved that they lay all afternoon.
# special:regular:grizel-summer | trap | g-30 | m-1
> yes 1 | m-3 | It was so warm in the night that all the candles lay down. So did the guard.
> no 0 | g16 | The hatter has listened at the door. He pays his old taxes, out of pure joy.
# special:regular:grizel-trees | ask | g-30 | m-1
> yes 1 | w13 | Six dead trees walked to the gate, knocked, and lay down in a tidy pile.
> no 0 | w-5 | Your woodcutters have heard it, and now they want to stay in bed as well.
# special:regular:grizel-love | ask | g-30 | m-1
> yes 1 | p3 m2 | Six people said it at last, all at the same moment. There will be three weddings.
> no 3 | p-1 | One of the silent lovers has gone to sea. The sea sighs, too, he says, but at least it begins.
# special:regular:grizel-cushion | ask | g-20 | m-1
> yes 2 | b8 m1 | The black cat has a cushion of his own. That night all the milk turned into cream.
> no 0 | b-4 | By the evening all the milk is sour. There is a small paw mark on it.
# special:regular:grizel-rain | ask | g-30 | m-1
> yes 1 | b12 | It rained on the fields until six o'clock, and stopped at every garden table.
> no 2 | b-5 | It rained on the hats, the road and a wedding, and not on the fields. The cabbages looked up all day.
# special:regular:grizel-money | ask | g-30 | m-1
> yes 1 | g70 | Your coins came home in the night, and they had brought friends.
> no 2 | g-15 | Some of your lonely coins left the chest at night, to look for company. Very small tracks lead to the inn.
# special:regular:grizel-tired | trap | g-30 | m-1
> yes 1 | m-3 | Nobody was tired, so nobody slept. At four in the morning they painted the bridge.
> no 1 | w5 | Everybody was tired last night, so everybody slept. It is an old trick, and the woodcutters swear by it.
# special:regular:grizel-carpet | trap | g-30 | m-1
> yes 1 | m-1 g-20 | Your carpet flew twice around the tower. It lives with the neighbours now.
> no 0 | g15 | You lift one corner to look for wings. There lies the small change of last winter.

# special:regular:pennyfold-umbrellas | ask | g-30 | m-1
> yes 4 | g50 | The baron came up the stairs with fifty coins, and with a sheep under an umbrella.
> no 3 | g14 | It rained, and the sheep had no umbrellas. Wool was never so clean, and the weavers pay more for it.
# special:regular:pennyfold-fog | ask | g-40 | m-1
> yes 4 | g60 | The fog is sold out! The baron laid sixty coins on the table, and they were a little damp.
> no 2 | g-16 | The fog lies about in the valley, for nothing. The rent man walked into it, and he came out at the neighbours.
# special:regular:pennyfold-boots | ask | w-8 | m-1
> yes 4 | w12 | Every pirate wants a second left boot. The baron has sent you twelve logs, and one boot.
> no 0 | g-14 | The shop opens in the next town. All the pirates drink their beer there now.
# special:regular:pennyfold-lake | ask | g-40 | m-1
> yes 4 | g60 | The lake on wheels has reached the desert. The baron has paid, to the last coin.
> no 0 | b-4 | He tells the whole kitchen about her. The soup burns, and nobody minds.
# special:regular:pennyfold-toast | ask | b-6 | m-1
> yes 4 | b9 | Nine loaves came from the baron, all of them baked twice. The idea is spreading.
> no 0 | b-4 | The baker has listened at the door. He tries it at once, and forgets to take it out.
# special:regular:pennyfold-pockets | ask | g-50 | m-1
> yes 4 | g70 m1 | Pockets! The whole town stands about with its hands in them. The baron has paid you.
> no 0 | g-14 | On the stairs he drops it all. Somebody steps on a plum, and then on your lamp.
# special:regular:pennyfold-back | ask | g-40 | m-1
> yes 4 | g60 | The baron paid on the fourth day, as he always does. He had even polished the coins.
> no 3 | g14 | The baron has made his neighbours rich again. They come to our market now, and do not count their change.
# special:regular:pennyfold-ice | ask | g-40 | m-1
> yes 4 | g60 | The baron has sold ice to the people of the north. They had never seen it with a ribbon.
> no 0 | w-4 | He drinks the great idea by your fire. He gets so cold that you have to heat twice.
# special:regular:pennyfold-snails | ask | g-30 | m-1
> yes 4 | g50 | The slow snails have arrived. The money was here two days before them.
> no 4 | b-5 | The slow snails have not heard the news yet. They are in your lettuce, and they are very thorough.
# special:regular:pennyfold-apples | ask | w-8 | m-1
> yes 4 | w12 | The wooden apples are a success. Only one man has complained, and he has new teeth.
> no 0 | b3 | In his anger he leaves a basket of soft ones behind. The cook calls it jam.

# special:regular:squeak-crumb | ask | b-1 | -
> yes 2 | m1 | The crumb needed eleven mice, two ropes and a song. It is now in a museum.
> no 2 | b-3 | The mice have found their own crumbs. They were inside of three loaves.
# special:regular:squeak-hole | ask | w-1 | -
! Big king! The Mice ask for a door in the east wall. So high. No, lower. Lower. Too low! One plank is enough. | |
> yes 2 | m1 | There is a small door in the east wall. Somebody has put a mat in front of it.
> no 2 | w-3 | The mice have made the hole without you. It goes through three good beams.
# special:regular:squeak-cheese | ask | b-2 | -
> yes 2 | m1 | The queen of the mice is well again. You could hear the cheering, if you lay down.
> no 2 | b-4 | A whole cheese walked out of the kitchen at night. It had forty feet.
# special:regular:squeak-candle | ask | g-5 | -
! Big king! There is no sun under the floor. The Mice ask for the end of one candle. It costs five coins. | |
> yes 2 | m1 | There is light between the boards of the floor. If you look closely, somebody is reading.
> no 2 | g-20 | The mice have taken a lamp. The lamp shop has sent the bill to you.
# special:regular:squeak-wool | ask | g-5 | -
! Big king! The Mice build a bridge over the kitchen. A ball of wool for five coins, please, and nobody looks up. | |
> yes 2 | m1 | A thin red bridge hangs over the kitchen. The cook takes off his hat when he goes under it.
> no 2 | g-6 m-2 | Everybody in the castle has a hole in his socks. The mice have a bridge.
# special:regular:squeak-peace | ask | w-2 | -
! Big king! The cat and the Mice want to talk about peace. Two planks for a table, please! A small one, but very long! | |
> yes 2 | m3 | The cat and the mice have made peace. It holds from Monday to Friday.
> no 2 | b-4 | There is no peace, so there was a battle. It was in the flour.
# special:regular:squeak-gold | gift | g70 m1 | m-1
> no 0 | b-3 | The mice roll it home again. It is a long way, and it goes through your pantry.
# special:regular:squeak-grain | gift | b13 m1 | m-1
> no 2 | b4 | The neighbours found small footprints in their grain. They have sent you a sack, for such honest mice.
# special:regular:squeak-toes | gift | g50 b5 | m-1
> no 0 | b-2 | He counts them back on your cheese, without shoes. He needs all the holes.
# special:regular:squeak-roof | ask | g-5 | -
! Big king! The highest tower of the Mice needs a roof. We ask for one button. A flat one, for five coins. | |
> yes 2 | m1 | Your button is a roof now. When it rains, eight mice stand under it and are proud of you.
> no 2 | g-7 m-2 | One button is missing on every coat in the castle. It was a windy day for everybody.
# special:regular:squeak-wedding | ask | b-1 | -
! Big king! There is a wedding under the stairs. We ask for a piece of sugar as big as a loaf. She is a sweet bride. | |
> yes 2 | m2 | At the mouse wedding they danced on your sugar. The bride has kept a corner of it.
> no 2 | b-3 | The mice had no present, so they gave the bride your pantry. It is very pretty now.

# special:regular:button-giant | both | b-4 | b3 m-1
> yes 2 | m2 | Sir Button rode out at the gate. The horse came back once, because he had lost his hat.
> no 0 | - | The mice see a knight and surrender. They give back everything, even the crusts.
# special:regular:button-dragon | both | b-4 | b3 m-1
> yes 2 | m2 | Children stand on the wall and wave to a very small cloud of dust. It waves back.
> no 0 | - | With a knight before the sausages, the guards have to eat at home.
# special:regular:button-sea | both | b-4 | b3 m-1
> yes 2 | m2 | Somebody saw Sir Button at the duck pond. He was asking a duck for the way.
> no 0 | - | He had packed a lot of bread for the crossing. It goes back on the shelf.
# special:regular:button-princess | both | b-4 | b3 m-1
> yes 2 | m2 | A card has come from Sir Button. It says: I am very near, and she is very tall.
> no 0 | - | Nobody dares to steal there now. He reads his love letters aloud to the cheese.
# special:regular:button-fork | both | b-4 | b3 m-1
> yes 2 | m2 | Sir Button has saved a village from a scarecrow. The village is still very polite about it.
> no 0 | - | The fork finds old buns behind the shelf. They are hard, but they are many.
# special:regular:button-north | both | b-4 | b3 m-1
> yes 2 | m2 | Sir Button has found the north. It was behind the barn, he writes, and quite tame.
> no 0 | - | He does not find the north there. But he finds a forgotten cake.
# special:regular:button-tells-goose | ask | b-2 | m-1
> yes 1 | m3 | Sir Button told his story until midnight. By then the giant had three heads and a wife.
> no 0 | b-4 | So he tells it to the shelves in the pantry. They get lighter with every hour.
# special:regular:button-teapot | gift | g60 m1 | m-2
> no 2 | g15 | The horse of Sir Button did not like the teapot and kicked it. Some of the gold flew over your wall.
# special:regular:button-tells-pond | ask | b-2 | m-1
> yes 1 | m3 | The whole court rowed over the floor with spoons. Sir Button shouted: higher waves!
> no 0 | g-10 | The boots leak while they listen. Your carpet shows the sea now, with waves.
# special:regular:button-bucket | gift | w12 m1 | m-2
> no 2 | w3 | Sir Button still carries the wood back to the princess. He falls at your gate every day, and some stays there.
# special:regular:button-tells-bush | ask | b-2 | m-1
> yes 1 | m3 | In the story there were now two hundred robbers. The bush had grown, too.
> no 0 | b-4 | So he arrests the bush. It sits in the dungeon now, and gets soup at noon.
# special:regular:button-sock | gift | g50 b3 | m-2
> no 2 | g10 | The jingling sock of Sir Button has a hole. One can follow him through the castle now, and pick up coins.

# special:regular:cat-fish | gift | b6 | m-1
> no 0 | g-8 | The guard finds the clean bone, with his boot. Then he finds the vase.
# special:regular:cat-sausage | tempt | b5 | m-1
> yes 1 | b-6 m-2 | The sausage had a string, and at the other end of the string there was a butcher.
> no 1 | b5 | The butcher has found his sausage, at the other end of the string. You had not touched it, so he sent a ham.
# special:regular:cat-key | gift | g50 | m-1
> no 2 | g-10 | The clerks fall over the key under the carpet, one by one. The rent man saw it, and went home with the rent.
# special:regular:cat-ribbon | tempt | m2 | m-1
> yes 1 | m-4 g-20 | Three geese stood before your bed. It was their ribbon. They did not whisper.
> no 0 | b5 | Three geese come for it. He gives it back with a bow, and they pay him in eggs.
# special:regular:cat-helmet | gift | m3 | m-1
> no 0 | w-2 | The guard says that his head is cold now. He does his duty at the stove.
# special:regular:cat-purse | tempt | g40 | m-1
> yes 2 | g-60 m-2 | The purse belonged to the judge. He has written you a letter with nine pages.
> no 2 | g18 | The purse of the judge has come home, a little wet. In his joy he has paid an old fine of his own.
# special:regular:cat-kittens | ask | b-3 | m-2
! ... (The cat has brought four kittens. It looks at them, at your cushion, and at the three loaves on your table.) | |
> yes 3 | m5 | Four kittens live under your chair. The king has not moved his feet since Tuesday.
> no 2 | b-5 | The cat has moved to the barn with its kittens. The mice in the pantry knew it before you did.
# special:regular:cat-button | gift | g40 | m-1
> no 1 | g-10 | Something gold rolled about under the king's bed all night. He was so tired that he paid one bill twice.
# special:regular:cat-cheese | gift | b7 | m-1
> no 0 | w-3 | It stands in the door until it is soft. They get it out with a saw.
# special:regular:cat-letter | tempt | g30 | m-1
> yes 1 | m-5 | The letter was a love letter, and it was not for you. Now the whole town knows it.
> no 2 | b5 | The bitten love letter has reached the right door after all. They are engaged, and you got some of the cake.
# special:regular:cat-slipper | tempt | m2 | m-1
> yes 1 | m-3 b-3 | The slipper belongs to the cook. There was no breakfast, only one cold foot in the door.
> no 0 | b4 | The cook finds it at the judge's door. The judge gets no lunch, and you get his.
`);

// One coin is one coin, in a hamlet and in a capital.
EXACT_TEXTS.push(`
# special:regular:odo-coin-1 | ask | g-1 | m-1
> yes 2 | m1 | Odo has looked at his coin all day. In the evening he showed it to a cow.
> no 0 | b-1 | He did. The cook thinks so, too, and a bun from your plate goes home with him.
# special:regular:odo-coin-2 | ask | g-1 | m-1
> yes 2 | m1 | Odo sleeps with one coin in each hand. His mother says that he smiles.
> no 1 | g-3 | Odo sat beside his one coin all night, so that it was not alone. A guard sat with them, and wants to be paid.
# special:regular:odo-coin-3 | ask | g-1 | m-1
> yes 2 | m1 | A small boy walks through the town and jingles. The dogs walk behind him in a line.
> no 0 | b-2 | He jumps and sings: jing. The dogs sing along, and the baker burns the rolls.
# special:regular:odo-coin-4 | ask | g-1 | m-1
> yes 2 | b2 m1 | Odo has bought a hen with a bad name. She lays every day, and she says so.
> no 0 | w-2 | They get warm in the guard house. The wood there lasts only until noon.
# special:regular:odo-coin-5 | ask | g-1 | m-1
> yes 2 | w3 m1 | Odo carries wood for old people now. He takes no money, but he counts the thank-yous.
> no 0 | g-3 | He holds on to it a little too well. The carpet has a yellow corner now.
# special:regular:odo-coin-6 | ask | g-1 | m-1
> yes 2 | b4 m1 | Odo's cart has four wheels now. One of them is square, but it tries.
> no 1 | w-3 | Odo drives on three wheels, and leans to the left. He has met your fence twice, always on the right.
# special:regular:odo-coin-7 | ask | g-1 | m-1
> yes 2 | m3 | The old mill by the river turned this morning, for the first time in twenty years.
> no 3 | b4 | Odo sits by the old mill, so that it is not bored. He fishes there, and your kitchen gets what is too heavy.
# special:regular:odo-again-small | ask | g-1 | m-1
> yes 2 | m1 | Odo told the whole street that the king had only been thinking. He had known it.
> no 0 | b-2 | The guard cannot bear it. He gives him his lunch, and at noon he eats yours.
# special:regular:odo-again-tall | ask | g-1 | m-1
> yes 2 | m1 | Odo came home so late that the soup was cold. He said that it was the best soup ever.
> no 0 | w-1 | The feet stand in the open door for a while. All the warm air walks out past them.
# special:regular:odo-again-man | ask | g-1 | m-1
> yes 2 | m2 | Odo has put a bench in front of his door, for people who have to ask for something.
> no 2 | g10 | Odo has told the market how well you say no. Two traders paid their old debts at once, to be safe.
# special:regular:odo-boy | ask | g-1 | m-1
> yes 2 | m3 | Odo gave the small boy a coin. The boy looked at it and said: one!
> no 3 | b-2 | Odo has given the small boy his own coin. The mill stood still for an hour, because both of them looked at it.
`);
