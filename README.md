# King game

A small pixel art game about a king and his people. Open `index.html` in a browser to play.

On the real site the front page (`front.html`) is at `/` and the game (`index.html`) is at `/play`, see `vercel.json`. Its pictures are made by scripts that need Chrome and `cwebp`:

- `node tools/front/pictures.mjs` takes the pictures of the running game. Run it again when the hall or the numbers look different.
- `node tools/front/drawings.mjs` draws the night with the throne, the picture for links and the icon for phones.

## New in `all-together`

![An old soldier asks for a bench by the fire, a man in black buys the laughter of the market, a thief walks over the roofs, and somebody else sits on the throne](docs/all-together.gif)

[Watch it with sound (110 seconds)](docs/all-together.mp4). The bad night in it is from before: now it asks nothing, see `too-late` below.

![Mr. Hollow, a thief at night, the dough that got up too early, and Lucian Vane on the throne](docs/all-together.png)

![Baron Velvet buys the dog and brings it back, Dagny finds silver, Wim has a ship now, and Moth sits on the roof](docs/four-who-come-back.gif)

[Watch the four who come back, with sound (82 seconds)](docs/four-who-come-back.mp4)

**The story now (26 December): after the end of the world.** Ten people are left on a hill with a museum castle. One of them drove the potato van, so he is the king.

- **The first eight days belong to the founders,** 17 people with about 240 visits in `src/founders/`. One trouble has several people who can help, each at another price, and one answer starts the next visit. The newest stories (`words-5.js`, most of them from day 36 on) are about a mill that is a merry-go-round, who has the most potatoes, a salt cart that does not come back, two merchants, and a love letter for the wrong queen. What happened to the cart is settled when a kingdom begins, and the king can find it out from what he hears.
- **Then the seventeen guests of `play` come,** again and again, with their luck, their magic and the wedding. At this court nobody says how much something costs before the answer, so their questions stand once more without the number in `src/court/words/guests-today.js`, and a no moves something, too. The places open by themselves, eight days later than in `play`.
- **Everybody else joins step by step,** see `NEWCOMERS` in `src/founders/founders.js`: hard times, clubs and the rival with the village, the long stories with the town, and what brings a whole crowd with the city. In the first three weeks a king meets about 40 people, and most of them more than once.
- **The six countries,** see below, are six other groups of survivors, each with a past of its own.

All branches are one now: `play` with everything that was made there until 26 December, and `seventh-chair` with everything below it. Where both had changed the same thing, `play` won. Where a section further down says something else, this one is right.

**From `play`:**

- The login with a Google account, and saving at the server.
- The seven guests of a day with their roles, the plan of the days and the admin page.
- The prices, words and rewards of all guests, and happiness as a fifth number in the panel.
- Debts, the tax collector, unrest, and the ruin when the king does nothing about them.
- The harbour with its chest and its business, and the ranking.
- The trophy room, the book of faces and the keepsakes in the hall.
- The keys `A` and `D`, one button for all sounds, and people without voices.

**From `seventh-chair`:**

- The seventh chair at the Round Table, the five ranks from a hamlet to a capital, and the hard question before each of them. The happiness of `play` decides whether the town is in a good mood.
- The eleven regulars, the liars, the answers that come back some days later, and the small royal tasks. Three to five of the seven places of a day belong to the guest book, and the others to the people of the court and of the long stories.
- The advisor Ottoline, who explains everything on the first day.
- All other places, stories, feasts and games of the older branches.

**Gone,** because `play` has something else for it: the login with a name and a password, the keys `Y` and `N`, the button with three steps, our own trophy room, and the old rules for hunger and for people who leave.

**Three places are gone, too:** the market, the stable and the studio. There was not much to do in them. Their guests come to the hall now. The pictures and films further down are older and still show these places.

**Easier to follow:**

- **New words for everybody.** All 1765 requests, and what people say before them, are written anew: short sentences, one thought in each. Whoever comes says who he is, and whoever comes back says what the king gave or refused the last time.
- **Nobody names an amount before the answer.** One hears what somebody wants and what it is for, and sees how much it was when the king has answered. `tests/plain-words.test.mjs` keeps it so.
- **The name of the story** stands over the words, with a square for every part. A tap on it tells the story so far, one line for each answer. The same list unrolls on the page "Stories" in the king's book.
- **One long story at a time.** The next part comes after two or three days and before all others who wait, so nobody has forgotten how it began.
- **The nights** say plainly what is happening, and whom the king has to thank for the help.

**From the second night (25 December):**

![A tree in the hall, a child who grows up beside the throne, a carriage in the snow, five suspects in a row, and three cells under the stairs](docs/one-night.gif)

[Watch what one night has brought, with sound (3:24)](docs/one-night.mp4)

- **Every kingdom has a cast of its own.** 34 people come again and again, but only three to seven of them tell their story at the same time, so the king still knows what each of them wants. When one has told his, somebody comes whom he has never seen. In 45 days a kingdom meets about eleven of them, and another kingdom meets others. `CAST` in `src/court/regulars.js` holds the numbers.
- **"You have met before"** stands over the words of whoever has been here. A tap lists every visit: the day, what he asked, what the king said and what came of it.
- **Six whom one feels sorry for:** Percival Late brings letters that are thirty years old. Hob Axley was the axe man of the last king and would rather cut hedges. Brother Hush has sworn never to speak and shows what he means. Ansgar Overway is a ferryman without a river. Tatters is a scarecrow whose only friend is a crow. Fern asks for bread, and her brother Thorn has something in his pocket. Each has a sign that tells what helps him, and two ends.
- **Five who do harm:** Silas Compound lends gold and takes the furniture, Miss Pinch collects for three children and has a new hat every time, Vesper Silk does everything for the king and stands a step nearer to the throne after each yes, Judge Crabbe sells laws that make the town grey, and the Magpie says in advance what she is going to steal. All have good reasons and good manners.
- **Twelve who ask in a way of their own:** one is asleep and gets what he dreams of at that moment, one has a fuse and no patience, one sells to whoever bids more, one asks for one thing "and also", and one has no face until somebody gives him one.
- **Quarrels:** two people of the court cannot stand each other, both come on the same day, and the king cannot please them both.
- **Barnaby Wager** bets against the king: "Say no to the next three!" His slate hangs under the goods and keeps the marks.
- **What a no does can be seen.** After a refusal the hall shows it as well: sandwiches fly, apples roll down from a tree, sheep run through, and it rains.
- **20 more nights:** a bull in the pottery market, five polite robbers, a love drink in the well, an elephant who sleeps in the gate. For each bad one there is somebody who can stop the next one, or somebody who only says so.
- **Hard times.** Every two or three weeks something comes over the whole kingdom and stays for five or six days: a frost that burns the furniture, rats, a comet, a second king with a paper crown, a fever of buying snails, and a sneeze that goes round. The hall changes from day to day, every morning something is gone, and two or three of the guests of each day come because of it. How it ends depends on all answers together, and on one good answer to the last question. A good end leaves a small thing on the ledge over the windows. The rules are in `src/court/hard-times.js`, each hard time has a file of its own in `src/court/hard/`.
- **The basket on the steps.** One morning the guard finds a baby. She crawls through the hall, draws on the floor with chalk, gets a wooden sword or a book, and after about 35 days she is grown up. What she becomes depends on small answers: a captain, a doctor, a builder, a sailor. Once she may sit on the throne and answer a guest herself. Whoever sends the basket away meets her again, from the mill. Seven endings, all in `src/court/child.js`.
- **The king's pocket.** Three small slots beside the goods, for things that he gets as thanks, as a reward or by chance, and uses when he wants: a mirror that cannot lie, an ear trumpet for what the queue whispers, a kitchen bell, a loud frog, a penny that doubles the next answer, sleeping powder, a paper hat that makes the guard king for one guest, and a red thread that brings back somebody who was sent away. `src/court/pocket.js`.
- **What became of them.** On the last evening of a reign the book has a few more pages. One after the other the people come back whom the king has answered, and each page says in two short lines what he did and what became of it: a miller who bakes, a robber who writes letters, an empty house with a light in it. Every line is true, because it is only told when the answer was really given. About 380 lines for 83 people. `src/life/fates.js`.
- **Who was it?** Some mornings begin with bad news: the big cheese is gone, the bell does not ring, somebody has eaten the birthday cake. Then the whole day belongs to the case. Everybody who comes has a wish of his own, as always, and one of them is it. One clue lies on the table in the hall, one comes from a witness, and only one person has both; what was heard hangs on a slate. In the evening the suspects stand in a row, and the king points at one of them or lets them all go. Then comes the harder question: what to do with somebody who had a reason. Twelve cases with two truths each, and a very polite thief who leaves his card.
- **Three cells under the stairs.** The guard brings somebody whom he has caught, first those who have really cheated this king. Lock him up, or let him run? Behind a small door in the steps of the throne three people can sit, and once a day the king listens to one of them: a man with a leg that only hurts when somebody looks, a painter who paints himself a window, two brothers who say that they are one. Three of the fourteen have done nothing, and whoever looks closely sees it at once. The cat lies down beside those who tell the truth. `src/court/cells.js`.
- **What the town calls him.** On every seventh evening the town looks at the last answers of the king and gives him a name: the Fox, King Yes-Yes, the King with the Locked Chest, the Feared. Nib the sign painter hangs a board with it beside the throne, if he may. Then other people come: to the Fox the liars who want to compete, to King Maybe two people who have waited since Tuesday. A name only goes away when the king answers differently. Twelve names, 36 visits, `src/court/byname.js`.
- **The Club of No and the Society of Yes.** Those whom the king has refused find each other at the inn and elect a president. Those who got a yes thank him until it hurts. Both send somebody to the hall with wishes of their own, and their members are the people who have really stood here, with a small badge. In the end there is a wedding, a school for asking, one club for both, or a march past the window. `src/court/clubs.js`.
- **They say that the king...** One of his answers goes round the town, and in every mouth it gets bigger: he gave a man soup, he cooks the soup himself, he IS a soup. Then somebody comes because he believes it, with a very large spoon. The king can play along or tell the truth, and both have consequences. The book shows the true answer beside the last version. `src/court/rumours.js`.
- **The king travels.** About every two weeks somebody asks him to come and see for himself. On the next day there is no hall: he sits in his carriage, the land runs past, and seven people stand at the side of the road, one after the other. Whoever gets in sits there until the end, a wheel can break, the dark wood is shorter than the river, and what he answers decides what waits when he arrives. Four journeys through fourteen lands: over the hills, to the sea, into the snow and to the neighbour. `src/court/journey.js`, `src/court/journeys/`.
- **Somebody on the stool.** For a week somebody sits beside the throne and says in one short line what he thinks of each guest: an aunt who finds every man too thin, a jester with one joke, a general who smells spies, a goose, the ghost of an old king, a poet, an heir who practises, and a mirror on red shoes. Each of them follows one law that one can find out, and then he is useful, or one knows that he is always wrong. `src/court/stool.js`.
- **The feasts of the real calendar.** From 24 December to 6 January a tree stands in the hall. It gets one ornament for every yes, it snows, and the dog wears a scarf. A page brings presents: open it, or give it to the next one in the queue? On Christmas Eve everybody whom the king has helped stands in the yard with a candle. Three promises at New Year are watched for five days. There is one guest and one thing in the hall on 14 February, 1 April, at Easter, on the longest day and on 31 October. `src/life/feast-days.js`.
- **Days with a rule of their own.** About once a week the hall is another one, and a window says in the morning which rule holds: all fools say the opposite of what is true, there is ink for three yeses, only children come, the king lies in bed, the hall is open at night, another king sits on the throne, nobody comes and the broom begins to talk, bees sleep in the crown, or the king has lost his voice. There are nine such days with 72 people of their own. Whoever keeps the rule in mind does well. `src/life/special-days.js`.
- **The queen from the other hill.** Queen Judith comes every few days with one small question: may she pay for the roses that her goat ate, will he build the other half of a bridge, does he like her song? She remembers every answer, and she likes an honest no better than a friendly lie. A chess board stays on the steps, and one piece moves between her visits. It ends in one of five ways, from a wall between the hills to a second throne. `src/court/queen.js`.
- **The long swap.** A boy gives the king a button for an old spoon. The button hangs on a hook beside the throne, and from then on somebody always wants what hangs there: a sock, half a boat, a goose that counts, a horse, a cloud. It ends with something very big, or with a king who says no twice. 28 things, 60 people, eight ends. `src/court/swap.js`.
- **The statue under the cloth.** Magda Chisel asks one thing after the other: does he hold a sword or a bun, shall the nose be honest? The cloth grows with every answer, and one day it falls. More than a thousand statues are possible, and birds eat the one of bread. `src/court/statue.js`.
- **It is easier to follow.** The ribbon after an answer and the lines of the evening say whose news they are.
- **No amounts, no hints, also in the windows:** the laws, the servants and the four feasts of the year say in words what they are about. The feasts are real decisions now, and what came of them is told in the evening. The spy coughs when somebody hides something, but he does not say what.
- **34 new sounds**, from the beads of Silas Compound to a choir of owls.

**New since the merge:**

![A thief at night, Lotte Loop who stops him with a thread, a question in the kitchen, and a ceiling that comes down](docs/too-late.gif)

[Watch the bad nights and the evenings outside the hall, with sound (98 seconds)](docs/too-late.mp4)

- **People come to the point.** One short bubble says who somebody is and what has happened, and then comes the question. In the newest stories everything stands in one single text, as with the guests of today: the joke and the request together. `first-people.html` shows all words of the first people and what they change, like `characters.html` does it for the guests. Only a longer matter has two bubbles. Whoever was refused remembers it and begins in another way. The villagers talk about the town: about debts, hunger, empty houses, and about a chest that does not close any more. A tap or `Space` goes on.
- **Thirteen new people** come again and again. Some are rogues: Mr. Hollow buys the laughter of the market, Rosalind Glove is paid so that nothing breaks, and Doctor Balm finds a new illness every week. Some are hard to send away: Nella lights a lamp for her father every night, and Sergeant Marrow always asks for a friend. And Tilda Twopenny is just passing whenever bread, wood or gold is missing.
- **Four of them show that an answer does not end with the evening:**
  - *Baron Velvet* offers a fortune for whatever the king loves: the dog, the cat, the hen, the goose, the ghost or the small dragon. What is sold is really gone from the hall. Some days later he stands there again, and the dog does not eat.
  - *Dagny Underfoot* digs for silver under the yard. She wants money three times, nobody sleeps, and then it pays. Behind the silver something breathes.
  - *Wim Wetfoot* asks for one log to dry his shoes. Twenty days later he comes back, and he has forgotten nothing.
  - *Moth* is a thief with a reason. Whoever lets her go twice gets the best guard that a night can have.
- **A no counts, too.** Before, more than half of all refusals only cost a little happiness. Now every one of them does something: the man with the kite runs down the stairs and blows the buns into the moat, a refused liar stamps out, and a bad bridge that was never built saves the price of a cart. 954 refusals have got a consequence, and more than 1500 new lines tell it.
- **More different faces.** On every fifth day somebody comes whom the king has never seen, and whoever has told a lot comes less often.
- **A great story.** Lucian Vane wants the seventh chair, too. It goes on in every rank, in 32 visits, and it ends in one of four ways.
- **Money runs out.** The guard and the clerks want their wages every morning, and a new rank has to be paid. A king who saves for too long pays higher prices, and his people ask what the full chest is for. Now a yes is right in about four of ten cases, and some of the nicest offers have a price that comes later.
- **What happens at night.** On about two of five evenings something happens after dark: a thief, a fire, a caravan. Half of it comes from an answer some days before. After a good night the king can thank somebody. **After a bad one it is too late:** nobody tells him why, there is nothing to press, and the window only lists what is gone.
- **The people who come afterwards.** One or two days after a bad night somebody stands in the hall who says that he can stop it: Lotte Loop with a ball of string against the thief, Hedda Crook with a very small dog against the wolves, Major Blare with nine trumpets. There are 28 of them, and eleven are frauds or have a very bad idea. Whoever really can do it stands there when the trouble comes back, and drives it away. Whoever sends him home, or trusts the wrong one, may have the same guest in the dark again.
- **The evening** shows each guest of the day with what the answer has moved, and the best moment.
- **Rows of answers:** "Say no seven times in a row", a chain that grows, and at the end one of three chests.
- **New music:** a small band plays four tunes in turn in the hall. There is one for the evening and one for bad times, and in a city more players join in.

**The countries around us:** the side "The neighbours" of the map is a real map now, and another one in every kingdom. How it belongs together with the town, the army and the battle is in [docs/realm-design.md](docs/realm-design.md).

- **Six countries with borders,** a coast, hills, woods and rivers. Two rulers of the Round Table who had no land yet have some now: King Alder has the Woods, and Queen Amara has the Dunes. Each country has an army and one thing that nobody else is good at. `src/realm/map-maker.js` makes all of it from one saved number.
- **One number for what they think of us,** from -100 to +100, with a word for it on the map. The hearts, the letters, the gifts and the pranks of the neighbours read it, too. A tap on a country tells who rules it and what it remembers.
- **62 new requests.** What pleases the Hills often annoys the Woods. Whoever is trusted is offered an alliance, and an ally shares what he is good at. Whoever makes somebody angry again and again gets three messages, and the third one is the last question before a war.
- **Soldiers who are people.** Nobody can be bought. Recruits come to the hall when there are beds in the barracks, and they want soup, shoes and a day off. Captain Holt speaks for them. `src/realm/army.js`.
- **A war comes to our wall.** The enemy needs three days. Until then the captain wants to call the people of the town, and somebody whom the king was good to offers his help, even a dragon. `src/realm/war.js`.
- **The battle on the grid:** ten by six squares, with the hills, trees and ponds of that border, and with the wall, the towers and the stakes of our town. The king sees what is at stake, may move his squads, and then it runs by itself for about 20 seconds. `src/battle/`.
- **Some do not come home.** A battle costs people, and in the days after it somebody stands in the hall because of it. A battle that is won brings gold and fields, which one can see on the map.

This branch also has everything from `seventh-chair`:

## New in `seventh-chair`

![The advisor explains the job, a gambler shows her coin, a dragon wants bread or it sneezes, and four rulers raise their hands](docs/seventh-chair.gif)

[Watch it with sound (93 seconds)](docs/seventh-chair.mp4)

![The regulars of the court](docs/seventh-chair.png)

The game has a goal now, and the way there is made of decisions. Six rulers sit at the Round Table, and the seventh chair is empty.

- **Every answer has a price,** and nobody shows it: the buttons only say yes and no in the words of the visitor. What he wants stands in what he says, but not how much, and what comes of it is seen afterwards. Many answers come back some days later, as good news or bad news.
- **The mood of the town** goes up and down with the answers. Happy people bring friends and pay more taxes. When nobody smiles any more, the town packs its things, and after three days the crown goes to an heir, who begins one rank lower.
- **Five ranks,** from a hamlet to a capital. Before each new rank a ruler comes with one hard question, and the answer is a law for good. In the capital four of the six rulers have to raise their hands.
- **A short day.** Five or six visitors, then it is evening. The light moves on with every answer: the sun goes over the hills, its light wanders over the floor, and the last visitor speaks at dusk.
- **Eleven regulars** come back again and again, and each has one law that can be found out. A gambler holds a coin, and it is good to look at the coin. A dragon does not fit through the door. A cat says nothing at all. A colonel builds a wall, and a child asks for one coin and grows up.
- **Liars.** Fabian Falseface comes with ten moustaches, and 14 others lie too. Ten honest people look just as strange.
- **Small royal tasks** hang under the goods, one at a time: "Say no 5 times", "Somebody will lie to you". They pay, and they tempt the king to answer in another way than usual.
- **Fast:** `Y` and `N` answer, `Space`, `Enter` or a tap goes on.
- **Evenings out:** the harbour, the kitchen and all the other places are still there. The king may visit one of them in the evening, when the last visitor has gone.
- **The matter of the evening:** in the kitchen, in the forest and at the inn somebody has a question first. 35 of them, and every answer changes the round: a hotter oven, a tree that counts three times, a game for money. Most of them come back some days later. A good round pays as much as an answer in the hall, and it grows with the kingdom.
- **The cellar at one's own risk.** What the king digs out lies in a basket until he goes up with it. The beam above his head warns him: dust, a crack, small stones, a groan. Whoever digs on may lose the whole basket. New props cost wood, and what stands on the shelf brings people to the hall or news to the town.
- **The snail post pays more** in a larger kingdom.
- **Sound:** 168 new or better sounds. The button in the corner has three steps now: sounds, sounds with voices, and nothing.

From `play` it already has the six changes of 24 December: the hall that is empty in the evening, the darker queue, houses on their own ground and the silent voices.

This branch also has everything from `online-play`:

## New in `online-play`

Play it here: [king-game-eosin.vercel.app](https://king-game-eosin.vercel.app)

![A new king gives a name and a password, rules for a while, and goes on with the same guest on a phone](docs/online-play.gif)

[Watch it larger (36 seconds, without sound)](docs/online-play.mp4)

![The scribe asks who rules here, and which of two kingdoms shall stay](docs/online-play.png)

- **A name and a password, nothing else.** There is no e-mail address, so nobody can send a new password. Whoever does not want a name plays as before, and everything stays in the browser.
- **The kingdom follows the player.** It is saved every 45 seconds and when the page is left. On another device it goes on at the same guest.
- **Two devices never write over each other.** If somebody has played on both, the game shows both kingdoms and asks which one shall stay.
- **Without a connection** the game goes on as always and sends the kingdom later.

How it works: `src/online.js` copies what the browser remembers to a small Postgres database at Supabase. The tables are not open to anybody. The page can only call the four functions in `supabase/migrations`, passwords are kept as bcrypt hashes, and wrong guesses make the guard slower. For a database of your own, run the migration in a new Supabase project and put its address and its publishable key into `src/online-config.js`. With an empty address there is no login at all.

This branch also has everything from `snail-post`:

## New in `snail-post`

![A letter gets a seal, a cat is faster, an oven and a machine fall in love, and forty stools run through the hall](docs/snail-post.gif)

[Watch it with sound (72 seconds)](docs/snail-post.mp4)

![The new guests](docs/snail-post.png)

- **The snail post:** 30 people and things write to the king, from the troll under the bridge to his own left foot. He answers with three strips of paper, and the three together decide how it ends. Then he presses his seal into the hot wax. Who waits too long finds out that the cat is faster.
- **Three racing snails** carry the answers. They crawl through the throne room while the king works, and some days later they bring back a postcard. There are 92 postcards for the wall.
- **14 guests who have had enough of being only a thing:** a bang that has not happened yet, a proud soup, a waltz with six feet and a letter that looks for its grandma.
- **Three long stories with 11 endings:** a machine falls in love with an oven, the dancing goose sings at the opera, and two chairs must never stand side by side. Each of them leaves something in the hall.

This branch also has everything from `feasts-and-inventions`:

## New in `feasts-and-inventions`

![A machine that makes a moon out of cheese, a food fight at the royal supper, a dance with a goose, and a sledge with fourteen guests](docs/feasts-and-inventions.gif)

[Watch it with sound (88 seconds)](docs/feasts-and-inventions.mp4)

![The feasts of the four seasons](docs/feasts-and-inventions.png)

The machine, the supper, the dance and the sledge in these pictures are no longer in the game, see the next section.

This branch also has everything from `dreams-and-music`:

## New in `dreams-and-music`

![A flying bed, a cat as large as a house, an orchestra with a door in it, and a picture painted by the king](docs/dreams-and-music.gif)

[Watch it with sound (85 seconds)](docs/dreams-and-music.mp4)

![The new guests](docs/dreams-and-music.png)

The dreams of the king and the four games on feast days, the workshop, the music room, the royal supper, the royal ball, the garden, the pillow war and the old town square, which the pictures here, above and below still show, are no longer in the game: the stories come first.

- **24 guests and five long stories for the newer places:** a piece of soap that gets smaller, a question mark that wants to be straight, moles with an embassy, a street on holiday and a goose who becomes mayor.

This branch also has everything from `living-kingdom`:

## New in `living-kingdom`

![The town square, the garden, the cellar, the stable, a dragon with hiccups, a pillow war and the king's book](docs/living-kingdom.gif)

[Watch it with sound (83 seconds)](docs/living-kingdom.mp4)

![The new people: guests of the seasons, secret guests, builders, the royal court and the neighbours](docs/living-kingdom.png)

- **Three new places:** the cellar, the trophy room and the town. The trophy room and the ruins of the town are there from the first day, and for the cellar a visitor asks. The map has three sides now: the kingdom, the castle and the neighbours.
- **The town** begins as a ruin inside a broken wall. One after the other, twelve people come to the hall and ask for a building: the market, the woodcutter, the windmill, the bakery, the smithy, the tavern, the houses, the chapel, the stonemason, the stable, the barracks and the wall. After a yes it stands there, and a tap on it shows its level, what it brings and what the next level costs. Every building has three levels, and the rank of the kingdom decides how high it can go. The harvest comes every season. The wall and the barracks keep thieves out, and a bad night can take a level away. The small town on the map grows with the real one.
- **The cellar:** a mine under the castle where the ceiling warns before it comes down (table at the top of `src/rooms/cellar.js`, simulation in `tools/balance/cellar.js`).
- **Trouble:** fire, a flood, robbers and a dragon with hiccups. The king helps with a small game, or he sends the guard.
- **Quarrels:** 16 pairs who both speak, and the king says who is right. The loser comes back some days later.
- **Decrees and the court:** 36 silly laws for one day, and 10 people who want to work for the king.
- **Neighbours:** four kingdoms with letters, presents and trade.
- **Seasons:** six days each, with four feasts and 16 guests who come only then.
- **The king's book:** everybody who has been in the hall, all stories, the court, the decrees, and a chapter about the king every seven days. After 28 days there is one of ten endings, and he may rule on.
- **Secret guests:** 12 of them, each with a riddle in the book.
- **Kingdom of the day:** eight guests, the same for everybody, and one score.

This branch also has everything from `more-stories`:

## New in `more-stories`

![New guests, things that happen in the hall, a present, fishing and the view after many stories](docs/more-stories.gif)

[Watch it with sound (1 minute)](docs/more-stories.mp4)

![The new guests and the people of the new stories](docs/more-stories.png)

- **It happens in front of you:** when the king has answered, the hall shows what the visitor was talking about. Mice put to sea in nutshells, pies fly at the king, the giant sweeps and everybody hops. 37 kinds of small shows, for nearly every chapter of the stories and more than half of the guests' visits.
- **What an answer brings:** a ribbon tells the news, the goods and the story with its parts. All 17 long stories have named endings, 48 in total.
- **Presents:** whoever thanks the king for a kept promise brings three parcels, and he may open one. There are 24 kinds.
- **Guests and stories:** 28 more guests and eight more long stories with 62 chapters and 17 people. Each kingdom gets the stories in an order of its own.
- **Things that stay:** eight more, such as a circus, a stuck rainbow and the parliament of the mice. All 17 bring something small every morning.
- **Fishing:** 22 things to pull out of the sea instead of only bread, and a board that shows which ones are still missing.
- **Balance:** the town eats supper in the evening, everyday visitors bring more often what is missing, and the numbers of all guests are new. In a normal game bread stays between 45 and 70 now, and wood no longer runs out.

This branch also has everything from `more-guests`:

## New in `more-guests`

![New guests, a dragon that hatches, promises and the evening in the hall](docs/more-guests.gif)

[Watch it with sound (41 seconds)](docs/more-guests.mp4)

![The sixty new guests](docs/more-guests.png)

- **Guests:** 60 new ones with drawings of their own, 216 visits in all: travellers, fairy tales, town people and creatures. They use the guest book of `src/quests/`, so they come back like the others. A day has eight decisions now, five of them from the guest book.
- **Long stories:** nine, with 60 chapters and 16 new people. A no often leads to another chapter too, and six stories have more than one ending.
- **The king's promises:** 31 tasks that the king does himself, in the kitchen, forest, inn, harbour or hall. A list shows them, and whoever asked comes back with thanks. The king gets a new name now and then.
- **Things that stay:** what happens in the long stories can be seen in the hall afterwards, or through its windows.

This branch also has everything from `places-and-harbour`:

## New in `places-and-harbour`

![The map, the harbour, the kitchen, the forest and the inn](docs/places-and-harbour.gif)

[Watch it with sound (34 seconds)](docs/places-and-harbour.mp4)

- **Map:** the button at the top right leads out of the throne room. A visitor asks for each place, and a yes opens it.
- **Trophy room:** the round tower next to the castle is open from the first day. Its shelves keep what guests leave behind after a yes, and a glass case shows the royal seals.
- **Harbour:** trading ships earn gold all the time, also while the king is somewhere else. There are five ships, upgrades, a crane, a lighthouse, fishing and a sea festival.
- **Kitchen, forest and inn:** catch rolls for bread, chop trees for wood and find pairs of cards for new people. The first round of a day counts.
- **People:** new visitors with stories of their own, and villagers with 15 different jobs.
- **Saving:** the kingdom is saved in the browser and goes on where it stopped.

This branch also has everything from `motion-sound-stories`:

## New in `motion-sound-stories`

![The same moments before and after](docs/motion-sound-stories.gif)

[Watch it with sound (19 seconds)](docs/motion-sound-stories.mp4)

- **Motion:** people, animals and the king move in parts: feet, body and head. Goods fly between the visitor and the numbers.
- **Queue:** wide animals get the room they need, so nobody stands inside somebody else.
- **Keys and taps:** A accepts, D refuses, space or Enter goes on to the next day. A tap in the hall shows the whole sentence, and after an answer it brings the next guest at once (`src/hall-input.js`).
- **Night and morning:** the evening brings what guests have promised (at once, that evening or in parts for some days, see `src/quests/timings.js`), counts up the day and tells its news. Today's guests stand under it, bright after a yes and in the shade after a no. In the morning houses rise one by one, then the richer hall arrives behind a band of light.
- **Sound:** music, effects and a voice for each of the 117 guests, with a button to turn it all off. 25 of the animal sounds are only stand-ins for now.
- **Stories:** eight new visitors, put together from the existing hats, clothes and items. Answers lead to later chapters.

`style.css`, `src/cast/` and `src/quests/` are unchanged. The interface motion is in `motion.css`.
