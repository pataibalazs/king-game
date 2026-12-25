// How guests who say no number (PRICE_TALK in src/quests/roles.js) tell how much they take. Every hint belongs to one good and one size.
// Coins are little gold, a purse or a bag is a good deal, a chest or a heap is much, and more than a chest is a fortune.
const SIZES = { // the most that still belongs to a size
  gold: { small: 40, middle: 99, big: 249, huge: Infinity },
  bread: { small: 9, middle: 19, big: Infinity },
  wood: { small: 9, middle: 19, big: Infinity },
};

const PRICE_HINTS = {
  gold: {
    small: [
      'a few coins', 'wheels need coins', 'a small purse', 'a handful of gold', 'a little gold', 'some gold', 'a purse of gold', 'a purse for',
      'less than a good horse', 'costs the same', 'the lemon was not free', 'a few... zzz... coins', 'a few small coins', 'a few shiny coins', 'a few muddy coins', 'a handful of coins', 'a handful... zzz... of coins',
      'a hat full of coins', 'a sleeve of coins', 'a pocketful of coins', 'a jar of coins', 'a bowl of coins', 'a small bag of coins', 'a beakful of coins',
      'a few beakfuls of coins', 'a pawful of coins', 'a clawful of coins', 'a cheekful of coins', 'a mouthful of coins', 'a pinch of gold', 'a drop of gold',
      'a little of your gold', 'gold not worth mentioning', 'a little wool money', 'small change', 'only pennies', 'a mere trifle', 'the price of a supper', 'a small tip',
      'a small fee', 'a small wage', 'a modest wage', 'it is a small foot', 'cost as little as he weighs', 'costs hardly anything', 'not much more', 'not expensive',
      'costs... zzz... not much', 'not dear', 'next to nothing', 'costs very little', 'costs... very... little', 'it costs little', 'cost only a little',
      'asks for little', 'is cheap', 'very cheap', 'surprisingly cheap', 'a cheap one', 'a cheap rug', 'very small prices', 'a simple lantern', 'a thin book',
      'a spoon of honey',
    ],
    middle: [
      'a full purse', 'a fine full purse', 'not cheap', 'a whole purse', 'a heavy purse', 'a good purse', 'a fat purse', 'a bulging purse', 'a purse as full as my hair', 'a proper purse of gold',
      'a bag of gold', 'a good bag of gold',
    ],
    big: [
      'a chest of gold', 'more than the cow', 'a small chest of gold', 'a whole chest of gold', 'a full chest of gold', 'a great heap of gold', 'more gold than i can carry', 'cost a fortune',
      'terribly expensive', 'a price that makes kings cry',
    ],
    huge: ['empties a royal treasury', 'a wagon full of gold', 'chests and chests of gold'],
  },
  bread: {
    small: [
      'some bread', 'a little bread', 'a spoonful', 'one slice', 'a plate of everything', 'a pot of soup', 'a few seeds', 'eats like a bird', 'a few bowls',
      'the second one may be small', 'a snack', 'a whole ham', 'a small sausage', 'half a cake', 'a bit hungrier', 'a few apples', 'an apple or two', 'for a few more',
      'a small corner', 'small bites', 'a light supper',
    ],
    middle: ['a basket of bread', 'a big basket of bread', 'a sack of bread'],
    big: ['a cartload of bread'],
  },
  wood: {
    small: [
      'a little wood', 'a little firewood', 'a few sticks', 'a few planks', 'a few boards', 'some boards', 'a small bench', 'a small bed', 'a small wooden floor',
      'a small wooden bucket', 'a slightly warmer henhouse', 'a very small stall', 'a little gate', 'in cat size', 'a very low one',
    ],
    middle: ['a cart of wood', 'a cartload of wood', 'a pile of wood', 'a stack of wood', 'a good load of wood'],
    big: [],
  },
};

function sizeOf(good, amount) {
  const sizes = Object.entries(SIZES[good]);
  const [size] = sizes.find(([, most]) => amount <= most);
  return size;
}

// The hints for one good in a request: { hint, size }.
function hintsIn(words, good) {
  const text = words.toLowerCase();
  const sizes = Object.entries(PRICE_HINTS[good]);
  const all = sizes.flatMap(([size, hints]) => hints.map((hint) => ({ hint, size })));
  return all.filter(({ hint }) => text.includes(hint));
}

module.exports = { SIZES, PRICE_HINTS, sizeOf, hintsIn };
