// What stands in the town, what it costs and what it brings, and who comes to build it. Everything begins as a ruin (level 0).
// The first level comes from somebody who asks for it in the hall, the next two from the king himself, who taps on the house.
// Every season brings its harvest, see town.js. How it all looks is in drawings.js and ground.js.
//
// price, brings: for the levels 1 to 3, written for a hamlet; they grow with the kingdom like every answer in the hall.
// safe: of a hundred thieves and wolves so many turn round at the wall. cheaper: percent less for everything that is built.
// looks: what stands there on the levels 0 to 3. burns: which nights can take a level away, see harmedBy() in town.js.
const TOWN_TOP_LEVEL = 3;
const TOWN_BUILDINGS = {
  market: {
    title: 'Market', price: [{ gold: 30, wood: 6 }, { gold: 80, wood: 18 }, { gold: 180, wood: 40 }], brings: [{ gold: 20 }, { gold: 45 }, { gold: 90 }],
    looks: ['One crate, and it is upside down.', 'Two tables around the old well.', 'Four stalls. You can buy a spoon here, or nine.', 'Six stalls and a golden fountain. The spoons are silver.'],
    harm: 'The stalls of the market are gone, too.', harmedBy: ['fire', 'storm', 'flood'],
  },
  woodcutter: {
    title: 'Woodcutter', price: [{ gold: 20 }, { gold: 60, wood: 8 }, { gold: 140, wood: 20 }], brings: [{ wood: 8 }, { wood: 16 }, { wood: 30 }],
    looks: ['Eleven stumps and one rotten log.', 'A tent and an axe. Mind the left side.', 'A sawmill. It hums, and so does Hazel.', 'A big sawmill. Every log here has a number.'],
    harm: 'The sawmill burned, too.', harmedBy: ['fire'],
  },
  windmill: {
    title: 'Windmill', price: [{ gold: 30, wood: 8 }, { gold: 70, wood: 20 }, { gold: 160, wood: 40 }], brings: [{ bread: 8 }, { bread: 16 }, { bread: 30 }],
    looks: ['No head, no arms. It looks surprised.', 'A small wooden mill. It squeaks.', 'A mill on a stone foot. The squeak is deeper now.', 'A white mill with a blue hat. It does not squeak. Tilda misses it.'],
    harm: 'The windmill lost its arms, too.', harmedBy: ['storm', 'mill'],
  },
  bakery: {
    title: 'Bakery', price: [{ gold: 30, wood: 6 }, { gold: 70, wood: 16 }, { gold: 150, wood: 36 }], brings: [{ bread: 11, wood: -2 }, { bread: 22, wood: -4 }, { bread: 40, wood: -7 }],
    looks: ['The chimney still works. Nothing else does.', 'One oven under a straw roof.', 'A real bakery. The queue begins at four.', 'Two ovens and sweet rolls. The queue begins yesterday.'],
    harm: 'The bakery burned, too.', harmedBy: ['fire'], shut: 'The bakery has no wood for its oven.',
  },
  smithy: {
    title: 'Smithy', price: [{ gold: 40, wood: 6 }, { gold: 100, wood: 16 }, { gold: 220, wood: 36 }], brings: [{ gold: 26, wood: -3 }, { gold: 54, wood: -6 }, { gold: 110, wood: -11 }],
    looks: ['An anvil in the weeds. Nobody could lift it.', 'A fire, an anvil and Bruna.', 'A stone forge. Swords hang on the wall, and one pan.', 'Two forges. They are never cold, and never quiet.'],
    harm: 'The smithy burned, too.', harmedBy: ['fire'], shut: 'The smithy has no wood for its fire.',
  },
  tavern: {
    title: 'Tavern', price: [{ gold: 35, wood: 10 }, { gold: 85, wood: 24 }, { gold: 190, wood: 50 }], brings: [{ gold: 14, mood: 3, bread: -3 }, { gold: 32, mood: 5, bread: -6 }, { gold: 65, mood: 8, bread: -12 }],
    looks: ['No roof, no door, no beer.', 'A hut with one barrel. It is enough.', 'A house with rooms. Some guests have forgotten which one.', 'Four floors. The beer has to climb, so they drink downstairs.'],
    harm: 'The tavern burned, too. They saved the barrel first.', harmedBy: ['fire'], shut: 'The tavern has no bread for its guests.',
  },
  houses: {
    title: 'Houses', price: [{ gold: 30, wood: 10 }, { gold: 70, wood: 26 }, { gold: 160, wood: 55 }], brings: [{ people: 3 }, { people: 6 }, { people: 11 }],
    looks: ['Five houses, and nobody lives there.', 'Straw roofs. The hen of Nook has the best one.', 'Tiled roofs. The neighbours have begun to compare them.', 'Two floors and flowers in the windows. Red ones. There was a vote.'],
    harm: 'Some of the houses burned, too.', harmedBy: ['fire', 'chimneys', 'flood'],
  },
  chapel: {
    title: 'Chapel', price: [{ gold: 30, wood: 10 }, { gold: 70, wood: 24 }, { gold: 160, wood: 50 }], brings: [{ mood: 4 }, { mood: 7 }, { mood: 11 }],
    looks: ['No roof. Heaven looks straight in.', 'Boards, a straw roof and a pot that rings.', 'A stone chapel. The bell is a bell now.', 'A blue roof and a round window. The pot is in the cellar, just in case.'],
    harm: 'The chapel lost its roof, too.', harmedBy: ['storm', 'bell'],
  },
  stonemason: {
    title: 'Stonemason', price: [{ gold: 40, wood: 4 }, { gold: 90, wood: 12 }, { gold: 190, wood: 30 }], brings: [{ cheaper: 10 }, { cheaper: 20 }, { cheaper: 30 }],
    looks: ['A whole cliff, and nobody hits it.', 'A pickaxe and a few square stones.', 'A crane. Ulrika says it is for the stones.', 'A crane and a statue. The nose is finished.'],
  },
  stable: {
    title: 'Stable', price: [{ gold: 30, wood: 8 }, { gold: 70, wood: 20 }, { gold: 150, wood: 42 }], brings: [{ gold: 13 }, { gold: 28 }, { gold: 58 }],
    looks: ['Four posts and a memory of hay.', 'A fence and new hay. The horses are thinking about it.', 'A stable with horses in it. The post is on time now.', 'A big stable. One horse is white, and he knows it.'],
    harm: 'The stable burned, too. All the horses are out.', harmedBy: ['fire', 'storm'],
  },
  barracks: {
    title: 'Barracks', price: [{ gold: 45, wood: 8 }, { gold: 110, wood: 22 }, { gold: 240, wood: 48 }], brings: [{ gold: -8, safe: 12 }, { gold: -16, safe: 24 }, { gold: -32, safe: 36 }],
    looks: ['An empty yard. The fence has given up.', 'One tent, and one straw man who has never lost.', 'A house with red flags. The straw man has a brother.', 'A small fortress. The straw men are afraid now.'],
    shut: 'The soldiers were not paid. They sleep late.',
  },
  wall: {
    title: 'Town wall', price: [{ gold: 40, wood: 14 }, { gold: 120, wood: 32 }, { gold: 260, wood: 60 }], brings: [{ safe: 16 }, { safe: 32 }, { safe: 48 }],
    looks: ['Two big holes. The sheep use one of them.', 'Sharp logs in both holes. The sheep are cross.', 'Stone, all the way round. Even behind.', 'Red roofs and golden crosses. Thieves come only to look.'],
    harm: 'A piece of the town wall fell down, too.', harmedBy: ['flood', 'troll'],
  },
};

// Who comes and wants to build. The first in the list who can come comes first. words, again: the question, and the question after
// a no. What they say before it, and what a no does, is in court/words/town.js.
const TOWN_BUILDERS = [
  {
    builds: 'woodcutter', who: 'hazel', mark: 'squirrel',
    words: 'I want to cut trees by the old bus stop, every day. You buy the axes, and I bring the wood. Deal?', again: 'The bus stop is full of squirrels now. You buy the axes, and I bring the wood. Deal?',
    thanks: 'Good. Stay away from my left side.', sorry: 'Then burn your chairs in winter.', news: 'Hazel put up a tent by the trees. You can hear her axe.',
  },
  {
    builds: 'market', who: 'marla', mark: 'purseclink',
    words: 'I need tables! Then I sell to everybody from the hills, and you get your part! Do you buy the tables?', again: 'I turned the trolley over! Now it is a shop! It looks lonely! Do you buy me the tables?',
    thanks: 'You have a nose for business! They all said you had none!', sorry: 'King Duncan has two trolleys! I will visit him!', news: 'Marla put tables on the square. She sold the first table at once.',
  },
  {
    builds: 'windmill', who: 'tilda', mark: 'mill', after: 'first-bread',
    words: 'Rufus has wheat now, and I can make flour. You pay for wood and nails. May I repair the mill?', again: 'Your mill cannot even wave at me. You pay for wood and nails. May I repair it?',
    thanks: 'It turns by autumn. It squeaks by spring.', sorry: 'Then I grind for the neighbours. They pay in cake.', news: 'The old mill in the town has arms again. It waved at everybody.',
  },
  {
    builds: 'houses', who: 'osmund-threeroof',
    words: 'We put roofs on your empty houses, and you pay for the straw. May we move in?', again: 'It rains into our bus. We put roofs on your empty houses, and you pay for the straw. May we move in?',
    thanks: 'The hen wants the one with the view.', sorry: 'Then we push the bus on. Slowly. In case you call.', news: 'Smoke comes out of the old houses. People from Nook have put roofs on them.',
  },
  {
    builds: 'wall', who: 'holt', mark: 'hammer',
    words: 'I close both holes in the wall, and everybody has to come past me. Do you give me the logs?', again: 'Somebody came through the second hole, sire. He took my sandwich. Do you give me the logs now?',
    thanks: 'The sheep will be cross, sire.', sorry: 'Then I stand in one of them, sire. That leaves one.', news: 'Holt closed the holes in the wall. The sheep stood there and looked at her.',
  },
  {
    builds: 'barracks', who: 'sir-cedric-clatterby', mark: 'armour',
    words: 'My recruits need a field where nobody watches. You pay for the tents and the soup. May we have one?', again: 'The straw man won again. He is very proud now. May we have our own field? You pay for the tents.',
    thanks: 'Left foot first, everybody! The other left!', sorry: 'Then we go on losing in the street.', news: 'Recruits live at the old barracks. They all march in one direction, mostly.',
  },
  {
    builds: 'bakery', who: 'basil', after: 'first-bread',
    words: 'I want to bake in the old bakery! EVERY DAY! You pay for the oven! May I?', again: 'MY HEAD IS BLACK AGAIN! The chimney still works! You pay for the oven, and I bake! May I?',
    thanks: 'THE FIRST ONE IS FOR YOU! The second one will be good!', sorry: 'THEN I GO AND WASH MY HEAD!', news: 'Rufus lit the oven in the old ruin. The whole street smells of bread.',
  },
  {
    builds: 'smithy', who: 'bruna-the-blacksmith',
    words: 'Buy me a hammer and some coal! Then I open the smithy, and everybody pays me! Yes?', again: 'I visit the anvil every morning! We talk! You buy the coal, and I open the smithy! Yes?',
    thanks: 'HA! Bring me your broken things! ALL of them!', sorry: 'Then it stays in the weeds! Lift it yourself!', news: 'There is a fire in the old smithy. Bruna hits things all day, and people pay her for it.',
  },
  {
    builds: 'tavern', who: 'hopkin-barleybrew',
    words: 'Give me the house without a roof. I bring the barrel, and you buy the benches. Yes?', again: 'They stand in the rain now. One holds an empty mug. I bring the barrel, and you buy the benches. Yes?',
    thanks: 'Your chair is the one by the stove.', sorry: 'They are still standing there, you know.', news: 'Hopkin opened a tavern. People sit now. Some of them lie.',
  },
  {
    builds: 'stonemason', who: 'ulrika', mark: 'hammer',
    words: 'I want to hit your cliff. You buy the pickaxe. Then stones get cheap for everybody. Yes?', again: 'I hit the cliff with a spoon, and a piece came off! Buy me a pickaxe, and stones get cheap. Yes?',
    thanks: 'Cover your ears.', sorry: 'The cliff and I are both sad. The cliff shows it less.', news: 'Ulrika hits the cliff all day. Building is cheaper now.',
  },
  {
    builds: 'chapel', who: 'sister-philippa', mark: 'bell',
    words: 'May we repair the old chapel? You give the boards, and we do the singing.', again: 'A duck lives in our chapel now. She likes the water. Do you give us boards for a roof?',
    thanks: 'We will ring for you. Not before seven.', sorry: 'Then we pray with umbrellas.', news: 'The chapel has a roof again. The bell is only a pot, but it tries.',
  },
  {
    builds: 'stable', who: 'calla', mark: 'gallop',
    words: 'May we have the old stable? You buy the hay. Then we carry letters for the merchants, and they pay you.', again: 'We slept in the ditch again. There is a frog who knows my name. May we have the stable? You buy the hay.',
    thanks: 'He nodded! He never nods.', sorry: 'I will tell him. He will not take it well.', news: 'The old stable has hay again. Calla sleeps at the front, the horse at the back.',
  },
];
