// "Who was it?" The words of the small cases of court/cases.js. In the morning somebody runs in, because something has happened in the
// night. Three or four guests of that day are suspects, one is a witness, and in the evening the king points at one of them.
//
// CASES.cheese = {
//   title       the question of the case, it stands on the slate
//   caller, suspects, witness      who comes, see CASE_PEOPLE in cases-people.js
//   isCallerSuspect  the caller stands in the row, too (optional)
//   from        so many cases come before it (optional), and "chapter" is a visit of the polite thief
//   culprits    who can have done it: { why, buttons, seen } each
//                 why       he tells the truth, bubble | bubble. His question after it is the row "cheese+end-poppy"
//                 buttons   yes and no to that question
//                 seen      the line of the next morning, when the king has pointed at somebody else
//                 speaker   somebody else who speaks for him, and "name" stands over that line then (optional)
//   truths      one of them is true, by chance. Each of them has other clues:
//                 who       the culprit, two who did it together: 'bruna doug', nobody: '' and "by" says
//                           what it was then, or the caller himself
//                 needs     the two signs that only the culprit has
//                 news      what the caller says | in bubbles, and "sign" is what the slate keeps of it
//                 saw       what the witness says | in bubbles, "note" for the slate, and "more" when the king has promised something
//                 clues     suspect: 'signs | what he says | note'. Some signs can be seen on him too, see CASE_MARKS
// }
// The two clues are always simple: one lies at the place, one comes from the witness, and only one person has both.
//
// What everybody asks for on that day is an ordinary matter with a price, and its row stands below: "cheese" is the question of the caller,
// "cheese+poppy" the one of a suspect, "cheese+saw" the one of the witness.
const CASES = {};
const CASE_END = { solved: 'g60 m3', wrong: 'm-3', seen: 'g-40 m-2' }; // in a hamlet, as in weights.js

// ================================================================ the big cheese
CASES.cheese = {
  title: 'Who bit the big cheese?', caller: 'greta', suspects: ['poppy', 'gus', 'otto'], witness: 'toby',
  culprits: {
    poppy: {
      why: 'It was me. For twenty years I have baked the bread for that cheese. | Everybody says: what a cheese! Nobody ever gave me a piece.',
      buttons: ['She must pay', 'Let her go'], seen: 'Poppy the baker ate the rest of the big cheese at dawn. It was her! You pay for a new one.',
    },
    gus: {
      why: 'It was me. The milk for that cheese came from my cow. | I only wanted to know how she is. She is well. She tastes of clover.',
      buttons: ['Bring milk', 'Pay for it'], seen: 'Farmer Gus gave the rest of the big cheese to his cow at dawn. It was him! You pay for a new one.',
    },
  },
  truths: [{
    who: 'poppy', needs: 'gap apron',
    news: 'I am Greta, the cheese maker. Somebody was in your kitchen last night! | Look at my big cheese! There is a bite in it, as big as a hat. | And look, there is a gap in the bite. The thief has lost a tooth.',
    sign: 'The bite has a gap. The thief has lost a tooth.',
    saw: 'I am Toby. I came in to look for my frog. It was dark. | Somebody stood at the cheese. I saw a white apron. I saw no face.',
    note: 'He saw a white apron in the dark.', more: 'And the apron was not round. It was a thin person.',
    clues: {
      poppy: 'gap apron | Poppy the baker here. A tooth fell out last night. Look, it is in my apron. | Has lost a tooth. Wears an apron.',
      gus: 'gap | It is me, Farmer Gus. A plum stone took my tooth. Aprons are for bakers, I say. | Has lost a tooth. Never wears an apron.',
      otto: 'apron | Big Otto, the butcher. I even sleep in this apron. And look, all my teeth! | Wears an apron. Has all his teeth.',
    },
  }, {
    who: 'gus', needs: 'gap mud',
    news: 'I am Greta, the cheese maker. Somebody was in your kitchen last night! | Look at my big cheese! There is a bite in it, as big as a hat. | And look, there is a gap in the bite. The thief has lost a tooth.',
    sign: 'The bite has a gap. The thief has lost a tooth.',
    saw: 'I am Toby. I came in to look for my frog. It was dark. | Somebody ran out of the kitchen. There is mud on every step. My frog likes it.',
    note: 'The thief left mud on the steps.', more: 'And he was thin. He ran out through the small door.',
    clues: {
      poppy: 'gap | Poppy the baker here. A tooth fell out last night. My shoes? Only flour, as always. | Has lost a tooth. Clean shoes, only flour.',
      gus: 'gap mud | It is me, Farmer Gus. Sorry for the mud on your floor. And a tooth is gone, too. | Has lost a tooth. Mud on his boots.',
      otto: 'mud | Big Otto, the butcher. Mud, I know. A pig ran away. But look, all my teeth! | Mud on his boots. Has all his teeth.',
    },
  }],
};

// ================================================================ the old king's picture
CASES.picture = {
  title: 'Who painted a moustache on the old king?', caller: 'humphrey', suspects: ['robin', 'ben', 'woody'], witness: 'florian',
  culprits: {
    robin: {
      why: 'It was me. I sing under that picture every evening. He always looks so angry. | Now he looks like my uncle. My uncle liked my songs.',
      buttons: ['Wash it off', 'Leave it there'], seen: 'Robin the bard painted a moustache on the old queen, too. It was him! You pay the painter.',
    },
    ben: {
      why: 'It was me. I knew the old king. He had a moustache, and he was proud of it. | The painter forgot it. I was a boy then. I have waited for thirty years.',
      buttons: ['It may stay', 'Wash it off'], seen: 'Ben the carpenter came back at dawn to paint the eyebrows. It was him! You pay the painter.',
    },
  },
  truths: [{
    who: 'robin', needs: 'blue song',
    news: 'Humphrey, your night watch. I walked past the old king\'s picture this morning. | He has a moustache! He never had one. It is blue, and it is still wet. | Whoever did that has blue fingers today.',
    sign: 'The paint is blue and wet. Blue fingers!',
    saw: 'I am Florian. I sit still for painters. I sat here all night, and nobody saw me. | Somebody stood at the picture in the dark. He sang while he painted.',
    note: 'He sang while he painted.', more: 'And he had no beard. The moon was on his chin.',
    clues: {
      robin: 'blue song | Robin the bard! Blue fingers? My pen leaks. I sang all night long. | Blue fingers. Sang all night.',
      ben: 'blue | Ben the carpenter. I painted a door blue. No, I never sing. Dogs cry when I sing. | Blue fingers. Never sings.',
      woody: 'song | Woody, from the forest. I sang at my window last night. My hands are clean. | Sang last night. Clean hands.',
    },
  }, {
    who: 'ben', needs: 'blue sawdust',
    news: 'Humphrey, your night watch. I walked past the old king\'s picture this morning. | He has a moustache! He never had one. It is blue, and it is still wet. | Whoever did that has blue fingers today.',
    sign: 'The paint is blue and wet. Blue fingers!',
    saw: 'I am Florian. I sit still for painters. But last night I fell asleep. | This morning I saw the chair under the picture. There is sawdust on it.',
    note: 'There is sawdust on the chair under the picture.', more: 'And it did not smell of the forest. Only of paint.',
    clues: {
      robin: 'blue | Robin the bard! Blue fingers? My pen leaks. But my coat is clean. A bard must shine. | Blue fingers. A very clean coat.',
      ben: 'blue sawdust | Ben the carpenter. I painted a door blue. Sorry, sawdust falls out of my sleeves. | Blue fingers. Sawdust in his sleeves.',
      woody: 'sawdust | Woody, from the forest. I bring sawdust everywhere. Paint? I only know brown. | Sawdust everywhere. Clean hands.',
    },
  }],
};

// ================================================================ the second crown
CASES.crown = {
  title: 'Who took the second crown?', caller: 'wilhelmina', suspects: ['granny', 'gilbert', 'marnie'], witness: 'prudence',
  culprits: {
    granny: {
      why: 'It was me, dear. The poor crown looked so cold in the night. | So I took it home and knitted it a little cap. With ears.',
      buttons: ['It may keep it', 'Take it off'], seen: 'Granny Purl came past with a knitted crown. The real one was inside. You pay for the washing.',
    },
    gilbert: {
      why: 'It was me. My pudding always falls over. I needed something round with points. | So I made it in your crown. It was the best pudding of my life.',
      buttons: ['Never again', 'Cook on'], seen: 'Gilbert ate a pudding with points for breakfast. It was him! You pay to get the crown clean.',
    },
  },
  truths: [{
    who: 'granny', needs: 'wool wet',
    news: 'I am the Duchess of Highcone. I came to look at your second crown. One compares. | The cushion is empty! Only a thread of red wool lies on it.',
    sign: 'A thread of red wool lies on the cushion.',
    saw: 'I am Prudence. I never look out of my window. But last night I did. | Somebody ran home in the rain. The shoes went squish, squish.',
    note: 'The thief ran through the rain. Wet shoes!', more: 'And there was no smell of fish.',
    clues: {
      granny: 'wool wet | Granny Purl, dear. I knit with red wool this week. My shoes are wet. Such rain! | Knits with red wool. Wet shoes.',
      gilbert: 'wet | Gilbert, the cook. Soup ran into my shoes. They are still wet. Wool? In a kitchen? | Wet shoes from the soup. No wool.',
      marnie: 'wool | Marnie, with fresh fish. I mend my nets with red wool. My feet? Dry! Good boots. | Red wool in her nets. Dry feet.',
    },
  }, {
    who: 'gilbert', needs: 'butter bump',
    news: 'I am the Duchess of Highcone. I came to look at your second crown. One compares. | The cushion is empty! And there is butter on it. Butter!',
    sign: 'There is butter on the cushion.',
    saw: 'I am Prudence. I never listen at doors. But last night I did. | Somebody fell down the castle stairs. Then he said a very bad word.',
    note: 'The thief fell down the stairs.', more: 'And there was no smell of fish.',
    clues: {
      granny: 'butter | Granny Purl, dear. I had butter bread in bed. Then I slept until noon. | Butter on her fingers. Slept until noon.',
      gilbert: 'butter bump | Gilbert, the cook. Do not look at the bump on my head. I put butter on it. | A bump on his head. Butter on his hands.',
      marnie: 'bump | Marnie, with fresh fish. A barrel fell on my head. Butter? I never eat butter. | A bump from a barrel. Never eats butter.',
    },
  }],
};

// ================================================================ the goose with the chain
CASES.goose = {
  title: 'Who gave the goose the mayor\'s chain?', caller: 'tally', suspects: ['gwen', 'jingle', 'lilac'], witness: 'wurzel',
  culprits: {
    gwen: {
      why: 'It was me. She walks in front of all the others, and nobody ever thanks her. | The mayor only sits. She works. So I gave it to her.',
      buttons: ['Until Sunday', 'Take it off'], seen: 'Gwen led all her geese past your gate at dawn, and all wore chains. You pay the goldsmith.',
    },
    jingle: {
      why: 'It was me. The mayor said: this chain is for whoever talks the least. | I listened to everybody for a week. The goose won.',
      buttons: ['Give it back', 'She won it'], seen: 'Jingle bowed to the goose at dawn and called her Mayor. It was him! You pay the goldsmith.',
    },
  },
  truths: [{
    who: 'gwen', needs: 'daisy friend',
    news: 'Dame Tally, your treasurer. The mayor\'s gold chain is gone from my chest! | I have found it. The goose wears it. She walks up and down and looks important. | Somebody has put daisies into the knot.',
    sign: 'There are daisies in the knot of the chain.',
    saw: 'Wurzel here. I make scarecrows. At night I stand in the field and test them. | That goose screams at everybody. But last night she was quiet. It was a friend.',
    note: 'The goose did not scream. It was a friend.', more: 'And I heard no bells. Not one.',
    clues: {
      gwen: 'daisy friend | I am Gwen. The geese are my friends. And I have daisies everywhere. | Friend of the geese. Daisies in her hair.',
      jingle: 'friend | Jingle the jester! Geese love me. Daisies do not. I sneeze for a week. | The geese love him. Daisies make him sneeze.',
      lilac: 'daisy | Lady Lilac. I picked daisies all day. Then that goose bit me. Again! | Picked daisies. The goose always bites her.',
    },
  }, {
    who: 'jingle', needs: 'raisin hands',
    news: 'Dame Tally, your treasurer. The mayor\'s gold chain is gone from my chest! | I have found it. The goose wears it. She walks up and down and looks important. | Raisins lie all around her. Somebody has given her cake.',
    sign: 'Raisins lie around the goose.',
    saw: 'Wurzel here. I make scarecrows. At night I stand in the field and test them. | There are hand prints in the mud by the goose. And no feet!',
    note: 'Hand prints in the mud, and no feet.', more: 'And the hands were not small.',
    clues: {
      gwen: 'hands | I am Gwen. I can walk on my hands! Raisins? Yuck. They look like flies. | Can walk on her hands. Hates raisins.',
      jingle: 'raisin hands | Jingle the jester! I always walk on my hands. Oops, there go my raisins. | Walks on his hands. Raisins in his pocket.',
      lilac: 'raisin | Lady Lilac. I eat raisins in bed. And a lady walks on her feet, sire. | Eats raisins in bed. Walks on her feet.',
    },
  }],
};

// ================================================================ the silent bell
CASES.bell = {
  title: 'Who made the bell silent?', caller: 'alfred', isCallerSuspect: true, suspects: ['norbert', 'humphrey', 'henny'], witness: 'bertha',
  culprits: {
    norbert: {
      why: 'It was me. I had not slept for nine nights. Then, at last, my eyes closed. | And then: dong. So I gave the bell my pillow.',
      buttons: ['Let him sleep', 'Ring it now'], seen: 'Norbert was found in the big bell at dawn. He slept in it. It was him! You pay for a new rope.',
    },
    alfred: {
      why: 'It was me. WHAT? Yes, me! I have rung that bell every morning for thirty years. | I wanted to sleep long. Just once. I did not dare to ask you.',
      buttons: ['Give it away', 'He stays'], seen: 'Alfred slept until noon. The wool in the bell was from his own ears! You pay for a new rope.',
    },
  },
  truths: [{
    who: 'norbert', needs: 'feather light',
    news: 'Alfred, your bell ringer. WHAT? Speak up! The bell does not ring! | I pulled the rope. Nothing! Somebody has put a pillow into the bell. | It is old. Feathers fall out of it.',
    sign: 'A pillow in the bell. It loses feathers.',
    saw: 'Bertha, I wash your sheets. I was at the river at midnight. | I saw a light go up the tower. Slowly, step by step.',
    note: 'At midnight a light went up the tower.', more: 'It was a small light. Only a candle.',
    clues: {
      norbert: 'feather light | Norbert. I never sleep. I walk around with my candle. Are there feathers on me? | Out at night with a candle. Feathers on him.',
      humphrey: 'light | Humphrey, the night watch. I was out with my lamp. My pillow? I own none. | Out at night with a lamp. Has no pillow.',
      henny: 'feather | Henny Penny, with my hen. Feathers, I know! We go to bed before it is dark. | Feathers on her. In bed before dark.',
    },
  }, {
    who: 'alfred', needs: 'earwool key',
    news: 'Alfred, your bell ringer. WHAT? Speak up! The bell does not ring! | Somebody has put wool into it. The same wool as in my ears. | And the tower was locked! I have the only key. It never leaves my belt.',
    sign: 'Wool in the bell. Alfred has the only key.',
    saw: 'Bertha, I wash your sheets. I was at the river at midnight. | I saw the tower door. Somebody opened it with a key. And he locked it again.',
    note: 'Somebody opened the tower with a key.', more: 'And he had a belt. The key hung on it.',
    clues: {
      norbert: ' | Norbert. I never sleep. I wanted to look at the stars from the tower. It was locked. | Found the tower locked last night.',
      humphrey: ' | Humphrey, the night watch. I have a key for every door. But not for the tower. | Has many keys. Not the one for the tower.',
      henny: ' | Henny Penny, with my hen. She hates the bell. But hens have no keys, sire. | Her hen hates the bell. She has no key.',
    },
  }],
};

// ================================================================ the underpants on the tower
CASES.flag = {
  title: 'Who took the flag from the tower?', caller: 'cedric', suspects: ['finn', 'bertha', 'bastian', 'pip'], witness: 'celeste',
  culprits: {
    finn: {
      why: 'It was me. Your flag is the best cloth in the whole kingdom. | I made a kite from it. It went so high that a stork said hello.',
      buttons: ['Fly it again', 'No more'], seen: 'Finn flew a very big kite at dawn. It was your flag. It was him! You pay for a new one.',
    },
    bertha: {
      why: 'It was me. Nobody has washed that flag for nine years. It could stand by itself. | I washed it. And something had to hang there while it dried.',
      buttons: ['She must', 'No need'], seen: 'Bertha hung up your flag at dawn, clean and very small. It was her! You pay for a new one.',
    },
  },
  truths: [{
    who: 'finn', needs: 'string small',
    news: 'Sir Cedric, at your service. I went up the tower to greet your flag. | It is gone! Your long underpants fly there, sire. The whole town waves at them. | They hang on a piece of thin string.',
    sign: 'The underpants hang on thin string.',
    saw: 'I am Celeste. I look at the stars. Last night somebody stood in front of them. | He was very small. He had to jump to reach the pole.',
    note: 'The thief was very small.', more: 'And no pot on the head. I would know a pot.',
    clues: {
      finn: 'string small | I am Finn. I am small, but my kites are big! I always have string in my pockets. | Small. String in all his pockets.',
      bertha: 'string | Bertha, I wash your sheets. I need string for my washing. Miles of it! | Big. Uses a lot of string.',
      bastian: 'string | Bastian, from the ferry. I tie my boat with string. Rope is too dear. | Big. Ties his boat with string.',
      pip: 'small | I am Sir Pip of the Pot! I am small and brave. But string? I cannot tie a knot. | Small. Cannot tie a knot.',
    },
  }, {
    who: 'bertha', needs: 'peg soap',
    news: 'Sir Cedric, at your service. I went up the tower to greet your flag. | It is gone! Your long underpants fly there, sire. The whole town waves at them. | They hang there with a clothes peg.',
    sign: 'The underpants hang on a clothes peg.',
    saw: 'I am Celeste. I look at the stars. Last night I could not think. | Somebody was on the tower, and it smelled of soap. Very strong soap.',
    note: 'It smelled of soap on the tower.', more: 'And it was a big person. No child.',
    clues: {
      finn: 'peg | I am Finn. Look, a clothes peg holds my kite. Soap? I hide when I see soap. | A peg on his kite. Hides from soap.',
      bertha: 'peg soap | Bertha, I wash your sheets. My hands smell of soap. And one clothes peg is missing! | Smells of soap. One peg is missing.',
      bastian: 'soap | Bastian, from the ferry. I washed my beard with soap. Pegs? I dry it in the wind. | Smells of soap. Uses no pegs.',
      pip: 'peg | Sir Pip of the Pot! My peg keeps the soap smell out. Soap is a knight\'s enemy. | A peg on his nose. Hates soap.',
    },
  }],
};

// ================================================================ the cake. Nobody of the suspects did it
CASES.cake = {
  title: 'Who ate the king\'s cake?', caller: 'gaston', suspects: ['hattie', 'basil', 'toby'], witness: 'humphrey', from: 2,
  culprits: {
    king: {
      speaker: 'captain', name: 'The king himself',
      why: 'It was none of them, sire. So we looked under your pillow. Crumbs! | You walk in your sleep. And you eat in your sleep.',
      buttons: ['Tell them', 'Keep it secret'], seen: 'You woke up with cream on your nose. It was you, sire! The cook wants gold for a new cake.',
    },
    cat: {
      speaker: 'captain', name: 'The kitchen cat',
      why: 'It was none of them, sire. The kitchen cat sits on the roof. | She has a white beard today. And she cannot jump any more.',
      buttons: ['Out she goes', 'She may stay'], seen: 'The kitchen cat came home at dawn with a white beard. It was her! You pay for a new cake.',
    },
  },
  truths: [{
    who: '', by: 'king', needs: 'crown asleep',
    news: 'Gaston, your cook! I baked a cake for your name day. It was as high as a dog! | Now there is only the plate. And the crumbs! They go up the stairs. | They stop at the royal bedroom.',
    sign: 'The crumbs go up to the royal bedroom.',
    saw: 'Humphrey, the night watch. I met somebody on the stairs last night. | He wore a nightshirt and a crown. His eyes were shut. So I said: good night, sire.',
    note: 'A nightshirt, a crown, and shut eyes.', more: 'And he snored, sire. Like you. I mean, like a king.',
    clues: {
      hattie: ' | Hattie, with five hats. I ate cake last night, yes. My own! It was very dry. | Ate her own cake.',
      basil: ' | Basil, from the vineyard. I slept at the inn. The whole inn heard me snore. | Snored at the inn all night.',
      toby: ' | I am Toby. I love cake! But my mother locks the door at night. Because of the frog. | Loves cake. Was locked in at night.',
    },
  }, {
    who: '', by: 'cat', needs: 'tiny cream',
    news: 'Gaston, your cook! I baked a cake for your name day. It was as high as a dog! | Now the cream is gone. Only the cream! The cake stands there, bald. | Somebody has licked it. All of it!',
    sign: 'Only the cream is gone. Somebody licked it.',
    saw: 'Humphrey, the night watch. The kitchen was locked all night. | Only the small window was open. As wide as my hand, sire.',
    note: 'Only a very small window was open.', more: 'And something said: purr.',
    clues: {
      hattie: ' | Hattie, with five hats. I get stuck in every door. And in most windows. | Too big for a window, with five hats.',
      basil: ' | Basil, from the vineyard. Cream? One spoon, and I am red like a grape. | Cream makes him red. He is not red.',
      toby: ' | I am Toby. I only like the cake part. And my head does not fit through windows. I tried. | Does not like cream. Got stuck in a window.',
    },
  }],
};

// ================================================================ the stone lion. Two did it together
CASES.lion = {
  title: 'Who carried the stone lion away?', caller: 'fergus', suspects: ['bruna', 'doug', 'kit', 'paloma'], witness: 'linus', from: 2,
  culprits: {
    bruna: {
      why: 'It was us, Doug and me. The lion looked so alone at the gate. | At the pond he has ducks. We talked to him all the way.',
      buttons: ['Carry him back', 'He may stay'], seen: 'Bruna and Doug sat at the pond at dawn and fed the lion. It was them! You pay for the lawn.',
    },
    doug: {
      why: 'It was us, Bruna and me. The lion looked so alone at the gate. | At the pond he has ducks. Bruna carried nearly all of him.',
      buttons: ['Carry him back', 'He may stay'], seen: 'Bruna and Doug sat at the pond at dawn and fed the lion. It was them! You pay for the lawn.',
    },
    kit: {
      why: 'It was us, Paloma and me. She wanted to paint him by the water. | I only carried. I would carry anything for her. Do not tell her.',
      buttons: ['Buy the picture', 'No picture'], seen: 'Kit held the lion\'s head at dawn, and Paloma painted them. It was them! You pay for the lawn.',
    },
    paloma: {
      why: 'It was us, Kit and me. I had to paint the lion, and the light is better at the pond. | Kit carried him. He has such a kind back.',
      buttons: ['Buy the picture', 'No picture'], seen: 'Kit held the lion\'s head at dawn, and Paloma painted them. It was them! You pay for the lawn.',
    },
  },
  truths: [{
    who: 'bruna doug', needs: 'pair lie',
    news: 'Fergus, your gardener. The stone lion does not sit at your gate any more! | He sits at the pond now. Who does that? | He is too heavy for one. Two of them did it together.',
    sign: 'The lion is heavy. Two did it together.',
    saw: 'Linus, the bee man. My bees sleep at the pond, so I do, too. | I heard two voices. They needed one story for today, and they could not agree on one!',
    note: 'The two could not agree on one story.', more: 'And one of them was very, very strong.',
    clues: {
      bruna: 'pair lie | Bruna, the blacksmith. I was fishing all night, with Doug. We caught nothing. | Says: I was fishing with Doug.',
      doug: 'pair lie | Doug, I dig wells. I played cards all night, with Bruna. She won. | Says: I played cards with Bruna.',
      kit: 'pair | Kit, from the roofs. I painted the mill last night, with Paloma. By candle light! | Says: I painted the mill with Paloma.',
      paloma: 'pair | Paloma, the painter. Kit and I painted the mill last night. He held the candle. | Says: I painted the mill with Kit.',
    },
  }, {
    who: 'kit paloma', needs: 'pair lie',
    news: 'Fergus, your gardener. The stone lion does not sit at your gate any more! | He sits at the pond now. Who does that? | He is too heavy for one. Two of them did it together.',
    sign: 'The lion is heavy. Two did it together.',
    saw: 'Linus, the bee man. My bees sleep at the pond, so I do, too. | I heard two voices. They needed one story for today, and they could not agree on one!',
    note: 'The two could not agree on one story.', more: 'And it smelled of paint there.',
    clues: {
      bruna: 'pair | Bruna, the blacksmith. I was fishing all night, with Doug. We caught nothing. | Says: I was fishing with Doug.',
      doug: 'pair | Doug, I dig wells. Bruna and I sat at the river last night. The fish laughed at us. | Says: I was fishing with Bruna.',
      kit: 'pair lie | Kit, from the roofs. I painted the mill last night, with Paloma. By candle light! | Says: I painted the mill with Paloma.',
      paloma: 'pair lie | Paloma, the painter. Kit and I danced at the inn all night. My poor feet! | Says: I danced at the inn with Kit.',
    },
  }],
};

// ================================================================ the page of the law book
CASES.law = {
  title: 'Who took a page out of the law book?', caller: 'quillby', suspects: ['ambrose', 'barnabas', 'hopkin', 'pompadello'], witness: 'philippa',
  culprits: {
    ambrose: {
      why: 'It was me. The law says: whoever has a long beard must pay for it. | I have no gold, sire. I only have the beard. It took forty years.',
      buttons: ['Burn the law', 'He must pay'], seen: 'Brother Ambrose made a paper bird out of the law. It flew well. It was him! You pay for the book.',
    },
    pompadello: {
      why: 'It was me. On that page stands: no barber may work on a Monday. | On Mondays everybody has time, and my chairs are empty. I cried into the soap.',
      buttons: ['Glue it in', 'Forget the page'], seen: 'Maestro Pompadello curled hair with the missing page. It was him! You pay for the book.',
    },
  },
  truths: [{
    who: 'ambrose', needs: 'wax whitebeard',
    news: 'Quillby, your chancellor. A page is missing from the law book! | Somebody has torn it out. In the night! | And there is candle wax on all the other pages.',
    sign: 'There is candle wax on the book.',
    saw: 'Sister Philippa. I carried soup through the library last night. | Somebody sat there with the book. I saw a long white beard.',
    note: 'She saw a long white beard.', more: 'And he wore a brown coat. Not a purple one.',
    clues: {
      ambrose: 'wax whitebeard | Brother Ambrose. I read all night by candle light. My sleeves are full of wax. | White beard. Candle wax on his sleeves.',
      barnabas: 'whitebeard | Barnabas, your bishop. My beard is white, and so is my candle. I never light it. | White beard. Never lights his candle.',
      hopkin: 'wax | Hopkin, the brewer. My cellar is dark. So there is candle wax in my brown beard. | Brown beard. Candle wax in it.',
      pompadello: 'wax | Maestro Pompadello, your barber! Wax makes hair stand. A beard? On me? Never! | Uses a lot of wax. Has no beard.',
    },
  }, {
    who: 'pompadello', needs: 'scissors rose',
    news: 'Quillby, your chancellor. A page is missing from the law book! | Somebody has cut it out. In the night! | He used scissors. It is a very fine cut.',
    sign: 'The page was cut out with scissors.',
    saw: 'Sister Philippa. I carried soup through the library last night. | It smelled of roses there. My soup never smells of roses.',
    note: 'It smelled of roses in the library.', more: 'And it did not smell of church.',
    clues: {
      ambrose: 'scissors | Brother Ambrose. I cut paper stars for the children. I smell of onions today. | Has scissors. Smells of onions.',
      barnabas: 'rose | Barnabas, your bishop. I smell of roses, a gift. Scissors? My hands shake too much. | Smells of roses. His hands shake.',
      hopkin: 'scissors | Hopkin, the brewer. I cut my beard with my own scissors. It smells of beer. | Has scissors. Smells of beer.',
      pompadello: 'scissors rose | Maestro Pompadello, your barber! My scissors never sleep. Smell my rose water! | Has scissors. Smells of roses.',
    },
  }],
};

// ================================================================ milk in the trumpet
CASES.trumpet = {
  title: 'Who put milk into the trumpet?', caller: 'tamsin', suspects: ['sefa', 'dilly', 'robin'], witness: 'granny',
  culprits: {
    sefa: {
      why: 'It was me. The baby had not slept for nine days. Then she closed her eyes. | And then came the trumpet! I am not even sorry. I am too tired.',
      buttons: ['Blow it later', 'Blow it now'], seen: 'Sefa put a pillow on the new trumpet at dawn and hummed. It was her! You pay for the old one.',
    },
    dilly: {
      why: 'It was me. When the trumpet blows, my cows jump. | Then the milk is butter before I sit down. I wanted one quiet morning.',
      buttons: ['She must pay', 'Let her go'], seen: 'Dilly led her cows past on tiptoe. A trumpet was in the milk can. It was her! You pay for it.',
    },
  },
  truths: [{
    who: 'sefa', needs: 'milk hum',
    news: 'Tamsin, your herald! I wanted to greet the sun with my trumpet. | It only said: blub. | Somebody has filled it with milk!',
    sign: 'The trumpet is full of milk.',
    saw: 'Granny Purl, dear. I sat and knitted, all night. I heard soft steps. | And somebody hummed. The same little song, again and again.',
    note: 'The thief hummed a little song.', more: 'And it was a woman, dear. I am sure.',
    clues: {
      sefa: 'milk hum | I am Sefa. The baby needs so much milk. And I hum all night, until she sleeps. | Has milk for the baby. Hums all night.',
      dilly: 'milk | Dilly, with the milk. I sleep like a stone. Songs? I only know: moo. | Has a lot of milk. Knows no songs.',
      robin: 'hum | Robin the bard! I hummed a new song all night. Milk? I only drink tea. | Hummed all night. Drinks only tea.',
    },
  }, {
    who: 'dilly', needs: 'milk hay',
    news: 'Tamsin, your herald! I wanted to greet the sun with my trumpet. | It only said: blub. | Somebody has filled it with milk!',
    sign: 'The trumpet is full of milk.',
    saw: 'Granny Purl, dear. I sat and knitted, all night. I heard soft steps. | This morning there was hay on the stairs. I kept it. One can always use hay.',
    note: 'There was hay on the stairs.', more: 'And it was a woman, dear. I am sure.',
    clues: {
      sefa: 'milk | I am Sefa. The baby drinks milk day and night. We never leave the house. | Has milk for the baby. Never goes out.',
      dilly: 'milk hay | Dilly, with the milk. Sorry about the hay. I fell asleep with the cows. | Has a lot of milk. Hay on her.',
      robin: 'hay | Robin the bard! I slept in the hay. No bed for a poor singer. And no milk, only tea. | Hay on him. Drinks only tea.',
    },
  }],
};

// ================================================================ the empty pond
CASES.pond = {
  title: 'Who took the goldfish out of the pond?', caller: 'rosabel', suspects: ['toby', 'rowan', 'marnie', 'dagmar'], witness: 'morwen',
  culprits: {
    toby: {
      why: 'It was me. The pond was so cold that the fish did not move any more. | They live in my bath now. My mother does not wash at the moment.',
      buttons: ['Until spring', 'Back they go'], seen: 'Toby came out with a goldfish in his hat. It was him! You pay for new fish.',
    },
    marnie: {
      why: 'It was me. I have sold fish for twenty years. Every one of them looked at me. | I wanted to set some free. Just once. Yours were so pretty.',
      buttons: ['Catch them', 'Let them swim'], seen: 'Marnie stood at the river at dawn and waved to the goldfish. It was her! You pay for new ones.',
    },
  },
  truths: [{
    who: 'toby', needs: 'small bucket',
    news: 'Princess Rosabel. I came to talk to your goldfish. They are good listeners. | The pond is empty! All of them are gone. | And there are wet foot prints. Very small ones.',
    sign: 'Small wet foot prints at the pond.',
    saw: 'Morwen, from the woods. I look for mushrooms at night. They run less. | Somebody came by with a bucket. And the bucket said: blub.',
    note: 'Somebody carried a bucket. It said blub.', more: 'And no bird was with him.',
    clues: {
      toby: 'small bucket | I am Toby. My shirt is wet, because my bucket leaks. My frog is fine, thank you. | Small. A wet shirt, and a bucket.',
      rowan: 'small | I am Rowan. I sat in my tree with the birds all night. Water? They hate it. | Small. Sat in a tree all night.',
      marnie: 'bucket | Marnie, with fresh fish. My bucket is always full. And my feet are like boats. | Has a bucket. Very big feet.',
      dagmar: 'bucket | Dagmar, the diver. Big boots, big bucket. I was down in the lake last night. | Has a bucket. Very big boots.',
    },
  }, {
    who: 'marnie', needs: 'big empty',
    news: 'Princess Rosabel. I came to talk to your goldfish. They are good listeners. | The pond is empty! All of them are gone. | And there are wet foot prints. Very big ones.',
    sign: 'Big wet foot prints at the pond.',
    saw: 'Morwen, from the woods. I look for mushrooms at night. They run less. | Somebody let fish into the river. Then she went home with an empty basket.',
    note: 'She went home with an empty basket.', more: 'And she did not smell of the lake.',
    clues: {
      toby: 'empty | I am Toby. My basket is empty. My frog ate the lunch. Small frog, big hunger! | Small feet. An empty basket.',
      rowan: ' | I am Rowan. My basket is full of eggs. I carry it on my toes, so. | Small feet. A basket full of eggs.',
      marnie: 'big empty | Marnie. My feet are like boats. My basket is empty today. No fish, please do not ask. | Very big feet. Her basket is empty.',
      dagmar: 'big | Dagmar, the diver. Big boots! My basket is full of mussels. Do you want one? | Very big boots. A basket full of mussels.',
    },
  }],
};

// ================================================================ the biggest pumpkin
CASES.pumpkin = {
  title: 'Who cut the biggest pumpkin?', caller: 'odo', suspects: ['wurzel', 'hattie', 'gaston'], witness: 'abena',
  culprits: {
    wurzel: {
      why: 'It was me. My scarecrow had no head, and the birds laughed at him. | I practised a face on that pumpkin. It looks like you, sire. No bird comes now.',
      buttons: ['Keep the face', 'Take it down'], seen: 'A scarecrow with your face stood in the field at dawn. It was Wurzel! You pay Odo.',
    },
    hattie: {
      why: 'It was me. I saw the top of that pumpkin, and I saw a hat. | It is my sixth one. It is warm, and one can eat it.',
      buttons: ['Give it back', 'It is a hat'], seen: 'Hattie came out at dawn with six hats. The top one was a pumpkin. It was her! You pay Odo.',
    },
  },
  truths: [{
    who: 'wurzel', needs: 'straw orange',
    news: 'I am Odo, with the biggest pumpkin. I mean, I had the biggest pumpkin! | Now it has eyes and a mouth. Somebody cut a face into it! | There is straw all around it.',
    sign: 'Straw lies around the pumpkin.',
    saw: 'Abena, with the apples. I went to the well before the sun was up. | Somebody washed his hands there. The water was orange!',
    note: 'The thief had orange hands.', more: 'And he did not smell of soup.',
    clues: {
      wurzel: 'straw orange | Wurzel here. I make scarecrows. Straw falls out of me. Orange hands? Err. Carrots. | Full of straw. Orange hands.',
      hattie: 'straw | Hattie, with five hats. One is of straw. And look at my gloves. White as snow! | A straw hat. Clean white gloves.',
      gaston: 'orange | Gaston, your cook. I made carrot soup. My hands are orange until spring. | Orange hands from carrot soup.',
    },
  }, {
    who: 'hattie', needs: 'ribbon tall',
    news: 'I am Odo, with the biggest pumpkin. I mean, I had the biggest pumpkin! | Now the top is gone. Somebody cut it off, round like a lid! | A green ribbon lies beside it.',
    sign: 'A green ribbon lies beside the pumpkin.',
    saw: 'Abena, with the apples. I went to the well before the sun was up. | I saw a shadow on the wall. The head was as high as a door!',
    note: 'The shadow had a very high head.', more: 'And it did not smell of soup.',
    clues: {
      wurzel: 'ribbon | Wurzel here. I make scarecrows. The new one has a green ribbon. And a flat hat, like me. | Has green ribbons. A flat hat.',
      hattie: 'ribbon tall | Hattie, with five hats! The top one has lost its ribbon. It was green. | Five hats, very high. A ribbon is missing.',
      gaston: 'tall | Gaston, your cook. My hat is as high as a chimney. Ribbons? They fall into the soup! | A very high hat. No ribbons.',
    },
  }],
};

// ================================================================ the polite thief. After the fifth case he comes, and he comes back until he is caught
// at his third visit. He is always somebody else, but he smells of violets, he wears white gloves, and he says pardon to everything.
CASES.spoon = {
  title: 'Who took the golden spoon?', caller: 'gilbert', suspects: ['needle', 'valentin', 'soap', 'barnabas'], witness: 'celeste', chapter: 1,
  culprits: {
    needle: {
      speaker: 'pardon', name: 'A card',
      why: 'Bravo! It was me. Percival Pardon, the most polite thief in the world. | Was it the violets? One has to smell of something, Your Majesty.',
      buttons: ['Lock him up', 'Let him go'], seen: 'A card lay on your pillow: Cold, Your Majesty. Quite cold. The spoon is fine. P.',
    },
  },
  truths: [{
    who: 'needle', needs: 'violet pardon',
    news: 'Gilbert, the cook. Your golden spoon is gone! And look, a card. | It says: Pardon me. What a fine spoon! P. | And the card smells. Of violets!',
    sign: 'A card from P. It smells of violets.',
    saw: 'I am Celeste. Somebody was on my tower last night. | He ran into my telescope in the dark. And he said pardon to it!',
    note: 'He says pardon to things.', more: 'And he had no beard. The moon was very clear.',
    clues: {
      needle: 'violet pardon | Nicholas Needle, a tailor. Pardon, dear step. I nearly kicked you. Violets? Thank you! | Smells of violets. Says pardon to a step.',
      valentin: 'violet | Count Plumeworth. I smell of violets. And I say sorry to nobody. | Smells of violets. Never says sorry.',
      soap: 'violet | Rufina Bubble. I sell soap with violets. Your door hit me. Stupid door! | Smells of violets. Shouts at a door.',
      barnabas: 'pardon | Barnabas, your bishop. Pardon, dear candle. I walked into it. I smell of smoke now. | Smells of smoke. Says pardon to a candle.',
    },
  }],
};

CASES.mirror = {
  title: 'Who took the big mirror?', caller: 'bertha', suspects: ['pirouette', 'valentin', 'tock', 'philippa'], witness: 'wurzel', chapter: 2,
  culprits: {
    pirouette: {
      speaker: 'pardon', name: 'A card',
      why: 'Bravo, bravo! It is me again, Percival Pardon. Did you like my dance? | The mirror looked so sad with other people in it.',
      buttons: ['Lock him up', 'Let him go'], seen: 'A card lay in your shoe: Warm, but not me. The mirror says good morning. P.',
    },
  },
  truths: [{
    who: 'pirouette', needs: 'gloves vain',
    news: 'Bertha, I wash your sheets. Your big mirror is gone! There is a card again. | It says: Pardon me. It suits me better. P. | And there is no finger print. The thief wore gloves!',
    sign: 'A card from P. No finger prints: the thief wore gloves.',
    saw: 'Wurzel here. I stood in my field last night, with my scarecrows. | Somebody came by with a mirror. At every puddle the thief looked at the face in the water!',
    note: 'The thief looks into everything that shines.', more: 'And the thief walked on tiptoe, like a dancer.',
    clues: {
      pirouette: 'gloves vain | Madame Pirouette, I teach dancing. White gloves, always. Is that me in your spoon? | White gloves. Looks at herself in a spoon.',
      valentin: 'vain | Count Plumeworth. How do I look? Wait, I look myself. Gloves would hide my rings! | Looks at himself. No gloves, only rings.',
      tock: 'gloves | Tobiah Tock. I mend clocks in white gloves. My face? I have not seen it for years. | White gloves. Never looks at himself.',
      philippa: 'gloves | Sister Philippa. I wear gloves, the soup is hot. We have no mirrors. God looks at us. | Gloves for the soup. Has no mirror.',
    },
  }],
};

CASES.treasure = {
  title: 'Who took the key of the treasure?', caller: 'tally', suspects: ['gus', 'ben', 'otto'], witness: 'prudence', chapter: 3,
  culprits: {
    gus: {
      speaker: 'pardon', name: 'A card',
      why: 'Pardon, and bravo! The real Gus is at home. I could not do his mud. | It is me, Percival Pardon. Three times now. Nobody ever looked at me so well.',
      buttons: ['Give him work', 'Lock him up'], seen: 'A card hung on the treasure chest: So close! I come again. And Gus wants his hat back. P.',
    },
    ben: {
      speaker: 'pardon', name: 'A card',
      why: 'Pardon, and bravo! The real Ben is at home. He would never wear a glove. | It is me, Percival Pardon. Three times now. Nobody ever looked at me so well.',
      buttons: ['Give him work', 'Lock him up'], seen: 'A card hung on the treasure chest: So close! I come again. And Ben wants his hammer back. P.',
    },
  },
  truths: [{
    who: 'gus', needs: 'glove pardon',
    news: 'Dame Tally, your treasurer. The key of the treasure is gone! There is a card. | It says: Pardon me. Today I am somebody you know. P. | And he has lost something. One white glove!',
    sign: 'P. looks like somebody we know. He lost a glove.',
    saw: 'I am Prudence. I did not follow him. I only walked behind him, all the way. | He ran into your gate. And what did he say? Pardon, dear gate!',
    note: 'He said pardon to the gate.', more: 'And he had no apron on.',
    clues: {
      gus: 'glove pardon | It is me, Farmer Gus. Pardon, dear carpet, no mud today. My glove? I have only one. | One white glove. Says pardon to the carpet.',
      ben: 'glove | Ben the carpenter. One white glove, yes. My wife tied it on. I hit my thumb. Silly hammer! | One white glove. Shouts at his hammer.',
      otto: 'pardon | Big Otto, the butcher. Pardon, dear chair. My wife says I must be nice. Gloves? Ha! | Says pardon to a chair. No gloves.',
    },
  }, {
    who: 'ben', needs: 'glove pardon',
    news: 'Dame Tally, your treasurer. The key of the treasure is gone! There is a card. | It says: Pardon me. Today I am somebody you know. P. | And he has lost something. One white glove!',
    sign: 'P. looks like somebody we know. He lost a glove.',
    saw: 'I am Prudence. I did not follow him. I only walked behind him, all the way. | He ran into your gate. And what did he say? Pardon, dear gate!',
    note: 'He said pardon to the gate.', more: 'And there was no straw on him.',
    clues: {
      gus: 'glove | It is me, Farmer Gus. One white glove. A goose has the other one. Stupid goose! | One white glove. Shouts about a goose.',
      ben: 'glove pardon | Ben the carpenter. Pardon, dear step. One white glove? It is the fashion, I hear. | One white glove. Says pardon to a step.',
      otto: 'pardon | Big Otto, the butcher. Pardon, dear chair. My wife says I must be nice. Gloves? Ha! | Says pardon to a chair. No gloves.',
    },
  }],
};

// ================================================================ the evening
const CASE_WORDS = {
  captain: 'I am Ottoline, your advisor. Here they are, sire. All of them.',
  captainKnowsYou: 'The king with the long ear! Here they are, sire. All of them.',
  known: 'This is what we know.',
  witness: 'And the witness says this.',
  two: 'There were two of them. One name is enough. The other one will follow.',
  question: 'Who was it? Point at one. Or let them all go, if it was none of them.',
  forward: '{name}! One step forward, please. Now tell the truth.',
  letGo: 'Good night, everybody. Then we shall never know.',
  nobody: 'You let them all go, sire? Then hear what we have just found.',
  right: ['{name}! You were right. The whole hall wants to know how you did it.', 'You listened, and you knew it. {name} has to laugh a little.', 'Right! The guard has lost a bet. He looks at you with big eyes.'],
  rightNobody: 'None of them did it, and you knew it. They cheer all the way home.',
  wrong: 'It was not {name}. It is very quiet in the hall. Nobody wants to look at you.',
  unknown: 'They all go home. One of them walks a little faster than the others.',
  unknownCard: 'They all go home. In the evening a card lies at the gate: How kind of you! P.',
  letAllGo: 'Let them all go',
  itWas: 'It was {name}!',
  slate: 'What we know',
  slateHint: 'Who has both signs? It can be somebody. It can be nobody.',
  longEar: 'The town has a new name for you: the king with the long ear.',
};

// What the king has got for his third solved case. It stands on the ledge, see keepsakes.js.
const CASE_KEEPSAKE = {
  fact: 'case-ear', name: 'The ear of the king', about: 'You have solved three cases by listening. The town had it made for you.',
  gift: { gold: 2 }, news: 'Somebody whispered into the golden ear at night. He left two coins, for listening.',
};

COURT_TEXTS.push(`
# special:case:cheese | ask | b-3 m1 | w-2 m-1
! May I give bread and cheese to everybody who saw something? People talk better when they eat. | Good. Then somebody will talk. And somebody will chew. | Then they say nothing. And I take my cheese home.
> no 0 | | Greta asked without a snack. They only said: hm. She warmed her feet at your fire.
# special:case:cheese+poppy | ask | g-20 m1 | b-4 m-1
! But I am here for my oven. It has a crack. Will you pay for new stones? | Thank you! You will smell it in the morning. | Then the crust stays black on one side.
> yes 3 | b8 | You paid for the baker's oven. The bread is light again, and the first basket is for you.
> no 0 | | One side of today's bread is black. The birds do not want it either.
# special:case:cheese+gus | trap | g-30 | b2 m1
! My neighbour sells his old ox. He says it is only shy. Will you lend me the gold? | Thank you! It has not moved since Monday. So calm! | Maybe you are right. It leaned on a tree. The tree fell.
> yes 2 | b-5 m-1 | You paid for the shy ox of Farmer Gus. It is not shy. It is lazy, and it eats for three.
> no 0 | | Gus dug the field himself, and he found old potatoes. You get a basket.
# special:case:cheese+otto | risk | b-5 m2 | b-2
! I want to make a sausage as long as the street. For the record! I need bread for it. May I? | Wonderful! Tell everybody to move their carts. | Then it only goes to the well. What a short life.
> yes 2 60% | g60 m2 | Otto's sausage went round two corners. People came from far away and paid to see it.
> yes 2 40% | m-3 | Otto's sausage was the longest ever, for one minute. Then came all the dogs.
> no 0 | | Otto made a short sausage and ate it himself, with your bread.
# special:case:cheese+saw | gift | b-2 m4 | w-2 m-2
! May my frog swim in your soup bowl? Only once. He has washed his feet. | Thank you! He says it needs salt. | He heard that. Now he is green with anger.
> yes 0 | | The frog swam three rounds. The cook has made a new soup. He did not say why.
> no 0 | | The frog went into the wood box instead. The wood is wet now.
# special:case:cheese+end-poppy | both | g40 m-2 | b-2 m3
! Shall I pay for the whole cheese? | Then I sell my good pans. That is fair, I know. | You are too kind. I shall think of you when I knead.
> yes 3 | b-7 m-2 | Poppy paid for the cheese and had to sell her pans. The bread is as flat as a letter.
> no 0 | | Greta heard it all. She gave Poppy a piece of cheese. A big one, with holes.
> no 3 | b9 g20 | You let Poppy go. She bakes bread with cheese in it now, and people stand in line.
# special:case:cheese+end-gus | both | b3 m2 | g40 m-2
! Shall I bring you milk every week, and we forget it? | Thank you! She will be so proud. My cow, I mean. | Then I must sell her. I tell her tonight. Gently.
> yes 3 | b7 m1 | Farmer Gus brings milk every week. The cow comes along. She wants to see who drinks it.
> no 0 | | Gus counted his coins three times. Then he went home very slowly.
> no 3 | b-6 m-2 | Gus paid for the cheese and sold his cow. There is no butter in the village any more.

# special:case:picture | ask | g-10 m1 | w-3
! The people at the inn see everything. But they only talk when they drink. Will you pay? | Good. I drink nothing. I only hold the glass. | Then I ask nobody. I stay with the old king.
> no 0 | | Humphrey sat with the old king all day. He burned your wood, because kings feel cold.
# special:case:picture+robin | tempt | g20 m2 | b2 m-1
! My new song is about the king next door. It is rude, and it is very good. May I sing it at the fair? | Then I sing it loudly! They paid me before. | A pity. The word belly was in it nine times.
> yes 2 70% | g-50 | The king next door has heard Robin's song. He is hurt, and you pay for his new belt.
> yes 2 30% | m4 | The king next door has heard Robin's song. He laughed, and he sang the part about the belly.
> no 0 | | Robin sang about soup instead. People were hungry, and they brought something to eat.
# special:case:picture+ben | ask | w-6 m2 | m-2
! The bridge to the mill is loose. I can mend it for nothing. Will you give me the wood? | Good! Do not walk there today. Or walk fast. | Then I hang a sign there. Good luck, it says.
> yes 3 | b6 | Ben mended the bridge to the mill. The flour comes in time again.
> no 2 | b-6 | You gave Ben no wood for the bridge. The mill cart fell into the water, and the fish got the flour.
# special:case:picture+woody | tempt | w12 m-1 | m1
! The old oak behind the castle is the last big one. I can cut it down for you. Shall I? | It takes me one day. It needed three hundred years. | Good. I did not want to. I only had to ask.
> yes 2 | m-6 | You cut down the old oak. The owls sit on your roof now and look at you. All night.
> no 3 | b5 | You left the old oak where it is. The pigs found a mountain of acorns under it.
# special:case:picture+saw | both | g30 m-2 | b-2 m1
! A rich painter wants to paint me as a king. With your crown on. May I? He pays. | I will look very wise. I practise at night. | Then he paints me as a fish. Again.
> yes 0 | | Florian sat there with your crown for hours. Two guests bowed to him.
> no 0 | | Florian painted himself as a fish. He needed a real one, and took yours.
# special:case:picture+end-robin | both | b2 m-1 | m3
! Shall I wash it off? | Good. He looks angry again. I sing softer now. | Thank you! He likes it, too. I can see it.
> yes 3 | b-5 m-2 | You let Robin wash the old king. Now he only sings sad songs. Nobody at the inn is hungry.
> no 0 | w-2 | The moustache stays. Somebody has already made a frame for it from your wood.
> no 3 | g50 m2 | You left the old king his moustache. People come from far away to see it, and they pay.
# special:case:picture+end-ben | both | w-3 m3 | b2 m-3
! May the moustache stay on the picture of the old king? I will make a new frame for him. | Thank you, sire. He would shake your hand now. | Then I wash it off. Sorry, old man.
> yes 3 | g40 m1 | The old king's sister came. She saw the moustache and cried. She left a purse for the frame.
> no 0 | | Ben washed it off with bread, very gently. Then he went home without a word.
> no 3 | g-30 | The old king's sister came. She did not know him without his moustache. She wants a new picture.

# special:case:crown | ask | g-20 | b-2 m-1
! Tell everybody that you pay for a good hint. In my country we do that. Will you? | Good. Money makes people honest. I read that. | How poor. In my country even the mice get paid.
> no 0 | | The duchess was hungry after so much talking. She ate for two and paid for nobody.
# special:case:crown+granny | ask | g-10 m2 | b-3
! The ducks have cold feet, dear. I want to knit socks for all of them. Will you buy the wool? | Blue ones for the boys. Green ones for the rest. | Then I tell them it was you, dear.
> yes 3 | b7 | The ducks wear Granny Purl's socks. Their feet are warm, and they lay eggs everywhere.
> no 0 | | The ducks walked into your kitchen to get warm. They did not leave hungry.
# special:case:crown+gilbert | ask | g-30 m1 | b-3 m-2
! I need a bigger pot. Then everybody gets soup on Sundays. Will you pay the smith? | A pot like a bath! I will not sit in it. Often. | Then the last ones in the line get the smell.
> yes 3 | m6 b3 | The whole town eats soup from Gilbert's big pot. Two old enemies shared a spoon.
> no 0 | | The soup was too small on Sunday. People went home with your bread instead.
# special:case:crown+marnie | tempt | b8 | b-1 m1
! I found a net full of fish. The knots are not mine. They are from next door. Shall I sell the fish here? | They look at me. They know. | You are right. I bring it back. It is heavy, that is all.
> yes 2 | g-50 m-1 | The fishermen next door missed their net. It was on your market. You pay for it, and for the shame.
> no 3 | g40 b3 | Marnie brought the net back. The fishermen next door sent a barrel, and they buy at your market now.
# special:case:crown+saw | trap | m-4 | w-2
! I know a secret about your baker. Shall I tell it to you? I have only told the well. | He sleeps with a loaf in his arms! | Good, good. Then it stays with me and the well.
> yes 2 | b-5 | You listened to Prudence. The baker heard of it, and he bakes with only one hand now. He hides his face.
> no 0 | | Prudence told your wood pile instead. She sat on it for hours. Then it fell over.
> no 3 | b5 | The baker heard that you did not want to know his secret. He brought you his best bread.
# special:case:crown+end-granny | both | g-10 m3 | g10 m-2
! May your crown keep the cap? It is only for the night, dear. | Good. It has your ears. I measured the throne. | Then I give the wool back. Take it off gently, dear.
> yes 3 | g40 | Your second crown sleeps in a cap with ears. Everybody wants one, and Granny pays you a part.
> no 0 | | The cap is off. Granny pulled it apart, slowly, in front of everybody.
> no 3 | w-7 m-1 | You took the cap from the crown. Granny knits nothing for the guards now. They burn your wood.
# special:case:crown+end-gilbert | both | b-2 m-1 | m2
! Shall I promise never to use it again? | I promise. My pudding will lie down and die. | Thank you! Tomorrow with cherries. One on every point.
> yes 3 | b-5 m-1 | Gilbert's pudding fell over at the big dinner. The guests ate all your bread instead.
> no 0 | b-2 | The crown is washed. It smells of vanilla. The bees follow you.
> no 3 | g50 m2 | Everybody wants the pudding with points. Rich people pay to eat from your crown.

# special:case:goose | ask | b-3 | g-10
! Geese talk for bread. The people beside them, too. May I give them some? | Good. I write it down: bread, for talk. | Then I ask with a serious face. That costs nothing.
> no 0 | | Tally asked with a serious face. The goose bit her in the coat. The coat was dear.
# special:case:goose+gwen | ask | w-5 m1 | m-1
! A fox comes every night. Will you give me wood for a fence? | Thank you! The geese will march past you. | Then I sleep with the geese. I can scream, too.
> yes 3 | b7 | Gwen's fence is up. The fox looked at it and went home. The geese lay eggs again.
> no 2 | b-6 m-1 | Gwen had no fence, and the fox came. There are fewer geese now, and no eggs.
# special:case:goose+jingle | trap | m3 | b2
! I want to swap all the signs in the village. Only for one day! May I? | Then buy your bread at the smith tomorrow! | A king without a joke. That is also a joke.
> yes 1 | b-6 g-10 | Jingle swapped the signs. The flour went to the smith, and he made nails with it.
> no 0 | | Jingle made pancakes instead. He caught nearly all of them.
# special:case:goose+lilac | trap | b-3 m-1 | w-2
! My cousin wants to live in your guest room. He eats a lot, and he writes poems. May he? | He brings only nine bags. And a harp. | Then I say you are ill. He writes a poem about it.
> yes 3 | b-6 m-3 | Lady Lilac's cousin still lives in your guest room. He reads his poems at dinner. All of them.
> no 0 | | The cousin wrote a sad poem at your gate. He burned his first try, with your wood.
> no 3 | g30 | The cousin of Lady Lilac married rich. He thanks you, because you did not let him stay.
# special:case:goose+saw | ask | g-10 m1 | b-1
! My scarecrows are too friendly. Birds sit on them. May I have your old robe for one? | Now they will bow to him. Birds, I mean. | Then I paint an angry mouth. It never helps.
> yes 3 | b7 | A scarecrow stands in the field in your old robe. The birds bowed, and they left the corn alone.
> no 3 | b-4 | Wurzel's scarecrow has an angry mouth. The birds think that he sings. They ate the corn.
# special:case:goose+end-gwen | both | g-10 m4 | b-2 m-2
! May the goose wear the chain until Sunday? She walks so straight now. | She heard you! She said honk. That means yes. | Then I tell her. But you must hold me. She bites.
> yes 3 | b8 g20 | The goose wore the chain until Sunday. She was so proud that she laid an egg every hour.
> no 0 | | Two men took the chain off. The goose bit both, and then she ate their lunch.
> no 3 | b-4 | You took the chain from the goose. She has stopped laying, and she has told the others.
# special:case:goose+end-jingle | both | g20 b-1 | m4
! Shall I give the chain back to the mayor, and say sorry? | I will say sorry. I shall do it on one hand. | Then long live the Mayor! Honk!
> yes 3 | g40 m1 | Jingle said sorry to the mayor. The mayor laughed, and he paid his old bill at last.
> no 0 | b-3 | The goose held her first meeting. She ate all the papers, and then the bread.
> no 3 | g-50 | The mayor is hurt. He stays in bed, and nobody has collected the market money this week.

# special:case:bell | ask | b-3 | m-1 w-2
! Shall we ask people when they come to eat? You give them bread, and I shout: WHO WAS IT? | WHAT? Yes? Good! | WHAT? No? Then I shout from the tower. For nothing.
> no 0 | | Alfred shouted from the tower. Somebody lit a fire under it, so that he came down.
# special:case:bell+norbert | trap | g-20 | w-3
! I count sheep every night. I only have six. Will you buy me more? | Thank you. I shall give them numbers. | Then I count the six again. One. Two. One.
> yes 3 | b-6 | Norbert's new sheep sleep very well. He does not. At night they eat your cabbages.
> no 0 | | Norbert counted your fence instead. He counted it to pieces.
# special:case:bell+humphrey | ask | g-30 m2 | m-2
! The street by the river is dark. Two men fell in last week. Will you pay for lamps? | Good. I shall say good evening to every lamp. | Then I shout: river! It helps half of them.
> yes 3 | p2 m2 | Lamps stand by the river now. A family saw them from far away, and they moved in.
> no 2 | p-1 m-2 | It was dark by the river, and a man fell in. He swam to the other side, and he lives there now.
# special:case:bell+henny | gift | b5 m-1 | b-2
! My hen wants to sit on your throne for one hour. Then she lays much better. May she? | She thanks you. She has already started. | She heard that. Now she sits on your shoes.
> yes 0 | | The hen sat on the throne and looked at everybody. Two people bowed. She left eggs.
> no 0 | | The hen is hurt. She lays nothing today, and she tells the others why.
# special:case:bell+saw | tempt | g30 | b-2 m2
! The rich pay double when I wash their things first. Then the others wait. Shall I do that? | Good. Then the poor smell a little. | I hoped so. One river, one line.
> yes 3 | m-6 | Bertha washes for the rich first. The others wear grey shirts, and they look at yours.
> no 0 | | All wait in one line at the river. Lady Crane stood behind a pig. She needed bread.
> no 3 | g30 | Bertha washes for everybody in turn. Rich people talk with the others now, and buy from them.
# special:case:bell+end-norbert | both | b-3 m1 | w3 m-1
! May the bell stay silent until I have slept? | Thank you. I am already ... | Then I help you to pull the rope. I am awake.
> yes 2 | m6 g20 | The bell was silent, and Norbert slept for two days. He mended every clock out of joy.
> no 0 | | The bell rings again. Norbert carried the pillow home, and some of your wood, too.
> no 3 | m-4 w-3 | Norbert cannot sleep, and now he sings at night. The whole street is awake and burns your candles.
# special:case:bell+end-alfred | both | g-10 | m3 b-1
! Will you give the bell to somebody younger? | WHAT? Yes? Oh. I heard that. | WHAT? No? I may stay? Then I ring it now! Twice!
> yes 3 | b-6 m-3 | The new bell ringer rings when he likes. The bakers got up at midnight, and again at noon.
> no 0 | | Alfred rings with all his heart. The cook dropped the eggs.
> no 3 | m5 g20 | Alfred may sleep long on Sundays now. So does the whole town. The inn sells late breakfast.
`, `
# special:case:flag | ask | g-10 | m-2 w-1
! Shall I ride through the town and offer a coin for the truth? My horse is ready. | Then I ride! Hold my gloves! | Then I walk. My horse is very sad.
> no 0 | | Sir Cedric walked through the town. His armour broke your garden gate.
# special:case:flag+finn | trap | m2 | b2 m-1
! A storm is coming, I can feel it. May I fly my kite from your roof? | Yes! Hold the chimney! | Then I fly it from the hill. A small storm is also nice.
> yes 1 | w-8 | Finn's kite flew from your roof in the storm. It took a part of the roof along.
> no 0 | | Finn's kite came down in an apple tree on the hill. He brought you what fell.
# special:case:flag+bertha | ask | w-5 m1 | m-2
! The river is so cold. Will you give me wood? Then I can wash with warm water. | Oh, my poor fingers thank you. All ten. | Then I sing while I wash. My teeth play along.
> yes 3 | m4 g20 | Bertha washes with warm water. The shirts are so white that guests from far away bring theirs.
> no 2 | b-4 m-1 | Bertha is ill from the cold river. Nobody has clean aprons, and the bakery is shut.
# special:case:flag+bastian | tempt | g30 | b-2 m1
! My ferry is full every day. I can take twice as many at once. Shall I? | Good! They must only breathe in turns. | Right. She is old. She already groans at breakfast.
> yes 2 60% | g-40 m-4 | Bastian's ferry was too full. It sank slowly, and everybody waved. You pay for the dry clothes.
> yes 2 40% | p-1 m-2 | Bastian's ferry was too full. Somebody got out on the other side and never wants to come back.
> no 0 | | People waited at the ferry, and they were hungry. You sent them something.
> no 3 | g30 | Bastian's ferry goes slowly and never sinks. Now the merchants from next door take it, too.
# special:case:flag+pip | both | b-3 m3 | w-2 m-1
! There is a dragon in the mill. It turns its arms! May I fight it? | Then I need lunch. Nobody fights without lunch. | Then I write it a letter. A hard one.
> yes 2 | b6 | Sir Pip fought the mill for an hour. Then he sat down and helped the miller. There is more flour now.
> no 0 | | Sir Pip practised on your chairs. Two of them lost.
# special:case:flag+saw | trap | g-20 | m1 b-1
! I found a new star. I can name it after you. The golden ink is dear. Shall I? | Good. It is small, but it blinks. | Then I name it Muffin. It looks like one.
> yes 2 | m-3 | A star has your name now. It moved. It was a lamp on the tower of the king next door.
> no 0 | | Everybody looked at the star called Muffin. Then everybody was hungry.
> no 3 | b5 m1 | The bakers love the star called Muffin. They bake it, with sugar, and you get the first tray.
# special:case:flag+end-finn | both | g-10 m3 | b2 m-3
! May I fly it once more? At the fair, for everybody? | Yes! I tie myself to a tree. My mother wants it. | Then it goes back on the pole. It only hangs there.
> yes 3 | g50 m2 | Finn flew your flag at the fair. It was the highest kite ever, and everybody paid to hold the string.
> no 0 | | The flag is on the pole again. Finn's mother sent buns, to say sorry.
> no 3 | g-20 m-1 | There was no kite at the fair. People went home early, and the stalls sold nothing.
# special:case:flag+end-bertha | both | g10 m-3 | w-1 m3
! Shall I say sorry in front of the whole town? | Then I do it. I wash my face first. | Thank you. Look, there is a lion on it! Nobody knew.
> yes 3 | b-4 m-3 | Bertha had to say sorry for washing. Now nobody washes anything. You can smell the market from here.
> no 0 | | The flag is clean. The guards built a new pole for it.
> no 3 | g40 m2 | Your flag is so clean that a merchant saw it from the sea. He sold here for three days.

# special:case:cake | ask | g-10 | b-3
! Will you buy new sugar? I bake a small cake, and I watch who looks hungry. | A trap! With cherries! | Then I must bake without sugar. The cake is a stone.
> no 0 | | Gaston baked a cake without sugar. Now it holds the kitchen door open.
# special:case:cake+hattie | gift | g30 m-1 | b-1 m-1
! May I sell loud hats at your gate? You get a part of it. | Come early! The one with the bell goes first. | Then I wear them all myself. My neck gets strong.
> yes 0 | | Hattie sells hats at the gate. The guard wears one with a bird. The bird is alive.
> no 0 | | Hattie wore all her hats in the street. A horse ran away, with the bread cart.
# special:case:cake+basil | risk | w-3 m1 | b-3
! My grapes are ripe, and my pickers are ill. May I have your guards for one day? | Good! They must take off their boots. | Then the birds pick them. They have already begun.
> yes 2 75% | g50 b3 | Your guards picked Basil's grapes. They sang, they are purple, and he paid well.
> yes 2 25% | g-30 | Your guards picked grapes all day. At home somebody walked in and took a chair and a purse.
> no 0 | | The birds ate Basil's grapes. Then they sat on your bread.
# special:case:cake+toby | risk | g-10 m2 | m-2 b-1
! My frog can jump over a cow. Will you bet with the big boys? I have no money. | He is ready. He looks ready. | Then he jumps for nothing. That is less high.
> yes 1 60% | g40 m2 | You bet on Toby's frog. He jumped over the cow, and over the boys. Here is what you won.
> yes 1 40% | m-1 | You bet on Toby's frog. He sat down on the cow and stayed there. He likes it.
> no 0 | | The frog jumped for nothing. He landed in the dough.
# special:case:cake+saw | trap | g-10 m1 | w-1
! My boots are so loud. Every thief hears me and runs away. Will you buy me soft ones? | Thank you. Now nobody hears me. | Then I go on. Boom, boom, all is well.
> yes 2 | g-50 | Humphrey walks softly now. The thieves do not run away any more. One of them had a lot of time.
> no 0 | | Humphrey went through a rotten step with his loud boots. Somebody had to mend it.
> no 3 | g30 | Humphrey's loud boots have chased a thief out of the town. He dropped his bag, and nobody misses it.
# special:case:cake+end-king | both | m2 | g-10
! Shall we tell the town that it was you? | Good. They will laugh. But not at the others. | As you like, sire. I only told the guard. And he told nobody.
> yes 0 | b-2 | You told the town that you ate the cake. They laughed, and came to see the plate.
> yes 3 | b8 m3 | The town loves a king who eats cake in his sleep. They put a piece beside your bed every night.
> no 0 | | You gave the guard a coin, so that he says nothing. He bought a drum with it.
> no 3 | m-6 | Everybody knows now who ate the cake. A small song about it goes round. It has nine verses.
# special:case:cake+end-cat | both | m-1 | g-10 m2
! Shall the cat sleep outside from now on? | I tell her. She will not listen. | Good. She is already in your bed, sire.
> yes 0 | w-1 | The cat has to sleep outside. She scratched a short letter into your door.
> yes 3 | b-8 | The cat sleeps outside, and the mice have noticed. They have had a party in your kitchen.
> no 0 | | The cat may stay. The cook bought a lid for the cream.
> no 3 | b6 | The kitchen cat caught nine mice in one night. She put them in a line, for you to see.

# special:case:lion | ask | b-3 | g-10 m-1
! May I ask at the market, and pay with your bread? People see a lot from there. | Good. A lion on legs! Somebody must have laughed. | Then I ask the lion. He is quiet, too.
> no 0 | | Fergus asked the lion for an hour. Meanwhile a goat ate your roses. You need new ones.
# special:case:lion+bruna | ask | g-20 | w-2 m-2
! My big hammer broke on your gate. Will you buy me a new one? The gate is sorry, too. | Good! I show it to the gate first. | Then I use a stone. Like my grandmother.
> yes 3 | w5 g20 | Bruna has a new hammer. The axes are sharp again, and the first money goes to you.
> no 0 | | Bruna hits the iron with a stone now. Her new door does not close, and it is cold.
# special:case:lion+doug | trap | w-4 | b2
! I can dig a well right under your castle. Then nobody has to walk far. May I? | Good! If you hear knocking, it is me. | Right. Castles fall into wells. It happened to my cousin.
> yes 2 | w-6 m-2 | Doug dug under the castle. There is water now. It is in the cellar, in the hall, and in your shoes.
> no 0 | | Doug dug in the field instead. He found no water, but an old barrel of apples.
# special:case:lion+kit | ask | w-6 m3 | m-2
! The school roof drips on the children. Will you give me wood for it? | I start today. They can go on reading. | Then they learn to swim. Also useful.
> yes 3 | p2 m1 | The school roof is dry. A family with five children has heard of it, and they moved in.
> no 3 | b-4 m-2 | It rained into the school. All the children are at home, ill, and they eat all day.
# special:case:lion+paloma | both | g-30 m2 | m-1 b2
! I want to paint the town hall pink. All of it! Will you pay for the colour? | You will see it from the moon! | Then only the door. A small pink door.
> yes 3 50% | g60 | The pink town hall is in all the letters. People come from far away and rub their eyes. They pay.
> yes 3 50% | m-6 | The town hall is so pink that the mayor has a headache. He works at home, and nothing works.
> no 0 | | Paloma painted only the door. The baker sent her a cake for it. She shares it.
# special:case:lion+saw | trap | b3 | w-1 m1
! My bees want to live behind your throne. They only sting when somebody laughs. May they? | They thank you. Do not laugh now. | I tell them. They like it at the pond, too.
> yes 2 | m-6 | Linus's bees live behind your throne. Somebody made a joke. Eleven people were stung.
> no 0 | | Linus built a new house for the bees from your wood. It has a small door for each.
> no 3 | b6 | Linus's bees live at the pond and are happy. You get the first honey.
# special:case:lion+end-bruna | both | b-1 m-1 | m3
! Shall we carry him back to the gate? | Fine. But we tell him good night every evening. | Thank you! The ducks have already learned his name.
> yes 0 | | They carried the lion back. He looks friendlier than before. They were hungry.
> yes 3 | g50 m1 | A rich merchant saw the lion at your gate. He thought: here lives a real king. He paid in front.
> no 0 | w-1 | The lion may stay with the ducks. Somebody has built him a small roof.
> no 3 | g-40 | There is no lion at the gate any more. Two thieves just walked in and asked for the way.
# special:case:lion+end-doug | both | b-1 m-1 | m3
! Shall we carry him back to the gate? | Fine. My back asks for a day in bed. | Thank you! The ducks have already learned his name.
> yes 0 | | They carried the lion back. He looks friendlier than before. They were hungry.
> yes 3 | g50 m1 | A rich merchant saw the lion at your gate. He thought: here lives a real king. He paid in front.
> no 0 | w-1 | The lion may stay with the ducks. Somebody has built him a small roof.
> no 3 | g-40 | There is no lion at the gate any more. Two thieves just walked in and asked for the way.
# special:case:lion+end-kit | both | g-20 m2 | m-3
! Will you buy her picture of the lion? She needs new shoes. | Thank you! I carry it for you. I carry everything. | Then I buy it myself. In a hundred small pieces.
> yes 3 | g60 | You bought Paloma's lion. A duke saw it on your wall, and he paid three times as much.
> no 0 | b-2 | Kit carried the lion back alone. Then he ate until the cook had to sit down.
> no 3 | m-3 | A duke has bought Paloma's lion. It hangs next door now, and everybody asks why.
# special:case:lion+end-paloma | both | g-20 m2 | m-3
! Will you buy my picture of him? It is nearly dry. | Thank you! Do not touch the tail yet. | Then he goes back to the gate, and I go home.
> yes 3 | g60 | You bought Paloma's lion. A duke saw it on your wall, and he paid three times as much.
> no 0 | b-2 | Kit carried the lion back alone. Then he ate until the cook had to sit down.
> no 3 | m-3 | A duke has bought Paloma's lion. It hangs next door now, and everybody asks why.

# special:case:law | ask | g-10 | w-2 m-1
! Shall I put up a letter on every door? It says: whoever saw something, come! Ink is dear. | I shall write it very politely. Please, come. Now. | Then I ask myself. I ask very good questions.
> no 0 | | Quillby asked himself all night, by your fire. He was very strict.
# special:case:law+ambrose | ask | w-6 m2 | m-1
! Our roof is full of holes. We pray under umbrellas. Will you give us wood? | Bless you! God will be drier, too. | Then we pray louder. The rain is loud.
> yes 3 | b7 m1 | The monks have a dry roof. They have time for the garden again, and you get the first beans.
> no 3 | b-5 | It rained into the monks' cellar. Their flour is glue now. They ask you for bread.
# special:case:law+barnabas | tempt | g50 m-1 | m2
! A rich man wants a golden seat in church, in front of everybody. He pays you well. May he? | Then God must look around him. He is wide. | Good. He can sit beside the shoemaker. It helps.
> yes 3 | m-8 | A rich man sits on gold in the church. The others look at him, and nobody sings any more.
> no 0 | w-1 | The rich man sat beside the shoemaker. Now both have the same bench. It broke.
> no 3 | b5 | The rich man talked to the shoemaker in church, every Sunday. He gives bread to the street now.
# special:case:law+hopkin | risk | b-3 m4 | w-2
! I have made a beer that lets everybody sing. May the town drink it tonight? | Then close the windows. Or open them! | Then I pour it into the river. The fish will sing.
> yes 1 60% | b-5 m-2 | The whole town sang all night. Nobody baked, nobody worked, and nobody knows the second verse.
> yes 1 40% | m5 | The whole town sang all night. Two old enemies sang together. They still do.
> no 0 | | Hopkin poured the beer into the river. A man jumped in after it and had to be dried.
# special:case:law+pompadello | ask | g-10 m2 | b-2 m-1
! I want to cut the hair of all the children, for nothing. Will you pay for the soap? | Bravo! Tomorrow you will see their ears! | Then they keep their hair. And what lives in it.
> yes 3 | m4 | All the children have short hair. Some mothers took the wrong one home, for a moment.
> no 0 | | Nobody cut the children's hair. A bird laid eggs in one, and it was hungry.
# special:case:law+saw | ask | b-5 m2 | m-2
! There are more spoons than soup. Will you give us some bread for the poor? | Thank you. They will not know your name. God does. | Then I cut the pieces smaller. I am good at it.
> yes 3 | w5 m2 | The poor whom you gave bread swept the forest path. They brought you all the wood.
> no 3 | p-1 m-2 | The soup kitchen was empty. Somebody has packed his bag and gone to another town.
# special:case:law+end-ambrose | both | g-20 m3 | g20 m-3
! Will you burn that law? | Oh! Then I grow it for forty more years! | Then I cut it off. It was a warm beard.
> yes 3 | b6 m2 | You burned the law about beards. All the men let theirs grow, and one of them hid a cheese in it.
> no 0 | | Ambrose paid for his beard with the coins from the poor box. It was very quiet.
> no 3 | b-4 m-3 | Brother Ambrose has cut off his beard. The children cried. The monks have shut the kitchen.
# special:case:law+end-pompadello | both | m-1 | b-2 m2
! Shall I glue it in again? | I will. With hair wax. It holds forever. | Bravo! On Mondays you get your hair cut first!
> yes 0 | g10 | The page is in the book again. It smells of roses, and it shines.
> yes 3 | m-3 | No barber may work on Mondays. The town looks like a wet dog every Monday.
> no 0 | | The page is forgotten. Maestro Pompadello danced through the kitchen with a tray.
> no 3 | g50 m1 | Maestro Pompadello cuts hair on Mondays now. Half of the next kingdom comes to him, and pays.

# special:case:trumpet | ask | g-10 | m-1 b-1
! Will you buy me a new mouthpiece? Then I blow so loud that somebody feels bad and talks. | Thank you! Cover your ears! | Then I call it out with my mouth. Ta-raa. Sad.
> no 0 | | Tamsin sang the trumpet part with her mouth, all day. Then she needed tea and buns.
# special:case:trumpet+sefa | ask | w-4 m2 | m-2
! The mothers have no place to sit in the village. Will you give us wood for a bench? | Thank you. She smiled! Or it was wind. | Then we sit on the well. She drops things.
> yes 3 | p1 m3 | Mothers sit on the new bench all day. One from the next village liked it, and she stayed.
> no 2 | g-20 | A shoe, a spoon and a hat fell into the well. You pay the man who climbs down.
# special:case:trumpet+dilly | trap | b7 | b-1 m1
! I can put water into the milk. Then it is enough for everybody. Shall I? | Good. The cat looked at me. She knows. | Good. My cows would be so ashamed.
> yes 3 | m-7 | There is water in the milk. Everybody saw a small fish in his cup. It was a real one.
> no 0 | | There was not enough milk today. The children got bread with a little butter.
> no 3 | b5 | Dilly's milk is so good that the cheese makers come to her. You get a whole can.
# special:case:trumpet+robin | tempt | g30 | m2 b-1
! The inn wants me to sing all night, every night. They pay you for it. Shall I? | Then until morning! I know nine hundred songs. | You are right. A voice needs a pillow.
> yes 3 | m-6 | Robin sings at the inn all night, every night. Nobody sleeps. The guard sings along in his sleep.
> no 0 | | Robin sang only one song, and it was a good one. He got a supper for it.
> no 3 | g30 | Robin sings only on Saturdays. The inn is so full then that the innkeeper pays you a part.
# special:case:trumpet+saw | ask | g-10 m1 | w-2
! I want to teach the guards to knit, dear. Then they stay awake. Will you buy needles? | Good. The big one wants to make a hat for his mother. | Then they sleep, dear. Like big babies.
> yes 3 | g30 m2 | The guards knit at night. They were awake, and they caught a thief with a long scarf.
> no 0 | | The guards were asleep by the fire. It burned your wood all night, for nobody.
# special:case:trumpet+end-sefa | both | b-2 m2 | m-3
! Can the trumpet wait until she is awake? | Thank you. Shh. She is asleep. | Then I walk. Up and down. Up and down.
> yes 3 | m5 b3 | The trumpet waits for the baby now. The whole town sleeps longer, and wakes up friendly.
> no 0 | g10 | The trumpet blew at dawn. The baby was louder. The merchants got up early.
> no 3 | m-3 b-3 | The baby cries at every trumpet. Now she wakes the whole street, and the bakers burn the bread.
# special:case:trumpet+end-dilly | both | g30 m-2 | b-1 m2
! Shall I pay for a new trumpet? | Then the milk costs more. The cows are sorry. | Thank you! Tamsin can practise in the forest. With the bears.
> yes 3 | b-6 m-2 | Dilly had to pay for the trumpet. The milk is dear now, and the children drink water.
> no 0 | | Tamsin plays in the forest now. A bear came out and wanted something to eat.
> no 3 | b9 | It is quiet around the cows. They give so much milk that the cat has stopped asking.
`, `
# special:case:pond | ask | g-10 | m-2 b-1
! My frog can ask the other frogs. He wants a small golden ball for it. Will you buy one? | He says: a deal is a deal. | How sad. He had already put on his crown.
> no 0 | | The princess asked the frogs. They only said: quak. She needed a big breakfast.
# special:case:pond+toby | both | b-2 m3 | w-1 m-1
! My frog wants to be a prince. Somebody has to kiss him. Will you do it? | Err. He is still a frog. But a happy one. | He says you are not his type.
> yes 0 | | You kissed the frog. He is still a frog. Everybody clapped, and got hungry.
> yes 3 | g30 | The whole land talks about the king who kissed a frog. People come and want to see the place.
> no 0 | | The frog sat on your wood pile and looked at the princess. The wood is wet now.
# special:case:pond+rowan | ask | w-3 m1 | m-1 b-1
! The storks want to build a nest on your chimney. They need some wood. May they? | They say thank you. With their beaks. Clack! | Then they build it on the school. It is louder there.
> yes 3 | p2 m1 | Storks live on your chimney. Two babies were born this week. Nobody knows how they do it.
> no 0 | | The storks threw the children's lunch from the school roof. You sent a new one.
# special:case:pond+marnie | both | g20 m-1 | m1 b1
! I want to sell fish under Lady Crane's window. She says it smells. It does. May I? | I will sing, too. She will love it. | Then I stay by the river. The cats know the way.
> yes 3 | b-4 | Lady Crane has bought all the fish of Marnie, so that she goes away. There is none for the others.
> no 0 | | Marnie stayed by the river. Lady Crane sent her a cake, and she sent you half of it.
# special:case:pond+dagmar | risk | g-20 | w-1
! I saw a chest down in the lake. I need a longer rope. Will you pay for it? | Good. If I pull three times, pull back. | Then the fish keep it. They have no pockets.
> yes 2 65% | g80 | Dagmar has found the chest in the lake. It was full of old gold and one angry crab.
> yes 2 35% | m2 | Dagmar has found the chest in the lake. It was full of shoes. All of them left ones.
> no 0 | | Dagmar tied sheets together. They tore. She came home on a log, one of yours.
# special:case:pond+saw | trap | g20 | b-1
! These mushrooms are red, with white dots. So pretty! Shall I sell them for the soup? | Good. I never eat them myself. They look at me. | Good. Then only the snails get them.
> yes 1 | b-3 m-7 | Morwen's pretty mushrooms were in the soup. Half of the town saw green horses. The horses sang.
> no 0 | | The snails ate Morwen's red mushrooms. Then they ate your salad, very fast.
> no 3 | b5 | Morwen brings only brown mushrooms now. They are ugly, and very good.
# special:case:pond+end-toby | both | b-2 m3 | m-3
! May the goldfish stay in my bath until it is warm? | Thank you! One of them is called King. He eats the most. | Then I carry them back. One by one. With a blanket.
> yes 3 | g30 m2 | The goldfish are back in the pond, and there are more. They had babies in Toby's bath.
> no 0 | w-1 | Toby carried them back. He made a small fire at the pond, so that they are not cold.
> no 3 | g-30 m-2 | The pond is ice now, and the goldfish did not like it. The princess wants new ones, and an answer.
# special:case:pond+end-marnie | both | b2 m-2 | g-10 m2
! Shall I catch them all again? | Then I take my net. I shall close my eyes. | Thank you! They have already met a trout.
> yes 0 | | Marnie caught them again. One jumped into her pocket by itself.
> yes 3 | b-5 m-1 | Marnie cannot sell fish any more. She looks at them, and they look at her. The market is empty.
> no 0 | | The river is golden now. You bought two new fish for the pond. They look bored.
> no 3 | g50 m2 | People come to the river to see the golden fish. They pay for the ferry, and Marnie tells the story.

# special:case:pumpkin | ask | b-3 | m-2 g-10
! I can cook soup from the pieces. Whoever knows something gets a bowl. Will you give me bread for it? | Good. It is a sad soup. But thick. | Then I eat it alone, and I cry into it.
> no 0 | | Odo ate all the soup alone. The doctor had to come, and he sent you the bill.
# special:case:pumpkin+wurzel | risk | w-3 m1 | b-1
! I can build a hundred straw soldiers. Then the king next door is afraid of us. May I? | One will wave. Nobody knows why. | Then we are only as many as we are.
> yes 3 60% | g50 | The king next door saw your straw army on the hill. He sent a present, just to be safe.
> yes 3 40% | b-6 | A cow has eaten your straw army. The king next door watched it, and he laughed for a week.
> no 0 | | Wurzel's straw stayed in the barn. The mice moved in. Then they found your kitchen.
# special:case:pumpkin+hattie | tempt | g30 | m2 w-1
! Lady Crane wants to buy all my hats, so that nobody else has one. She pays you, too. Shall I sell? | Then it is a sad summer for heads. | Ha! I hoped so. Hats want to be seen.
> yes 3 | m-6 | Lady Crane has all the hats now. Everybody else has a red nose from the sun, and is angry.
> no 0 | | Hattie sells to everybody. Even your fence has a hat now. Two boards had to go for it.
> no 3 | g30 | Everybody in town wears one of Hattie's hats. Merchants think that it is a rich place, and stay.
# special:case:pumpkin+gaston | both | b-2 m2 | m-2 b1
! My helper burns everything. But he has five children. May I keep him? | Good. I hide the matches again. | Then I tell him. He will burn the letter.
> yes 3 | b7 | Gaston's helper has burned the sugar again. This time it was wonderful. Everybody wants it.
> no 3 | p-1 b-2 | The kitchen helper and his children have left. Nobody burns the toast now, and nobody laughs.
# special:case:pumpkin+saw | ask | g-20 m1 | b-1
! My apples are ripe, and I cannot carry them all. Will you pay for a cart? | Thank you! The first ones are for you. | Then I carry what I can. The wasps get the rest.
> yes 3 | b10 | Abena's cart is so full of apples that it left a trail. You get the best basket.
> no 0 | | The wasps got Abena's apples. Then they came to your table.
# special:case:pumpkin+end-wurzel | both | g-10 m2 | b1 m-2
! May my scarecrow keep your face? He scares the birds so well. | Thank you! I tell him good morning from you. | Then I give him a face like my uncle. Birds like him.
> yes 3 | b8 | The scarecrow with your face has saved the corn. Two farmers bowed to it by mistake.
> no 0 | | The scarecrow has lost his head. Odo made a pie from it, and sent you a piece.
> no 3 | b-6 | Wurzel's scarecrow has no face, and the birds are back. They sit on him and eat the corn.
# special:case:pumpkin+end-hattie | both | b2 m-2 | g-10 m2
! Shall I give it back to Odo? | Then my head is cold. And the worm must move out. | Ha! It is a hat! It was always a hat!
> yes 0 | | Odo has the lid again. It does not fit any more. He made soup from it.
> yes 3 | m-3 | Hattie had to give her best hat back. She sells only grey ones now, and people look like rain.
> no 0 | | Odo was angry. You paid for his pumpkin, and now he wants a hat, too.
> no 3 | g50 b2 | Everybody wants a hat like Hattie's. Odo sells pumpkins without lids, and lids without pumpkins.

# special:case:spoon | ask | g-10 | b-2 m-1
! The spoon thief is polite. Shall I pay the night people for a hint? They see more than we do. | Good. I ask everybody who yawns. | Then you eat your soup with a fork, sire.
> no 0 | | You ate your soup with a fork. It took so long that you ate the bread, too. All of it.
# special:case:spoon+needle | gift | m3 | g-10 m-1
! I would like to mend your robe, dear king. For nothing. May I? | Too kind. What a pretty button. Now it sits. | Pardon. Then the hole stays, and it is a rude hole.
> yes 0 | w-1 | Your robe is like new, and it smells of violets. One golden button is missing.
> no 0 | | The hole in your robe caught on the door. Now it is a window. You pay a tailor.
# special:case:spoon+valentin | trap | g-20 | m1 b-1
! I need a statue of myself on the market. People ask for it. Will you pay? | At last! Shall I look left or right? | Then they must look at the real one. Lucky people.
> yes 3 | m-5 | The statue of Count Plumeworth stands on the market. Everybody hangs washing on it.
> no 0 | | The count stood on the market himself. Somebody threw a bun at him. It was yours.
# special:case:spoon+soap | ask | g-10 m1 | m-2
! Will you buy soap for the whole town? Then your door gets some, too. It needs it! | Ha! Now they will smell like people! | Then stay dirty! All of you! Good day!
> yes 3 | m4 b2 | The town is clean. Two brothers saw each other's faces for the first time in years.
> no 3 | b-4 m-1 | Nobody washed, and half of the town has a cough. The bakers stay in bed.
# special:case:spoon+barnabas | ask | w-4 m2 | m-1 b-1
! The church door sticks. Half of my people stay outside. May I have wood for a new one? | Bless you. Now they have no excuse. | Then I preach through the key hole.
> yes 3 | g30 | The church has a new door. More people come, and there are more coins for the town in the box.
> no 0 | | The bishop preached through the key hole, until noon. All of them had lunch there.
# special:case:spoon+saw | ask | g-10 m1 | w-2
! The thief bent my telescope. Will you pay for the glass? Without it all stars are cousins. | Thank you. I see you very clearly now. | Then I look with my eyes. The moon is soup.
> yes 3 | g30 b2 | Celeste saw a storm in her telescope, a day before it came. The ships and the corn were safe.
> no 0 | | Celeste took the moon for a fire. The guards ran out and broke the stairs.
# special:case:spoon+end-needle | both | m-1 g-10 | m2
! Will you lock me up? I only ask because the bed must be made. | How kind. With a window, if you please. | What a king! I bow. No, deeper. Like this.
> yes 1 | b-3 m-1 | The cell is empty. The lock is polished. A card says: Nice bed. Thank you for the breakfast. P.
> no 0 | w-1 | He walked out through the wall. There is a small door in it now. Nobody has built it.
> no 2 | g40 | The golden spoon is back on your table. A card says: One does not steal from a gentleman. Twice. P.

# special:case:mirror | ask | g-10 m1 | b-2 m-1
! P. again! Shall I pay the boys to look into every puddle for him? | They run! One of them is already in a puddle. | Then nobody knows if you have soup on your nose, sire.
> no 0 | | You had soup on your nose all day. Three guests got the giggles, and then bread.
# special:case:mirror+pirouette | gift | m3 | w-2
! May I teach your guards to dance? For nothing, my dear. They walk like cupboards. | One, two, three. And smile at the wall! | Pardon! Then they walk on, like cupboards.
> yes 0 | g-10 | The guards dance through the hall. While they turned round, a candle danced away.
> no 0 | | A guard tried to dance alone. He fell into the wood pile, like a cupboard.
# special:case:mirror+valentin | tempt | g40 m-2 | b-1 m1
! My tailor works for me only. If you let him, I pay you well. Agreed? | Good. The others can wear bags. | Then other people wear my sleeves! I faint.
> yes 3 | m-6 | The tailor works only for the count. The town goes in old bags. The count complains about the view.
> no 0 | | The count fainted on your buffet. He got up with jam on his sleeves.
> no 3 | g30 | The tailor works for everybody. The whole town has new sleeves, and strangers buy them, too.
# special:case:mirror+tock | ask | g-20 m1 | b-2
! Your tower clock is slow by one day. Will you pay for a new wheel? | Thank you. Then tomorrow comes on time. | Then it is still yesterday. Enjoy it.
> yes 3 | b5 m2 | The tower clock is right again. Everybody comes on the right day. The baker is very glad.
> no 0 | | The market came one day too late. The bread was as hard as the tower.
# special:case:mirror+philippa | ask | b-4 m2 | m-2
! The old people sit alone at lunch. Will you give bread, so that they can eat together? | God bless you. And the one who snores. | Then I walk from door to door. My feet know the way.
> yes 3 | m3 g20 | The old people eat together now. One of them remembered where she hid a purse. It is for you.
> no 3 | b-3 m-2 | Sister Philippa has worn out her shoes, and she is in bed. Nobody cooks the soup.
# special:case:mirror+saw | both | w-3 m2 | b-2
! My scarecrows are lonely. May I build each of them a friend? I need wood for it. | They hold hands now. It is beautiful, and a little creepy. | Then I stand beside them myself. In turns.
> yes 3 | b7 | The scarecrows stand in the fields in pairs. The birds think that it is a wedding, and stay away.
> no 0 | | One scarecrow has fallen over. Wurzel says: from sorrow. The birds had a feast.
# special:case:mirror+end-pirouette | both | m-1 g-10 | m2
! Will you lock me up this time? I have brought my own pillow. | The same room, please. I have left a flower there. | You are the best audience of my life. Pardon. Tears.
> yes 1 | b-3 m-1 | The cell is empty again. A flower stands on the table. The card says: See you soon! P.
> no 0 | w-1 | He left through the chimney. He has cleaned it on the way.
> no 2 | g40 m1 | Your mirror hangs on the wall again. A card says: You look good in it, too. P.

# special:case:treasure | ask | g-10 m1 | b-2 m-1
! The thief looks like somebody we know! Shall I pay the gate, so that nobody leaves today? | Good. Look at them well, sire. Today they are not all who they are. | Then he can walk out. As my own mother!
> no 0 | | Nobody watched the gate. Somebody's mother walked out. She had been so hungry.
# special:case:treasure+gus | ask | g-20 | b-2 m-1
! My barn door hangs on one nail. The wind comes in and stays. Will you pay for a new one? | Thank you. The door will thank you, too. | Then the pigs hold it. In turns.
> yes 3 | b7 | The new barn door is shut, and the corn is dry. There is a basket of eggs for you.
> no 0 | | The barn door flew over the village. The corn flew behind it.
# special:case:treasure+ben | both | w-5 m2 | m-1 w2
! The children want a slide from the tower to the market. May I build it? | Good! Tell the cook to move his table. | Then they use the stairs. On trays.
> yes 3 | g30 m2 | The slide from the tower is so fast that grown men stand in line. They pay for a second time.
> no 0 | | The children took your trays. Ben kept the wood that he had already cut for you.
# special:case:treasure+otto | trap | b6 | m1 g-10
! I can sell the old sausages as new ones. With a lot of pepper. Shall I? | Good. I look away while they eat. | Right. I would not sleep. The sausages would not sleep, too.
> yes 2 | m-7 | Otto sold old sausages with a lot of pepper. The whole town ran. Nobody will tell you where to.
> no 0 | | Otto buried the old sausages. The dogs held a party in your garden.
> no 3 | b5 | Otto sells only fresh sausages. People trust him, and you get one that is longer than your arm.
# special:case:treasure+saw | trap | g-20 | b-1
! I can listen at every door for you. All day! Will you pay me for it? | I start now. You talk in your sleep, by the way. | Then I listen for nothing. Like before.
> yes 3 | m-6 | Prudence listens at every door, and you pay her. Now the whole town whispers, also about soup.
> no 0 | | Prudence listened at the kitchen door. It opened, and she fell into the dough.
> no 3 | g30 | Nobody is afraid to talk near your castle. Two merchants made a big deal at your gate, and paid.
# special:case:treasure+end-gus | both | g-20 m2 | m1 g10
! I am tired of windows. Will you give me work? I can find everything that is lost. | You will not be sorry. Here is your purse, by the way. | I understand. I take the room with the flower.
> yes 0 | | Percival Pardon works for you now. He has given back a spoon, a mirror and two crowns.
> yes 3 | g90 m2 | Percival Pardon has found the gold that the rich hide from the tax. He said pardon to every one of them.
> no 0 | | This time he stays. He has asked for curtains. The key of the treasure is back.
> no 3 | b-3 m2 | Percival Pardon is still in his cell. He teaches the guards manners. They eat with small spoons now.
# special:case:treasure+end-ben | both | g-20 m2 | m1 g10
! I am tired of windows. Will you give me work? I can find everything that is lost. | You will not be sorry. Here is your purse, by the way. | I understand. I take the room with the flower.
> yes 0 | | Percival Pardon works for you now. He has given back a spoon, a mirror and two crowns.
> yes 3 | g90 m2 | Percival Pardon has found the gold that the rich hide from the tax. He said pardon to every one of them.
> no 0 | | This time he stays. He has asked for curtains. The key of the treasure is back.
> no 3 | b-3 m2 | Percival Pardon is still in his cell. He teaches the guards manners. They eat with small spoons now.

# special:case:hurt-1 | both | g-10 m1 | m-3
! It was not me! I have never even taken a second biscuit. Will you say sorry to me? | Thank you. I take the biscuit now, too. | Not a word? Then I go home. Alone. In the rain.
> no 2 | b-3 | You pointed at {name}, and you did not say sorry. Nobody brings you anything from the market.
# special:case:hurt-2 | both | g-10 m1 | m-3
! Me? No! And now they all look at me. Will you pay for a drink, and say sorry? | Good. Everybody can be wrong. But not twice. | Then I tell my mother. You do not know my mother.
> no 2 | b-3 | The mother of {name} was here. She said nothing. She only took back her cake, and looked at you.
# special:case:hurt-3 | both | b-2 m1 | m-3
! I did not do it! Look at my hands. Honest hands! Will you say sorry, in front of them all? | Thank you. That was not easy for a king. | I see. A king is never wrong. Only his finger.
> no 2 | w-3 | You did not say sorry to {name}. Somebody has written it on your fence. It is a long fence.
`);
