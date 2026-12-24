// Quarrels: two visitors stand before the king at once, argue in turns, and both have a point.
// The loser remembers and returns 4 to 9 days later with a small revenge or twist; 6 pairs later reunite as partners.
const quarrels = (() => {
  const P = PALETTE;
  const TRAIT_LABELS = { small: 'small ones', loud: 'loud ones', clever: 'clever ones', stubborn: 'stubborn ones' };

  // ---- two special quarrel participants not in the cast: a racing snail and an escaped echo
  const SNAIL_INK = {
    k: OUTLINE, W: '#ffffff',
    s: P.orange[3], S: P.orange[4], r: P.orange[2], R: P.orange[1],
    y: P.gold[4], g: P.gold[3],
    b: P.plaster[3], B: P.plaster[4], d: P.plaster[2], D: P.plaster[1],
    c: P.red[3], C: P.red[2],
  };
  const drawSnail = (layer, pose) => {
    const bob = pose.legs === 'stride' ? -1 : pose.legs === 'pass' ? 1 : 0;
    const eye = pose.eyesClosed ? P.plaster[3] : OUTLINE;
    const mouth = pose.mouthOpen ? '#7a1f2e' : P.plaster[1];
    const ink = { ...SNAIL_INK, E: eye, m: mouth };
    layer.map([
      '..............B..B..',
      '.............WKW.WKW',
      '.............WEW.WEW',
      '....sssss.....B..B..',
      '..ssSSSSSss...b..b..',
      '.sSSgggrRSSs..b..b..',
      '.sSgyyygrRSs..bBBb..',
      'sSSgyRrygrRSsbBBBBb.',
      'sSgyRyrRgrRSsBBBBBb.',
      'sSSgRRRrgrRSsBBmBBb.',
      '.sSRrrrrrRSssBBBBd..',
      '.ssRRRRRRssBBBBBBd..',
      '..ddBBBBBBBBBBBBdd..',
      '.ddddDDDDDDDDDDDDdd.',
    ], ink, 14, 36 + Math.min(0, bob));
    // A tiny red racing scarf fluttering behind the shell.
    layer.map(['cCC.', '.cC.'], ink, 11, 41 + bob);
  };
  LOWER_FEET['sheldon-glide'] = 47;

  const drawEcho = (layer, pose) => {
    const colors = {
      ...castColors({ hair: 'white', top: 'blue', legs: 'white', skin: 'pale' }, pose),
      H: P.white[4], h: P.white[2], S: P.white[4], s: P.blue[4],
      C: P.blue[4], c: P.blue[3], L: '#ffffff', Q: '#ffffff',
      P: P.white[3], p: P.white[2], B: P.blue[2], b: P.blue[1], K: P.blue[2], k: P.blue[1],
    };
    const left = SPRITE.footX - 6;
    const top = SPRITE.footY - 24;
    const legs = TROUSER_ROWS[pose.legs];
    layer.map(legs, colors, left, SPRITE.footY - legs.length);
    layer.map(TORSO_ROWS, colors, left, top + 10);
    const headRows = [...HEAD_ROWS];
    if (pose.eyesClosed) headRows[5] = headRows[5].replaceAll('E', 'S');
    if (pose.smiling) Object.assign(headRows, SMILE_ROWS);
    layer.map(headRows, { ...colors, H: null, h: null }, left, top);
    // Sound-wave rings floating beside the echo's cupped ears.
    const wave = pose.mouthOpen ? P.gold[4] : P.blue[4];
    layer.rect(left - 3, top + 4, 1, 3, wave);
    layer.rect(left - 5, top + 3, 1, 5, P.white[3]);
    layer.rect(left + 13, top + 4, 1, 3, wave);
    layer.rect(left + 15, top + 3, 1, 5, P.white[3]);
    // Cupped ear-horns matching Conrad Halloo's silhouette, in pale echo blue.
    layer.rect(left - 1, top + 3, 2, 4, P.blue[3]);
    layer.rect(left + 11, top + 3, 2, 4, P.blue[3]);
  };

  const EXTRA_PEOPLE = {
    'sheldon-glide': { name: 'Sheldon Glide', voice: 'tortoise', tone: 5, look: { id: 'sheldon-glide', animal: drawSnail } },
    'conrads-echo': { name: "Conrad's Echo", voice: 'robin', tone: 3.5, volume: 0.45, look: { id: 'conrads-echo', animal: drawEcho } },
  };

  // Resolves any existing cast member, story person, original eight visitor, or extra quarrel figure.
  function actorOf(key) {
    if (EXTRA_PEOPLE[key]) return EXTRA_PEOPLE[key];
    const storyPerson = personNamed(key);
    if (storyPerson) {
      const voiceInfo = CAST_VOICES[idOf(storyPerson.name)] || {};
      return {
        name: storyPerson.name, rank: storyPerson.rank, look: storyPerson.look,
        voice: storyPerson.voice || voiceInfo.voice || 'ben', tone: storyPerson.tone ?? voiceInfo.tone ?? 0,
        volume: storyPerson.volume ?? voiceInfo.volume, mark: storyPerson.mark ?? voiceInfo.mark,
      };
    }
    const castMember = CAST.find((entry) => entry.id === key);
    if (castMember) {
      const voiceInfo = CAST_VOICES[key] || { voice: 'ben', tone: 0 };
      return { name: castMember.name, rank: castMember.rank, look: castMember.look, ...voiceInfo };
    }
    return { name: 'A Villager', voice: 'ben', tone: 0, look: { hair: 'brown', top: 'blue', legs: 'brown' } };
  }

  // ---- 16 quarrels, 32 loser follow-ups (left/right), and 6 third-part reunions
  // Every quarrel has distinct changes on left (yes) vs right (no), and concrete silly banter.
  const QUARRELS = [
    // 1. Who owns the shadow of a tree at noon (has 3rd part!)
    {
      id: 'tree-shadow',
      left: 'gus', right: 'hazel',
      traits: { left: 'stubborn', right: 'clever' },
      answers: { yes: 'Farmer Gus', no: 'Hazel' },
      loserMood: 'furious', leaveStyle: 'arguing',
      dialogue: [
        { side: 'left', words: 'At noon her oak drops its shade right on my turnips! That shade is on my soil!', act: 'shake' },
        { side: 'right', words: 'My tree made that shadow, Gus! You did not even water the shadow!', act: 'cross' },
        { side: 'left', words: 'I will share sweet loaves if the shade is mine, Your Majesty. Who owns it?', to: 'king', act: 'glare' },
        { side: 'right', words: 'Or give the shade to the woods, Your Majesty, and I will bring fresh timber!', to: 'king', act: 'hop' },
      ],
      thanks: 'Ha! My turnips stay cool, and you get fresh loaves!',
      sorry: 'Fair and leafy! Fresh oak logs are on their way!',
      change: { bread: 4, wood: -2 },
      changeIfRefused: { wood: 5, bread: -2 },
      news: { yes: 'Farmer Gus fenced in a square of shade for his turnips.', no: 'Hazel posted a toll sign on the noon shadow.' },
      followUps: {
        // Left (Gus) lost -> he returns
        left: {
          words: 'I dug a hole to keep my own shade, Your Majesty. Now it is a pond. Buy fish?',
          thanks: 'Splendid! The turnips are learning to swim.',
          sorry: 'Then I will call it a very wet cellar.',
          change: { gold: -20, bread: 5 },
          changeIfRefused: { people: 2 },
          news: { yes: 'Farmer Gus opened a turnip pond at noon.', no: 'Gus filled his shade-hole back up with sighs.' },
        },
        // Right (Hazel) lost -> she returns
        right: {
          words: 'I trained the oak to lean left at noon, Your Majesty! Shall I charge for sun?',
          thanks: 'Bright idea! Even the squirrels wear tiny hats.',
          sorry: 'Then the tree leans back. Gently, now.',
          change: { gold: 30, wood: -2 },
          changeIfRefused: { wood: 3, people: 1 },
          news: { yes: 'Hazel sold sunny spots beside her leaning oak.', no: 'The oak straightened up with a loud creak.' },
        },
      },
      reunion: {
        dialogue: [
          { side: 'left', words: 'Hazel and I made peace under the oak, Your Majesty! We set up benches in the shade.', act: 'nod' },
          { side: 'right', words: 'Turnip pies and pine tea all afternoon! May we open the Noon Picnic for the town?', to: 'king', act: 'nod' },
        ],
        answers: { yes: 'Open it', no: 'Too shady' },
        thanks: 'Come at noon! We saved the coolest bench for you.',
        sorry: 'Then we will picnic alone. More pies for us!',
        change: { gold: 30, people: 5, wood: -2 },
        changeIfRefused: { bread: 3, people: -1 },
        news: { yes: 'Gus and Hazel opened a shady picnic grove at noon.', no: 'Gus and Hazel ate twelve pies under the oak alone.' },
      },
    },

    // 2. Two musicians who both want the last note (has 3rd part!)
    {
      id: 'last-note',
      left: 'robin', right: 'maestro-pompadello',
      traits: { left: 'small', right: 'loud' },
      answers: { yes: 'Robin', no: 'Pompadello' },
      loserMood: 'furious', leaveStyle: 'winner-first',
      dialogue: [
        { side: 'left', words: 'Our duet ended on Tuesday, Your Majesty, but he keeps adding one last toot!', act: 'hop' },
        { side: 'right', words: 'A true finale needs brass! His tiny plink is a sneeze, not an ending!', act: 'shake' },
        { side: 'left', words: 'Pick my quiet lute for the folk, Your Majesty! They need sleep!', to: 'king', act: 'cross' },
        { side: 'right', words: 'Pick my grand horn, Your Majesty! Rich guests throw gold for a loud finish!', to: 'king', act: 'glare' },
      ],
      thanks: 'Plink! There. The song is finally over. Sweet dreams!',
      sorry: 'BWAAAP! Magnificent! Hear the coins rain down!',
      change: { people: 5, gold: -10 },
      changeIfRefused: { gold: 30, people: -2 },
      news: { yes: 'Robin played the final plink. The whole town napped.', no: 'Pompadello held the last note until three windows shook.' },
      followUps: {
        left: {
          words: 'I wrote a completely silent song for revenge, Your Majesty. May I play it now?',
          thanks: 'Listen! ...There, that was the chorus.',
          sorry: 'Shh! You are talking over the best silence.',
          change: { people: 4, gold: -5 },
          changeIfRefused: { gold: 10 },
          news: { yes: 'Robin performed a silent concert. Everyone clapped softly.', no: 'Robin hummed his silent song on the way out.' },
        },
        right: {
          words: 'If I cannot have the last note, I claim the FIRST note of dawn! May I, Sire?',
          thanks: 'BWAAAP at five sharp! Nobody will miss breakfast!',
          sorry: 'Then the rooster keeps his job. For now.',
          change: { gold: 30, bread: -2 },
          changeIfRefused: { people: 3 },
          news: { yes: 'Pompadello woke the whole town with one royal blast.', no: 'Pompadello polished his horn and sulked in B flat.' },
        },
      },
      reunion: {
        dialogue: [
          { side: 'left', words: 'We solved the last-note quarrel, Your Majesty! We wrote a song with NO end!', act: 'nod' },
          { side: 'right', words: 'It loops forever! May we play our Endless Round at the castle gate?', to: 'king', act: 'nod' },
        ],
        answers: { yes: 'Play on', no: 'Spare us' },
        thanks: 'One, two, three, forever! Listen to the crowd sing!',
        sorry: 'We will hum it quietly until next winter.',
        change: { gold: 40, people: 6, bread: -3 },
        changeIfRefused: { gold: 10, people: 1 },
        news: { yes: 'Robin and Pompadello started a song that never stops.', no: 'The endless song was stopped right before verse nine.' },
      },
    },

    // 3. A snail and a tortoise after a race that nobody saw (has 3rd part!)
    {
      id: 'slow-race',
      left: 'slow-solomon', right: 'sheldon-glide',
      traits: { left: 'stubborn', right: 'small' },
      answers: { yes: 'The tortoise', no: 'The snail' },
      loserMood: 'sad', leaveStyle: 'winner-first',
      dialogue: [
        { side: 'left', words: 'We raced across one paving stone for three weeks! I won by half a toe!', act: 'shake' },
        { side: 'right', words: 'My eye stalk crossed the moss first! Everyone went home before we finished!', act: 'hop' },
        { side: 'left', words: 'Name me champion, Your Majesty, and I will teach your guards steady patience.', to: 'king', act: 'glare' },
        { side: 'right', words: 'Name me winner, Your Majesty, and I will donate my lucky shiny lettuce coins!', to: 'king', act: 'cross' },
      ],
      thanks: 'Victory! I shall begin my victory lap on Thursday.',
      sorry: 'Whoosh! Look at that silver trail of glory!',
      change: { people: 4, wood: 2, bread: -2 },
      changeIfRefused: { gold: 30, bread: -2 },
      news: { yes: 'Slow Solomon won the three-week race by half a toe.', no: 'Sheldon Glide was crowned the fastest snail on one stone.' },
      followUps: {
        left: {
          words: 'I built wooden hurdles one twig high for the rematch, Your Majesty. Fund it?',
          thanks: 'Splendid! The first jump is scheduled for autumn.',
          sorry: 'Then I will step over one pebble at home.',
          change: { wood: -3, people: 5 },
          changeIfRefused: { wood: 2 },
          news: { yes: 'Solomon began a hurdle race across three twigs.', no: 'Solomon tucked his head in for a thoughtful week.' },
        },
        right: {
          words: 'I glued a tiny sail to my shell for speed, Your Majesty! May I race the breeze?',
          thanks: 'Hold your hat! I am moving at two inches a minute!',
          sorry: 'Then I fold the sail and glide the classic way.',
          change: { gold: -10, people: 5 },
          changeIfRefused: { gold: 20 },
          news: { yes: 'Sheldon sailed across the courtyard in record time.', no: 'Sheldon traded his tiny sail for a crisp cabbage leaf.' },
        },
      },
      reunion: {
        dialogue: [
          { side: 'left', words: 'Sheldon and I started a Royal Slow Post, Your Majesty. No letter ever gets bent!', act: 'nod' },
          { side: 'right', words: 'It arrives next spring, fresh as dew! Shall we carry the court mail?', to: 'king', act: 'nod' },
        ],
        answers: { yes: 'Hire them', no: 'Too slow' },
        thanks: 'We are already on our way! Look, one inch already!',
        sorry: 'Take your time thinking. We are not going far.',
        change: { gold: 40, people: 5, wood: -2 },
        changeIfRefused: { bread: 2, people: 1 },
        news: { yes: 'Solomon and Sheldon opened the Royal Slow Post.', no: 'The Slow Post left a polite leaflet two days later.' },
      },
    },

    // 4. A man and his echo (has 3rd part!)
    {
      id: 'echo',
      left: 'conrad-halloo', right: 'conrads-echo',
      traits: { left: 'loud', right: 'clever' },
      answers: { yes: 'Conrad', no: 'The echo' },
      loserMood: 'furious', leaveStyle: 'arguing',
      dialogue: [
        { side: 'left', words: 'My own echo jumped out of the valley and started shouting BEFORE I do!', act: 'shake' },
        { side: 'right', words: 'Before I do! I do! Why wait for him? People tip ME coins at the cliff!', act: 'hop' },
        { side: 'left', words: 'Order him back into my jar, Your Majesty! I will share my mountain wood.', to: 'king', act: 'cross' },
        { side: 'right', words: 'Set me free, Your Majesty! Free! I will split my cliff coins with the crown!', to: 'king', act: 'glare' },
      ],
      thanks: 'Into the jar you go! Thank you, Majesty! ...Jesty.',
      sorry: 'Free at last! Last! Catch these shiny coins! Coins!',
      change: { wood: 5, gold: -10 },
      changeIfRefused: { gold: 30, people: -1 },
      news: { yes: 'Conrad corked his unruly echo back into a glass jar.', no: 'Conrad lost custody of his own echo at the cliff.' },
      followUps: {
        left: {
          words: 'Without my echo the valley is so quiet I hear my knees! May I hire a choir?',
          thanks: 'La la la! That is much better than creaking knees.',
          sorry: 'Then I will just whisper to the sheep. Sheep.',
          change: { gold: -20, people: 5 },
          changeIfRefused: { bread: 2 },
          news: { yes: 'Conrad hired six singers to echo him politely.', no: 'Conrad practised nodding quietly in the hills.' },
        },
        right: {
          words: 'I got out of the jar! Jar! Only for five minutes! May I repeat your orders?',
          thanks: 'Double orders! Double speed! Speed! Here is a tip!',
          sorry: 'Back to the lid! Lid! It smells of pickles in there.',
          change: { gold: 30, people: 2, bread: -2 },
          changeIfRefused: { wood: 3 },
          news: { yes: 'An escaped echo repeated royal orders across town.', no: 'The echo corked itself back up with a tiny pop.' },
        },
      },
      reunion: {
        dialogue: [
          { side: 'left', words: 'My echo and I practise turns now, Your Majesty! I shout high, he answers low.', act: 'nod' },
          { side: 'right', words: 'Answers low! Low! May we sing a two-man show in your square tonight?', to: 'king', act: 'nod' },
        ],
        answers: { yes: 'Sing on', no: 'Quiet night' },
        thanks: 'Halloo! Halloo! Half the ticket box is yours, Sire!',
        sorry: 'Good night! Night! We will hum in a teacup.',
        change: { gold: 50, people: 5, bread: -2 },
        changeIfRefused: { people: 2 },
        news: { yes: 'Conrad and his echo sang a sold-out duet in town.', no: 'Conrad and his echo bowed twice and left softly.' },
      },
    },

    // 5. Whose turn it is to be the front of a horse costume (has 3rd part!)
    {
      id: 'horse-costume',
      left: 'jingle-the-jester', right: 'bruno',
      traits: { left: 'loud', right: 'stubborn' },
      answers: { yes: 'Jingle', no: 'Hector' },
      loserMood: 'furious', leaveStyle: 'loser-storms',
      dialogue: [
        { side: 'left', words: 'For the parade horse, I must be the head! Only I can wink and neigh in rhyme!', act: 'cross' },
        { side: 'right', words: 'I was the back half all spring! I am tired of staring at Jingle\'s bells!', act: 'hop' },
        { side: 'left', words: 'Put me in front, Your Majesty, and the crowd will toss gold at our hooves!', to: 'king', act: 'shake' },
        { side: 'right', words: 'Put me in front, Your Majesty, and I will haul logs like a real warhorse!', to: 'king', act: 'glare' },
      ],
      thanks: 'Neigh-haha! Look at these teeth! Follow closely, tail!',
      sorry: 'Finally, fresh air! Stand back, I am trotting!',
      change: { gold: 30, wood: -2 },
      changeIfRefused: { wood: 6, gold: -10 },
      news: { yes: 'Jingle led the parade horse while Hector muttered behind.', no: 'Hector wore the horse head and carried four logs at once.' },
      followUps: {
        left: {
          words: 'As the horse tail I invented a grand kick-dance, Your Majesty! Want a show?',
          thanks: 'Swish, swish! Nobody even looked at the front!',
          sorry: 'Then I retire from tails and juggle turnips.',
          change: { people: 5, bread: -2 },
          changeIfRefused: { gold: 10 },
          news: { yes: 'Jingle stole the parade from the back of the horse.', no: 'Jingle hung his horse tail on a hook by the door.' },
        },
        right: {
          words: 'Since I am the back half, I sewed a window in the rear! May I paint a face on it?',
          thanks: 'Now both ends wave at the children! Brilliant!',
          sorry: 'Then I will keep staring at Jingle\'s shiny boots.',
          change: { gold: -10, people: 5 },
          changeIfRefused: { wood: 3 },
          news: { yes: 'Hector painted a cheerful moustache on the horse rear.', no: 'Hector carried extra pillows into the horse costume.' },
        },
      },
      reunion: {
        dialogue: [
          { side: 'left', words: 'We stitched a SECOND head onto the parade horse, Your Majesty! Both ends bow!', act: 'nod' },
          { side: 'right', words: 'Nobody is the tail ever again! May our two-headed horse lead the fair?', to: 'king', act: 'nod' },
        ],
        answers: { yes: 'Lead it', no: 'One head' },
        thanks: 'Double neigh! Twice the cheers and twice the coins!',
        sorry: 'We will walk sideways then. Confusing, yet grand!',
        change: { gold: 40, people: 6, wood: -2 },
        changeIfRefused: { people: 2, gold: 5 },
        news: { yes: 'A glorious two-headed costume horse led the royal fair.', no: 'Jingle and Hector agreed to take turns every block.' },
      },
    },

    // 6. The baker and the goose over a warm pie (has 3rd part!)
    {
      id: 'goose-bread',
      left: 'poppy', right: 'gregory-honk',
      traits: { left: 'stubborn', right: 'loud' },
      answers: { yes: 'Poppy', no: 'The goose' },
      loserMood: 'furious', leaveStyle: 'arguing',
      dialogue: [
        { side: 'left', words: 'I put a hot apple pie on my sill to cool, and this goose sat right on it!', act: 'hop' },
        { side: 'right', words: 'HONK! (It is round, it is warm, so it is his egg. He will hatch it by noon!)', act: 'shake' },
        { side: 'left', words: 'Shoo him off, Your Majesty, and I will bake a fresh batch for your pantry!', to: 'king', act: 'glare' },
        { side: 'right', words: 'HONK! (Let him sit, and the whole town will come to watch a pie hatch!)', to: 'king', act: 'cross' },
      ],
      thanks: 'Shoo! Fresh pies coming right up, Your Majesty!',
      sorry: 'HONK! (He fluffs his feathers proudly over the crust.)',
      change: { bread: 6, people: -1 },
      changeIfRefused: { people: 5, bread: -2 },
      news: { yes: 'Poppy rescued her apple pie from a very cross goose.', no: 'Fifty citizens gathered to watch Gregory hatch a pie.' },
      followUps: {
        left: {
          words: 'The goose hatched a flat pie, so I baked stone decoy pies! Need some for walls?',
          thanks: 'Hard as granite, smells of nutmeg! Good for doors.',
          sorry: 'Then I will use them as very round doorstops.',
          change: { wood: 4, gold: -10 },
          changeIfRefused: { bread: 3 },
          news: { yes: 'Poppy supplied nutmeg-scented decoy pies for the yard.', no: 'Poppy locked her windowsill behind a tiny gate.' },
        },
        right: {
          words: 'Honk! (He brought a real wooden bowl to sit on instead. May he warm it here?)',
          thanks: 'HONK! (He sits by the fire and guards your boots.)',
          sorry: 'Honk. (He waddles off with his bowl like a shield.)',
          change: { wood: -2, people: 4, gold: 10 },
          changeIfRefused: { wood: 2 },
          news: { yes: 'Gregory warmed a wooden bowl by the royal hearth.', no: 'Gregory marched out wearing a bowl as a helmet.' },
        },
      },
      reunion: {
        dialogue: [
          { side: 'left', words: 'Gregory chases pie thieves off my sill now, Your Majesty! Best guard I ever had!', act: 'nod' },
          { side: 'right', words: 'HONK! (One warm crust a day, fair wages! May we open the Goose Bakery?)', to: 'king', act: 'nod' },
        ],
        answers: { yes: 'Bless it', no: 'No geese' },
        thanks: 'Honk and hooray! Warm rolls and zero thieves!',
        sorry: 'He still sits by the door. Nobody dares steal a crumb.',
        change: { gold: 40, bread: 4, people: 4 },
        changeIfRefused: { bread: 2, people: 1 },
        news: { yes: 'Poppy and Gregory opened the safest bakery in the land.', no: 'Gregory kept guarding Poppy\'s crusts for free.' },
      },
    },

    // 7. Who owns the moon in the puddle
    {
      id: 'puddle-moon',
      left: 'celeste-farsight', right: 'hoppington-green',
      traits: { left: 'clever', right: 'small' },
      answers: { yes: 'Celeste', no: 'The frog' },
      loserMood: 'sad', leaveStyle: 'winner-first',
      dialogue: [
        { side: 'left', words: 'I was measuring the moon in the courtyard puddle when he cannonballed onto it!', act: 'cross' },
        { side: 'right', words: 'Ribbit! (That puddle is his bathtub! If the moon sits in it, it pays rent!)', act: 'hop' },
        { side: 'left', words: 'Keep the water still for science, Your Majesty, and my star chart brings gold!', to: 'king', act: 'glare' },
        { side: 'right', words: 'Ribbit! (Let him splash, and the frogs will sing lullabies to the town!)', to: 'king', act: 'shake' },
      ],
      thanks: 'Still as glass! Look, I found a brand new crater!',
      sorry: 'SPLASH! (He floats on his back right over the moon.)',
      change: { gold: 30, people: -1 },
      changeIfRefused: { people: 5, gold: -10 },
      news: { yes: 'Celeste mapped the moon in a strictly splash-free puddle.', no: 'Hoppington broke the moon into twelve sparkling ripples.' },
      followUps: {
        left: {
          words: 'I put a mirror in a bucket so no frog can splash my moon! Buy a pocket moon?',
          thanks: 'Do not tip it, or the stars spill on your shoes.',
          sorry: 'Then I will carry the sky home myself.',
          change: { gold: -20, people: 5 },
          changeIfRefused: { gold: 10 },
          news: { yes: 'Celeste sold pocket moons in shiny tin buckets.', no: 'Celeste aimed her spyglass back at the real sky.' },
        },
        right: {
          words: 'Ribbit! (He dug his own puddle shaped like a crown. May he fill it from your well?)',
          thanks: 'Ribbit! (A royal bath! He tosses up five old coins.)',
          sorry: 'Ribbit. (He waits patiently for Tuesday rain.)',
          change: { gold: 30, bread: -2 },
          changeIfRefused: { people: 2 },
          news: { yes: 'Hoppington opened a crown-shaped frog bath by the well.', no: 'Hoppington sat under a bucket waiting for rain.' },
        },
      },
    },

    // 8. The chimney sweep and the rooster at dawn
    {
      id: 'roof-chimney',
      left: 'dugg', right: 'captain-cockadoodle',
      traits: { left: 'small', right: 'loud' },
      answers: { yes: 'Ashby', no: 'The rooster' },
      loserMood: 'furious', leaveStyle: 'loser-storms',
      dialogue: [
        { side: 'left', words: 'This rooster crows straight down my chimney at five! Soot lands in my tea!', act: 'shake' },
        { side: 'right', words: 'COCK-A-DOODLE! (A chimney makes his voice sound twice as noble! He needs it!)', act: 'hop' },
        { side: 'left', words: 'Give me peace on the roofs, Your Majesty, and I will salvage dry firewood!', to: 'king', act: 'cross' },
        { side: 'right', words: 'CROW! (Let him use the chimney, and bakers wake early with extra loaves!)', to: 'king', act: 'glare' },
      ],
      thanks: 'Blessed quiet! And look at all this dry kindling!',
      sorry: 'COCK-A-DOODLE! (Three chimneys ring like trumpets!)',
      change: { wood: 5, bread: -2 },
      changeIfRefused: { bread: 5, people: -1 },
      news: { yes: 'Ashby capped the chimneys against five-o-clock crowing.', no: 'Captain Cockadoodle shook the town awake through a flue.' },
      followUps: {
        left: {
          words: 'I knitted wool earmuffs for the chimneys, Your Majesty! Shall we fit the castle?',
          thanks: 'Warm chimneys and quiet mornings! Lovely!',
          sorry: 'Then I will wear the giant earmuffs myself.',
          change: { gold: -20, wood: 5 },
          changeIfRefused: { people: 2 },
          news: { yes: 'Every castle chimney got bright wool earmuffs.', no: 'Ashby wore chimney-sized earmuffs down the street.' },
        },
        right: {
          words: 'Crow? (He found an empty barrel to crow into instead. May he keep it here?)',
          thanks: 'BWOO-DOODLE! (He bows proudly; a coin rolls out.)',
          sorry: 'Bawk. (He tries whispering. It is still very loud.)',
          change: { wood: -2, gold: 30 },
          changeIfRefused: { people: 2 },
          news: { yes: 'Captain Cockadoodle crowed proudly from an oak barrel.', no: 'The rooster practised a polite indoor whisper.' },
        },
      },
    },

    // 9. The cheesemaker and the mouse over the holes
    {
      id: 'cheese-mouse',
      left: 'greta-goldenrind', right: 'crumb',
      traits: { left: 'stubborn', right: 'small' },
      answers: { yes: 'Greta', no: 'Crumb' },
      loserMood: 'sad', leaveStyle: 'winner-first',
      dialogue: [
        { side: 'left', words: 'Your Majesty, this mouse chewed twelve tunnels right through my prize wheel!', act: 'hop' },
        { side: 'right', words: 'Squeak! (He only ate the HOLES! Every bit of cheese around them is still there!)', act: 'shake' },
        { side: 'left', words: 'Ban him from my cellar, Your Majesty, and take a solid gold wheel of profit!', to: 'king', act: 'glare' },
        { side: 'right', words: 'Squeak! (Rule that holes are free, and mice will tell tales of your kindness!)', to: 'king', act: 'cross' },
      ],
      thanks: 'Justice! No more tiny architects in my cheddar!',
      sorry: 'Squeak! (He bows with a toothpick and smiles wide.)',
      change: { gold: 30, people: -1 },
      changeIfRefused: { people: 5, bread: -2 },
      news: { yes: 'Greta posted a tiny "No Hole-Eaters" sign on her cheese.', no: 'The king ruled that cheese holes belong to all mice.' },
      followUps: {
        left: {
          words: 'I invented hole-free cheese so flat you can slide it under doors! Buy a stack?',
          thanks: 'Pancake cheddar! Not a single hole to argue over.',
          sorry: 'Then I will shingle my dairy roof with it.',
          change: { gold: -20, bread: 5 },
          changeIfRefused: { wood: 2 },
          news: { yes: 'Greta launched flat pancake cheese at the market.', no: 'Greta stacked flat cheeses into a neat yellow bench.' },
        },
        right: {
          words: 'Squeak! (He opened a museum of fine holes. Only air inside! Buy a ticket?)',
          thanks: 'Squeak! (Look at that round one! Imported from noon.)',
          sorry: 'Squeak... (He sweeps the best holes into a thimble.)',
          change: { gold: -10, people: 5 },
          changeIfRefused: { gold: 10 },
          news: { yes: 'Crumb opened a wildly popular Museum of Cheese Holes.', no: 'Crumb donated three rare holes to the wind.' },
        },
      },
    },

    // 10. The hatmaker and the owl over a very tall hat
    {
      id: 'hat-nest',
      left: 'hattie-brimble', right: 'professor-hoot',
      traits: { left: 'clever', right: 'stubborn' },
      answers: { yes: 'Hattie', no: 'The owl' },
      loserMood: 'furious', leaveStyle: 'loser-storms',
      dialogue: [
        { side: 'left', words: 'I hung my grandest velvet hat out to air, and this owl moved in with books!', act: 'shake' },
        { side: 'right', words: 'Hoo! (Round walls, quiet roof, soft brim. That is clearly a library, not a hat!)', act: 'cross' },
        { side: 'left', words: 'Give me back my hat, Your Majesty, and the nobles will pay gold for the style!', to: 'king', act: 'glare' },
        { side: 'right', words: 'Hoo! (Let him keep the hat-study, and he will teach the town clever timber craft!)', to: 'king', act: 'hop' },
      ],
      thanks: 'Mine again! Though it does smell faintly of wisdom.',
      sorry: 'Hoo! (He fixes his spectacles inside the velvet brim.)',
      change: { gold: 30, wood: -2 },
      changeIfRefused: { wood: 5, gold: -10 },
      news: { yes: 'Hattie reclaimed her tall velvet hat from Professor Hoot.', no: 'Professor Hoot hung a brass knocker on a velvet hat.' },
      followUps: {
        left: {
          words: 'Everyone wants bird-house hats now, Your Majesty! Shall I make one for court?',
          thanks: 'Two perches and a tiny porch! Very fashionable!',
          sorry: 'Then I will keep the feathers strictly on the outside.',
          change: { wood: -2, gold: 30 },
          changeIfRefused: { people: 2 },
          news: { yes: 'Birdhouse hats became the height of royal fashion.', no: 'Hattie stitched a polite "No Owls" ribbon on her hats.' },
        },
        right: {
          words: 'Hoo! (He moved into a wooden tea chest instead, but needs logs for shelves!)',
          thanks: 'Hoo! (Order restored! He leaves three learned notes.)',
          sorry: 'Hoo. (He stacks his books neatly on a mushroom.)',
          change: { wood: -3, people: 5 },
          changeIfRefused: { gold: 10 },
          news: { yes: 'Professor Hoot opened a cosy tea-chest study.', no: 'Professor Hoot read quietly perched on a fencepost.' },
        },
      },
    },

    // 11. The carpenter and the goat over a squeaky bridge
    {
      id: 'bridge-goat',
      left: 'ben', right: 'nibbles',
      traits: { left: 'stubborn', right: 'loud' },
      answers: { yes: 'Ben', no: 'Nibbles' },
      loserMood: 'furious', leaveStyle: 'arguing',
      dialogue: [
        { side: 'left', words: 'I built a fine pine footbridge, Your Majesty, and this goat ate two planks!', act: 'hop' },
        { side: 'right', words: 'MAA! (If wood smells like fresh pine, it is a snack table! He left a nice gap!)', act: 'shake' },
        { side: 'left', words: 'Make him chew grass, Your Majesty, and I will repair the bridge with spare logs!', to: 'king', act: 'glare' },
        { side: 'right', words: 'MAA! (Let him sample bridges, and folks will pay gold to watch him leap the gap!)', to: 'king', act: 'cross' },
      ],
      thanks: 'Good! Pine is for boots to walk on, not teeth!',
      sorry: 'MAA! (He burps a tiny wood shaving and grins.)',
      change: { wood: 5, people: -1 },
      changeIfRefused: { gold: 30, wood: -2 },
      news: { yes: 'Ben painted his footbridge with bitter turnip juice.', no: 'Nibbles turned the missing bridge planks into a leap show.' },
      followUps: {
        left: {
          words: 'Since the goat won, I built a stone bridge nobody can chew! Help pay the cart?',
          thanks: 'Solid granite! Let him try biting that!',
          sorry: 'Then I will post a sign: Mind the Goat Gap.',
          change: { gold: -20, people: 5 },
          changeIfRefused: { wood: 3 },
          news: { yes: 'Ben built a goat-proof stone bridge over the brook.', no: 'Ben painted bright arrows around the chewed planks.' },
        },
        right: {
          words: 'Maa! (He chewed a hollow stump into a very fine wooden stool. Buy his craft?)',
          thanks: 'MAA! (Signed with four neat tooth marks!)',
          sorry: 'Maa. (He chews one leg shorter and calls it modern.)',
          change: { gold: -10, wood: 4, people: 1 },
          changeIfRefused: { bread: 2 },
          news: { yes: 'Nibbles sold hand-chewed stools at the royal yard.', no: 'Nibbles wandered off to rate the castle fence.' },
        },
      },
    },

    // 12. The cook and the witch over one mixed-up cauldron
    {
      id: 'spell-soup',
      left: 'basil', right: 'griselda',
      traits: { left: 'loud', right: 'clever' },
      answers: { yes: 'Rufus', no: 'Griselda' },
      loserMood: 'furious', leaveStyle: 'winner-first',
      dialogue: [
        { side: 'left', words: 'We swapped pots at the market! My stew is floating to the roof right now!', act: 'hop' },
        { side: 'right', words: 'And my invisibility brew tastes like onions! Give me back my seasoned pot!', act: 'shake' },
        { side: 'left', words: 'Give me the pot, Your Majesty, and I will serve hearty loaves to the hall!', to: 'king', act: 'cross' },
        { side: 'right', words: 'Give me the pot, Your Majesty, and I will brew a sparkling sack of gold!', to: 'king', act: 'glare' },
      ],
      thanks: 'Back to the kitchen! Down, carrots, down!',
      sorry: 'Mine! Now to scrub the smell of leeks off my frog.',
      change: { bread: 5, gold: -10 },
      changeIfRefused: { gold: 30, bread: -2 },
      news: { yes: 'Rufus weighed his floating stew down with dumplings.', no: 'Griselda got her cauldron back smelling faintly of leek.' },
      followUps: {
        left: {
          words: 'I kept one spoon of floating stew, Your Majesty! Want loaves that hover on trays?',
          thanks: 'Look, no hands! Catch it before it hits the beam!',
          sorry: 'Then back to nice heavy bread that stays put.',
          change: { gold: -10, bread: 4, people: 2 },
          changeIfRefused: { bread: 2 },
          news: { yes: 'Rufus served hovering rolls at the castle table.', no: 'Rufus tied his soup ladles down with string.' },
        },
        right: {
          words: 'My onion potion actually makes folks laugh for an hour! Shall I bottle it?',
          thanks: 'Tears of joy! Mostly from the onions, mind you.',
          sorry: 'Then I feed it to the broom. It is giggling now.',
          change: { bread: -2, gold: 30 },
          changeIfRefused: { people: 2 },
          news: { yes: 'Griselda bottled laughing onion tonic for the town.', no: 'Griselda\'s broom chuckled all evening.' },
        },
      },
    },

    // 13. The bellringer and the sleepy cat
    {
      id: 'bell-nap',
      left: 'alfred-dongworth', right: 'baron-whiskers',
      traits: { left: 'loud', right: 'small' },
      answers: { yes: 'Alfred', no: 'The cat' },
      loserMood: 'sad', leaveStyle: 'loser-storms',
      dialogue: [
        { side: 'left', words: 'This cat naps inside the noon bell! Every time I pull the rope, he rings too!', act: 'shake' },
        { side: 'right', words: 'Mrow! (Bronze is warm and round! Noon can wait until after his nap!)', act: 'cross' },
        { side: 'left', words: 'Let me ring on time, Your Majesty, so the woodcutters hear the lunch bell!', to: 'king', act: 'glare' },
        { side: 'right', words: 'Purr! (Let him sleep in peace, and half the town will nap and smile!)', to: 'king', act: 'hop' },
      ],
      thanks: 'DONG! Right on the dot! Mind the flying fur!',
      sorry: 'Purrr... (He curls up smugly on the bell rope.)',
      change: { wood: 4, people: -1 },
      changeIfRefused: { people: 4, gold: -10 },
      news: { yes: 'Alfred rang noon loud and clear without a single meow.', no: 'Noon was moved to two o-clock until Baron Whiskers woke.' },
      followUps: {
        left: {
          words: 'Since the bell is a cat bed now, I ring a tin pan at noon! Buy me a louder one?',
          thanks: 'CLANG! Not as grand, but nobody misses lunch!',
          sorry: 'Then I will shout DONG from the tower window.',
          change: { gold: -20, wood: 5 },
          changeIfRefused: { people: 2 },
          news: { yes: 'Alfred banged a gleaming copper pan every noon.', no: 'Alfred leaned out the tower and shouted BONG himself.' },
        },
        right: {
          words: 'Mrow! (He brought a dead mouse made of wool as rent for the belfry. Accept it?)',
          thanks: 'Purr! (He naps on the stairs instead, very polite.)',
          sorry: 'Hiss. (He drops the wool mouse right on your carpet.)',
          change: { people: 4, bread: -1 },
          changeIfRefused: { gold: 10 },
          news: { yes: 'Baron Whiskers paid his belfry rent in knitted mice.', no: 'Baron Whiskers moved his afternoon nap onto a shield.' },
        },
      },
    },

    // 14. The merchant and the fox over a heart-shaped bitten coin
    {
      id: 'bent-coin',
      left: 'marla', right: 'honest-rusty',
      traits: { left: 'clever', right: 'small' },
      answers: { yes: 'Marla', no: 'Rusty' },
      loserMood: 'furious', leaveStyle: 'arguing',
      dialogue: [
        { side: 'left', words: 'This fox bit a coin into a heart and says it is now worth double for apples!', act: 'hop' },
        { side: 'right', words: 'Yip! (Plain coins are boring! Teeth marks make it fine art! Check the shine!)', act: 'shake' },
        { side: 'left', words: 'Keep coins round, Your Majesty, and my stall pays clean gold to the crown!', to: 'king', act: 'cross' },
        { side: 'right', words: 'Yip! (Back fox-art, Your Majesty, and every traveller will flock to see it!)', to: 'king', act: 'glare' },
      ],
      thanks: 'Round coins forever! No chewing at the counter!',
      sorry: 'Yip! (He signs the bent coin with one neat paw print.)',
      change: { gold: 30, people: -1 },
      changeIfRefused: { people: 5, gold: -10 },
      news: { yes: 'Marla hung a bite-testing board outside her market stall.', no: 'Bitten heart-coins became a craze across the square.' },
      followUps: {
        left: {
          words: 'Everyone wants bitten coins now, so I sell gold-painted biscuits! Want a tin?',
          thanks: 'Sweet profit! Nobody can tell until tea time!',
          sorry: 'Then I will nibble the corners off myself.',
          change: { gold: 30, bread: -2 },
          changeIfRefused: { bread: 3 },
          news: { yes: 'Marla sold shiny biscuit coins by the dozen.', no: 'Marla traded strictly in square buttons for a day.' },
        },
        right: {
          words: 'Yip! (He chewed wooden buttons into tiny foxes instead. Trade for timber?)',
          thanks: 'Yip! (Every cloak in town now fastens with a fox!)',
          sorry: 'Yip. (He polishes his buttons and bows politely.)',
          change: { wood: -2, gold: 30 },
          changeIfRefused: { people: 2 },
          news: { yes: 'Honest Rusty opened a wildly tidy wooden-button stall.', no: 'Rusty gave his carved buttons to three pleased ducks.' },
        },
      },
    },

    // 15. The woodcutter and the squirrel over one hollow log
    {
      id: 'hollow-log',
      left: 'woody', right: 'filbert-quicktail',
      traits: { left: 'stubborn', right: 'small' },
      answers: { yes: 'Woody', no: 'Filbert' },
      loserMood: 'furious', leaveStyle: 'winner-first',
      dialogue: [
        { side: 'left', words: 'I hauled a fine fallen log for winter wood, and this squirrel says it is his bank!', act: 'cross' },
        { side: 'right', words: 'Chitter! (Four hundred acorns are locked inside! That log is the Royal Vault!)', act: 'hop' },
        { side: 'left', words: 'Let me chop it, Your Majesty, and your wood stack grows tall before dusk!', to: 'king', act: 'glare' },
        { side: 'right', words: 'Chitter! (Save the vault, and the squirrels will dig up buried coins for you!)', to: 'king', act: 'shake' },
      ],
      thanks: 'Timber! Do not worry, furball, I saved your nuts!',
      sorry: 'Chitter! (He locks the knothole with a tiny twig key.)',
      change: { wood: 7, gold: -10 },
      changeIfRefused: { gold: 30, wood: -2 },
      news: { yes: 'Woody split the hollow log and stacked four hundred nuts.', no: 'Filbert hung a brass "Acorn Bank" sign on a fallen oak.' },
      followUps: {
        left: {
          words: 'The squirrels guard every log in the woods now! May I trade loaves for a pass?',
          thanks: 'Fair deal! One crust per oak, signed in paw prints.',
          sorry: 'Then I will gather twigs they dropped by mistake.',
          change: { bread: -3, wood: 6 },
          changeIfRefused: { wood: 2 },
          news: { yes: 'Woody signed a bread-for-timber treaty with squirrels.', no: 'Woody gathered windfall twigs under watchful eyes.' },
        },
        right: {
          words: 'Chitter! (He needs one small wooden box for a new acorn vault. Spare a plank?)',
          thanks: 'Chitter! (He pays in shiny coins found under moss.)',
          sorry: 'Chitter. (He stuffs all four hundred nuts in cheeks.)',
          change: { wood: -2, gold: 30, people: 1 },
          changeIfRefused: { people: 2 },
          news: { yes: 'Filbert opened a very secure pine-box acorn bank.', no: 'Filbert waddled home with cheeks the size of apples.' },
        },
      },
    },

    // 16. The painter and the knight over a closed-visor portrait
    {
      id: 'visor-portrait',
      left: 'paloma-daub', right: 'sir-cedric-clatterby',
      traits: { left: 'clever', right: 'loud' },
      answers: { yes: 'Paloma', no: 'Sir Cedric' },
      loserMood: 'furious', leaveStyle: 'loser-storms',
      dialogue: [
        { side: 'left', words: 'I painted Sir Cedric with his visor shut! Five minutes, glossy steel, pure art!', act: 'cross' },
        { side: 'right', words: 'CLANG! Nobody can tell it is ME! Where is my heroic chin and noble eyebrow?!', act: 'hop' },
        { side: 'left', words: 'Hang my steel masterpiece, Your Majesty, and collectors will pay handsome gold!', to: 'king', act: 'shake' },
        { side: 'right', words: 'Make her paint my chin, Your Majesty, and my squires will cheer across town!', to: 'king', act: 'glare' },
      ],
      thanks: 'Art wins! Look how that helmet gleams in the sun!',
      sorry: 'Huzzah! Prepare the biggest brush for my chin!',
      change: { gold: 30, people: -1 },
      changeIfRefused: { people: 5, gold: -10 },
      news: { yes: 'Paloma sold "Portrait of a Shiny Bucket" for good gold.', no: 'Sir Cedric posed chin-first for three whole afternoons.' },
      followUps: {
        left: {
          words: 'I painted his chin so big it needed two canvases, Your Majesty! Buy the spare?',
          thanks: 'Splendid! The left cheek hangs nicely by the stairs.',
          sorry: 'Then I will paint a meadow right over the beard.',
          change: { gold: -20, people: 5 },
          changeIfRefused: { wood: 2 },
          news: { yes: 'A two-canvas portrait of Sir Cedric\'s chin drew crowds.', no: 'Paloma turned the spare canvas into a lovely landscape.' },
        },
        right: {
          words: 'CLANG! I polished my helmet so bright it paints ME back! May I show the guard?',
          thanks: 'Behold! Now every guard checks his moustache in me!',
          sorry: 'Then I lower my visor and march in humble shine.',
          change: { people: 4, wood: 2, gold: -10 },
          changeIfRefused: { gold: 10 },
          news: { yes: 'Sir Cedric served as a walking mirror for the guard.', no: 'Sir Cedric painted a smiling face on his own visor.' },
        },
      },
    },
  ];

  const BY_ID = Object.fromEntries(QUARRELS.map((entry) => [entry.id, entry]));

  // Builds the live request object for a quarrel, a loser follow-up, or a 3rd-part reunion.
  function buildQuarrelRequest(entry) {
    const left = actorOf(entry.left);
    const right = actorOf(entry.right);
    const lastLine = entry.dialogue.at(-1).words;
    return {
      ...left,
      id: specialId('quarrel', `q:${entry.id}`),
      quarrelId: entry.id,
      quarrelStage: 'quarrel',
      isQuarrel: true,
      loserMood: entry.loserMood,
      leaveStyle: entry.leaveStyle,
      partner: right,
      dialogue: entry.dialogue,
      words: lastLine,
      answers: entry.answers,
      thanks: entry.thanks,
      sorry: entry.sorry,
      change: entry.change,
      changeIfRefused: entry.changeIfRefused,
      news: entry.news,
    };
  }

  function buildFollowUpRequest(entry, loserSide) {
    const loser = actorOf(entry[loserSide]);
    const data = entry.followUps[loserSide];
    return {
      ...loser,
      id: specialId('quarrel', `f:${entry.id}:${loserSide}`),
      quarrelId: entry.id,
      quarrelStage: 'followup',
      words: data.words,
      thanks: data.thanks,
      sorry: data.sorry,
      change: data.change,
      changeIfRefused: data.changeIfRefused,
      news: data.news,
      isLast: !entry.reunion,
    };
  }

  function buildReunionRequest(entry) {
    const left = actorOf(entry.left);
    const right = actorOf(entry.right);
    const data = entry.reunion;
    return {
      ...left,
      id: specialId('quarrel', `r:${entry.id}`),
      quarrelId: entry.id,
      quarrelStage: 'reunion',
      isQuarrel: false,
      partner: right,
      dialogue: data.dialogue,
      words: data.dialogue.at(-1).words,
      answers: data.answers,
      thanks: data.thanks,
      sorry: data.sorry,
      change: data.change,
      changeIfRefused: data.changeIfRefused,
      news: data.news,
      isLast: true,
    };
  }

  function shuffleIds() {
    const ids = QUARRELS.map(({ id }) => id);
    for (let i = ids.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    return ids;
  }

  class Quarrels {
    constructor() {
      this.example = {
        verdicts: listed({
          winner: '',
          day: wholeFrom(0),
          followUpDue: wholeFrom(0),
          followUpDone: false,
          reunionDue: wholeFrom(0),
          reunionDone: false,
        }),
        counts: { small: wholeFrom(0), loud: wholeFrom(0), clever: wholeFrom(0), stubborn: wholeFrom(0) },
        order: [''],
      };
      this.verdicts = {};
      this.counts = { small: 0, loud: 0, clever: 0, stubborn: 0 };
      this.order = [];
      this.partnerBeam = null;
    }

    start() {
      if (this.order.length === 0) this.order = shuffleIds();
      // Weave new pairs into the saved shuffle. The old pairs keep their order and the garden
      // and other parts of a seeded kingdom keep their own draws on the first morning.
      const seed = QUARRELS.reduce((sum, { id }, i) => sum + (i + 1) * this.order.indexOf(id), 0);
      this.list.forEach(({ id }, i) => {
        if (!this.order.includes(id)) this.order.splice(Math.floor(noiseAt(i, seed) * (this.order.length + 1)), 0, id);
      });
      this.partnerBeam = buildBeam({ half: 14, lean: 14, foot: 3 }, QUEUE_Y + CEILING_HEIGHT, LIGHT.beam * 0.52);
    }

    // Exported summary of the king's judgement habits, for the reign page.
    get score() {
      const pairs = Object.entries(this.counts)
        .filter(([, count]) => count > 0)
        .sort((a, b) => b[1] - a[1])
        .map(([trait, count]) => [TRAIT_LABELS[trait], count]);
      const total = pairs.reduce((sum, [, count]) => sum + count, 0);
      const line = total > 0 ? `The king found for: ${pairs.map(([label, count]) => `${label} ${count}`).join(', ')}` : '';
      return { total, counts: { ...this.counts }, pairs, line };
    }

    // Extends the speaker spotlight smoothly so both quarrelling people stand in warm light.
    drawBehindPeople(painter) {
      const { light } = kingdom.game;
      if (!this.partnerBeam || !light.speaker?.partner || light.strength <= 0) return;
      const { partner } = light.speaker;
      light.drawBeam(painter, this.partnerBeam, partner.x + 2, partner.y, light.strength);
    }

    namesOf(entry) {
      return [actorOf(entry.left).name, actorOf(entry.right).name];
    }

    isFree(names, present) {
      return names.every((name) => !present.includes(name));
    }

    next(present, day) {
      if (this.order.length === 0) this.order = shuffleIds();
      // 1. Due 3rd-part reunions come first so arcs pay off warmly.
      for (const [id, state] of Object.entries(this.verdicts)) {
        const entry = BY_ID[id];
        if (!entry?.reunion || !state.followUpDone || state.reunionDone || state.reunionDue <= 0 || day < state.reunionDue) continue;
        if (this.isFree(this.namesOf(entry), present)) return buildReunionRequest(entry);
      }
      // 2. Due loser follow-ups (4 to 9 days after the verdict).
      for (const [id, state] of Object.entries(this.verdicts)) {
        const entry = BY_ID[id];
        if (!entry || state.followUpDone || day < state.followUpDue) continue;
        const loserSide = state.winner === 'left' ? 'right' : 'left';
        const loserName = actorOf(entry[loserSide]).name;
        if (!present.includes(loserName)) return buildFollowUpRequest(entry, loserSide);
      }
      // 3. Next unseen quarrel in the saved order.
      for (const id of this.order) {
        if (id in this.verdicts) continue;
        const entry = BY_ID[id];
        if (entry && this.isFree(this.namesOf(entry), present)) return buildQuarrelRequest(entry);
      }
      return null;
    }

    requestOf(name) {
      const [kind, id, side] = String(name).split(':');
      const entry = BY_ID[id];
      if (!entry) return null;
      if (kind === 'q') return buildQuarrelRequest(entry);
      if (kind === 'f' && (side === 'left' || side === 'right')) return buildFollowUpRequest(entry, side);
      if (kind === 'r' && entry.reunion) return buildReunionRequest(entry);
      return null;
    }

    answered(request, accepted) {
      if (!isSpecial(request) || specialKind(request) !== 'quarrel') return;
      const { quarrelId: id, quarrelStage: stage } = request;
      const entry = BY_ID[id];
      if (!entry) return;
      const day = kingdom.day;
      if (stage === 'quarrel') {
        const winner = accepted ? 'left' : 'right';
        const wait = 4 + Math.floor(Math.random() * 6); // 4 to 9 days later, saved once drawn
        this.verdicts[id] = {
          winner, day, followUpDue: day + wait, followUpDone: false, reunionDue: 0, reunionDone: false,
        };
        const trait = entry.traits[winner];
        if (trait in this.counts) this.counts[trait] += 1;
      } else if (stage === 'followup') {
        const state = this.verdicts[id];
        if (!state) return;
        state.followUpDone = true;
        if (entry.reunion) state.reunionDue = day + 4 + Math.floor(Math.random() * 4);
      } else if (stage === 'reunion') {
        const state = this.verdicts[id];
        if (state) state.reunionDone = true;
      }
    }

    pack() {
      return { verdicts: this.verdicts, counts: this.counts, order: this.order };
    }

    unpack({ verdicts, counts, order }) {
      this.verdicts = structuredClone(verdicts);
      this.counts = { ...this.counts, ...counts };
      this.order = [...order];
    }
  }

  const part = kingdom.add('quarrels', new Quarrels());
  part.list = [...QUARRELS];
  part.actorOf = actorOf;
  part.addPairs = (pairs, actors) => {
    Object.assign(EXTRA_PEOPLE, actors);
    part.list.push(...pairs);
    pairs.forEach((entry) => { BY_ID[entry.id] = entry; });
  };
  SPECIALS.quarrel = {
    from: 5,
    every: 3,
    next: (present, day) => part.next(present, day),
    requestOf: (name) => part.requestOf(name),
  };
  return part;
})();
