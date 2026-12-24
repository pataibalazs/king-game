// What the admin panel can switch on and off. Every thing belongs to one yes of one guest, so the guest book knows it, and
// nothing of it is saved anywhere else. visit: with which yes the thing comes
const PANEL_LASTING = {
  'In the castle': [
    { guest: 'paloma-daub', visit: 1, title: 'Crooked painting' },
    { guest: 'paloma-daub', visit: 2, title: 'Painting of a sheep' },
    { guest: 'count-valentin-plumeworth', visit: 1, title: 'Mirror' },
    { guest: 'count-valentin-plumeworth', visit: 2, title: 'Second mirror' },
    { guest: 'chancellor-quillby', visit: 1, title: 'Shelf of long laws' },
    { guest: 'chancellor-quillby', visit: 2, title: 'One more law' },
    { guest: 'duchess-wilhelmina-of-highcone', visit: 1, title: 'Door for a hat' },
    { guest: 'duchess-wilhelmina-of-highcone', visit: 2, title: 'Door for a taller hat' },
    { guest: 'sir-cedric-clatterby', visit: 1, title: 'Empty armour' },
    { guest: 'wendel-manyshields', visit: 2, title: 'Rack of shields' },
    { guest: 'hattie-brimble', visit: 2, title: 'Hat for the crown' },
    { guest: 'hattie-brimble', visit: 3, title: 'Another hat every day' },
    { guest: 'granny-purl', visit: 3, title: 'Socks for the guard' },
  ],
  'Who lives there': [
    { guest: 'henny-penny', visit: 1, title: 'Pip the hen' },
    { guest: 'henny-penny', visit: 2, title: 'Two chicks' },
    { guest: 'button', visit: 1, title: 'Small dog' },
    { guest: 'button', visit: 2, title: 'Official dog' },
    { guest: 'duchess-snowpuff', visit: 1, title: 'Cat on a cushion' },
    { guest: 'duchess-snowpuff', visit: 2, title: 'Bed for the cat' },
    { guest: 'gwen-goosegirl', visit: 1, title: 'Sir Honk the goose' },
    { guest: 'gwen-goosegirl', visit: 2, title: 'Medal for Sir Honk' },
    { guest: 'hollis-of-the-hollow-oak', visit: 2, title: 'Rude parrot' },
  ],
  'Outside the windows': [
    { guest: 'orlando-archwright', visit: 1, title: 'Leaning tower' },
    { guest: 'orlando-archwright', visit: 2, title: 'Second tower' },
    { guest: 'fergus-hedgeley', visit: 1, title: 'Potato lion' },
    { guest: 'fergus-hedgeley', visit: 2, title: 'Maze' },
    { guest: 'odo-bigpumpkin', visit: 1, title: 'Huge pumpkin' },
    { guest: 'odo-bigpumpkin', visit: 2, title: 'Pumpkin with a door' },
    { guest: 'lady-lilac', visit: 1, title: 'Festival flags' },
    { guest: 'lady-lilac', visit: 2, title: 'Rose garden' },
    { guest: 'florian-holdstill', visit: 2, title: 'Statue of Florian' },
    { guest: 'azura-of-the-woods', visit: 2, title: 'Young tree' },
    { guest: 'granny-purl', visit: 2, title: 'Scarf for the castle' },
    { guest: 'celeste-farsight', visit: 1, title: 'New star' },
    { guest: 'celeste-farsight', visit: 3, title: 'Bite out of the moon' },
    { guest: 'humphrey-lampwick', visit: 2, title: 'Lantern at night' },
  ],
  'Every morning': [
    { guest: 'dame-tally-coffers', visit: 2, title: 'One gold' },
    { guest: 'linus-hum', visit: 1, title: 'One loaf' },
    { guest: 'filbert-quicktail', visit: 2, title: 'One log' },
    { guest: 'doug-deepwell', visit: 2, title: 'Somebody moves in' },
    { guest: 'fenella-molar', visit: 1, title: 'One gold for the teeth' },
    { guest: 'phoebe-lickwell', visit: 1, title: 'One gold for the stamps' },
    { guest: 'bastian-paddlefoot', visit: 2, title: 'One gold from the ferry' },
    { guest: 'fabian-faraway', visit: 4, title: 'One gold for the post' },
    { guest: 'ruby-plus-four', visit: 2, title: 'One loaf from the garden' },
    { guest: 'the-plop-family', visit: 3, title: 'One loaf after the rain' },
  ],
  'Who comes to the king': [
    { guest: 'tamsin-loudwell', visit: 1, title: 'One more funny guest, one villager less' },
    { guest: 'professor-hoot', visit: 1, title: 'The same, every second day' },
    { guest: 'azura-of-the-woods', visit: 1, title: 'Three animals a week' },
  ],
};

// Places and what stands in the harbour. effect: what the giver's yes opens, see PLACE_CHAPTERS; place: its name on the map
const PANEL_PLACES = [
  { effect: 'pier', place: 'harbour', title: 'Harbour' },
  { effect: 'kitchen', place: 'kitchen', title: 'Kitchen' },
  { effect: 'forest', place: 'forest', title: 'Forest' },
  { effect: 'inn', place: 'inn', title: 'Inn' },
];
const PANEL_HARBOUR = [
  { effect: 'crane', title: 'Crane' },
  { effect: 'lighthouse', title: 'Lighthouse' },
];
const PANEL_UPGRADES = { sails: 'Sails', hold: 'Holds', chest: 'Chest' };
