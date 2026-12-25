// What the town says in the evening about the bigger decisions of the day, one short line for a card, see news-cards.js.
// For every guest there is one entry for each visit in the order of his visits: the first from the cast or requests.js, the
// others from stories.js. "yes" is missing where the visit has a line somewhere else: in STORY_STARTS, EFFECT_NEWS,
// KEEPSAKE_NEWS or with a place on the map. "no" is only there when a refusal leads to something.
// A line must follow from what the guest has said, and it never promises anything that the game does not do.
const NEWS_LINES = {
  // ---- trade
  'ben-the-carpenter': [
    { no: 'The family without a house sleeps at the neighbours\u2019. It is loud there.' },
    { yes: 'The new school is open. All the desks wobble.', no: 'The children learn to count on sheep. One ran away at seven.' },
    { yes: 'Carts roll over the new bridge, and the cow has a day off.', no: 'The cow is still the bridge. She looks tired.' },
  ],
  'brother-ambrose': [
    {},
    { yes: 'Brother Ambrose came back with a bag of gold and both sandals.', no: 'Brother Ambrose carries his find round the hill once more.' },
    { yes: 'The old map was a soup recipe. Everybody had seconds.', no: 'Brother Ambrose boiled the map. It tasted of dust.' },
  ],
  'farmer-gus': [
    { yes: 'A whole cart of wheat rolled into the castle cellar.', no: 'Farmer Gus carried his wheat home again. You could hear it.' },
    { yes: 'The cats bought a whole cart of mice and paid at once.', no: 'The mice from the second cart have to carry it now.' },
  ],
  'poppy-the-baker': [
    { no: 'There is no smell of fresh bread at the gate. Everybody noticed.' },
    { yes: 'Buns with the king\u2019s face are sold out. The noses went first.', no: 'The new buns have the mayor\u2019s face. Nobody wants seconds.' },
  ],
  'woody-the-woodcutter': [
    { no: 'The squirrels still get lost. They asked for a map.' },
    { yes: 'Woody said sorry to every stump. It took all afternoon.', no: 'Woody was seen hugging a stump.' },
    { yes: 'Woody\u2019s cousin cut the trees. Woody said goodbye to each one by name.' },
    { yes: 'Everybody paid to see the squirrels work. One twig was upside down.', no: 'The squirrels are on strike. Their signs are tiny.' },
    { yes: 'Woody chops with both hands now, and eats with both, too.', no: 'One hand of Woody chops, the other one holds his hat.' },
  ],
  'bruna-the-blacksmith': [
    { yes: 'Bruna has a new anvil. The whole lane has heard about it.', no: 'Bruna hammers on a rock now. It is not a quiet rock.' },
    { yes: 'Every house bought new nails. Now the whole village hammers.', no: 'The village goes on using glue. Two chairs fell apart.' },
    { yes: 'The king has a new helmet. It has one small dent.', no: 'A goat with a helmet walked through the village.' },
  ],
  'big-otto-the-butcher': [
    { yes: 'The longest sausage went twice around the well. Everybody paid to see it.', no: 'Otto wears his sausages himself now. The dogs follow him.' },
    { yes: 'The secret of the new sausage was apple. Nobody guessed it.', no: 'Otto ate the secret sausage alone. He looks pleased.' },
    { yes: 'The whole street came to eat sausages. Some of them stayed.', no: 'Otto grilled alone. It was only the smoke, he says.' },
  ],
  'kit-ridgeway': [
    { yes: 'New roofs everywhere! Half the village folded up its umbrellas.', no: 'Kit sells bigger umbrellas now.' },
    { yes: 'The school has a new roof. The books are dry, and so are the jokes.', no: 'The school still drips. The slow readers swim very well.' },
    { yes: 'The castle roof is done. The pigeon may stay.', no: 'A bucket stands near the king\u2019s bed. It goes plop.' },
  ],
  'greta-goldenrind': [
    { yes: 'The new cheese lives in the dark. Nobody turns his back on it.', no: 'The cheese sleeps under Greta\u2019s bed. Her husband does not sleep.' },
    { yes: 'Something knocked in the cellar. Nobody answered the cheese.', no: 'Greta was seen walking home. The cheese walked behind her.' },
  ],
  'nell-turnipseed': [
    { yes: 'Everybody bought a slice of the giant turnip. The cat had three.', no: 'There was no turnip feast. The cat is very upset.' },
    { yes: 'Soup for everybody! Some came with a bath, and stayed.', no: 'The mouse got the other half of the turnip.' },
  ],
  'wurzel-strawsleeve': [
    { yes: 'A real scarecrow stands in the field. The crows are out of work.', no: 'The crows still bring Wurzel his lunch.' },
    { yes: 'The crows moved to the castle roof. They pay in shiny things.', no: 'Wurzel told the crows gently. They did not take it gently.' },
  ],
  'rosalind-merryweather': [
    { yes: 'Everybody danced at the wedding. Grandma danced the longest.', no: 'Grandma danced with the goat again.' },
    { yes: 'The young couple built a house, far away from the snoring.', no: 'The young couple sleeps in the mill. It snores, too.' },
  ],
  'sister-philippa': [
    { yes: 'The hungry ate at the castle. The rich paid for seconds.', no: 'The hungry had their soup on the stairs.' },
    { yes: 'They all came back for soup, and they brought their friends.', no: 'The potatoes in the soup are very small today.' },
  ],
  'bishop-barnabas': [
    { yes: 'The church roof is mended. The bishop\u2019s hat is dry.', no: 'The bishop preached under an umbrella. A holy one.' },
    { yes: 'People came from far away to hear the new organ, and stayed.', no: 'The whole church sang with its mouth closed.' },
  ],
  'ambassador-idris-sandrose': [
    { yes: 'Everybody tried the black drink. Now nobody can sleep.', no: 'The ambassador drank the whole pot alone, and counts sheep now.' },
    { yes: 'Ten carts of turnips set out for a queen far away.', no: 'A queen far away gets a drawing of a turnip.' },
    { yes: 'A horse with a hump came with two heavy bags. It spat twice.', no: 'The ambassador walked home with the horse and its hump.' },
  ],
  'doctor-mendlesham': [
    { yes: 'Lionel the leech says that the king is healthy, and a little salty.', no: 'Lionel the leech put his good smile away.' },
    { yes: 'The doctor\u2019s patients wear their soup. They paid by the bowl.', no: 'Lionel the leech is back at work. He is thrilled.' },
    { yes: 'There was soap for everybody. The green comes off slowly.', no: 'Green faces are the fashion now.' },
  ],
  'prince-tibbles-the-small': [
    { yes: 'The prince has a blue pony. It knows his name already.', no: 'The prince is going to hold his breath. Tomorrow.' },
    { yes: 'The prince has a dragon now. It does his spelling.', no: 'The prince held his breath. It did not take long.' },
    { yes: 'The prince stayed up all night, until half past seven.', no: 'A very small prince said good night very loudly.' },
  ],
  'magnifico': [
    { yes: 'Magnifico has a bigger mirror. Some people moved here to watch.', no: 'Magnifico folded up his tail. It took four minutes.' },
  ],
  'mister-burrows': [
    { yes: 'Mister Burrows turned left. Something under the floor said thank you.', no: 'Mister Burrows turned right, and there was the pantry. Some loaves are gone.' },
    { yes: 'Mister Burrows pushed a whole room full of gold out of his way.', no: 'Mister Burrows dug around the old room. He muttered.' },
    { yes: 'The bakery has a floor again. One bun is missing.', no: 'The bakery has a hole in the floor, and a rug on top of it.' },
  ],
  'bomli-beardfoot': [
    { yes: 'Bomli dug to the left. It really did glitter there.', no: 'Somebody had to fill in the hole under the throne.' },
    { yes: 'Something that clinks came up through the floor. The carpet is gone.', no: 'Bomli buried the thing that clinks. Much better this time.' },
    { yes: 'The hole in the lake is plugged. Bomli may breathe again.', no: 'There is a pool in the cellar, and some loaves swim in it.' },
  ],
  'goldie-the-wish-fish': [
    { yes: 'Somebody looked under the throne. There was a lot of gold.', no: 'A big wish went plop and was gone.' },
    { yes: 'The second wish came by post. It was heavy, and it clinked.', no: 'The king had no second wish. The fish says that was wise.' },
    { yes: 'Forty geese are staying. They have eaten already.', no: 'Forty geese were sent back by post.' },
  ],
  'patient-percy': [
    { yes: 'Percy ate one of his sacks, right on the carpet.', no: 'Percy sighed so deeply that a candle went out.' },
    { yes: 'Percy carried a whole woodpile to the castle. He feels wonderful.', no: 'Percy sat down again. He looks relieved.' },
  ],
  'scruff-mcbark': [
    { yes: 'Scruff got his ham. He is digging for the right slipper.', no: 'The king\u2019s right slipper stays a secret.' },
    { yes: 'There was gold in the chest. Scruff would rather have the stick.', no: 'Scruff buried the chest again. Somewhere else.' },
  ],
  'buttercup': [
    { yes: 'Buttercup has a little gate. The grass is greener there.', no: 'Buttercup keeps chewing and thinks about the gate.' },
    { yes: 'Buttercup has a bell now, and the castle has ten full buckets.', no: 'Buttercup drank ten buckets of milk. It looked strange.' },
  ],

  // ---- lasting
  'morwen-mossycap': [
    { no: 'The snails deep in the woods stay among themselves.' },
    { yes: 'There were singing mushrooms for supper. Now everybody hums.', no: 'The singing mushrooms stay in the woods.' },
  ],
  'wendel-manyshields': [
    { yes: 'CLANG. Wendel has put everything down. ...Clang.', no: 'Wendel is still holding everything.' },
    { no: 'Wendel\u2019s nose itches, and his arms are full.' },
    { no: 'Wendel is still holding the ship.' },
  ],
  'marnie-the-fishwife': [
    { no: 'Gerald the fish had to go back to the puddle.' },
    { yes: 'Gerald the Second lies on ice and lets everybody admire him.', no: 'Gerald the Second is back in the lake.' },
  ],
  'gaston-bigladle': [
    { no: 'There was porridge. Again. A ladle was heard weeping.' },
    { yes: 'The cake was as tall as the door. Somebody held the ladder.', no: 'Gaston baked one very sad biscuit.' },
    { yes: 'Gaston stirred the soup from a boat. Some came to eat, and stayed.', no: 'Gaston sleeps in his big pot tonight.' },
  ],
  'hopkin-barleybrew': [
    { no: 'Hopkin sang alone tonight. It was a sad song about foam.' },
    { yes: 'Foam up to the knees! Some guests of the feast moved in at once.', no: 'Four hundred pretzels have gone stale.' },
  ],
  'orlando-archwright': [
    { no: 'The pigeons have a small tower now. It leans.' },
    { no: 'Nobody may sneeze near the tower.' },
  ],
  'fergus-hedgeley': [
    { no: 'Fergus told a small bush that it is a very fine lion.' },
    { no: 'The lion has a new name: The Royal Potato.' },
  ],
  'linus-hum': [
    { no: 'Linus told the bees. They took it personally.' },
    { yes: 'The castle has honey again. All door handles are sticky.', no: 'Linus was seen with a honey jar and a big spoon.' },
  ],
  'doug-deepwell': [
    { yes: 'The second well is so good that people moved in beside it.', no: 'Doug said goodbye to the fellow down below.' },
    { no: 'Doug is having a rest. At the bottom.' },
    { yes: 'A present came up from the well. It fits only one lock.', no: 'The present from the well went down on the rope again.' },
  ],
  'dame-tally-coffers': [
    { yes: 'Dame Tally is counting. Please do not talk to her now.', no: 'Dame Tally counts in her dreams. One coin is still missing.' },
    { no: 'Dame Tally is limping. Just in case.' },
  ],
  'filbert-quicktail': [
    { yes: 'Filbert dug up the whole garden. Tulips flew past all day.', no: 'Filbert hid his last acorn. He forgot where.' },
    { no: 'Filbert has started to hide his acorns all over again.' },
  ],
  'professor-hoot': [
    { no: 'Professor Hoot wrote something down about the king.' },
    { yes: 'The grown-ups go to night school now. They have homework.', no: 'Professor Hoot turned his head away. All the way.' },
  ],
  'azura-of-the-woods': [
    { no: 'The oldest tree is a pile of wood now. Nobody hums there.' },
    { no: 'The wind took the seed along and chose a place.' },
  ],
  'tamsin-loudwell': [
    { no: 'Somebody heard a very sad little toot.' },
    { yes: 'The bigger horn works. One window does not work any more.', no: 'Tamsin said "ta-da". Very quietly.' },
  ],
  'henny-penny': [
    {},
    { no: 'Henny bought thicker socks. The chicks peck on.' },
  ],
  'hattie-brimble': [
    { yes: 'A hat shop opened. People come out of it much taller.', no: 'Hattie went home with only five hats on. She felt so bare.' },
    { no: 'Hattie wears the hat for the crown herself. There was room on top.' },
    { no: 'Everybody went home with their own hat. How dull.' },
  ],
  'odo-bigpumpkin': [
    { no: 'Odo still holds his pumpkin. Somebody opened both doors.' },
    { no: 'Odo moved into his pumpkin. His wife had packed already.' },
  ],
  'humphrey-lampwick': [
    { yes: 'The night watch watches with his eyes closed now. All is well.', no: 'The night watch is wide awake. He snores a little.' },
    { no: 'The night watch holds his hands out in front. Bump.' },
    { no: 'The ships steer by a loud snore tonight.' },
  ],
  'paloma-daub': [
    { no: 'Paloma\u2019s painting is still for sale. It still does nothing.' },
    { no: 'A very big painting hangs in a very small kitchen.' },
  ],
  'celeste-farsight': [
    { no: 'There is a new star. It is called Kevin.' },
    { yes: 'Celeste waved at the king\u2019s star through her telescope. It waved back.', no: 'The king\u2019s star waved, and nobody waved back.' },
    { no: 'The barrel stays on the ground. Celeste had no lunch anyway.' },
  ],
  'florian-holdstill': [
    { yes: 'Florian scratched his nose. The painter had to begin again.', no: 'Florian\u2019s nose is still twitching.' },
    { no: 'Florian is still his own statue.' },
  ],
  'lady-lilac': [
    { no: 'There was no festival. Lady Lilac had polished her shoes for nothing.' },
    { no: 'Lady Lilac has planted a rose garden in her hat.' },
  ],
  'duchess-wilhelmina-of-highcone': [
    { no: 'Duchess Wilhelmina left the castle lying down.' },
    { no: 'Duchess Wilhelmina is looking for a way in through the roof.' },
  ],
  'granny-purl': [
    { yes: 'Granny Purl\u2019s small scarf is not small any more.', no: 'Granny Purl says that the king gets no socks for his birthday.' },
    { no: 'The long scarf has become one very big sock.' },
    { no: 'Granny Purl\u2019s cat lives in a knitted tent now.' },
  ],
  'count-valentin-plumeworth': [
    { no: 'Half of Count Valentin is deeply hurt. The left half.' },
    { no: 'Somebody had to describe Count Valentin\u2019s back to him.' },
    { yes: 'Everybody paid to look at Count Valentin. He looked the longest.', no: 'People have to imagine Count Valentin. He feels sorry for them.' },
  ],
  'gwen-goosegirl': [
    { no: 'Sir Honk is not a guard. He hissed all the way home.' },
    { no: 'Sir Honk got no medal. He forgets nothing.' },
  ],
  'button': [
    { no: 'A very small dog tilted his head and went home.' },
    { no: 'The big puppy tilted his head. The other way, too.' },
  ],
  'hollis-of-the-hollow-oak': [
    { yes: 'The bird got its seeds. It says that the king is nice.', no: 'The bird told everybody about the king. Hollis said "shh".' },
    { no: 'The bird said something about the king. Nobody will repeat it.' },
  ],
  'sir-cedric-clatterby': [
    { no: 'Sir Cedric had soup today, with a very long straw.' },
    { yes: 'Sir Cedric wears wool now. He looks like a happy sheep.', no: 'Sir Cedric climbed back into his old armour.' },
  ],
  'duchess-snowpuff': [
    { no: 'There is cat hair on the throne.' },
    { no: 'The Duchess sat down on the king\u2019s papers.' },
  ],
  'chancellor-quillby': [
    { no: 'The long laws are still being carried around. Please hold the door.' },
    { no: 'The puddles go on lying anywhere.' },
  ],

  // ---- the big wishes of the funny ones, from 100 gold
  'tib-and-tab': [
    null,
    null,
    { yes: 'Tib and Tab had two birthdays. Both wanted the first one.', no: 'Tib and Tab shared one cake. Badly.' },
  ],
  'dowager-augusta-billows': [
    { yes: 'A brass band went on board, and a hairdo sailed across the pond.', no: 'Dowager Augusta is waiting for rain, like a proper captain.' },
    { yes: 'There were cannons on the pond today, and a hairdo at full speed.', no: 'A hairdo dropped its anchor in front of the castle.' },
  ],
  'baron-bristlewick': [
    { yes: 'Everybody came to the moustache contest. All the wax is gone.', no: 'The Baron\u2019s moustache drooped all the way home.' },
    { yes: 'The rematch smelled of butter. The walrus was very polite.', no: 'The Baron bowed to the walrus. Bitterly.' },
  ],
  'captain-cockadoodle': [
    { yes: 'Everybody got ear plugs. It begins tomorrow at four.', no: 'DOO! Somebody is practising under the king\u2019s window.' },
  ],
  'petunia-trotter': [
    { yes: 'Petunia won the beauty contest. She made a surprised face.', no: 'The beauty contest was held in the pigsty.' },
  ],

  // ---- the two of the realm. The line about paid taxes stands in REALM_WORDS.
  'tax-collector': [
    { no: 'Tobias Tenpenny went home with empty pockets. Somebody whistled.' },
  ],
  'angry-villagers': [
    { yes: 'The angry villagers went home and took their signs along.', no: 'The angry villagers shouted until supper. Then they shouted for supper.' },
  ],
};

const BIG_WISH = 100; // gold; from here on even a joke is a bigger decision
const NEWS_ROLES = ['trade', 'lasting'];

// Whether the town talks about it in the evening: every trade, everything that stays, every big wish, and the two of the realm.
function isBigDecision({ id, change = {} }, role) {
  const gold = change.gold ?? 0;
  const isBigWish = Math.abs(gold) >= BIG_WISH;
  return isBigWish || NEWS_ROLES.includes(role) || isOfTheRealm({ id });
}

// Which of a guest's visits this request is. The two of the realm have the same lines on every visit.
function visitNumberOf(request, guest) {
  if (!guest) return 0;
  return guest.visits.findIndex(({ words }) => words === request.words);
}

// The line for an answer, or '' when there is nothing to tell. "started" are the lines that this answer has already
// brought to the evening news, they come first. The king may hear a story again, then the line about the thing is found by the visit.
function newsLineFor(request, accepted, guest, started = []) {
  if (started.length > 0) return started[0];
  const visitNumber = visitNumberOf(request, guest);
  const answer = accepted ? 'yes' : 'no';
  const ownLine = NEWS_LINES[request.id]?.[visitNumber]?.[answer];
  if (ownLine) return ownLine;
  const keepsakeLine = accepted ? keepsakeLineAt(request.id, visitNumber + 1) : null;
  return keepsakeLine ?? '';
}

// ---- which of them become a card
const MOST_CARDS = 3;
const MOST_REFUSALS = 1;
const REALM_WEIGHT = 1000000; // nobody talks about anything else
const NEWS_WEIGHTS = { gold: 1, bread: 2, wood: 2, people: 10, happiness: 1 }; // about what one of them is worth in gold

function weightOf({ id, change = {} }) {
  if (isOfTheRealm({ id })) return REALM_WEIGHT;
  const parts = Object.entries(change).map(([key, difference]) => Math.abs(difference) * NEWS_WEIGHTS[key]);
  return parts.reduce((sum, part) => sum + part, 0);
}

function heaviest(answers, count) {
  const byWeight = [...answers].sort((one, other) => weightOf(other) - weightOf(one));
  return byWeight.slice(0, count);
}

// The answers of the day that get a card, in the order of the day. "today" is that of game.js, only bigger decisions have
// "news" there. A yes comes before a no.
function newsOfDay(today) {
  const withNews = today.filter(({ news }) => news);
  const given = withNews.filter(({ accepted }) => accepted);
  const refused = withNews.filter(({ accepted }) => !accepted);
  const chosenGiven = heaviest(given, MOST_CARDS);
  const placesLeft = Math.min(MOST_REFUSALS, MOST_CARDS - chosenGiven.length);
  const chosenRefused = heaviest(refused, placesLeft);
  const chosen = [...chosenGiven, ...chosenRefused];
  return withNews.filter((answer) => chosen.includes(answer));
}
