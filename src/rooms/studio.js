// The studio under the roof. Every day somebody sits on the chair, and the king paints on a canvas of 24 x 16 squares. The
// model walks round the easel and says what can be seen: how many colours there are, how much of the canvas is full, and
// whether it looks like them. The picture gets a title and a frame. The last eight hang in the studio, and one of them hangs
// in the throne room.
//   1. the paints, and how a picture is saved   2. what everybody says   3. how a picture is measured   4. the part of the
//   kingdom that remembers everything   5. drawings   6. the place itself
{
  const { wood, plaster, brown, red, orange, gold, leaf, green, blue, purple, rose, skin, black, white, stone, warm, roof, grass } = PALETTE;

  addBuilder({
    place: 'studio', day: 13, fact: 'studio-open',
    person: { name: 'Ottilie Nape', voice: 'lilac', tone: 2, look: { hair: 'orange', top: 'blue', skirt: true, hat: 'beret', capColor: 'purple', apron: true } },
    words: 'I have painted 900 backs of heads, Your Majesty. May I have the attic and one brave face?',
    wordsAgain: 'I am at head 950 now, Your Majesty. May I have the attic before I run out of necks?',
    thanks: 'A face! With two eyes! Nobody ever told me there are two.',
    sorry: 'Then please turn round slowly. Yes. Stay like that.',
    change: { gold: -9, wood: -3 }, news: 'There is light in the attic, and it smells of paint.',
  });
  const ottilie = ROOM_BUILDERS.find(({ place }) => place === 'studio').person;

  // ---- 1. the paints. In a saved picture each of them is a letter, "-" is the bare canvas, and a number says how often.
  const PAINTS = [
    { id: 'black', name: 'Night black', color: black[1] }, { id: 'white', name: 'Cloud white', color: white[4] }, { id: 'face', name: 'Face', color: skin[3] },
    { id: 'brown', name: 'Bread brown', color: brown[3] }, { id: 'red', name: 'Carpet red', color: red[2] }, { id: 'orange', name: 'Carrot orange', color: orange[3] },
    { id: 'gold', name: 'Crown gold', color: gold[3] }, { id: 'green', name: 'Frog green', color: leaf[2] }, { id: 'sky', name: 'Sky blue', color: blue[4] },
    { id: 'blue', name: 'Royal blue', color: blue[2] }, { id: 'purple', name: 'Plum purple', color: purple[3] }, { id: 'pink', name: 'Pig pink', color: rose[3] },
  ];
  const COLUMNS = 24;
  const ROWS = 16;
  const CELLS = COLUMNS * ROWS;
  const CANVAS_COLOR = plaster[4];
  const LETTERS = '-ABCDEFGHIJKL'; // 0 is the bare canvas, 1 to 12 are the paints
  const colorOf = (paint) => (paint === 0 ? CANVAS_COLOR : PAINTS[paint - 1].color);
  const blankCells = () => new Uint8Array(CELLS);

  const writeArt = (cells) => {
    let text = '';
    for (let i = 0; i < CELLS;) {
      let end = i + 1;
      while (end < CELLS && cells[end] === cells[i]) end += 1;
      text += LETTERS[cells[i]] + (end - i > 1 ? end - i : '');
      i = end;
    }
    return text;
  };

  // Returns null when it is no picture of the right size.
  const readArt = (text) => {
    if (typeof text !== 'string' || !/^([-A-L]\d{0,3})+$/.test(text)) return null;
    const cells = blankCells();
    let at = 0;
    for (const [, letter, count] of text.matchAll(/([-A-L])(\d*)/g)) {
      const end = at + (count === '' ? 1 : Number(count));
      if (end > CELLS) return null;
      cells.fill(LETTERS.indexOf(letter), at, end);
      at = end;
    }
    return at === CELLS ? cells : null;
  };
  const isArt = (value) => readArt(value) !== null;

  const FRAMES = [
    { id: 'wood', name: 'Good old wood' }, { id: 'gold', name: 'Too much gold' }, { id: 'flowers', name: "Granny's roses" },
  ];
  const FRAME_WIDTH = 3;
  const FRAMED = { width: COLUMNS + FRAME_WIDTH * 2, height: ROWS + FRAME_WIDTH * 2 };
  const PNG_SCALE = 20;
  const GALLERY_SIZE = 8;

  // ---- 2. what everybody says. {who} is the model, {colour} the paint that is there most, {n} how many paints there are.
  // Animals that cannot talk make their noise, and the rest is told about them: {she}, {her} house, one looks at {him}.
  const WISHES = {
    person: [
      'Paint me from my better side. It is on the back.', 'Make me taller, please. I have brought a hat for it.', 'Could you paint me with a horse? I do not have one. That is why.',
      'I will not blink. I have practised since Tuesday.', 'Please leave out my cousin. He is not here, but still.', 'I want to look as if I know something.',
      'My family says: paint me awake. So hurry!', 'Just the truth, please. But with nicer ears.', 'Shall I smile, or shall I keep my tooth a secret?',
      'I would like to look like a sunset. Or like a colonel.', 'Nothing big. Something that frightens the neighbours.', 'I have washed one half of my face. Guess which!',
      'Is this the chair for the portrait or for the tooth?', 'Can you put a castle behind me? They need not know whose.', 'I have never been looked at for so long. It tickles.',
      'Please be quick. My soup is on the fire, and so is the spoon.', 'Paint me when I was young. You were not there, so be free.', 'I brought my own frame. It is a window. My brother wants it back.',
      'If it looks like my mother, you have done it right.', 'Could my nose arrive a little later than the rest of me?', 'They say that I am hard to draw. My teacher cried.',
      'With wings, please. Small ones. I do not want to show off.', 'I sit like a statue. Only the pigeons are missing.', 'Make it quick, or make it good. No, wait. Make it blue.',
      'Everybody at home wants one. So please paint me six times.', 'Do you have a colour for nearly on time?', 'I have told everybody that it is wonderful. No hurry.',
      'I would like to be art before supper, if that is all right.',
    ],
    animal: [
      '{She} sits very still. {She} has seen the sausage in your pocket.', '{She} has turned round three times and is now ready for art.', '{She} looks at you. You look at {him}. Nobody wants to blink first.',
      '{She} has signed the canvas already. With a foot.', '{She} thinks that the brush is food. It does smell good.', '{She} was told that this is a throne, and now nobody gets {him} down.',
      '{She} holds {her} head up high, because there is a fly.', '{She} would like to be painted bigger than the dog next door.',
    ],
    vase: ['I have stood still for 90 years. I am very good at it.', 'Please leave out the crack. We do not speak of the crack.', 'I was painted once before, by the potter. With dots.'],
    moat: ['I came in a bucket. The rest of me is downstairs, on guard.', 'Do the ducks have to be in it? They did not pay.', 'Paint me deep, please. People say that I am shallow.'],
    wind: ['I am here. On the chair. No, a little more to the left.', 'Nobody has ever painted me. They cannot see why, they say.', 'Quick, before I go through the keyhole again!'],
    mirror: ['Go on! Nobody has ever looked at me for so long.', 'I can only be you today, Your Majesty. Do your worst.', 'I sit as still as you do. So please sit still.'],
    ottilie: [
      'I sit the right way round, do I not? I have never tried it.', 'This is my best side. I know it, because I paint it every day.', 'Tell me when I may turn. No, wait. Please do not.',
      'Everybody else has gone home. And I like it here.',
    ],
    waited: ['I slept on this chair. My leg has gone home without me.', 'Good morning! I have not moved. The chair has.', 'Are we still painting? I had a birthday in between.'],
    bored: ['May I scratch my nose? It is an old wish of mine.', 'Do I still look like me?', 'I can hear the paint. It sounds expensive.', 'Is that my ear, or did you drop something?', 'I am not looking. I am only leaning.', 'Tell me when I am finished.'],
  };

  const LINES = {
    speck: ['There I am! No, that is a crumb. No, that is me!', 'You have caught me from very, very far away.', 'I always knew that I was a simple person.', 'Finished? Good. I love an early evening.', 'I look like a flea on a bed sheet. A royal flea.'],
    single: ['One colour, and how brave you were with it!', 'Everything is {colour}! Where do I stop, and where is the wall?', 'It is me at night with my eyes shut. I can tell.', 'My mother will ask which end is up. I will say: yes.', 'You have found the colour that you like. I am happy for you both.'],
    thin: ['So much air! At last somebody paints how I feel on Mondays.', 'The rest of me is still at home, I see.', 'You have left some room for supper. Very wise.', 'I like the empty part. It is my best side.', 'It is like a window, and I am nearly in it.'],
    confetti: ['This is my face in a strong wind. Full of bees.', 'Every square is at war with the one beside it!', 'Did I sneeze while you were painting?', 'If I walk very far away, it stops shouting.', 'My eyes are dancing. They have never danced before.'],
    even: ['Both halves are the same! I thought that my left ear was bigger.', 'You could fold me in the middle and put me in a letter.', 'So tidy! I will comb my hair to match it.', 'Left is like right. I shall never be lost again.', 'A butterfly! No, it is me. But so even!'],
    alike: ['Those are my very own colours! Did you ask my tailor?', 'It is me! I waved at it, and it was too shy to wave back.', 'My own dog would bark at this. With joy!', 'I know that face! I wash it every Sunday.', 'Now there are two of us. Who goes home to cook?'],
    rainbow: ['{n} colours! I own only two, and one of them is mud.', 'You have used the whole paint box. The box is crying.', 'It looks like a party, and everybody came.', 'My granny had a blanket like this. She never wanted to get up.'],
    full: ['No bare spot is left. You are thorough, like my aunt.', 'Paint up to the very edge! Some of it is on my shoe.', 'There is no room for a fly on it. I looked.', 'So full! May I breathe in, or will it fall off?'],
    other: ['A very good picture of somebody else.', 'I did not know that I am a landscape.', 'Those are not my colours. But they could be, after a holiday.', 'Was there somebody behind me? It must be them.', 'None of this is me. I like it much better.'],
    fine: ['This goes over my bed. The bed must go out, if it has to.', 'I have stopped breathing twice. It is that good.', 'The king can paint! Now I owe the baker a cake.', 'I came as a nobody. I go home as a picture.', 'Look at the light! Look at the shade! Look at my nose!'],
    plain: ['Hm. Yes. Hm! I will say that all the way home.', 'I see what you mean. Please do not tell me what it is.', 'The longer I look, the longer I look.', 'It is not what I see in the puddle. But puddles lie.', 'My nose is in there somewhere. I will find it by Friday.'],
    black: ['So dark! Did somebody sit on the candle?', 'It is me in the cupboard, looking for cheese.', 'Night already? I only sat down after lunch.'],
    white: ['Snow! And I have come without my gloves.', 'All that white. Am I a ghost, or am I a pillow?', 'White is not empty. White is thinking.'],
    face: ['So much face! I did not know that it goes on that far.', 'Is that all skin? I should have worn more clothes.', 'Peach everywhere. Now I am hungry, and a little shy.'],
    brown: ['Brown is the colour of bread, mud and truth.', 'Am I a potato? You can tell me. I can take it.', 'That is a lot of brown. I did wash, you know.'],
    red: ['So red! I am not angry. I was only near the oven.', 'It is me on the day when I ate the pepper.', 'Red all over! Nobody will ever lose me in the snow.'],
    orange: ['Orange! I look like a sunset with knees.', 'I have turned into a carrot. My rabbit will be so glad.', 'So warm! One could fry an egg on this picture.'],
    gold: ['All gold! The tax man must never see this.', 'I shine! Please do not spend me.', 'It is like being buttered. I mean that kindly.'],
    green: ['So green! I was seasick only that one time.', 'A frog would kiss this picture. And then who knows?', 'Green! You have painted me as a salad, and I feel fresh.'],
    sky: ['So much sky, and so little me. That is fair.', 'Light blue! I can hear a very small bird in it.', 'I float! Somebody please hold my feet.'],
    blue: ['So much blue. Did you know that I am sad?', 'Blue from top to toe. Was it that cold in here?', 'That is me under water. I am waving to a fish.'],
    purple: ['Purple! Only kings and beetroots may wear that.', 'I look like plum jam with an opinion.', 'How noble! From now on I will speak more slowly.'],
    pink: ['Pink! Now all the pigs will say good morning to me.', 'I blush in every corner. Who told you?', 'It smells of strawberries. No? Then it is only me.'],
    // models who are nobody else
    animalFine: ['{She} licks the picture. There is no higher prize.', '{She} rubs {her} nose on the paint. Now the nose is art, too.', '{She} sits down before the picture and will not go home.'],
    animalPlain: ['{She} turns {her} head left, then right. Then {she} takes a nap.', '{She} looks behind the canvas. Nobody is there, either.', 'We think that this means: bravo.', '{She} has put a foot into the red. Now you two have painted it.'],
    windGood: ['Nothing! Nothing at all! It is exactly me!', 'You got every hair of mine. There are none. Perfect!', 'At last, somebody who does not paint what is not there.'],
    windBad: ['That is my cousin, the fog.', 'Too much of me! I am only a breeze.', 'I have no body. But if I had one, then that one, please.'],
    moatGood: ['Blue, wet and deep. The ducks would land on it.', 'I can feel myself running down the canvas.', 'You have even caught my cold corner.', 'If I freeze in winter, people can skate on this instead.'],
    moatBad: ['That is me after washing day.', 'Where are my waves? Never mind. I will make some at home.', 'I look so dry! I need a glass of myself.', 'Is this the bucket? It is not bad, for a bucket.'],
    vaseGood: ['So round! So shiny! Put a flower on top, and I will faint.', 'I stand in it just as I stand. My potter would weep.', 'If somebody drops me now, there is a spare one.', 'That is my belly! I am so proud of my belly.'],
    vaseBad: ['You painted the crack. Well. It is a nice crack.', 'I see a jug. I am not a jug. My sister is a jug.', 'Where is my handle? Oh. I never had one.', 'It is flat. I am round. We will not speak of it.'],
    mirrorGood: ['The king by the king! Now the other kings will want one.', 'I show you every day. But you never looked so pleased.', 'Even I could not have done it better, and I do nothing else.', 'Your left is on the right side at last!'],
    mirrorBad: ['That is you on a Monday, Your Majesty. The beard is honest.', 'Hm. I will try to look like that tomorrow morning.', 'Shall I show you once more what you look like?', 'I am only glass, but I feel seen wrongly.'],
    ottilie: ['You have painted the front? There is a front?', 'I will hang it next to my own. Mine will be jealous.', 'Is that a face? How do people do it?', 'Good brushwork, Your Majesty. I can hear that from here.', 'It has no neck! Is that allowed?'],
  };
  const TITLES = {
    speck: ['{who} with Too Few Pixels', '{who}, Seen from the Moon', 'The Crumb', 'Still Life without Life', 'A Very Short Painting'],
    single: ['{Colour} on {Colour}', 'Fog with {who}', '{who} behind a Wall', 'Everything Is {Colour}'],
    thin: ['{who}, Not Quite Here', 'Breakfast of a Ghost', 'A Study in Mostly Canvas', 'The Long Way to the Edge'],
    confetti: ['{who} in a Storm of Peas', 'The Sneeze', 'Battle of the Squares', 'Bees, Thinking', 'Soup, Thrown'],
    even: ['{who} and Also {who}', 'Possibly a Butterfly', 'Two Halves Agree', 'The Folded {who}'],
    alike: ['{who}, No Doubt about It', '{who} Looks Back', 'Portrait of {who}, Awake', 'The {who} Who Stayed'],
    rainbow: ['Everything at Once', '{who} at the Fair', 'The Whole Paint Box', 'A Rainbow Sits Down'],
    full: ['No Room for Flies', '{who} from Edge to Edge', 'The Carpet That Looked Back'],
    other: ['Portrait of Somebody Else', '{who} as a Landscape', 'The Wrong Chair', 'A Stranger with a Nose'],
    fine: ['The Dream of {who}', '{who} in Triumph', 'Evening Light on {who}', 'The Quiet Smile of {who}'],
    plain: ['{who} on a Wednesday', '{who}, Slightly to the Left', 'Hm, with {who}', 'The Nose of {who}', '{who} Thinks of Cheese', 'After the Soup', 'Work in {Colour}'],
    black: ['{who} in the Cupboard', 'Midnight, Indoors'], white: ['Winter Comes for {who}', 'The End of a Pillow Fight'], face: ['Mostly Face', 'A Lot of {who}'],
    brown: ['Potato Field in Love', 'The Toast'], red: ['{who} and the Pepper', 'A Very Red Day'], orange: ['Sunset with Knees', 'The Carrot Remembers'],
    gold: ['The Golden Something', '{who}, Buttered'], green: ['{who} as a Salad', 'What the Frog Saw'], sky: ['Mostly Weather', '{who} Learns to Float'],
    blue: ['The Blue Hour of {who}', 'Perhaps the Sea'], purple: ['Plum Jam at Night', '{who} in Royal Jam'], pink: ['The Strawberry Question', 'Pigs at Dawn'],
    vase: ['Vase with a Secret', 'Ninety Years of Standing'], moat: ['Bucket with Depth', 'The Moat at Home'], wind: ['The Wind Sits Down', 'Nothing, by the King', 'The Empty Chair'],
    mirror: ['The King by the King', 'Myself, Only Better'], ottilie: ['Back of a Head, Number 901', 'The Other Side of Ottilie'],
  };
  // What people in the hall say about the picture up there.
  const REMARKS = {
    any: [
      'Who painted that? It looks at me.', 'Is it finished, or is it brave?', 'I could do that. My goose could, too.', 'Does it hang the right way up?', 'My nephew eats paint as well.', 'Oh, I know that one. It is soup.',
      'The frame is very good.', 'It follows me with its eyes. Where are its eyes?', 'I would give three turnips for it.', 'Please do not paint me next.', 'Art! I felt it in my left knee.', 'If you shut one eye, it is a horse.',
      'My dentist has the same one.', 'People will talk about it for minutes.', 'I like the corner. The other corner is rude.', 'What does it eat?',
    ],
    self: ['That is me up there! Do not tell my boss.', 'I hang in the throne room! And I only came to ask.', 'So that is where my nose is.', 'That one has it easy. It never stands in the queue.'],
    bare: ['Somebody has stolen the picture out of its frame!', 'When do they begin to paint it?'],
    black: ['Somebody should light that picture.'], white: ['Is it snowing in there?'], face: ['Is that an elbow?'], brown: ['Is that gravy?'], red: ['So red! Is it hot?'], orange: ['It makes the room warmer.'],
    gold: ['Is that real gold? A friend wants to know.'], green: ['A meadow! My cow would lick it.'], sky: ['I did not know that this window opens.'], blue: ['So blue! Now I am thirsty.'], purple: ['It is just like my aunt.'], pink: ['What a fine pig!'],
  };
  const SAID_SIZE = 30; // so many lines have to be said before one of them comes again

  // ---- the models that are not in the guest book
  const THINGS = {
    vase: { name: 'The Old Vase', short: 'The Vase' }, moat: { name: 'The Moat', short: 'The Moat' }, wind: { name: 'The North Wind', short: 'The Wind' }, mirror: { name: 'The Mirror', short: 'The King' },
    ottilie: { name: ottilie.name, short: 'Ottilie', look: ottilie.look, voice: ottilie.voice },
  };
  const guestsById = new Map(CAST.map((guest) => [guest.id, guest]));
  const TITLES_OF_PEOPLE = ['Sir', 'Lady', 'Lord', 'Dame', 'Old', 'Young', 'Little', 'Big', 'The', 'Captain', 'Doctor', 'Dr', 'Professor', 'Master', 'Brother', 'Sister', 'Father', 'Mother', 'Papa', 'Mama', 'Grandma', 'Grandpa', 'Granny', 'Uncle', 'Aunt', 'King', 'Queen', 'Prince', 'Princess', 'Count', 'Baron', 'Duke', 'Duchess', 'Bishop', 'Miss', 'Mister', 'Mr', 'Mrs', 'Madame', 'Tiny', 'Great', 'Saint', 'General', 'Major', 'Earl', 'Chancellor', 'Dowager', 'Ambassador', 'Maestro', 'Judge', 'Honest', 'Patient', 'Slow', 'Spotless', 'Woolly', 'Midnight', 'Chilly'];
  // The short name for a title: "Bruna the Blacksmith" is Bruna, "Sir Percival" stays Sir Percival.
  const shortName = (name) => {
    const words = name.split(/ (?:the|of|and|from|with|who|in) /)[0].split(' ');
    const count = TITLES_OF_PEOPLE.includes(words[0].replace('.', '')) ? 2 : 1;
    return words.slice(0, count).join(' ').replace(/,$/, '');
  };
  // Animals do not talk, their words in the hall are like "Cluck! (She would like a warmer house.)".
  const talkOf = ({ quest }) => {
    const [, noise, who] = /^(.*?) ?\((She|He) /.exec(quest.words) ?? [];
    if (!who) return null;
    return who === 'She' ? { noise, she: 'she', her: 'her', him: 'her' } : { noise, she: 'he', her: 'his', him: 'him' };
  };
  // Everything that has to be known about a model: { id, name, short, look, voice, tone }. "thing" is for those of THINGS,
  // "talk" for animals, and with "isLow" somebody has a body of another kind and gets a stand in place of the chair.
  const modelOf = (id) => {
    if (Object.hasOwn(THINGS, id)) return { id, thing: THINGS[id].look ? null : id, ...THINGS[id] };
    const guest = guestsById.get(id);
    if (!guest) return null;
    return { id, name: guest.name, short: shortName(guest.name), look: guest.look, isLow: Boolean(guest.look.animal), talk: talkOf(guest), ...CAST_VOICES[id] };
  };

  // ---- 3. how a picture is measured
  const channels = (color) => [1, 3, 5].map((at) => parseInt(color.slice(at, at + 2), 16));
  const PAINT_CHANNELS = PAINTS.map(({ color }) => channels(color));
  // The number of the paint that comes nearest to a colour.
  const nearestPaint = ([r, g, b]) => {
    const distances = PAINT_CHANNELS.map(([pr, pg, pb]) => 2 * (r - pr) ** 2 + 4 * (g - pg) ** 2 + 3 * (b - pb) ** 2);
    return distances.indexOf(Math.min(...distances)) + 1;
  };

  // How much of each paint the model would need, as shares. Its outline does not count.
  const sharesOf = (layer) => {
    const { data } = layer.context.getImageData(0, 0, layer.width, layer.height);
    const outline = channels(OUTLINE);
    const known = new Map();
    const counts = new Array(PAINTS.length + 1).fill(0);
    let all = 0;
    for (let i = 0; i < data.length; i += 4) {
      const color = [data[i], data[i + 1], data[i + 2]];
      if (data[i + 3] < 200 || color.every((value, j) => value === outline[j])) continue;
      const key = color.join();
      if (!known.has(key)) known.set(key, nearestPaint(color));
      counts[known.get(key)] += 1;
      all += 1;
    }
    return counts.map((count) => (all ? count / all : 0));
  };

  // shares: those of the model. Everything here is between 0 and 1, but "colours" is a number of paints.
  const measure = (cells, shares) => {
    const counts = new Array(PAINTS.length + 1).fill(0);
    cells.forEach((paint) => { counts[paint] += 1; });
    const painted = CELLS - counts[0];
    const main = counts.indexOf(Math.max(...counts.slice(1)), 1);
    let borders = 0; // between two squares, at least one of them painted
    let changes = 0;
    cells.forEach((paint, i) => {
      const neighbours = [(i + 1) % COLUMNS ? cells[i + 1] : null, i + COLUMNS < CELLS ? cells[i + COLUMNS] : null];
      neighbours.forEach((other) => {
        if (other === null || (paint === 0 && other === 0)) return;
        borders += 1;
        changes += Number(paint !== other);
      });
    });
    // The fold may be a little beside the middle.
    const evenAt = (fold) => {
      let pairs = 0;
      let same = 0;
      cells.forEach((paint, i) => {
        const x = i % COLUMNS;
        const twin = fold - x;
        if (twin <= x) return;
        const other = twin < COLUMNS ? cells[i - x + twin] : 0;
        if (paint === 0 && other === 0) return;
        pairs += 1;
        same += Number(paint === other);
      });
      return pairs > painted * 0.3 ? same / pairs : 0;
    };
    const unrest = borders ? changes / borders : 0;
    return {
      painted, main,
      colours: counts.slice(1).filter((count) => count >= Math.min(2, painted)).length,
      covered: painted / CELLS,
      mainShare: painted ? counts[main] / painted : 0,
      unrest,
      even: Math.max(...[-3, -2, -1, 0, 1, 2, 3].map((aside) => evenAt(COLUMNS - 1 + aside))),
      alike: painted ? counts.slice(1).reduce((sum, count, i) => sum + Math.min(count / painted, shares[i + 1]), 0) * (unrest > 0.6 ? 0.55 : 1) : 0, // the right colours, thrown in the air
    };
  };

  // Four marks of up to five squares. They are shown, so everybody can see where the present comes from.
  const stepsOf = (value, steps) => steps.filter((step) => value >= step).length;
  const marksOf = (model, { painted, colours, covered, unrest, even, alike }) => {
    if (model.id === 'wind') {
      const nothing = 5 - stepsOf(covered, [0.02, 0.06, 0.15, 0.3, 0.6]);
      return [{ name: 'Nothing to see', mark: nothing }, { name: 'Very light', mark: nothing }, { name: 'Looks like me', mark: nothing }, { name: 'Fresh air', mark: nothing }];
    }
    const calm = painted < 12 || colours < 2 ? 1 : 5 - stepsOf(unrest, [0.45, 0.58, 0.7, 0.8]); // confetti is no picture yet
    return [
      { name: 'Colours', mark: stepsOf(colours, [1, 2, 3, 5, 7]) },
      { name: 'Full canvas', mark: stepsOf(covered, [0.02, 0.12, 0.28, 0.45, 0.65]) },
      { name: 'Looks like me', mark: stepsOf(alike, [0.08, 0.2, 0.32, 0.44, 0.56]) },
      { name: 'Steady hand', mark: Math.min(5, calm + Number(even > 0.9 && calm > 1)) },
    ];
  };
  const PRESENT = { least: 4, most: 10 };
  const totalOf = (marks) => marks.reduce((sum, { mark }) => sum + mark, 0);
  const presentFor = (marks) => clamp(Math.round(2.4 + totalOf(marks) * 0.38), PRESENT.least, PRESENT.most);

  // The kinds of lines that fit, the best one first. "before" is the kind of the last picture.
  const kindsFor = (model, facts, total, before) => {
    const { painted, colours, covered, mainShare, unrest, even, alike, main } = facts;
    const found = [
      ['speck', painted <= 12, 3], ['single', colours <= 1, 2], ['thin', covered < 0.16, 0.8], ['confetti', unrest > 0.62 && colours > 3, 1], ['even', even > 0.93 && covered > 0.15, 0.72],
      ['alike', alike > 0.5, 0.86], ['rainbow', colours >= 10, 0.84], ['full', covered > 0.985, 0.62], ['other', alike < 0.14, 0.58], ['fine', total >= 15, 0.7], [PAINTS[main - 1]?.id, mainShare > 0.42, 0.55 + mainShare * 0.4], ['plain', true, 0.2],
    ].filter(([kind, fits]) => fits && kind);
    const weighed = found.map(([kind, , weight]) => ({ kind, weight: weight + Math.random() * 0.25 - (kind === before ? 0.4 : 0) }));
    return weighed.sort((a, b) => b.weight - a.weight).map(({ kind }) => kind);
  };

  // ---- 4. what the kingdom remembers about the studio
  const isPicture = {
    art: isArt, title: '', who: '', id: '', frame: wholeFrom(0, FRAMES.length - 1), day: wholeFrom(1), kind: '',
  };
  const isMarks = (value) => Array.isArray(value) && value.every((entry) => fits(entry, { name: '', mark: wholeFrom(0, 5) }));

  class StudioPart {
    constructor() {
      this.example = {
        model: maybe({ day: wholeFrom(1), id: '', wish: '' }), draft: isArt, paidOn: wholeFrom(0), last: [''], said: [''], painted: wholeFrom(0),
        judged: maybe({ line: '', kind: '', title: '', titles: [''], marks: isMarks, change: isObject, isPaid: false, frame: wholeFrom(0, FRAMES.length - 1), main: wholeFrom(0, PAINTS.length) }),
        gallery: [isPicture], hall: wholeFrom(-1, GALLERY_SIZE), isNewInHall: false, untilRemark: wholeFrom(0),
      };
      this.model = undefined; // who sits on the chair: { day, id, wish }
      this.draft = blankCells();
      this.paidOn = 0; // the last day with a present
      this.last = []; // the models of the last days
      this.said = []; // the lines that were said last, so none of them comes again soon
      this.painted = 0; // how many pictures there were
      this.judged = undefined; // what the model has said about the finished picture, until it hangs on the wall
      this.gallery = [];
      this.hall = -1; // which of them hangs in the throne room
      this.isNewInHall = false;
      this.untilRemark = 3; // answers until somebody says something about it
      this.age = Infinity; // seconds since the picture came down on its nail in the hall
      this.remark = null;
    }

    start() {
      this.element = document.createElement('p');
      this.element.className = 'studio-remark';
      document.querySelector('.stage').append(this.element);
    }

    get isOpen() {
      return kingdom.has('studio-open');
    }

    // Today's present is still there.
    get isWaiting() {
      return this.paidOn !== kingdom.day;
    }

    get usedLines() {
      return new Set(this.said);
    }

    // One of the lines that was not said for a long time.
    pickLine(lines) {
      const used = this.usedLines;
      const fresh = lines.filter((line) => !used.has(line));
      const line = (fresh.length ? fresh : lines)[Math.floor(Math.random() * (fresh.length || lines.length))];
      this.said = [...this.said.filter((other) => other !== line), line].slice(-SAID_SIZE);
      return line;
    }

    // Who sits there now. Whoever has begun to sit stays until the picture is finished, if it takes a week.
    welcomeModel() {
      const { day } = kingdom;
      const isBegun = this.draft.some((paint) => paint > 0);
      if (this.judged) return;
      const isGuest = this.model && modelOf(this.model.id) && this.model.id !== 'ottilie';
      if (isGuest && this.isWaiting && (this.model.day === day || isBegun)) {
        if (this.model.day !== day) this.model = { ...this.model, day, wish: modelOf(this.model.id).talk ? this.model.wish : this.pickLine(WISHES.waited) };
        return;
      }
      if (!this.isWaiting && this.model?.id === 'ottilie') return;
      const id = this.isWaiting ? this.chooseModel() : 'ottilie';
      this.model = { day, id, wish: this.wishOf(modelOf(id)) };
    }

    wishOf(model) {
      if (model.talk) return tellOf(model, this.pickLine(WISHES.animal));
      return this.pickLine(WISHES[model.id] ?? WISHES.person);
    }

    boredLine(model) {
      return model.look && !model.talk && model.id !== 'ottilie' ? this.pickLine(WISHES.bored) : this.wishOf(model);
    }

    chooseModel() {
      const present = kingdom.game.openRequests.map(({ name }) => name);
      const known = [...guestsById.values()].filter(({ id, name }) => canSit(name) && idOf(name) in chronicle.people && !present.includes(name) && !this.last.includes(id)).map(({ id }) => id);
      const things = ['vase', 'moat', 'wind', 'mirror'].filter((id) => !this.last.includes(id));
      const isThing = this.last.length > 0 && Math.random() < 0.24;
      const choice = (isThing || known.length === 0) && things.length ? things : known;
      const id = choice[Math.floor(Math.random() * choice.length)] ?? 'vase';
      this.last = [...this.last, id].slice(-9);
      return id;
    }

    // What the model says and gives. Everything is fixed here, so a reload changes nothing.
    judge(cells, shares) {
      const model = modelOf(this.model.id);
      const facts = measure(cells, shares);
      const marks = marksOf(model, facts);
      const total = totalOf(marks);
      const kinds = kindsFor(model, facts, total, this.lastKind);
      const [kind] = kinds;
      const amount = presentFor(marks);
      const goods = ['gold', 'gold', 'bread', 'bread', 'wood'][Math.floor(Math.random() * 5)];
      const isPaying = this.isWaiting && model.id !== 'ottilie';
      const words = { who: model.short, colour: PAINTS[facts.main - 1]?.name.toLowerCase() ?? 'nothing', n: facts.colours };
      this.lastKind = kind;
      this.judged = {
        kind, marks, main: facts.main, isPaid: !isPaying, change: isPaying ? { [goods]: amount } : {}, frame: 0,
        line: fillWords(tellOf(model, this.pickLine(this.linesFor(model, kind, facts, total))), words),
        ...this.titlesFor(model, kinds, words),
      };
      this.painted += 1;
    }

    linesFor(model, kind, { covered, alike, main }, total) {
      const isFine = total >= 13;
      if (model.id === 'ottilie') return LINES.ottilie;
      if (model.id === 'wind') return covered < 0.06 ? LINES.windGood : LINES.windBad;
      if (model.id === 'moat') return main === 9 || main === 10 ? LINES.moatGood : LINES.moatBad;
      if (model.id === 'vase') return alike > 0.4 ? LINES.vaseGood : LINES.vaseBad;
      if (model.id === 'mirror') return isFine ? LINES.mirrorGood : LINES.mirrorBad;
      if (model.talk) return isFine ? LINES.animalFine : LINES.animalPlain;
      return LINES[kind];
    }

    // Three titles to choose from.
    titlesFor(model, kinds, words) {
      const own = TITLES[model.id] ?? [];
      const lists = [own.length ? own : TITLES[kinds[0]], TITLES[kinds[0]], TITLES[kinds[1] ?? 'plain'], TITLES.plain, TITLES.plain];
      const titles = [];
      lists.forEach((list) => {
        const used = [...titles, ...this.gallery.map(({ title }) => title)];
        const free = list.map((title) => fillWords(title, words)).filter((title) => !used.includes(title));
        if (free.length && titles.length < 3) titles.push(free[Math.floor(Math.random() * free.length)]);
      });
      return { title: titles[0], titles };
    }

    // The present, once.
    pay(spot) {
      const { judged } = this;
      if (!judged || judged.isPaid) return;
      judged.isPaid = true;
      this.paidOn = kingdom.day;
      kingdom.give(judged.change, spot);
    }

    // The finished picture goes to the wall. When there is no nail left the oldest one makes room, but never the one in the hall.
    hang(isForHall) {
      const { judged, model } = this;
      const { title, frame, kind } = judged;
      const picture = { art: writeArt(this.draft), title, who: modelOf(model.id).name, id: model.id, frame, day: kingdom.day, kind };
      const shown = this.gallery[this.hall];
      if (this.gallery.length >= GALLERY_SIZE) this.gallery.splice(this.hall === 0 && !isForHall ? 1 : 0, 1);
      this.gallery.push(picture);
      this.hall = this.gallery.indexOf(shown);
      this.judged = undefined;
      this.draft = blankCells();
      this.model = undefined;
      if (isForHall) this.showInHall(this.gallery.length - 1);
      this.changeHall();
      return this.gallery.length - 1;
    }

    showInHall(index) {
      if (index === this.hall) return;
      this.hall = index;
      this.isNewInHall = index >= 0;
      this.changeHall();
    }

    changeHall() {
      this.hallLayer = null;
      this.small = undefined;
    }

    get hallPicture() {
      return this.gallery[this.hall];
    }

    // ---- in the throne room
    drawOnWall(painter) {
      const picture = this.hallPicture;
      if (!picture) return;
      this.hallLayer ??= hallLayerOf(picture);
      const fall = shareOf(this.age, 0, HALL_FALL.seconds);
      const lift = HALL_FALL.height * (1 - fall * fall) + 1.2 * arch(shareOf(this.age, HALL_FALL.seconds, 0.16));
      const { x, y } = HALL_SPOT;
      painter.stamp(this.hallLayer, x, y - lift);
      this.drawSeasonLight(painter, x, y - lift);
      drawAgainOver(painter); // a lantern hangs before it
    }

    // The light of the season falls on the wall before the picture is there, so it falls on the picture once more.
    drawSeasonLight(painter, x, y) {
      const seasons = kingdom.part('seasons');
      const light = seasons?.wallLights?.[seasons.season];
      const daylight = 1 - smooth(kingdom.game.darkness);
      if (!light || daylight < 0.02) return;
      painter.within(x, y, FRAMED.width, FRAMED.height, () => painter.faded(daylight, () => painter.stamp(light)));
    }

    // The picture in the hall, small enough for the map: the colour that is there most in every three squares.
    get smallPicture() {
      if (this.small === undefined) this.small = this.hallPicture ? smallLayerOf(readArt(this.hallPicture.art)) : null;
      return this.small;
    }

    answered(request) {
      const { game } = kingdom;
      if (!this.hallPicture || request.partner || game.isDayOver) return;
      this.untilRemark -= 1;
      if (this.untilRemark > 0) return;
      this.untilRemark = 4 + Math.floor(Math.random() * 4);
      this.remark = { text: this.remarkOf(request), name: shortName(request.name), left: null };
    }

    remarkOf({ name }) {
      const { who, art } = this.hallPicture;
      if (who === name) return this.pickLine(REMARKS.self);
      const { covered, main, mainShare } = measure(readArt(art), []);
      if (covered < 0.05) return this.pickLine(REMARKS.bare);
      const [ofColour] = REMARKS[PAINTS[main - 1].id];
      const isFitting = mainShare > 0.35 && Math.random() < 0.4 && !this.usedLines.has(ofColour);
      return this.pickLine(isFitting ? [ofColour] : REMARKS.any);
    }

    // Somebody says it on the way out, when the bubble is closed.
    update(delta) {
      const { game, places } = kingdom;
      const isInHall = !places.isAway && !places.veil.isActive;
      if (isInHall && this.isNewInHall && places.isCalm && this.hallPicture) {
        this.isNewInHall = false;
        if (!wantsLessMotion.matches) this.age = 0;
        sound.play('sit', { volume: 0.35, tone: 5, delay: wantsLessMotion.matches ? 0 : HALL_FALL.seconds });
      }
      if (this.age < 2) this.age += delta;
      if (!this.remark) return;
      const { remark, element } = this;
      if (remark.left === null) {
        if (game.state === 'reacting') return;
        const isFree = isInHall && game.state === 'arriving' && !places.toast.classList.contains('is-open');
        if (!isFree) { this.remark = null; return; }
        remark.left = REMARK_SECONDS;
        element.textContent = `${remark.name}: "${remark.text}"`;
        element.classList.add('is-open');
      }
      remark.left -= delta;
      if (remark.left > 0 && isInHall && !document.querySelector('dialog[open]')) return;
      element.classList.remove('is-open');
      this.remark = null;
    }

    pack() {
      const { model, paidOn, last, said, painted, judged, gallery, hall, isNewInHall, untilRemark } = this;
      return { model, draft: writeArt(this.draft), paidOn, last, said, painted, judged, gallery, hall, isNewInHall, untilRemark };
    }

    unpack({ draft, ...saved }) {
      Object.assign(this, structuredClone(saved));
      this.draft = readArt(draft);
      this.gallery = this.gallery.slice(-GALLERY_SIZE);
      if (this.hall >= this.gallery.length) this.hall = -1;
      if (this.model && !modelOf(this.model.id)) this.model = undefined;
      if (!this.model) this.judged = undefined;
      if (this.judged && !this.judged.isPaid) {
        const entries = Object.entries(this.judged.change);
        const [[key, amount] = []] = entries;
        const isPresent = entries.length === 1 && ['gold', 'bread', 'wood'].includes(key) && amount === presentFor(this.judged.marks);
        if (!isPresent || this.model.id === 'ottilie' || this.paidOn === this.model.day) this.judged = undefined;
      }
    }
  }
  const HALL_SPOT = { x: 131 - FRAMED.width / 2, y: -5 }; // under the beam, over the pillar between two windows
  const HALL_FALL = { height: 9, seconds: 0.22 };
  const REMARK_SECONDS = 3.8;
  const fillWords = (text, words) => text.replace(/\{(\w)(\w*)\}/g, (all, first, rest) => {
    const word = String(words[first.toLowerCase() + rest] ?? all);
    return first === first.toUpperCase() ? word.replace(/(^| )[a-z]/g, (start) => start.toUpperCase()) : word;
  });

  // The noise comes first, and what the others see is told after it.
  const tellOf = ({ talk }, line) => (talk ? `${talk.noise} (${fillWords(line, talk)})`.trim() : line);
  const canSit = (name) => /[a-z]/.test(name); // somebody from far away has a name that nobody can write under a picture

  const studio = kingdom.add('studio', new StudioPart());
  PLACES.studio.giftNow = () => (studio.isWaiting ? 'palette' : null);

  // ---- 5. drawings. First the pictures and their frames.
  const drawArt = (layer, cells, left, top, size = 1) => {
    cells.forEach((paint, i) => layer.rect(left + (i % COLUMNS) * size, top + Math.floor(i / COLUMNS) * size, size, size, colorOf(paint)));
  };

  // The frame goes round a space of width x height squares and is three squares wide, one of them its dark outline.
  const FRAME_PAINTERS = {
    wood(layer, w, h) {
      layer.rect(0, 0, w, h, OUTLINE);
      layer.rect(1, 1, w - 2, h - 2, wood[3]);
      layer.rect(1, 1, w - 2, 1, wood[4]);
      layer.rect(1, 1, 1, h - 2, wood[4]);
      layer.rect(2, h - 2, w - 3, 1, wood[2]);
      layer.rect(w - 2, 2, 1, h - 3, wood[2]);
      for (let x = 5; x < w - 6; x += 7) [2, h - 3].forEach((y) => layer.rect(x + (y === 2 ? 0 : 3), y, 3, 1, wood[2]));
      [[1, 1], [w - 3, 1], [1, h - 3], [w - 3, h - 3]].forEach(([x, y]) => { layer.rect(x, y, 2, 2, wood[1]); layer.dot(x, y, wood[4]); });
    },
    gold(layer, w, h) {
      layer.rect(0, 0, w, h, OUTLINE);
      layer.rect(1, 1, w - 2, h - 2, gold[3]);
      layer.rect(1, 1, w - 2, 1, gold[4]);
      layer.rect(1, 1, 1, h - 2, gold[4]);
      layer.rect(2, h - 2, w - 3, 1, gold[1]);
      layer.rect(w - 2, 2, 1, h - 3, gold[1]);
      for (let x = 4; x < w - 4; x += 3) { layer.dot(x, 2, gold[1]); layer.dot(x + 1, h - 3, gold[4]); }
      for (let y = 5; y < h - 4; y += 3) { layer.dot(2, y, gold[1]); layer.dot(w - 3, y + 1, gold[4]); }
      [[1, 1], [w - 4, 1], [1, h - 4], [w - 4, h - 4]].forEach(([x, y]) => { // a stone in every corner
        layer.rect(x, y, 3, 3, gold[4]);
        layer.dot(x + 1, y + 1, red[2]);
        layer.dot(x + 2, y + 2, gold[1]);
      });
    },
    flowers(layer, w, h) {
      layer.rect(0, 0, w, h, OUTLINE);
      layer.rect(1, 1, w - 2, h - 2, leaf[2]);
      for (let i = 0; i < w + h; i += 1) {
        const spots = [[1 + (i % (w - 2)), 1 + (i % 2)], [1 + ((i * 3) % (w - 2)), h - 2 - (i % 2)], [1 + (i % 2), 1 + (i % (h - 2))], [w - 2 - (i % 2), 1 + ((i * 3) % (h - 2))]];
        layer.dot(...spots[i % 4], leaf[i % 3 ? 3 : 1]);
      }
      const bloom = (x, y, i) => {
        const [petal, heart] = [[rose[3], gold[4]], [white[4], gold[2]], [red[3], gold[4]], [rose[4], red[2]]][i % 4];
        layer.rect(x, y, 2, 2, petal);
        layer.dot(x + (i % 2), y + 1, heart);
      };
      let i = 0;
      for (let x = 1; x < w - 2; x += 5) { bloom(x, 1, i); bloom(x + (x < w - 6 ? 2 : 0), h - 3, i + 2); i += 1; }
      for (let y = 6; y < h - 5; y += 5) { bloom(1, y, i); bloom(w - 3, y + 1, i + 1); i += 1; }
    },
  };
  const frameLayerOf = (frame, width, height) => {
    const layer = new PixelLayer(width + FRAME_WIDTH * 2, height + FRAME_WIDTH * 2);
    FRAME_PAINTERS[FRAMES[frame].id](layer, layer.width, layer.height);
    layer.context.clearRect(FRAME_WIDTH, FRAME_WIDTH, width, height);
    return layer;
  };
  const framedLayerOf = ({ art, frame }) => {
    const layer = frameLayerOf(frame, COLUMNS, ROWS);
    drawArt(layer, readArt(art), FRAME_WIDTH, FRAME_WIDTH);
    return layer;
  };
  const hallLayerOf = (picture) => {
    const layer = framedLayerOf(picture);
    swapColors(layer, [[OUTLINE, mixColors(OUTLINE, '#624c7c', 0.6)]]);
    tintLayer(layer, 0.18);
    return layer;
  };
  // A lantern of the stories hangs in front of the lower edge.
  const drawAgainOver = (painter) => {
    const lanterns = kingdom.game.keepsakes.things?.lanterns;
    if (lanterns) painter.within(HALL_SPOT.x, HALL_SPOT.y, FRAMED.width, FRAMED.height, () => lanterns.draw(painter));
  };
  const smallLayerOf = (cells) => {
    const layer = new PixelLayer(8, 5);
    for (let y = 0; y < 5; y += 1) {
      for (let x = 0; x < 8; x += 1) {
        const counts = {};
        for (let i = 0; i < 9; i += 1) {
          const paint = cells[(y * 3 + Math.floor(i / 3)) * COLUMNS + x * 3 + (i % 3)];
          counts[paint] = (counts[paint] ?? 0) + (paint ? 1.3 : 1);
        }
        const [[paint]] = Object.entries(counts).sort((a, b) => b[1] - a[1]);
        layer.dot(x, y, colorOf(Number(paint)));
      }
    }
    return layer;
  };

  // ---- icons and pots, for the page
  const mapped = (rows, colors) => {
    const layer = new PixelLayer(Math.max(...rows.map((row) => row.length)) + 2, rows.length + 2);
    layer.outlined((part) => part.map(rows, colors, 1, 1));
    return layer;
  };
  const ICON_COLORS = {
    w: wood[4], W: wood[2], g: gold[3], G: gold[1], r: red[3], R: red[1], b: blue[3], B: blue[1], s: stone[3], S: stone[4], d: stone[1], l: plaster[3], L: plaster[1], p: purple[3], t: green[3], T: green[1], x: '#ffffff', k: black[1],
  };
  const TOOLS = [
    { id: 'brush', name: 'Brush', key: 'b', about: 'Brush: paints one square', rows: ['.......ww', '......wwW', '.....wwW.', '....wwW..', '...gGW...', '..rrG....', '.rrr.....', 'rrr......', 'r........'] },
    { id: 'broom', name: 'Broom', key: 'm', about: 'Broom: paints nine squares', rows: ['.......ww', '......wwW', '.....wwW.', '..ggwwW..', '.lgggG...', 'llllgG...', 'lLllLg...', 'LlLll....', '.LlL.....'] },
    { id: 'bucket', name: 'Fill', key: 'f', about: 'Bucket: fills everything of one colour', rows: ['...sss...', '..s...s..', '.sssssss.', '.brrrrbb.', 'rrSssssd.', 'r.Ssssd..', 'r.Ssssd..', '..Ssssd..', '...ddd...'] },
    { id: 'rubber', name: 'Rubber', key: 'e', about: 'Rubber: a piece of bread rubs out one square', rows: ['.LLLLLL..', 'LwwwwwwL.', 'LwllllwL.', 'LwlllllL.', '.LllllwL.', '.Lllll...', '.LllL....', '.LLL.....'] },
    { id: 'undo', name: 'Undo', key: 'u', about: 'Undo the last stroke', rows: ['..p......', '.pp......', 'ppppppp..', '.pp...pp.', '..p....p.', '.......p.', '......pp.', '..pppp...'] },
    { id: 'mirror', name: 'Mirror', key: 'x', about: 'Mirror: paints both halves at once', rows: ['....x....', 't.......T', 'tt..x..TT', 'ttt...TTT', 'tttt.TTTT', 'ttt...TTT', 'tt..x..TT', 't.......T', '....x....'] },
  ];
  const imageOf = (layer, size) => `<img src="${pictureOf(layer).match(/src="([^"]+)"/)[1]}" alt="" style="--wide:${layer.width};--high:${layer.height}" class="${size}">`;

  const drawPot = (color, number) => {
    const layer = new PixelLayer(9, 10);
    const [light, dark] = [mixColors(color, '#ffffff', 0.4), mixColors(color, '#1d1230', 0.25)];
    layer.outlined((part) => {
      part.rect(1, 4, 7, 5, stone[4]);
      part.rect(1, 4, 1, 5, white[4]);
      part.rect(6, 4, 2, 5, stone[3]);
      part.rect(2, 9 - 1, 5, 1, stone[2]);
      part.rect(1, 2, 7, 2, color);
      part.rect(2, 1, 5, 1, color);
      part.rect(2, 1, 2, 1, light);
      part.rect(5, 3, 3, 1, dark);
      const drip = 1 + (number * 5) % 5;
      part.rect(drip + 1, 4, 1, 1 + (number % 3), color);
    });
    return layer;
  };

  ICONS.palette = {
    size: [18, 15],
    draw: (layer) => layer.outlined((part) => part.map([
      '....wwwwwwww....', '..wwwwwwwrrwww..', '.wwbbwwwwrrwwww.', '.wwbbwwwwwwwggw.', 'wwwwwwwwwwwwggww', 'wwwwwwwwwwwwwwww', 'wttwwwwwwwwwwwWW', 'wttwwwkkkwwwWWW.', '.wwwwwkkkwwWW...', '.wwppwwwwwwWW...', '..wppwwwwwwwWW..', '....wwwwwwwW....',
    ], ICON_COLORS, 1, 1)),
  };

  // ---- the king at work: his crown hangs on the easel, and he wears a beret
  const KING_SHOULDER = [29, 35]; // in his drawing, see SPRITE
  const ARM = 9;
  const ARM_STEPS = 9; // so many ways to hold the brush, from down to straight up
  const handAt = (step) => {
    const angle = 0.5 - (step / (ARM_STEPS - 1)) * 1.95;
    return [Math.round(KING_SHOULDER[0] + Math.cos(angle) * ARM), Math.round(KING_SHOULDER[1] + Math.sin(angle) * ARM)];
  };
  const PALETTE_HAND = [13, 38];
  const painterKings = new Map();
  const painterKing = (level, step, eyesClosed) => {
    const key = `${level},${step},${eyesClosed}`;
    if (!painterKings.has(key)) {
      const { head, body, legs } = drawActingKing(level, { hands: [PALETTE_HAND, handAt(step)], eyesClosed });
      const bare = new PixelLayer(SPRITE.width, SPRITE.height);
      bare.stamp(head);
      bare.context.clearRect(0, 0, SPRITE.width, 23);
      bare.outlined((part) => { // the beret, a little too large
        part.rect(18, 19, 15, 3, blue[1]);
        part.rect(17, 20, 17, 2, blue[1]);
        part.rect(19, 18, 11, 2, blue[2]);
        part.rect(20, 18, 6, 1, blue[3]);
        part.rect(19, 22, 10, 1, blue[0]);
        part.rect(24, 16, 2, 2, blue[1]);
        part.rect(28, 19, 2, 1, gold[3]); // a spot of paint
      });
      painterKings.set(key, { head: bare, body, legs });
    }
    return painterKings.get(key);
  };
  const PALETTE_BOARD = outlinedThing(15, 11, (part) => {
    part.map(['..wwwwwwww...', '.wwrrwwwbbww.', 'wwwrrwwwbbwww', 'wggwwwwwwwwtW', 'wggwwwkkwwttW', '.wwwppkkwwwW.', '..wwppwwwWW..', '....wwwWW....'], ICON_COLORS, 1, 1);
  });
  const CROWN = outlinedThing(13, 8, (part) => part.map(['.g..g...g', '.gg.ggg.gg', '.xgggggggG', '.gbggrggbG', '.ggggggggG'].map((row) => row.slice(1)), { g: gold[3], G: gold[2], x: gold[4], b: blue[3], r: red[3] }, 1, 1));

  // The head of the big brush, full of paint. Its lowest corner is where the stick begins.
  const drawBrushHead = (color) => outlinedThing(11, 11, (part) => {
    const [light, dark] = [mixColors(color, '#ffffff', 0.35), mixColors(color, '#1d1230', 0.3)];
    part.rect(1, 7, 3, 3, gold[2]);
    part.rect(2, 6, 3, 3, gold[3]);
    part.map(['....ccc.', '..ccccc.', '.lccccc.', '.lccccd.', '..lccd..', '..lcd...'], { c: color, l: light, d: dark }, 2, 1);
  });

  // ---- the painter who sits the wrong way round
  const BACK_ROWS = ['...HHHHHH...', '..HHHHHHHH..', '.HHHHHHHHHh.', '.HHHHHHHHHh.', '.HHhHHHHHHh.', '.HHHHHHhHHh.', '.hHhHHHHhHh.', '.hHHHhHHHhh.', '..hhHhhHhh..', '....ssss....'];
  const drawFromBehind = (look) => {
    const { legs, body } = personSprite({ ...look, apron: false }, STANDING, false, 1);
    const colors = personColors(look, STANDING);
    const [left, top] = [SPRITE.footX - 6, SPRITE.footY - 24];
    const head = new PixelLayer(SPRITE.width, SPRITE.height);
    head.outlined((part) => {
      part.map(BACK_ROWS, colors, left, top);
      HATS[look.hat](gridBrush(part, left, top, true), look);
    });
    const bow = new PixelLayer(SPRITE.width, SPRITE.height);
    bow.stamp(body);
    bow.outlined((part) => { // the bow of her apron
      part.rect(left + 3, top + 15, 6, 1, white[2]);
      part.rect(left + 2, top + 14, 3, 3, white[4]);
      part.rect(left + 7, top + 14, 3, 3, white[4]);
      part.rect(left + 5, top + 15, 2, 4, white[2]);
    });
    return { legs, body: bow, head };
  };

  // ---- the chair, the stand for animals, the small table, and what may stand on it
  const SEAT = 9; // squares over the floor
  const CHAIR = {
    behind: outlinedThing(24, 36, (part) => {
      part.rect(2, 6, 3, 28, wood[2]);
      part.rect(19, 6, 3, 28, wood[1]);
      part.rect(2, 6, 1, 28, wood[4]);
      part.rect(2, 3, 20, 5, wood[3]);
      part.rect(2, 3, 20, 1, wood[4]);
      part.rect(10, 1, 4, 3, gold[3]);
      part.rect(5, 9, 14, 13, red[2]);
      part.rect(5, 9, 14, 1, red[3]);
      part.rect(5, 9, 1, 13, red[3]);
      [[8, 12], [14, 12], [11, 16]].forEach(([x, y]) => part.dot(x, y, gold[3]));
    }),
    seat: outlinedThing(28, 14, (part) => {
      part.rect(2, 4, 3, 9, wood[3]);
      part.rect(23, 4, 3, 9, wood[2]);
      part.rect(1, 3, 26, 3, wood[3]);
      part.rect(1, 5, 26, 1, wood[1]);
      part.rect(2, 1, 24, 2, red[2]);
      part.rect(2, 1, 24, 1, red[3]);
    }),
  };
  const drawStand = (width) => outlinedThing(width + 2, SEAT + 2, (part) => {
    part.rect(1, 1, width, SEAT, purple[2]);
    part.rect(1, 1, width, 2, purple[3]);
    for (let x = 4; x < width; x += 5) part.rect(x, 3, 1, SEAT - 3, purple[1]);
    part.rect(1, SEAT - 1, width, 1, gold[3]);
    for (let x = 1; x < width; x += 2) part.dot(x, SEAT, gold[2]);
  });
  const drawVase = () => outlinedThing(20, 27, (part) => {
    const ramp = [blue[1], blue[2], blue[3], blue[4], '#ffffff'];
    part.rect(6, 1, 8, 2, blue[3]);
    part.rect(6, 1, 4, 1, blue[4]);
    part.rect(7, 3, 6, 4, blue[2]);
    part.rect(7, 3, 2, 4, blue[3]);
    part.blob(10, 15, 8, 9, ramp, 0.02);
    part.rect(6, 23, 8, 2, blue[1]);
    part.rect(3, 13, 14, 2, plaster[4]);
    for (let x = 3; x < 17; x += 3) part.rect(x, 13 + (x % 2), 2, 1, red[2]);
    [[13, 7], [13, 8], [12, 9], [13, 10], [14, 11], [13, 12]].forEach(([x, y]) => part.dot(x, y, blue[0])); // the crack
  });
  const drawBucket = (wave) => outlinedThing(24, 22, (part) => {
    part.shape([[3, 8], [21, 8], [19, 21], [5, 21]], wood, 0.02);
    [11, 17].forEach((y) => { part.rect(4, y, 16, 1, stone[3]); part.rect(4, y + 1, 16, 1, stone[1]); });
    part.rect(3, 5, 18, 3, blue[2]);
    part.rect(4, 4, 16, 2, blue[3]);
    part.rect(5 + wave * 3, 4, 5, 1, blue[4]);
    part.rect(13 - wave * 2, 5, 4, 1, blue[4]);
    part.map(['.y.', 'yyo', '.y.'], { y: gold[3], o: orange[3] }, 14 + wave, 1); // somebody lives in it
    part.dot(15 + wave, 2, OUTLINE);
  });
  // The king looks out of it.
  const drawStandMirror = (level) => {
    const layer = outlinedThing(24, 38, (part) => {
      part.blob(12, 16, 10, 14, gold, 0.1);
      part.rect(10, 0, 4, 3, gold[4]);
      part.rect(10, 29, 4, 5, gold[2]);
      part.rect(5, 34, 14, 3, gold[2]);
      part.rect(5, 34, 14, 1, gold[4]);
    });
    for (let y = 4; y < 28; y += 1) {
      const half = Math.round(8 * Math.sqrt(Math.max(0, 1 - ((y - 16) / 12) ** 2)));
      layer.rect(12 - half, y, half * 2, 1, y < 18 ? '#cfe9f2' : '#b4d6e6');
    }
    const { head, body } = painterKing(level, 0, false);
    const { context } = layer;
    context.save();
    context.beginPath();
    for (let y = 5; y < 28; y += 1) {
      const half = Math.round(8 * Math.sqrt(Math.max(0, 1 - ((y - 16) / 12) ** 2)));
      context.rect(12 - half, y, half * 2, 1);
    }
    context.clip();
    [body, head].forEach((part) => layer.stamp(mirrored(part), -12, -9));
    context.restore();
    return layer;
  };

  // ---- three heads from behind, by Ottilie
  const drawBackOfHead = (hair, back) => {
    const layer = new PixelLayer(16, 18);
    FRAME_PAINTERS.wood(layer, 16, 18);
    layer.rect(3, 3, 10, 12, back);
    layer.blob(8, 8, 3.6, 4, hair, 0.05);
    layer.rect(7, 12, 2, 1, skin[2]);
    layer.rect(4, 13, 8, 2, hair === gold ? blue[2] : leaf[2]);
    return layer;
  };

  // ---- the attic, and the wall with the pictures beside it. Both are as large as the view, and the king's eye slides
  // from one to the other.
  const FLOOR = 86;
  const WINDOW = { x: 151, y: 8, width: 46, height: 52 };
  const newScene = (draw, share = 0.44) => {
    const layer = new PixelLayer(VIEW.width, PLACE_HEIGHT);
    layer.context.translate(0, CEILING_HEIGHT);
    draw(layer);
    layer.context.setTransform(1, 0, 0, 1, 0, 0);
    swapColors(layer, [[OUTLINE, mixColors(OUTLINE, '#624c7c', 0.45)]]);
    tintLayer(layer, share);
    return layer;
  };

  const drawBoards = (layer, seed) => {
    layer.rect(0, -CEILING_HEIGHT, VIEW.width, FLOOR + CEILING_HEIGHT, plaster[1]);
    for (let y = -CEILING_HEIGHT; y < FLOOR; y += 9) {
      layer.rect(0, y, VIEW.width, 1, plaster[2]);
      layer.rect(0, y + 8, VIEW.width, 1, plaster[0]);
      for (let i = 0; i < 9; i += 1) {
        const x = Math.floor(noiseAt(i, y, seed) * VIEW.width);
        layer.rect(x, y + 2 + Math.floor(noiseAt(i, y, seed + 1) * 5), 4 + Math.floor(noiseAt(i, y, seed + 2) * 9), 1, noiseAt(i, y, seed + 3) > 0.5 ? plaster[2] : plaster[0]);
      }
      const joint = Math.floor(noiseAt(y, 3, seed) * VIEW.width);
      layer.rect(joint, y, 1, 9, plaster[0]);
      [joint - 2, joint + 2].forEach((x) => layer.rect(x, y + 4, 1, 1, wood[1]));
    }
  };

  const drawFloor = (layer, seed) => {
    const heights = [4, 5, 5, 6, 7];
    let y = FLOOR;
    heights.forEach((height, row) => {
      layer.rect(0, y, VIEW.width, height, wood[3]);
      layer.rect(0, y, VIEW.width, 1, wood[4]);
      layer.rect(0, y + height - 1, VIEW.width, 1, wood[2]);
      for (let i = 0; i < 5; i += 1) layer.rect(Math.floor(noiseAt(i, row, seed) * VIEW.width), y, 1, height, wood[2]);
      for (let i = 0; i < 12; i += 1) layer.rect(Math.floor(noiseAt(i, row, seed + 4) * VIEW.width), y + 1 + Math.floor(noiseAt(i, row, seed + 5) * (height - 2)), 5, 1, noiseAt(i, row, seed + 6) > 0.5 ? wood[2] : wood[4]);
      y += height;
    });
    layer.rect(0, FLOOR - 3, VIEW.width, 3, wood[2]);
    layer.rect(0, FLOOR - 3, VIEW.width, 1, wood[4]);
    layer.rect(0, FLOOR, VIEW.width, 1, wood[1]);
  };

  // A spot of paint that has dried on the floor.
  const drawSplash = (layer, x, y, color, size) => {
    const dark = mixColors(color, '#1d1230', 0.2);
    layer.rect(x - size, y, size * 2 + 1, 1, color);
    layer.rect(x - size + 1, y - 1, size * 2 - 1, 1, color);
    layer.rect(x - size + 1, y + 1, size * 2 - 1, 1, dark);
    layer.rect(x + size + 2, y, 1, 1, color);
    if (size > 2) layer.rect(x - size - 3, y + 1, 2, 1, color);
  };

  const buildAttic = () => {
    const layer = newScene((part) => {
      drawBoards(part, 5);
      drawFloor(part, 21);
      const post = (x, top) => {
        part.rect(x - 1, top, 8, FLOOR - top, OUTLINE);
        part.rect(x, top, 6, FLOOR - top, wood[2]);
        part.rect(x, top, 2, FLOOR - top, wood[3]);
        for (let y = top + 6; y < FLOOR; y += 13) part.rect(x + 3, y, 2, 4, wood[1]);
      };
      post(142, -CEILING_HEIGHT);
      // the roof comes down on the left
      for (let y = -CEILING_HEIGHT; y < 58; y += 1) {
        const edge = Math.round((58 - y) * 0.78);
        for (let x = 0; x < edge; x += 1) part.rect(x, y, 1, 1, (Math.floor((x + y * 0.78) / 7) % 2 ? wood[1] : brown[1]));
        part.rect(edge - 5, y, 5, 1, wood[2]);
        part.rect(edge - 5, y, 1, 1, wood[3]);
        part.rect(edge, y, 1, 1, OUTLINE);
      }
      part.rect(0, -CEILING_HEIGHT, VIEW.width, 4, wood[1]); // the beam at the top
      part.rect(0, -2, VIEW.width, 1, OUTLINE);
      // the window to the north
      const { x, y, width, height } = WINDOW;
      part.rect(x - 4, y - 4, width + 8, height + 8, OUTLINE);
      part.rect(x - 3, y - 3, width + 6, height + 6, wood[3]);
      part.rect(x - 3, y - 3, width + 6, 1, wood[4]);
      part.rect(x - 3, y - 3, 1, height + 6, wood[4]);
      part.rect(x - 1, y - 1, width + 2, height + 2, wood[1]);
      part.rect(x - 6, y + height + 3, width + 12, 3, OUTLINE);
      part.rect(x - 5, y + height + 3, width + 10, 2, wood[4]);
      // canvases that lean in the corner
      [[188, 62, 24, 26, wood[3], plaster[3]], [196, 70, 14, 18, wood[2], blue[3]]].forEach(([left, top, w, h, frame, cloth]) => {
        part.rect(left, top, w, h, OUTLINE);
        part.rect(left + 1, top + 1, w - 2, h - 2, frame);
        part.rect(left + 3, top + 3, w - 6, h - 6, cloth);
      });
        part.outlined((cushion) => { // the crown has to wait while he paints
        cushion.rect(2, 105, 15, 4, purple[2]);
        cushion.rect(2, 105, 15, 1, purple[3]);
        [[1, 104], [17, 104], [1, 109], [17, 109]].forEach(([left, top]) => cushion.dot(left, top, gold[3]));
      });
      part.stamp(CROWN, 3, 98);
      part.stamp(drawBackOfHead(orange, plaster[3]), 41, 24);
      part.stamp(drawBackOfHead(gold, blue[4]), 2, 60);
      part.stamp(drawBackOfHead(brown, leaf[4]), 21, 47);
      [[60, 95, 4, 2], [88, 104, 11, 3], [122, 92, 7, 2], [150, 108, 6, 3], [104, 90, 9, 1], [52, 99, 8, 3], [46, 109, 10, 2], [196, 100, 2, 2], [70, 108, 5, 2], [134, 101, 3, 2]].forEach(([left, top, paint, size]) => drawSplash(part, left, top, colorOf(paint), size));
    });
    const { x, y, width, height } = WINDOW;
    layer.context.clearRect(x, y + CEILING_HEIGHT, width, height);
    const soft = mixColors(wood[3], '#c8a8b4', 0.4);
    [15, 30].forEach((left) => layer.rect(x + left, y + CEILING_HEIGHT, 1, height, soft));
    [17, 34].forEach((down) => layer.rect(x, y + down + CEILING_HEIGHT, width, 1, soft));
    return layer;
  };

  // What the window shows. The hills have the colours of the season.
  const HILLS = { spring: [grass[3], grass[2]], summer: [grass[3], grass[2]], autumn: [gold[3], orange[2]], winter: [white[4], white[2]] };
  const buildSky = (season) => {
    const { x, y, width, height } = WINDOW;
    const layer = new PixelLayer(width, height);
    const [far, near] = HILLS[season] ?? HILLS.summer;
    for (let row = 0; row < height; row += 1) for (let column = 0; column < width; column += 1) layer.dot(column, row, toneAt(['#7cc4ee', blue[4], '#c9eef8', '#f4f6d8'], 0.1 + row / 52, x + column, y + row, 0.4));
    for (let column = 0; column < width; column += 1) {
      const top = Math.round(39 - 4 * Math.sin(column / 9 + 1));
      layer.rect(column, top, 1, height - top, far);
      const front = Math.round(46 + 2 * Math.sin(column / 6 + 3));
      layer.rect(column, front, 1, height - front, near);
    }
    [[9, 34, red], [31, 33, blue]].forEach(([left, top, ramp]) => { // two houses
      layer.rect(left, top + 3, 6, 5, plaster[3]);
      layer.shape([[left - 1, top + 4], [left + 3, top], [left + 7, top + 4]], ramp, 0);
      layer.rect(left + 2, top + 5, 2, 3, wood[1]);
    });
    tintLayer(layer, TINT.view * 0.8);
    return layer;
  };

  // The light of the window lies on the floor and in the air.
  const BEAM_LEFT = 96;
  const LIGHT_BEAM = (() => {
    const layer = new PixelLayer(VIEW.width - BEAM_LEFT, PLACE_HEIGHT);
    const rows = VIEW.height - WINDOW.y;
    [['rgba(255, 244, 205, .1)', 0], ['rgba(255, 244, 205, .1)', 6]].forEach(([color, inset]) => {
      for (let row = 0; row < rows; row += 1) {
        const slide = Math.round(row * 0.52 / 2) * 2;
        const width = WINDOW.width + Math.round(row * 0.16) - inset * 2;
        const top = WINDOW.y + row;
        if (top > 108 - inset) continue;
        layer.rect(WINDOW.x + inset - slide - BEAM_LEFT, top + CEILING_HEIGHT, width, 1, color);
      }
    });
    return layer;
  })();

  const buildGalleryWall = () => newScene((part) => {
    drawBoards(part, 9);
    drawFloor(part, 33);
    part.rect(0, -CEILING_HEIGHT, VIEW.width, 4, wood[1]);
    part.rect(0, -2, VIEW.width, 1, OUTLINE);
    part.rect(0, 74, VIEW.width, 1, wood[1]); // a rail, and red cloth under it
    part.rect(0, 72, VIEW.width, 2, wood[4]);
    [[30, 100, 1, 2], [180, 105, 10, 3], [150, 94, 4, 2], [74, 107, 12, 2]].forEach(([left, top, paint, size]) => drawSplash(part, left, top, colorOf(paint), size));
    part.outlined((bench) => {
      bench.rect(164, 94, 36, 4, red[2]);
      bench.rect(164, 94, 36, 1, red[3]);
      [167, 193].forEach((x) => bench.rect(x, 98, 4, 6, wood[2]));
    });
  });
  const NAIL = outlinedThing(4, 4, (part) => { part.rect(1, 1, 2, 2, stone[3]); part.dot(1, 1, stone[4]); });

  // The easel around a canvas. The squares of the canvas are "cell" squares of the room large.
  const buildEasel = ({ left, top, cell }) => {
    const [width, height] = [COLUMNS * cell, ROWS * cell];
    const bottom = top + height;
    const layer = new PixelLayer(VIEW.width, PLACE_HEIGHT);
    const middle = left + width / 2;
    layer.outlined((part) => {
      part.context.translate(0, CEILING_HEIGHT);
      [-1, 1].forEach((side) => { // the legs
        for (let y = bottom - 4; y < 106; y += 1) part.rect(middle + side * (width / 2 - 12 + (y - bottom) * 0.18) - 2, y, 4, 1, side < 0 ? wood[3] : wood[2]);
      });
      part.rect(middle - 3, bottom, 6, 14, wood[2]);
      part.rect(left - 3, bottom + 12, width + 6, 4, wood[3]); // the tray for the paints
      part.rect(left - 3, bottom + 12, width + 6, 1, wood[4]);
      part.rect(left - 3, bottom + 15, width + 6, 1, wood[1]);
      part.context.setTransform(1, 0, 0, 1, 0, 0);
    });
    layer.outlined((part) => {
      part.context.translate(0, CEILING_HEIGHT);
      part.rect(left - 1, top - 1, width + 2, height + 2, plaster[2]);
      part.context.setTransform(1, 0, 0, 1, 0, 0);
    });
    return layer;
  };
  // Every second square is a little darker, so that they can be counted.
  const drawBareCell = (layer, x, y, cell) => layer.rect(x * cell, y * cell, cell, cell, (x + y) % 2 ? '#fdeec6' : CANVAS_COLOR);
  // ---- 6. the place. LAYOUT: where everything stands on a wide screen, and on a phone that is held upright (there only
  // the squares from 24 to 148 can be seen). The model walks along "way": behind the easel, round it, and stops twice.
  const LAYOUT = {
    wide: {
      board: { left: 46, top: 10, cell: 4 }, king: { x: 26, y: 105 }, chair: { x: 178, y: 104 }, feet: 100, bench: { x: 182, y: 101 },
      slots: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ x: 34 + (i % 4) * 36, y: 12 + Math.floor(i / 4) * 29 })),
      way: { behind: [{ x: 160, y: 95 }, { x: 56, y: 95 }, { x: 62, y: 107 }, { x: 98, y: 107 }], end: { x: 163, y: 107 } },
    },
    phone: {
      board: { left: 26, top: -2, cell: 5 }, king: { x: 42, y: 120 }, chair: { x: 126, y: 120 }, feet: 108, bench: { x: 182, y: 101 },
      slots: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ x: 31 + (i % 3) * 40, y: 1 + Math.floor(i / 3) * 25 })),
      way: { behind: [{ x: 116, y: 104 }, { x: 62, y: 104 }, { x: 66, y: 120 }, { x: 84, y: 120 }], end: { x: 116, y: 120 } },
    },
  };
  const LOOK_SPEED = 70;
  const PAN_SECONDS = 0.6;
  const FLIGHT = { seconds: 1.05, start: 0.25 };
  const DIP = { seconds: 0.42, down: 0.17 };
  const BLOB_SECONDS = 0.15;
  const WAVE_SPEED = 90; // squares per second that the bucket floods
  const UNDO_STEPS = 80;
  const WORDS_ON_PHONE = 9; // seconds
  const SIGN = { guest: (short) => (short.length > 13 ? 'Paint whatever you like' : `Paint ${short}, or what you like`), ottilie: 'A new face comes tomorrow' };
  const PENTATONIC = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26];

  class StudioRoom extends Place {
    constructor(tools) {
      super('studio', tools);
      this.isPlaying = false;
      this.attic = buildAttic();
      this.wall = buildGalleryWall();
      this.tool = 'brush';
      this.paint = 5;
      this.tipPaint = 5;
      this.isMirrored = false;
      this.undone = []; // the canvas before each of the last strokes
      this.stroke = null; // { x, y } of the last square while a stroke goes on
      this.fresh = new Map(); // square -> when it was painted; { from, at } while the flood is still on its way
      this.tip = { x: 60, y: 70 };
      this.pointer = null;
      this.isKeyboard = false;
      this.cursor = { x: 11, y: 7 };
      this.phase = 'paint'; // paint | look | verdict | hang
      this.view = 0; // 0 is the easel, 1 the wall
      this.pan = 0;
      this.chosen = -1; // the picture on the wall whose card is open
      this.splashes = [];
      this.pictures = new Map(); // drawn pictures of the wall
      this.brushHeads = PAINTS.map(({ color }) => drawBrushHead(color));
      this.bread = mapped(TOOLS.find(({ id }) => id === 'rubber').rows, ICON_COLORS);
      this.behind = drawFromBehind(ottilie.look);
      this.smallStand = drawStand(22);
      this.vase = drawVase();
      this.buckets = [0, 1, 2].map(drawBucket);
      this.timers = [];
      this.buildPage();
      this.listenToPointer();
      isPhoneUpright.addEventListener('change', () => {
        this.arrange();
        if (!this.root.classList.contains('is-here')) return;
        if (this.flight) this.landPicture();
        this.standUp();
      });
      this.arrange();
    }

    arrange() {
      this.layout = isPhoneUpright.matches ? LAYOUT.phone : LAYOUT.wide;
      const { left, top, cell } = this.layout.board;
      this.easel = buildEasel(this.layout.board);
      this.art = new PixelLayer(COLUMNS * cell, ROWS * cell);
      this.frames = [];
      this.redrawArt();
      this.put(this.board, left, top);
      Object.assign(this.board.style, { width: `${(COLUMNS * cell * 100) / VIEW.width}%`, height: `${(ROWS * cell * 100) / PLACE_HEIGHT}%` });
      this.slotButtons.forEach((button, i) => this.put(button, this.layout.slots[i].x, this.layout.slots[i].y));
    }

    // ---- the page: the canvas for the keyboard, the paints and tools, what the model says, the frames and the wall
    buildPage() {
      this.board = this.add('div', 'studio-board');
      this.board.tabIndex = 0;
      this.board.setAttribute('role', 'application');
      this.board.setAttribute('aria-label', 'Canvas. The arrow keys move the brush, the space key paints.');
      this.startButton = this.board;
      this.sign = this.add('p', 'tally studio-sign');

      this.talk = this.add('section', 'panel studio-talk');
      this.talk.innerHTML = `<span class="frame" aria-hidden="true"><i></i><i></i><i></i></span><p class="name"><span class="name-plate"><span class="name-text"></span></span></p><p class="words" aria-live="polite"></p><ul class="studio-marks"></ul><span class="tail">${pixelSvg('tail')}</span>`;
      this.talkName = this.talk.querySelector('.name-text');
      this.talkWords = this.talk.querySelector('.words');
      this.markList = this.talk.querySelector('.studio-marks');

      this.desk = this.add('div', 'studio-desk');
      const pots = document.createElement('div');
      pots.className = 'paint-pots';
      pots.setAttribute('role', 'group');
      pots.setAttribute('aria-label', 'Paints');
      this.potButtons = PAINTS.map(({ name, color }, i) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'paint-pot';
        button.innerHTML = imageOf(drawPot(color, i), 'pot');
        button.setAttribute('aria-label', name);
        button.title = name;
        button.addEventListener('click', (event) => { this.choosePaint(i + 1); this.backToCanvas(event); });
        pots.append(button);
        return button;
      });
      const tools = document.createElement('div');
      tools.className = 'paint-tools';
      this.toolButtons = Object.fromEntries(TOOLS.map(({ id, name, about, rows }) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'answer paint-tool';
        button.innerHTML = `<span class="face">${imageOf(mapped(rows, ICON_COLORS), 'tool')}<b>${name}</b></span>`;
        button.setAttribute('aria-label', about);
        button.addEventListener('click', (event) => { this.chooseTool(id); this.backToCanvas(event); });
        tools.append(button);
        return [id, button];
      }));
      this.doneButton = this.button(tools, 'Done', 'accept paint-done', () => this.finish());
      this.desk.append(pots, tools);

      this.plate = this.add('div', 'studio-plate');
      this.plate.innerHTML = '<p class="picture-title" aria-live="polite"><b></b></p><div class="picture-choice"><div class="frame-picks" role="group" aria-label="Frames"></div></div>';
      this.titleText = this.plate.querySelector('b');
      this.titleButton = this.button(this.plate.querySelector('p'), 'New title', 'title-button', () => this.changeTitle());
      const picks = this.plate.querySelector('.frame-picks');
      this.frameButtons = FRAMES.map(({ name }, i) => {
        const button = document.createElement('button');
        const picture = frameLayerOf(i, 13, 9);
        picture.rect(FRAME_WIDTH, FRAME_WIDTH, 13, 9, CANVAS_COLOR);
        button.type = 'button';
        button.className = 'deal frame-pick';
        button.innerHTML = `<span class="deal-face">${imageOf(picture, 'pick')}</span>`;
        button.setAttribute('aria-label', name);
        button.title = name;
        button.addEventListener('click', () => this.chooseFrame(i));
        picks.append(button);
        return button;
      });
      const hanging = this.plate.querySelector('.picture-choice');
      this.hallButton = this.button(hanging, 'Hang it in the hall', 'accept', () => this.hangUp(true));
      this.keepButton = this.button(hanging, 'Keep it here', '', () => this.hangUp(false));

      this.slotButtons = LAYOUT.wide.slots.map((slot, i) => {
        const button = this.add('button', 'picture-slot');
        button.type = 'button';
        button.addEventListener('click', () => this.choosePicture(i));
        return button;
      });
      this.card = this.add('div', 'studio-card');
      this.card.innerHTML = '<p class="picture-title" aria-live="polite"><b></b><span></span></p><div class="picture-choice"></div>';
      const choice = this.card.querySelector('.picture-choice');
      this.showButton = this.button(choice, 'Hang it in the hall', 'accept', () => this.toggleHall());
      this.fileButton = this.button(choice, 'Save as a picture', '', () => this.saveFile());

      this.door = this.button(this.root, 'My pictures', 'studio-door', () => this.lookAt(1 - this.view));
    }

    button(parent, label, kind, act) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `answer ${kind}`;
      button.innerHTML = '<span class="face"></span>';
      button.firstElementChild.textContent = label;
      button.addEventListener('click', act);
      parent.append(button);
      return button;
    }

    // Only the first finger and the left button of the mouse paint.
    listenToPointer() {
      const know = ({ type, isPrimary, button }) => { this.isMainPointer = isPrimary && (type === 'pointermove' || button === 0); };
      ['pointerdown', 'pointermove'].forEach((kind) => document.addEventListener(kind, know, true));
    }

    release() {
      this.isSpaceDown = false;
      this.endStroke();
    }

    escape() {
      if (this.view === 1 && this.phase !== 'hang') this.lookAt(0);
      else kingdom.places.go('hall');
    }

    // ---- coming and going
    enter() {
      studio.welcomeModel();
      this.sparks = [];
      this.timers = [];
      this.undone = [];
      this.fresh.clear();
      this.view = 0;
      this.pan = 0;
      this.flight = null;
      this.pointer = null;
      this.isKeyboard = false;
      this.dip = null;
      this.sky = buildSky(seasonNow());
      this.standMirror = drawStandMirror(this.game.levels.gold);
      this.redrawArt();
      this.model = modelOf(studio.model.id);
      this.shares = this.sharesOfModel();
      this.tip = { ...this.restingTip };
      this.standUp();
      this.showTools();
    }

    // Everybody goes to their places; what was going on before a reload begins again.
    standUp() {
      const { judged } = studio;
      this.seatModel();
      if (!judged) {
        this.phase = 'paint';
        this.idleFor = 0;
        this.say(studio.model.wish, 7);
      } else if (judged.isPaid) this.showVerdict(false);
      else this.startLooking();
      this.showPage();
    }

    leave() {
      this.release();
      this.talk.classList.remove('is-open');
      this.timers = [];
      if (this.phase === 'hang') this.landPicture();
    }

    later(seconds, act) {
      this.timers.push({ left: seconds, act });
    }

    seatModel() {
      const { chair } = this.layout;
      const { model } = this;
      this.modelState = { mode: 'sit', time: 0, x: chair.x, y: chair.y, peek: 0 };
      this.walker = model.look ? new Walker(model.look, chair.x, chair.y) : null;
      if (this.walker) this.walker.flipped = true;
      if (model.isLow) {
        const { front, back } = figureOf(model.look);
        this.stand = drawStand(clamp((front + back) & ~1, 22, 44));
      }
    }

    sharesOfModel() {
      const { model } = this;
      if (model.look) {
        const whole = blankSprite((layer) => Object.values(personSprite(model.look, STANDING, false, 1)).forEach((part) => layer.stamp(part)));
        return sharesOf(whole);
      }
      if (model.id === 'mirror') return sharesOf(blankSprite((layer) => Object.values(actingKing(this.game.levels.gold, {})).forEach((part) => layer.stamp(part))));
      return sharesOf(model.id === 'moat' ? this.buckets[0] : this.vase);
    }

    // Which buttons can be seen now.
    showPage() {
      const isEasel = this.view === 0;
      const { phase } = this;
      this.board.hidden = !isEasel || phase !== 'paint';
      this.desk.hidden = !isEasel || phase !== 'paint';
      this.plate.hidden = !isEasel || phase !== 'verdict';
      this.card.hidden = isEasel || phase === 'hang';
      this.door.hidden = phase === 'look' || phase === 'hang';
      this.door.firstElementChild.textContent = isEasel ? 'My pictures' : 'To the easel';
      this.slotButtons.forEach((button, i) => {
        button.hidden = isEasel || phase === 'hang' || i >= studio.gallery.length;
        if (!button.hidden) button.setAttribute('aria-label', studio.gallery[i].title);
      });
      this.sign.hidden = !isEasel || phase !== 'paint';
      this.sign.textContent = this.model.id === 'ottilie' ? SIGN.ottilie : SIGN.guest(this.model.short);
      if (!isEasel || phase === 'look' || phase === 'hang') this.talk.classList.remove('is-open');
      if (isEasel && phase === 'verdict') this.talk.classList.toggle('is-open', this.talkLeft > 0);
      if (!isEasel) this.showCard();
    }

    lookAt(view) {
      if (view === this.view) return;
      this.endStroke();
      this.view = view;
      this.pointer = null;
      this.chosen = view === 1 && studio.gallery.length ? (studio.hall >= 0 ? studio.hall : studio.gallery.length - 1) : -1;
      sound.play('whoosh', { volume: 0.12, tone: view ? -2 : 1 });
      this.showPage();
    }

    // ---- what the model says
    say(words, seconds = 4, marks = null) {
      const { model } = this;
      this.talkName.textContent = model.name;
      this.talkWords.textContent = words;
      this.markList.replaceChildren(...(marks ?? []).map(({ name, mark }, i) => {
        const item = document.createElement('li');
        item.style.setProperty('--turn', i);
        item.innerHTML = `<span></span><i role="img" aria-label="${mark} of 5">${[1, 2, 3, 4, 5].map((step) => `<em class="${step <= mark ? 'is-full' : ''}"></em>`).join('')}</i>`;
        item.firstElementChild.textContent = name;
        return item;
      }));
      this.markList.hidden = !marks;
      this.talk.classList.toggle('is-verdict', Boolean(marks));
      const { chair, way } = this.layout;
      const [ground, lift] = marks ? [way.end.y, 0] : [chair.y, this.seatLift];
      const height = model.look ? figureOf(model.look).height : 30;
      this.talk.style.setProperty('--above', clamp(VIEW.height - ground + lift + height + 7, 40, 72)); // over the head, see studio.css
      this.talk.classList.add('is-open');
      this.talkLeft = seconds;
      this.talkTime = 0;
      sound.play('panel', { volume: 0.3 });
      this.speak(marks && totalOf(marks) >= 9 ? 'happy' : 'ask');
    }

    speak(mood) {
      const { voice, tone = 0 } = this.model;
      if (voice) { sound.prepareVoice({ voice }); sound.say(voice, mood, 0.12, tone, 0.4); }
      this.speaksUntil = this.time + 1.4;
    }

    // ---- the paints and the tools
    showTools() {
      this.potButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(this.paint === i + 1 && this.tool !== 'rubber')));
      Object.entries(this.toolButtons).forEach(([id, button]) => {
        if (id === 'undo') button.disabled = this.undone.length === 0;
        else button.setAttribute('aria-pressed', String(id === 'mirror' ? this.isMirrored : id === this.tool));
      });
    }

    // After a tap on a pot the space key paints again. Whoever goes from button to button with the keyboard stays there.
    backToCanvas({ detail }) {
      if (detail > 0) this.board.focus({ preventScroll: true });
    }

    // The king dips his brush into the paint on his palette.
    choosePaint(paint) {
      this.paint = paint;
      if (this.tool === 'rubber') this.tool = 'brush';
      this.dip = { time: 0, paint };
      sound.play('bite', { volume: 0.16, tone: 7 + PENTATONIC[paint - 1] / 4, delay: wantsLessMotion.matches ? 0 : DIP.down });
      this.showTools();
    }

    chooseTool(id) {
      if (id === 'undo') return this.undo();
      if (id === 'mirror') this.isMirrored = !this.isMirrored;
      else this.tool = id;
      sound.play('button-in', { volume: 0.3, tone: id === 'mirror' && this.isMirrored ? 4 : 0 });
      return this.showTools();
    }

    undo() {
      const before = this.undone.pop();
      if (!before || this.phase !== 'paint') return;
      studio.draft.forEach((paint, i) => { if (paint !== before[i]) this.fresh.set(i, { at: this.time }); });
      studio.draft.set(before);
      this.redrawArt();
      sound.play('scroll', { volume: 0.18, tone: 6 });
      this.showTools();
    }

    // ---- painting. Places are squares of the canvas.
    cellAt(x, y) {
      const { left, top, cell } = this.layout.board;
      return { x: Math.floor((x - left) / cell), y: Math.floor((y - top) / cell) };
    }

    isOnCanvas({ x, y }) {
      return x >= 0 && y >= 0 && x < COLUMNS && y < ROWS;
    }

    get canPaint() {
      return this.phase === 'paint' && this.view === 0 && this.pan === 0;
    }

    point(x, y) {
      if (!this.isMainPointer) return;
      this.pointer = { x, y };
      this.isKeyboard = false;
      if (this.stroke && !this.isSpaceDown) this.strokeTo(this.cellAt(x, y));
    }

    tap(x, y) {
      if (!this.isMainPointer) return;
      if (this.phase === 'look') { this.hurry = 2.4; return; }
      if (this.phase === 'verdict') this.tapVerdict(x, y);
      if (this.view === 1 || this.phase !== 'paint') return;
      this.pointer = { x, y };
      this.isKeyboard = false;
      const cell = this.cellAt(x, y);
      if (this.canPaint && this.isOnCanvas(cell)) this.startStroke(cell);
      else this.tapModel(x, y);
    }

    tapModel(x, y) {
      const { chair } = this.layout;
      if (Math.abs(x - chair.x) > 18 || y > chair.y + 4 || y < chair.y - 44 || this.modelState.mode !== 'sit') return;
      this.modelState.hop = this.time;
      this.say(this.talk.classList.contains('is-open') || Math.random() < 0.5 ? studio.boredLine(this.model) : studio.model.wish, 4);
    }

    // On a phone the words cover the picture, so they go away, and come back with a tap on the model.
    tapVerdict(x, y) {
      if (this.view === 1 || !isPhoneUpright.matches) return;
      if (this.talk.classList.contains('is-open')) this.talkLeft = 0;
      else if (y > this.layout.chair.y - 44 && Math.abs(x - this.modelState.x) < 18) this.say(studio.judged.line, WORDS_ON_PHONE, studio.judged.marks);
    }

    startStroke(cell) {
      this.undone.push(studio.draft.slice());
      if (this.undone.length > UNDO_STEPS) this.undone.shift();
      this.hasChanged = false;
      this.stroke = cell;
      this.idleFor = 0;
      if (isPhoneUpright.matches) this.talkLeft = 0; // it covers the canvas there
      if (this.tool === 'bucket') this.flood(cell);
      else this.paintAround(cell);
      this.noise(cell, true);
    }

    // Every square on the way from the last one, however fast the hand was.
    strokeTo(cell) {
      const { x, y } = this.stroke;
      if (this.tool === 'bucket' || (cell.x === x && cell.y === y)) return;
      const steps = Math.max(Math.abs(cell.x - x), Math.abs(cell.y - y));
      const before = this.hasChanged;
      this.hasMoved = false;
      for (let i = 1; i <= steps; i += 1) this.paintAround({ x: Math.round(x + ((cell.x - x) * i) / steps), y: Math.round(y + ((cell.y - y) * i) / steps) });
      this.stroke = cell;
      if (this.hasMoved && this.isOnCanvas(cell)) this.noise(cell, false);
      this.hasChanged ||= before;
    }

    endStroke() {
      if (!this.stroke) return;
      this.stroke = null;
      if (!this.hasChanged) this.undone.pop();
      else if (this.tool !== 'rubber') this.dropPaint();
      this.showTools();
    }

    paintAround({ x, y }) {
      const reach = this.tool === 'broom' ? 1 : 0;
      for (let down = -reach; down <= reach; down += 1) for (let aside = -reach; aside <= reach; aside += 1) this.setCell(x + aside, y + down);
    }

    setCell(x, y, at = this.time) {
      const paint = this.tool === 'rubber' ? 0 : this.paint;
      const columns = this.isMirrored ? [x, COLUMNS - 1 - x] : [x];
      columns.forEach((column) => {
        if (!this.isOnCanvas({ x: column, y })) return;
        const i = y * COLUMNS + column;
        const from = studio.draft[i];
        if (from === paint) return;
        studio.draft[i] = paint;
        this.fresh.set(i, { at, from });
        this.drawCell(i);
        this.hasChanged = true;
        this.hasMoved = true;
        if (paint === 0) this.crumb(column, y);
      });
    }

    // The paint of the bucket runs over everything that has the same colour.
    flood(cell) {
      const sides = this.isMirrored ? [cell, { x: COLUMNS - 1 - cell.x, y: cell.y }] : [cell];
      sides.forEach(({ x, y }) => {
        const from = studio.draft[y * COLUMNS + x];
        if (from === this.paint) return;
        const reached = new Map([[y * COLUMNS + x, 0]]);
        for (const [i, far] of reached) {
          const column = i % COLUMNS;
          [[i - 1, column > 0], [i + 1, column < COLUMNS - 1], [i - COLUMNS, true], [i + COLUMNS, true]].forEach(([next, isThere]) => {
            if (isThere && next >= 0 && next < CELLS && studio.draft[next] === from && !reached.has(next)) reached.set(next, far + 1);
          });
        }
        reached.forEach((far, i) => {
          studio.draft[i] = this.paint;
          this.fresh.set(i, { at: this.time + (wantsLessMotion.matches ? 0 : far / WAVE_SPEED), from });
          this.drawCell(i);
        });
        this.hasChanged = true;
        sound.play('catch', { volume: 0.2, tone: 3 });
      });
    }

    drawCell(i) {
      const { cell } = this.layout.board;
      const [x, y] = [i % COLUMNS, Math.floor(i / COLUMNS)];
      const paint = studio.draft[i];
      if (paint === 0) drawBareCell(this.art, x, y, cell);
      else this.art.rect(x * cell, y * cell, cell, cell, colorOf(paint));
    }

    redrawArt() {
      for (let i = 0; i < CELLS; i += 1) this.drawCell(i);
    }

    // A soft brush on cloth, higher at the top of the canvas; a stroke begins with a quiet tone of its paint.
    noise({ x, y }, isStart) {
      if (sound.isSilent || !sound.context || this.time < (this.quietUntil ?? 0)) return;
      this.quietUntil = this.time + 0.055;
      const { context, knob } = sound;
      if (!this.hiss) {
        this.hiss = context.createBuffer(1, context.sampleRate * 0.5, context.sampleRate);
        const samples = this.hiss.getChannelData(0);
        for (let i = 0; i < samples.length; i += 1) samples[i] = Math.random() * 2 - 1;
      }
      const now = context.currentTime + 0.005;
      const long = this.tool === 'broom' ? 0.16 : 0.1;
      const source = context.createBufferSource();
      const filter = context.createBiquadFilter();
      const gain = context.createGain();
      source.buffer = this.hiss;
      filter.type = 'bandpass';
      filter.frequency.value = (this.tool === 'rubber' ? 2600 : 1500 - y * 45) + x * 12;
      filter.Q.value = 0.9;
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(this.tool === 'broom' ? 0.1 : 0.07, now + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0004, now + long);
      source.connect(filter).connect(gain).connect(knob);
      source.start(now, (x * 0.013) % 0.3, long + 0.02);
      if (!isStart || this.tool === 'rubber') return;
      const tone = context.createOscillator();
      const toneGain = context.createGain();
      tone.type = 'triangle';
      tone.frequency.value = 262 * 2 ** (PENTATONIC[this.paint - 1] / 12);
      toneGain.gain.setValueAtTime(0, now);
      toneGain.gain.linearRampToValueAtTime(0.05, now + 0.01);
      toneGain.gain.exponentialRampToValueAtTime(0.0003, now + 0.28);
      tone.connect(toneGain).connect(knob);
      tone.start(now);
      tone.stop(now + 0.3);
    }

    // A drop falls from the brush and stays on the floor.
    dropPaint() {
      if (wantsLessMotion.matches || Math.random() < 0.35) return;
      this.splashes.push({ x: this.tip.x - 4, y: this.tip.y + 5, speed: 0, ground: 90 + Math.random() * 18, paint: this.paint, size: 1 + Math.floor(Math.random() * 2) });
      if (this.splashes.length > 26) this.splashes.shift();
    }

    crumb(x, y) {
      const { left, top, cell } = this.layout.board;
      if (this.sparks.length < 40) this.scatter(left + (x + 0.5) * cell, top + (y + 0.5) * cell, [wood[1], wood[1], plaster[2], wood[4], plaster[1]], 2, 0.4);
    }

    // ---- the keyboard
    hold(key, isDown) {
      if (key === ' ') {
        this.isSpaceDown = isDown;
        if (!isDown) this.endStroke();
        return;
      }
      if (!isDown || !this.root.classList.contains('is-here')) return;
      const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[key];
      if (step && this.view === 1) this.stepOnWall(step);
      if (!this.canPaint) return;
      if (step) this.moveCursor(step);
      const number = '1234567890-='.indexOf(key);
      if (number >= 0) this.choosePaint(number + 1);
      const tool = TOOLS.find((entry) => entry.key === key.toLowerCase()) ?? (key.toLowerCase() === 'z' ? { id: 'undo' } : null);
      if (tool) this.chooseTool(tool.id);
    }

    moveCursor([aside, down]) {
      if (!this.isKeyboard && this.pointer) {
        const cell = this.cellAt(this.pointer.x, this.pointer.y);
        if (this.isOnCanvas(cell)) this.cursor = cell;
      }
      this.isKeyboard = true;
      this.idleFor = 0;
      this.cursor = { x: clamp(this.cursor.x + aside, 0, COLUMNS - 1), y: clamp(this.cursor.y + down, 0, ROWS - 1) };
      if (this.stroke) this.strokeTo(this.cursor);
      const paint = studio.draft[this.cursor.y * COLUMNS + this.cursor.x];
      this.board.setAttribute('aria-label', `Column ${this.cursor.x + 1}, row ${this.cursor.y + 1}: ${paint ? PAINTS[paint - 1].name : 'bare canvas'}`);
    }

    press() {
      if (this.phase === 'look') { this.hurry = 2.4; return; }
      if (!this.canPaint || this.stroke) return;
      this.isKeyboard = true;
      this.idleFor = 0;
      this.startStroke(this.cursor);
    }

    stepOnWall([aside, down]) {
      const columns = isPhoneUpright.matches ? 3 : 4;
      const next = this.chosen + aside + down * columns;
      if (next >= 0 && next < studio.gallery.length) { this.choosePicture(next); this.slotButtons[next].focus(); }
    }

    // ---- the picture is finished: the model walks round the easel and looks
    finish() {
      if (!this.canPaint) return;
      this.endStroke();
      const isBare = studio.draft.every((paint) => paint === 0);
      if (isBare && this.model.id !== 'wind') {
        this.say('Your Majesty, the canvas is still hungry.', 3);
        sound.play('refuse', { volume: 0.2 });
        return;
      }
      studio.judge(studio.draft, this.shares);
      this.did('painted');
      this.saveSoon();
      sound.play('accept', { volume: 0.3 });
      this.fresh.clear();
      this.startLooking();
      this.showPage();
      document.activeElement?.blur();
    }

    saveSoon() {
      kingdom.places.rooms.harbour.saveSoon?.();
    }

    startLooking() {
      const { way } = this.layout;
      const state = this.modelState;
      this.phase = 'look';
      this.timers = [];
      this.hurry = 1;
      this.talk.classList.remove('is-open');
      if (wantsLessMotion.matches) {
        Object.assign(state, { mode: 'stand', x: way.end.x, y: way.end.y });
        this.walker?.placeAt(way.end.x, way.end.y);
        this.later(0.5, () => this.showVerdict(true));
        return;
      }
      Object.assign(state, { mode: 'down', time: 0 });
      sound.play('hop', { volume: 0.2, tone: 1, delay: 0.36 });
    }

    // On the way: a list of places, "wait" seconds at each of them, and what happens at the end.
    walkOn(places, onArrive) {
      const state = this.modelState;
      Object.assign(state, { mode: 'walk', path: places.map((place) => ({ ...place })), onArrive });
      if (this.walker) this.walker.walk(places, { speed: LOOK_SPEED * this.hurry, onArrive });
    }

    updateModel(delta) {
      const state = this.modelState;
      const { way } = this.layout;
      const pace = this.phase === 'look' ? this.hurry : 1;
      state.time += delta * pace;
      if (state.mode === 'sit') this.updateSitting(delta);
      if (state.mode === 'down' && state.time > 0.38) {
        Object.assign(state, { x: this.layout.chair.x - 7, y: this.layout.chair.y + 1 });
        this.walker?.placeAt(state.x, state.y);
        this.walkOn(way.behind, () => {
          Object.assign(state, { mode: 'stare', time: 0 });
          this.walker?.turnTo(false);
        });
      }
      if (state.mode === 'stare' && state.time > 1.15) {
        this.walkOn([way.end], () => {
          Object.assign(state, { mode: 'stand', time: 0 });
          this.walker?.turnTo(true);
          this.later(0.45, () => this.showVerdict(true));
        });
      }
      if (this.walker) {
        this.walker.speed = LOOK_SPEED * pace;
        this.walker.isTalking = this.time < (this.speaksUntil ?? 0) && this.talk.classList.contains('is-open');
        this.walker.update(delta);
        if (state.mode !== 'sit' && state.mode !== 'down') Object.assign(state, { x: this.walker.x, y: this.walker.y });
      } else if (state.mode === 'walk') this.moveThing(delta * pace);
    }

    // A vase does not walk, it hops.
    moveThing(delta) {
      const state = this.modelState;
      const [target] = state.path;
      const far = Math.hypot(target.x - state.x, target.y - state.y);
      const step = LOOK_SPEED * 0.92 * delta;
      if (far > step) {
        state.x += ((target.x - state.x) / far) * step;
        state.y += ((target.y - state.y) / far) * step;
        const beat = Math.floor(state.time / 0.3);
        if (beat !== state.beat && this.model.id !== 'wind') sound.play('step1', { volume: 0.2, tone: this.model.id === 'moat' ? -4 : 5 });
        state.beat = beat;
        return;
      }
      Object.assign(state, { x: target.x, y: target.y });
      state.path.shift();
      if (state.path.length === 0) { state.mode = 'stand'; state.onArrive(); }
    }

    // Whoever sits for a long time leans over to see something, and says so now and then.
    updateSitting(delta) {
      const state = this.modelState;
      this.idleFor = (this.idleFor ?? 0) + delta;
      const cycle = state.time % 17;
      state.peek = wantsLessMotion.matches || this.phase !== 'paint' ? 0 : smooth(shareOf(cycle, 13, 0.5)) - smooth(shareOf(cycle, 15.2, 0.4));
      const round = Math.floor(state.time / 17);
      if (cycle > 13.4 && state.round !== round && this.phase === 'paint' && this.view === 0 && !this.talk.classList.contains('is-open') && !this.stroke) {
        state.round = round;
        if (round % 2 === 1 && !isPhoneUpright.matches) this.say(studio.boredLine(this.model), 3.4);
      }
    }

    // ---- what the model says, the present, the title and the frame
    showVerdict(isNew) {
      const { judged } = studio;
      if (!judged) return;
      const { way } = this.layout;
      this.phase = 'verdict';
      if (this.modelState.mode !== 'stand') {
        Object.assign(this.modelState, { mode: 'stand', x: way.end.x, y: way.end.y, time: 0 });
        this.walker?.placeAt(way.end.x, way.end.y);
        this.walker?.turnTo(true);
      }
      this.say(judged.line, isPhoneUpright.matches ? WORDS_ON_PHONE : Infinity, judged.marks);
      this.showChoice();
      this.showPage();
      if (this.isKeyboard) this.hallButton.focus();
      if (!isNew) return;
      this.walker?.doEmote(totalOf(judged.marks) >= 13 ? 'hop' : 'nod');
      judged.marks.forEach(({ mark }, i) => { if (mark > 0) sound.play('row', { volume: 0.22, tone: mark * 2 - 4, delay: 0.5 + i * 0.16 }); });
      this.later(wantsLessMotion.matches ? 0.1 : 1.25, () => this.givePresent());
    }

    givePresent() {
      const { judged } = studio;
      if (!judged || judged.isPaid) return;
      const { x, y } = this.modelState;
      const [[key, amount]] = Object.entries(judged.change);
      studio.pay({ x: x - 6, y: y - 12 });
      this.showGain(clamp(x - 4, 60, 146), y - 34, `+${amount} ${key}`);
      this.modelState.hop = this.time;
      this.saveSoon();
    }

    showChoice() {
      const { judged } = studio;
      this.titleText.textContent = judged.title;
      this.titleButton.hidden = judged.titles.length < 2;
      this.frameButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === judged.frame)));
      this.keepButton.hidden = false;
    }

    changeTitle() {
      const { judged } = studio;
      if (!judged) return;
      this.showPicture();
      judged.title = judged.titles[(judged.titles.indexOf(judged.title) + 1) % judged.titles.length];
      sound.play('scroll', { volume: 0.25, tone: 3 });
      if (!wantsLessMotion.matches) this.titleText.animate([{ transform: 'translateY(-.35em)', opacity: 0.2 }, { transform: 'none', opacity: 1 }], { duration: 200, easing: SPRING });
      this.showChoice();
    }

    showPicture() {
      if (isPhoneUpright.matches) this.talkLeft = 0;
    }

    chooseFrame(frame) {
      const { judged } = studio;
      if (!judged || judged.frame === frame) return;
      judged.frame = frame;
      this.showPicture();
      this.frameSince = this.time;
      sound.play('housepop', { volume: 0.4, tone: [0, 5, 9][frame] });
      this.showChoice();
    }

    // The picture flies to its nail, and the king's eye follows it.
    hangUp(isForHall) {
      if (this.phase !== 'verdict') return;
      this.givePresent();
      const index = studio.hang(isForHall);
      this.saveSoon();
      this.pictures.clear();
      this.chosen = index;
      const { board, slots } = this.layout;
      const from = { x: board.left + (COLUMNS * board.cell - FRAMED.width) / 2, y: board.top + (ROWS * board.cell - FRAMED.height) / 2 };
      this.flight = { index, time: 0, from, to: { ...slots[index] } };
      this.phase = 'hang';
      this.view = 1;
      this.redrawArt();
      this.undone = [];
      this.showPage();
      if (wantsLessMotion.matches) return this.landPicture();
      sound.play('whoosh', { volume: 0.2, delay: FLIGHT.start });
      return sound.play('hammer', { volume: 0.5, tone: 2, delay: FLIGHT.start + FLIGHT.seconds });
    }

    // The nail holds. After that somebody else sits on the chair: Ottilie, for as many pictures as he likes.
    landPicture() {
      const { flight } = this;
      this.flight = null;
      this.phase = 'paint';
      studio.welcomeModel();
      this.model = modelOf(studio.model.id);
      this.shares = this.sharesOfModel();
      this.seatModel();
      this.showTools();
      if (flight) this.puff(flight.to.x + 15, flight.to.y + 1, plaster[3], 7, { size: 2 });
      this.showPage();
      if (this.isKeyboard) this.door.focus();
    }

    // ---- the wall
    choosePicture(i) {
      this.chosen = i;
      this.touchedAt = this.time;
      sound.play('card', { volume: 0.3 });
      this.showCard();
    }

    showCard() {
      const picture = studio.gallery[this.chosen];
      const [title, about] = this.card.querySelectorAll('.picture-title > *');
      title.textContent = picture?.title ?? 'The nails are ready';
      about.textContent = picture ? `${picture.who}, day ${picture.day}${this.chosen === studio.hall ? ', now in the hall' : ''}` : 'The pictures are not. Paint one!';
      [this.showButton, this.fileButton].forEach((button) => { button.hidden = !picture; });
      this.showButton.firstElementChild.textContent = this.chosen === studio.hall ? 'Take it out of the hall' : 'Hang it in the hall';
      this.showButton.classList.toggle('accept', this.chosen !== studio.hall);
      this.slotButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === this.chosen)));
    }

    toggleHall() {
      const isThere = this.chosen === studio.hall;
      studio.showInHall(isThere ? -1 : this.chosen);
      sound.play(isThere ? 'scroll' : 'fanfare', { volume: isThere ? 0.3 : 0.25 });
      this.crownAt = this.time;
      this.saveSoon();
      this.showCard();
    }

    // The picture with its frame, every square twenty dots wide.
    pngOf(picture) {
      const small = framedLayerOf(picture);
      const canvas = document.createElement('canvas');
      canvas.width = small.width * PNG_SCALE;
      canvas.height = small.height * PNG_SCALE;
      const context = canvas.getContext('2d');
      context.imageSmoothingEnabled = false;
      context.drawImage(small.canvas, 0, 0, canvas.width, canvas.height);
      return canvas;
    }

    saveFile() {
      const picture = studio.gallery[this.chosen];
      if (!picture) return;
      this.pngOf(picture).toBlob((file) => {
        const link = document.createElement('a');
        link.href = URL.createObjectURL(file);
        link.download = `${idOf(picture.title) || 'picture'}.png`;
        document.body.append(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(link.href), 4000);
      }, 'image/png');
      sound.play('stamp', { volume: 0.4 });
      kingdom.places.announce('The picture is among your files now');
    }

    // ---- every frame
    update(delta) {
      super.update(delta);
      this.timers.forEach((timer) => { timer.left -= delta; });
      const due = this.timers.filter(({ left }) => left <= 0);
      this.timers = this.timers.filter(({ left }) => left > 0);
      due.forEach(({ act }) => act());
      const step = wantsLessMotion.matches ? 1 : delta / PAN_SECONDS;
      this.pan = clamp(this.pan + clamp(this.view - this.pan, -step, step), 0, 1);
      if (this.flight) this.updateFlight(delta);
      this.updateTalk(delta);
      this.updateModel(delta);
      this.updateTip(delta);
      this.splashes.forEach((drop) => {
        if (drop.y >= drop.ground) return;
        drop.speed += 260 * delta;
        drop.y = Math.min(drop.ground, drop.y + drop.speed * delta);
      });
      this.fresh.forEach(({ at }, i) => { if (this.time - at > BLOB_SECONDS) this.fresh.delete(i); });
      this.sign.classList.toggle('is-away', kingdom.places.toast.classList.contains('is-open'));
    }

    updateTalk(delta) {
      if (!this.talk.classList.contains('is-open')) return;
      this.talkTime += delta;
      this.talkLeft -= delta;
      if (this.talkLeft <= 0) this.talk.classList.remove('is-open');
    }

    updateFlight(delta) {
      const { flight } = this;
      flight.time += delta;
      if (flight.time > FLIGHT.start + FLIGHT.seconds) this.landPicture();
    }

    get handSpot() {
      const { king } = this.layout;
      const [x, y] = handAt(this.armStep ?? 3);
      return { x: king.x - SPRITE.footX + x, y: king.y - SPRITE.footY + y };
    }

    get restingTip() {
      const { king } = this.layout;
      return { x: king.x + 13, y: king.y - 39 };
    }

    // The tip of the brush is where the finger, the mouse or the cursor is.
    get tipTarget() {
      if (!this.canPaint) return this.restingTip;
      const { left, top, cell } = this.layout.board;
      if (this.isKeyboard) return { x: left + (this.cursor.x + 0.5) * cell, y: top + (this.cursor.y + 0.5) * cell };
      const { pointer } = this;
      const isNear = pointer && pointer.x > left - 8 && pointer.x < left + COLUMNS * cell + 8 && pointer.y > top - 8 && pointer.y < top + ROWS * cell + 6;
      return isNear ? pointer : this.restingTip;
    }

    updateTip(delta) {
      const { tip } = this;
      const { king } = this.layout;
      let target = this.tipTarget;
      if (this.dip) {
        this.dip.time += delta;
        if (this.dip.time > DIP.down || this.stroke || wantsLessMotion.matches) this.tipPaint = this.dip.paint;
        const depth = arch(shareOf(this.dip.time, 0, DIP.seconds));
        const palette = { x: king.x - SPRITE.footX + PALETTE_HAND[0] + 5, y: king.y - SPRITE.footY + PALETTE_HAND[1] - 5 };
        if (this.dip.time > DIP.seconds || this.stroke || wantsLessMotion.matches) this.dip = null;
        else target = { x: target.x + (palette.x - target.x) * depth, y: target.y + (palette.y - target.y) * depth };
      }
      const share = this.stroke || wantsLessMotion.matches ? 1 : 1 - Math.exp(-delta * 26);
      tip.x += (target.x - tip.x) * share;
      tip.y += (target.y - tip.y) * share;
      const [x, y] = [king.x - SPRITE.footX + KING_SHOULDER[0], king.y - SPRITE.footY + KING_SHOULDER[1]];
      this.armStep = clamp(Math.round(((0.5 - Math.atan2(tip.y - y, tip.x - x)) / 1.95) * (ARM_STEPS - 1)), 0, ARM_STEPS - 1);
    }

    // ---- drawing
    draw() {
      const shift = Math.round(smooth(this.pan) * VIEW.width);
      if (shift < VIEW.width) this.drawAttic(-shift);
      if (shift > 0) this.drawWall(VIEW.width - shift);
      if (this.pan > 0) this.drawKing();
      if (this.flight) this.drawFlight();
      this.drawSparks();
    }

    // x: how far the attic has gone to the left.
    drawAttic(x) {
      const { painter } = this;
      const clock = wantsLessMotion.matches ? 0 : this.time;
      painter.stamp(this.sky, WINDOW.x + x, WINDOW.y);
      painter.within(WINDOW.x + x, WINDOW.y, WINDOW.width, WINDOW.height, () => {
        [[14, 0, 1.3], [26, 47, 0.9], [8, 80, 0.6]].forEach(([y, from, speed], i) => {
          const left = WINDOW.x + x + ((clock * speed + from) % (WINDOW.width + 30)) - 24;
          painter.rect(left, WINDOW.y + y, 16 - i * 3, 3, '#eef7f2');
          painter.rect(left + 3, WINDOW.y + y - 2, 8 - i, 2, '#ffffff');
          painter.rect(left + 2, WINDOW.y + y + 3, 11 - i * 3, 1, '#cfe6ec');
        });
      });
      painter.stamp(this.attic, x, -CEILING_HEIGHT);
      this.splashes.forEach((drop) => { if (drop.y >= drop.ground) this.drawDrop(drop, x); });
      painter.stamp(LIGHT_BEAM, BEAM_LEFT + x, -CEILING_HEIGHT);
      for (let i = 0; i < 9; i += 1) { // dust in the light
        const along = (noiseAt(i, 1) + clock * (0.012 + noiseAt(i, 2) * 0.014)) % 1;
        const left = 176 - along * 44 + (noiseAt(i, 3) - 0.5) * 34 + Math.sin(clock * 0.7 + i) * 2;
        painter.faded(0.5 * arch(along), () => painter.rect(left + x, 14 + along * 84, 1, 1, '#fff6d2'));
      }
      const { feet } = this.layout;
      const isBehind = this.modelState.y < feet && this.modelState.mode !== 'sit';
      if (isBehind) this.drawModel(x);
      this.drawEasel(x);
      this.drawChair(x);
      if (this.pan === 0) {
        if (!this.dip) this.drawPole();
        this.drawKing();
        if (this.dip) this.drawPole(); // in front of him, because the palette is there
      }
      if (!isBehind) this.drawModel(x);
      this.splashes.forEach((drop) => { if (drop.y < drop.ground) painter.rect(drop.x + x, drop.y, 1, 2, colorOf(drop.paint)); });
    }

    drawDrop({ x, ground, paint, size }, shift) {
      this.painter.rect(x + shift - size, ground, size * 2 + 1, 1, colorOf(paint));
      this.painter.rect(x + shift - size + 1, ground - 1, size * 2 - 1, 1, colorOf(paint));
    }

    drawEasel(x) {
      const { painter } = this;
      const { left, top, cell } = this.layout.board;
      const { judged } = studio;
      painter.stamp(this.easel, x, -CEILING_HEIGHT);
      if (this.phase === 'hang') return;
      painter.stamp(this.art, left + x, top);
      if (this.phase === 'verdict' && judged) {
        const { frame } = judged;
        this.frames[frame] ??= frameLayerOf(frame, COLUMNS * cell, ROWS * cell);
        const pop = wantsLessMotion.matches ? 0 : 3 * (1 - overshoot(shareOf(this.time - (this.frameSince ?? -1), 0, 0.26)));
        painter.stamp(this.frames[frame], left + x - FRAME_WIDTH, top - FRAME_WIDTH - pop);
        return;
      }
      if (this.phase !== 'paint' || x !== 0) return;
      this.fresh.forEach(({ at, from }, i) => {
        const [cellX, cellY] = [left + (i % COLUMNS) * cell, top + Math.floor(i / COLUMNS) * cell];
        if (this.time < at) {
          painter.rect(cellX, cellY, cell, cell, colorOf(from));
          return;
        }
        const paint = studio.draft[i];
        if (paint === 0) return;
        painter.rect(cellX - 1, cellY, cell + 2, cell, colorOf(paint)); // wet paint is a little larger
        painter.rect(cellX, cellY - 1, cell, cell + 2, colorOf(paint));
      });
      if (this.isMirrored) for (let y = 1; y < ROWS * cell; y += 4) painter.rect(left + (COLUMNS / 2) * cell - 0.5, top + y, 1, 2, purple[2]);
      this.drawAim();
    }

    // A thin line round the squares that would be painted now.
    drawAim() {
      const { left, top, cell } = this.layout.board;
      const aim = this.isKeyboard ? this.cursor : this.pointer && this.cellAt(this.pointer.x, this.pointer.y);
      if (!aim || !this.isOnCanvas(aim) || !this.canPaint) return;
      const reach = this.tool === 'broom' ? 1 : 0;
      const box = (column, color) => {
        const [x, y] = [Math.max(0, column - reach), Math.max(0, aim.y - reach)];
        const width = (Math.min(COLUMNS - 1, column + reach) - x + 1) * cell;
        const height = (Math.min(ROWS - 1, aim.y + reach) - y + 1) * cell;
        const [boxX, boxY] = [left + x * cell - 1, top + y * cell - 1];
        [[0, 0, width + 2, 1], [0, height + 1, width + 2, 1], [0, 1, 1, height], [width + 1, 1, 1, height]].forEach(([dx, dy, w, h]) => this.painter.rect(boxX + dx, boxY + dy, w, h, color));
      };
      if (this.isMirrored) box(COLUMNS - 1 - aim.x, purple[3]);
      box(aim.x, this.isKeyboard ? red[2] : OUTLINE);
    }

    // The brush has a stick that can be pulled out like a telescope, so the king reaches every corner.
    drawPole() {
      const { painter, tip } = this;
      const hand = this.handSpot;
      const isRubber = this.tool === 'rubber' && this.phase === 'paint';
      const reach = isRubber ? 4 : 8; // the head is so far from the end of the stick
      const [endX, endY] = [tip.x - reach, tip.y + reach];
      const steps = Math.max(1, Math.round(Math.max(Math.abs(endX - hand.x), Math.abs(endY - hand.y))));
      const spots = [];
      for (let i = -5; i <= steps; i += 1) spots.push([Math.round(hand.x + ((endX - hand.x) * i) / steps), Math.round(hand.y + ((endY - hand.y) * i) / steps)]);
      const thick = Math.round(Math.min(18, steps * 0.4));
      spots.forEach(([x, y], i) => (i < thick ? painter.rect(x - 1, y - 1, 4, 4, OUTLINE) : painter.rect(x, y + 1, 1, 1, OUTLINE))); // the thin half hides little of the picture
      spots.forEach(([x, y], i) => {
        painter.rect(x, y, i < thick ? 2 : 1, i < thick ? 2 : 1, wood[3]);
        if (i < thick) painter.rect(x, y, 1, 1, wood[4]);
      });
      if (steps > 12) painter.rect(spots[thick][0] - 1, spots[thick][1] - 1, 3, 3, gold[3]);
      painter.stamp(isRubber ? this.bread : this.brushHeads[this.tipPaint - 1], tip.x - (isRubber ? 6 : 9), tip.y - (isRubber ? 3 : 2));
    }

    drawKing() {
      const { painter, time } = this;
      const { king } = this.layout;
      const isWalking = this.pan > 0 && this.pan < 1;
      const isStill = wantsLessMotion.matches;
      const isJoyful = this.phase === 'verdict' && this.modelState.hop > 0 && time - this.modelState.hop < 0.5;
      const lift = isStill ? 0 : (isJoyful ? 4 * arch(shareOf(time - this.modelState.hop, 0.1, 0.3)) : 0) + (isWalking ? 1.5 * Math.abs(Math.sin(this.pan * 14)) : 0);
      const sink = isStill ? 0 : 0.4 * Math.sin(time * 2.1) + 0.4;
      const parts = painterKing(this.game.levels.gold, this.pan > 0 ? 1 : this.armStep, time % 4.3 < 0.13 || (isJoyful && !isStill));
      if (!isWalking) drawShadow(painter, king.x, king.y, 12);
      stampPerson(painter, parts, king.x, king.y, { lift, sink, headDrop: sink * 0.6 });
      painter.stamp(PALETTE_BOARD, king.x - SPRITE.footX + PALETTE_HAND[0] - 8, king.y - SPRITE.footY + PALETTE_HAND[1] - 5 - lift + sink);
    }

    // ---- the model and its chair
    drawChair(x) {
      const { painter, model } = this;
      const { chair } = this.layout;
      if (model.id === 'mirror') return;
      const left = chair.x + x;
      if (model.isLow || model.id === 'vase') {
        const stand = model.isLow ? this.stand : this.smallStand;
        drawShadow(painter, left, chair.y, stand.width / 2 + 1);
        painter.stamp(stand, left - stand.width / 2, chair.y - SEAT - 1);
        return;
      }
      drawShadow(painter, left, chair.y, 14);
      painter.stamp(CHAIR.behind, left - 12, chair.y - 35);
      painter.stamp(CHAIR.seat, left - 14, chair.y - 13);
    }

    get seatLift() {
      const { model } = this;
      if (model.id === 'mirror') return 0;
      if (model.isLow || model.id === 'vase') return SEAT - 1;
      return model.look ? 7 : SEAT + 1;
    }

    drawModel(x) {
      const { painter, model, walker } = this;
      const state = this.modelState;
      if (model.id === 'ottilie' && this.pan > 0.5) return; // she sits on the bench by now
      const isStill = wantsLessMotion.matches;
      let lift = 0;
      let [left, y] = [state.x + x, state.y];
      if (state.mode === 'sit') lift = this.seatLift;
      if (state.mode === 'down') {
        const share = shareOf(state.time, 0.06, 0.3);
        lift = this.seatLift * (1 - share) + 5 * arch(share);
        left -= 7 * share;
        y += share;
      }
      if (state.hop !== undefined && !isStill) lift += 3.5 * arch(shareOf(this.time - state.hop, 0, 0.26));
      if (!walker) { this.drawThing(left, y, lift); return; }
      if (state.mode !== 'sit' && state.mode !== 'down') {
        painter.context.save();
        painter.context.translate(x * ROOM_SCALE, 0);
        walker.draw(painter, { bread: 1 }, {});
        painter.context.restore();
        return;
      }
      const isTurned = model.id === 'ottilie' && state.mode === 'sit';
      const sprite = isTurned ? this.behind : personSprite(model.look, { ...walker.pose(), legs: STANDING.legs }, true, 1);
      const motion = walker.motion();
      stampPerson(painter, sprite, left, y, { lift: motion.lift + lift, sink: motion.sink, headDrop: motion.headDrop, headX: isTurned ? 0 : -3 * state.peek });
    }

    // Models without legs.
    drawThing(x, y, lift) {
      const { painter, model } = this;
      const state = this.modelState;
      const clock = wantsLessMotion.matches ? 1 : this.time;
      const isWalking = state.mode === 'walk';
      if (model.id === 'wind') { this.drawWind(x, y - lift, clock); return; }
      const hop = isWalking && !wantsLessMotion.matches ? 4 * arch((state.time % 0.3) / 0.3) : 0;
      if (lift === 0) drawShadow(painter, x, y, 9 - hop * 0.6);
      const layer = { vase: this.vase, moat: this.buckets[[0, 1, 2, 1][Math.floor(clock * 2.2) % 4]], mirror: this.standMirror }[model.id];
      const nod = state.mode === 'stare' && !wantsLessMotion.matches ? Math.round(1.4 * Math.abs(Math.sin(state.time * 5))) : 0;
      painter.stamp(layer, x - layer.width / 2, y - layer.height + 1 - lift - hop - nod);
    }

    // One sees only what the wind has taken along: a scarf and some leaves.
    drawWind(x, y, clock) {
      const { painter } = this;
      for (let i = 0; i < 17; i += 1) {
        const top = y - 17 + 2.4 * Math.sin(clock * 5 - i * 0.55) * (0.3 + i / 17);
        painter.rect(x - 7 + i, top - 1, 1, 5, OUTLINE);
        painter.rect(x - 7 + i, top, 1, 3, i % 5 < 3 ? red[2] : plaster[4]);
      }
      for (let i = 0; i < 6; i += 1) {
        const angle = clock * 2.6 + i * 1.05;
        painter.rect(x + Math.cos(angle) * (9 + i), y - 8 - i * 3.4 + Math.sin(angle) * 3, 2, 1 + (i % 2), [orange[3], leaf[3], gold[3]][i % 3]);
      }
    }

    // ---- the wall with the pictures
    drawWall(x) {
      const { painter } = this;
      painter.stamp(this.wall, x, -CEILING_HEIGHT);
      this.layout.slots.forEach((slot, i) => {
        const left = slot.x + x;
        const picture = studio.gallery[i];
        if (!picture || this.flight?.index === i) {
          painter.stamp(NAIL, left + FRAMED.width / 2 - 1, slot.y + 2);
          return;
        }
        if (!this.pictures.has(i)) this.pictures.set(i, framedLayerOf(picture));
        const touched = this.time - (i === this.chosen ? this.touchedAt ?? -9 : -9);
        const sway = wantsLessMotion.matches ? 0 : Math.sin(touched * 22) * 1.4 * (1 - shareOf(touched, 0, 0.4));
        painter.rect(left + 1, slot.y + 2, FRAMED.width, FRAMED.height, 'rgba(30, 12, 48, .35)');
        painter.stamp(this.pictures.get(i), left + sway, slot.y);
        if (i !== studio.hall) return;
        const jump = wantsLessMotion.matches ? 0 : 5 * arch(shareOf(this.time - (this.crownAt ?? -9), 0, 0.3));
        painter.stamp(CROWN, left + FRAMED.width / 2 - 6, slot.y - 5 - jump);
      });
      if (this.model.id !== 'ottilie' || this.pan > 0.5) {
        const { bench } = this.layout;
        const sway = wantsLessMotion.matches ? 0 : 0.5 + 0.5 * Math.sin(this.time * 1.6);
        stampPerson(painter, this.behind, bench.x + x, bench.y, { lift: 7, headDrop: sway });
      }
    }

    // The picture gets smaller in whole steps on its way.
    drawFlight() {
      const { index, time, from, to } = this.flight;
      if (!this.pictures.has(index)) this.pictures.set(index, framedLayerOf(studio.gallery[index]));
      const share = smooth(shareOf(time, FLIGHT.start, FLIGHT.seconds));
      const size = share < 0.4 ? 3 : (share < 0.8 ? 2 : 1);
      const x = from.x + (to.x - from.x) * share;
      const y = from.y + (to.y - from.y) * share - 10 * arch(share);
      this.painter.stamp(this.pictures.get(index), x + FRAMED.width / 2 - (FRAMED.width * size) / 2, y + FRAMED.height / 2 - (FRAMED.height * size) / 2, ROOM_SCALE * size);
    }
  }
  ROOMS.studio = StudioRoom;
}
