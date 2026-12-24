// What the people of people-more.js ask for. First the builders: with a yes they open a new place on the map (see
// places.js). Then the others, some with a second chapter. The fields are the same as in stories.js.
// "comesBack": what they say when they ask again, some visitors after a no. So no place can be lost for good.
// "after": the chapter waits for some more answers, so there is time to save up for it.
const BUILDERS = {
  'harbour-plans': {
    who: 'nell', mark: 'hammer', once: true, comesBack: 'A ship just parked in your rose bushes, Your Majesty. May I build that harbour now?', fact: { yes: 'harbour-open' },
    words: 'We have a whole sea, Your Majesty, and not a single pier! May I build a small harbour?',
    thanks: "Ha! It's already half done. Look at the map!", sorry: 'Then the ships must park in the bushes.',
    change: { wood: -6 }, then: { yes: 'harbour-crane' }, news: { yes: 'The kingdom has a harbour! It is on the map now.', no: 'A ship parked in a bush today. The bush is not happy.' },
  },
  'harbour-crane': {
    who: 'nell', mark: 'build', comesBack: 'My sailors carry sacks all day, and now they walk like crabs! May I have the crane now?', fact: { yes: 'harbour-crane' },
    words: 'Sacks are heavy and my sailors are small! May I put a crane on the pier?',
    thanks: 'Every ship will carry half as much again!', sorry: 'Then we carry on carrying.',
    change: { wood: -5, gold: -50 }, after: 10, then: { yes: 'harbour-light' },
    news: { yes: 'A crane lifts sacks at the harbour. And one cat.', no: 'The sailors carry sacks. One of them carries a sailor.' },
  },
  'harbour-light': {
    who: 'barnaby', mark: 'shipbell', comesBack: 'The rock and I met again, Your Majesty. May we put a lighthouse on it now?', fact: { yes: 'harbour-light' },
    words: 'I hit the same rock, Your Majesty. Twice! May we put a lighthouse on it?',
    thanks: 'The ships will fly home now! And miss the rock.', sorry: 'Then I will name the rock after you.',
    change: { wood: -6, gold: -100 }, after: 14, isLast: true, news: { yes: 'A lighthouse shines over the harbour.', no: 'The rock has a name now. It is the name of the king.' },
  },
  'kitchen-door': {
    who: 'basil', mark: 'chest', look: { item: 'bread' }, once: true, comesBack: 'I cook over a candle now, and one egg takes a week! May I open the old kitchen?', fact: { yes: 'kitchen-open' },
    words: 'The old kitchen has been locked since your grandfather burned the soup. May I open it?',
    thanks: 'Bring a basket! The rolls are quick in there.', sorry: 'Then the soup rests in peace.',
    change: { gold: -30 }, news: { yes: 'The old kitchen is warm again. It is on the map now.', no: 'The old kitchen stays locked. The cook has a candle.' },
  },
  'forest-path': {
    who: 'hazel', mark: 'squirrel', look: { item: 'axe' }, once: true, comesBack: 'I was lost in the ferns for two days! A squirrel led me out. May I clear the path now?', fact: { yes: 'forest-open' },
    words: 'The old forest path is lost under the ferns! May I clear it? You may swing the axe, too.',
    thanks: 'Mind the squirrels. They keep score.', sorry: 'Then the ferns have won.',
    change: { bread: -4 }, news: { yes: 'The forest path is open. It is on the map now.', no: 'The ferns have won. They wave when you walk past.' },
  },
  'inn-sign': {
    who: 'rosa', mark: 'bell', once: true, comesBack: 'The mice in the empty house dance until midnight now! May I open an inn there?', fact: { yes: 'inn-open' },
    words: 'An empty house stands by the gate. May I turn it into an inn? Guests often stay for good!',
    thanks: 'The first table is yours, Your Majesty!', sorry: 'Then the mice keep their ballroom.',
    change: { gold: -40 }, news: { yes: 'An inn opened by the gate. It is on the map now.', no: 'The mice danced in the empty house until morning.' },
  },
};

const MORE_CHAPTERS = {
  'scarlet-holes': {
    who: 'scarlet', words: 'About your garden... it has forty-one holes now. May I plant tulips in them?',
    thanks: 'Tulips! My crew will cry. Happy tears!', sorry: 'Then please watch your step.',
    change: { gold: 30, people: 4 }, isLast: true, news: { yes: 'People travel far to see the royal tulips.', no: 'Forty-one holes in the garden. The guard found nine.' },
  },
  'griselda-big': {
    who: 'griselda', mark: 'mill', words: 'A tiny problem. One loaf will not stop growing. It ate the cellar door! May I shrink it?',
    thanks: 'Shrink, crumb, shrink! There. Almost all of it.', sorry: 'As you wish. Everybody, bring a spoon!',
    change: { bread: -6, people: 3 }, changeIfRefused: { bread: 14, people: -4 }, isLast: true,
    news: { yes: 'The giant loaf is a normal loaf again.', no: 'The giant loaf rolled through three houses.' },
  },
  'pippa-fly': {
    who: 'pippa', words: 'The toast machine can fly now! Nobody knows why. May I sell rides on it?',
    thanks: 'Hold on to your crown!', sorry: 'I will tie it to a tree, then.',
    change: { gold: 60, people: 3 }, isLast: true, news: { yes: 'A flying toast machine circled the castle.', no: 'A toast machine sits in a tree and will not come down.' },
  },
  'olaf-knit': {
    who: 'olaf', look: { item: null }, words: 'My warriors learned to knit! We made eighty scarves. May we sell them at your market?',
    thanks: 'Skål! And keep your neck warm.', sorry: 'Eighty scarves. Three necks. Hm.',
    change: { gold: 60 }, isLast: true, news: { yes: 'The fiercest scarves in the world are sold out.', no: 'Three warriors wear eighty scarves. They look very round.' },
  },
  'luna-star': {
    who: 'luna', mark: 'shimmer', words: 'Your crown will not stop! Teapots, spoons and a heap of gold fell out! May I keep half?',
    thanks: 'Half for me, half for you, and a teapot each!', sorry: 'Then it is all yours. The teapots, too.',
    change: { gold: 60, people: 4 }, changeIfRefused: { gold: 120, people: -3 }, isLast: true,
    news: { yes: 'The royal crown is empty again. Almost.', no: 'The king kept the gold, and sixty teapots.' },
  },
  'dugg-tunnel': {
    who: 'dugg', words: 'It was a stork! She sits on a heap of old gold. May I build her a better nest?',
    thanks: 'Clap, clap! That is stork for thank you.', sorry: 'Then she stays, and your soup tastes of smoke.',
    change: { gold: 90, wood: -3 }, isLast: true, news: { yes: 'A stork lives on the royal chimney now.', no: 'A stork sits on the chimney. The soup tastes of smoke.' },
  },
  'petunia-ball': {
    who: 'petunia', mark: 'fanfare', words: 'My parents found me! May we hold the ball here? A fun one, this time?',
    thanks: 'No waltzes! Only hopping!', sorry: 'Then it is back to the slow, slow dances.',
    change: { gold: 30, bread: -3, people: 8 }, isLast: true, news: { yes: 'Two royal families hopped until sunrise.', no: 'A princess waltzes again. Slowly. Very slowly.' },
  },
  'calla-answer': {
    who: 'calla', words: 'All twenty families came! And each brought a cousin. Shall I show them where to build?',
    thanks: 'This way, please! Mind the hen.', sorry: 'They will camp by the river for now.',
    change: { wood: -3, people: 10 }, isLast: true, news: { yes: 'Twenty families and twenty cousins moved in.', no: 'Twenty families camp by the river. It smells of soup.' },
  },
};
Object.assign(CHAPTERS, BUILDERS, MORE_CHAPTERS);

const MORE_EVERYDAY = [
  { who: 'barnaby', words: 'My old ship is more hole than ship now, Your Majesty! Do you want her planks?', thanks: 'Be kind to her. She likes a song at night.', sorry: 'Then she will be a very big flower pot.', change: { wood: 14 } },
  { who: 'scarlet', words: 'I buried a treasure in your garden by mistake. May I dig it up? We share!', thanks: 'X marks the spot! One of these spots.', sorry: "Then I'll remember it fondly.", change: { gold: 60 }, then: { yes: 'scarlet-holes' }, news: { yes: 'A pirate digs in the royal garden. X marks every spot.', no: 'There is a treasure in the garden. Nobody knows where.' } },
  { who: 'plum', words: 'I baked you a cake, dear. You look so thin! Will you have a slice? Or all of it?', thanks: 'Eat, eat! There is another one outside.', sorry: 'I will just leave it on your chair, dear.', givesItem: true, change: { bread: 6 } },
  { who: 'bruno', words: 'I lift trees to stay strong, Your Majesty, and now I have too many! May I leave them here?', thanks: 'Hup! Where do you want the oak?', sorry: 'Then I will carry them home. And back. And home.', change: { wood: 14, bread: -3 } },
  { who: 'zahir', words: 'Cinnamon, pepper and one secret I cannot sell! Will you trade for a few loaves?', thanks: 'Sneeze twice for good luck!', sorry: 'Your soup will never know what it missed.', change: { bread: -7, gold: 60 } },
  { who: 'olaf', words: 'We came to raid you, but you have such nice curtains. May we stay for dinner instead?', thanks: 'Boots off, men! We are guests!', sorry: 'Then we will go and raid a bakery.', change: { bread: -8, people: 5 }, changeIfRefused: { bread: -3 }, then: { yes: 'olaf-knit' }, news: { yes: 'Twenty warriors came for dinner. They did the dishes.', no: 'The warriors took three loaves and said sorry.' } },
  { who: 'edgar', words: 'I seek a quest, Your Majesty! If there is no dragon, shall I bring you some firewood?', thanks: 'For honour! And for warm toes!', sorry: 'I shall polish my sword. Again.', change: { wood: 14 } },
  { who: 'griselda', words: 'My potion makes bread grow twice as big! Shall I pour one drop into your cellar?', thanks: 'One drop. Oops. Well, two.', sorry: 'Small bread, small dreams.', change: { bread: 8 }, then: { yes: 'griselda-big' }, news: { yes: 'Two drops fell into the bread. It is growing.', no: 'The bread stays small. The witch sighs at it.' } },
  { who: 'luna', words: 'I can pull a rabbit out of any hat, Your Majesty! May I try it with your crown?', thanks: 'Abra... oh. That is a teapot. Nearly!', sorry: 'Then the rabbit stays in. She is cross now.', change: { gold: -10, people: 3 }, then: { yes: 'luna-star' }, news: { yes: 'The king has a teapot in his crown. He drinks from it.', no: 'A rabbit lives in a hat and is cross with the king.' } },
  { who: 'gaston', words: 'I made snow sweet, Your Majesty! I call it ice cream. May I keep it in your cold cellar?', thanks: 'Please do not lick the door.', sorry: 'It is crying! Oh. No, it is melting.', change: { gold: 30, people: 2 } },
  { who: 'calla', words: 'A letter! Twenty families ask if your kingdom is as kind as people say. Shall I say yes?', thanks: 'I will run all the way back!', sorry: 'I will write that you were busy.', givesItem: true, change: { bread: -4, people: 5 }, then: { yes: 'calla-answer' }, news: { yes: 'A letter is on its way to twenty families. It says yes.', no: 'Twenty families got a letter. The king was busy.' } },
  { who: 'rosa', words: 'A guest paid me with a whole cart of pies! Will you help me eat them, Your Majesty?', thanks: 'Start with the wobbly one. Quick!', sorry: 'Then it is pie for breakfast. And for lunch.', change: { bread: 7 } },
  { who: 'dugg', words: 'Something shiny is stuck in your chimney! May I climb up and have a look?', thanks: 'Close your eyes! Here comes the soot!', sorry: 'Then it can go on tickling the smoke.', change: { bread: -3 }, then: { yes: 'dugg-tunnel' }, news: { yes: 'A sweep climbed up the chimney. Somebody went clap.', no: 'Something shiny still tickles the smoke.' } },
  { who: 'pippa', words: 'I invented a machine that butters toast from across the room! May I test it here?', thanks: 'Duck, Your Majesty!', sorry: 'Science will wait. The toast will not.', change: { gold: -30, bread: 4 }, then: { yes: 'pippa-fly' }, news: { yes: 'Butter flew through the hall. Some of it hit the toast.', no: 'The toast is cold and dry. Science has to wait.' } },
  { who: 'petunia', words: 'I ran away from a very boring ball! May I hide in your garden? I can pay.', thanks: 'You never saw me. I am a rose bush.', sorry: 'Then I must dance with Duke Mumble...', change: { gold: 50 }, then: { yes: 'petunia-ball' }, news: { yes: 'A rose bush in the garden paid to be there.', no: 'A princess must dance with Duke Mumble. He steps on toes.' } },
  { who: 'nemo', words: 'Fish jump into my boat before I even say good morning! Would you take a barrel?', thanks: 'Still fresh! That one winked at you.', sorry: 'Back into the sea, my friends!', givesItem: true, change: { bread: 7 } },
  { who: 'amara', words: 'The whole village has the hiccups, Your Majesty! May I go around and scare everybody?', thanks: 'BOO! You see? It works.', sorry: 'Then it will be a jumpy... hic... winter.', change: { gold: -10, people: 4 } },
  { who: 'felix', words: 'My cats caught every mouse in your castle! Will you pay them? They prefer silver.', thanks: 'They bow to you. This is rare.', sorry: 'Then the mice shall have a party.', change: { gold: -20, bread: 6 } },
  { who: 'oswin', words: 'The royal library has one book, and it is about ducks. May I buy a few more?', thanks: 'Splendid! Something about geese, perhaps.', sorry: 'I do know a lot about ducks now.', change: { gold: -40, people: 5 } },
];

// ---- villagers: nobody has met them before. Name, face and clothes are put together by chance, the job brings the request.
// Nobody in the cast folder has one of these jobs or first names.
const VILLAGER_REQUESTS = [
  { job: 'Cobbler', item: 'boot', words: 'Your guards walk on tiptoe, there are holes in their boots! Shall I mend them?', thanks: 'Soon they will stomp again!', sorry: 'Tippy-toe it is.', change: { gold: -20, people: 3 } },
  { job: 'Traveller', item: 'stick', words: 'My family has walked for nine days. Is there a place for us here?', thanks: 'We are home! You can climb down now, Grandpa.', sorry: 'Then it will be ten days.', change: { people: 4, bread: -3 } },
  { job: 'Woodcarver', item: 'axe', words: 'I carve little wooden kings. They sell so well! May I have a few logs?', thanks: 'I will make the nose a bit smaller.', sorry: 'Then I will carve soap.', change: { wood: -4, gold: 40 } },
  { job: 'Barrel Maker', item: 'barrel', words: 'My barrels are so good that people live in them! May I have wood for more?', thanks: 'With windows this time!', sorry: 'Then the twins must share one.', change: { wood: -4, people: 4 } },
  { job: 'Fiddler', item: 'lute', words: 'My fiddle makes cows dance. May I play at your market on Sunday?', thanks: 'Hide the milk buckets!', sorry: 'The cows had already practised.', change: { gold: -10, people: 3 } },
  { job: 'Raft Captain', item: 'stick', words: 'I floated down the river on a pile of good logs. Do you want to buy them?', thanks: 'Careful, they are still a bit wet.', sorry: 'Then I float on.', change: { wood: 12, gold: -20 } },
  { job: 'Candle Maker', item: 'lantern', words: 'It is so dark in the lanes at night! May I sell my candles by the gate?', thanks: 'Bright times ahead!', sorry: 'Then mind your toes at night.', change: { gold: 30 } },
  { job: 'Weaver', item: 'carpet', words: 'My carpet is so long that it goes down the hill! May I build a bigger loom in your hall?', thanks: 'Lift your feet, please!', sorry: 'Then I will sell it by the mile.', change: { wood: -3, gold: 50 } },
  { job: 'Goatherd', item: 'stick', words: 'My goats are on your roof, and they like it up there! May I climb up with a carrot?', thanks: 'Got them! The milk is for you.', sorry: 'Then you have a goat roof now.', change: { bread: 5 } },
  { job: 'Pie Maker', item: 'cake', words: 'My pies are the best, but nine thousand ants follow me. May I bake in the castle?', thanks: 'Welcome, ants! I mean: thank you.', sorry: 'Come along, all nine thousand of you.', change: { bread: 8, people: -2 } },
  { job: 'Potter', item: 'pot', words: 'My pots are so round that they roll to the market without me! May I sell them here?', thanks: 'Catch that one! And that one!', sorry: 'Now they must roll home. Uphill.', change: { gold: 30 } },
  { job: 'Beaver Keeper', item: 'beaver', words: 'My beavers cut more wood than I can stack! Will you take some before they build a dam?', thanks: 'They want no money. Only applause.', sorry: 'Then say hello to your new lake.', change: { wood: 12 } },
  { job: 'Clockmaker', item: 'clock', words: 'My clock runs backwards, so it is always last week! Will you buy it for the hall?', thanks: 'Happy last Tuesday!', sorry: 'Then I will ask you again yesterday.', givesItem: true, change: { gold: -30, people: 3 } },
  { job: 'Sheep Barber', item: 'sack', words: 'I gave the sheep a haircut, and now they are cold! May I sell the wool and buy them coats?', thanks: 'Nice warm coats, made of... oh. Wool.', sorry: 'Then they must run around a lot.', change: { gold: 30 } },
  { job: 'Ladder Maker', item: 'ladder', words: 'I made the longest ladder in the world, and it got stuck in my door! Do you want the wood?', thanks: 'Step by step, it is all yours.', sorry: 'Then I will need a longer door.', change: { wood: 12 } },
];

const WOMEN = {
  names: ['Alba', 'Betty', 'Clara', 'Dora', 'Edda', 'Flora', 'Gerda', 'Ida', 'Ines', 'Kira', 'Lotte', 'Mabel', 'Nadia', 'Nora', 'Olive', 'Pearl', 'Rhea', 'Sana', 'Suri', 'Una', 'Vera', 'Wanda', 'Yara'],
  voices: ['henny', 'poppy', 'marla', 'hazel', 'mira', 'tilda'],
  hats: [undefined, undefined, 'straw', 'scarf', 'scarf', 'wreath', 'bun', 'bandana', 'beret'],
};
const MEN = {
  names: ['Anton', 'Cody', 'Elmo', 'Hugo', 'Ivo', 'Jasper', 'Klaus', 'Lars', 'Leo', 'Magnus', 'Marek', 'Milo', 'Nils', 'Pim', 'Quentin', 'Ralf', 'Silas', 'Sven', 'Theo', 'Ulf', 'Vito', 'Zeno'],
  voices: ['ben', 'gus', 'woody', 'basil'],
  hats: [undefined, undefined, 'straw', 'cap', 'beret', 'bandana', 'oilskin'],
};
const VILLAGER_SKINS = [
  { skin: undefined, hair: ['brown', 'black', 'orange', 'gold', 'white', 'red'] },
  { skin: 'tan', hair: ['brown', 'black', 'black', 'gold'] },
  { skin: 'umber', hair: ['black', 'black', 'brown'] },
  { skin: 'ebony', hair: ['black', 'black', 'white'] },
];
const VILLAGER_CLOTHES = {
  top: ['green', 'orange', 'purple', 'red', 'blue', 'gold', 'teal', 'rose', 'leaf'],
  legs: ['brown', 'black', 'blue', 'stone'],
  hat: ['red', 'blue', 'green', 'purple', 'teal', 'rose', 'white'],
};
const oneOf = (list) => list[Math.floor(Math.random() * list.length)];
const isLike = (look) => ({ look: other }) => look.top === other.top && (look.hat || null) === (other.hat || null);

// Clothes that nobody with a name wears.
function villagerLook(isWoman, item) {
  const { skin, hair } = oneOf(VILLAGER_SKINS);
  const top = oneOf(VILLAGER_CLOTHES.top);
  const hatColor = oneOf(VILLAGER_CLOTHES.hat.filter((color) => color !== top));
  const look = {
    skin, hair: oneOf(hair), top, legs: oneOf(VILLAGER_CLOTHES.legs), hat: oneOf((isWoman ? WOMEN : MEN).hats), scarf: hatColor, capColor: hatColor,
    skirt: isWoman && Math.random() < 0.75, apron: Math.random() < 0.25, item,
  };
  const face = Math.random();
  if (!isWoman && face < 0.35) look.beard = look.hair;
  else if (!isWoman && face < 0.5) look.face = 'moustache';
  else if (face > 0.85) look.face = 'glasses';
  return [...REQUESTS, ...Object.values(NEW_PEOPLE)].some(isLike(look)) ? villagerLook(isWoman, item) : look;
}

// "present" are the names of those who are in the hall.
function newVillager({ job, item, ...request }, present) {
  const isWoman = Math.random() < 0.5;
  const { names, voices } = isWoman ? WOMEN : MEN;
  const free = names.filter((name) => !present.some((other) => other.startsWith(name)));
  return {
    ...request, id: 'villager', name: `${oneOf(free)} the ${job}`, voice: oneOf(voices), tone: Math.round(randomBetween(-2, 3)), look: villagerLook(isWoman, item),
  };
}
