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
# special:regular:advisor-chair | gift | m2 | m1
# special:regular:advisor-price | gift | m2 | m1
# special:regular:advisor-lamps | both | g50 m-2 | m3 g-20
# special:regular:advisor-clerks | both | m4 g-30 | g40 m-2
# special:regular:advisor-curtains | both | g50 m-2 | m2 g-20
# special:regular:advisor-bell | both | g40 m-2 | m3 g-20
# special:regular:advisor-statue | both | g60 m-3 | m3 g-20
# special:regular:advisor-line | both | m3 g-20 | g30 m-1
# special:regular:advisor-cushion | both | m4 g-20 | g20 m-1
# special:regular:advisor-doors | both | g50 m-3 | m3 g-20
# special:regular:advisor-fiddler | both | m4 g-30 | g20 m-1
# special:regular:advisor-cake | both | g40 m-2 | m4 b-3

# special:regular:perhaps-midnight | risk | g-30 | -
> yes 1 85% | g60 | The coin came down at midnight: heads! Sixty coins lie on your carpet.
> yes 1 15% | m-1 | The coin came down at midnight and rolled under the door. Nobody has seen it since.
# special:regular:perhaps-brother | risk | g-30 | -
> yes 1 15% | g60 | The coin stood on its edge for an hour. Then it fell for you, and even it was surprised.
> yes 1 85% | m-1 | Tails. The guard was there, and he said a word that he had learned at sea.
# special:regular:perhaps-inn | risk | g-30 | -
> yes 1 85% | g60 | Heads! Madame Perhaps paid at once, in very small coins and one spoon.
> yes 1 15% | m-1 | Tails. Madame Perhaps looked at her coin for a long time, as at a friend who has lied.
# special:regular:perhaps-lost | risk | g-30 | -
> yes 1 15% | g60 | Heads! Madame Perhaps had to sit down. Then she paid you with her last hat.
> yes 1 85% | m-1 | Tails. Your coins left with Madame Perhaps, arm in arm.
# special:regular:perhaps-horse | risk | g-40 | -
> yes 1 15% | g70 | You blew on the coin, and it fell for you. The whole hall wants to blow now.
> yes 1 85% | m-1 | Tails. You had blown on the coin, and now it has a cold as well.
# special:regular:perhaps-supper | ask | b-5 | m-2
> yes 2 | g60 m1 | Under her empty plate Madame Perhaps has left sixty coins, and a note: sure, for once.
# special:regular:perhaps-you | risk | g-40 | -
> yes 1 85% | g70 | Heads again! Madame Perhaps bows to her coin, and then to you.
> yes 1 15% | m-1 | Tails. It happens, said Madame Perhaps, and she looked quite surprised.
# special:regular:perhaps-stone | risk | g-30 | -
> yes 1 85% | g60 | The coin fell into your crown, heads up. The carpet has sixty coins more.
> yes 1 15% | m-1 | The coin fell into the soup. It said tails, and it tasted of leek.
# special:regular:perhaps-fingers | risk | g-30 | -
> yes 1 15% | g60 | Heads, against all reason! Madame Perhaps has asked for a glass of water.
> yes 1 85% | m-1 | Tails. The fingers of Madame Perhaps are warm now. So is her purse.
# special:regular:perhaps-nose | risk | g-30 | -
> yes 1 15% | g60 | Heads! The whole inn is angry now, because it had said no.
> yes 1 85% | m-1 | Tails. The people at the inn have bought a cake, to celebrate their noses.

# special:regular:odo-flour | gift | b14 m2 | m-2
# special:regular:odo-mice | gift | b6 | m-1
# special:regular:odo-wheel | ask | w-4 | m-1
> yes 3 | b10 | The mill has all its teeth again, and Odo has sent you the first ten loaves.

# special:regular:smoulder-respect | ask | w-3 | m-1
> yes 1 | m5 g30 | The baths are warm for the first time since your grandfather. People pay to get in!
# special:regular:smoulder-oven | ask | w-2 | m-1
> yes 2 | b12 | The dragon lies behind the bakery. The bread is ready before the baker is.
# special:regular:smoulder-owls | ask | w-2 | m-1
> yes 3 | m4 | Four small owls live in the dragon's left ear. He walks very slowly, so they can sleep.
# special:regular:smoulder-bed | gift | p3 m3 | m-2
# special:regular:smoulder-washing | ask | b-3 | m-1
> yes 1 | m4 | All the washing of the town dried in one sigh. Some shirts are now for children.
# special:regular:smoulder-toast | ask | b-4 | m-1
> yes 1 | m4 g20 | The whole town had toast at the same moment. Strangers paid to hold the butter.
# special:regular:smoulder-cake | gift | m3 | m-1

# special:regular:bramble-1 | ask | w-6 | m-1
> yes 2 | m2 | One piece of wall stands on the meadow, alone. The cows go to look at it.
# special:regular:bramble-2 | ask | w-6 | m-1
> yes 2 | m2 | Two pieces of wall stand on the meadow. Two people have already met behind it.
# special:regular:bramble-3 | ask | w-6 | m-1
> yes 2 | m2 | The third piece stands. The colonel shouted at the wall for an hour, and it did not move.
# special:regular:bramble-4 | ask | w-6 | m-1
> yes 2 | m2 | The wall has a door now. The colonel went through it eleven times and saluted himself.
# special:regular:bramble-5 | ask | w-6 | m-1
> yes 2 | m4 | The wall is ready. The whole town went to look at it, and nobody could see over it.
# special:regular:bramble-again | ask | w-6 | m-1
> yes 2 | m2 | The hole in the wall is closed. The colonel has given it a small medal.
# special:regular:bramble-parade | ask | b-4 | m-1
> yes 1 | m4 | Both soldiers walked along the wall with a drum. The drum was the better soldier.
# special:regular:bramble-sleeper | gift | m4 | m-2
# special:regular:bramble-moss | ask | w-3 | -
> yes 2 | m3 | The moss is gone. The colonel has kept a little of it in a glass, as a prisoner.
> no 3 | w-6 | The moss has won, and a piece of the wall lay down. It looked very comfortable.
# special:regular:bramble-flag | ask | g-20 | m-1
> yes 1 | m4 | A flag flies on the wall. It shows a hedgehog, for the lion was too difficult.
# special:regular:bramble-goats | both | b6 m-1 | m2 b-1

# special:regular:thimblewick-gutter | ask | w-4 | -
> yes 2 | m1 | The rain runs down where it should. Mrs. Thimblewick opened a window to listen to it.
> no 2 75% | w-9 m-1 | The gutter came down in the night, and it brought the balcony along.
# special:regular:thimblewick-step | trap | w-5 | m1
# special:regular:thimblewick-crack | ask | w-5 | -
> yes 2 | m2 | The kitchen has a new beam. Mr. Thimblewick may use his arms again.
> no 2 75% | b-9 m-1 | The kitchen ceiling is in the soup. Mr. Thimblewick is well, but very white.
# special:regular:thimblewick-moth | trap | g-30 | m1
# special:regular:thimblewick-pipe | ask | g-20 | -
> yes 2 | m2 | The pipe is mended, and Mr. Thimblewick has his thumb back. It is very clean.
> no 2 75% | b-8 w-3 | Mr. Thimblewick scratched his nose, with the wrong thumb. The cellar is now a lake.
# special:regular:thimblewick-holiday | gift | m4 | -
# special:regular:thimblewick-chimney | ask | w-4 | -
> yes 2 | m2 | They took a stork, two hats and a long letter out of the chimney. It draws again.
> no 1 75% | b-6 m-2 | The chimney said hm for the last time. Now everything in the kitchen is black.
# special:regular:thimblewick-paint | trap | g-30 | m1
# special:regular:thimblewick-stairs | ask | w-5 | -
> yes 2 | m2 | The tower has all its stairs. The bell ringer walked up and down, only for joy.
> no 2 75% | g-50 m-1 | The bell ringer has found the place without a stair. The doctor sent you a bill.
# special:regular:thimblewick-clock | trap | g-30 | m1

# special:regular:grizel-wheat | ask | g-30 | m-1
> yes 1 | b13 | The wheat grew in the night. The farmers had to look for their houses in the morning.
# special:regular:grizel-hens | trap | g-30 | m-1
> yes 1 | m-2 b-2 | The hens have laid golden onions. The cook is crying, and the hens are very proud.
# special:regular:grizel-summer | trap | g-30 | m-1
> yes 1 | m-3 | It was so warm in the night that all the candles lay down. So did the guard.
# special:regular:grizel-trees | ask | g-30 | m-1
> yes 1 | w13 | Six dead trees walked to the gate, knocked, and lay down in a tidy pile.
# special:regular:grizel-love | ask | g-30 | m-1
> yes 1 | p3 m2 | Six people said it at last, all at the same moment. There will be three weddings.
# special:regular:grizel-cushion | ask | g-20 | m-1
> yes 2 | b8 m1 | The black cat has a cushion of his own. That night all the milk turned into cream.
# special:regular:grizel-rain | ask | g-30 | m-1
> yes 1 | b12 | It rained on the fields until six o'clock, and stopped at every garden table.
# special:regular:grizel-money | ask | g-30 | m-1
> yes 1 | g70 | Your coins came home in the night, and they had brought friends.
# special:regular:grizel-tired | trap | g-30 | m-1
> yes 1 | m-3 | Nobody was tired, so nobody slept. At four in the morning they painted the bridge.
# special:regular:grizel-carpet | trap | g-30 | m-1
> yes 1 | m-1 g-20 | Your carpet flew twice around the tower. It lives with the neighbours now.

# special:regular:pennyfold-umbrellas | ask | g-30 | m-1
> yes 4 | g50 | The baron came up the stairs with fifty coins, and with a sheep under an umbrella.
# special:regular:pennyfold-fog | ask | g-40 | m-1
> yes 4 | g60 | The fog is sold out! The baron laid sixty coins on the table, and they were a little damp.
# special:regular:pennyfold-boots | ask | w-8 | m-1
> yes 4 | w12 | Every pirate wants a second left boot. The baron has sent you twelve logs, and one boot.
# special:regular:pennyfold-lake | ask | g-40 | m-1
> yes 4 | g60 | The lake on wheels has reached the desert. The baron has paid, to the last coin.
# special:regular:pennyfold-toast | ask | b-6 | m-1
> yes 4 | b9 | Nine loaves came from the baron, all of them baked twice. The idea is spreading.
# special:regular:pennyfold-pockets | ask | g-50 | m-1
> yes 4 | g70 m1 | Pockets! The whole town stands about with its hands in them. The baron has paid you.
# special:regular:pennyfold-back | ask | g-40 | m-1
> yes 4 | g60 | The baron paid on the fourth day, as he always does. He had even polished the coins.
# special:regular:pennyfold-ice | ask | g-40 | m-1
> yes 4 | g60 | The baron has sold ice to the people of the north. They had never seen it with a ribbon.
# special:regular:pennyfold-snails | ask | g-30 | m-1
> yes 4 | g50 | The slow snails have arrived. The money was here two days before them.
# special:regular:pennyfold-apples | ask | w-8 | m-1
> yes 4 | w12 | The wooden apples are a success. Only one man has complained, and he has new teeth.

# special:regular:squeak-crumb | ask | b-1 | -
> yes 2 | m1 | The crumb needed eleven mice, two ropes and a song. It is now in a museum.
> no 2 | b-3 | The mice have found their own crumbs. They were inside of three loaves.
# special:regular:squeak-hole | ask | w-1 | -
> yes 2 | m1 | There is a small door in the east wall. Somebody has put a mat in front of it.
> no 2 | w-3 | The mice have made the hole without you. It goes through three good beams.
# special:regular:squeak-cheese | ask | b-2 | -
> yes 2 | m1 | The queen of the mice is well again. You could hear the cheering, if you lay down.
> no 2 | b-4 | A whole cheese walked out of the kitchen at night. It had forty feet.
# special:regular:squeak-candle | ask | g-5 | -
> yes 2 | m1 | There is light between the boards of the floor. If you look closely, somebody is reading.
> no 2 | g-20 | The mice have taken a lamp. The lamp shop has sent the bill to you.
# special:regular:squeak-wool | ask | g-5 | -
> yes 2 | m1 | A thin red bridge hangs over the kitchen. The cook takes off his hat when he goes under it.
> no 2 | m-2 | Everybody in the castle has a hole in his socks. The mice have a bridge.
# special:regular:squeak-peace | ask | w-2 | -
> yes 2 | m3 | The cat and the mice have made peace. It holds from Monday to Friday.
> no 2 | b-4 | There is no peace, so there was a battle. It was in the flour.
# special:regular:squeak-gold | gift | g70 m1 | m-1
# special:regular:squeak-grain | gift | b13 m1 | m-1
# special:regular:squeak-toes | gift | g50 b5 | m-1
# special:regular:squeak-roof | ask | g-5 | -
> yes 2 | m1 | Your button is a roof now. When it rains, eight mice stand under it and are proud of you.
> no 2 | m-2 | One button is missing on every coat in the castle. It was a windy day for everybody.
# special:regular:squeak-wedding | ask | b-1 | -
> yes 2 | m2 | At the mouse wedding they danced on your sugar. The bride has kept a corner of it.
> no 2 | b-3 | The mice had no present, so they gave the bride your pantry. It is very pretty now.

# special:regular:button-giant | both | b-4 | b3 m-1
> yes 2 | m2 | Sir Button rode out at the gate. The horse came back once, because he had lost his hat.
# special:regular:button-dragon | both | b-4 | b3 m-1
> yes 2 | m2 | Children stand on the wall and wave to a very small cloud of dust. It waves back.
# special:regular:button-sea | both | b-4 | b3 m-1
> yes 2 | m2 | Somebody saw Sir Button at the duck pond. He was asking a duck for the way.
# special:regular:button-princess | both | b-4 | b3 m-1
> yes 2 | m2 | A card has come from Sir Button. It says: I am very near, and she is very tall.
# special:regular:button-fork | both | b-4 | b3 m-1
> yes 2 | m2 | Sir Button has saved a village from a scarecrow. The village is still very polite about it.
# special:regular:button-north | both | b-4 | b3 m-1
> yes 2 | m2 | Sir Button has found the north. It was behind the barn, he writes, and quite tame.
# special:regular:button-tells-goose | ask | b-2 | m-1
> yes 1 | m3 | Sir Button told his story until midnight. By then the giant had three heads and a wife.
# special:regular:button-teapot | gift | g60 m1 | m-2
# special:regular:button-tells-pond | ask | b-2 | m-1
> yes 1 | m3 | The whole court rowed over the floor with spoons. Sir Button shouted: higher waves!
# special:regular:button-bucket | gift | w12 m1 | m-2
# special:regular:button-tells-bush | ask | b-2 | m-1
> yes 1 | m3 | In the story there were now two hundred robbers. The bush had grown, too.
# special:regular:button-sock | gift | g50 b3 | m-2

# special:regular:cat-fish | gift | b6 | m-1
# special:regular:cat-sausage | tempt | b5 | m-1
> yes 1 | b-6 m-2 | The sausage had a string, and at the other end of the string there was a butcher.
# special:regular:cat-key | gift | g50 | m-1
# special:regular:cat-ribbon | tempt | m2 | m-1
> yes 1 | m-4 g-20 | Three geese stood before your bed. It was their ribbon. They did not whisper.
# special:regular:cat-helmet | gift | m3 | m-1
# special:regular:cat-purse | tempt | g40 | m-1
> yes 2 | g-60 m-2 | The purse belonged to the judge. He has written you a letter with nine pages.
# special:regular:cat-kittens | ask | b-3 | m-2
> yes 3 | m5 | Four kittens live under your chair. The king has not moved his feet since Tuesday.
# special:regular:cat-button | gift | g40 | m-1
# special:regular:cat-cheese | gift | b7 | m-1
# special:regular:cat-letter | tempt | g30 | m-1
> yes 1 | m-5 | The letter was a love letter, and it was not for you. Now the whole town knows it.
# special:regular:cat-slipper | tempt | m2 | m-1
> yes 1 | m-3 b-3 | The slipper belongs to the cook. There was no breakfast, only one cold foot in the door.
`);

// One coin is one coin, in a hamlet and in a capital.
EXACT_TEXTS.push(`
# special:regular:odo-coin-1 | ask | g-1 | m-1
> yes 2 | m1 | Odo has looked at his coin all day. In the evening he showed it to a cow.
# special:regular:odo-coin-2 | ask | g-1 | m-1
> yes 2 | m1 | Odo sleeps with one coin in each hand. His mother says that he smiles.
# special:regular:odo-coin-3 | ask | g-1 | m-1
> yes 2 | m1 | A small boy walks through the town and jingles. The dogs walk behind him in a line.
# special:regular:odo-coin-4 | ask | g-1 | m-1
> yes 2 | b2 m1 | Odo has bought a hen with a bad name. She lays every day, and she says so.
# special:regular:odo-coin-5 | ask | g-1 | m-1
> yes 2 | w3 m1 | Odo carries wood for old people now. He takes no money, but he counts the thank-yous.
# special:regular:odo-coin-6 | ask | g-1 | m-1
> yes 2 | b4 m1 | Odo's cart has four wheels now. One of them is square, but it tries.
# special:regular:odo-coin-7 | ask | g-1 | m-1
> yes 2 | m3 | The old mill by the river turned this morning, for the first time in twenty years.
# special:regular:odo-again-small | ask | g-1 | m-1
> yes 2 | m1 | Odo told the whole street that the king had only been thinking. He had known it.
# special:regular:odo-again-tall | ask | g-1 | m-1
> yes 2 | m1 | Odo came home so late that the soup was cold. He said that it was the best soup ever.
# special:regular:odo-again-man | ask | g-1 | m-1
> yes 2 | m2 | Odo has put a bench in front of his door, for people who have to ask for something.
# special:regular:odo-boy | ask | g-1 | m-1
> yes 2 | m3 | Odo gave the small boy a coin. The boy looked at it and said: one!
`);
