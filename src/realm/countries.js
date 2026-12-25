// The six countries around ours, and what each of them can be good at. Only tables: nothing here needs the page.
//
// Their rulers are the six of the Round Table (TABLE_RULERS in court/rank.js), so the map, the letters and the table speak about the
// same people. What is another one in every kingdom (where a country lies, how strong it is and what it is good at) comes from the
// seed of the map, see map-maker.js.
//   was      what the place was before the end of the world
//   land     how the ground looks there; one day also the ground under a battle
//   colors   dark, middle, light: the edge of the country on the map, its flag and its messengers
//   fits     what it can be good at. The seed takes one of them, and no two countries get the same
//   grudge   whom it does not like. Whoever makes an alliance with one of them hears of the other one
const OUR_COUNTRY = 'ours';
const COUNTRIES = {
  hills: { title: 'The Hills', short: 'Hills', ruler: 'King Duncan', was: 'It was a golf club.', land: 'hill', colors: [PALETTE.green[1], PALETTE.green[2], PALETTE.green[4]], fits: ['long-bows', 'good-roads', 'marching-songs', 'thick-walls'], grudge: 'woods' },
  isle: { title: 'The Isle', short: 'Isle', ruler: 'Queen Soraya', was: 'A ship that missed the harbour.', land: 'coast', colors: ['#8e2f5c', '#e0679a', '#ffb3cf'], fits: ['fast-ships', 'good-roads', 'good-healers'], grudge: 'dunes' },
  snow: { title: 'The Snow', short: 'Snow', ruler: 'King Hugo', was: 'It was a ski hotel.', land: 'snow', colors: [PALETTE.blue[1], PALETTE.blue[2], PALETTE.blue[4]], fits: ['thick-walls', 'long-spears', 'marching-songs'], grudge: 'isle' },
  marsh: { title: 'The Marsh', short: 'Marsh', ruler: 'Queen Sybil', was: 'It was a bath with warm mud.', land: 'marsh', colors: [PALETTE.purple[1], PALETTE.purple[2], PALETTE.purple[4]], fits: ['quiet-scouts', 'good-healers', 'cool-heads'], grudge: 'dunes' },
  woods: { title: 'The Woods', short: 'Woods', ruler: 'King Alder', was: 'He sits on a tree, against a road.', land: 'forest', colors: [PALETTE.brown[1], PALETTE.brown[3], PALETTE.orange[4]], fits: ['long-bows', 'quiet-scouts', 'cool-heads'], grudge: 'hills' },
  dunes: { title: 'The Dunes', short: 'Dunes', ruler: 'Queen Amara', was: 'A film. Nobody has said CUT.', land: 'sand', colors: [PALETTE.gold[0], PALETTE.gold[2], PALETTE.gold[4]], fits: ['heavy-horses', 'full-barns', 'master-smiths', 'good-roads'], grudge: 'isle' },
};
const COUNTRY_IDS = Object.keys(COUNTRIES);

// What a country is good at. "effect" is for the systems that read it: a battle against this country, or with it at our side.
//   isOn: 'now'     the game uses it already, see relations.js and life/neighbours.js
//         'battle'  only counts in a battle, see war.js and battle/rules.js
const COUNTRY_PERKS = {
  'good-roads': { title: 'Good roads', about: 'A cart arrives on the day that was promised.', isOn: 'now', effect: { trade: 1.3 } },
  'fast-ships': { title: 'Fast ships', about: 'The wind has to run after them.', isOn: 'now', effect: { shipGold: 1.1, arrivesEarlier: 1 } },
  'full-barns': { title: 'Full barns', about: 'They still eat the harvest of three years ago.', isOn: 'now', effect: { supper: 0.9, upkeep: 0.7 } },
  'cool-heads': { title: 'Cool heads', about: 'They count to a hundred before they shout.', isOn: 'now', effect: { anger: 0.75 } },
  'long-bows': { title: 'Long bows', about: 'They hit an apple from two hills away.', isOn: 'battle', effect: { unit: 'archer', attack: 1, range: 1 } },
  'heavy-horses': { title: 'Heavy horses', about: 'Their riders do not stop for a fence.', isOn: 'battle', effect: { unit: 'rider', attack: 1, moves: 1 } },
  'long-spears': { title: 'Long spears', about: 'Horses do not like them. Nobody has asked the horses.', isOn: 'battle', effect: { unit: 'spear', againstRiders: 2 } },
  'thick-walls': { title: 'Thick walls', about: 'Nobody has ever looked over them.', isOn: 'battle', effect: { defenceAtHome: 2 } },
  'good-healers': { title: 'Good healers', about: 'Every second wounded man walks home again.', isOn: 'battle', effect: { saved: 0.5 } },
  'quiet-scouts': { title: 'Quiet scouts', about: 'They know what you had for breakfast.', isOn: 'battle', effect: { seesTheirPlaces: true } },
  'master-smiths': { title: 'Master smiths', about: 'Their swords are sharper than their knights.', isOn: 'battle', effect: { equipment: 1 } },
  'marching-songs': { title: 'Marching songs', about: 'A sad army cannot sing so loudly.', isOn: 'battle', effect: { morale: 15 } },
};

// How strong an army is, in words. The number goes from 30 to 80.
const ARMY_WORDS = [{ from: 68, word: 'A huge army' }, { from: 54, word: 'A strong army' }, { from: 42, word: 'A fair army' }, { from: 0, word: 'A small army' }];
const armyWord = (strength) => ARMY_WORDS.find(({ from }) => strength >= from).word;
