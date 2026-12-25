// Promises: some visitors do not want a yes or a no but something that the king has to do himself. With a yes it goes on
// his list. He does it in the kitchen, the forest, the inn, the harbour or the hall, and then the same visitor comes
// again with thanks and a present. Both visits are chapters, like those in stories.js.
//
// goal: what is counted, and until when. Things that happen are reported with did(), see the places:
//   { deed, count }               adds up; "until" is a deed that begins again with nothing
//   { deed, count, best: true }   the most of a single round
//   { deed, count, now: true }    the number that was reported last
// Numbers of the kingdom are looked at all the time, see watch():
//   { grows, count }              so much more than at the time of the promise
//   { reaches, count }            the number itself
//   { changes, count: 1 }         anything else than at the time of the promise
// "when" keeps back what makes no sense yet. offer: words, answer to a yes, answer to a no, words after a no.
// back: words, answer to a yes, answer to a no. A yes brings the "gift" and one of three presents, see outcome.js, a no
// brings "friends" to the kingdom. news: what everybody hears about it after a yes and after a no.
const ERRANDS = {
  // ---- the kitchen
  rolls: {
    who: 'plum', grade: 'small', place: 'kitchen', task: 'Catch warm rolls', goal: { deed: 'roll', count: 10 }, gift: { gold: 20 }, friends: 3,
    offer: ['My mother is ninety, dear, and wants ten warm rolls. Will you catch them yourself?', 'Warm ones, dear! She throws the cold ones back.', 'Then it is soup again. She calls it wet bread.', 'My mother is ninety-one now, dear, and still waits for ten warm rolls. Will you catch them?'],
    back: ['Mother ate all ten rolls and danced, dear! She sends you her egg money. Will you take it?', 'She says you are too thin. We all say it.', 'Then she will buy dancing shoes. At ninety!'],
    news: ['Ninety years old, ten rolls, and she danced on a chair.', 'A lady of ninety bought red dancing shoes today.'],
  },
  golden: {
    who: 'luna', grade: 'small', place: 'kitchen', task: 'Catch a golden roll', goal: { deed: 'goldenRoll', count: 1 }, gift: { gold: 20 }, friends: 3,
    offer: ['My magic lamp went out! Only a golden roll is as bright. Will you catch me one?', 'Do not look straight at it. It is very proud.', 'Then I do my tricks in the dark. Nobody claps there.', 'I pulled a lamp out of my sleeve, but it was a pear. Will you catch me a golden roll?'],
    back: ['The golden roll lights my whole tent! I can see my money again. Will you have some?', 'Count it twice. I am a magician, after all.', 'Then watch closely... and it is gone!'],
    news: ['A golden roll shines in a tent. Moths love it.', 'Luna made a purse of gold vanish. Three people clapped.'],
  },
  clean: {
    who: 'amara', grade: 'middle', place: 'kitchen', task: 'Fill a basket without a burnt roll', goal: { deed: 'roll', count: 15, until: 'burntRoll' }, gift: { gold: 30, bread: 3 }, friends: 6,
    offer: ['The whole village coughs from burnt rolls! Will you fill a basket without a single one?', 'Golden brown, please. Black is for boots.', 'Then I will cook cough syrup. In the bathtub.', 'They cough in three voices now, like a choir! Will you fill a basket with no burnt rolls?'],
    back: ['Nobody coughs any more, and I have time for tea! May the village send you a present?', 'They put everything into one sock. A clean one!', 'Then they will thank you with a cheer. No coughing!'],
    news: ['Nobody coughs any more. The village is almost too quiet.', 'The whole village cheered. Nobody coughed.'],
  },
  round: {
    who: 'olaf', grade: 'middle', place: 'kitchen', task: 'Catch all of them in one round', goal: { deed: 'rollsInRound', count: 20, best: true }, gift: { gold: 30, wood: 2 }, friends: 6,
    offer: ['Twenty warriors, and they only eat together! Will you catch twenty rolls in one round?', 'I will tell them to sharpen their butter knives!', 'Then we will eat the table. Again.', 'We ate the table, and now we miss it. Will you catch twenty rolls in one round after all?'],
    back: ['Twenty rolls, twenty warriors, and not one crumb left! Will you take some of our gold?', 'It was a present from a bakery. Do not ask.', 'Then we will buy a new table. A tasty one!'],
    news: ['Twenty warriors ate twenty rolls. The table is safe.', 'The warriors bought a new table. It smells of ham.'],
  },
  row: {
    who: 'basil', grade: 'middle', place: 'kitchen', task: 'Catch rolls in a row, without a miss', goal: { deed: 'roll', count: 10, until: 'lostRoll' }, gift: { gold: 30, bread: 3 }, friends: 6,
    offer: ['My best is nine rolls in a row, and then the cat came. Can you catch ten, Your Majesty?', 'I will hold the cat. You hold the basket!', 'Then nine it is. The cat looks very pleased.', 'I caught nine again. The cat came again. Can you catch ten rolls in a row, Your Majesty?'],
    back: ['Ten in a row! The cat needs a rest now. May I give you my prize for the best hands?', 'It was meant for me. I had it made in spring.', 'Then I hang it on the cat. He did his best.'],
    news: ['The king has the best hands in the kitchen. Ask the cat.', 'A cat won a prize for good hands. He has paws.'],
  },
  bear: {
    who: 'tilda', grade: 'large', place: 'kitchen', task: 'Catch rolls for the bear', goal: { deed: 'roll', count: 80 }, gift: { gold: 60, bread: 5 }, friends: 12,
    offer: ['A bear slept in my mill all winter, and he will wake up hungry! Will you catch eighty rolls?', 'Quick! He is already chewing in his sleep.', 'Then we must hope that he likes flour.', 'The bear woke up and licked the mill! Will you catch him eighty rolls, Your Majesty?'],
    back: ['The bear ate, bowed and turned my mill for a week! Shall we share the money?', 'He waves at you! Please hide your honey.', 'Then he will buy honey. That is a lot of honey.'],
    news: ['A bear turned the mill and shared his wages.', 'A bear bought all the honey in town. He paid nicely.'],
  },
  secondsupper: { // Bertrand asks for it himself, see guests/revellers.js
    who: 'bertrand', grade: 'small', place: 'kitchen', task: 'Catch rolls for the taster', goal: { deed: 'roll', count: 12 }, gift: { gold: 5 }, friends: 4,
    back: ['Twelve rolls! I bit into each one, just once. They are all safe! Do you want the rest?', 'You can see my teeth. That is my signature.', 'Then I finish the job. A good taster never stops.'],
    news: ['Twelve rolls have a signature. It is made of teeth.', 'The taster finished the job. He sleeps on the table.'],
  },
  // ---- the forest
  fence: {
    who: 'mira', grade: 'small', place: 'forest', task: 'Chop logs for the fence', goal: { deed: 'log', count: 20 }, gift: { gold: 20 }, friends: 3,
    offer: ['My sheep ate the fence, and now they look guilty! Will you chop twenty logs for a new one?', 'Hard wood, please. They like the soft kind.', 'Then I tell them to stay. They never listen.', 'No fence, no sheep! They sit in the inn and play cards. Will you chop me twenty logs?'],
    back: ['The fence stands, and nobody has eaten it yet! Will you take some wool money for it?', 'The sheep say baa. That means: sorry.', 'Then I will buy them something to chew on.'],
    news: ['The new fence stands. One sheep has licked it.', 'The sheep got something to chew. It was a hat.'],
  },
  swings: {
    who: 'edgar', grade: 'small', place: 'forest', task: 'Do perfect swings with the axe', goal: { deed: 'perfectSwing', count: 3 }, gift: { gold: 20, wood: 1 }, friends: 3,
    offer: ['My sword only hits doors, Your Majesty. Will you show me three perfect swings of the axe?', 'I will take notes! With a very small pencil.', 'Then I will keep winning against doors.', 'I beat a door on Monday and lost to a gate. Will you show me three perfect swings now?'],
    back: ['I swung like you and beat a scarecrow! May I share the reward with you, Your Majesty?', 'The crows clapped. With their wings!', 'Then I will buy the scarecrow a new hat.'],
    news: ['Sir Edgar beat a scarecrow. It was a fair fight.', 'A scarecrow has a new hat. The crows are jealous.'],
  },
  masts: {
    who: 'nell', grade: 'middle', place: 'forest', task: 'Cut down trees', goal: { deed: 'tree', count: 5 }, gift: { gold: 30, people: 2 }, friends: 6,
    offer: ['Five masts for a ship, and my saw lost its last tooth! Will you cut down five trees?', 'Shout when they fall. The squirrels like that.', 'Then the sailors must hold up the sails. All day.', 'We used a flagpole and a broom as masts. We sail in circles! Will you cut down five trees?'],
    back: ['Five trees, five masts, and nothing leans! The captain paid me well. Do you want half?', 'I kept one coin. It rolled under the ship.', 'Then I paint your face on the sail. Smiling!'],
    news: ['Five new masts, and none of them is a broom.', 'A ship has the face of the king on its sail. It smiles.'],
  },
  marks: {
    who: 'hazel', grade: 'middle', place: 'forest', task: 'Hit the green in a row, without a miss', goal: { deed: 'goodSwing', count: 8, until: 'badSwing' }, gift: { gold: 30, wood: 3 }, friends: 6,
    offer: ['The squirrels give marks for chopping! Can you hit the green eight times in a row?', 'The big one is strict. He gave the storm a two.', 'Then they will judge my dancing again.', 'The squirrels judged my dancing. I came last! Can you hit the green eight times in a row?'],
    back: ['Ten points from every squirrel! They never agree on anything. Will you take the prize?', 'They dug it up themselves. Mind the teeth marks!', 'Then they will argue about it until spring.'],
    news: ['The squirrels gave the king ten points. All of them!', 'The squirrels argue about a prize. It may take weeks.'],
  },
  chimneys: {
    who: 'dugg', grade: 'large', place: 'forest', task: 'Chop logs for the chimneys', goal: { deed: 'log', count: 90 }, gift: { gold: 60, people: 5 }, friends: 12,
    offer: ['Forty cold chimneys, Your Majesty, and I can hear their teeth! Will you chop 90 logs?', 'Hold on, chimneys! The king is coming!', 'Then everybody puts on a second nose warmer.', 'A snowman moved into a house on my street, and he likes it! Will you chop 90 logs?'],
    back: ['Forty chimneys smoke, and forty families sing your name! May they give you a present?', 'I carried it down the chimney. Sorry, it is black.', 'Then they will sing louder. I have soot in my ears.'],
    news: ['Forty chimneys smoke. The town smells of warm socks.', 'Forty families sang for the king. Thirty knew the tune.'],
  },
  plank: {
    who: 'scarlet', grade: 'middle', place: 'forest', task: 'Do perfect swings for the plank', goal: { deed: 'perfectSwing', count: 10 }, gift: { gold: 40 }, friends: 6,
    offer: ['My plank is so crooked that people fall off too early! Will you give it ten perfect swings?', 'Straight as an arrow, please! I have an arrow here.', 'Then we jump off the deck, like beginners.', 'A sailor rolled off my crooked plank, and into the cake! Will you do ten perfect swings?'],
    back: ['The new plank is so nice that my crew have lunch on it! Shall I share our treasure?', 'Honest treasure! Mostly. This half, at least.', 'Then it goes back to the island. Row, row, row!'],
    news: ['The pirates have lunch on a very straight plank.', 'A chest went back to its island. The island was glad.'],
  },
  // ---- the inn
  cards: {
    who: 'rosa', grade: 'small', place: 'inn', task: 'Play a game of pairs', goal: { deed: 'cardGame', count: 1 }, gift: { gold: 20 }, friends: 3,
    offer: ['My guests want to see a king play cards! Will you find all six pairs at my inn?', 'I told them you will win. No pressure, Your Majesty!', 'Then they will watch the soup. It is a slow soup.', 'They watched the soup for three days. It won! Will you come and find six pairs at my inn?'],
    back: ['What a game! They all paid their bills. All of them! Would you like some of the money?', 'One of them paid in buttons. Those are mine.', 'Then the next round of soup is on you!'],
    news: ['The king played cards. The soup was not even jealous.', 'Free soup at the inn! The line goes around the pond.'],
  },
  faces: {
    who: 'oswin', grade: 'middle', place: 'inn', task: 'Find all pairs in 13 turns', goal: { deed: 'gameIn13', count: 1 }, gift: { gold: 30, people: 3 }, friends: 6,
    offer: ['I know every book, but I forget every face. Can you find all pairs in 13 turns?', 'Teach me! Who are you again? Ah, the king.', 'Then I call everybody Margaret. It often works.', 'I called the bishop Margaret. He was not pleased! Can you find all pairs in 13 turns?'],
    back: ['I watched you play, and now I know nine faces! May the library thank you, Mister... King?', 'I wrote your name on my hand. It is a big hand.', 'Then I shall never forget this. What was it?'],
    news: ['The librarian knows nine faces now. One is his own.', 'The librarian said thank you to a coat stand.'],
  },
  camel: {
    who: 'zahir', grade: 'large', place: 'inn', task: 'Find all pairs in ten turns', goal: { deed: 'gameIn10', count: 1 }, gift: { gold: 70, people: 4 }, friends: 12,
    offer: ['In my city a camel found all pairs in ten turns! Can you do that too, Your Majesty?', 'She chews while she thinks. Try it!', 'I will tell her. She will smile for a month.', 'The camel can do it with closed eyes now! Can you find all pairs in ten turns?'],
    back: ['Ten turns! The camel bows, and that takes her an hour. Will you accept her prize money?', 'She keeps the medal. It matches her eyes.', 'Then she will buy a very long scarf.'],
    news: ['A camel bowed to the king. She will be up by Friday.', 'Somewhere a camel wears a scarf and thinks of the king.'],
  },
  ball: {
    who: 'petunia', grade: 'middle', place: 'inn', task: 'Find pairs for the ball', goal: { deed: 'pair', count: 20 }, gift: { gold: 30, people: 2 }, friends: 6,
    offer: ['At the next ball, everybody needs a partner! Will you practise and find twenty pairs?', 'Nobody will dance with a curtain this time!', 'Then I dance with the umbrella. It leads.', 'The umbrella stepped on my foot. Twice! Will you find twenty pairs for the next ball?'],
    back: ['Twenty pairs, and everybody danced! Even Duke Mumble smiled. May I thank you properly?', 'From my pocket money. Father counts it on Fridays.', 'Then I owe you one dance. A short one!'],
    news: ['Even Duke Mumble danced. He mumbled the music, too.', 'The king owes a princess one dance. He is practising.'],
  },
  // ---- the harbour
  cats: {
    who: 'felix', grade: 'small', place: 'harbour', task: 'Catch fish for the cats', goal: { deed: 'fish', count: 4 }, gift: { gold: 20 }, friends: 3,
    offer: ['My cats had a meeting. They want four fish, from the king himself! Will you go fishing?', 'They have tied on their napkins already.', 'I will tell them. From behind a door.', 'The cats wrote a letter, with very sharp pens. Will you catch their four fish now?'],
    back: ['Four fish, four purrs, and one is asleep in my hat! May the cats pay you, Your Majesty?', 'They sat on it first, so it is still warm.', 'Then they will sit on your letters. Out of love.'],
    news: ['Four cats ate four fish and fell asleep on the bill.', 'Every letter to the king has cat hair on it now.'],
  },
  boot: {
    who: 'nemo', grade: 'small', place: 'harbour', task: 'Pull out a boot, with slow hands', goal: { deed: 'boot', count: 1 }, gift: { gold: 20, bread: 2 }, friends: 3,
    offer: ['My left boot fell into the sea! Only slow hands can catch it. Will you fish for it?', 'Say hello to it first. It is shy.', 'Then I hop. It keeps me young.', 'I have hopped to the castle and back. Twice! Will you fish for my left boot, slowly?'],
    back: ['My boot is back, and a crab lives in it! He pays rent. Shall we share it, Your Majesty?', 'He pays on time. Better than my cousin.', 'Then he gets a chimney. You are a kind man!'],
    news: ['A crab pays rent for a boot. With a sea view.', 'An old boot in the harbour has a chimney now.'],
  },
  cod: {
    who: 'gaston', grade: 'middle', place: 'harbour', task: 'Catch huge cod', goal: { deed: 'cod', count: 2 }, gift: { gold: 40 }, friends: 6,
    offer: ['My new ice cream tastes of cod! It needs two huge ones. Will you catch them for me?', 'With a cherry on top! You will see.', 'Then it stays vanilla. The seals will be sad.', 'I tried it with a boot. Nobody came back! Will you catch two huge cod for my ice cream?'],
    back: ['Cod ice cream is sold out! The seals came back four times. Will you take your share?', 'I kept you a spoon of it. Be brave!', 'Then the seals pay half price from today.'],
    news: ['The ice cream with cod is gone. The seals cried a little.', 'Half price for seals today. They all came twice.'],
  },
  fleet: {
    who: 'barnaby', grade: 'middle', place: 'harbour', task: 'Own three ships', goal: { reaches: 'ships', count: 3 }, when: ({ ships }) => ships < 3, gift: { gold: 30, people: 2 }, friends: 6,
    offer: ['Three captains, and not enough boats! We sail in turns. Will you give us a fleet of three?', 'Aye! Now we can all be right at the same time.', 'Then we will argue in the bathtub.', 'We argued in the bathtub, and it sank! Will you give us a fleet of three ships now?'],
    back: ['Three captains, three ships, and nobody shouts! My crew thanks you. Will you take this?', 'It smells of fish. Everything here does.', 'Then I name a wave after you. A big one!'],
    news: ['Three captains on three ships. It is so quiet at sea.', 'A big wave has the name of the king. It is very wet.'],
  },
  counting: {
    who: 'pippa', grade: 'middle', place: 'harbour', task: 'Let the ships bring gold', goal: { grows: 'shipGold', count: 6 }, gift: { gold: 40 }, friends: 6,
    offer: ['I built a machine that counts gold, and now it is bored! Will your ships bring six coins?', 'It says "one"! Oh, it is so happy.', 'Then it counts my toes. It says eleven.', 'My machine counted all the stairs and cried. Will your ships bring it six gold coins?'],
    back: ['Six! It counted them all night, and then it purred. Will you take its first wages?', 'It gave you one too many. That is love.', 'Then it counts them again. Good night!'],
    news: ['A machine counts the royal gold and hums.', 'A machine counts six coins again. And again. Good night.'],
  },
  honest: {
    who: 'scarlet', grade: 'large', place: 'harbour', task: 'Let the ships bring honest gold', goal: { grows: 'shipGold', count: 20 }, when: ({ ships }) => ships >= 3, gift: { gold: 80, people: 2 }, friends: 12,
    offer: ['I have never seen honest gold! Will your ships bring twenty pieces? I want to watch!', 'I keep my hands in my pockets. Both of them!', 'Then I go on with the other kind. Arrr.', 'I was honest for a week, and it itches! Will your ships bring twenty gold? I want to learn.'],
    back: ['I earned this chest by selling lemonade! Honest work! May I give you half, Your Majesty?', 'I am proud. Is this what proud feels like?', 'More lemonade, then! Does anybody have a lemon?'],
    news: ['A pirate earned honest gold. She looks at it a lot.', 'A pirate sells lemonade at the gate. Everybody pays.'],
  },
  lanterns: {
    who: 'marla', grade: 'large', place: 'harbour', task: 'Hold a sea festival', goal: { grows: 'festivals', count: 1 }, when: ({ ships }) => ships >= 2, gift: { gold: 70, people: 4 }, friends: 12,
    offer: ['I bought 900 paper lanterns by mistake, my friend! Will you hold a sea festival with them?', 'Only 900 candles to light. I have two matches!', 'Then I will sell them as very light hats.', 'Nobody wants a hat made of paper. It rained! Will you hold a sea festival, dear customer?'],
    back: ['Every lantern is gone, and I sold the empty sky twice! Will you take your share, partner?', 'Partner! I have never said that for free.', 'I will frame this moment. And sell the frame.'],
    news: ['Nine hundred lanterns over the sea. The fish looked up.', 'Marla put a moment in a frame. It costs ten gold.'],
  },
  // ---- the whole kingdom
  letters: {
    who: 'calla', grade: 'middle', place: 'inn', task: 'Bring more people into the kingdom', goal: { grows: 'people', count: 20 }, gift: { gold: 30, bread: 3 }, friends: 6,
    offer: ['I have twenty letters for people who do not live here yet! Will you find them for me?', 'I will wait at the gate. With very good shoes.', 'Then I will read them to the well.', 'The twenty letters are sad in my bag. One has cried! Will you find twenty new people?'],
    back: ['All twenty letters found a door! One was for me. May the new people thank you?', 'They all wrote to you. I will come back with a cart.', 'Then they will wave. Look, the whole street!'],
    news: ['Twenty letters found a door. The bag can sleep now.', 'A whole street waved at the king. He waved for an hour.'],
  },
  heavy: {
    who: 'bruno', grade: 'large', place: 'forest', task: 'Put more logs into the store', goal: { grows: 'wood', count: 50 }, gift: { gold: 70, people: 4 }, friends: 12,
    offer: ['I lifted your whole wood store before breakfast. Too light! Can it get 50 logs heavier?', 'Good! I will eat an egg and wait.', 'Then I lift it twice and pretend.', 'I lifted the wood store with my left ear now! Will you make it fifty logs heavier?'],
    back: ['Hup! I lifted all of it, and the whole square clapped! Will you take half of the coins?', 'Careful, the bag is heavy! Oh. Not for me.', 'Then I will buy a bigger breakfast.'],
    news: ['Hector lifted the whole wood store. With the wood in it.', 'Hector had nine eggs for breakfast. Then he had lunch.'],
  },
  echo: {
    who: 'basil', grade: 'middle', place: 'kitchen', task: 'Put more loaves into the pantry', goal: { grows: 'bread', count: 40 }, gift: { gold: 40 }, friends: 6,
    offer: ['There is an echo in the pantry, and it is rude! Will you fill it with forty more loaves?', 'Ha! Let it say something now.', 'It laughed. You heard that, too?', 'The echo called me a dumpling! Will you fill the pantry with forty more loaves now?'],
    back: ['The pantry is so full that the echo has moved out! May I give you what it left behind?', 'It left politely. Politely... politely...', 'Then I keep it for him. He may come back... back...'],
    news: ['The pantry is full. The echo lives in the well now.', 'The cook keeps a bag for an echo. A bag... a bag...'],
  },
  // ---- the hall
  noes: {
    who: 'felix', grade: 'small', place: 'hall', task: 'Say no in a row, but nicely', goal: { deed: 'no', count: 3, until: 'yes' }, gift: { gold: 20 }, friends: 3,
    offer: ['My cats say no all day, and everybody loves them! Can you say no three times in a row?', 'Wrong word, Your Majesty! But a brave start.', 'Perfect! That is how. Oh. You really mean no?', 'The cats studied your face. It looks like a yes. Can you say no three times in a row?'],
    back: ['Three times no! My cats stood up for you, and they never stand up. Will you take a gift?', 'You said yes again. We must practise more.', 'A fourth no! The cats are in tears. Of joy.'],
    news: ['The king said no three times. Then he said yes again.', 'Four times no! The cats made the king one of them.'],
  },
  patience: {
    who: 'oswin', grade: 'small', place: 'hall', task: 'Listen to visitors', goal: { grows: 'answers', count: 10 }, gift: { gold: 20 }, friends: 3,
    offer: ['I am writing a book about patience. Will you listen to ten visitors while I take notes?', 'Chapter one: the king says yes. What a start!', 'Chapter one: the king has no time. Very short.', 'My book about patience has one page, and I lost it! Will you listen to ten visitors?'],
    back: ['My book is sold out, Your Majesty! Both copies! Will you take your part of the money?', 'I bought one of them. The other one also.', 'Then I will write part two. Be patient.'],
    news: ['The king is in a book. He is on page nine, waiting.', 'Part two of a very slow book comes out next year.'],
  },
  sleep: {
    who: 'amara', grade: 'small', place: 'hall', task: 'Sleep at night', goal: { grows: 'day', count: 3 }, gift: { bread: 4 }, friends: 3,
    offer: ['Your eyes have little sacks under them, Your Majesty! Will you sleep for three nights?', "Healer's orders: two pillows and no crown!", 'Then I make you a tea that tastes of socks.', 'The sacks under your eyes are packed for a journey! Will you sleep for three nights?'],
    back: ['You look as fresh as a peach! A peach with a beard. Will you take this from me?', 'Keep it under the pillow. Next to the cake.', 'Then take a nap instead. That is an order!'],
    news: ['The king slept for three nights. The pillow is fine.', 'The king took a nap. The whole court walked on tiptoe.'],
  },
  seat: {
    who: 'griselda', grade: 'small', place: 'hall', task: 'Sit on another seat', goal: { changes: 'seat', count: 1 }, button: 'Choose a seat', gift: { gold: 30 }, friends: 3,
    offer: ['Your throne talked to me, Your Majesty. Its back hurts! Will you sit on something else?', 'It says thank you. It also wants a cushion.', 'It sighed. Did you not hear it? Creeeak.', 'The throne speaks only in creaks now. It is cross! Will you sit on something else?'],
    back: ['Your throne feels young again! It wants to give you what fell into its cracks. All right?', 'Six coins, a button and half a biscuit!', 'Then it keeps them. A throne has needs, too.'],
    news: ['The old throne had a day off. It feels young again.', 'A throne kept six coins and a button. It needs them.'],
  },
  four: {
    who: 'luna', grade: 'middle', place: 'hall', task: 'Go out to four places', goal: { deed: 'placesSeen', count: 4, now: true }, needs: ['harbour', 'kitchen', 'forest', 'inn'], button: 'To the map', gift: { gold: 30, people: 3 }, friends: 6,
    offer: ['I can be in four places at the same time! Can you visit four of yours, one each evening?', 'I am already there. I mean, all of me.', 'Then all four of us are a bit sad.', 'One of me got lost at the harbour. Will you go out to four places, one each evening?'],
    back: ['You did it without magic! With FEET! All four of me are amazed. Will you have our prize?', 'We each paid a part. I was the poorest.', 'Then we must split it by four. With me.'],
    news: ['The king was in four places. With his own feet.', 'Luna split a prize with herself. There was a fight.'],
  },
};

// How people call him, and after how many kept promises.
const KING_NAMES = [
  [0, 'King Who?'], [1, 'the Quite Nice'], [3, 'the Helpful'], [6, 'the Busy Crown'], [10, 'the Flour-Nose'], [15, 'the Never-Sitting'],
  [20, 'the Good Neighbour'], [25, 'the Friend of Everybody'], [30, 'the Great, Who Also Cooks'],
];
const kingNameAfter = (kept) => KING_NAMES.findLast(([needed]) => kept >= needed)[1];

const MOST_ERRANDS = 3; // on the list at the same time
const OFFERS = { first: 3, every: 12, afterNo: 24, middle: 3, large: 8 }; // answers, and kept promises until harder ones come

// Two chapters for every promise. "errand" and "thanksFor" are names in ERRANDS. Other files can add promises, too.
const addErrands = (errands) => Object.entries(errands).forEach(([id, errand]) => {
  const { who, offer, back, gift, friends, news: [glad, proud] } = errand;
  const [words, thanks, sorry, comesBack] = offer ?? []; // without an offer some guest asks for it, see "leads" in guests/kit.js
  const [thankfulWords, afterYes, afterNo] = back;
  ERRANDS[id] = errand;
  if (offer) CHAPTERS[`errand-${id}`] = { who, errand: id, words, thanks, sorry, comesBack, change: {} };
  CHAPTERS[`errand-${id}-thanks`] = { who, thanksFor: id, words: thankfulWords, thanks: afterYes, sorry: afterNo, change: gift, changeIfRefused: { people: friends }, isLast: true, news: { yes: glad, no: proud } };
});
addErrands(ERRANDS);

// The king's promises: who asks next, how far he is, and what he has kept.
class ErrandBook {
  constructor(storybook) {
    this.storybook = storybook;
    storybook.nextOffer = (isFree) => this.nextOffer(isFree);
    this.open = []; // promises on the list: { id, count, start, isKept }; a kept one stays until its visitor has come again
    this.kept = []; // names of all promises that were kept
    this.nextOfferAt = OFFERS.first; // number of answers
    this.askAgainAt = {}; // the same for those who heard a no
    this.visits = { day: 0, places: [] };
    this.numbers = () => ({}); // of the kingdom, see main.js; the first visitors come before there are any
    this.touched = null; // the promise that has moved last
    this.onPromise = null;
    this.onKept = null; // (entry, the new name of the king or null)
  }

  get running() {
    return this.open.filter(({ isKept }) => !isKept);
  }

  // ---- who asks for something
  get isFull() {
    const inHall = [...this.storybook.called].filter(({ errand }) => errand).length;
    return this.running.length + inHall >= MOST_ERRANDS;
  }

  nextOffer(isFree) {
    const { answers, chapters } = this.storybook;
    if (answers < this.nextOfferAt || this.isFull) return null;
    const chapterOf = (id) => chapters.get(`errand-${id}`);
    const possible = Object.keys(ERRANDS).filter((id) => ERRANDS[id].offer && isFree(chapterOf(id)) && this.canAsk(id));
    const again = possible.filter((id) => id in this.askAgainAt);
    const suitable = again.length > 0 ? again : this.suitable(possible);
    if (suitable.length === 0) return null;
    this.nextOfferAt = answers + OFFERS.every;
    return chapterOf(suitable[Math.floor(Math.random() * suitable.length)]);
  }

  canAsk(id) {
    const { answers, facts, waiting } = this.storybook;
    const { who, place, needs = [place], when } = ERRANDS[id];
    const isKnown = this.kept.includes(id) || this.open.some((entry) => entry.id === id || ERRANDS[entry.id].who === who);
    const isOpen = needs.every((name) => name === 'hall' || facts.has(`${name}-open`));
    const isBusy = waiting.some(({ name }) => name === personNamed(who).name);
    return !isKnown && isOpen && !isBusy && answers >= (this.askAgainAt[id] ?? 0) && (!when || when(this.numbers()));
  }

  // Easy ones first, and something to do in every place. The hall can wait, there the king is anyway.
  suitable(ids) {
    const grades = ['small', this.kept.length >= OFFERS.middle && 'middle', this.kept.length >= OFFERS.large && 'large'];
    const busy = this.running.map(({ id }) => ERRANDS[id].place);
    const wishes = [(id) => grades.includes(ERRANDS[id].grade), (id) => !busy.includes(ERRANDS[id].place), (id) => ERRANDS[id].place !== 'hall' || Math.random() < 0.4];
    return wishes.reduce((left, isWished) => {
      const best = left.filter(isWished);
      return best.length > 0 ? best : left;
    }, ids);
  }

  // After the storybook has counted the answer.
  record({ errand, thanksFor }, accepted) {
    if (thanksFor) this.open = this.open.filter(({ id }) => id !== thanksFor);
    this.did(accepted ? 'yes' : 'no');
    if (!errand || this.kept.includes(errand) || this.open.some(({ id }) => id === errand)) return;
    if (accepted) this.promise(errand);
    else this.askAgainAt[errand] = this.storybook.answers + OFFERS.afterNo;
  }

  promise(id) {
    const { goal } = ERRANDS[id];
    const { grows, changes } = goal;
    delete this.askAgainAt[id];
    this.open.push({ id, count: 0, start: this.numbers()[grows ?? changes] ?? 0, isKept: false });
    if (goal.deed === 'placesSeen') this.visits.places = []; // only what he sees from now on counts
    this.onPromise?.();
  }

  // ---- what the king does
  did(deed, amount = 1) {
    this.running.forEach((entry) => {
      const { goal } = ERRANDS[entry.id];
      if (goal.until === deed) entry.count = 0;
      if (goal.deed !== deed) return;
      this.touched = entry.id;
      if (goal.best) this.reach(entry, Math.max(entry.count, amount));
      else this.reach(entry, goal.now ? amount : entry.count + amount);
    });
  }

  visit(place, day) {
    this.touched = null; // the line shows what is still to do
    this.visits.day = day;
    if (!this.visits.places.includes(place)) this.visits.places.push(place);
    this.did('placesSeen', this.visits.places.length);
  }

  // The numbers of the kingdom.
  watch() {
    if (this.running.length === 0) return;
    const numbers = this.numbers();
    this.running.forEach((entry) => {
      const { grows, reaches, changes } = ERRANDS[entry.id].goal;
      if (grows) this.reach(entry, numbers[grows] - entry.start);
      if (reaches) this.reach(entry, numbers[reaches]);
      if (changes) this.reach(entry, Number(numbers[changes] !== entry.start));
    });
  }

  reach(entry, count) {
    const { goal } = ERRANDS[entry.id];
    entry.count = clamp(count, 0, goal.count);
    if (entry.count < goal.count) return;
    const nameBefore = kingNameAfter(this.kept.length);
    entry.isKept = true;
    this.kept.push(entry.id);
    this.touched = entry.id;
    this.storybook.expect(this.storybook.chapters.get(`errand-${entry.id}-thanks`));
    const name = kingNameAfter(this.kept.length);
    this.onKept?.(entry, name === nameBefore ? null : name);
  }

  // The promise that is shown while the king plays there.
  shownIn(place) {
    const here = this.open.filter(({ id }) => ERRANDS[id].place === place);
    return here.find(({ id }) => id === this.touched) ?? here.find(({ isKept }) => !isKept) ?? null;
  }

  pack() {
    const { open, kept, nextOfferAt, askAgainAt, visits } = this;
    return { open, kept, nextOfferAt, askAgainAt, visits };
  }

  // Older saves have no promises yet.
  unpack({ open, kept, ...saved } = { open: [], kept: [] }) {
    const isKnown = (id) => Object.hasOwn(ERRANDS, id);
    Object.assign(this, saved, { open: open.filter(({ id }) => isKnown(id)), kept: kept.filter(isKnown) });
  }
}

// ---- pictures for the list
const PORTRAIT = { width: 22, height: 18, headTop: 4 }; // squares; a higher hat moves the face down
const ERRAND_BAR = { width: 40, height: 5 };

// Head and shoulders in a small frame. "parts" are drawn on each other, "middle" and "top" say where the head is.
function drawPortrait(parts, middle, top, share = MOSTLY_EMPTY) {
  const { width, height, headTop } = PORTRAIT;
  const { gold } = PALETTE;
  const layer = new PixelLayer(width, height);
  layer.rect(1, 0, width - 2, height, OUTLINE);
  layer.rect(0, 1, width, height - 2, OUTLINE);
  layer.rect(1, 1, width - 2, height - 2, mixColors(gold[4], '#ffffff', 0.35));
  for (let y = 1; y < height - 1; y += 1) {
    for (let x = 1; x < width - 1; x += 1) if (y > 9 + ditherAt(x, y) * 8) layer.dot(x, y, mixColors(gold[3], '#ffffff', 0.35));
  }
  const whole = new PixelLayer(parts[0].width, parts[0].height);
  parts.forEach((part) => whole.stamp(part));
  const { data } = whole.context.getImageData(0, 0, whole.width, whole.height);
  const firstRow = Math.floor(data.findIndex((value, i) => i % 4 === 3 && value > 0) / 4 / whole.width);
  const usual = { left: middle - width / 2 + 1, above: clamp(firstRow - 2, top - headTop - 4, top - headTop) + 1 }; // of a very high hat only a part is seen
  const { left, above } = fullestPlace(data, whole, usual, share);
  layer.context.drawImage(whole.canvas, left, above, width - 2, height - 2, 1, 1, width - 2, height - 2);
  return layer;
}

// Somebody who has his head in another place than most people would be cut in two. Then the frame moves to where most of him is,
// and it always begins above the highest thing in its middle, because there he has his face.
const MOSTLY_EMPTY = 0.42;
const LONG_NECKS = ['gregory-honk', 'feast-goose', 'sabrina-stilts', 'um-pa-and-pa']; // looks that do not fill much, and are right as they are
function fullestPlace(data, { width, height }, usual, share) {
  const [across, down] = [PORTRAIT.width - 2, PORTRAIT.height - 2];
  const sums = Array.from({ length: height + 1 }, () => new Array(width + 1).fill(0)); // how much is drawn above and left of a square
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) sums[y + 1][x + 1] = sums[y][x + 1] + sums[y + 1][x] - sums[y][x] + (data[(y * width + x) * 4 + 3] > 0 ? 1 : 0);
  }
  const filled = (left, above) => {
    const [x, right] = [left, left + across].map((edge) => clamp(edge, 0, width));
    const [y, bottom] = [above, above + down].map((edge) => clamp(edge, 0, height));
    return sums[bottom][right] - sums[y][right] - sums[bottom][x] + sums[y][x];
  };
  if (filled(usual.left, usual.above) >= across * down * share) return usual;
  let best = { ...usual, score: -Infinity };
  for (let left = -5; left <= width - across + 5; left += 1) {
    const middle = clamp(left + across / 2, 5, width - 5);
    const topOfHead = sums.findIndex((row) => row[middle + 5] > row[middle - 5]) - 1;
    const above = topOfHead - 2;
    const cutOff = sums[Math.max(0, above)][clamp(left + across, 0, width)] - sums[Math.max(0, above)][clamp(left, 0, width)]; // the head of a goose is beside its middle
    const score = filled(left, above) - 3 * cutOff - 2 * above - Math.abs(left - usual.left);
    if (topOfHead >= 0 && score > best.score) best = { left, above, score };
  }
  return best;
}

// Of an animal the front half is shown, there it has its face.
function drawGiver(look) {
  const { legs, body, head } = personSprite(look, { ...STANDING, smiling: true, itemHidden: true }, false, 1);
  const { front, height } = figureOf(look);
  if (look.animal) return drawPortrait([legs, body, head], SPRITE.footX + front - 9, SPRITE.footY - height + 2, LONG_NECKS.includes(look.id) ? 0 : MOSTLY_EMPTY);
  return drawPortrait([legs, body, head], SPRITE.footX, SPRITE.footY - Math.min(24, height - 2)); // children are smaller
}

function drawKingPortrait(goldLevel) {
  const { body, head } = kingSprite(false, goldLevel);
  return drawPortrait([body, head], 12, 8);
}

// Whole squares only: the bar is full when the promise is kept, not earlier.
function drawErrandBar({ count, isKept }, wanted) {
  const { width, height } = ERRAND_BAR;
  const layer = new PixelLayer(width + 2, height + 2);
  const { plaster, green, gold } = PALETTE;
  const paint = (long, ramp, shift) => [ramp[3 - shift], ramp[2 - shift], ramp[1 - shift]].forEach((color, i) => layer.rect(1, [1, 2, height][i], long, [1, height - 2, 1][i], color));
  layer.rect(1, 0, width, height + 2, OUTLINE);
  layer.rect(0, 1, width + 2, height, OUTLINE);
  paint(width, plaster, 1);
  const full = isKept ? width : Math.floor((count / wanted) * width);
  paint(count > 0 ? Math.max(2, full) : full, isKept ? green : gold, -1);
  for (let i = 1; wanted <= 10 && i < wanted; i += 1) layer.rect(1 + Math.round((i / wanted) * width), 1, 1, height, OUTLINE);
  return layer;
}

// The button next to the map, the window behind it, and the line that shows a promise while the king plays for it.
class ErrandList {
  constructor({ button, dialog, line }, { book, places }) {
    Object.assign(this, { button, dialog, line, book, places });
    this.shown = ''; // what stands in the line
    this.list = dialog.querySelector('.errand-list');
    button.innerHTML = pictureOf(drawIcon('list'));
    button.addEventListener('click', () => this.open());
    dialog.querySelector('#errands-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close(); // a tap on the dark area around the window
    });
    dialog.addEventListener('close', () => {
      if (!dialog.classList.contains('is-leaving')) sound.play('button');
    });
    book.onPromise = () => this.welcomePromise();
    book.onKept = (entry, newName) => this.celebrate(entry, newName);
  }

  get isEmpty() {
    return this.book.open.length === 0 && this.book.kept.length === 0;
  }

  // The first promise brings the button, every other one makes it jump.
  welcomePromise() {
    this.call(0.75);
    sound.play('scroll', { volume: 0.35, delay: 0.75 });
  }

  call(delay = 0) {
    this.button.hidden = this.isEmpty;
    if (wantsLessMotion.matches) return;
    this.button.animate({ transform: ['none', 'scale(1.1, .88)', 'translateY(-22%) scale(.96, 1.06)', 'scale(1.07, .92)', 'none'], offset: [0, 0.2, 0.5, 0.8, 1] }, { duration: 560, delay: delay * 1000, easing: 'cubic-bezier(.2, .8, .3, 1)' });
  }

  // The news comes at once where the king plays, and as a stamp as soon as he has a hand free.
  celebrate({ id }, newName) {
    this.hasNews = true;
    this.places.announce(`Promise kept for ${personNamed(ERRANDS[id].who).name}!`, { isKept: true });
    if (newName) this.places.announce(`People call you "${newName}" now!`, { isKept: true });
    if (!this.places.room?.isPlaying) return;
    sound.play('stamp', { volume: 0.5 });
    sound.play('pair', { volume: 0.35, delay: 0.08 });
  }

  // ---- the window
  open() {
    if (this.dialog.open || this.places.veil.isClosing) return;
    const { open, kept } = this.book;
    this.hasNews = false;
    this.dialog.classList.remove('is-leaving');
    this.list.replaceChildren(...open.map((entry) => this.buildRow(entry)));
    const isAllKept = kept.length === Object.keys(ERRANDS).length;
    const restText = isAllKept ? 'Every single promise is kept! Time for a nap.' : 'Nothing to do for anybody! Somebody will ask soon.';
    if (open.length === 0) this.list.innerHTML = `<li class="errand-none">${restText}</li>`;
    this.showKing(kept.length);
    this.dialog.showModal();
    (this.list.querySelector('button') ?? this.dialog.querySelector('#errands-close')).focus();
    sound.play('mapopen', { volume: 0.5 });
  }

  buildRow(entry) {
    const { who, place, task, goal, button: label } = ERRANDS[entry.id];
    const { name, look } = personNamed(who);
    const row = document.createElement('li');
    const bar = drawErrandBar(entry, goal.count);
    row.className = 'errand';
    row.classList.toggle('is-kept', entry.isKept);
    row.innerHTML = `${pictureOf(drawGiver(look))}<span class="errand-who"></span><b class="errand-task"></b><span class="errand-way">${pictureOf(bar)}<b>${entry.count} / ${goal.count}</b></span>`;
    row.querySelector('.errand-who').textContent = name;
    row.querySelector('.errand-task').textContent = task;
    if (entry.isKept) {
      row.insertAdjacentHTML('beforeend', '<span class="errand-stamp">Kept!</span>');
      return row;
    }
    if (!this.isNear(entry.id)) {
      const when = document.createElement('span');
      when.className = 'errand-when';
      when.textContent = evenings.when;
      row.append(when);
      return row;
    }
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer accept';
    button.innerHTML = '<span class="face"></span>';
    button.firstElementChild.textContent = label ?? (place === 'hall' ? 'To the throne' : `To the ${place}`);
    button.addEventListener('click', () => this.goTo(entry.id));
    row.append(button);
    return row;
  }

  // Whether the king can go there now. By day he holds court, and one evening is enough for one place, see court/evenings.js.
  isNear(id) {
    const { place } = ERRANDS[id];
    return place === 'hall' || place === this.places.now || evenings.canGoOut;
  }

  goTo(id) {
    const { place } = ERRANDS[id];
    const isElsewhere = place !== this.places.now && id !== 'four';
    if (isElsewhere) {
      if (place !== 'hall') evenings.goOut();
      this.places.go(place);
    }
    else this.dialog.close();
    if (id === 'four') this.places.openMap();
    if (id === 'seat' && !isElsewhere) wardrobe.open();
  }

  showKing(kept) {
    const next = KING_NAMES.find(([needed]) => needed > kept);
    this.dialog.querySelector('.errand-king').innerHTML = pictureOf(drawKingPortrait(this.places.game.levels.gold));
    this.dialog.querySelector('.errand-name').textContent = kingNameAfter(kept);
    this.dialog.querySelector('.errand-kept').textContent = `${countOf(kept, 'promise')} kept`;
    this.dialog.querySelector('.errand-next').textContent = next ? `A new name after ${next[0]}` : 'There is no better name!';
  }

  // ---- every frame
  update() {
    const { places, button, book } = this;
    button.hidden = this.isEmpty;
    button.disabled = places.mapButton.disabled;
    button.classList.toggle('is-full', Boolean(this.hasNews));
    const isWatching = places.isAway && places.room.tally?.hidden !== true; // the harbour has no tally
    const entry = isWatching ? book.shownIn(places.now) : null;
    const { task, goal } = ERRANDS[entry?.id] ?? {};
    const shown = entry ? `${task}: ${entry.count} / ${goal.count}` : '';
    if (shown === this.shown && this.isShownKept === entry?.isKept) return;
    this.shown = shown;
    this.isShownKept = entry?.isKept;
    this.line.hidden = !entry;
    this.line.textContent = shown;
    this.line.classList.toggle('is-kept', Boolean(entry?.isKept));
  }
}
