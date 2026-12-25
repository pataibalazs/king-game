'use strict';
// The king's name in history: quiet character tracking, weekly illustrated chapters (every 7 days),
// ten animated endings (day 28 and every 28 days after), heirlooms for the next king, and the Reign page of the king's book.
{
  const { wood, plaster, gold, green, red, blue, purple, white, black, stone, grass, leaf, orange, rose, teal, brown, warm, pink, skin } = PALETTE;
  const REIGN_ENDINGS_KEY = 'king-game-reign-endings';
  const DYNASTY_KEY = 'king-game-dynasty';
  const TRAITS = ['kind', 'strict', 'chaotic', 'rich', 'animals', 'hungry', 'seafarer'];
  const TRAIT_META = {
    kind: { label: 'Kind', color: red[3] },
    strict: { label: 'Strict', color: stone[2] },
    chaotic: { label: 'Chaotic', color: purple[3] },
    rich: { label: 'Rich', color: gold[3] },
    animals: { label: 'Animals', color: green[3] },
    hungry: { label: 'Hungry', color: orange[3] },
    seafarer: { label: 'Seafarer', color: blue[3] },
  };
  const KEEPSAKE_FACTS = [
    ['cat-in-hall', 'A cat with royal manners'],
    ['mouse-door', 'The parliament of the mice'],
    ['clock-in-hall', 'A rude cuckoo clock'],
    ['flags-in-hall', 'A mile of flags'],
    ['ship-in-bottle', 'A ship in a bottle'],
    ['egg-in-hall', 'A warm, spotted egg'],
    ['dragon-in-hall', 'A small dragon'],
    ['ghost-in-hall', 'A royal ghost'],
    ['bean-1', 'A bean with big plans'],
    ['lanterns-in-hall', 'A hundred small lights'],
    ['balloon-in-sky', 'A balloon in the sky'],
    ['giant-on-hill', 'A giant behind the hill'],
    ['statue-outside', 'A statue of you. Nearly.'],
    ['circus-outside', 'A circus that stays'],
    ['train-outside', 'A kettle on wheels'],
    ['snow-outside', 'Little Winter'],
    ['rainbow-outside', 'A stuck rainbow'],
    ['mole-embassy', 'An embassy for moles'],
    ['carrot-in-hall', 'A carrot that speaks'],
    ['alley-in-hall', 'A very small alley'],
    ['mayor-outside', 'A goose as a mayor'],
    ['day-in-hall', 'An extra day'],
  ];

  // ---- Hand-crafted character scoring for 92 iconic requests & story chapters (yes / no -> trait points)
  const TRAIT_BY_REQUEST = {
    'ben-the-carpenter': { yes: { kind: 2 }, no: { strict: 2 } },
    'henny-penny': { yes: { animals: 3, kind: 1 }, no: { strict: 2 } },
    'lady-lilac': { yes: { kind: 2, chaotic: 1 }, no: { strict: 2 } },
    'brother-ambrose': { yes: { chaotic: 2, seafarer: 1 }, no: { strict: 1 } },
    'farmer-gus': { yes: { hungry: 3, kind: 1 }, no: { strict: 1 } },
    'poppy-the-baker': { yes: { hungry: 3, kind: 1 }, no: { strict: 2 } },
    'robin-the-bard': { yes: { kind: 2, chaotic: 2 }, no: { strict: 2 } },
    'woody-the-woodcutter': { yes: { rich: 1, strict: 1 }, no: { animals: 1, kind: 1 } },
    'bruna-the-blacksmith': { yes: { kind: 1, rich: 2 }, no: { strict: 1 } },
    'big-otto-the-butcher': { yes: { hungry: 3, kind: 1 }, no: { strict: 2 } },
    'marnie-the-fishwife': { yes: { seafarer: 4, hungry: 1 }, no: { strict: 2 } },
    'linus-hum': { yes: { animals: 2, hungry: 2 }, no: { strict: 2 } },
    'kit-ridgeway': { yes: { kind: 2 }, no: { strict: 2 } },
    'doug-deepwell': { yes: { kind: 2, rich: 1 }, no: { strict: 2 } },
    'greta-goldenrind': { yes: { hungry: 3, chaotic: 1 }, no: { strict: 1 } },
    'hopkin-barleybrew': { yes: { hungry: 2, chaotic: 2, kind: 1 }, no: { strict: 2 } },
    'hattie-brimble': { yes: { chaotic: 3, kind: 1 }, no: { strict: 2 } },
    'paloma-daub': { yes: { chaotic: 2, kind: 1 }, no: { rich: 2, strict: 1 } },
    'odo-bigpumpkin': { yes: { hungry: 2, chaotic: 2 }, no: { strict: 1 } },
    'nell-turnipseed': { yes: { hungry: 3, kind: 2 }, no: { strict: 2 } },
    'corin-woolley': { yes: { animals: 2, kind: 1 }, no: { strict: 1 } },
    'dilly-creamer': { yes: { hungry: 3 }, no: { strict: 1 } },
    'gwen-goosegirl': { yes: { animals: 3, chaotic: 2 }, no: { strict: 2 } },
    'abena-appleby': { yes: { hungry: 3, kind: 1 }, no: { strict: 1 } },
    'basil-purplefoot': { yes: { chaotic: 2, rich: 1 }, no: { strict: 2 } },
    'morwen-mossycap': { yes: { animals: 1, chaotic: 2, hungry: 1 }, no: { strict: 1 } },
    'wurzel-strawsleeve': { yes: { animals: 3, chaotic: 1 }, no: { strict: 2 } },
    'granny-purl': { yes: { kind: 3 }, no: { strict: 2 } },
    'grandpa-whiskerby': { yes: { chaotic: 3, kind: 1 }, no: { strict: 2 } },
    'old-eustace': { yes: { chaotic: 2, kind: 1 }, no: { strict: 2 } },
    'mother-taleweaver': { yes: { kind: 2, chaotic: 1 }, no: { strict: 1 } },
    'finn-highwind': { yes: { kind: 2, chaotic: 1 }, no: { strict: 2 } },
    'zuri-hoopla': { yes: { chaotic: 2, kind: 1 }, no: { strict: 1 } },
    'tib-and-tab': { yes: { chaotic: 3, hungry: 1 }, no: { strict: 2 } },
    'sir-pip-of-the-pot': { yes: { kind: 2, chaotic: 2 }, no: { strict: 2 } },
    'toby-tadpole': { yes: { animals: 3, kind: 1 }, no: { strict: 2 } },
    'lina-gallop': { yes: { animals: 2, kind: 1 }, no: { strict: 1 } },
    'rowan-nesthead': { yes: { animals: 3, kind: 2 }, no: { strict: 2 } },
    'queen-mimi-the-small': { yes: { kind: 2, hungry: 1, chaotic: 1 }, no: { strict: 2 } },
    'sefa-lullaby': { yes: { kind: 3, sleepy: 2 }, no: { strict: 2 } },
    'bram-and-little-bee': { yes: { kind: 3 }, no: { strict: 2 } },
    'norbert-nodd': { yes: { sleepy: 4, kind: 1 }, no: { strict: 2 } },
    'bertha-sudds': { yes: { strict: 1, kind: 1 }, no: { chaotic: 1 } },
    'prudence-tattle': { yes: { rich: 3, chaotic: 1 }, no: { kind: 1, strict: 1 } },
    'rosalind-merryweather': { yes: { kind: 3 }, no: { strict: 2 } },
    'gilbert-spoonwell': { yes: { hungry: 3, chaotic: 1 }, no: { strict: 2 } },
    'jingle-the-jester': { yes: { chaotic: 4 }, no: { strict: 3 } },
    'gaston-bigladle': { yes: { hungry: 4, kind: 1 }, no: { strict: 2 } },
    'chancellor-quillby': { yes: { strict: 3, rich: 1 }, no: { chaotic: 2 } },
    'dame-tally-coffers': { yes: { rich: 4, strict: 2 }, no: { kind: 2 } },
    'celeste-farsight': { yes: { chaotic: 3, seafarer: 1 }, no: { strict: 2 } },
    'orlando-archwright': { yes: { chaotic: 3 }, no: { strict: 2 } },
    'florian-holdstill': { yes: { kind: 2, sleepy: 2 }, no: { strict: 2 } },
    'duchess-wilhelmina-of-highcone': { yes: { rich: 2, chaotic: 2 }, no: { strict: 2 } },
    'dowager-augusta-billows': { yes: { seafarer: 2, chaotic: 2 }, no: { strict: 2 } },
    'count-valentin-plumeworth': { yes: { chaotic: 2, rich: 1 }, no: { strict: 2 } },
    'baron-bristlewick': { yes: { chaotic: 2, animals: 1 }, no: { strict: 2 } },
    'prince-tibbles-the-small': { yes: { chaotic: 2, sleepy: 1 }, no: { strict: 3 } },
    'princess-rosabel': { yes: { animals: 2, kind: 2 }, no: { strict: 2 } },
    'ambassador-idris-sandrose': { yes: { rich: 3, seafarer: 1 }, no: { sleepy: 2 } },
    'sir-cedric-clatterby': { yes: { kind: 2, chaotic: 1 }, no: { strict: 2 } },
    'sir-osbert-rustwick': { yes: { kind: 1, sleepy: 2 }, no: { strict: 1 } },
    'wendel-manyshields': { yes: { kind: 2, strict: 1 }, no: { chaotic: 1 } },
    'tamsin-loudwell': { yes: { chaotic: 3 }, no: { sleepy: 2, strict: 1 } },
    'isolde-kestrel': { yes: { animals: 2, rich: 2 }, no: { strict: 1 } },
    'fergus-hedgeley': { yes: { chaotic: 2, kind: 1 }, no: { strict: 1 } },
    'alfred-dongworth': { yes: { chaotic: 3 }, no: { sleepy: 2, strict: 1 } },
    'bishop-barnabas': { yes: { kind: 2, chaotic: 1 }, no: { strict: 1 } },
    'sister-philippa': { yes: { kind: 3, hungry: 2 }, no: { strict: 3 } },
    'little-lucian-lark': { yes: { kind: 2, sleepy: 1 }, no: { chaotic: 2 } },
    'hollis-of-the-hollow-oak': { yes: { animals: 3, chaotic: 2 }, no: { strict: 2 } },
    'humphrey-lampwick': { yes: { kind: 2, strict: 1 }, no: { sleepy: 1 } },
    'doctor-mendlesham': { yes: { chaotic: 3, hungry: 1 }, no: { strict: 2 } },
    'maestro-pompadello': { yes: { chaotic: 2, rich: 2 }, no: { strict: 2 } },
    'henrietta-fluff': { yes: { animals: 3, hungry: 1 }, no: { strict: 2 } },
    'gregory-honk': { yes: { animals: 3, chaotic: 2, rich: 1 }, no: { strict: 2 } },
    'marmalade': { yes: { animals: 4, hungry: 1 }, no: { strict: 3 } },
    'baron-whiskers': { yes: { animals: 4, hungry: 1 }, no: { strict: 3 } },
    'duchess-snowpuff': { yes: { animals: 4, sleepy: 2 }, no: { strict: 3 } },
    'scruff-mcbark': { yes: { animals: 3, rich: 2 }, no: { strict: 2 } },
    'spotless-fred': { yes: { animals: 3, hungry: 2 }, no: { strict: 2 } },
    'puddles': { yes: { animals: 3, chaotic: 2 }, no: { strict: 2 } },
    'buttercup': { yes: { animals: 3, hungry: 2 }, no: { strict: 2 } },
    'nibbles': { yes: { animals: 3, chaotic: 3 }, no: { strict: 3 } },
    'honest-rusty': { yes: { animals: 2, chaotic: 3 }, no: { strict: 2 } },
    'professor-hoot': { yes: { animals: 3, chaotic: 2 }, no: { sleepy: 2, strict: 1 } },
    'glint': { yes: { animals: 3, chaotic: 2 }, no: { rich: 2, strict: 1 } },
    'slow-solomon': { yes: { animals: 3, sleepy: 3, kind: 1 }, no: { strict: 2 } },
    'goldie-the-wish-fish': { yes: { seafarer: 2, chaotic: 3 }, no: { strict: 2 } },
    'professor-inky': { yes: { seafarer: 3, animals: 2 }, no: { strict: 2 } },
    'black-shape': { yes: { chaotic: 4 }, no: { strict: 2 } },
    'harbour-plans': { yes: { seafarer: 5, rich: 2 }, no: { strict: 2 } },
    'harbour-light': { yes: { seafarer: 4, kind: 1 }, no: { strict: 2 } },
    'kitchen-door': { yes: { hungry: 4, kind: 1 }, no: { strict: 2 } },
    'inn-sign': { yes: { kind: 3, hungry: 2 }, no: { strict: 2 } },
    'saga-cat': { yes: { animals: 5 }, no: { strict: 3 } },
    'saga-egg': { yes: { animals: 3, chaotic: 3 }, no: { strict: 2 } },
  };

  // ---- 47 unique Chapter Titles (chosen dynamically from facts, counts, traits, season & week)
  const CHAPTER_TITLES = [
    { id: 'goose', test: (s) => s.met('gwen-goosegirl') || s.met('gregory-honk'), title: 'The King Who Never Said No to a Goose' },
    { id: 'cats-rule', test: (s) => s.has('cat-in-hall') || s.met('marmalade') || s.met('baron-whiskers'), title: 'When the Cats Took Over the Steps' },
    { id: 'dragon-week', test: (s) => s.has('dragon-in-hall') || s.has('egg-in-hall'), title: 'The Week Something Hatched by the Throne' },
    { id: 'harbour-open', test: (s) => s.has('harbour-open') && s.ships >= 2, title: 'Sails on the Horizon and Salt on the Crown' },
    { id: 'fishing-king', test: (s) => (s.deeds.fish ?? 0) >= 3 || (s.deeds.cod ?? 0) >= 1, title: 'The Sovereign of Wet Boots and Big Cod' },
    { id: 'all-yes', test: (s) => s.weekNo === 0 && s.weekYes >= 10, title: 'Seven Days Without a Single No' },
    { id: 'strict-no', test: (s) => s.weekNo >= s.weekYes * 1.3 && s.weekNo >= 8, title: 'The Week the Royal Stamp Worked Overtime' },
    { id: 'bread-feast', test: (s) => s.stock.bread >= 75 || (s.deeds.roll ?? 0) >= 15, title: 'Crumbs on the Carpet, Joy in the Pantry' },
    { id: 'soup-week', test: (s) => s.traits.hungry >= 12, title: 'The Chronicle of the Endless Second Helping' },
    { id: 'gold-pile', test: (s) => s.stock.gold >= 500, title: 'When the Treasury Needed a Larger Door' },
    { id: 'empty-purse', test: (s) => s.stock.gold <= 20, title: 'The King With One Coin and Two Big Plans' },
    { id: 'wood-short', test: (s) => s.stock.wood <= 12, title: 'The Great Search for One More Plank' },
    { id: 'forest-axe', test: (s) => (s.deeds.log ?? 0) >= 15 || (s.visits.forest ?? 0) >= 2, title: 'Sawdust in the Royal Beard' },
    { id: 'trophy-shine', test: (s) => s.trophies >= 6, title: 'Dusting the Tower of Curious Things' },
    { id: 'cellar-dig', test: (s) => (s.deeds.dig ?? 0) >= 5, title: 'Knocking Beneath the Castle Floor' },
    { id: 'garden-bloom', test: (s) => s.has('garden-open') && (s.visits.garden ?? 0) >= 1, title: 'Muddy Boots Among the Strange Leaves' },
    { id: 'animal-friends', test: (s) => s.traits.animals >= 14, title: 'Hooves, Feathers, and Very Good Manners' },
    { id: 'inn-cards', test: (s) => (s.deeds.cardGame ?? 0) >= 1 || (s.visits.inn ?? 0) >= 2, title: 'Six Pairs and a Bowl of Hot Soup' },
    { id: 'promises', test: (s) => s.kept >= 3, title: 'The King Who Kept Every Word' },
    { id: 'giant-friend', test: (s) => s.has('giant-on-hill'), title: 'A Very Tall Neighbour Behind the Hill' },
    { id: 'ghost-soup', test: (s) => s.has('ghost-in-hall'), title: 'Grandpa Stirred the Soup at Midnight' },
    { id: 'balloon-sky', test: (s) => s.has('balloon-in-sky'), title: 'Ninety Bedsheets Above the Roofs' },
    { id: 'bean-tall', test: (s) => s.has('bean-1'), title: 'The Bean That Would Not Stop Climbing' },
    { id: 'rainbow-stuck', test: (s) => s.has('rainbow-outside'), title: 'A Stuck Rainbow Over the Town' },
    { id: 'train-kettle', test: (s) => s.has('train-outside'), title: 'The Kettle on Wheels Came Round Again' },
    { id: 'circus-town', test: (s) => s.has('circus-outside'), title: 'When the Circus Forgot to Leave' },
    { id: 'mice-vote', test: (s) => s.has('mouse-door'), title: 'A Quiet Vote Under the Floorboards' },
    { id: 'clock-rude', test: (s) => s.has('clock-in-hall'), title: 'Ten Past Biscuit by the Royal Clock' },
    { id: 'flags-mile', test: (s) => s.has('flags-in-hall'), title: 'A Mile of Flags in the Breeze' },
    { id: 'lantern-warm', test: (s) => s.has('lanterns-in-hall'), title: 'A Hundred Lanterns Against the Dusk' },
    { id: 'pip-hen', test: (s) => s.has('pip-lives-here'), title: 'Pip the Hen Inspected the Carpet' },
    { id: 'spring-days', test: (s) => s.season === 'spring', title: 'Blossoms at the Gate and Mud on the Steps' },
    { id: 'summer-days', test: (s) => s.season === 'summer', title: 'Long Afternoons in the Sunlit Hall' },
    { id: 'autumn-days', test: (s) => s.season === 'autumn', title: 'Amber Leaves and Full Harvest Carts' },
    { id: 'winter-days', test: (s) => s.season === 'winter', title: 'Warm Fires While the Snow Fell Softly' },
    { id: 'crowded-town', test: (s) => s.stock.people >= 80, title: 'New Roofs as Far as the Window Sees' },
    { id: 'chaos-crown', test: (s) => s.top === 'chaotic', title: 'The Week Nothing Went as Planned (Hurrah!)' },
    { id: 'kind-crown', test: (s) => s.top === 'kind', title: 'An Open Door and a Gentle Crown' },
    { id: 'rich-crown', test: (s) => s.top === 'rich', title: 'Golden Clinks from Morning to Dusk' },
    { id: 'strict-crown', test: (s) => s.top === 'strict', title: 'Puddles to the Left, Hats in a Row' },
    { id: 'sea-crown', test: (s) => s.top === 'seafarer', title: 'Listening for Gulls Through the Throne Window' },
    { id: 'animal-crown', test: (s) => s.top === 'animals', title: 'More Paws Than Boots in the Audience Line' },
    { id: 'hungry-crown', test: (s) => s.top === 'hungry', title: 'Every Problem Solved With Warm Bread' },
    { id: 'sleepy-crown', test: (s) => s.sleepy >= 6, title: 'A Quiet Kingdom and Two Soft Pillows' },
    { id: 'fallback-1', test: () => true, title: 'Another Strange and Pleasant Week at Court' },
    { id: 'fallback-2', test: () => true, title: 'Footsteps, Whispers, and Royal Decisions' },
    { id: 'fallback-3', test: () => true, title: 'Days Written in Gold Ink and Crumbs' },
  ];

  // ---- 70 unique Chronicle Sentences (3 chosen per chapter from real facts, counts, people, places & traits)
  const CHAPTER_SENTENCES = [
    { id: 's-yes-streak', test: (s) => s.bestRow.yes >= 12, text: (s) => `The king said yes ${s.bestRow.yes} times in a row without even pausing to breathe.` },
    { id: 's-no-streak', test: (s) => s.bestRow.no >= 6, text: (s) => `The royal head shook no ${s.bestRow.no} times straight, leaving a tiny breeze in the hall.` },
    { id: 's-week-yes', test: (s) => s.weekYes >= 20, text: (s) => `Over these seven days the crown nodded yes ${s.weekYes} times to eager visitors.` },
    { id: 's-week-no', test: (s) => s.weekNo >= 15, text: (s) => `The king politely turned away ${s.weekNo} requests this week, keeping the scribes busy.` },
    { id: 's-balanced', test: (s) => s.weekYes > 0 && Math.abs(s.weekYes - s.weekNo) <= 4, text: (s) => `With ${s.weekYes} yesses and ${s.weekNo} noes, nobody could guess what the king would say next.` },
    { id: 's-first-person', test: (s) => s.leadNames.length >= 2, text: (s) => `${s.leadNames[0]} and ${s.leadNames[1]} left the hall talking about His Majesty all afternoon.` },
    { id: 's-one-person', test: (s) => s.leadNames.length === 1, text: (s) => `${s.leadNames[0]} made quite an impression on the throne steps this week.` },
    { id: 's-many-met', test: (s) => s.metCount >= 25, text: (s) => `By day ${s.day}, ${s.metCount} different faces had stood before the royal carpet.` },
    { id: 's-gold-high', test: (s) => s.stock.gold >= 500, text: (s) => `The treasury swelled to ${s.stock.gold} gold, and the chest lid refused to close flat.` },
    { id: 's-gold-low', test: (s) => s.stock.gold <= 20, text: (s) => `Only ${s.stock.gold} gold remained in the royal purse, though the smiles in town cost nothing.` },
    { id: 's-bread-high', test: (s) => s.stock.bread >= 80, text: (s) => `With ${s.stock.bread} loaves stacked in the pantry, the castle smelled like Sunday morning.` },
    { id: 's-bread-low', test: (s) => s.stock.bread <= 15, text: (s) => `The pantry held just ${s.stock.bread} loaves, so the mice checked the kitchen twice.` },
    { id: 's-wood-high', test: (s) => s.stock.wood >= 70, text: (s) => `${s.stock.wood} fresh logs stood stacked by the gate, neat enough to make a carpenter weep.` },
    { id: 's-wood-low', test: (s) => s.stock.wood <= 12, text: (s) => `Logs were down to ${s.stock.wood}, and everyone looked hopefully toward the forest path.` },
    { id: 's-people-grow', test: (s) => s.stock.people >= 70, text: (s) => `Outside the tall windows, ${s.stock.people} cheerful townsfolk filled the growing lanes.` },
    { id: 's-people-small', test: (s) => s.stock.people < 40, text: (s) => `It was still a cosy kingdom of ${s.stock.people} souls where everyone knew the baker's dog.` },
    { id: 's-harbour', test: (s) => s.has('harbour-open') && s.ships >= 1, text: (s) => `${s.ships === 1 ? 'One royal ship' : `${s.ships} royal ships`} sailed in and out of the harbour while the court was in session.` },
    { id: 's-fish', test: (s) => (s.deeds.fish ?? 0) >= 2, text: (s) => `His Majesty personally hauled ${s.deeds.fish} shiny fish onto the quay, impressing the gulls.` },
    { id: 's-boot', test: (s) => (s.deeds.boot ?? 0) >= 1, text: (s) => `An old sea boot was fished from the harbour with royal patience and zero haste.` },
    { id: 's-kitchen', test: (s) => (s.deeds.roll ?? 0) >= 10, text: (s) => `In the castle kitchen, the king caught ${s.deeds.roll} flying rolls straight into the basket.` },
    { id: 's-forest', test: (s) => (s.deeds.log ?? 0) >= 10, text: (s) => `With sleeves rolled up in the forest, the crown chopped ${s.deeds.log} logs by hand.` },
    { id: 's-inn', test: (s) => (s.deeds.cardGame ?? 0) >= 1, text: (s) => `At the village inn, the king matched cards so briskly that the soup barely cooled.` },
    { id: 's-cellar', test: (s) => (s.deeds.dig ?? 0) >= 3, text: (s) => `Far beneath the cellar rug, the king dug through ${s.deeds.dig} stubborn squares of earth.` },
    { id: 's-garden', test: (s) => (s.visits.garden ?? 0) >= 1, text: (s) => `In the castle garden, strange leaves uncurled whenever the watering can tipped.` },
    { id: 's-trophies', test: (s) => s.trophies >= 3, text: (s) => `Up in the round tower, ${s.trophies} peculiar trophies gleamed on velvet cushions.` },
    { id: 's-dust', test: (s) => (s.deeds.dust ?? 0) >= 1, text: (s) => `A royal feather duster swept the tower shelves until even the dust bunnies sneezed.` },
    { id: 's-square', test: (s) => s.has('square-open'), text: (s) => `Down on the town square, hammers tapped as new stones rose where the puddle used to be.` },
    { id: 's-promises', test: (s) => s.kept >= 2, text: (s) => `Folk remembered that the king had already kept ${s.kept} promises in person.` },
    { id: 's-cat', test: (s) => s.has('cat-in-hall'), text: (s) => `A cream cat on the windowsill judged every visitor with one half-closed blue eye.` },
    { id: 's-dragon', test: (s) => s.has('dragon-in-hall'), text: (s) => `A small green dragon curled beside the royal steps, warming the carpet with tiny sparks.` },
    { id: 's-egg', test: (s) => s.has('egg-in-hall') && !s.has('dragon-in-hall'), text: (s) => `A warm spotted egg wobbled on its cushion whenever someone told a loud story.` },
    { id: 's-ghost', test: (s) => s.has('ghost-in-hall'), text: (s) => `The ghost of an old king drifted along the wall, offering unsolicited soup advice.` },
    { id: 's-giant', test: (s) => s.has('giant-on-hill'), text: (s) => `Behind the green hill, a friendly giant waved a hand the size of a barn roof.` },
    { id: 's-balloon', test: (s) => s.has('balloon-in-sky'), text: (s) => `A patchwork balloon drifted past the clouds, stitched from ninety optimistic bedsheets.` },
    { id: 's-bean', test: (s) => s.has('bean-1'), text: (s) => `Between the windows, a towering beanstalk creaked upward toward the ceiling beams.` },
    { id: 's-flags', test: (s) => s.has('flags-in-hall'), text: (s) => `Bright bunting fluttered from the rafters as though every Tuesday were a holiday.` },
    { id: 's-lanterns', test: (s) => s.has('lanterns-in-hall'), text: (s) => `Warm paper lanterns glowed above the hall whenever evening crept over the hills.` },
    { id: 's-mice', test: (s) => s.has('mouse-door'), text: (s) => `Through a tiny wooden door by the wall, polite mice passed lost pennies back to court.` },
    { id: 's-clock', test: (s) => s.has('clock-in-hall'), text: (s) => `The rude cuckoo clock chimed whenever it pleased, usually right in the middle of a bow.` },
    { id: 's-rainbow', test: (s) => s.has('rainbow-outside'), text: (s) => `A stubborn rainbow stayed parked above the roofs, dropping one coin each morning.` },
    { id: 's-train', test: (s) => s.has('train-outside'), text: (s) => `A whistling kettle on wheels puffed past the town, losing another curious traveller.` },
    { id: 's-circus', test: (s) => s.has('circus-outside'), text: (s) => `Colourful tents stood on the meadow while the circus lion carefully counted tickets.` },
    { id: 's-statue', test: (s) => s.has('statue-outside'), text: (s) => `Pigeons nested proudly atop a stone statue that looked nearly like His Majesty.` },
    { id: 's-snow', test: (s) => s.has('snow-outside'), text: (s) => `Little Winter lingered near the meadow, shaking stray logs from the nearest pine.` },
    { id: 's-pip', test: (s) => s.has('pip-lives-here'), text: (s) => `Pip the hen patrolled the hall carpet, keeping every loose crumb in strict order.` },
    { id: 's-tale-end', test: (s) => Boolean(s.recentTale), text: (s) => `People in the tavern still retold the ending of "${s.recentTale}".` },
    { id: 's-spring', test: (s) => s.season === 'spring', text: () => 'Spring breezes carried apple blossom right through the tall arched windows.' },
    { id: 's-summer', test: (s) => s.season === 'summer', text: () => 'Golden summer light lay thick across the flagstones from breakfast to supper.' },
    { id: 's-autumn', test: (s) => s.season === 'autumn', text: () => 'Crisp autumn air rattled the banners and made every warm loaf disappear twice as fast.' },
    { id: 's-winter', test: (s) => s.season === 'winter', text: () => 'Winter frost painted ferns on the glass while everyone warmed their mittens inside.' },
    { id: 's-kind', test: (s) => s.traits.kind >= 10, text: () => 'Word spread through every cottage that the crown had the softest heart in seven hills.' },
    { id: 's-strict', test: (s) => s.traits.strict >= 10, text: () => 'Visitors straightened their hats twice before stepping onto the royal carpet.' },
    { id: 's-chaotic', test: (s) => s.traits.chaotic >= 10, text: () => 'Nobody in the kingdom was surprised anymore when something odd walked through the gate.' },
    { id: 's-rich', test: (s) => s.traits.rich >= 10, text: () => 'Merchants bowed extra low whenever the royal coin pouch clinked.' },
    { id: 's-animals', test: (s) => s.traits.animals >= 10, text: () => 'Geese, cats, and clever dogs queued up beside the townsfolk as if they owned the place.' },
    { id: 's-hungry', test: (s) => s.traits.hungry >= 10, text: () => 'Half the royal laws now mentioned pie, cheese, or a sensible afternoon snack.' },
    { id: 's-seafarer', test: (s) => s.traits.seafarer >= 8, text: () => 'Captains tipped their hats toward the tower, calling the king a friend of the tide.' },
    { id: 's-sleepy', test: (s) => s.sleepy >= 4, text: () => 'Between audiences, the throne cushion looked suspiciously warm and well-napped.' },
    { id: 's-gained-gold', test: (s) => (s.gained.gold ?? 0) >= 200, text: (s) => `In all, ${s.gained.gold} gold had clinked into the royal coffers from hall audiences.` },
    { id: 's-spent-gold', test: (s) => (s.spent.gold ?? 0) >= 175, text: (s) => `The crown had freely spent ${s.spent.gold} gold on dreams, roofs, and strange bargains.` },
    { id: 's-spent-wood', test: (s) => (s.spent.wood ?? 0) >= 25, text: (s) => `${s.spent.wood} sturdy logs had been handed out for fences, towers, and ambitious projects.` },
    { id: 's-gained-bread', test: (s) => (s.gained.bread ?? 0) >= 30, text: (s) => `Generous harvests and pies had brought ${s.gained.bread} loaves through the throne doors.` },
    { id: 's-gained-people', test: (s) => (s.gained.people ?? 0) >= 35, text: (s) => `${s.gained.people} newcomers had already decided this lively realm was the place to stay.` },
    { id: 's-guard', test: (s) => s.stock.people >= 50, text: () => 'The castle guard stood tall by the pillar, only blinking when a goose walked past.' },
    { id: 's-quiet-1', test: () => true, text: () => 'Every evening the scribes sharpened fresh quills to keep up with the royal doings.' },
    { id: 's-quiet-2', test: () => true, text: () => 'The crown sat a fraction crooked by Friday, which everyone took as a good sign.' },
    { id: 's-quiet-3', test: () => true, text: () => 'Even the castle pigeons nodded approvingly from the sill as the week came to a close.' },
    { id: 's-quiet-4', test: () => true, text: () => 'By sundown the floorboards creaked with stories waiting to be told again.' },
    { id: 's-quiet-5', test: () => true, text: () => 'The royal seal needed a fresh pot of wax before the next morning bell.' },
    { id: 's-quiet-6', test: () => true, text: () => 'Far across the hills, travellers already wondered what this king would decide next.' },
  ];

  // ---- Royal titles derived from dominant traits & habits
  function royalNameFor(state) {
    const { top, traits, stock, trophies, sleepy } = state;
    if (stock.gold <= 18 && chronicle.yes >= 15) return 'The Generous With Empty Pockets';
    if (trophies >= 14) return 'Keeper of Curious Shelves';
    if (sleepy >= 10 && traits[top] < 16) return 'His Majesty the Well-Rested';
    const names = {
      kind: ['The Gentle Crown', 'Friend of Every Door', 'The Kind-Hearted Sovereign'],
      strict: ['The Tidy Ruler', 'Keeper of the Red Stamp', 'The Firm and Orderly'],
      chaotic: ['The Surprising Sovereign', 'Lord of Strange Tuesdays', 'The Joyfully Unpredictable'],
      rich: ['The Golden-Pursed', 'Master of the Full Chest', 'The Shining Sovereign'],
      animals: ['Friend of Paws and Feathers', 'The Whiskered Ally', 'Sovereign of the Menagerie'],
      hungry: ['The Biscuit-Handed', 'Connoisseur of Warm Loaves', 'His Majesty of Second Helpings'],
      seafarer: ['Friend of the Tide', 'Captain of the Castle Quay', 'Sovereign of Salt and Sails'],
    };
    const list = names[top] ?? names.kind;
    const tier = clamp(Math.floor((traits[top] ?? 0) / 14), 0, list.length - 1);
    return list[tier];
  }

  // ---- 10 Grand Endings (day 28 and every 28 days)
  const REIGN_ENDINGS = [
    {
      id: 'good',
      title: 'The Good King',
      line: 'Nobody ever locked a door again, except to keep the neighbour\'s goose out.',
      hint: 'Help your people kindly, keep promises, and grow a happy town.',
      scene: 'good',
      sounds: [[0.1, 'fanfare', 0.42], [2.4, 'cheer', 0.35], [5.8, 'storyend', 0.4]],
    },
    {
      id: 'chaos',
      title: 'The King of Chaos',
      line: 'Historians tried to write it down, ran out of ink, and joined the parade.',
      hint: 'Say yes to strange guests, wild gambles, and absurd ideas.',
      scene: 'chaos',
      sounds: [[0.1, 'shimmer', 0.42], [2.6, 'lute', 0.38], [5.2, 'sneeze', 0.3], [6.4, 'fanfare', 0.38]],
    },
    {
      id: 'cats',
      title: 'The King of Cats',
      line: 'Every royal decree was signed with a paw print and followed by a long nap.',
      hint: 'Welcome cats, geese, dogs, and every creature that visits the hall.',
      scene: 'cats',
      sounds: [[0.2, 'heart', 0.36], [2.2, 'cat-happy', 0.38], [5.5, 'storyend', 0.38]],
    },
    {
      id: 'baker',
      title: 'The Baker King',
      line: 'The castle walls smelled of warm cinnamon for three hundred years.',
      hint: 'Fill the pantry, catch warm rolls, and say yes to bakers, cooks, and feasts.',
      scene: 'baker',
      sounds: [[0.1, 'roll', 0.38], [2.4, 'cheer', 0.32], [5.6, 'win', 0.4]],
    },
    {
      id: 'golden',
      title: 'The Golden King',
      line: 'So rich that even the castle mice paid their rent in shiny buttons.',
      hint: 'Grow a towering treasury of gold through trade, ships, and sharp bargains.',
      scene: 'golden',
      sounds: [[0.1, 'chest', 0.4], [1.8, 'coinfinal', 0.4], [4.2, 'shimmer', 0.38], [6.2, 'fanfare', 0.4]],
    },
    {
      id: 'sea',
      title: 'The King of the Sea',
      line: 'Half the kingdom moved onto boats, and the other half waved from the pier.',
      hint: 'Open the harbour, build a fleet, fish from the quay, and welcome sailors.',
      scene: 'sea',
      sounds: [[0.1, 'shipbell', 0.42], [2.2, 'gull', 0.34], [5.6, 'fanfare', 0.4]],
    },
    {
      id: 'sleepy',
      title: 'The Sleepy King',
      line: 'He ruled for twenty-eight days, dreamt for twenty-seven, and nobody complained.',
      hint: 'Keep things calm and quiet, help sleepy visitors, and rarely leave the throne.',
      scene: 'sleepy',
      sounds: [[0.2, 'night', 0.38], [2.8, 'hush', 0.3], [5.8, 'storyend', 0.34]],
    },
    {
      id: 'strict',
      title: 'The Strict King',
      line: 'Not a single puddle dared to lie on the right side of the road again.',
      hint: 'Keep firm order, sign strict laws, and say no more often than yes.',
      scene: 'strict',
      sounds: [[0.2, 'stamp', 0.55], [2.4, 'bell', 0.38], [5.6, 'storyend', 0.38]],
    },
    {
      id: 'unpaid',
      title: 'The King Whom Everybody Forgot to Pay',
      line: 'The treasury held one button and a moth, yet everybody called him rich.',
      hint: 'Spend nearly every coin on your kingdom until your purse is light as a feather.',
      scene: 'unpaid',
      sounds: [[0.2, 'pouch', 0.35], [2.6, 'cheer', 0.36], [5.8, 'lute', 0.38]],
    },
    {
      id: 'collector',
      title: 'The King of Curious Things',
      line: 'Nobody knew what half the shelves were for, and everybody bought a ticket anyway.',
      hint: 'Fill the trophy room shelves with at least twelve gifts of your guests.',
      scene: 'collector',
      sounds: [[0.1, 'shimmer', 0.4], [2.6, 'sneeze', 0.3], [5.4, 'fanfare', 0.42]],
    },
  ];
  const ENDING_BY_ID = Object.fromEntries(REIGN_ENDINGS.map((e) => [e.id, e]));

  // ---- persistent browser-wide unlocked endings & dynasty helpers
  function readUnlocked() {
    try {
      const arr = JSON.parse(localStorage.getItem(REIGN_ENDINGS_KEY));
      if (Array.isArray(arr)) return new Set(arr.filter((id) => id in ENDING_BY_ID));
    } catch {}
    return new Set();
  }

  function saveUnlocked(id) {
    const set = readUnlocked();
    const isNew = !set.has(id);
    set.add(id);
    if (!kingdomSave.isOff) {
      try { localStorage.setItem(REIGN_ENDINGS_KEY, JSON.stringify([...set])); } catch {}
    }
    return isNew;
  }

  function readDynasty() {
    try {
      const data = JSON.parse(localStorage.getItem(DYNASTY_KEY));
      if (data && typeof data === 'object') {
        return { kings: Array.isArray(data.kings) ? data.kings.slice(-8) : [], pendingHeirloom: data.pendingHeirloom ?? null };
      }
    } catch {}
    return { kings: [], pendingHeirloom: null };
  }

  function writeDynasty(data) {
    if (kingdomSave.isOff) return;
    try { localStorage.setItem(DYNASTY_KEY, JSON.stringify(data)); } catch {}
  }

  // ---- lookup a person's real pixel look by name/id for illustrations
  function findPersonLook(keyOrName) {
    if (!keyOrName) return null;
    const key = idOf(keyOrName);
    const album = kingdom.part('album');
    if (album?.people?.has(key)) return album.people.get(key).look;
    const guest = kingdom.audience?.guestBook?.guests?.get(key);
    if (guest) return guest.look;
    for (const p of Object.values(NEW_PEOPLE)) {
      if (idOf(p.name) === key) return p.look;
    }
    for (const { person } of ROOM_BUILDERS) {
      if (idOf(person.name) === key) return person.look;
    }
    return null;
  }

  // ---- pixel-art scene drawing helpers (shared by chapters, endings, and book thumbnails)
  function drawSeasonParticles(layer, season, time, w, h, count = 16) {
    const low = wantsLessMotion.matches;
    for (let i = 0; i < count; i += 1) {
      const t = low ? 0 : time * (0.25 + noiseAt(i, 3) * 0.35);
      const px = Math.floor((noiseAt(i, 1) * w + t * (season === 'autumn' ? 18 : 8)) % w);
      const py = Math.floor((noiseAt(i, 2) * h + t * (season === 'winter' ? 14 : 10)) % h);
      if (season === 'spring') layer.rect(px, py, 2, 1, i % 2 ? rose[4] : white[4]);
      else if (season === 'autumn') layer.rect(px, py, 2, 2, i % 2 ? orange[3] : gold[3]);
      else if (season === 'winter') layer.dot(px, py, white[4]);
      else if (i % 3 === 0) layer.dot(px, py, gold[4]);
    }
  }

  function stampMiniKing(layer, x, y, { hat = null, eyesClosed = false, hop = 0, goldLevel = 3, flip = false } = {}) {
    const sprite = kingSprite(eyesClosed, goldLevel);
    const body = sprite.body;
    const head = sprite.head;
    const left = Math.round(x - 12);
    const top = Math.round(y - 34 - hop);
    if (flip) {
      layer.context.save();
      layer.context.translate(Math.round(x * 2), 0);
      layer.context.scale(-1, 1);
      layer.stamp(body, left, top);
      layer.stamp(head, left, top);
      layer.context.restore();
    } else {
      layer.stamp(body, left, top);
      layer.stamp(head, left, top);
    }
    if (hat === 'baker') {
      layer.outlined((p) => {
        p.blob(x - 1, top + 2, 6, 4, white, 0.2);
        p.rect(x - 5, top + 4, 8, 2, white[2]);
      });
    } else if (hat === 'captain') {
      layer.outlined((p) => {
        p.rect(x - 7, top + 4, 14, 2, blue[1]);
        p.rect(x - 5, top + 1, 10, 3, blue[2]);
        p.rect(x - 7, top + 5, 14, 1, gold[3]);
        p.rect(x - 1, top + 2, 2, 2, gold[4]);
      });
    }
  }

  function stampMiniPerson(layer, look, x, y, time, idx, flipped = true) {
    if (!look) return;
    const low = wantsLessMotion.matches;
    const eyesClosed = !low && ((time + idx * 1.3) % 4.3 > 4.15);
    const bob = low ? 0 : Math.sin(time * 3 + idx * 1.7) < -0.5 ? 1 : 0;
    const sprite = personSprite(look, { ...STANDING, smiling: true, eyesClosed }, flipped, 1);
    drawShadow(layer, x, y, 6, 0.25);
    stampPerson(layer, sprite, x, y, { sink: bob });
  }

  // ---- Chapter animated pixel illustration (168 x 76)
  function drawChapterScene(canvas, chapter, time) {
    const w = 168;
    const h = 76;
    const layer = new PixelLayer(w, h);
    const theme = chapter.theme || 'meadow';
    const season = chapter.season || 'summer';
    const low = wantsLessMotion.matches;

    if (theme === 'hall' || theme === 'strict' || theme === 'collector') {
      drawPlaster(layer, 0, 0, w, 52);
      drawPlanks(layer, 0, 52, w, 24, 6);
      layer.rect(0, 52, w, 1, OUTLINE);
      // Carpet
      layer.rect(14, 58, w - 28, 12, red[2]);
      layer.rect(14, 58, w - 28, 1, gold[3]);
      layer.rect(14, 69, w - 28, 1, gold[3]);
      // Arched windows
      for (const wx of [44, 84, 124]) {
        layer.rect(wx - 9, 12, 18, 34, blue[4]);
        layer.rect(wx - 9, 34, 18, 12, grass[3]);
        layer.rect(wx - 10, 11, 20, 2, warm[3]);
        layer.rect(wx, 12, 1, 34, white[4]);
        layer.rect(wx - 9, 28, 18, 1, white[4]);
      }
      // Festive banners
      for (const bx of [24, 64, 104, 144]) {
        layer.rect(bx - 3, 4, 7, 16, bx % 40 ? red[2] : purple[2]);
        layer.rect(bx - 4, 4, 9, 2, gold[3]);
      }
    } else if (theme === 'seafarer') {
      const sky = [blue[3], blue[4], '#c9eef8', '#f4f6d8'];
      for (let y = 0; y < 38; y += 1) {
        for (let x = 0; x < w; x += 1) layer.dot(x, y, toneAt(sky, y / 38, x, y, 0.8));
      }
      layer.rect(0, 38, w, 20, blue[2]);
      layer.rect(0, 38, w, 1, '#e6f6fa');
      for (let i = 0; i < 16; i += 1) {
        const wx = Math.floor((noiseAt(i, 4) * w + (low ? 0 : time * 8)) % w);
        layer.rect(wx, 41 + (i % 5) * 3, 6, 1, blue[4]);
      }
      // Small distant ship
      const sx = Math.round(126 + (low ? 0 : Math.sin(time * 1.1) * 5));
      layer.outlined((p) => {
        p.rect(sx - 8, 35, 16, 4, wood[2]);
        p.rect(sx - 1, 22, 2, 13, wood[3]);
        p.shape([[sx + 1, 23], [sx + 9, 29], [sx + 1, 33]], white);
      });
      // Wooden quay
      drawPlanks(layer, 0, 56, w, 20, 5);
      layer.rect(0, 56, w, 1, OUTLINE);
    } else if (theme === 'sleepy') {
      for (let y = 0; y < 52; y += 1) {
        layer.rect(0, y, w, 1, y < 22 ? blue[0] : blue[1]);
      }
      // Stars and crescent moon
      for (let i = 0; i < 18; i += 1) {
        const sx = Math.floor(noiseAt(i, 9) * w);
        const sy = Math.floor(noiseAt(i, 8) * 38);
        const blink = !low && Math.sin(time * 3 + i) > 0.6;
        layer.dot(sx, sy, blink ? white[4] : gold[4]);
      }
      layer.blob(136, 16, 8, 8, gold, 0.25);
      layer.blob(139, 14, 7, 7, [blue[0]]);
      drawPlanks(layer, 0, 52, w, 24, 6);
      layer.rect(0, 52, w, 1, OUTLINE);
    } else {
      // Sunny castle meadow (spring / summer / autumn / winter)
      const sky = season === 'winter' ? [stone[3], stone[4], white[3], white[4]] : [blue[3], blue[4], '#c9eef8', '#f4f6d8'];
      for (let y = 0; y < 44; y += 1) {
        for (let x = 0; x < w; x += 1) layer.dot(x, y, toneAt(sky, y / 44, x, y, 0.8));
      }
      // Drifting clouds
      const cx1 = Math.floor((20 + (low ? 0 : time * 4)) % (w + 30)) - 20;
      layer.rect(cx1, 10, 18, 5, '#ffffff');
      layer.rect(cx1 + 4, 8, 10, 3, '#ffffff');
      // Distant castle silhouette
      drawFarTower(layer, 126, 40, 12, FAR.blue);
      drawFarTower(layer, 142, 40, 12, FAR.blue);
      layer.rect(126, 30, 16, 10, FAR.wall[3]);
      drawFarTower(layer, 134, 39, 17, FAR.red);
      // Hills & meadow
      const turf = season === 'winter' ? white : season === 'autumn' ? [orange[1], orange[2], gold[2], gold[3], gold[4]] : grass;
      for (let x = 0; x < w; x += 1) {
        const hill = Math.round(42 - 4 * Math.sin(x / 24));
        layer.rect(x, hill, 1, 56 - hill, turf[3]);
        layer.rect(x, 54, 1, 22, turf[2]);
      }
      // Path
      layer.rect(0, 62, w, 10, plaster[2]);
      layer.rect(0, 62, w, 1, plaster[3]);
    }

    // Draw King on the left-center
    const hop = low ? 0 : Math.abs(Math.sin(time * 2.8)) * 1.5;
    drawShadow(layer, 42, 68, 9, 0.28);
    stampMiniKing(layer, 42, 69, {
      hop,
      eyesClosed: !low && (time % 5.1 > 4.95),
      hat: theme === 'hungry' ? 'baker' : theme === 'seafarer' ? 'captain' : null,
      goldLevel: clamp(kingdom.game?.levels?.gold ?? 2, 0, 6),
    });

    // Draw up to 3 real visitors who mattered that week!
    const people = (chapter.cast || []).slice(0, 3);
    const fallbackLooks = [
      { hair: 'gold', top: 'blue', skirt: true, hat: 'scarf', scarf: 'red' },
      { hair: 'brown', top: 'green', legs: 'brown', hat: 'straw' },
    ];
    const castLooks = people.map((name) => findPersonLook(name)).filter(Boolean);
    const shown = castLooks.length ? castLooks : fallbackLooks;
    shown.forEach((look, i) => {
      const px = 86 + i * 28;
      const py = 68 - (i % 2) * 3;
      stampMiniPerson(layer, look, px, py, time, i, true);
    });

    // Floating seasonal / theme sparkles
    drawSeasonParticles(layer, season, time, w, h, 14);

    // Ornate pixel border
    layer.context.strokeStyle = OUTLINE;
    layer.context.strokeRect(0.5, 0.5, w - 1, h - 1);

    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(layer.canvas, 0, 0, canvas.width, canvas.height);
  }

  // ---- Grand Ending 10-second animated pixel-art movie (192 x 96)
  function drawEndingScene(canvas, endingId, castNames, time, { isDark = false } = {}) {
    const w = 192;
    const h = 96;
    const layer = new PixelLayer(w, h);
    const low = wantsLessMotion.matches;
    const t = low ? 4.2 : time;
    const looks = (castNames || []).map((n) => findPersonLook(n)).filter(Boolean);
    const crowd = looks.length >= 3 ? looks.slice(0, 4) : [
      ...looks,
      { hair: 'gold', top: 'blue', skirt: true, hat: 'scarf', scarf: 'rose' },
      { hair: 'brown', top: 'green', legs: 'brown', hat: 'straw' },
      { hair: 'orange', top: 'red', legs: 'brown', hat: 'baker', apron: true },
      { hair: 'white', top: 'purple', legs: 'black', hat: 'beret', capColor: 'purple' },
    ].slice(0, 4);

    const drawSkyBg = (stops) => {
      for (let y = 0; y < 56; y += 1) {
        for (let x = 0; x < w; x += 1) layer.dot(x, y, toneAt(stops, y / 56, x, y, 0.8));
      }
    };
    const drawHallWindows = () => {
      for (const wx of [44, 96, 148]) {
        layer.rect(wx - 11, 10, 22, 42, warm[2]);
        layer.rect(wx - 9, 12, 18, 38, blue[4]);
        layer.rect(wx - 9, 36, 18, 14, grass[3]);
        layer.rect(wx, 12, 1, 38, white[4]);
        layer.rect(wx - 9, 28, 18, 1, white[4]);
        layer.rect(wx - 12, 50, 24, 3, plaster[4]);
        layer.rect(wx - 12, 53, 24, 1, OUTLINE);
      }
    };

    if (endingId === 'good') {
      drawSkyBg([blue[3], blue[4], '#c9eef8', '#f4f6d8']);
      for (let x = 0; x < w; x += 1) {
        layer.rect(x, Math.round(48 - 4 * Math.sin(x / 25)), 1, 20, grass[3]);
      }
      layer.rect(0, 62, w, 34, plaster[2]);
      // Castle balcony on the left
      layer.outlined((p) => {
        p.rect(12, 54, 48, 34, warm[2]);
        p.rect(10, 50, 52, 6, warm[4]);
        for (let bx = 14; bx < 58; bx += 7) p.rect(bx, 56, 3, 12, warm[3]);
        p.rect(16, 68, 40, 14, red[2]);
        p.rect(16, 68, 40, 2, gold[3]);
      });
      // King waving from balcony
      stampMiniKing(layer, 36, 54, { hop: Math.abs(Math.sin(t * 3.5)) * 2, goldLevel: 5 });
      // Cheering crowd
      crowd.forEach((look, i) => {
        const enter = smooth(shareOf(t, 0.4 + i * 0.3, 1.2));
        const px = Math.round(196 - (196 - (82 + i * 26)) * enter);
        const cheer = Math.abs(Math.sin(t * 5 + i)) * 3;
        stampMiniPerson(layer, look, px, 84 - (i % 2) * 4 - cheer, t, i, true);
      });
      // Rising colourful balloons & petals
      [0, 1, 2, 3, 4].forEach((i) => {
        const bx = 66 + i * 26 + Math.sin(t * 2 + i) * 3;
        const by = 64 - ((t * 10 + i * 16) % 72);
        const ramp = [red, gold, blue, purple, rose][i];
        layer.line(bx, by + 5, bx, by + 11, plaster[4]);
        layer.blob(bx, by, 4, 5, ramp);
      });
      for (let i = 0; i < 24; i += 1) {
        const cx = Math.floor((noiseAt(i, 1) * w + t * 14) % w);
        const cy = Math.floor((noiseAt(i, 2) * h + t * 18) % h);
        layer.rect(cx, cy, 2, 2, [red[3], gold[4], blue[3], rose[4], green[3]][i % 5]);
      }
    } else if (endingId === 'chaos') {
      // Vibrant psychedelic hall with rainbow, bouncing pumpkins & floating teacups!
      drawPlaster(layer, 0, 0, w, 62);
      drawHallWindows();
      drawPlanks(layer, 0, 62, w, 34, 6);
      // Rainbow arc across the back wall
      ['red', 'orange', 'gold', 'green', 'blue', 'purple'].forEach((c, i) => {
        const r = 58 - i * 3;
        for (let a = 0; a < 45; a += 1) {
          const ang = Math.PI + (a / 44) * Math.PI;
          layer.rect(96 + Math.cos(ang) * r, 60 + Math.sin(ang) * (r * 0.72), 3, 3, PALETTE[c][3]);
        }
      });
      // King jumping happily in the center
      const j = Math.abs(Math.sin(t * 5.2)) * 6;
      stampMiniKing(layer, 96, 82, { hop: j, goldLevel: 4 });
      // Floating spinning pumpkins, hats, and teacups
      for (let i = 0; i < 6; i += 1) {
        const ang = t * 1.8 + i * (Math.PI / 3);
        const ox = Math.round(96 + Math.cos(ang) * 58);
        const oy = Math.round(42 + Math.sin(ang * 1.3) * 18);
        if (i % 2 === 0) layer.blob(ox, oy, 5, 4, orange);
        else layer.blob(ox, oy, 4, 4, purple);
        layer.dot(ox, oy - 5, leaf[3]);
      }
      crowd.slice(0, 3).forEach((look, i) => {
        const px = 26 + i * 68 + Math.sin(t * 3 + i) * 10;
        stampMiniPerson(layer, look, px, 86 - Math.abs(Math.sin(t * 6 + i)) * 5, t, i, i > 1);
      });
    } else if (endingId === 'cats') {
      // Throne room lovingly taken over by cats!
      drawPlaster(layer, 0, 0, w, 62);
      drawHallWindows();
      drawPlanks(layer, 0, 62, w, 34, 6);
      layer.rect(12, 68, w - 24, 18, red[2]);
      layer.rect(12, 68, w - 24, 1, gold[3]);
      // Big royal throne on left - occupied by a giant sleeping cream cat!
      layer.outlined((p) => {
        p.rect(22, 32, 30, 44, gold[2]);
        p.rect(25, 36, 24, 34, red[2]);
        p.rect(20, 56, 34, 12, gold[3]);
      });
      // King happily sitting on a tiny wooden stool next to the throne
      layer.outlined((p) => p.rect(68, 72, 14, 10, wood[3]));
      stampMiniKing(layer, 75, 78, { hop: Math.sin(t * 2) * 0.5, goldLevel: 3 });
      // Five cute pixel cats lounging everywhere!
      const drawCat = (cx, cy, ramp, idx) => {
        const wag = Math.round(Math.sin(t * 3.5 + idx) * 2);
        layer.outlined((p) => {
          p.blob(cx, cy, 7, 4.5, ramp);
          p.blob(cx - 5, cy - 4, 4, 3.5, ramp);
          p.rect(cx - 8, cy - 8, 2, 3, ramp[2]);
          p.rect(cx - 4, cy - 8, 2, 3, ramp[2]);
          p.dot(cx - 6, cy - 4, OUTLINE);
          p.dot(cx - 3, cy - 4, OUTLINE);
          p.line(cx + 6, cy, cx + 10, cy - 4 + wag, ramp[2]);
        });
      };
      drawCat(38, 55, plaster, 0); // on the throne!
      drawCat(112, 78, orange, 1);
      drawCat(142, 74, black, 2);
      drawCat(166, 82, white, 3);
      drawCat(126, 56, brown, 4);
      // Floating pink purr-hearts
      for (let i = 0; i < 6; i += 1) {
        const p = (t * 0.5 + i * 0.17) % 1;
        const hx = Math.round(34 + i * 26);
        const hy = Math.round(52 - p * 30);
        layer.map(['.r.r.', 'rrrrr', '.rrr.', '..r..'], { r: rose[3] }, hx, hy);
      }
    } else if (endingId === 'baker') {
      // Warm golden royal bakery with towering 5-tier cake!
      drawBricks(layer, 0, 0, w, 62, warm);
      drawPlanks(layer, 0, 62, w, 34, 6);
      // Warm glowing oven on the left
      layer.outlined((p) => {
        p.rect(10, 34, 32, 38, stone[2]);
        p.blob(26, 54, 10, 9, orange, 0.2);
        p.blob(26, 56, 6, 5, gold, 0.3);
      });
      // Towering 4-tier royal cake in center!
      const cakeX = 96;
      const rollIn = smooth(shareOf(t, 0, 1.8));
      const cx = Math.round(210 - (210 - cakeX) * rollIn);
      layer.outlined((p) => {
        p.rect(cx - 22, 64, 44, 14, plaster[4]);
        p.rect(cx - 22, 64, 44, 3, rose[4]);
        p.rect(cx - 16, 50, 32, 14, orange[4]);
        p.rect(cx - 16, 50, 32, 3, white[4]);
        p.rect(cx - 11, 38, 22, 12, rose[3]);
        p.rect(cx - 11, 38, 22, 3, white[4]);
        p.rect(cx - 6, 28, 12, 10, gold[4]);
        // Candle flame flickering!
        p.rect(cx - 1, 21, 2, 7, red[3]);
        const fl = Math.sin(t * 14) > 0 ? 1 : 0;
        p.rect(cx - 1, 17 - fl, 2, 4, gold[4]);
        p.dot(cx, 16 - fl, white[4]);
      });
      // King wearing a tall baker hat!
      stampMiniKing(layer, 56, 82, { hat: 'baker', hop: Math.abs(Math.sin(t * 3)) * 2, goldLevel: 3 });
      crowd.slice(0, 2).forEach((look, i) => stampMiniPerson(layer, look, 146 + i * 24, 82, t, i, true));
      // Warm rising aroma steam & golden rolls
      for (let i = 0; i < 8; i += 1) {
        const p = (t * 0.45 + i * 0.13) % 1;
        layer.rect(Math.round(74 + i * 8 + Math.sin(p * 6) * 2), Math.round(30 - p * 22), 2, 2, white[4]);
      }
    } else if (endingId === 'golden') {
      // Glittering vault overflowing with mountains of gold!
      drawBricks(layer, 0, 0, w, 66, warm);
      drawPlanks(layer, 0, 66, w, 30, 6);
      // Mountains of gold coins
      [[38, 86, 42, 28], [154, 86, 46, 32], [96, 88, 56, 22]].forEach(([gx, gy, rx, ry]) => {
        layer.outlined((p) => p.blob(gx, gy, rx, ry, gold, 0.1));
      });
      // Sparkles & raining coins!
      for (let i = 0; i < 20; i += 1) {
        const cx = Math.floor(noiseAt(i, 5) * w);
        const cy = Math.floor((noiseAt(i, 6) * 90 + t * 28) % 88);
        layer.rect(cx, cy, 3, 2, gold[4]);
        layer.dot(cx, cy, white[4]);
      }
      stampMiniKing(layer, 96, 76, { hop: Math.abs(Math.sin(t * 3.5)) * 2.5, goldLevel: 6 });
      // Twinkling star glints
      for (let i = 0; i < 8; i += 1) {
        const pulse = Math.sin(t * 5 + i * 1.2);
        if (pulse > 0.3) {
          const sx = Math.floor(18 + noiseAt(i, 2) * 156);
          const sy = Math.floor(20 + noiseAt(i, 3) * 58);
          layer.rect(sx - 2, sy, 5, 1, white[4]);
          layer.rect(sx, sy - 2, 1, 5, white[4]);
        }
      }
    } else if (endingId === 'sea') {
      // Sunset harbour with royal ships & leaping fish!
      drawSkyBg([purple[3], rose[3], orange[4], gold[4]]);
      layer.blob(146, 38, 12, 12, gold, 0.25);
      // Sparkling sea
      layer.rect(0, 44, w, 52, blue[2]);
      layer.rect(0, 44, w, 2, gold[4]);
      for (let i = 0; i < 24; i += 1) {
        const wx = Math.floor((noiseAt(i, 1) * w + t * 14) % w);
        layer.rect(wx, 48 + (i % 7) * 6, 8, 1, i % 3 ? blue[4] : gold[4]);
      }
      // Big royal ship gliding smoothly from left
      const shipX = Math.round(74 + Math.sin(t * 1.1) * 12);
      const bob = Math.round(Math.sin(t * 2.6) * 2);
      layer.outlined((p) => {
        p.shape([[shipX - 30, 62 + bob], [shipX + 34, 62 + bob], [shipX + 24, 76 + bob], [shipX - 24, 76 + bob]], wood);
        p.rect(shipX - 2, 22 + bob, 4, 40, wood[3]);
        p.shape([[shipX + 2, 24 + bob], [shipX + 28, 38 + bob], [shipX + 2, 54 + bob]], white);
        p.rect(shipX + 4, 34 + bob, 14, 4, red[3]);
        // fluttering pennant
        p.rect(shipX - 10, 22 + bob, 10, 3, red[3]);
      });
      stampMiniKing(layer, shipX - 10, 66 + bob, { hat: 'captain', goldLevel: 4 });
      // Leaping shiny cod!
      const lp = (t * 0.6) % 1;
      const fx = Math.round(136 + lp * 32);
      const fy = Math.round(68 - arch(lp) * 24);
      layer.outlined((p) => p.blob(fx, fy, 5, 2.5, teal));
      // Wheeling gulls
      for (let i = 0; i < 4; i += 1) {
        const gx = Math.floor((20 + i * 44 + t * 16) % w);
        const gy = 14 + i * 5 + Math.round(Math.sin(t * 5 + i) * 2);
        layer.line(gx - 3, gy, gx, gy + 2, white[4]);
        layer.line(gx, gy + 2, gx + 3, gy, white[4]);
      }
    } else if (endingId === 'sleepy') {
      // Starry night in cozy tower with pillow mountain & floating Zzz!
      for (let y = 0; y < 60; y += 1) layer.rect(0, y, w, 1, y < 26 ? blue[0] : blue[1]);
      for (let i = 0; i < 26; i += 1) {
        const sx = Math.floor(noiseAt(i, 7) * w);
        const sy = Math.floor(noiseAt(i, 3) * 44);
        layer.dot(sx, sy, Math.sin(t * 2.5 + i) > 0.4 ? white[4] : gold[4]);
      }
      layer.blob(154, 18, 10, 10, gold, 0.2);
      layer.blob(158, 16, 8, 8, [blue[0]]);
      drawPlanks(layer, 0, 60, w, 36, 6);
      // Giant royal canopy bed & pillow pile
      layer.outlined((p) => {
        p.rect(46, 52, 86, 28, wood[2]);
        p.rect(50, 56, 78, 18, purple[2]);
        p.rect(50, 56, 78, 4, purple[4]);
        p.blob(66, 56, 12, 6, white, 0.1);
        p.blob(82, 54, 10, 5, plaster, 0.1);
      });
      // Peaceful sleeping king (eyes closed, gentle breathing!)
      stampMiniKing(layer, 76, 68, { eyesClosed: true, hop: Math.sin(t * 1.4) * 0.6, goldLevel: 3 });
      // Floating Z z z bubbles
      for (let i = 0; i < 4; i += 1) {
        const p = (t * 0.35 + i * 0.25) % 1;
        const zx = Math.round(86 + p * 22 + Math.sin(p * 6) * 3);
        const zy = Math.round(44 - p * 32);
        layer.map(['wwww', '..w.', '.w..', 'wwww'], { w: gold[4] }, zx, zy);
      }
    } else if (endingId === 'strict') {
      // Spotless geometric hall with straight lines & giant NO seal!
      drawPlaster(layer, 0, 0, w, 62);
      drawHallWindows();
      drawPlanks(layer, 0, 62, w, 34, 6);
      // Perfectly stacked logs & tidy banners
      for (let x = 20; x < 180; x += 28) {
        layer.rect(x, 6, 8, 22, stone[2]);
        layer.rect(x - 1, 6, 10, 2, gold[3]);
      }
      // Giant red wax stamp bouncing down!
      const drop = Math.abs(Math.sin(t * 2.2)) * 8;
      layer.outlined((p) => {
        p.blob(142, 40 - drop, 16, 16, red);
        p.rect(134, 36 - drop, 16, 8, gold[4]);
      });
      stampMiniKing(layer, 56, 80, { goldLevel: 4 });
      // Visitors lined up in perfectly straight rows
      crowd.slice(0, 3).forEach((look, i) => stampMiniPerson(layer, look, 102 + i * 24, 82, 0, i, true));
    } else if (endingId === 'unpaid') {
      // Bustling happy village bringing loaves & turnips while a moth flutters out of the king's purse!
      drawSkyBg([blue[3], blue[4], '#c9eef8', '#f4f6d8']);
      for (let x = 0; x < w; x += 1) layer.rect(x, Math.round(52 - 3 * Math.sin(x / 20)), 1, 20, grass[3]);
      layer.rect(0, 64, w, 32, plaster[2]);
      stampMiniKing(layer, 54, 82, { hop: Math.abs(Math.sin(t * 2.4)) * 1.5, goldLevel: 1 });
      // Fluttering little moth escaping from royal pocket!
      const mx = Math.round(68 + Math.sin(t * 3.5) * 14);
      const my = Math.round(56 - ((t * 10) % 34));
      const flap = Math.sin(t * 24) > 0 ? 1 : 0;
      layer.rect(mx - 3, my - flap, 3, 2, plaster[4]);
      layer.rect(mx + 1, my - flap, 3, 2, plaster[4]);
      layer.dot(mx, my, brown[1]);
      // Happy grateful townsfolk bringing bread & flowers
      crowd.slice(0, 3).forEach((look, i) => {
        stampMiniPerson(layer, look, 104 + i * 26, 84 - (i % 2) * 3, t, i, true);
      });
    } else {
      // 'collector': Grand sunlit trophy gallery overflowing with glittering curios!
      drawBricks(layer, 0, 0, w, 62, warm);
      drawPlanks(layer, 0, 62, w, 34, 6);
      // Two glowing shelves packed with colourful pixel curios
      for (const sy of [28, 52]) {
        layer.rect(10, sy, w - 20, 4, wood[3]);
        layer.rect(10, sy, w - 20, 1, wood[4]);
        for (let sx = 22; sx < w - 20; sx += 24) {
          const ramp = [gold, purple, teal, red, orange, blue, green][Math.floor(sx / 24) % 7];
          const bounce = Math.sin(t * 3.5 + sx) > 0.7 ? 2 : 0;
          layer.outlined((p) => p.blob(sx, sy - 7 - bounce, 5, 6, ramp));
        }
      }
      stampMiniKing(layer, 96, 84, { hop: Math.abs(Math.sin(t * 3)) * 2, goldLevel: 5 });
      crowd.slice(0, 2).forEach((look, i) => stampMiniPerson(layer, look, 38 + i * 116, 86, t, i, i === 1));
      for (let i = 0; i < 12; i += 1) {
        const sx = Math.floor(14 + noiseAt(i, 4) * 164);
        const sy = Math.floor(10 + noiseAt(i, 5) * 60);
        if (Math.sin(t * 5 + i) > 0.35) {
          layer.rect(sx - 1, sy, 3, 1, white[4]);
          layer.rect(sx, sy - 1, 1, 3, gold[4]);
        }
      }
    }

    if (isDark) {
      // Mysterious dark silhouette for locked endings in the King's Book
      layer.context.fillStyle = 'rgba(29, 18, 48, 0.82)';
      layer.context.fillRect(0, 0, w, h);
    }

    layer.context.strokeStyle = OUTLINE;
    layer.context.strokeRect(0.5, 0.5, w - 1, h - 1);

    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(layer.canvas, 0, 0, canvas.width, canvas.height);
  }

  // ---- Main Reign kingdom part
  const emptyTraits = () => Object.fromEntries(TRAITS.map((k) => [k, 0]));
  const isChapterRecord = (c) => fits(c, {
    number: wholeFrom(1), day: wholeFrom(1), title: '', lines: [''], royalName: '', theme: '', season: '', cast: [''],
  });

  class Reign {
    constructor() {
      this.example = {
        traits: Object.fromEntries(TRAITS.map((k) => [k, 0])),
        sleepy: 0,
        bookNumber: wholeFrom(1),
        chapters: [isChapterRecord],
        weekPeople: listed(wholeFrom(0)),
        weekYes: wholeFrom(0),
        weekNo: wholeFrom(0),
        pendingChapter: maybe(wholeFrom(0)),
        pendingEnding: maybe(''),
        lastChapterDay: wholeFrom(0),
        lastEndingDay: wholeFrom(0),
        seenChapters: wholeFrom(0),
      };
      this.traits = emptyTraits();
      this.sleepy = 0;
      this.bookNumber = 1;
      this.chapters = [];
      this.weekPeople = {};
      this.weekYes = 0;
      this.weekNo = 0;
      this.pendingChapter = 0;
      this.pendingEnding = '';
      this.lastChapterDay = 0;
      this.lastEndingDay = 0;
      this.seenChapters = 0;
      this.activeAnim = null; // { kind: 'chapter' | 'ending', ... }
      this.bookTab = 'chronicle';
      this.buildWindows();
      kingsBook.addPage({
        id: 'reign',
        title: 'Reign',
        order: 3,
        isShown: () => kingdom.day >= 2 || this.chapters.length > 0 || readUnlocked().size > 0,
        hasNews: () => this.chapters.length > this.seenChapters,
        show: (page, foot) => this.showBookPage(page, foot),
      });
    }

    buildWindows() {
      this.chapterWin = new KingdomWindow({ id: 'reign-chapter', title: 'The Royal Chronicle', close: 'Turn the page', className: 'reign-chapter-win' });
      this.chapterWin.onClose = () => {
        this.activeAnim = null;
        if (this.pendingChapter) {
          this.pendingChapter = 0;
          this.seenChapters = Math.max(this.seenChapters, this.chapters.length);
        }
      };

      this.endingWin = new KingdomWindow({ id: 'reign-ending', title: 'The End of the Book', close: 'Close', className: 'reign-ending-win' });
      this.endingWin.onClose = () => {
        this.activeAnim = null;
      };
    }

    start() {
      this.claimHeirloom();
      // Re-queue any chapter or ending that was open when the page was reloaded!
      if (this.pendingChapter > 0) {
        const chap = this.chapters.find((c) => c.number === this.pendingChapter);
        if (chap) windowQueue.add('calm', () => this.openChapter(chap));
        else this.pendingChapter = 0;
      }
      if (this.pendingEnding && this.pendingEnding in ENDING_BY_ID) {
        const id = this.pendingEnding;
        windowQueue.add('calm', () => this.openEnding(id, { isLive: true }));
      }
    }

    // ---- Quiet character scoring
    addTrait(key, amount) {
      if (key === 'sleepy') {
        this.sleepy = Math.max(0, this.sleepy + amount);
      } else if (key in this.traits) {
        this.traits[key] = Math.max(0, this.traits[key] + amount);
      }
    }

    answered(request, accepted, differences) {
      const side = accepted ? 'yes' : 'no';
      if (accepted) this.weekYes += 1;
      else this.weekNo += 1;

      if (!isVillager(request) && request.name) {
        const key = idOf(request.name);
        const weight = accepted ? 2 : 1;
        this.weekPeople[key] = (this.weekPeople[key] ?? 0) + weight;
      }

      // 1. Hand-crafted table
      const id = request.id;
      const hand = TRAIT_BY_REQUEST[id];
      if (hand?.[side]) {
        for (const [k, v] of Object.entries(hand[side])) this.addTrait(k, v);
        return;
      }

      // 2. General heuristic by kind, type, animal, change, effect, and words
      const guest = kingdom.audience?.guestBook?.guests?.get(id);
      if (guest?.kind === 'gamble') this.addTrait(accepted ? 'chaotic' : 'strict', 2);
      if (guest?.kind === 'collector') this.addTrait(accepted ? 'chaotic' : 'rich', 1);
      if (guest?.type === 'odd') this.addTrait(accepted ? 'chaotic' : 'strict', 1);
      if (guest?.isAnimal || request.look?.animal) this.addTrait(accepted ? 'animals' : 'strict', accepted ? 2 : 1);

      if (accepted && request.effect) {
        const eff = { animals: 'animals', odd: 'chaotic', gold: 'rich', bread: 'hungry', pier: 'seafarer', night: 'strict' }[request.effect];
        if (eff) this.addTrait(eff, 3);
      }

      const delta = Object.fromEntries((differences ?? []).map(({ key, difference }) => [key, difference]));
      if ((delta.gold ?? 0) > 0) this.addTrait('rich', 1);
      if ((delta.gold ?? 0) < 0 && (delta.people ?? 0) > 0) this.addTrait('kind', 2);
      if ((delta.bread ?? 0) > 0) this.addTrait('hungry', 2);
      if ((delta.bread ?? 0) < 0 && (delta.people ?? 0) > 0) { this.addTrait('kind', 1); this.addTrait('hungry', 1); }
      if ((delta.people ?? 0) < 0 && (delta.gold ?? 0) > 0) { this.addTrait('strict', 2); this.addTrait('rich', 1); }
      if (!accepted) this.addTrait('strict', 1);

      const words = `${request.name ?? ''} ${request.words ?? ''}`.toLowerCase();
      if (accepted) {
        if (/\b(ship|sea|sail|pirate|fish|cod|harbour|pier|anchor|wave)\b/.test(words)) this.addTrait('seafarer', 2);
        if (/\b(pie|cake|soup|bread|cheese|bun|loaf|sausage|cook|bake|honey)\b/.test(words)) this.addTrait('hungry', 2);
        if (/\b(cat|dog|goose|hen|duck|cow|sheep|bird|owl|fox|bear|mouse|frog|goat)\b/.test(words)) this.addTrait('animals', 2);
        if (/\b(sleep|nap|bed|snore|yawn|pillow|quiet|rest)\b/.test(words)) this.addTrait('sleepy', 2);
      }
    }

    visited(place) {
      const map = { kitchen: 'hungry', harbour: 'seafarer', inn: 'kind', garden: 'kind', cellar: 'chaotic', trophies: 'chaotic' };
      if (map[place]) this.addTrait(map[place], 1);
    }

    did(deed, amount = 1) {
      if (deed === 'roll' || deed === 'goldenRoll') this.addTrait('hungry', Math.min(2, amount));
      else if (deed === 'fish' || deed === 'cod' || deed === 'boot') this.addTrait('seafarer', 2);
      else if (deed === 'dust') this.addTrait('strict', 1);
    }

    // What was told about the people of the last king, see fates.js.
    get lastFates() {
      return readDynasty().kings.at(-1)?.fates ?? [];
    }

    // What the last king has left behind comes on the first day of the new one.
    claimHeirloom() {
      const dynasty = readDynasty();
      const { pendingHeirloom: heirloom } = dynasty;
      if (kingdom.day > 2 || !heirloom) return;
      if (heirloom.kind === 'keepsake' && KEEPSAKE_FACTS.some(([fact]) => fact === heirloom.id)) {
        kingdom.learn(heirloom.id);
        kingdom.places?.announce('Heirloom kept from the last reign!', { isKept: true });
      }
      dynasty.pendingHeirloom = null;
      writeDynasty(dynasty);
    }

    // ---- Snapshot of current reign metrics for titles, sentences, and ending selection
    snapshot(day = kingdom.day) {
      const stock = kingdom.stockBar.amounts();
      const top = [...TRAITS].sort((a, b) => this.traits[b] - this.traits[a])[0];
      const leadKeys = Object.entries(this.weekPeople).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k]) => k);
      const leadNames = leadKeys.map((k) => {
        const album = kingdom.part('album');
        if (album?.people?.has(k)) return album.people.get(k).name;
        const guest = kingdom.audience?.guestBook?.guests?.get(k);
        return guest?.name;
      }).filter(Boolean);
      // Optional check for named story endings from tales.js
      let recentTale = '';
      if (typeof TALE_NAMES !== 'undefined' && typeof foundEndings !== 'undefined') {
        foundEndings.learn();
        const firstFound = [...foundEndings.names].filter((name) => chronicle.chapters[name.split(':')[0]] === name.split(':')[1]).at(-1); // the names are those of all kingdoms so far
        if (firstFound && typeof ENDINGS !== 'undefined') {
          const [cid, ans] = firstFound.split(':');
          recentTale = ENDINGS[cid]?.[ans] ?? '';
        }
      }
      return {
        day,
        season: seasonNow(),
        stock,
        traits: { ...this.traits },
        sleepy: this.sleepy,
        top,
        weekYes: this.weekYes,
        weekNo: this.weekNo,
        leadKeys,
        leadNames,
        metCount: Object.keys(chronicle.people).length,
        bestRow: chronicle.bestRow,
        gained: chronicle.gained,
        spent: chronicle.spent,
        deeds: chronicle.deeds,
        visits: chronicle.visits,
        ships: kingdom.fleet?.ships.length ?? 0,
        kept: kingdom.errands?.kept.length ?? 0,
        trophies: TROPHY_GIFTS.filter((gift) => isTrophyFound(gift, kingdom.audience.guestBook.planner.history)).length,
        recentTale,
        has: (f) => kingdom.has(f),
        met: (id) => Boolean(chronicle.people[id]),
      };
    }

    // ---- Generate weekly chapter (every 7 days) & grand ending (every 28 days)
    evening(day) {
      if (day > 0 && day % 7 === 0 && day !== this.lastChapterDay) {
        this.lastChapterDay = day;
        const chap = this.createChapter(day);
        this.chapters.push(chap);
        this.pendingChapter = chap.number;
        this.weekPeople = {};
        this.weekYes = 0;
        this.weekNo = 0;
        windowQueue.add('evening', () => this.openChapter(chap));
      }
      if (day > 0 && day % 28 === 0 && day !== this.lastEndingDay) {
        this.lastEndingDay = day;
        const endingId = this.pickEnding();
        this.pendingEnding = endingId;
        saveUnlocked(endingId);
        windowQueue.add('evening', () => this.openEnding(endingId, { isLive: true }));
      }
    }

    createChapter(day) {
      const snap = this.snapshot(day);
      const usedTitles = new Set(this.chapters.map((c) => c.title));
      const matchingTitles = CHAPTER_TITLES.filter((t) => !usedTitles.has(t.title) && t.test(snap));
      const chosenTitle = (matchingTitles[0] ?? CHAPTER_TITLES.at(-1)).title;

      const usedLines = new Set(this.chapters.slice(-2).flatMap((c) => c.lines));
      const candidates = CHAPTER_SENTENCES.filter((s) => s.test(snap));
      const lines = [];
      for (const entry of candidates) {
        const line = entry.text(snap);
        if (!usedLines.has(line) && !lines.includes(line)) lines.push(line);
        if (lines.length === 3) break;
      }
      while (lines.length < 3) lines.push(CHAPTER_SENTENCES[CHAPTER_SENTENCES.length - 1 - lines.length].text(snap));

      const theme = snap.top === 'seafarer' || (snap.has('harbour-open') && snap.ships >= 2) ? 'seafarer'
        : snap.sleepy >= 6 && snap.traits[snap.top] < 10 ? 'sleepy'
        : snap.top === 'strict' || snap.top === 'rich' ? 'hall'
        : snap.top === 'hungry' ? 'hungry'
        : 'meadow';

      return {
        number: this.chapters.length + 1,
        day,
        title: chosenTitle,
        lines,
        royalName: royalNameFor(snap),
        theme,
        season: snap.season,
        cast: snap.leadNames.length ? snap.leadNames : Object.keys(chronicle.people).slice(-3),
      };
    }

    pickEnding() {
      const snap = this.snapshot(kingdom.day);
      const { traits, stock, trophies, sleepy, visits } = snap;
      const totalVisits = Object.values(visits).reduce((a, b) => a + b, 0);

      // Score all 10 endings cleanly so different playstyles produce distinct, deserved endings!
      const scores = {
        good: traits.kind * 1.15 + Math.floor(stock.people / 12) + snap.kept * 2,
        chaos: traits.chaotic * 1.2 + (snap.has('balloon-in-sky') ? 5 : 0) + (snap.has('dragon-in-hall') ? 5 : 0),
        cats: traits.animals * 1.25 + (snap.has('cat-in-hall') ? 8 : 0) + (snap.met('marmalade') ? 5 : 0),
        baker: traits.hungry * 1.2 + Math.floor(stock.bread / 15) + Math.floor((snap.deeds.roll ?? 0) / 5),
        golden: traits.rich * 1.1 + Math.floor(stock.gold / 90),
        sea: traits.seafarer * 1.35 + snap.ships * 4 + (snap.deeds.fish ?? 0) * 2,
        sleepy: sleepy * 2.4 + (totalVisits <= 2 ? 12 : 0) + (chronicle.yes + chronicle.no < 140 ? 4 : 0),
        strict: traits.strict * 1.15 + (chronicle.no > chronicle.yes ? 12 : 0),
        unpaid: (stock.gold <= 22 ? 24 : stock.gold <= 40 ? 10 : 0) + Math.floor((chronicle.spent.gold ?? 0) / 50),
        collector: trophies >= 12 ? 16 + trophies * 1.5 : trophies * 1.1,
      };
      const unlocked = readUnlocked();
      // Gently prefer an ending the player hasn't seen yet when scores are close (within 4 points)
      const sorted = Object.entries(scores).sort((a, b) => (b[1] + (unlocked.has(b[0]) ? 0 : 2.5)) - (a[1] + (unlocked.has(a[0]) ? 0 : 2.5)));
      return sorted[0][0];
    }

    // ---- Open Chapter Book Window (every 7 days or re-read from King's Book)
    openChapter(chap) {
      const win = this.chapterWin;
      win.mustChoose = false;
      win.title.textContent = `Chapter ${chap.number} of the Reign`;
      win.body.replaceChildren();
      win.foot.replaceChildren();

      const spread = document.createElement('div');
      spread.className = 'reign-chapter-spread';

      const artWrap = document.createElement('div');
      artWrap.className = 'reign-chapter-art';
      const canvas = document.createElement('canvas');
      canvas.width = 504;
      canvas.height = 228;
      canvas.setAttribute('aria-hidden', 'true');
      artWrap.append(canvas);

      const textCol = document.createElement('div');
      textCol.className = 'reign-chapter-text';
      const h3 = document.createElement('h3');
      h3.textContent = `Chapter ${chap.number}: ${chap.title}`;
      const byline = document.createElement('p');
      byline.className = 'reign-royal-name';
      byline.textContent = `Days ${Math.max(1, chap.day - 6)} to ${chap.day}  /  ${chap.royalName}`;
      const list = document.createElement('div');
      list.className = 'reign-chapter-lines';
      chap.lines.forEach((line) => {
        const p = document.createElement('p');
        p.textContent = line;
        list.append(p);
      });
      const byname = kingdom.part('byname')?.rowOfDay(chap.day); // what the town calls him since that evening
      textCol.append(h3, byline, list, ...(byname ? [byname] : []));
      spread.append(artWrap, textCol);
      win.body.append(spread);

      const footHint = document.createElement('span');
      footHint.className = 'reign-chapter-hint';
      footHint.textContent = `Book ${this.bookNumber} - Recorded in the King's Book under Reign.`;
      win.foot.append(footHint);

      this.activeAnim = { kind: 'chapter', canvas, chap, time: 0 };
      drawChapterScene(canvas, chap, 0);
      sound.play('scroll', { volume: 0.4 });
      sound.play('lute', { volume: 0.25, delay: 0.2 });
      win.open();
      win.closeButton.focus({ focusVisible: false });
      return win;
    }

    // ---- Open Grand Animated Ending Window (Day 28, 56... or "Watch again" from King's Book)
    openEnding(endingId, { isLive = false } = {}) {
      const info = ENDING_BY_ID[endingId] ?? REIGN_ENDINGS[0];
      const win = this.endingWin;
      win.mustChoose = isLive;
      win.title.textContent = isLive ? `End of Book ${this.bookNumber}` : info.title;
      win.body.replaceChildren();
      win.foot.replaceChildren();

      const stage = document.createElement('div');
      stage.className = 'reign-ending-stage';
      const canvas = document.createElement('canvas');
      canvas.width = 576;
      canvas.height = 288;
      canvas.setAttribute('role', 'img');
      canvas.setAttribute('aria-label', `${info.title}: ${info.line}`);

      const banner = document.createElement('div');
      banner.className = 'reign-ending-banner';
      const titleEl = document.createElement('h3');
      titleEl.textContent = info.title;
      const lineEl = document.createElement('p');
      lineEl.textContent = info.line;
      banner.append(titleEl, lineEl);

      const choiceBox = document.createElement('div');
      choiceBox.className = 'reign-ending-choices';
      choiceBox.hidden = true;

      stage.append(canvas, banner, choiceBox);
      win.body.append(stage);

      const castNames = Object.entries(chronicle.people)
        .sort((a, b) => (b[1].yes + b[1].no) - (a[1].yes + a[1].no))
        .slice(0, 4)
        .map(([k]) => k);

      const revealChoices = () => {
        banner.classList.add('is-shown');
        choiceBox.hidden = false;
        skipBtn.hidden = true;
      };

      const skipBtn = document.createElement('button');
      skipBtn.type = 'button';
      skipBtn.className = 'answer';
      skipBtn.innerHTML = '<span class="face">Skip scene</span>';
      skipBtn.addEventListener('click', () => {
        if (this.activeAnim) this.activeAnim.time = 9.5;
        revealChoices();
      });

      if (isLive) {
        const ruleOn = document.createElement('button');
        ruleOn.type = 'button';
        ruleOn.className = 'answer accept';
        ruleOn.innerHTML = '<span class="face">Rule on</span>';
        ruleOn.addEventListener('click', () => {
          this.pendingEnding = '';
          this.bookNumber += 1;
          win.mustChoose = false;
          win.close();
          kingdom.places?.announce(`Book ${this.bookNumber} of your reign begins!`, { isKept: true });
        });

        const nextKing = document.createElement('button');
        nextKing.type = 'button';
        nextKing.className = 'answer refuse';
        nextKing.innerHTML = '<span class="face">The next king</span>';
        nextKing.addEventListener('click', () => this.showHeirloomStep(choiceBox, info));

        const note = document.createElement('p');
        note.className = 'reign-choice-note';
        note.textContent = 'Rule on keeps everything as it is. The next king begins a fresh kingdom with one heirloom, and your ending stays in the book.';
        const fates = kingdom.part('fates')?.buttonFor({ book: this.bookNumber, endingId, stage, win });
        choiceBox.append(note, ...(fates ? [fates] : []), ruleOn, nextKing);
        win.foot.append(skipBtn);
      } else {
        const done = document.createElement('button');
        done.type = 'button';
        done.className = 'answer accept';
        done.innerHTML = '<span class="face">Back to book</span>';
        done.addEventListener('click', () => win.close());
        choiceBox.append(done);
        win.foot.append(skipBtn);
      }

      this.activeAnim = {
        kind: 'ending',
        canvas,
        endingId,
        castNames,
        time: 0,
        played: new Set(),
        sounds: info.sounds ?? [],
        onReveal: revealChoices,
        revealed: false,
      };
      drawEndingScene(canvas, endingId, castNames, 0);
      if (wantsLessMotion.matches) revealChoices();
      win.open();
      return win;
    }

    // ---- Two-step safe flow for "The next king" (pick heirloom -> explicit second confirmation -> never lose anything on cancel!)
    showHeirloomStep(container, endingInfo) {
      container.replaceChildren();
      container.parentElement.classList.add('is-choosing'); // the picture makes room
      sound.play('scroll', { volume: 0.35 });

      // Gather available heirlooms: the keepsakes of the hall
      const options = [];
      for (const [fact, label] of KEEPSAKE_FACTS) {
        if (kingdom.has(fact)) options.push({ kind: 'keepsake', id: fact, title: label, sub: 'Keepsake of the hall' });
      }
      if (options.length === 0) options.push({ kind: 'nothing', id: 'slippers', title: 'The old slippers', sub: 'Still warm' });

      let chosen = options[0];
      const heading = document.createElement('p');
      heading.className = 'reign-choice-note';
      heading.textContent = 'Step 1 of 2: Choose one heirloom to pass down to the next king (nothing is lost yet):';

      const grid = document.createElement('div');
      grid.className = 'reign-heirloom-grid';
      const cards = options.slice(0, 12).map((opt) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'book-tab reign-heirloom-btn';
        card.textContent = opt.title;
        card.setAttribute('aria-pressed', String(opt === chosen));
        card.addEventListener('click', () => {
          chosen = opt;
          cards.forEach((c, i) => c.setAttribute('aria-pressed', String(options[i] === chosen)));
          sound.play('button', { volume: 0.25 });
        });
        grid.append(card);
        return card;
      });

      const back = document.createElement('button');
      back.type = 'button';
      back.className = 'answer accept';
      back.innerHTML = '<span class="face">Cancel, keep ruling</span>';
      back.addEventListener('click', () => {
        this.pendingEnding = '';
        this.bookNumber += 1;
        this.endingWin.mustChoose = false;
        this.endingWin.close();
      });

      const next = document.createElement('button');
      next.type = 'button';
      next.className = 'answer refuse';
      next.innerHTML = '<span class="face">Continue to confirm</span>';
      next.addEventListener('click', () => this.showConfirmStep(container, endingInfo, chosen));

      container.append(heading, grid, back, next);
    }

    showConfirmStep(container, endingInfo, heirloom) {
      container.replaceChildren();
      sound.play('refuse', { volume: 0.25 });

      const warn = document.createElement('p');
      warn.className = 'reign-choice-note is-warn';
      warn.textContent = `Step 2 of 2 - Are you sure? A brand-new kingdom will start on Day 1 keeping "${heirloom.title}". This king stays in the book as "${endingInfo.title}". All current stock, buildings, and stories will begin fresh.`;

      const keepBtn = document.createElement('button');
      keepBtn.type = 'button';
      keepBtn.className = 'answer accept';
      keepBtn.innerHTML = '<span class="face">No, keep this kingdom</span>';
      keepBtn.addEventListener('click', () => {
        this.pendingEnding = '';
        this.bookNumber += 1;
        this.endingWin.mustChoose = false;
        this.endingWin.close();
      });

      const confirmBtn = document.createElement('button');
      confirmBtn.type = 'button';
      confirmBtn.className = 'answer refuse';
      confirmBtn.innerHTML = '<span class="face">Yes, crown the next king</span>';
      confirmBtn.addEventListener('click', () => {
        const dynasty = readDynasty();
        dynasty.kings.push({
          number: dynasty.kings.length + 1,
          endingId: endingInfo.id,
          endingTitle: endingInfo.title,
          days: kingdom.day,
          heirloom: heirloom.title,
          fates: kingdom.part('fates')?.lastTexts ?? [],
        });
        dynasty.pendingHeirloom = { kind: heirloom.kind, id: heirloom.id, from: endingInfo.title };
        writeDynasty(dynasty);
        saveUnlocked(endingInfo.id);
        kingdomSave.startOver();
      });

      container.append(warn, keepBtn, confirmBtn);
    }

    // ---- Frame update for live chapter / ending canvases
    update(delta) {
      const anim = this.activeAnim;
      if (!anim) return;
      anim.time += delta;
      if (anim.kind === 'chapter') {
        drawChapterScene(anim.canvas, anim.chap, anim.time);
      } else if (anim.kind === 'ending') {
        drawEndingScene(anim.canvas, anim.endingId, anim.castNames, anim.time);
        for (const [at, sfx, vol] of anim.sounds) {
          if (anim.time >= at && !anim.played.has(at)) {
            anim.played.add(at);
            sound.play(sfx, { volume: vol });
          }
        }
        if (!anim.revealed && anim.time >= 6.8) {
          anim.revealed = true;
          anim.onReveal();
        }
      }
    }

    // ---- Page 'reign' (order 3) in the King's Book
    showBookPage(page, foot) {
      this.seenChapters = this.chapters.length;
      const unlocked = readUnlocked();
      const snap = this.snapshot(kingdom.day);
      kingsBook.note.textContent = `${this.chapters.length} ${this.chapters.length === 1 ? 'chapter' : 'chapters'}, ${unlocked.size} of ${REIGN_ENDINGS.length} endings`;

      page.replaceChildren();
      foot.replaceChildren();

      const makeTab = (id, label) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'book-tab';
        btn.textContent = label;
        btn.setAttribute('aria-pressed', String(this.bookTab === id));
        btn.addEventListener('click', () => {
          sound.play('scroll', { volume: 0.25 });
          this.bookTab = id;
          this.showBookPage(page, foot);
        });
        return btn;
      };
      foot.append(makeTab('chronicle', 'Chronicle'), makeTab('endings', `Endings (${unlocked.size}/${REIGN_ENDINGS.length})`));

      if (this.bookTab === 'endings') {
        this.renderEndingsGrid(page, unlocked);
      } else {
        this.renderChronicleTab(page, snap);
      }
    }

    renderChronicleTab(page, snap) {
      const header = document.createElement('div');
      header.className = 'reign-book-head';
      const title = document.createElement('h3');
      title.textContent = royalNameFor(snap);
      const nextChap = Math.ceil(Math.max(1, kingdom.day) / 7) * 7;
      const nextEnd = Math.ceil(Math.max(1, kingdom.day) / 28) * 28;
      const meta = document.createElement('p');
      meta.textContent = `Book ${this.bookNumber}  /  Next chapter: day ${nextChap}  /  Ending: day ${nextEnd}`;

      // Character bars
      const bars = document.createElement('div');
      bars.className = 'reign-traits';
      const maxVal = Math.max(8, ...Object.values(this.traits));
      for (const key of TRAITS) {
        const val = this.traits[key];
        const row = document.createElement('span');
        row.className = 'reign-trait';
        const share = Math.round((val / maxVal) * 100);
        row.innerHTML = `<b>${TRAIT_META[key].label}</b><span class="reign-bar"><i></i></span>`;
        Object.assign(row.querySelector('i').style, { width: `${share}%`, background: TRAIT_META[key].color });
        bars.append(row);
      }
      header.append(title, meta, bars);
      const judged = kingdom.part('quarrels')?.score.line;
      if (judged) {
        const verdicts = document.createElement('p');
        verdicts.textContent = `In quarrels: ${judged[0].toLowerCase()}${judged.slice(1)}.`;
        header.append(verdicts);
      }
      const names = kingdom.part('byname')?.bookList;
      if (names) header.append(names);
      page.append(header);
      kingdom.part('rumours')?.writeOn(page);
      kingdom.part('fates')?.writeOn(page);

      if (this.chapters.length === 0) {
        const empty = document.createElement('p');
        empty.className = 'reign-empty';
        empty.textContent = 'The scribes are still taking notes! Your first illustrated chapter opens on the evening of day 7.';
        page.append(empty);
        return;
      }

      const list = document.createElement('div');
      list.className = 'reign-chapter-list';
      [...this.chapters].reverse().forEach((chap) => {
        const card = document.createElement('article');
        card.className = 'reign-chapter-card';
        const thumb = document.createElement('canvas');
        thumb.width = 168;
        thumb.height = 76;
        drawChapterScene(thumb, chap, 1.5);
        const body = document.createElement('div');
        const h4 = document.createElement('h4');
        h4.textContent = `Chapter ${chap.number}: ${chap.title}`;
        const p = document.createElement('p');
        p.textContent = chap.lines.join(' ');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'answer accept reign-mini-btn';
        btn.innerHTML = '<span class="face">Open page</span>';
        btn.addEventListener('click', () => {
          kingsBook.window.close();
          this.openChapter(chap);
        });
        body.append(h4, p, btn);
        card.append(thumb, body);
        list.append(card);
      });
      page.append(list);
    }

    renderEndingsGrid(page, unlocked) {
      const grid = document.createElement('div');
      grid.className = 'reign-endings-grid';
      REIGN_ENDINGS.forEach((ending) => {
        const isFound = unlocked.has(ending.id);
        const card = document.createElement('article');
        card.className = `reign-ending-card${isFound ? '' : ' is-dark'}`;
        const thumb = document.createElement('canvas');
        thumb.width = 192;
        thumb.height = 96;
        drawEndingScene(thumb, ending.id, [], 4.2, { isDark: !isFound });
        const info = document.createElement('div');
        const h4 = document.createElement('h4');
        h4.textContent = isFound ? ending.title : '?';
        const p = document.createElement('p');
        p.textContent = isFound ? ending.line : ending.hint;
        info.append(h4, p);
        if (isFound) {
          const watch = document.createElement('button');
          watch.type = 'button';
          watch.className = 'answer accept reign-mini-btn';
          watch.innerHTML = '<span class="face">Watch again</span>';
          watch.addEventListener('click', () => {
            kingsBook.window.close();
            this.openEnding(ending.id, { isLive: false });
          });
          info.append(watch);
        }
        card.append(thumb, info);
        grid.append(card);
      });
      page.append(grid);
    }

    pack() {
      return {
        traits: { ...this.traits },
        sleepy: this.sleepy,
        bookNumber: this.bookNumber,
        chapters: this.chapters,
        weekPeople: { ...this.weekPeople },
        weekYes: this.weekYes,
        weekNo: this.weekNo,
        pendingChapter: this.pendingChapter,
        pendingEnding: this.pendingEnding,
        lastChapterDay: this.lastChapterDay,
        lastEndingDay: this.lastEndingDay,
        seenChapters: this.seenChapters,
      };
    }

    unpack(saved) {
      this.traits = { ...emptyTraits(), ...saved.traits };
      this.sleepy = saved.sleepy ?? 0;
      this.bookNumber = saved.bookNumber ?? 1;
      this.chapters = structuredClone(saved.chapters ?? []);
      this.weekPeople = { ...(saved.weekPeople ?? {}) };
      this.weekYes = saved.weekYes ?? 0;
      this.weekNo = saved.weekNo ?? 0;
      this.pendingChapter = saved.pendingChapter ?? 0;
      this.pendingEnding = saved.pendingEnding ?? '';
      this.lastChapterDay = saved.lastChapterDay ?? 0;
      this.lastEndingDay = saved.lastEndingDay ?? 0;
      this.seenChapters = saved.seenChapters ?? 0;
    }
  }

  kingdom.add('reign', new Reign());
}
