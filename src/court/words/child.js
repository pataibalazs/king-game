// The basket on the steps: all the words of the story, see court/child.js. How the rows are written stands in court/weights.js and in
// court/talk.js. Three names in braces are filled in when somebody says them, see named() in court/child.js:
//   {child}  what the king has called her        {last}  what he said to her the last time, from CHILD_WORDS.last
//   {guest}  the one she has answered on the throne
// She speaks in short sentences and takes every word as it is said. A child costs little. The big things come from what she does.
COURT_TEXTS.push(`
# special:child:basket | both | b-4 m1 | m-1
! There is a very small girl in the basket, sire, and she cries. Shall she stay here with us? | She has stopped crying. Now she chews on my helmet. | Then I ask the miller. He has a warm stove and a big heart.
> yes 2 | m2 | You let the girl from the basket stay. She cried until four. Now the whole castle knows her.
> no 3 | m2 | You sent the girl from the basket to the mill. The miller has not slept since. He sings now.
> yes 0 | - | The girl from the basket stays. She holds her blue scarf and a wooden fish.
> no 0 | - | The miller took the girl from the basket. She sleeps between the flour sacks.
# special:child:name | both | b-3 m2 | m1
! The girl still has no name. A wren is a small bird, and very loud. Shall we call her Wren? | Wren! She has sneezed. I think that means yes. | Then Pickle. It is the first thing that she ate.
> yes 2 | m2 | You called the girl Wren. Now the wrens sit at your window, and she shouts back.
> no 2 | b4 | You did not want the name Wren. So the town sent Pickle a present. It was pickles.
> yes 0 | - | The girl from the basket is called Wren now. She slept through it.
> no 0 | - | The girl from the basket is called Pickle now. She slept through it.
# special:child:gate | both | w-4 | m-1
! The little one will crawl down the stairs one day. Shall I build a gate for the hall? I need some wood. | A strong gate with a lock. Nobody gets through that. | Then I tie a bell to her. So we hear where she is.
> yes 3 | m3 | You let the guard build a gate. {child} opened the lock with her wooden fish. She is one year old.
> no 2 | b-4 m2 | You wanted no gate. {child} crawled into the bread store. She slept there, inside a big loaf.
> yes 0 | - | A little gate stands on the stairs. {child} has looked at the lock all day.
> no 0 | - | {child} has a bell now. It rings in rooms where nobody should be.
# special:child:supper | both | b-5 m1 | m-1
! The man outside is hungry, and you have a big supper. May I give him your supper? | Good. You can have my carrot. I only licked it. | Then I will look sad all evening. I can do that well.
> yes 3 | p2 m2 | You gave your supper to the man outside. He came back with his wife. They live here now.
> no 2 | b-6 m1 | You kept your supper. {child} took a pie from the kitchen and threw it to the man. He caught it.
> yes 0 | - | {child} carried your supper out to the man. You had a carrot.
> no 0 | - | {child} looked sad all evening. The cook cried into the soup.
# special:child:sword | both | w-3 | m-1
! That is not fair. May I have a sword, too? Only a wooden one. I want to look after you. | Now you are safe. Do not move. I am practising. | Then I need a book about swords. I will read how to win.
> yes 3 | b6 m1 | You gave {child} a wooden sword. She stood at the bread store all night. The fox went home.
> no 3 | w5 m1 | You gave {child} no sword. She read a book about castles and found your lost woodshed.
> yes 0 | - | {child} has a wooden sword. Three chairs have given up already.
> no 0 | - | {child} has a big book now. She says that it is a sword for later.
# special:child:window | both | g-20 | g-20 m-1
! It was the cat. Really. The cat is very sorry. Do you believe me? | Good. The cat says thank you. It will not do it again. | It was me. How did you know? ...The cat cannot throw. I see.
> yes 3 | g-20 m2 | You believed {child} about the window. The cat has broken a jug and a clock now, too.
> no 3 | g30 m1 | You did not believe {child} about the window. She told the truth, and she helped the glass man for three days.
> yes 0 | - | You believed {child}. The cat has to stand in the corner now.
> no 0 | - | {child} told the glass man that it was her. Her voice was small, but he heard it.
# special:child:toad | both | b-3 | m-1
! My toad is called Norman. He is cold, and he has nobody. May he live in my bed? | He smiled. He always looks like that. But now he means it. | Then he needs another bed. Do not look into your boots.
> yes 3 | b5 m2 | You let Norman the toad stay. He eats all the flies in the bread store. The cook calls him sire.
> no 2 | m3 | You did not let Norman into the bed. {child} put him into your boot. You found him with your foot.
> yes 0 | - | Norman the toad lives in {child}'s bed. She sleeps on the floor, so he has room.
> no 0 | - | Norman the toad may not sleep in {child}'s bed. He looks at you. So does {child}.
# special:child:lessons | both | g20 m-1 | g-20
! I learn it all from paper. May I stop my lessons and look at the real things? | Good. I start with the roof. | Then I ask him everything today. He will be tired.
> yes 3 | b-4 m3 | You let {child} stop her lessons. She looked at the goose house, from inside. The geese are out now.
> no 4 | g50 | You did not let {child} stop her lessons. She can count now. She found a hole in the tax book.
> yes 0 | - | {child} has no lessons any more. The teacher danced on his way home.
> no 0 | - | {child} still has lessons. The teacher asked for a chair and a glass of water.
# special:child:afraid | both | m-1 | m1
! My bed shook. I did not. Are you sometimes afraid, too? You can say it. I tell nobody. | Good. Then it is allowed. I can be afraid and still go. | Never? Poor you. Here is my fish. You can hold him tonight.
> yes 3 | g40 m1 | You told {child} that you are afraid, too. She went into the dark cellar alone. She found a purse there.
> no 2 | m4 | You said that you are never afraid. {child} did not believe it. She sat at your door all night.
> yes 0 | - | {child} heard that kings are afraid, too. She walked home through the dark and sang.
> no 0 | - | {child} gave you her wooden fish for the night. She said that he is good at it.
# special:child:throne | both | m1 | m-1
! I can do that. May I sit on your throne for one guest? Only one. I will be careful. | It is bigger than it looks. Send in somebody, please. | Then I sit with the people who wait. Somebody should.
> no 2 | p2 m2 | You did not let {child} on your throne. She sat with the queue and gave everybody water.
> yes 0 | - | {child} may sit on your throne. The next guest from the town is hers.
> no 0 | - | {child} sits with the queue now. People come early for that.
# special:child:father | both | b-4 | m-1
! I was ill and poor. I put my blue scarf around her, and a wooden fish. I am her father. Do you believe me? | Thank you. I will not take her away. I only want to hear her laugh. | I understand. Tell her that the fish is made of apple wood.
> yes 3 | b8 m3 | You believed Clement. He is {child}'s father. He lives by the river now and brings fish on Sundays.
> no 3 | m-3 | You did not believe Clement. He left a second wooden fish on the steps. {child} ran after him alone.
> yes 0 | - | {child} looked at Clement for a long time. Then she showed him the fish.
> no 0 | - | Clement went away. {child} asked why he knew about the fish.
# special:child:liar | both | b-4 | -
! I was ill and poor. I put a red blanket around her, and a silver spoon. I am her father. Do you believe me? | Thank you! You have a fine house here. So many fine spoons. | No? What a pity. It was such a nice blanket.
> yes 2 | g-60 m-1 | You believed Clement. He was not her father. He left at night with your spoons. {child} counts them all now.
> no 2 | g30 m3 | You did not believe Clement. {child} followed him to the inn. He had nine silver spoons, and some were yours.
> yes 0 | - | Clement sleeps here tonight. {child} asked about her scarf. He said: what scarf?
> no 0 | - | Clement left in a hurry. {child} says that her scarf was never red.

# special:child:captain | both | g-30 m-2 | m2
! The border needs a captain of the guard. I want to do that. I would live there, far away. May I go? | Thank you. You may cry a little. I do it, too. | Then I stay and guard you. Somebody has to.
> yes 4 | g90 m4 | You let {child} go to the border. She caught the robbers of the north road. The traders come again.
> no 4 | g40 m3 | You did not let {child} go. She is captain of your own guard. No spoon has been lost since.
> yes 0 | - | Captain {child} rode to the border. She turned around twice.
> no 0 | - | {child} stays. She is captain of the guard here. The guard is Bartle. He is proud.
# special:child:doctor | both | g-30 m-2 | m2
! I want to be a doctor. The school is far away, behind the sea. I would live there. May I go? | Thank you. My bag is packed already. Wear your scarf. | Then I stay. I will look after you all from here.
> yes 4 | p5 m5 | You let {child} go to the doctors' school. She came through with a box of medicine. The whole town is well.
> no 4 | p3 m3 | You did not let {child} go. She looks after the sick here. She learned it all from the cook and a goose.
> yes 0 | - | Doctor {child} went to the sea with a small bag. She waved until the hill.
> no 0 | - | {child} stays. There is a line at her door already. The first one is a sheep.
# special:child:builder | both | g-30 m-2 | m2
! I want to build machines. The great workshop is far away. I would live there. May I go? | Thank you. I made you a clock. It says when I think of you. | Then I stay. I need your cellar and a lot of rope.
> yes 4 | w12 g40 | You let {child} go to the great workshop. She sent you a saw that works alone. Do not stand in its way.
> no 4 | w8 m3 | You did not let {child} go. She builds in your cellar. The bread is cut by a machine now. So was one hat.
> yes 0 | - | {child} went to the great workshop. Two wheels of your carriage went with her.
> no 0 | - | {child} stays. Something hums in your cellar. She says that this is good.
# special:child:sailor | both | g-30 m-2 | m2
! I want to go to sea. A ship leaves tonight. I do not know where it goes. That is the best part. May I go? | Thank you! I will bring you something. Maybe it is alive. | Then I stay. But I will sit on the roof and look.
> yes 4 | g80 m3 | You let {child} go to sea. A box came from her. It was full of gold, sand and one angry crab.
> no 4 | b8 m3 | You did not let {child} go. She built a boat in the pond. It is very fast. The ducks have moved out.
> yes 0 | - | {child} went to sea. She climbed the mast before the ship had moved.
> no 0 | - | {child} stays. She has put a sail on the roof. The castle leans a little.
# special:child:letter | both | g-20 | m-1
! Her letter says: "You always said no. So I did not ask this time." Shall I ride after her? | I take the old horse. It likes her, too. | Then I leave her window open. It is not cold yet.
> yes 4 | m4 | You sent Bartle after {child}. She did not come back. But she writes to you every month now.
> no 4 | m-3 | You did not send anybody after {child}. A card came from her. There is a house on it, and no name.
> yes 0 | - | Bartle found {child} at the harbour. She hugged him, and then she got on the ship.
> no 0 | - | {child}'s window stays open. Bartle puts a bun there every evening.

# special:child:hello | both | b-2 | m-1
! I am not cross. I only want to see what it is like. May I look at your hall? | It is big and cold. The mill is small and warm. Thank you. | That is the second time. I can count to more.
> yes 3 | b6 | You showed Thistle your hall. The miller sent bread to say thank you. She has drawn a king on it.
> no 3 | m-2 | You did not show Thistle your hall. She told the town that you have no chairs.
> yes 0 | - | Thistle from the mill walked around the throne once. She touched it with one finger.
> no 0 | - | Thistle from the mill looked through the window. There is flour on the glass now.
# special:child:hat | both | g-20 | m-1
! The mayor wants to cook my goose. She did not know that it was a hat. Will you pay for a new one? | She says thank you. She says it very loudly. | Then we hide. You did not see us.
> yes 3 | b5 m2 | You paid for the hat. Thistle's goose found a thief in the mill. She bit him where he sits.
> no 3 | b-4 m1 | You did not pay for the hat. Thistle opened every goose house. The geese walked to the mayor.
> yes 0 | - | The mayor has a new hat. Thistle's goose has looked at it.
> no 0 | - | Thistle and her goose are gone. Something honks under your stairs.
# special:child:roof | both | w-7 | m-1
! My father says that we do not ask the king. So I do not ask. I only stand here. Will you give us wood? | I did not ask, and you did not say no. That is new. | Then we mill in the rain. Your bread will be wet, too.
> yes 3 | b12 m2 | You gave the mill a new roof. Thistle nailed it on herself. The flour is dry, and so is your bread.
> no 3 | b-7 | You gave the mill no roof. The flour got wet. The whole town had soup with lumps.
> yes 0 | - | Thistle pulled the wood home alone. She let nobody help.
> no 0 | - | The miller put an old sail over the mill. In the wind it wants to leave.
# special:child:work | both | b-4 m1 | m-1
! The mill will be mine one day. But I could also work here, with you. Shall I come to the castle? | Good. This time I walk in. No basket. | No again. It is all right. I have a whole mill.
> yes 4 | b10 m3 | You took Thistle into the castle. She looked into every sack. The mice have moved to the mayor.
> no 4 | b6 m-1 | You did not take Thistle into the castle. Her mill is the best in the land. She greets you, but from far away.
> yes 0 | - | Thistle walked in through the big door. She walked slowly, so that all could see it.
> no 0 | - | Thistle went home to her mill. There is a small basket on her sacks now.
`);

TALK_TEXTS.push(`
// Bartle, the guard who found the basket: honest, a bit slow, has never held a baby before
special:child:basket > (hop) Sire! I am Bartle, your guard. There was a basket on the steps! | In it are a blue scarf and a wooden fish. And somebody.
special:child:name > Bartle again, sire. {last} | She holds her wooden fish all day. Nobody may wash it.
special:child:gate > Bartle again, sire. {last} | She crawls after my boot. I walked around the castle, and she came, too.
special:child:letter > (shake) It is Bartle, sire. {child}'s bed is empty, and her window is open. | She left a letter.
// {child}, who says what is so
special:child:supper > {last} | Now I can talk. There is a man outside. He looks at our soup.
special:child:sword > {last} | The guard has a sword. I have a spoon.
special:child:window > {last} | The big window is broken. I saw it. The cat threw a ball.
special:child:toad > {last} | Look, I found a toad. He sat in the rain, all alone.
special:child:lessons > {last} | My teacher says that a ship has a mast. I have never seen one.
special:child:afraid > {last} | There was thunder last night. It was very loud.
special:child:throne > {last} | I have watched you all my life. You say yes, or you say no.
special:child:captain > (nod) {last} | I am grown up now. I know where this castle is weak. It is the kitchen door.
special:child:doctor > (nod) {last} | I am grown up now. I know who is ill in this town, and who only says so.
special:child:builder > (nod) {last} | I am grown up now. I took your clock apart, and it goes better.
special:child:sailor > (nod) {last} | I am grown up now. I have seen all the roofs here. Some of them twice.
// Clement, who is her father, or who is not
special:child:father > (nod) Good day, sire. My name is Clement. I make things of wood. | Long ago I left a basket on your steps.
special:child:liar > (nod) Good day, sire. My name is Clement. I make this and that. | Long ago I left a basket on your steps.
// Thistle, who grew up at the mill
special:child:hello > (nod) Good morning, sire. I am Thistle, from the mill. | I was in the basket on your steps. You sent me away.
special:child:hat > Thistle from the mill, sire. {last} | This is my goose. She has eaten the mayor's hat.
special:child:roof > Thistle from the mill, sire. {last} | The storm took our roof. All of it.
special:child:work > (nod) Thistle from the mill, sire. {last} | I am grown up now. I can carry a sack in each hand.
`);

const CHILD_WORDS = {
  title: 'The Basket on the Steps',
  // What the king did the last time. It stands at the beginning of the next visit.
  last: {
    'basket:yes': 'You let the girl stay. She sleeps well now. We do not.',
    'name:yes': 'You called her Wren. She is as loud as one.', 'name:no': 'You did not want the name Wren. So she is Pickle.',
    'gate:yes': 'It is me, {child}. You built a gate for me. I can open it.', 'gate:no': 'It is me, {child}. You built no gate for me. I have seen everything.',
    'supper:yes': 'You gave your supper away for me. Your stomach was loud.', 'supper:no': 'You did not give your supper away. I gave him a pie.',
    'sword:yes': 'You gave me a sword. I hit nobody. Only a chair.', 'sword:no': 'You gave me no sword. I read the whole book.',
    'window:yes': 'You believed me about the window. The cat did not.', 'window:no': 'You did not believe me about the cat. You were right.',
    'toad:yes': 'You let Norman live in my bed. He snores.', 'toad:no': 'You did not want Norman in my bed. He likes your boot.',
    'lessons:yes': 'You let me stop my lessons. I have seen the roof.', 'lessons:no': 'You did not let me stop my lessons. My teacher is tired.',
    'afraid:yes': 'You told me that you are afraid, too. I think about it a lot.', 'afraid:no': 'You said that you are never afraid. You can keep the fish.',
    'father:yes': 'You believed Clement. He waves when he sees me.', 'father:no': 'You did not believe Clement. I have two fish now.',
    'liar:yes': 'You believed Clement. I have bought new spoons.', 'liar:no': 'You did not believe Clement. You were right.',
    'basket:no': 'You sent me away in a basket.',
    'hello:yes': 'You showed me your hall. I dream of the ceiling.', 'hello:no': 'You did not show me your hall. I looked through the window.',
    'hat:yes': 'You paid for the hat. My goose likes you.', 'hat:no': 'You did not pay for the hat. We hid for a week.',
    'roof:yes': 'You gave us a roof. I look up at it every evening.', 'roof:no': 'You gave us no roof. We built one alone. It is good.',
  },
  // What she does by herself, from the side that is the strongest. Good and bad take turns, and nobody is cross for long.
  doings: {
    brave: [
      ['g50', '{child} stopped a thief on the stairs. He was very tall. She told him to sit down first.'],
      ['w-5 m1', '{child} fought against your old armour. The armour lost. So did the table.'],
      ['m4', '{child} slept in the haunted tower. In the morning the ghost asked for another room.'],
      ['g-30 m1', '{child} told a rich guest that he cheats at cards. He does. He left, and he did not pay.'],
    ],
    kind: [
      ['g-30 m5', '{child} gave all your winter coats away. The town is warm. You are not.'],
      ['p3', '{child} found a lost family on the road. She asked them to stay. They said yes before she had finished.'],
      ['b-6 m1', '{child} told the mice that they may eat, too. They have told other mice.'],
      ['b5 m3', '{child} sat with the old cook all night. He is well again. He bakes twice as much.'],
    ],
    clever: [
      ['g60', '{child} found a mistake in the tax book. It was yours. She was very polite about it.'],
      ['g-30 m1', '{child} took the tower clock apart to see the time. There was none inside.'],
      ['w8', '{child} gave the old saw new teeth. It is twice as fast now, and the carpenter is afraid of it.'],
      ['m-3', '{child} counted the mistakes in the mayor\'s speech. She did it aloud, while he held it.'],
    ],
    wild: [
      ['b-5 m2', '{child} opened the goose house. The geese had a nice evening. The bakers had not.'],
      ['g50', '{child} climbed the old oak and found a purse. A magpie wants it back.'],
      ['g-30 m2', '{child} rode the mayor\'s pig through the market. The pig won. You paid for the pots.'],
      ['m4', '{child} slid down the castle roof on a tray. Now half the town wants a turn.'],
    ],
  },
  // On the throne she answers one guest by herself. A word for the yes, and one for the no.
  throne: {
    whose: 'This guest is for {child}. Listen!',
    brave: { yes: 'You looked into my eyes. So I say yes.', no: 'You look at your shoes when you talk. I say no.' },
    kind: { yes: 'You came a long way for this. Of course. Yes!', no: 'I say no. I am sorry. You can have my apple.' },
    clever: { yes: 'I have counted. It is good for us, too. Yes.', no: 'I have counted twice. It is bad for us. No.' },
    wild: { yes: 'I do not know what will happen then. Yes!', no: 'That is boring. No. Come back with a goose.' },
    poor: 'I looked into the chest. There is not enough in it. No.',
    later: { yes: '{child} sat on your throne and said yes to {guest}. The whole town talks about it.', no: '{child} sat on your throne and said no to {guest}. She waved, too. The whole town talks about it.' },
  },
  // For the king's book: what each answer has taught her.
  taught: {
    'gate:yes': 'to open a lock', 'gate:no': 'to go everywhere', 'supper:yes': 'to share a supper', 'supper:no': 'to throw a pie', 'sword:yes': 'to look after you', 'sword:no': 'to read a thick book',
    'window:yes': 'to blame a cat', 'window:no': 'to say that it was her', 'toad:yes': 'to give up her bed', 'toad:no': 'to hide a toad', 'lessons:yes': 'to climb a roof', 'lessons:no': 'to ask until the teacher sits down',
    'afraid:yes': 'to be afraid and still go', 'afraid:no': 'to lend you her fish', 'throne:yes': 'to sit where she likes', 'throne:no': 'to sit with those who wait',
    'father:yes': 'to forgive somebody', 'father:no': 'to run after somebody', 'liar:yes': 'to count the spoons', 'liar:no': 'to follow a thief',
  },
  sides: { brave: 'Brave', kind: 'Kind', clever: 'Clever', wild: 'Wild' },
  ends: {
    captain: { name: 'Captain of the Guard', yes: '{child} is captain at the border.', no: '{child} is captain of your guard.' },
    doctor: { name: 'The Doctor with the Toad', yes: '{child} is a doctor behind the sea.', no: '{child} is the doctor of this town.' },
    builder: { name: 'Something Hums', yes: '{child} builds machines in the great workshop.', no: '{child} builds machines in your cellar.' },
    sailor: { name: 'Wherever It Goes', yes: '{child} is at sea. Nobody knows where. She likes that.', no: '{child} is the captain of your pond.' },
    letter: { name: 'An Open Window', yes: '{child} left. She writes every month.', no: '{child} left. Her window is still open.' },
    castle: { name: 'In Through the Big Door', yes: 'Thistle works in the castle.', no: 'Thistle works in the castle.' },
    mill: { name: 'A Basket on Every Sack', yes: 'Thistle has the best mill in the land.', no: 'Thistle has the best mill in the land.' },
  },
};
