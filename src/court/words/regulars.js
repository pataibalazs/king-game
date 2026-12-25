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
! Your work is easy. People ask you for something. You say yes or no. Do you understand? |  |
> no 0 | g2 | The guard had bet on a yes. He pays Ottoline, and she gives it to you.
# special:regular:advisor-chair | gift | m2 | m1
! The seventh chair is empty. To get it, our small hamlet must become a capital. Do you want that chair? | Good. Then we begin small. We are good at small. | You think first. I write down: he wants it, but he is polite.
> no 0 | w1 | Ottoline had a plank ready for your new town. She puts it back into the shed.
# special:regular:advisor-price | gift | m2 | m1
! Nobody will tell you that price. So listen well to what people say. Are you ready? | Listen to the words first, sir. Then look at the face. | Good. Careful kings last longer.
> no 0 | b2 | Ottoline found an old debt in her papers. The baker pays it today, in buns.
# special:regular:advisor-lamps | both | g50 m-2 | m3 g-20
! Without lamps we save gold. But people will bump into each other. Shall I put the lamps out? | Dark, then. A tip, sir: a lady has a coin. Look closely at the coin. | Light, then. A tip, sir: a lady has a coin. Look closely at the coin.
# special:regular:advisor-clerks | both | m4 g-30 | g40 m-2
! My clerks want a day without work. That costs you some gold. May they have a free day? | They have run already. A tip, sir: feed a dragon, and he comes back sooner. | They sit down again. A tip, sir: feed a dragon, and he comes back sooner.
# special:regular:advisor-curtains | both | g50 m-2 | m2 g-20
! The second king ran away on them, out of the window. A trader pays gold for them. Shall I sell them? | Sold. A tip, sir: the man in the fur coat is honest. I checked twice. | I have them washed. A tip, sir: the man in the fur coat always pays.
> yes 0 | - | The curtains are gone. The sun comes in now without asking.
> no 0 | - | The curtains are washed. They are blue! Everybody had thought that they were grey.
# special:regular:advisor-bell | both | g40 m-2 | m3 g-20
! The town bell rings at five. People work more and we get gold. But they are angry with you. Shall it ring on? | Ding. A tip, sir: do not listen to the witch. Watch the cat on her hat. | No bell, then. A tip, sir: when the witch comes, watch the cat on her hat.
> no 0 | - | The town slept until eight. Everybody had a red cheek from the pillow.
# special:regular:advisor-statue | both | g60 m-3 | m3 g-20
! It is the third king, in bronze. Children play on it. We could sell the bronze for gold. Shall we melt it? | Melted. A tip, sir: Mrs. Thimblewick says it is nothing? Then buy a bucket. | It stays. A tip, sir: Mrs. Thimblewick says it is nothing? Then I worry.
> yes 0 | - | The third king is now a lot of door handles. Everybody shakes his hand.
> no 0 | - | Nine children sit on the third king. People like him much more now.
# special:regular:advisor-line | both | m3 g-20 | g30 m-1
! One line in my book is about a lost cushion. The truth will cost a little gold. Shall I read it out? | It was I, sir. I took the cushion. Now you know my only secret. | Thank you, sir. I have kept this secret for thirty years. I am used to it.
> yes 0 | - | Ottoline read out the line. Then she needed a glass of water.
> no 0 | - | Ottoline did not read out the line. She closed the book very softly.
# special:regular:advisor-cushion | both | m4 g-20 | g20 m-1
! It is from the seventh chair. I hid it from bad kings. A new cover costs a little gold. Shall I mend it? | Then it is yours, sir. One day you will sit on it. | Then it stays old, like me. I keep it safe for you.
> yes 0 | - | The cushion has a new cover. Ottoline has sewn one word on it: soon.
# special:regular:advisor-doors | both | g50 m-3 | m3 g-20
! Every house could pay you a small tax for its door. The people will be angry. Shall I take the tax? | I have sent a man with thick skin, sir. And with a hard hat. | Then I burn the letters, sir. They were good letters.
> yes 0 | - | Every door paid its tax. Two doors pretended to be windows.
# special:regular:advisor-fiddler | both | m4 g-30 | g20 m-1
! The fiddler will play for the whole town, if we pay him some gold. Shall there be music? |  | Quiet, then. We keep the gold. My foot is sad.
> yes 0 | - | The fiddler played until dark. Even the guard danced, when nobody looked.
> no 0 | - | It was so quiet in the square that a pigeon said sorry.
# special:regular:advisor-cake | both | g40 m-2 | m4 b-3
! There is cake left from the feast. We can sell it, or give it to the people. Shall I sell it? | Sold, sir. I have kept the crumbs. For the books. | Everybody gets a piece, then. The kitchen will need some more bread, sir.
> yes 0 | - | The cake is sold. One piece had a tooth in it. The buyer said nothing.
> no 0 | - | Cake for everybody! The people sang about you, with their mouths full.

# special:regular:perhaps-midnight | risk | g-30 | -
! Put some gold on the carpet, my dear king. My coin decides at midnight: double or nothing. Do you bet? | Up it goes! It will come down at midnight. | No? Then I play with the guard. He has such a nice helmet.
> yes 1 85% | g60 | You bet with Madame Perhaps at midnight. The coin was good to you! You got double your gold.
> yes 1 15% | m-1 | You bet with Madame Perhaps at midnight. The coin rolled under the door. Your gold is gone.
> no 1 | g-10 | You did not bet with Madame Perhaps. The guard did, and won. You paid for his new feather.
# special:regular:perhaps-brother | risk | g-30 | -
! My brother sells magic beans. I only throw a coin. Some of your gold, double or nothing. Do you bet? |  |
> yes 1 15% | g60 | You bet with Madame Perhaps. The coin stood still for a long time. Then it fell for you. You won!
> yes 1 85% | m-1 | You bet with Madame Perhaps. The coin fell on the wrong side. You lost, and the guard was cross.
> no 0 | g10 | She threw the coin anyway. Tails! Your clerks bet on that, and share with you.
# special:regular:perhaps-inn | risk | g-30 | -
! The inn has no roof, but I see the stars! Let us play. Some of your gold, double or nothing. Do you bet? | Up it goes! If it stays up there, we have a new star. | Then I go back to my inn. It has eleven beds, and all of them are wet.
> yes 1 85% | g60 | You bet with Madame Perhaps and won! She paid at once, in very small coins and one spoon.
> yes 1 15% | m-1 | You bet with Madame Perhaps and lost your gold. She was surprised. She looked at her coin for a long time.
> no 2 | w-3 | You did not bet with Madame Perhaps. The guests of her wet inn came to dry at your fire.
# special:regular:perhaps-lost | risk | g-30 | -
! But luck must come back one day, my dear king! Some of your gold, double or nothing. Do you bet? | How brave! Even I would think about it. | You look like my mother when you say no.
> yes 1 15% | g60 | You bet with Madame Perhaps and won! She had to sit down. She paid you with her last gold.
> yes 1 85% | m-1 | You bet with Madame Perhaps and lost. Her luck came back, and she left with your gold.
> no 3 | b4 | You did not bet with Madame Perhaps. Her mother is so happy that she sent you a cake.
# special:regular:perhaps-horse | risk | g-40 | -
! You may blow on it for luck, my dear king. Some of your gold, double or nothing. Do you bet? | Not so hard, my dear king! It is not hot soup. | Then keep your breath. You may need it.
> yes 1 15% | g70 | You blew on Madame Perhaps's coin and won! Now everybody in the hall wants to blow on it.
> yes 1 85% | m-1 | You blew on Madame Perhaps's coin, but you lost. Your gold is gone, and the coin is wet.
> no 2 | w4 | You did not bet with Madame Perhaps. Others did, and lost. Now they chop your wood.
# special:regular:perhaps-supper | ask | b-5 | m-2
! No game today. My purse is empty, and I am hungry. May I have some supper? | Soup! How restful. I always know how it ends. | Of course. I would not have bet on it.
> yes 2 | g60 m1 | You gave Madame Perhaps supper. Under her plate she left sixty coins, and a thank you.
> no 0 | b-5 | The guard gave her his supper at the back door. Then he ate yours.
# special:regular:perhaps-you | risk | g-40 | -
! Perhaps it is a good day. Some of your gold, double or nothing. Do you bet? |  |
> yes 1 85% | g70 | You bet with Madame Perhaps and won again! She bowed to her coin, and then to you.
> yes 1 15% | m-1 | You bet with Madame Perhaps and lost. "It happens", she said. She looked quite surprised.
> no 1 | w-4 | You did not bet with Madame Perhaps. The carpenter did, and won. Now he does not work.
# special:regular:perhaps-stone | risk | g-30 | -
! Let us both wake up rich! Some of your gold, double or nothing. Do you bet? | There it goes! Hold your crown under it, if you like. |
> yes 1 85% | g60 | You bet with Madame Perhaps. The coin fell into your crown, on the right side. You won!
> yes 1 15% | m-1 | You bet with Madame Perhaps. The coin fell into the soup, on the wrong side. You lost your gold.
> no 0 | b-3 | She slept in your guest room. She has been there for a week, with breakfast.
# special:regular:perhaps-fingers | risk | g-30 | -
! My fingers are cold, and a game warms them. Some of your gold, double or nothing. Do you bet? | Oh, that is better already! My fingers are warm. | Then I put them in my pockets. There is a lot of room in there.
> yes 1 15% | g60 | You bet with Madame Perhaps and won! She could not believe it. She asked for a glass of water.
> yes 1 85% | m-1 | You bet with Madame Perhaps and lost. Her fingers are warm now, and her purse is full.
> no 0 | g10 | In her pocket she finds your silver spoon. She gives it back, very surprised.
# special:regular:perhaps-nose | risk | g-30 | -
! But you are braver than they are, my dear king! Some of your gold, double or nothing. Do you bet? | I knew it! What a brave king! | You are just like the people at the inn. Are you a family?
> yes 1 15% | g60 | You bet with Madame Perhaps and won! The people at the inn had said no to her. Now they are cross.
> yes 1 85% | m-1 | You bet with Madame Perhaps and lost. The people at the inn had said no. They bought a cake!
> no 0 | b4 | The people at the inn hear that you said no, too. They send you a ham.

# special:regular:odo-flour | gift | b14 m2 | m-2
! Now I give something back. It is the first flour from my mill. Will you take it? | One, two, three... No. Today you count, Your Majesty. | Then I leave it at your gate. I am good at coming back.
> no 2 | w-3 | You did not take Odo's flour. It rained on the sacks, and the gate stuck in the dough.
> yes 0 | - | Odo brought more flour than seven coins can buy. The kitchen bakes all day.
> no 0 | - | Seven sacks of flour stand at the gate. On each of them is a number.
# special:regular:odo-mice | gift | b6 | m-1
! My mill works so well that I have too much flour. The mice want it. Will you take some first? | Good. I tell the mice that you were faster. | Then the mice will have a party.
> no 2 | b-3 | You did not take Odo's flour. The mice had a party with it. The next one was in your pantry.
# special:regular:odo-wheel | ask | w-4 | m-1
! Two teeth of the wheel are broken. I need some wood, and I pay in bread. Will you give me the wood? | Thank you! It will turn again by Friday. | Then it turns slowly. It has to eat soup, without teeth.
> yes 3 | b10 | You gave Odo wood for his mill wheel. It turns again, and he has sent you ten loaves.
> no 3 | b-6 | You gave Odo no wood for his mill wheel. It loses some flour now, and it is always yours.

# special:regular:smoulder-respect | ask | w-3 | m-1
! So I will not sneeze any more. I can warm your baths with my breath. May I have a little wood for it? | I will only breathe. I have talked to my nose. | Another no! What a king. I will come back with a new idea.
> yes 1 | m5 g30 | You let the dragon warm the baths. The water is hot at last, and people pay to get in!
> no 2 | g-14 | The dragon may not warm the baths. The bath master froze and went home, with his wages.
# special:regular:smoulder-oven | ask | w-2 | m-1
! Your baker is always cold in the morning. I can warm his oven, with a little wood. May I? | Tell him to knock first. I am the oven now. | Then I keep my warm belly to myself.
> yes 2 | b12 | You let the dragon warm the oven. Now the bread is ready before the baker is.
> no 1 | b-5 | The dragon may not warm the oven. The baker had cold fingers, and the bread did not rise.
# special:regular:smoulder-owls | ask | w-2 | m-1
! The owls want to stay with me. They only need a shelf, and I need a little wood for it. May they stay? |  | Then I will tilt my head. Very slowly.
> yes 3 | m4 | You gave wood for the owls in the dragon's ear. He walks very slowly, so they can sleep.
> no 0 | b4 | The owls fly into your barn. All the mice leave it by the other door.
# special:regular:smoulder-bed | gift | p3 m3 | m-2
! Your new wall is just as long as I am. I will be good and quiet there. May I sleep on it? | It fits! Who has measured me? | Then I sleep next to it, and look at it.
> no 2 | w-4 | The dragon had to sleep beside the wall. He turned over, and a piece of it fell down.
> yes 0 | - | A dragon sleeps on the wall. No robber comes near, so three people moved in.
> no 0 | - | The dragon sleeps next to the wall. In his sleep he pats it.
# special:regular:smoulder-washing | ask | b-3 | m-1
! The washing of your town does not get dry. I can blow on it. May I have a little bread for the work? | Everybody hold on to your socks! | Then they must wear it wet. I am sorry for them.
> yes 1 | m4 | You let the dragon dry the washing. It took one breath. Some shirts are very small now.
> no 0 | g-10 | The whole street sneezes in wet shirts. You pay for the hot tea.
# special:regular:smoulder-toast | ask | b-4 | m-1
! I can make toast for a whole street with one breath. I need some of your bread. May I do it? | Ready? One... oh. It is done already. | What a pity. I had already cleaned my front teeth.
> yes 1 | m4 g20 | You gave the dragon bread for toast. The whole town ate, and strangers paid to join in.
> no 0 | g-10 | A man had bought butter for all the toast. He gives you the bill.
# special:regular:smoulder-cake | gift | m3 | m-1
! My old friend has a lot of candles on her cake. May I light them all, from over here? | Phew. All ninety. And the curtain. I am sorry. | Then I sing for her. That is louder than fire.
> no 1 | g-10 | The dragon sang for the old woman. It broke two windows. She loved it, and you paid.
> yes 0 | - | Ninety candles burned at once. The old woman wants the same next year.
> no 0 | - | The dragon sang for the birthday. The windows still shake.

# special:regular:bramble-1 | ask | w-6 | m-1
! Sire! A dragon lives near here! A big wall would stop his sneeze! Will you give me wood for the first piece? | Sire! I build it at once! In front of the dragon! | Sire! Then I draw it for you! Kings like pictures!
> yes 2 | m2 | You gave the colonel wood. The first piece of wall stands, and the cows look at it.
> no 0 | w-2 | He draws the wall on your big table, with a nail. The table needs a new top now.
# special:regular:bramble-2 | ask | w-6 | m-1
! Sire! People simply walk around it! We need more wall! Will you give me wood for the second piece? | Sire! Two pieces! That is nearly a corner! | Sire! One piece of wall is a very thin house!
> yes 2 | m2 | You gave the colonel wood again. Two pieces of wall stand now against the dragon.
> no 0 | b3 | The colonel puts a roof on his one wall. Goats live there now, and pay in milk.
# special:regular:bramble-3 | ask | w-6 | m-1
! Sire! I can hide there, but my horse cannot! Will you give me wood for the third piece of the wall? |  | Sire! Then everybody can see my horse! He is shy!
> yes 2 | m2 | You gave wood for the third piece of wall. The colonel shouted at it. It did not move.
> no 0 | b-5 | The horse hides in your pantry instead. He hides there and eats.
# special:regular:bramble-4 | ask | w-6 | m-1
! Sire! I climb in and out by ladder! Will you give me wood for the fourth piece? This one gets a door! | Sire! I came by ladder! I go home through a door! | Sire! Then throw my supper over the wall!
> yes 2 | m2 | You gave wood for the fourth piece of wall. The colonel went through the door eleven times.
> no 0 | b-4 | The cook throws the supper too far, all evening. Now the sheep eat it.
# special:regular:bramble-5 | ask | w-6 | m-1
! Sire! Then the dragon can sneeze as much as he likes! Will you give me wood for the last piece? | Sire! I am not crying! That is dust! Old, brave dust! |
> yes 2 | m4 | You gave wood for the last piece. The wall is ready, and the whole town came to see it.
> no 0 | g12 | He stands in the hole and asks for a toll. People pay, because he shouts so nicely.
# special:regular:bramble-again | ask | w-6 | m-1
! Sire! There is still a hole where the next piece of wall should be! Will you give me the wood for it now? | Sire! I told the wall that you are a good man! | Sire! Then I put a chair in the hole! And I sit on it!
> yes 2 | m2 | You gave the colonel wood after all. The hole is closed, and it got a small medal.
> no 0 | w-4 | The colonel is cold in his hole. In the evening he burns the chair, and salutes it.
# special:regular:bramble-parade | ask | b-4 | m-1
! Sire! My two soldiers want to march along it, with a drum! They are hungry! Will you give them some bread? |  | Sire! Then they march without a drum, and shout boom!
> yes 1 | m4 | You gave bread for the parade. Two soldiers marched with a drum. The drum was better.
> no 0 | b4 | They shout boom so well that robbers run away. They leave their lunch behind.
# special:regular:bramble-sleeper | gift | m4 | m-2
! Sire! He was our enemy! But he looks cold, so I have a blanket for him! Is that all right? | Sire! Good! He likes the blue one! | Sire! Then I arrest myself! But first I cover his feet!
> no 1 | b-3 | The colonel arrested himself for an hour. He ate for two: for the guard and the prisoner.
> no 0 | - | The colonel has locked himself up for an hour. He was very strict.
# special:regular:bramble-moss | ask | w-3 | -
! Sire! It is moss! It is slow, but it never sleeps! Will you give me wood for a ladder to scrape it off? | Sire! I shall look it in the eye! Where is its eye? | Sire! Then the moss wins! In about forty years!
> yes 2 | m3 | You gave the colonel wood for a ladder. The moss is gone. He keeps a little in a glass.
> no 3 | w-6 | You gave no wood against the moss. Now a piece of the wall is soft, and it fell down.
# special:regular:bramble-flag | ask | g-20 | m-1
! Sire! A wall without a flag is only a fence! Will you pay for the cloth? | Sire! It will wave, even without wind! I pull a string! | Sire! Then I hang up my shirt! It is only half a flag!
> yes 1 | m4 | You paid for the colonel's flag. It shows a hedgehog. The lion was too difficult.
> no 2 | g12 | You paid for no flag, so the colonel hung up his shirt. Now travellers pay him to wash socks.
# special:regular:bramble-goats | both | b6 m-1 | m2 b-1
! Sire! They do not salute! They stand in the way of everybody! But they give milk! May they stay? |  | Sire! They go! One of them ate my order first!
> yes 0 | - | The goats stay, and there is cheese from the wall. People complain about the smell.
> no 0 | - | The goats have left the wall in a perfect line. The colonel had to cry a little.

# special:regular:thimblewick-gutter | ask | w-4 | -
! Do not get up, Your Majesty. The gutter drips. It is nothing, really. Will you give me wood to mend it? | Too kind! I tell my husband that he can come down. | Of course. My husband is up there and holds it.
> yes 2 | m1 | You gave wood for the gutter. The rain runs down where it should, and nothing drips.
> no 2 75% | w-9 m-1 | You did not mend the gutter. It fell down in the night, and it took the balcony with it.
# special:regular:thimblewick-step | trap | w-5 | m1
! Do not get up. The third step squeaks. My husband likes it. It can wait. Shall I take wood and mend it? | A quiet step! Now my husband will have to whistle. | He will be so glad. He dances on it.
> no 2 | g18 | You did not mend the third step. It squeaked under a thief, and he ran away without his sack.
> yes 0 | - | The third step does not squeak any more. Mr. Thimblewick misses it.
> no 0 | - | The third step still squeaks. In the evening somebody dances on it.
# special:regular:thimblewick-crack | ask | w-5 | -
! The kitchen ceiling has a crack. My husband holds it up. It is nothing, really. May I have wood to mend it? | He may put his arms down! He could not scratch his nose. | Then I bring him a chair to stand on.
> yes 2 | m2 | You gave wood for the kitchen ceiling. It is mended, and Mr. Thimblewick may use his arms again.
> no 2 75% | b-9 m-1 | You did not mend the kitchen ceiling. Now it is in the soup. Mr. Thimblewick is very white.
# special:regular:thimblewick-moth | trap | g-30 | m1
! One old moth lives in the blue curtain. It can wait. Or will you pay for a new curtain? | A new curtain! And the moth? I take her home with me. | I will tell the moth. She has just sat down.
> no 3 | g15 | You left the old moth in the curtain. A learned man paid to see her. He whispered all day.
> yes 0 | - | There is a new blue curtain. The moth would like to taste it.
# special:regular:thimblewick-pipe | ask | g-20 | -
! My husband holds his thumb in the pipe. Since Tuesday. It is nothing, really. Will you pay to mend it? | He can wave again! He loves to wave. | As you wish. He has got another thumb.
> yes 2 | m2 | You paid for the water pipe. It is mended, and Mr. Thimblewick has his thumb back.
> no 2 75% | b-8 w-3 | You did not mend the pipe. Mr. Thimblewick scratched his nose. Now the cellar is a lake.
# special:regular:thimblewick-holiday | gift | m4 | -
! My husband has had no free day for years. He says that it can wait. May he let go for one day? | He asks me what people do with their hands all day. | He says that he was only asking.
> no 0 | b-2 | He holds on, and sings. His wife feeds him from your pot, with a very long spoon.
> yes 0 | - | Mr. Thimblewick lay in the grass all day. He held a flower, so he felt at home.
# special:regular:thimblewick-chimney | ask | w-4 | -
! The chimney makes a strange noise. It is nothing, really. Will you give me wood, so that we can mend it? | I send my husband in from above. He likes the view. | Then I close the kitchen door. And the window. And my eyes.
> yes 2 | m2 | You gave wood for the chimney. They took a stork, two hats and a long letter out of it.
> no 1 75% | b-6 m-2 | You did not mend the chimney. It coughed one last time, and now the kitchen is black.
# special:regular:thimblewick-paint | trap | g-30 | m1
! The green paint on the back door is old. So am I. It can wait. Or will you pay for new paint? | Fresh green! Do not lean on it before Sunday. | Good. The old green and I know each other.
> no 2 | g16 | You kept the old green paint. A painter loves it so much that he pays for it by the spoon.
> yes 0 | - | The back door is green again. So is the back of the guard.
> no 0 | - | The back door keeps its old paint. It does not mind.
# special:regular:thimblewick-stairs | ask | w-5 | -
! One stair up there is gone. It is nothing, really. There are ninety others. May I have wood for a new one? | Then my husband does not have to be a stair any more. | Then I hang up a note. It is dark there, I am afraid.
> yes 2 | m2 | You gave wood for the tower stairs. The bell ringer walked up and down, just for joy.
> no 2 75% | g-50 m-1 | You did not mend the tower stairs. The bell ringer fell there, and you paid the doctor.
# special:regular:thimblewick-clock | trap | g-30 | m1
! The hall clock is a little late, so nobody has to run. It can wait. Or will you pay to mend it? | Tick, tock, on time! Now we must all hurry. | Good. We have four minutes more every day. I use mine for tea.
> no 0 | b5 | The clock is still late, so the bread bakes longer. It has never been so good.

# special:regular:grizel-wheat | ask | g-30 | m-1
! Your wheat is too short, king. For gold I make it grow tonight. No money back. Shall I do it? | Paid is paid. Do not look out of the window before six. | Then it stays short. Good for short people.
> yes 1 | b13 | You paid Grizel for the wheat. It grew so high that the farmers could not see their houses.
> no 3 | b-5 | You let the wheat stay short. The farmers had to cut it on their knees, and there was less.
# special:regular:grizel-hens | trap | g-30 | m-1
! Your hens could lay golden eggs, king. I tried it with a duck. Will you pay me for it? No money back. | Paid is paid. Tell the hens to think of something yellow. | Then they lay white eggs, as always. How dull for them.
> yes 1 | m-2 b-2 | You paid Grizel for golden eggs. The hens laid golden onions. The cook cries all day.
> no 0 | b5 | The hens have heard your no. They are so happy that they lay eggs all afternoon.
# special:regular:grizel-summer | trap | g-30 | m-1
! The nights are cold, king. I can make one night warm for everybody. Will you pay me? No money back. | Paid is paid. Put the butter in the well. | Then wear two hats at night. I do not sell hats.
> yes 1 | m-3 | You paid Grizel for a warm night. It was so hot that the candles melted. Nobody slept.
> no 0 | g16 | The hat maker is glad about your no. He pays his old taxes.
# special:regular:grizel-trees | ask | g-30 | m-1
! You need more wood, king. I can call dead trees out of the forest. They walk. Will you pay me for it? | Paid is paid. Leave the gate open. Trees hate to knock. | Then the trees stay in bed.
> yes 1 | w13 | You paid Grizel for wood. Six dead trees walked to the gate and lay down in a tidy pile.
> no 0 | w-5 | Your woodcutters heard you. Now they want to stay in bed, too.
# special:regular:grizel-love | ask | g-30 | m-1
! Your people are in love, but too shy to say it. For gold I make them talk. Shall I do it? | Paid is paid. Buy rice for the weddings. | Then they go on looking at their shoes.
> yes 1 | p3 m2 | You paid Grizel for the shy lovers. They all said it at the same moment. Three weddings!
> no 3 | p-1 | You left the shy lovers alone. One of them has gone to sea, with his secret.
# special:regular:grizel-cushion | ask | g-20 | m-1
! I tell you a secret, king. The cat makes the magic, not I. He wants a cushion. Will you pay for one? | He says nothing. For a cat that is a long thank you. | He has heard it. Do not drink any milk this week.
> yes 2 | b8 m1 | You paid for the witch cat's cushion. That night all your milk turned into cream.
> no 0 | b-4 | By the evening all the milk is sour. There is a small paw mark on it.
# special:regular:grizel-rain | ask | g-30 | m-1
! Your fields are dry. I can make rain on the fields, and not on the people. Will you pay me for it? | Paid is paid. Stand still at noon, to be safe. | Then the rain falls where it likes. Mostly on hats.
> yes 1 | b12 | You paid Grizel for rain. It fell on the fields only, and stopped at every garden table.
> no 2 | b-5 | You wanted no rain from Grizel. Now it rains on the road and on a wedding, not on the fields.
# special:regular:grizel-money | ask | g-30 | m-1
! Your coins are lonely. Give me some of your gold. Tomorrow it comes back with friends. Shall I do it? | Paid is paid. Leave your money chest open a little. | Then your coins stay lonely.
> yes 1 | g70 | You gave Grizel some lonely coins. They came home in the night, and brought their friends.
> no 2 | g-15 | You did not let Grizel help your lonely coins. Some of them ran off to the inn at night.
# special:regular:grizel-tired | trap | g-30 | m-1
! I can do magic so that nobody in town is tired. What can go wrong? Will you pay me? No money back. | Paid is paid. Hide all the drums. | Then go on yawning. You do it well.
> yes 1 | m-3 | You paid Grizel, and nobody was tired. So nobody slept. At four they painted the bridge.
> no 1 | w5 | You wanted no magic against tiredness. So everybody slept well, and chopped more wood.
# special:regular:grizel-carpet | trap | g-30 | m-1
! Your old carpet could fly, king. I only have to tell it. Will you pay me for that? No money back. | Paid is paid. Step off the carpet, quickly. | Then it stays on the floor. It could have seen the world.
> yes 1 | m-1 g-20 | You paid Grizel for a flying carpet. It flew away. It lives with the neighbours now.
> no 0 | g15 | You look under the carpet for wings. There you find some old coins.

# special:regular:pennyfold-umbrellas | ask | g-30 | m-1
! Umbrellas for sheep! Lend me gold, and in four days you get it back, and more! Will you do it? | Splendid! Four days, Majesty! The sheep will love you! | I understand. It is my fur coat. Nobody trusts a fur coat.
> yes 4 | g50 | You paid for umbrellas for sheep. The baron brought fifty coins, and a very dry sheep.
> no 3 | g14 | You paid for no sheep umbrellas. So the rain washed the wool, and it sells for more.
# special:regular:pennyfold-fog | ask | g-40 | m-1
! I sell old fog to the mountains! Lend me gold, and in four days you get it back, and more! Will you? | I have three bottles already! Or are they empty? No, no. Fog. | Then the fog lies in your valley, and nobody pays for it!
> yes 4 | g60 | You paid for the baron's fog. It is sold out! He brought you sixty coins, a little damp.
> no 2 | g-16 | You did not help to sell the fog. The rent man got lost in it, with your rent.
# special:regular:pennyfold-boots | ask | w-8 | m-1
! Pirates have a wooden leg! So my shop sells left boots only! Lend me wood for it, and I pay back more. Will you? | And the right boots go to the other pirates! | What a pity. So many legs, and nobody helps them.
> yes 4 | w12 | You gave wood for the boot shop. The baron sent you twelve logs, and one left boot.
> no 0 | g-14 | The boot shop opens in the next town. Now all the pirates spend their money there.
# special:regular:pennyfold-lake | ask | g-40 | m-1
! My new idea is a lake on wheels, for the desert. Lend me gold, and I pay back more. Will you? | You looked at me, not at my coat. Four days, Majesty, and you get more! | My mother would have said no as well. A clever woman.
> yes 4 | g60 | You paid for the lake on wheels. It has reached the desert, and the baron has paid you back.
> no 0 | b-4 | He tells the kitchen about his mother. The cook cries, and the soup burns.
# special:regular:pennyfold-toast | ask | b-6 | m-1
! We bake bread, and then we bake it AGAIN! Lend me some bread, and I bring back more. Will you? | Everybody will ask who had this idea. I shall say: we! | One day somebody will do it, Majesty. Then I shall cry into my butter.
> yes 4 | b9 | You gave the baron bread to bake again. He brought back more. Everybody wants it now.
> no 0 | b-4 | The baker has heard it. He bakes his bread again, and forgets it in the oven.
# special:regular:pennyfold-pockets | ask | g-50 | m-1
! Holes in our trousers that hold things! Lend me gold for it, and I pay back more. Will you, my friend? | I call them pockets! Four days, my friend, and you get more! | Then I carry everything in my arms, as before.
> yes 4 | g70 m1 | You paid for the baron's pockets. The whole town has its hands in them, and he paid you back.
> no 0 | g-14 | On the stairs he drops everything. Somebody slips on a plum, and breaks your lamp.
# special:regular:pennyfold-back | ask | g-40 | m-1
! But I missed you! Lend me gold for a new idea. In four days you get more back. Will you do it now? | Four days, and you get more! Oh, it is good to be home. | Ha! There is the no that I know. Then I go back to the rich ones.
> yes 4 | g60 | You lent the baron gold again. He paid you back on the fourth day, with polished coins.
> no 3 | g14 | You sent the baron away again. He made your neighbours richer. Now they shop at our market.
# special:regular:pennyfold-ice | ask | g-40 | m-1
! I sell ice in winter! Nobody else thinks of that! Lend me gold, and I pay back more. Will you? | I must run! It is already getting smaller! | Then I must drink it. Slowly.
> yes 4 | g60 | You paid for the baron's ice. He sold it to the people of the north, with a ribbon on it.
> no 0 | w-4 | He drinks his ice by your fire. He gets so cold that you have to heat twice.
# special:regular:pennyfold-snails | ask | g-30 | m-1
! Some people find snails too fast. I sell slower ones! Lend me gold, and I pay back more. Will you? | The slow snails have started! Nearly! | I will tell the snails. They will hear it in autumn.
> yes 4 | g50 | You paid for the slow snails. The baron paid you back. The money was faster than the snails.
> no 4 | b-5 | You did not want the slow snails. Nobody told them yet. They are eating your lettuce.
# special:regular:pennyfold-apples | ask | w-8 | m-1
! Wooden apples! They never go bad! Lend me wood for them, and I pay back more. Will you? | Thank you, Majesty! Tell everybody to chew slowly! | Then the world must go on with soft apples.
> yes 4 | w12 | You gave wood for wooden apples. They sell well, and the baron brought you twelve logs.
> no 0 | b3 | He is angry, and leaves his soft apples here. The cook makes jam of them.

# special:regular:squeak-crumb | ask | b-1 | -
! Big king! Our nation is hungry. We ask for a crumb of your bread. We have brought a cart. May we have it? | The nation bows! You cannot see it. We are very low. | The nation has heard you. The nation is under your chair.
> yes 2 | m1 | You gave the mice a crumb. Eleven mice pulled it home. Now it is in their museum.
> no 2 | b-3 | You gave the mice no crumb. So they went to your pantry, and ate three loaves from inside.
# special:regular:squeak-hole | ask | w-1 | -
! A very small door, in the east wall. Then nobody steps on us. We need some wood for it. May we have it? | We shall knock! Please listen very hard. | Then we must find our own way in!
> yes 2 | m1 | You gave the mice wood for a door. It is very small, and there is a mat in front of it.
> no 2 | w-3 | You gave the mice no door. So they made a hole, right through three good beams.
# special:regular:squeak-cheese | ask | b-2 | -
! Our queen can only eat cheese. The big yellow one from your pantry, with some bread. May she have it? | She sits up already! She asks if she can stay ill until Friday. | We shall tell her that you cried.
> yes 2 | m1 | You gave cheese to the queen of the mice. She is well again, and all the mice cheered.
> no 2 | b-4 | You gave the ill mouse queen no cheese. In the night a whole cheese walked out of your kitchen.
# special:regular:squeak-candle | ask | g-5 | -
! We live under the floor, without any sun. Will you pay for a small candle for the Mice? | So this is what my wife looks like! She is lovely! | Then we go on bumping into each other, nose to nose.
> yes 2 | m1 | You paid for a candle for the mice. There is light under the floor, and somebody reads there.
> no 2 | g-20 | You gave the mice no candle. So they took a lamp from the shop, and you got the bill.
# special:regular:squeak-wool | ask | g-5 | -
! We build a bridge high over the kitchen. So the cook cannot step on us. Will you pay for a ball of wool for it? | You shall cut the ribbon! It is one hair. | We know where there is wool. It is on your feet.
> yes 2 | m1 | You paid for the mouse bridge. It hangs over the kitchen, thin and red. The cook is proud.
> no 2 | g-6 m-2 | You gave no wool for the mouse bridge. So the mice took it from all the socks in the castle.
# special:regular:squeak-peace | ask | w-2 | -
! The cat and the Mice want to make peace. We need wood for a table. A very long one! May we have it? | This is a great day! I have put on a clean tea towel! | Then it is war. After breakfast.
> yes 2 | m3 | You gave wood for the peace table. The cat and the mice are friends, from Monday to Friday.
> no 2 | b-4 | You gave no table for the peace. So the cat and the mice had a battle, in your flour.
# special:regular:squeak-gold | gift | g70 m1 | m-1
! It is gold! We found it in the walls of three old kings. It is for you. Will you take it? | Roll it in! Mind the ambassador! MIND THE AMBASSADOR! | You do not want it? We had to push it for a week!
> no 0 | b-3 | The mice roll the gold home again. On the way they get hungry in your pantry.
> yes 0 | - | Four hundred mice rolled gold over the carpet. It sounded like small rain.
# special:regular:squeak-grain | gift | b13 m1 | m-1
! We carried grain for your bread. Please do not ask where it was before. Will you take it? | It was nobody's, big king! It was in a dark place! | You have asked! Now it must all go back!
> no 2 | b4 | You did not take the grain of the mice. The neighbours got it back, and sent you a sack.
> yes 0 | - | Your store is fuller than last night. The mice have even swept it.
> no 0 | - | The mice brought the grain back to your neighbours. Nobody thanked them.
# special:regular:squeak-toes | gift | g50 b5 | m-1
! So the Mice bring you a present. It is gold, and some bread. Will you take it? | The debt is paid! We begin a new one at once! | Then he must count everything back.
> no 0 | b-2 | The clerk counts back on your cheese, with his toes. Now it is full of holes.
> yes 0 | - | The mice have paid you again. The clerk has put his shoes back on.
# special:regular:squeak-roof | ask | g-5 | -
! Our highest tower has no roof. A flat button would be just right. Will you pay for one? | Eight of us can stand under it! We tried it in the rain! | We have seen the buttons on your coat, big king. We say no more.
> yes 2 | m1 | You paid for a button for the mice. It is their roof now. Eight mice stand dry under it.
> no 2 | g-7 m-2 | You paid for no roof for the mice. Now a button is missing on every coat in the castle.
# special:regular:squeak-wedding | ask | b-1 | -
! The bride needs a present. She loves cake. May we have a sweet piece from your kitchen? | You are invited! But please send only one finger. | Then we give her a poem. She will bite me.
> yes 2 | m2 | You gave a sweet present to the mouse bride. They danced on it. She kept one corner.
> no 2 | b-3 | You gave the mouse bride no present. So the mice gave her your pantry.

# special:regular:button-giant | both | b-4 | b3 m-1
! I ride out to fight a giant! I need bread for the road, and somebody to lift me onto my horse! May I ride? | Farewell! Do not cry! I hear that you do not cry! | Then I guard the pantry! Nobody shall take a crumb! Only I!
> yes 2 | m2 | You let Sir Button ride to the giant. His horse came back once. He had lost his hat.
> no 0 | - | The mice see a knight in the pantry. They are afraid, and give everything back.
# special:regular:button-dragon | both | b-4 | b3 m-1
! A dragon as big as two hills has asked for me! I need bread for the road! May I ride to him? | If I am not back on Friday, I come on Saturday! | The dragon will be so sad! Then I guard your sausages!
> yes 2 | m2 | You let Sir Button ride to the dragon. The children waved to a very small cloud of dust.
> no 0 | - | Sir Button guards the sausages day and night. Now the guards have to eat at home.
# special:regular:button-sea | both | b-4 | b3 m-1
! I want to walk through the whole sea! Nobody has ever done it! I need bread for the road! May I ride? | I bring you the other side of the sea! Or a part of it! | Then the sea may sleep in peace! I go to the pantry!
> yes 2 | m2 | You let Sir Button ride to the sea. Somebody saw him at the duck pond, with wet boots.
> no 0 | - | He had already packed a lot of bread for the sea. It goes back on the shelf.
# special:regular:button-princess | both | b-4 | b3 m-1
! The princess writes that she likes it in her tower! I need bread for the road! May I go and save her? | Wait for me, fair lady! I am coming! Where is the door? | Lucky lady! Then I go to the pantry! The cheese needs me!
> yes 2 | m2 | You let Sir Button ride to the princess. He writes: I am very near, and she is very tall.
> no 0 | - | He guards the pantry and reads his letters to the cheese. Nobody steals there now.
# special:regular:button-fork | both | b-4 | b3 m-1
! My sword wants an adventure! Do not tell it that it is a fork! I need bread for the road! May I ride? | Did you hear, my sword? We ride! It shakes with joy! | Then my sword guards the pantry with me! It feels at home there!
> yes 2 | m2 | You let Sir Button ride out. He saved a village from a scarecrow. The village was polite.
> no 0 | - | With his fork he finds old buns behind the shelf. They are hard, but you can eat them.
# special:regular:button-north | both | b-4 | b3 m-1
! I have looked for it all morning! I need bread for the road, and I bring it back! May I ride? | I begin in the south! Nobody ever looks there! | Then you must live without a north! I shall look in the pantry!
> yes 2 | m2 | You let Sir Button look for the north. He writes: it was behind the barn, and very friendly.
> no 0 | - | He does not find the north in the pantry. But he finds a forgotten cake.
# special:regular:button-tells-goose | ask | b-2 | m-1
! I fought a giant for nine hours! He had feathers, and he said honk! May I tell it, over some bread? | It was dark! It was noon! It was BOTH! | Then only I know how great I was! That is lonely!
> yes 1 | m3 | You let Sir Button tell his story. At midnight the giant had three heads and a wife.
> no 0 | b-4 | Sir Button tells his story to the shelves in the pantry. He eats while he talks.
# special:regular:button-teapot | gift | g60 m1 | m-2
! I won a castle with forty towers! I could only carry the teapot! There is something in it! Shall I open it? | Gold! I thought that it was very heavy tea! | Then I drink from it like a duke! Ow! There are coins in it!
> no 2 | g15 | You did not want Sir Button's teapot. His horse kicked it, and some gold flew over your wall.
> yes 0 | - | The teapot of Sir Button was full of gold. Nobody asked about the forty towers.
> no 0 | - | Sir Button has given the teapot to his horse, with everything in it.
# special:regular:button-tells-pond | ask | b-2 | m-1
! I walked through the sea! Fools call it the duck pond! May I tell the story, over some bread? | You must all row, or it is not true! | Then I tell it to my boots! They were there!
> yes 1 | m3 | You let Sir Button tell his story. The whole court rowed over the floor with spoons.
> no 0 | g-10 | While he tells it, his boots leak. The carpet is wet, and you pay to have it cleaned.
# special:regular:button-bucket | gift | w12 m1 | m-2
! I wanted to save the princess, but she saved ME! From a bucket! She sends you wood! Will you take it? | I shall save her again on Sunday! She asked for it! | All of it? Back up the tower? HO! Ho. Oh.
> no 2 | w3 | You sent back the princess's wood. Sir Button falls at your gate every day, and drops some.
> yes 0 | - | A cart of wood came from a princess. She wrote on it: he is very funny.
> no 0 | - | Sir Button carries all the wood back, one log a day.
# special:regular:button-tells-bush | ask | b-2 | m-1
! I met a hundred robbers in one small bush! They flew off like birds! May I tell it, over some bread? | I begin with my birth! It was a stormy night! | Then the robbers have escaped two times!
> yes 1 | m3 | You let Sir Button tell his story. Now there were two hundred robbers in the bush.
> no 0 | b-4 | Sir Button arrests the bush. It sits in the dungeon now, and gets soup and bread.
# special:regular:button-sock | gift | g50 b3 | m-2
! I have found a great treasure for you! I carry it in my sock! Do you want to see it? | There! And the bread is still warm from my foot! | Then I keep walking on it! It hurts like glory!
> no 2 | g10 | You did not want Sir Button's treasure. His sock has a hole now, and you find coins on the floor.
> yes 0 | - | There was gold in Sir Button's sock. The clerks have washed it two times.
> no 0 | - | Sir Button walks through the castle. His left sock rings like a bell.

# special:regular:cat-fish | gift | b6 | m-1
! ... (It puts a fish on the carpet and looks at you. Do you take the fish?) | ... (The cat looks pleased. It thinks that you learn slowly.) |
> no 0 | g-8 | The guard steps on the fish bone. He falls into a vase, and it breaks.
# special:regular:cat-sausage | tempt | b5 | m-1
! ... (It brings a good sausage. A long string hangs on it. Do you take the sausage?) |  | ... (The cat walks out. It does not look back.)
> yes 1 | b-6 m-2 | You took the cat's sausage. A butcher held the other end of the string. He was angry.
> no 1 | b5 | You did not take the cat's sausage. The butcher found it again, and sent you a ham.
# special:regular:cat-key | gift | g50 | m-1
! ... (It puts an old key on your foot. Then it yawns. Do you take the key?) | ... (The cat walks to a small door. Nobody has ever seen it before.) |
> no 2 | g-10 | You did not take the cat's key. The rent man fell over it, and went home with the rent.
> yes 0 | - | Behind the small door stood a chest with gold. Cat hair lay on it.
> no 0 | - | There is something hard under the carpet. It is the key.
# special:regular:cat-ribbon | tempt | m2 | m-1
! ... (It gives you a red ribbon. It is very pretty. Do you take the ribbon?) | ... (The cat looks at the door. Then it is gone.) | ... (The cat gives the ribbon to the guard. He likes it.)
> yes 1 | m-4 g-20 | You took the cat's ribbon. It belonged to three geese. They came to your bed and shouted.
> no 0 | b5 | Three geese come for their ribbon. The guard gives it back, and gets eggs for it.
# special:regular:cat-helmet | gift | m3 | m-1
! ... (It lies down in the helmet of the guard and looks at you. May it stay there?) | ... (It turns around three times. Now the helmet is full of cat.) | ... (It gets out very, very slowly.)
> no 0 | w-2 | The helmet is cold now. The guard warms his head at the stove, with your wood.
> yes 0 | - | The cat sleeps in the helmet. The guard walks on tiptoe, and everybody smiles.
# special:regular:cat-purse | tempt | g40 | m-1
! ... (It drops a purse full of coins and hides behind the curtain. Do you take the purse?) |  | ... (One paw comes out and pulls the purse back.)
> yes 2 | g-60 m-2 | You took the cat's purse. It belonged to the judge. He wants it back, and more.
> no 2 | g18 | You did not take the cat's purse. The judge has it back. He was so glad that he paid a fine.
# special:regular:cat-kittens | ask | b-3 | m-2
! ... (Four kittens walk behind it. They want your cushion and your bread. May they stay?) | ... (One of them already sleeps in your sleeve.) | ... (The cat counts them. It takes the smallest one and goes.)
> yes 3 | m5 | You let the cat's kittens stay. They live under your chair, and you do not move your feet.
> no 2 | b-5 | You sent the kittens away. They live in the barn now. The mice are eating in your pantry.
# special:regular:cat-button | gift | g40 | m-1
! ... (It drops a gold button at your feet. The button is still warm. Do you take it?) | ... (The cat sits down next to you. That is a great honour.) | ... (It takes the button and goes under your bed.)
> no 1 | g-10 | You did not take the cat's button. It rolled under your bed all night. You were too tired to count.
> yes 0 | - | The gold button lies in the chest now. It is worth a lot.
> no 0 | - | All night something small rolls around under your bed.
# special:regular:cat-cheese | gift | b7 | m-1
! ... (It walks backwards and pulls a whole cheese. The cheese is for you. Do you take it?) | ... (You may have the side without the tooth marks.) | ... (It rolls the cheese out again. The cheese gets stuck in the door.)
> no 0 | w-3 | The cheese is stuck in the door. They need a saw, and some wood for a new door.
# special:regular:cat-letter | tempt | g30 | m-1
! ... (It brings a letter. Somebody has bitten it open. There is gold in it. Do you read it?) | ... (The cat looks over your arm. It has read the letter before.) | ... (It eats one corner of the letter, the corner with the name.)
> yes 1 | m-5 | You read the cat's letter. It was a love letter for somebody else. Now everybody knows it.
> no 2 | b5 | You did not read the cat's letter. It found the right door. They will marry, and you got cake.
# special:regular:cat-slipper | tempt | m2 | m-1
! ... (It brings a slipper, and wants to hide it behind you. Do you take the slipper?) | ... (It puts the slipper behind you. Then it pretends to sleep.) | ... (It carries the slipper to the next room.)
> yes 1 | m-3 b-3 | You took the cat's slipper. It was the cook's. He hopped about, and made no breakfast.
> no 0 | b4 | The cook finds it at the judge's door. The judge gets no lunch, and you get his.
`);

// One coin is one coin, in a hamlet and in a capital.
EXACT_TEXTS.push(`
# special:regular:odo-coin-1 | ask | g-1 | m-1
! May I have a coin, please? I do not know yet what it is for. | One! That is my first number. | All right. I was only asking. I think that I asked well.
> yes 2 | m1 | You gave Odo a coin. He looked at it all day. In the evening he showed it to a cow.
> no 0 | b-1 | The cook likes how he asked. He gives him a bun from your plate.
# special:regular:odo-coin-2 | ask | g-1 | m-1
! With another one I would have two. I have counted it twice. May I have a coin, please? | Two! Now they can talk to each other at night. | Then it stays one. It is a good one.
> yes 2 | m1 | You gave Odo a coin. Now he sleeps with one in each hand. His mother says that he smiles.
> no 1 | g-3 | You gave Odo no coin. He sat with his only one all night. A guard sat there, too, for money.
# special:regular:odo-coin-3 | ask | g-1 | m-1
! When I jump, they make a noise. Three would make music. May I have a coin, please? | Three! Listen! Jing, jing, and jing. | Then I sing the third one myself.
> yes 2 | m1 | You gave Odo a coin. He walks through the town and jingles. The dogs walk behind him.
> no 0 | b-2 | He jumps and sings: jing! All the dogs sing along, and the baker burns the bread.
# special:regular:odo-coin-4 | ask | g-1 | m-1
! My trousers are too short now. But the coin is not for trousers. May I have a coin, please? | Four! That is one for every corner of the bed. | I see. My knees are cold, but they understand.
> yes 2 | b2 m1 | You gave Odo a coin. He bought a hen with it. She lays every day, and she shouts about it.
> no 0 | w-2 | He warms his cold knees in the guard house. That needs a lot of your wood.
# special:regular:odo-coin-5 | ask | g-1 | m-1
! The woman with the ducks gave all the coins back, and an egg, too! May I have a coin, please? | Five! I need my whole hand now. | Then I hold on to the four. And to the egg.
> yes 2 | w3 m1 | You gave Odo a coin. He carries wood for old people now. He counts every thank you.
> no 0 | g-3 | He holds the egg too tightly. Now you must pay to clean the carpet.
# special:regular:odo-coin-6 | ask | g-1 | m-1
! I still need the fourth wheel. Then I can work with it. May I have a coin, as always? | Six. I drive around your castle first, so that you can see it. | Then I drive on three wheels. I just have to lean.
> yes 2 | b4 m1 | You gave Odo a coin. His cart has four wheels now. One of them is square, but it tries.
> no 1 | w-3 | You gave Odo no coin. His cart has only three wheels, and it fell into your fence twice.
# special:regular:odo-coin-7 | ask | g-1 | m-1
! I want to buy it, and make flour. It costs all that I have, and a coin more. May I have a coin? | Seven. I know every one of them by its face. Thank you. | The mill has waited for twenty years. It can wait for me, too.
> yes 2 | m3 | You gave Odo a coin, and he bought the old mill. It turned this morning, after twenty years.
> no 3 | b4 | You gave Odo no coin for the mill. He fishes beside it now, and he gives you the big fish.
# special:regular:odo-again-small | ask | g-1 | m-1
! I have not asked for days. That was hard. May I have a coin now, please? | I knew it! You were only thinking last time. | I will come again. I am not angry. I am only small.
> yes 2 | m1 | You gave Odo a coin after all. He told the whole street that you had only been thinking.
> no 0 | b-2 | The guard is so sad that he gives Odo his lunch. At noon he eats yours.
# special:regular:odo-again-tall | ask | g-1 | m-1
! I am taller now, but I still save my coins. May I have a coin now, Your Majesty? | Thank you. My feet were right. They often are. | Then I tell my feet. They will not like it.
> yes 2 | m1 | You gave Odo a coin after all. He came home late, and the cold soup was the best ever.
> no 0 | w-1 | He stands in the open door for a while. All the warm air goes out.
# special:regular:odo-again-man | ask | g-1 | m-1
! I still save for something of my own. May I have a coin now? I can also wait outside. | Thank you. I was ready for another no. | Good. A king must be able to say no.
> yes 2 | m2 | You gave Odo a coin after all. He put a bench at his door, for people who need something.
> no 2 | g10 | You gave Odo no coin again. He told the market about it. Two traders paid their debts at once.
# special:regular:odo-boy | ask | g-1 | m-1
! The boy asked for a coin, and he did not know what for. I knew him at once! Will you give him one with me? | I held his cap for him while he jumped. | Then I give him mine. I know how the story goes on.
> yes 2 | m3 | You and Odo gave the small boy a coin. The boy looked at it and said: one!
> no 3 | b-2 | You had no coin for the small boy, so Odo gave him one. They looked at it, and the mill stood still.
`);
