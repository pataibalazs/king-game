// The royal supper: every five or six days some guests of the hall stay in the evening. Each of them has one wish about the
// chair: not next to the goose, near the cake, opposite a hat. The king gives everybody a place, and then supper is served.
//   supperGuests   who looks good at a table, and what can be seen of them: a hat, a beard, a red coat
//   supperPuzzle   makes the wishes from a way to sit that is right, and knows who is content
//   royalSupper    when it happens, what it brings, who has become friends, the golden fork: the part of the kingdom
//   ROOMS.supper   the table, the chairs, and what happens when the covers are lifted
// The daily bread of the town is something else, see serveSupper() in game.js.
Object.assign(PLACES, { supper: { title: 'The royal supper', light: { x: 88, y: 38 } } });
Object.assign(BACKGROUND, { supper: { 'music-feast': 0.12, 'amb-supper': 0.5 } });

// ---- who may come
const supperGuests = (() => {
  // Too tall for a table, too many for one chair, or hardly a guest at all.
  const NOT_AT_TABLE = new Set([
    'juno-the-small-moon', 'ruby-plus-four', 'big-why', 'your-own-shadow', 'dandelion-nod', 'saffron-loafcrown', 'soleman-deepstep', 'vesper-of-the-night-sky', 'atlas-stride', 'councillor-coo', 'goldie-the-wish-fish',
    'tib-and-tab', 'sunniva-otherside', 'edwin-nightlight', 'dagmar-deepboot', 'baldwin-everything', 'wigbert-the-guard', 'duchess-wilhelmina-of-highcone', 'king-boomfried-the-loud', 'baroness-naught', 'bumbles',
  ]);
  const SIZE = { widest: 25, lowest: 13, highest: 33 };
  // Everybody sees at once that this is a hat. What could be a hat, a scarf or a crown is never asked for.
  const HATS_FOR_SURE = new Set([
    'straw', 'baker', 'cap', 'beret', 'pointed', 'tall', 'pitLamp', 'sunhat', 'captain', 'oilskin', 'craftsVeil', 'craftsBrewerHat', 'craftsBeret', 'villageFelt', 'villageRagged', 'villageNightcap', 'courtFoolCap', 'courtToque', 'courtFlatCap',
    'courtBeret', 'courtWideHat', 'courtHeraldCap', 'courtFeltHat', 'courtMitre', 'courtNightCap', 'courtDoctorHat', 'seasonBlossomCap', 'seasonTwigCap', 'seasonBeanie', 'seasonFurCap', 'secretJubileeHat', 'sagaMortarboard', 'sagaDeepHat',
    'sagaPompom', 'roadClockCap', 'feastBobble', 'lodgerNightcap', 'sagaGardenHat', 'smokingStraw', 'sleepCap',
  ]);
  const ONLY_HAIR = new Set(['pencilBun', 'maestroHair', 'bun', 'sagaCurlers', 'courtQuiff', 'sagaCloudHair', 'villagePigtails', 'placeUpBraids']);
  const HALF_BEARDS = new Set([ // a moustache is not a beard, but who wants to argue at table?
    'big-otto-the-butcher', 'paloma-daub', 'odo-bigpumpkin', 'old-eustace', 'gilbert-spoonwell', 'gaston-bigladle', 'baron-bristlewick', 'count-valentin-plumeworth', 'alfred-dongworth', 'doctor-mendlesham', 'maestro-pompadello',
    'doctor-ticklewit', 'valerio-smudge', 'egbert-the-town-clerk', 'ringmaster-fandango', 'mister-butterworth', 'bomli-beardfoot', 'basil-purplefoot', 'gideon-quarterpast', 'inspector-nosewell', 'hollis-of-the-hollow-oak', 'soren-sledrunner',
  ]);
  const SMALL_BUT_OLD = new Set(['doug-deepwell', 'granny-purl', 'bomli-beardfoot']);
  // What people call them, and what they wear at home.
  const ANIMALS = {
    'henrietta-fluff': ['the white hen', 'feathers'], 'dotty-brownfeather': ['the brown hen', 'feathers'], 'captain-cockadoodle': ['the rooster', 'feathers'], 'gregory-honk': ['the goose', 'feathers'], 'professor-hoot': ['the owl', 'feathers'],
    marmalade: ['the orange cat', 'fur'], 'midnight-mittens': ['the black cat', 'fur'], 'duchess-snowpuff': ['the white cat', 'fur'], 'scruff-mcbark': ['the small dog', 'fur'], 'big-moppy': ['the woolly dog', 'fur'], button: ['the puppy', 'fur'],
    'clover-hopwell': ['the rabbit', 'fur'], 'filbert-quicktail': ['the squirrel', 'fur'], puddles: ['the pig', ''], prickle: ['the hedgehog', ''], crumb: ['the mouse', ''], 'hoppington-green': ['the frog', 'smooth'], 'professor-inky': ['the octopus', 'smooth'],
  };
  const TITLES = new Set([
    'sir', 'lady', 'lord', 'professor', 'captain', 'count', 'baron', 'baroness', 'doctor', 'dame', 'princess', 'prince', 'queen', 'king', 'brother', 'sister', 'mother', 'old', 'big', 'little', 'miss', 'mister', 'grandpa', 'granny', 'auntie', 'bishop',
    'chancellor', 'duchess', 'ambassador', 'farmer', 'madam', 'madame', 'inspector', 'great-aunt', 'maestro', 'ringmaster', 'earl', 'councillor',
  ]);
  const AT_TABLE = { ...STANDING, itemHidden: true }; // sacks, axes and pumpkins have to wait outside
  const COLOURS = { red: ['red'], blue: ['blue'], green: ['green', 'grass', 'leaf'] };
  const NEARLY = { red: ['roof', 'rose', 'pink', 'orange'], blue: ['teal', 'purple'], green: ['teal'] };

  const callName = (name) => {
    if (/^a quiet stranger$/i.test(name)) return 'the quiet stranger';
    const words = name.split(' ');
    return words.slice(0, TITLES.has(words[0].toLowerCase()) && words.length > 1 ? 2 : 1).join(' ');
  };

  // The part of the clothes that has the colours of some ramps. The first tone of a ramp is nearly black, so it does not count.
  const shareOfColours = (body, names) => {
    const { data } = body.context.getImageData(0, 0, body.width, body.height);
    const hexes = new Set(names.flatMap((name) => PALETTE[name] ?? []).filter((color, i) => i % 5 !== 0));
    let [all, found] = [0, 0];
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] === 0) continue;
      const hex = `#${[0, 1, 2].map((part) => data[i + part].toString(16).padStart(2, '0')).join('')}`;
      if (hex === OUTLINE) continue;
      all += 1;
      if (hexes.has(hex)) found += 1;
    }
    return all ? found / all : 0;
  };

  // true, false, or undefined when two people could see it in two ways.
  const isDressedIn = (colour, body) => {
    const share = shareOfColours(body, COLOURS[colour]);
    if (share > 0.5) return true;
    return share < 0.08 && shareOfColours(body, NEARLY[colour]) < 0.2 ? false : undefined;
  };
  const hasHat = ({ hat, style }) => {
    if (HATS_FOR_SURE.has(hat)) return true;
    return !hat || ONLY_HAIR.has(hat) || HATS[hat] === undefined || (style === 'bald' && !hat) ? false : undefined;
  };

  const known = new Map();
  const measure = (person) => {
    const { key, look, name } = person;
    const parts = personSprite(look, AT_TABLE, false, 1);
    const whole = blankSprite((layer) => Object.values(parts).forEach((part) => layer.stamp(part)));
    const { left, right, top } = boundsOf(whole);
    const [width, height] = [right - left, SPRITE.footY - top];
    const animal = ANIMALS[key];
    const isRight = !NOT_AT_TABLE.has(key) && (look.animal ? Boolean(animal) : true) && width <= SIZE.widest && height >= SIZE.lowest && height <= SIZE.highest;
    if (!isRight) return null;
    const isSmall = look.build === 'child' && !SMALL_BUT_OLD.has(key);
    return {
      person, key, look, name, height, width, call: animal ? animal[0] : callName(name), isAnimal: Boolean(animal),
      is: {
        hat: animal ? false : hasHat(look), beard: animal ? false : HALF_BEARDS.has(key) ? undefined : Boolean(look.beard) || key === 'grandpa-whiskerby', animal: Boolean(animal),
        child: SMALL_BUT_OLD.has(key) ? undefined : isSmall, feathers: animal ? animal[1] === 'feathers' : false, fur: animal ? { fur: true, feathers: false, smooth: false }[animal[1]] : false,
        ...(animal ? { red: false, blue: false, green: key === 'hoppington-green' ? undefined : false } : Object.fromEntries(Object.keys(COLOURS).map((colour) => [colour, isDressedIn(colour, parts.body)]))),
      },
    };
  };

  return {
    AT_TABLE,
    // Everything that the table has to know about somebody, or null for those who better stay at home.
    of(key) {
      if (!known.has(key)) {
        const person = kingdom.part('album')?.people.get(key);
        if (!person) return null; // or the album is not ready yet
        known.set(key, measure(person));
      }
      return known.get(key);
    },
    // Those who have been in the hall, the latest first.
    get met() {
      const people = [...(kingdom.part('album')?.people.values() ?? [])].map(({ key, id }) => ({ key, past: chronicle.people[key] ?? chronicle.people[id] }));
      return people.filter(({ past }) => past).sort((a, b) => b.past.last - a.past.last).filter(({ key }) => this.of(key)).map(({ key }) => key);
    },
  };
})();

// ---- the wishes. rel: next | across | king | soup | cake.   what: a word from "is" above, shorter, taller, or who.
// {who} is the name of another guest at the same table. A key like "goose" is for that guest only.
const SUPPER_WISHES = {
  next: {
    hat: ['Next to a hat, please. A crown is not a hat. I asked.', 'Beside a hat. Hats never finish my sentences.', 'Beside somebody with a hat. I want to look inside it.'],
    beard: ['Next to a beard. There is always some cake left in it.', 'Beside a beard, please. My neck is cold.', 'I want a beard next to me. I could not grow one myself.'],
    animal: ['Next to an animal. They never talk about the weather.', 'Beside an animal. They do not ask how my mother is.', 'Next to an animal. I drop a lot, and they know what to do.'],
    child: ['Next to a child. We both hide the green things.', 'Beside a child. I also want a second pudding.'],
    shorter: ['Next to somebody shorter. I like to see the whole room.', 'Beside somebody shorter than me. Today I am the tower.', 'Somebody shorter next to me, please. I look better then.'],
    taller: ['Beside somebody taller. The roof is not quite tight.', 'Next to somebody taller than me. I need some shade.', 'Somebody taller beside me, please. I climb when I am bored.'],
    red: ['Next to somebody in red. Then nobody sees the beetroot.', 'Beside something red. The doctor said more tomatoes.'],
    blue: ['Next to somebody in blue. I miss the sea.', 'Beside somebody in blue. I want to talk about ducks.'],
    green: ['Next to somebody in green. It is nearly a salad.', 'Beside somebody in green. I have lost my frog.'],
    who: [
      'Next to {who}! We have so much to whisper.', 'Beside {who}, please. One of us owes the other a pickle.', 'Put me next to {who}. I laugh before the joke comes.', 'Next to {who}. I know a secret, and it is leaking.',
      'Beside {who}. We share one napkin. It is a long story.', 'Next to {who}, or I will wave the whole evening.',
    ],
  },
  notNext: {
    hat: ['Not next to a hat. One of them sneezed at me.', 'No hat beside me! They always lie down in my soup.'],
    beard: ['Not next to a beard. I saw one eat a whole pie.', 'No beard beside me, please. The last one waved.', 'Not next to a beard. It tickles my potatoes.'],
    animal: ['Not next to an animal. They look at my plate, then at me.', 'No animal beside me. I have just been licked.', 'Not next to an animal. We both want the bone.'],
    feathers: ['Not next to feathers. I sneeze, and then we all fly.', 'No feathers beside me. I still remember the pillow.'],
    fur: ['Not next to fur. It itches when I only think of it.', 'No fur beside me! My best coat gets jealous.'],
    child: ['Not next to a child. That is where the peas fly.', 'No child beside me. They ask why, and I do not know.'],
    taller: ['Not next to somebody taller. Crumbs fall down, you know.', 'Nobody taller beside me. I always talk to the elbow.'],
    red: ['Not next to red. I was the bull in our village play.', 'No red beside me. I would order everything twice.'],
    who: [
      'Not next to {who}. We both know why.', 'Anywhere, but not beside {who}. It was about a spoon.', 'Not next to {who}. I would laugh with my mouth full.', 'Not beside {who}! Last time we sang until the cook cried.',
      'Please not next to {who}. My toes remember.', 'Not next to {who}. I lent out a ladder, and I am still up here.',
    ],
    goose: ['Not next to the goose. She knows why.'], cat: ['Not next to a cat. I have knitted this myself.'], dog: ['Not next to the dog. I have a bone to hide.'], pig: ['Not next to the pig. It eats faster than I can count.'],
    owl: ['Not next to the owl. It corrects my jokes.'], frog: ['Not next to the frog. My cousin has kissed it.'], hen: ['Not next to the hen. I had an omelette today.'], rooster: ['Not next to the rooster. I came to eat, not to wake up.'],
    mouse: ['Not next to the mouse. That is MY cheese.'],
  },
  across: {
    hat: ['Opposite somebody with a hat. I like a view.', 'A hat across the table, please. I guess what is in it.'],
    beard: ['Opposite a beard. It is better than the theatre.', 'A beard across the table! I count the crumbs.'],
    animal: ['Opposite an animal. It is my turn to stare.', 'An animal across the table, please. I practise my growl.'],
    child: ['Opposite a child. We make faces. I mostly win.'],
    shorter: ['Opposite somebody shorter, so I can watch the door.'],
    taller: ['Opposite somebody taller. I collect chins.'],
    who: ['Opposite {who}. We kick each other. It is a tradition.', 'Across from {who}, please. I do not want to miss that face.', 'Opposite {who}. We have to finish a staring match.', 'Put me opposite {who}. I can read lips. Nearly.'],
  },
  notAcross: {
    hat: ['Not opposite a hat. I would say hello all evening.'],
    beard: ['Not opposite a beard. Mine never came.'],
    animal: ['Not opposite an animal. I cannot eat in front of family.'],
    who: ['Not opposite {who}. That face makes me confess.', 'Anywhere, but not opposite {who}. I lost the last staring match.', 'Not across from {who}. I would forget to swallow.'],
  },
  king: { king: ['Beside the king, or I shout.', 'Next to the king. I know where he hides the jam.', 'Beside the king. My mother is watching.', 'Next to the king! I have polished my elbows.'] },
  notKing: { king: ['Not next to the king. I forgot to pay my taxes.', 'Not beside the king. He takes all the crispy bits.', 'Not next to the king. My knees are too loud for him.'] },
  soup: { soup: ['Near the soup! I have bread and a plan.', 'Close to the soup. We have not talked for days.', 'Near the soup. My nose is cold.'] },
  notSoup: { soup: ['Far from the soup. It looked at me.', 'Far from the soup, please. I fell in last time.', 'Far from the soup. It knows what I said about it.'] },
  cake: { cake: ['Near the cake. That is my whole plan.', 'Close to the cake, so nobody has to pass it to me.', 'Near the cake. I am here for its safety.'] },
  notCake: { cake: ['Far from the cake. I promised it to my belt.', 'Far from the cake. It calls my name.', 'Far from the cake, please. I know myself.'] },
};

// ---- the puzzle. Chairs are numbers: 0, 1, 2 behind the table, then those in front of it, then the one at the lower end.
const supperPuzzle = (() => {
  const CLEARLY = 4; // squares, for shorter and taller
  const MOST_TRUE = 0.62; // a wish that nearly every chair fulfils is no wish
  const LEAST_TRUE = 0.09;
  // How it gets harder: the chairs, and how many ways to sit may be right.
  const LEVELS = [
    { columns: 2, hasFoot: false, right: [2, 4] }, { columns: 2, hasFoot: false, right: [1, 3] }, { columns: 2, hasFoot: true, right: [3, 8] }, { columns: 2, hasFoot: true, right: [2, 5] }, { columns: 3, hasFoot: false, right: [8, 20] },
    { columns: 3, hasFoot: false, right: [4, 12] }, { columns: 2, hasFoot: true, right: [1, 2] }, { columns: 3, hasFoot: false, right: [2, 7] }, { columns: 3, hasFoot: false, right: [1, 4] },
  ];
  const levelOfCount = (count) => LEVELS[count < LEVELS.length ? count : LEVELS.length - 1 - (count % 3)];

  // Who sits around a chair. -1 is the king.
  const tableOf = ({ columns, hasFoot }) => {
    const count = columns * 2 + Number(hasFoot);
    const foot = columns * 2;
    return Array.from({ length: count }, (_, chair) => {
      if (chair === foot) return { chair, side: 'foot', column: columns, next: [columns - 1, foot - 1], across: -1 };
      const isFar = chair < columns;
      const column = chair % columns;
      const next = [column === 0 ? -1 : chair - 1, column < columns - 1 ? chair + 1 : hasFoot ? foot : null].filter((other) => other !== null);
      return { chair, side: isFar ? 'far' : 'near', column, next, across: isFar ? chair + columns : chair - columns };
    });
  };

  // A dish stands in a gap: gap 1 is between the first and the second column, the last one is at the end of the table.
  const isNearGap = ({ side, column }, gap, columns) => (side === 'foot' ? gap === columns : column === gap || column === gap - 1);

  // Does somebody have it? undefined: nobody can say.
  const has = (what, guest, other) => {
    if (what === 'shorter' || what === 'taller') {
      const more = (other.height - guest.height) * (what === 'taller' ? 1 : -1);
      return more >= CLEARLY ? true : more <= 1 ? false : undefined;
    }
    return other.is[what];
  };

  // 1: content, -1: not content, 0: it depends on who comes to the empty chairs.
  // seating[chair] is the number of a guest, or null for an empty chair.
  const check = ({ rel, what, who }, me, chair, seating, { table, guests, soup, cake, columns }) => {
    const isNot = rel.startsWith('not');
    const kind = isNot ? rel[3].toLowerCase() + rel.slice(4) : rel;
    const seat = table[chair];
    const answer = (isTrue) => (isTrue !== isNot ? 1 : -1);
    if (kind === 'king') return answer(seat.next.includes(-1));
    if (kind === 'soup' || kind === 'cake') return answer(isNearGap(seat, kind === 'soup' ? soup : cake, columns));
    const around = (kind === 'next' ? seat.next : [seat.across]).filter((other) => other >= 0);
    const people = around.map((other) => seating[other]);
    const fits = (other) => (what === 'who' ? guests[other].key === who : has(what, guests[me], guests[other]) === true);
    if (people.some((other) => other !== null && fits(other))) return answer(true);
    if (isNot) return 1; // so far nobody disturbs
    return people.includes(null) ? 0 : -1;
  };

  // The same numbers for the same supper.
  const diceOf = (seed) => {
    let count = 0;
    return () => noiseAt(count += 1, seed, 29);
  };
  const shuffled = (list, dice) => {
    const cards = [...list];
    for (let i = cards.length - 1; i > 0; i -= 1) {
      const other = Math.floor(dice() * (i + 1));
      [cards[i], cards[other]] = [cards[other], cards[i]];
    }
    return cards;
  };
  const waysToSit = (count) => {
    const ways = [];
    const go = (way, left) => {
      if (left.length === 0) ways.push(way);
      left.forEach((guest) => go([...way, guest], left.filter((other) => other !== guest)));
    };
    go([], Array.from({ length: count }, (_, i) => i));
    return ways;
  };

  // Everything that one guest could wish for at this table, for or against.
  const WORDS = ['hat', 'beard', 'animal', 'child', 'feathers', 'fur', 'red', 'blue', 'green', 'shorter', 'taller'];
  const possibleWishes = (me, { guests }) => {
    const others = guests.filter((other, i) => i !== me);
    const clear = WORDS.filter((what) => {
      const answers = others.map((other) => has(what, guests[me], other));
      return !answers.includes(undefined) && answers.includes(true) && answers.includes(false);
    });
    const wishes = [];
    ['next', 'notNext', 'across', 'notAcross'].forEach((rel) => {
      clear.filter((what) => SUPPER_WISHES[rel][what]).forEach((what) => wishes.push({ rel, what, who: '' }));
      others.forEach(({ key }) => wishes.push({ rel, what: 'who', who: key }));
    });
    ['king', 'soup', 'cake'].forEach((what) => wishes.push({ rel: what, what, who: '' }, { rel: `not${what[0].toUpperCase()}${what.slice(1)}`, what, who: '' }));
    return wishes;
  };
  // How much the game likes a wish: names are only half as nice as something that everybody can see.
  const charm = ({ rel, what }, used) => {
    const isTwice = used.some((other) => other.rel === rel && (other.what === what || rel === 'king'));
    const isAgain = used.some((other) => other.rel === rel || (other.what === what && what !== 'who'));
    const kinds = { next: 1.2, notNext: 1.2, across: 1, notAcross: 0.6, king: 1.5, notKing: 1, soup: 1, notSoup: 1.2, cake: 1.2, notCake: 0.9 };
    return isTwice ? 0.02 : kinds[rel] * (what === 'who' ? 0.4 : 1) * (isAgain ? 0.45 : 1);
  };

  // Returns { wishes, ways } for these guests: ways is how many ways to sit make everybody content.
  const wishesFor = (scene, right, dice) => {
    const ways = waysToSit(scene.guests.length);
    const chairIn = ways.map((way) => way.map((_, guest) => way.indexOf(guest)));
    const all = scene.guests.map((_, me) => possibleWishes(me, scene).map((wish) => {
      const truth = ways.map((way, i) => check(wish, me, chairIn[i][me], way, scene) === 1);
      const share = truth.filter(Boolean).length / ways.length;
      return { wish, truth, share };
    }).filter(({ share }) => share >= LEAST_TRUE && share <= MOST_TRUE));
    let best = null;
    for (let turn = 0; turn < 160; turn += 1) {
      const goal = Math.floor(dice() * ways.length); // this way to sit will be right, whatever comes
      const chosen = [];
      for (const list of shuffled(all.map((entries, me) => ({ entries, me })), dice)) {
        const good = list.entries.filter(({ truth }) => truth[goal]).map((entry) => ({ entry, charm: charm(entry.wish, chosen.map(({ entry: { wish } }) => wish)) }));
        let left = dice() * good.reduce((sum, { charm: worth }) => sum + worth, 0);
        const pick = good.find(({ charm: worth }) => (left -= worth) <= 0) ?? good[0];
        if (!pick) break;
        chosen.push({ me: list.me, entry: pick.entry });
      }
      if (chosen.length < scene.guests.length) continue;
      const count = ways.filter((_, i) => chosen.every(({ entry }) => entry.truth[i])).length;
      const [least, most] = right;
      const miss = count < least ? (least - count) * 2 : Math.max(0, count - most);
      if (!best || miss < best.miss) best = { miss, count, wishes: chosen.sort((a, b) => a.me - b.me).map(({ entry }) => entry.wish) };
      if (miss === 0) break;
    }
    return best;
  };

  return { WORDS, tableOf, check, wishesFor, diceOf, shuffled, levelOfCount, isNearGap, waysToSit, has };
})();

// ---- a glass that rings. Tones are half tones above the C over the middle one.
function supperNote(tone, { volume = 0.16, delay = 0, length = 1.1 } = {}) {
  const { context, knob } = sound;
  if (sound.isSilent || !context) return;
  const latency = context.outputLatency || context.baseLatency || 0;
  const start = context.currentTime + Math.max(0, delay + PICTURE_DELAY - latency);
  [[1, 1, 1], [2, 0.32, 0.6], [5.02, 0.09, 0.22]].forEach(([times, share, lasts]) => {
    const string = context.createOscillator();
    const gain = context.createGain();
    string.frequency.value = 523.25 * 2 ** (tone / 12) * times;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(volume * share, start + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length * lasts);
    string.connect(gain).connect(knob);
    string.start(start);
    string.stop(start + length * lasts + 0.05);
  });
}

// ---- everything that is drawn: the room, the table, the chairs and the dishes
// The rows of this picture are counted from its own floor line: SUPPER_ROWS.top is the upper edge. The painter gets it lower, see draw() below.
const SUPPER_ROWS = { top: -13, bottom: 104, lower: 13 - CEILING_HEIGHT };
const SUPPER_TABLE = { far: 20, edge: 37, cloth: 53 }; // rows: where the table begins, where the cloth hangs down, and its hem
const supperArt = (() => {
  const once = (make) => {
    const known = new Map();
    return (...details) => {
      const key = details.join();
      if (!known.has(key)) known.set(key, make(...details));
      return known.get(key);
    };
  };
  const { top: TOP, bottom: BOTTOM } = SUPPER_ROWS;
  const wholeRoom = (draw) => {
    const layer = new PixelLayer(VIEW.width, BOTTOM - TOP);
    layer.context.translate(0, -TOP);
    draw(layer);
    return layer;
  };
  const { gold, red, white, wood, purple, orange, blue, leaf, brown, black, plaster, grey, green, pink } = PALETTE;
  // Something with an outline that may also be above row 0.
  const framed = (layer, draw, ink) => {
    const whole = new PixelLayer(VIEW.width, BOTTOM - TOP);
    whole.outlined((part) => {
      part.context.translate(0, -TOP);
      draw(part);
    }, ink);
    layer.stamp(whole, 0, TOP);
  };
  const CLOTH = ['#6d5080', '#94718f', '#c39b9d', '#e8c6a4', '#fbe6bd', '#fff6dc'];
  const WALL = ['#170d28', '#21133a', '#2f1c49', '#442753', '#613659', '#85504f'];
  const FLOOR = ['#150c24', '#1f1230', '#31193b', '#4a2742', '#6b3b45', '#8d5748'];
  const WALL_FOOT = 15;
  const lit = (x, y, lights) => lights.reduce((sum, [left, top, reach, most]) => sum + most * Math.max(0, 1 - Math.hypot(x - left, (y - top) * 1.25) / reach), 0);

  // ---- the room by candlelight. It is dark blue and violet far from the candles, and brown and golden near them.
  const LIGHTS = [[88, 30, 104, 0.66], [88, 26, 44, 0.16], [184, 14, 64, 0.52]];
  const drawRoom = () => wholeRoom((layer) => {
    for (let y = TOP; y < BOTTOM; y += 1) {
      for (let x = 0; x < VIEW.width; x += 1) {
        const light = lit(x, y, LIGHTS);
        if (y < WALL_FOOT) {
          const isDiamond = Math.abs(((x + 4) % 12) - 6) + Math.abs(((y + 20) % 12) - 6) === 5 || (((x + 4) % 12) === 6 && ((y + 20) % 12) === 6);
          layer.dot(x, y, toneAt(WALL, 0.1 + light * 0.95 + (isDiamond ? 0.13 : 0), x, y, 0.42));
        } else {
          // boards that get wider towards us
          const deep = Math.sqrt((y - WALL_FOOT) / (BOTTOM - WALL_FOOT));
          const board = Math.floor(deep * 10);
          const isGap = Math.floor(Math.sqrt((y + 1 - WALL_FOOT) / (BOTTOM - WALL_FOOT)) * 10) !== board;
          const isEnd = (x + board * 37) % 52 === 0;
          layer.dot(x, y, toneAt(FLOOR, 0.25 + light * 0.92 + (noiseAt(board, Math.floor((x + board * 37) / 52)) - 0.5) * 0.12 - (isGap || isEnd ? 0.2 : 0), x, y, 0.42));
        }
      }
    }
    // the foot of the wall
    for (let x = 0; x < VIEW.width; x += 1) {
      const light = lit(x, 13, LIGHTS);
      [[11, 0.22], [12, 0.12], [13, 0.12], [14, 0]].forEach(([y, more]) => layer.dot(x, y, toneAt(WALL, 0.1 + light * 0.9 + more - (y === 14 ? 0.35 : 0), x, y, 0.3)));
    }
    [31, 145].forEach((x) => drawWindow(layer, x));
    drawGarland(layer, 46, 130);
    drawFireplace(layer, 184);
    drawSideboard(layer);
    drawCarpet(layer);
  });

  // A tall window with the night behind it, and red curtains.
  const drawWindow = (layer, middle) => {
    const NIGHT = ['#191248', '#241a62', '#33277e', '#48389a'];
    framed(layer, (part) => {
      part.rect(middle - 11, TOP, 22, 7 - TOP, '#4a3358');
      part.rect(middle - 11, 7, 22, 2, '#7b5268');
    }, '#120a20');
    for (let y = TOP; y < 6; y += 1) for (let x = middle - 9; x < middle + 9; x += 1) layer.dot(x, y, toneAt(NIGHT, 0.2 + (y - TOP) / 30, x, y, 0.8));
    for (let i = 0; i < 9; i += 1) layer.dot(middle - 9 + Math.floor(noiseAt(i, middle) * 18), TOP + 1 + Math.floor(noiseAt(i, middle, 2) * 16), i % 3 ? '#8f86d8' : '#fff6de');
    layer.rect(middle - 1, TOP, 2, 6 - TOP, '#4a3358');
    layer.rect(middle - 9, -5, 18, 1, '#4a3358');
    [-1, 1].forEach((side) => {
      for (let y = TOP; y < 11; y += 1) {
        const width = 8 - Math.round(3 * Math.sin(((y - TOP) / 24) * Math.PI)) + (y > 7 ? 1 : 0);
        for (let i = 0; i < width; i += 1) {
          const x = side < 0 ? middle - 14 + i : middle + 13 - i;
          layer.dot(x, y, [red[1], red[2], red[1], red[0]][(i + (side < 0 ? 0 : 1)) % 4]);
        }
        layer.dot(side < 0 ? middle - 14 + width : middle + 13 - width, y, '#120a20');
      }
      layer.rect(side < 0 ? middle - 14 : middle + 8, -1, 6, 2, gold[1]);
      layer.rect(side < 0 ? middle - 14 : middle + 8, -1, 6, 1, gold[3]);
    });
  };

  // Leaves and small flags from window to window, because there are guests.
  const drawGarland = (layer, from, to) => {
    const arc = (to - from) / 3;
    const heightAt = (x) => TOP + 1 + Math.round(arch(((x - from) % arc) / arc) * 5);
    const FLAGS = [red, gold, blue, pink, leaf];
    framed(layer, (part) => {
      for (let x = from; x < to; x += 1) part.dot(x, heightAt(x), leaf[x % 3 ? 2 : 3]);
      for (let i = 0; from + 5 + i * 7 < to - 3; i += 1) {
        const [x, ramp] = [from + 5 + i * 7, FLAGS[i % FLAGS.length]];
        const y = heightAt(x) + 1;
        [5, 5, 3, 3, 1].forEach((width, row) => part.rect(x - (width >> 1), y + row, width, 1, ramp[row < 1 ? 3 : 2]));
      }
    }, '#120a20');
  };

  const FIREPLACE = { x: 184, left: 167, width: 34 };
  const drawFireplace = (layer) => {
    const { left, width } = FIREPLACE;
    framed(layer, (part) => {
      for (let y = -6; y < 17; y += 1) {
        for (let x = left; x < left + width; x += 1) {
          const row = Math.floor((y + 11) / 4);
          const isGap = (y + 11) % 4 === 3 || (x + row * 5) % 10 === 0;
          part.dot(x, y, isGap ? '#3a2347' : toneAt(['#553558', '#6f4a62', '#8d6569'], 0.4 + noiseAt(Math.floor((x + row * 5) / 10), row) * 0.4, x, y, 0.4));
        }
      }
      part.rect(left - 3, -9, width + 6, 3, '#8a5a50');
      part.rect(left - 3, -9, width + 6, 1, '#c08758');
    }, '#120a20');
    layer.rect(left + 7, 0, 20, 16, '#120a20');
    layer.rect(left + 8, -1, 18, 1, '#120a20');
    layer.rect(left + 8, 14, 18, 2, '#3b1a1f');
    framed(layer, (part) => part.map(['.gg.', 'gGgg', 'gGgg', '.gg.'], { g: blue[1], G: blue[2] }, left + 9, -13), '#120a20');
    [[left + 1, '#5c7a9c'], [left + 27, '#8a4a5c']].forEach(([x, color]) => framed(layer, (part) => { part.rect(x, -12, 5, 3, color); part.rect(x + 1, -12, 1, 2, '#c9b8d0'); }, '#120a20'));
  };

  // Against the left wall, under the numbers: a chest with plates and a pumpkin.
  const drawSideboard = (layer) => {
    framed(layer, (part) => {
      part.rect(-2, 27, 21, 3, '#7a4538');
      part.rect(-2, 27, 21, 1, '#a8653f');
      part.rect(-2, 30, 19, 19, '#4e2837');
      part.rect(1, 33, 6, 12, '#3b1d30');
      part.rect(10, 33, 6, 12, '#3b1d30');
      part.rect(1, 33, 6, 1, '#6b3b3c');
      part.rect(10, 33, 6, 1, '#6b3b3c');
      part.rect(6, 38, 1, 2, gold[2]);
      part.rect(10, 38, 1, 2, gold[2]);
      part.rect(-2, 49, 3, 3, '#3b1d30');
      part.rect(13, 49, 3, 3, '#3b1d30');
    }, '#120a20');
    framed(layer, (part) => {
      part.blob(6, 22, 6, 4.8, ['#5b1c2b', '#8a3529', '#b8552a', '#d97a30', '#eda24a'], -0.05);
      part.rect(5, 16, 2, 2, '#3f6b3a');
    }, '#120a20');
    framed(layer, (part) => [23, 25].forEach((y, i) => { part.rect(13, y, 6, 1, i ? '#a99ab8' : '#d8cde0'); part.rect(14, y + 1, 4, 1, '#7f7ba6'); }), '#120a20');
  };

  const CARPET = { left: 27, right: 149, top: 43, bottom: 74 };
  const drawCarpet = (layer) => {
    const { left, right, top, bottom } = CARPET;
    const RED = ['#38112c', '#561a35', '#7b2440', '#9c3444'];
    for (let y = top; y < bottom; y += 1) {
      const lean = Math.round((bottom - y) * 0.2);
      for (let x = left + lean; x < right - lean; x += 1) {
        const [aside, down] = [Math.min(x - left - lean, right - lean - 1 - x), Math.min(y - top, bottom - 1 - y)];
        const isGold = (aside === 3 || down === 2) && aside >= 3 && down >= 2;
        const isPattern = aside > 6 && down > 4 && Math.abs((x % 14) - 7) + Math.abs(((y - top) % 10) - 5) * 1.4 < 3;
        const light = 0.34 + lit(x, y, LIGHTS) * 0.72;
        layer.dot(x, y, isGold ? toneAt([gold[0], '#94521f', gold[1], gold[2]], light, x, y, 0.5) : toneAt(RED, light + (isPattern ? 0.22 : 0), x, y, 0.5));
      }
      if (y % 2) [left + lean - 1, right - lean].forEach((x) => layer.dot(x, y, '#a8763f'));
    }
  };

  // ---- the table. Its cloth has a red band in the middle; the hem hangs in arches.
  const drawTable = once((left, right) => wholeRoom((layer) => {
    const { far, edge, cloth } = SUPPER_TABLE;
    const middle = (left + right) / 2;
    const reach = (right - left) * 0.75;
    for (let y = cloth - 2; y < cloth + 6; y += 1) for (let x = left + 2; x < right + 3; x += 1) if ((x + y) % 2 || y < cloth + 3) layer.dot(x, y, 'rgba(18, 8, 30, .5)');
    framed(layer, (part) => {
      for (let y = far; y < edge; y += 1) {
        for (let x = left; x < right; x += 1) {
          const light = 1.02 - Math.hypot((x - middle) / reach, (y - 28) / 40) * 0.62;
          part.dot(x, y, toneAt(CLOTH, light, x, y, 0.6));
          if (y >= 26 && y <= 31) part.dot(x, y, y === 26 || y === 31 ? (x % 4 === 0 ? gold[2] : gold[3]) : toneAt([red[0], red[1], red[2], red[3]], light * 0.78 + ((x + y) % 6 === 0 ? 0.16 : 0), x, y, 0.5));
        }
      }
      for (let y = edge; y < cloth + 3; y += 1) {
        for (let x = left; x < right; x += 1) {
          const arc = Math.sqrt(arch((((x - left) % 13) + 0.5) / 13)) * 3;
          if (y >= cloth + arc) continue;
          const fold = Math.sin((x - left) * 0.48) * 0.1 + Math.sin((x - left) * 0.19 + 1) * 0.07;
          const light = 0.66 - Math.abs(x - middle) / reach * 0.22 - ((y - edge) / 16) * 0.2 + fold;
          const isHem = y >= cloth + arc - 1.6;
          part.dot(x, y, isHem ? gold[(x + y) % 3 ? 2 : 1] : y === cloth - 4 ? red[(x % 3) ? 2 : 1] : toneAt(CLOTH, light, x, y, 0.45));
        }
      }
    });
    layer.rect(left, far, right - left, 1, CLOTH[5]);
    layer.rect(left, edge, right - left, 1, '#fffdf2');
  }));

  // ---- chairs. Behind the table one sees only the backs of them.
  const VELVET = [purple[0], '#3f1c61', purple[1], purple[2], '#8f4ba8'];
  const chairBack = once((isWanted) => {
    const layer = new PixelLayer(24, 26);
    layer.outlined((part) => {
      part.blob(12, 9, 9, 8, wood, 0.02);
      part.rect(3, 9, 18, 16, wood[2]);
      part.rect(3, 9, 2, 16, wood[3]);
      part.rect(19, 9, 2, 16, wood[1]);
      part.rect(6, 7, 12, 18, VELVET[isWanted ? 3 : 2]);
      part.rect(7, 5, 10, 2, VELVET[isWanted ? 3 : 2]);
      part.rect(6, 7, 2, 18, VELVET[isWanted ? 4 : 3]);
      [[9, 10], [14, 10], [11, 15], [16, 15], [9, 20], [14, 20]].forEach(([x, y]) => part.dot(x, y, gold[isWanted ? 4 : 2]));
      part.map(['.g.', 'gGg', 'ggg'], { g: gold[3], G: gold[4] }, 11, 1);
      part.rect(3, 7, 2, 2, gold[3]);
      part.rect(19, 7, 2, 2, gold[2]);
    }, isWanted ? gold[4] : OUTLINE);
    return layer;
  });
  const stool = once((isWanted) => {
    const layer = new PixelLayer(20, 13);
    layer.outlined((part) => {
      part.rect(3, 6, 2, 6, wood[2]);
      part.rect(15, 6, 2, 6, wood[1]);
      part.rect(5, 8, 10, 1, wood[1]);
      part.rect(2, 4, 16, 2, wood[3]);
      part.rect(2, 1, 16, 3, VELVET[isWanted ? 3 : 2]);
      part.rect(3, 1, 11, 1, VELVET[isWanted ? 4 : 3]);
      part.dot(1, 2, gold[3]);
      part.dot(18, 2, gold[2]);
    }, isWanted ? gold[4] : OUTLINE);
    return layer;
  });
  // The chair at the lower end, seen from the side. The king's one is larger and golden.
  const sideChair = once((isRoyal, isWanted) => {
    const layer = new PixelLayer(28, 48);
    const frame = isRoyal ? gold : wood;
    layer.outlined((part) => {
      part.rect(2, isRoyal ? 8 : 16, 5, isRoyal ? 38 : 30, frame[2]);
      part.rect(2, isRoyal ? 8 : 16, 1, isRoyal ? 38 : 30, frame[3]);
      part.rect(6, isRoyal ? 12 : 19, 3, isRoyal ? 24 : 16, VELVET[isWanted ? 3 : 2]);
      part.rect(6, isRoyal ? 12 : 19, 1, isRoyal ? 24 : 16, VELVET[isWanted ? 4 : 3]);
      part.rect(3, 36, 19, 3, frame[2]);
      part.rect(3, 36, 19, 1, frame[3]);
      part.rect(8, 33, 14, 3, VELVET[isWanted ? 3 : 2]);
      part.rect(19, 39, 3, 8, frame[1]);
      if (isRoyal) {
        part.map(['..g..', 'g.g.g', 'ggggg', 'gRgRg'], { g: gold[3], R: red[3] }, 2, 3);
        part.rect(2, 26, 16, 2, gold[3]);
        part.rect(16, 26, 3, 3, gold[4]);
      } else part.blob(4.5, 14, 2.6, 2.6, gold, 0);
    }, isWanted ? gold[4] : OUTLINE);
    return layer;
  });

  // ---- what stands on the table
  const thing = (width, height, draw, ink) => once(() => {
    const layer = new PixelLayer(width, height);
    layer.outlined(draw, ink);
    return layer;
  });
  const CANDLES = [[2, 6], [8, 1], [14, 6]]; // the feet of its flames
  const candelabra = thing(19, 24, (part) => {
    part.rect(8, 9, 3, 11, gold[2]);
    part.rect(8, 9, 1, 11, gold[4]);
    part.rect(2, 13, 15, 2, gold[2]);
    part.rect(2, 13, 15, 1, gold[3]);
    [[2, 9], [14, 9]].forEach(([x, y]) => { part.rect(x, y, 3, 5, white[3]); part.rect(x + 2, y, 1, 5, plaster[2]); part.rect(x - 1, y + 4, 5, 1, gold[3]); });
    part.rect(8, 4, 3, 5, white[3]);
    part.rect(10, 4, 1, 5, plaster[2]);
    part.rect(7, 9, 5, 1, gold[3]);
    part.rect(5, 20, 9, 2, gold[2]);
    part.rect(5, 20, 9, 1, gold[4]);
    part.blob(9.5, 17, 2.4, 2, gold, 0);
  });
  const flame = once((frame) => {
    const layer = new PixelLayer(5, 8);
    const rows = [['..o..', '..o..', '.oyo.', '.oyo.', '.owo.', '..w..'], ['.....', '...o.', '..oo.', '.oyo.', '.owo.', '..w..'], ['..o..', '.oo..', '.oyo.', 'ooyo.', '.owo.', '..w..'], ['.....', '..o..', '..oo.', '.oyo.', '.owo.', '..w..']][frame];
    layer.map(rows, { o: orange[3], y: gold[4], w: '#ffffff' }, 0, 1);
    return layer;
  });
  const halo = once((size) => {
    const layer = new PixelLayer(size * 2, size * 2);
    [[1, 0.09], [0.72, 0.09], [0.45, 0.13]].forEach(([share, strength]) => {
      const reach = size * share;
      for (let row = -Math.floor(reach); row < reach; row += 1) {
        const half = Math.round(Math.sqrt(reach * reach - (row + 0.5) ** 2));
        layer.rect(size - half, size + row, half * 2, 1, `rgba(255, 176, 66, ${strength})`);
      }
    });
    return layer;
  });

  // The two dishes of the wishes look different for each menu.
  const SOUPS = {
    simple: thing(19, 17, (part) => {
      part.blob(9.5, 11, 7.6, 5.4, [brown[1], brown[2], '#8f4630', brown[3], brown[4]], 0.02);
      part.rect(3, 6, 13, 2, brown[4]);
      part.rect(4, 5, 11, 1, brown[1]);
      part.rect(4, 6, 11, 1, orange[2]);
      [[6, 6], [9, 6], [12, 6]].forEach(([x, y]) => part.dot(x, y, orange[4]));
      part.rect(1, 9, 2, 3, brown[2]);
      part.rect(16, 9, 2, 3, brown[1]);
      part.line(13, 5, 16, 1, wood[4]);
      part.rect(15, 1, 2, 2, wood[4]);
    }),
    fine: thing(19, 17, (part) => {
      part.blob(9.5, 11, 7.6, 5, [blue[1], white[0], white[1], white[2], white[4]], 0.16);
      part.rect(3, 6, 13, 2, gold[3]);
      part.rect(4, 5, 11, 1, gold[1]);
      part.rect(4, 6, 11, 1, leaf[3]);
      part.rect(5, 10, 9, 1, blue[3]);
      [6, 9, 12].forEach((x) => part.dot(x, 12, blue[3]));
      part.rect(1, 8, 2, 3, gold[2]);
      part.rect(16, 8, 2, 3, gold[1]);
      part.rect(6, 15, 7, 1, gold[2]);
      part.line(13, 5, 16, 1, gold[4]);
      part.rect(15, 1, 2, 2, gold[4]);
    }),
    strange: thing(19, 17, (part) => {
      part.blob(9.5, 11, 7.8, 5.4, [black[0], black[1], black[2], black[3], black[4]], -0.06);
      part.rect(2, 6, 15, 2, black[3]);
      part.rect(3, 5, 13, 1, '#1b5a30');
      part.rect(3, 6, 13, 1, green[3]);
      part.blob(6, 5, 2, 2, green, 0.1);
      part.blob(12, 4, 2.6, 2.6, green, 0.1);
      part.rect(1, 9, 2, 3, black[2]);
      part.rect(16, 9, 2, 3, black[1]);
      part.dot(12, 3, '#ffffff');
    }),
  };
  const CAKES = {
    simple: thing(19, 15, (part) => { // an apple pie with a piece of paper on it: "mine"
      part.shape([[2, 8], [17, 8], [15, 13], [4, 13]], [brown[2], brown[3], brown[4], gold[2]], 0);
      part.blob(9.5, 7.5, 7.8, 3.6, [brown[3], orange[2], orange[3], gold[3], gold[4]], 0.08);
      for (let x = 3; x < 17; x += 3) part.rect(x, 7, 2, 2, gold[4]);
      part.rect(6, 5, 1, 3, brown[3]);
      part.rect(9, 4, 1, 3, brown[3]);
      part.rect(12, 5, 1, 3, brown[3]);
    }),
    fine: thing(19, 21, (part) => {
      part.shape([[1, 18], [18, 18], [16, 20], [3, 20]], gold, 0.1);
      [[2, 12, 15, 6], [4, 7, 11, 5], [6, 3, 7, 4]].forEach(([x, y, width, height], i) => {
        part.rect(x, y, width, height, i % 2 ? pink[3] : white[3]);
        part.rect(x + width - 3, y, 3, height, i % 2 ? pink[2] : white[2]);
        part.rect(x, y, width, 1, white[4]);
        for (let left = x + 1; left < x + width; left += 4) part.rect(left, y + 1, 2, 1 + (left % 3 ? 1 : 0), i % 2 ? white[4] : pink[2]);
        for (let left = x + 1; left < x + width - 1; left += 3) part.dot(left, y + height - 1, gold[3]);
      });
      part.rect(8, 0, 3, 3, red[3]);
      part.dot(8, 0, red[4]);
    }),
    strange: thing(19, 17, (part) => {
      part.shape([[1, 13], [18, 13], [16, 15], [3, 15]], black, 0.2);
      part.blob(9.5, 9, 7, 7, [green[1], leaf[2], leaf[3], leaf[3], leaf[4]], 0.08);
      part.rect(3, 9, 13, 4, leaf[2]);
      part.rect(3, 9, 9, 4, leaf[3]);
      part.blob(9.5, 7, 3.4, 3.4, [white[1], white[2], white[4], white[4], white[4]], 0.2);
      part.rect(9, 6, 3, 3, purple[2]);
      part.rect(10, 7, 1, 1, OUTLINE);
      [[5, 5], [4, 10], [14, 10]].forEach(([x, y]) => part.dot(x, y, '#ffffff'));
    }),
  };

  // ---- the plates, what lies on them, and the covers
  const plate = once((menu) => {
    const layer = new PixelLayer(14, 6);
    const [rim, inside, shade] = menu === 'fine' ? [gold[3], gold[4], gold[1]] : menu === 'strange' ? [black[3], black[2], black[1]] : [white[3], white[2], white[1]];
    layer.outlined((part) => {
      part.rect(3, 1, 8, 1, rim);
      part.rect(1, 2, 12, 2, rim);
      part.rect(3, 2, 8, 2, inside);
      part.rect(3, 4, 8, 1, shade);
    });
    return layer;
  });
  const cover = thing(14, 10, (part) => {
    part.map(['.....cc.....', '....mCCm....', '..llmmmmdd..', '.lwlmmmmmdd.', '.lwlmmmmmmd.', 'lwllmmmmmmdd', 'lwllmmmmmmdd', 'gggggggggggg'], { c: gold[3], C: gold[2], l: white[3], w: white[4], m: white[2], d: white[1], g: white[0] }, 1, 1);
  });
  // Three kinds of food for every menu, each 12 squares wide and 9 high, standing on its last row.
  const FOODS = {
    simple: [
      { rows: ['............', '...oo..PP...', '..oOoPPpPP..', '.bbOobPppPb.', '.bBbbbbbbBb.', '..bbbbBbbb..'], colors: { o: orange[3], O: orange[4], P: plaster[3], p: plaster[1], b: brown[3], B: brown[2] } }, // stew
      { rows: ['............', '......yyyy..', '..tttyYYyy..', '.tTTTtyYyy..', '.TttTTtyyy..', '..TTTTT.....'], colors: { t: orange[4], T: orange[2], y: gold[3], Y: gold[4] } }, // bread and cheese
      { rows: ['............', '...gg.......', '..gGGg.rr...', '.ggGgggrRr..', '.gggggGgrr..', '..ggGgg.....'], colors: { g: leaf[3], G: leaf[4], r: red[3], R: red[4] } }, // cabbage and radish
    ],
    fine: [
      { rows: ['.....w......', '....tTw.....', '..ttTTt.....', '.tTTTTTtgg..', '.tTTtTTtgG..', '..tttttt....'], colors: { t: orange[1], T: orange[3], w: white[4], g: leaf[3], G: leaf[4] } }, // a very small roast
      { rows: ['r........r..', 'rr.rr.rr.r..', '.rrRRRRrr...', '..rRrRrRr...', '.r.rrrrr.r..', '..r.r.r.r...'], colors: { r: red[3], R: red[4] } }, // a lobster
      { rows: ['.....c......', '....www.....', '....pPp.....', '...wwwww....', '...pPPpp....', '..wwwwwww...'], colors: { c: red[3], w: white[4], p: pink[2], P: pink[3] } }, // a tower
    ],
    strange: [
      { rows: ['............', '...jjjjj....', '..jJjwwjj...', '..jjjwejjj..', '.jjjjwwjjj..', '.jjjjjjjjj..'], colors: { j: leaf[3], J: leaf[4], w: white[4], e: OUTLINE } }, // it looks back
      { rows: ['....vv......', '...v..v..v..', '...v...vv...', '..vVv..vVv..', '.vVVvvvVVv..', '..vvvVvvv...'], colors: { v: purple[3], V: purple[4] } }, // it has arms
      { rows: ['............', '....bbbb....', '...bBBbbb...', '...bebbeb...', '...bbmmbb...', '...o.bb.o...'], colors: { b: blue[3], B: blue[4], e: OUTLINE, m: red[2], o: orange[3] } }, // it has feet
    ],
  };
  // stage 0 is untouched, 4 is only crumbs. Bites are taken from the side of the eater's fork.
  const food = once((menu, kind, stage) => {
    const { rows, colors } = FOODS[menu][kind];
    const layer = new PixelLayer(14, 9);
    if (stage > 3) {
      [[4, 6], [7, 5], [9, 6]].forEach(([x, y]) => layer.dot(x, y, Object.values(colors)[1]));
      return layer;
    }
    layer.outlined((part) => {
      part.map(rows, colors, 1, 1);
      if (stage === 0) return;
      part.context.globalCompositeOperation = 'destination-out';
      [[10, 2, 3.2], [7, 1, 3.4], [4, 3, 3.6]].slice(0, stage).forEach(([x, y, size]) => part.blob(x, y, size, size, Array(5).fill('#ffffff')));
      part.context.globalCompositeOperation = 'source-over';
    });
    return layer;
  });
  const mug = once((menu) => {
    const layer = new PixelLayer(8, 9);
    layer.outlined((part) => {
      if (menu === 'fine') {
        part.map(['ggggg.', 'gRRrg.', 'gGggg.', '.ggg..', '..g...', '.ggg..'], { g: gold[3], G: gold[4], R: red[3], r: red[2] }, 1, 1);
      } else if (menu === 'strange') part.map(['vvvvv.', 'vGGgvv', 'vVvv.v', 'vVvvvv', 'vVvv..', '.vvv..'], { v: purple[2], V: purple[3], G: leaf[4], g: leaf[3] }, 1, 1);
      else part.map(['wwwww.', 'wWwwoo', 'oOoo.o', 'oOoooo', 'oOoo..', 'oooo..'], { w: white[3], W: white[4], o: wood[3], O: wood[4] }, 1, 1);
    });
    return layer;
  });
  const bun = once((turn) => {
    const layer = new PixelLayer(9, 8);
    layer.outlined((part) => part.map([['.ooooo.', 'oOyOooo', 'ooooooo', 'ooooodd', '.ddddd.'], ['.oooo..', 'oOyooo.', 'oOoooo.', 'ooooood', 'oooodd.', '.dddd..']][turn], { o: orange[3], O: orange[4], y: gold[4], d: orange[2] }, 1, 1));
    return layer;
  });
  // What else flies: a tomato, a pie, a fish, a potato and a sausage.
  const missile = once((kind) => {
    if (kind === 0) return bun(0);
    const layer = new PixelLayer(11, 9);
    const { rows, colors } = [null,
      { rows: ['...ll..', '.rrlrr.', 'rRRrrrr', 'rRrrrrr', 'rrrrrrd', '.rrrdd.'], colors: { l: leaf[2], r: red[3], R: red[4], d: red[2] } },
      { rows: ['..wwwww..', '.wwwwwww.', 'wwwwwwwww', 'tttttttss', '.ttttsss.'], colors: { w: white[4], t: orange[3], s: orange[1] } },
      { rows: ['...bbb..b', '.bbBBbbbb', 'beBBBbbb.', '.bbbbbbbb', '...ww...b'], colors: { b: blue[3], B: blue[4], e: OUTLINE, w: white[2] } },
      { rows: ['.pppp..', 'pPPppp.', 'pPpppps', 'pppppps', '.ppsss.'], colors: { p: plaster[1], P: plaster[3], s: plaster[0] } },
      { rows: ['.....rr', '...rrRr', '.rrRRr.', 'rrRrr..', '.rr....'], colors: { r: roofRed, R: red[4] } },
    ][kind];
    layer.outlined((part) => part.map(rows, colors, 1, 1));
    return layer;
  });
  const roofRed = PALETTE.roof[2];
  const SPLATS = [orange[3], red[3], white[4], blue[3], plaster[2], red[2]];
  const splat = once((kind, seed) => {
    const layer = new PixelLayer(16, 18);
    const color = SPLATS[kind];
    const ramp = Array(5).fill(color);
    layer.blob(8, 7, 4.4, 3.8, ramp);
    for (let i = 0; i < 6; i += 1) {
      const angle = i * 1.05 + noiseAt(i, seed) * 0.8;
      layer.rect(8 + Math.cos(angle) * 6.4, 7 + Math.sin(angle) * 5.4, 1 + (i % 2), 1 + (i % 2), color);
    }
    [[6, 4], [9, 7]].forEach(([x, long], i) => layer.rect(x, 9, 1 + i, long - Math.round(noiseAt(i, seed, 2) * 2), color));
    layer.rect(6, 5, 2, 1, '#ffffff');
    return layer;
  });

  // ---- the small pictures of the wishes. Left the way to the chair, right who or what sits there.
  const SIGNS = {
    hat: { rows: ['..........', '...kkkk...', '..kkKkkk..', '..kKkkkk..', '..rrrrrr..', '..kkkkkk..', 'kkkkkkkkkk', '..........'], colors: { k: black[2], K: black[4], r: red[3] } },
    beard: { rows: ['..ssssss..', '..sessse..', '..ssssss..', '.bbbmmbbb.', '.bbbbbbbb.', '..bbbbbb..', '...bbbb...', '....bb....'], colors: { s: PALETTE.skin[3], e: OUTLINE, b: orange[2], m: red[1] } },
    animal: { rows: ['...bb.bb..', '...bb.bb..', 'bb.......b', 'bb.bbbb.bb', '..bbbbbb..', '..bbbbbb..', '..bbbbbb..', '...b..b...'], colors: { b: brown[3] } },
    feathers: { rows: ['.......ww.', '.....wwwb.', '....wwwbw.', '...wwbwww.', '..wwbwww..', '..wbwww...', '..bww.....', '.b........'], colors: { w: blue[3], b: blue[1] } },
    fur: { rows: ['.b.b.b.b..', 'bBbBbBbBb.', '.bBBBBBBbb', 'bBBBBBBBb.', '.bBBBBBBbb', 'bBBBBBBBb.', '.bbBbBbBb.', '..b.b.b.b.'], colors: { b: brown[2], B: brown[4] } },
    child: { rows: ['..........', '...hhhh...', '..hhhhhh..', '..hsssshh.', '..sesses..', '..ssssss..', '...gggg...', '..gggggg..'], colors: { h: gold[2], s: PALETTE.skin[3], e: OUTLINE, g: green[2] } },
    shorter: { rows: ['.ss.......', '.ss.......', 'gggg......', 'gggg......', 'gggg...ss.', 'gggg...ss.', 'gggg..rrrr', '.gg...rrrr'], colors: { s: PALETTE.skin[3], g: '#4b4560', r: red[3] } },
    taller: { rows: ['.......ss.', '.......ss.', '......rrrr', '......rrrr', '.ss...rrrr', '.ss...rrrr', 'gggg..rrrr', 'gggg...rr.'], colors: { s: PALETTE.skin[3], g: '#4b4560', r: red[3] } },
    king: { rows: ['..........', 'g...g...g.', 'gg.ggg.gg.', 'gggglgggg.', 'glgggggGg.', 'gRggBggRG.', 'ggggggGGG.', '..........'], colors: { g: gold[3], l: gold[4], G: gold[2], R: red[3], B: blue[3] } },
    soup: { rows: ['..g..g....', '...g..g...', '..g..g....', '.OOOOOOOO.', 'bbbbbbbbbb', '.bBbbbbbb.', '..bbbbbb..', '...bbbb...'], colors: { g: grey[2], O: orange[3], b: brown[2], B: brown[4] } },
    cake: { rows: ['....r.....', '...www....', '..wwwwww..', '.wwpwwpww.', '.pppppppp.', '.pPppPppp.', '.pppppppp.', 'gggggggggg'], colors: { r: red[3], w: white[3], p: pink[2], P: white[4], g: gold[2] } },
  };
  const shirt = (ramp) => ({ rows: ['..........', '.bbb..bbb.', 'bbBbbbbbbb', 'bbBbbbbbbb', 'b.Bbbbbb.b', '..Bbbbbb..', '..Bbbbbd..', '..bbbbdd..'], colors: { b: ramp[2], B: ramp[3], d: ramp[1] } });
  Object.assign(SIGNS, { red: shirt(red), blue: shirt(blue), green: shirt(leaf) });

  // The face of a guest, cut out of the real drawing.
  const face = once((key) => {
    const { look, isAnimal, height } = supperGuests.of(key);
    const whole = blankSprite((layer) => Object.values(personSprite(look, supperGuests.AT_TABLE, false, 1)).forEach((part) => layer.stamp(part)));
    const layer = new PixelLayer(13, 11);
    const isChild = look.build === 'child';
    const top = isAnimal ? SPRITE.footY - height : SPRITE.footY - 24 + (isChild ? 5 : 0) + (look.build === 'old' ? 2 : 0) - 1;
    let left = SPRITE.footX - 6;
    if (isAnimal) { // the head of an animal is where its highest squares are
      const { data } = whole.context.getImageData(0, top, SPRITE.width, 7);
      const columns = Array.from({ length: SPRITE.width }, (_, x) => [0, 1, 2, 3, 4, 5, 6].filter((y) => data[(y * SPRITE.width + x) * 4 + 3] > 0).length);
      const sum = (x) => columns.slice(x, x + 12).reduce((all, one) => all + one, 0);
      left = Array.from({ length: SPRITE.width - 12 }, (_, x) => x).reduce((best, x) => (sum(x) >= sum(best) ? x : best), 0);
    } else if (look.build === 'old') left += 2;
    layer.context.drawImage(whole.canvas, left, top, 13, 11, 0, 0, 13, 11);
    return layer;
  });

  const BUBBLE = { width: 22, height: 18 };
  // mood: 0 a white bubble, -1 a thundercloud. isUnder: it hangs under a guest in front of the table, and its tail goes up.
  const wishBubble = once((rel, what, who, isStorm, isUnder, isChosen) => {
    const layer = new PixelLayer(BUBBLE.width, BUBBLE.height);
    const [fill, shade] = isStorm ? ['#7f789c', '#5f5880'] : ['#fffaf0', '#e6dccb'];
    const isNot = rel.startsWith('not');
    const isAcross = /across/i.test(rel);
    const top = isUnder ? 3 : 0;
    layer.outlined((part) => {
      if (isStorm) {
        [[5, 8], [9, 6], [14, 6], [17, 8], [11, 9], [7, 10], [15, 10]].forEach(([x, y]) => part.blob(x, top + y - 1, 4.4, 4.4, Array(5).fill(fill)));
        part.rect(3, top + 4, 16, 9, fill);
        part.rect(3, top + 12, 16, 1, shade);
      } else {
        part.rect(2, top + 1, 18, 12, fill);
        part.rect(1, top + 2, 20, 10, fill);
        part.rect(2, top + 12, 18, 1, shade);
      }
      if (isUnder) part.map(['..f..', '.fff.'], { f: fill }, 8, 1);
      else part.map(['fffff', '.fff.', '..f..'], { f: fill }, 8, 13);
    }, isChosen ? gold[2] : OUTLINE);
    const ink = isStorm ? '#ffffff' : brown[2];
    if (what === 'king' || rel === 'soup' || rel === 'notSoup' || rel === 'cake' || rel === 'notCake' || !isAcross) layer.map(['..a.a..', '.aa.aa.', 'aaa.aaa', '.aa.aa.', '..a.a..'], { a: ink }, 1, top + 5);
    else layer.map(['..a..', '.aaa.', 'aaaaa', '.....', 'aaaaa', '.aaa.', '..a..'], { a: ink }, 2, top + 4);
    if (what === 'who') layer.stamp(face(who), 8, top + 1);
    else layer.map(SIGNS[what].rows, SIGNS[what].colors, 10, top + 3);
    if (isNot) layer.outlined((part) => part.map(['rr..rr', '.rrrr.', '..rr..', '.rrrr.', 'rr..rr'], { r: red[3] }, 14, top + 7), isStorm ? '#3a3354' : '#fffaf0');
    return layer;
  });
  const heart = thing(9, 9, (part) => part.map(['.RR.RR.', 'RwRRRRr', 'RRRRRRr', '.RRRRr.', '..RRr..', '...r...'], { R: red[3], r: red[2], w: '#ffffff' }, 1, 1));
  const spark = once((frame) => {
    const layer = new PixelLayer(9, 9);
    layer.map([['.........', '.........', '....w....', '...www...', '....w....'], ['....y....', '....w....', '....w....', '.........', 'yww.w.wwy', '.........', '....w....', '....w....', '....y....'], ['....y....', '.........', '.y.....y.', '.........', 'y.......y', '.........', '.y.....y.', '.........', '....y....']][frame], { w: '#ffffff', y: gold[4] }, 0, 0);
    return layer;
  });
  // Hangs over a grumpy head.
  const cloud = thing(15, 9, (part) => {
    [[4, 5, 3.4], [7, 3.6, 3.4], [10.5, 5, 3.4]].forEach(([x, y, size]) => part.blob(x, y, size, size * 0.86, ['#3a3354', '#4c456a', '#5f5880', '#776f98', '#938bb0'], 0.04));
    part.rect(2, 6, 11, 1, '#3a3354');
  });
  const bolt = thing(7, 9, (part) => part.map(['..yy.', '.yy..', 'yyyy.', '..yy.', '.yy..', '.y...'], { y: gold[3] }, 1, 1));

  // ---- those who have not been invited: a dog by the fire, and mice
  const dog = once((isAwake) => {
    const layer = new PixelLayer(24, 17);
    const ASLEEP = [
      '..........WWWWWWW.....', '.......WWWWBBBBBWWW...', '..bb.WWWWWBBBBBBBWWW..', '.bbbbWWWWWWBBBBBBWWWw.', '.bbWWWWWWWWWBBBBWWWWww', 'WWWWWbbWWWWWWWWWWWWWww', 'KWeeWbbbWWWWWWWWWWWwww', 'WWWWWbbbwwWWWWWWWwwwww', '.WWWWwbwwwwWWWWwwwwWWW',
      '..RRRRwwwWWWWwwwwwWWW.',
    ];
    const SITS = [
      '....WWWW.......', '...WWWWWb......', '...WeWWbbb.....', '.KWWWWWbbb.....', '.WWWWWWbbb.....', '..rrWWWWb......', '....RRRRR......', '....WWWWWWW....', '....WWWWBBBW...', '....WWWBBBBWW..', '....WWWWBBBWW.W', '....WwWWWBWWWWW', '....WwWwWWWWWW.',
      '...WWWWWWWWWW..',
    ];
    const rows = isAwake ? SITS : ASLEEP;
    layer.outlined((part) => part.map(rows, { W: white[3], w: white[1], B: brown[3], b: brown[2], K: OUTLINE, e: OUTLINE, R: red[3], r: pink[3] }, isAwake ? 4 : 1, 16 - rows.length));
    return layer;
  });
  const sleepLetter = once(() => {
    const layer = new PixelLayer(4, 4);
    layer.map(['zzzz', '..z.', '.z..', 'zzzz'], { z: white[4] }, 0, 0);
    return layer;
  });
  const mouse = once((step) => {
    const layer = new PixelLayer(12, 8);
    layer.outlined((part) => part.map([['.....pp..', '..gggpg..', 'tgggggeg.', '..gg.gg..'], ['.....pp..', '..gggpg..', '.gggggeg.', 't.g...g..']][step], { g: grey[2] ?? grey[1], p: pink[3], e: OUTLINE, t: pink[2] }, 1, 1));
    return layer;
  });

  // ---- the fork over the throne: with a knife after six suppers, and with a spoon and a wreath after nine
  const goldenFork = once((stage) => {
    const layer = new PixelLayer(43, 19);
    const GOLD = { g: gold[2], G: gold[3], l: gold[4], d: gold[1], b: PALETTE.leaf[2], B: PALETTE.leaf[3], r: red[2], R: red[3] };
    const fork = [
      '.GGGGGGGG...................', '.ddddddgGG..................', '........gGG............GG...', '........lgGGG......GGGGGGGG.', '.GGGGGGGllllGGGGGGGGlllllgGG', '.ddddddggggggddddddddgggggdd', '........ggddd......dddddddd.', '........gdd............dd...', '.GGGGGGgdd..................', '.dddddddd...................',
    ];
    layer.outlined((part) => {
      if (stage >= 3) {
        [[2, 8], [2, 5], [4, 2], [4, 12], [7, 15], [38, 8], [38, 5], [36, 2], [36, 12], [33, 15]].forEach(([x, y], i) => { part.rect(x, y, 3, 2, GOLD[i % 2 ? 'b' : 'B']); part.dot(x + 1, y + 2, GOLD.b); });
      }
      if (stage >= 2) [0, 1].forEach((row) => { // the knife goes from the lower left to the upper right
        for (let i = 0; i < 22; i += 1) part.rect(10 + i, 15 - Math.floor(i * 0.58) + row, 1, 1, i > 13 ? (row ? white[1] : white[4]) : (row ? gold[1] : gold[3]));
        part.rect(24, 5 + row, 9, 1, row ? white[1] : white[3]);
      });
      if (stage >= 3) {
        for (let i = 0; i < 18; i += 1) part.rect(12 + i, 3 + Math.floor(i * 0.58), 1, 2, i % 2 ? gold[2] : gold[3]);
        part.blob(11, 4, 4, 3, gold, 0.12);
      }
    });
    layer.outlined((part) => part.map(fork, GOLD, 8, 4));
    if (stage >= 3) layer.outlined((part) => part.blob(22, 9, 2.6, 2.6, red, 0.16));
    return layer;
  });

  // ---- for the windows: the guests in a row behind a table edge, a menu, two friends
  const stampGuest = (layer, { look, height }, x, foot, isFlipped, isGlad) => {
    const pose = { ...supperGuests.AT_TABLE, smiling: isGlad };
    Object.values(personSprite(look, pose, isFlipped, 1)).forEach((part) => layer.stamp(part, x - SPRITE.footX, foot - SPRITE.footY + Math.max(0, height - 32)));
  };
  const company = (guests) => {
    const gap = 25;
    const layer = new PixelLayer(guests.length * gap + 8, 38);
    guests.forEach((guest, i) => stampGuest(layer, guest, 4 + gap * (i + 0.5), guest.isAnimal ? 33 : 37, i >= guests.length / 2, true));
    layer.rect(0, 30, layer.width, 8, CLOTH[4]);
    layer.rect(0, 29, layer.width, 1, OUTLINE);
    layer.rect(0, 30, layer.width, 1, '#ffffff');
    layer.rect(0, 36, layer.width, 2, CLOTH[3]);
    guests.forEach((_, i) => layer.stamp(plate('simple'), 4 + gap * (i + 0.5) - 7, 31));
    return layer;
  };
  const friends = (guests) => {
    const layer = new PixelLayer(48, 36);
    guests.forEach((guest, i) => stampGuest(layer, guest, i ? 35 : 13, 35, i === 1, true));
    layer.stamp(heart(), 20, 2);
    return layer;
  };
  const menuPicture = (id) => {
    const layer = new PixelLayer(46, 35);
    [SOUPS[id](), CAKES[id]()].forEach((dish, i) => layer.stamp(dish, i ? 25 : 2, 21 - dish.height));
    [0, 1, 2].forEach((kind) => { layer.stamp(plate(id), 1 + kind * 15, 28); layer.stamp(food(id, kind, 0), 1 + kind * 15, 22); });
    return layer;
  };

  return { drawRoom: once(drawRoom), drawTable, chairBack, stool, sideChair, candelabra, CANDLES, flame, halo, SOUPS, CAKES, plate, cover, food, mug, bun, missile, splat, wishBubble, BUBBLE, heart, spark, cloud, bolt, dog, sleepLetter, mouse, goldenFork, company, friends, menuPicture, face, FIREPLACE };
})();


// ---- what is cooked. price: what the king pays before.
const SUPPER_MENUS = {
  simple: { title: 'Stew and bread', price: { bread: 4 }, about: 'Warm, brown and honest. Everybody opens a button.' },
  fine: { title: 'Nine tiny things on gold', price: { gold: 8 }, about: 'So good that one grumpy guest forgives you.' },
  strange: { title: 'The cook had an idea', price: {}, about: 'It moves. Faces change their colour, but not for long.' },
};

// What somebody says with a glass in the hand, when all have eaten.
const SUPPER_TOASTS = {
  perfect: [
    'I came for the soup, and I stay for all of you. Cheers!', 'To this table! Not one elbow was in a wrong place.', 'I have counted the smiles. One for each of us, and one for later!',
    'To the king! He puts the right people next to the right potatoes.', 'I cried a little into the gravy. It needed salt anyway. Cheers!',
  ],
  some: [
    'To good neighbours! And to the others, who are also here.', 'I had a speech. Somebody has eaten it. Cheers!', 'To the king, to the cook, and to whoever has my fork!',
    'Half of us are happy, and the other half is full. Cheers!', 'They say that I talk too long at table. That was all. Cheers!',
  ],
  fight: [
    'To the king! I have never worn so much supper.', 'Nobody was hit twice by the same pie. I call that manners!', 'I threw first, and I would do it again. Cheers!',
    'We came as strangers. Now we all smell of the same gravy!', 'There is a potato in my ear. It says thank you, too.',
  ],
  simple: ['Bread, stew, and nobody had to iron a napkin. Cheers!', 'To the stew! It asked for nothing and gave us everything.'],
  fine: ['So many forks! I used one of them as a comb. Cheers!', 'Even the crumbs were gold. I have some in my pocket. Cheers!'],
  strange: ['I do not know what I ate, but it wishes you a good night.', 'To the cook! My ears taste of plum now. Cheers!'],
};

// Two neighbours are friends after a supper without a grumpy face.
const SUPPER_FRIENDS = [
  '{a} and {b} are friends now. They share one spoon and take turns.', '{a} and {b} are friends now. They left through the same door at the same time. It took a while.',
  '{a} and {b} are friends now. They want to open a very small band.', '{a} and {b} are friends now. They have the same laugh, and the windows know it.',
  '{a} and {b} are friends now. Each has promised the other half of every cake.', '{a} and {b} are friends now. Nobody knows who hummed first.',
  '{a} and {b} are friends now. They have already lost each other\'s gloves.', '{a} and {b} are friends now. They finish each other\'s potatoes.',
];

const royalSupper = (() => {
  const FIRST_DAY = 4;
  const EVERY = [5, 6]; // days
  const LATER = 2; // days after "Not tonight"
  const REWARD = { least: 4, most: 14 };
  const GOODS = ['gold', 'wood', 'gold', 'bread', 'people', 'wood', 'gold', 'bread']; // what the presents are, one after the other
  const FORK_EVERY = 3; // suppers where everybody was content
  const FORK_STAGES = 3;
  const REMEMBERS = 45; // sentences that are not said again so soon
  const TROUBLE_PLACES = ['fire', 'flood', 'robbers', 'dragon', 'pillows'];
  const WINDOW = { x: 82, y: 80 }; // here a friend looks in
  const FORK = { x: 46, y: 5 }; // the middle of the beam over the throne
  const { WORDS, tableOf, wishesFor, diceOf, shuffled, levelOfCount, has } = supperPuzzle;

  class RoyalSupper {
    constructor() {
      this.example = {
        count: wholeFrom(0), perfect: wholeFrom(0), nextOn: wholeFrom(0), doneOn: wholeFrom(0), busyOn: wholeFrom(0), friends: [{ a: '', b: '', line: wholeFrom(0), day: wholeFrom(0) }], last: [''], said: [''], news: false, forksSeen: wholeFrom(0),
        plan: maybe({
          day: wholeFrom(1), seed: wholeFrom(1), columns: wholeFrom(2, 3), hasFoot: false, soup: wholeFrom(1, 3), cake: wholeFrom(1, 3), guests: [''], menu: '', chairs: [wholeFrom(0, 7)], wishes: [{ rel: '', what: '', who: '', line: '' }],
        }),
      };
      this.count = 0; // suppers so far
      this.perfect = 0; // and those without a grumpy face
      this.nextOn = 0; // not before the evening of this day
      this.doneOn = 0; // the day of the last one
      this.busyOn = 0; // a day that had enough already
      this.friends = []; // { a, b, line, day }: keys of two guests
      this.last = []; // who was there the last time
      this.said = []; // the sentences of the last suppers
      this.news = false; // of the book
      this.forksSeen = 0;
      this.plan = null; // the table that waits: after a reload it is the same one
      this.isSure = true; // false after a reload, until somebody has looked whether everybody is still there
      this.isOn = false; // the king is on his way there, at table or on his way back
      this.time = 0;
    }

    start() {
      this.buildWindow();
      kingsBook.addPage({ id: 'suppers', title: 'Friends', order: 7, isShown: () => this.friends.length > 0 || this.perfect > 0, hasNews: () => this.news, show: (page) => this.showPage(page) });
    }

    get forks() {
      return Math.min(FORK_STAGES, Math.floor(this.perfect / FORK_EVERY));
    }

    // ---- when
    visited(place, day) {
      if (TROUBLE_PLACES.includes(place) || (place !== 'supper' && kingdom.game.state === 'bedtime')) this.busyOn = day; // he has been out this evening, at the ball perhaps
    }

    // Asked in every frame of the bedtime, after the windows of the others. Whether the king still sits at table, or sits down now.
    holds() {
      if (this.isOn || this.window.isOpen) return true;
      if (!this.isTonight) return false;
      if (!this.layTable()) {
        this.nextOn = kingdom.day + 1; // too few guests so far
        return false;
      }
      if (this.plan.menu) this.sitDown();
      else this.window.open();
      return true;
    }

    get isTonight() {
      const { day, places } = kingdom;
      if (court.rank < SUPPERS_FROM_RANK || day < FIRST_DAY || day < this.nextOn || this.doneOn === day || this.busyOn === day || places.isAway) return false;
      const troubles = kingdom.part('troubles');
      const isFeast = kingdom.part('seasons')?.isFeastDay;
      const ball = kingdom.part('ball');
      if (ball?.doneOn === day || ball?.isTonight()) return false;
      return !isFeast && !troubles?.pending && !troubles?.report?.kind;
    }

    // The table of this evening. A saved one may be broken: somebody has left the game, or sits there twice. Then others come,
    // and what the king has paid for them is still in the pots.
    layTable() {
      const old = this.plan;
      if (old && (this.isSure || isWholePlan(old))) this.isSure = true;
      else {
        const plan = this.makePlan(kingdom.day);
        if (!plan) return null;
        if (old && Object.hasOwn(SUPPER_MENUS, old.menu)) plan.menu = old.menu;
        this.plan = plan;
        this.isSure = true;
      }
      return this.plan;
    }

    sitDown() {
      this.isOn = true;
      kingdom.places.go('supper');
    }

    // ---- who comes, and what they want
    makePlan(day, count = this.count) {
      const level = levelOfCount(count);
      const { columns, hasFoot, right } = level;
      const size = columns * 2 + Number(hasFoot);
      const { met } = supperGuests;
      const rested = met.filter((key) => !this.last.includes(key));
      const pool = (rested.length >= size + 3 ? rested : met).slice(0, 26);
      if (pool.length < size) return null;
      const seed = day * 31 + count * 7 + pool.length;
      const dice = diceOf(seed);
      const [soup, cake] = columns === 3 ? (dice() < 0.5 ? [1, 3] : [2, 3]) : dice() < 0.5 ? [1, 2] : [2, 1];
      const table = tableOf(level);
      let best = null;
      for (let turn = 0; turn < 9 && best?.miss !== 0; turn += 1) {
        const keys = this.chooseGuests(pool, size, dice);
        const scene = { table, guests: keys.map((key) => supperGuests.of(key)), soup, cake, columns };
        const found = wishesFor(scene, right, dice);
        if (found && (!best || found.miss < best.miss)) best = { ...found, keys };
      }
      if (!best) return null;
      const said = [...this.said];
      const wishes = best.wishes.map((wish) => ({ ...wish, line: this.lineFor(wish, said, dice) }));
      return { day, seed, columns, hasFoot, soup, cake, guests: best.keys, menu: '', chairs: best.keys.map(() => 0), wishes };
    }

    // A good company is mixed: some hats, some beards, somebody small, and one or two with four legs.
    chooseGuests(pool, size, dice) {
      const worth = (keys) => {
        const guests = keys.map((key) => supperGuests.of(key));
        const kinds = guests.filter(({ isAnimal }) => isAnimal).map(({ call }) => call.split(' ').at(-1));
        if (new Set(kinds).size < kinds.length) return -9;
        const words = ['hat', 'beard', 'animal', 'child', 'red', 'blue', 'green'].filter((what) => {
          const answers = guests.map((guest) => guest.is[what]);
          return answers.filter((answer) => answer === undefined).length <= 1 && answers.includes(true) && answers.includes(false);
        });
        const heights = guests.map(({ height }) => height);
        return words.length + (kinds.length > 0 ? 1.5 : 0) - Math.max(0, kinds.length - 2) * 3 + (Math.max(...heights) - Math.min(...heights) >= 6 ? 0.5 : 0);
      };
      let best = null;
      for (let turn = 0; turn < 24; turn += 1) {
        const keys = shuffled(pool, dice).slice(0, size);
        const value = worth(keys) + dice();
        if (!best || value > best.value) best = { keys, value };
      }
      return best.keys;
    }

    // A sentence for a wish, and none that was said in the last weeks.
    lineFor({ rel, what, who }, said, dice) {
      const guest = who && supperGuests.of(who);
      const kind = guest?.isAnimal ? guest.call.split(' ').at(-1) : '';
      const own = (what === 'who' && SUPPER_WISHES[rel][kind]) || [];
      const lines = own.length > 0 && dice() < 0.75 ? own : SUPPER_WISHES[rel][what];
      const fresh = lines.filter((line) => !said.includes(line));
      const [line] = shuffled(fresh.length > 0 ? fresh : lines, dice);
      said.push(line);
      return line;
    }

    wordsOf({ who, line }) {
      return line.replace('{who}', (who && supperGuests.of(who)?.call) || 'somebody');
    }

    // ---- the end of a supper. Everything counts now, so nothing can be lost and nothing comes twice.
    // moods[i]: whether guest i was content.   Returns what the note says and what has to fly to the numbers.
    settle(moods) {
      const { plan } = this;
      const { guests, menu, seed } = plan;
      const { day } = kingdom;
      const content = moods.filter(Boolean).length;
      const isPerfect = content === guests.length;
      const forgiven = menu === 'fine' && !isPerfect ? 1 : 0;
      const worth = REWARD.least + Math.round(((REWARD.most - REWARD.least) * Math.min(guests.length, content + forgiven)) / guests.length);
      const change = { gold: 0, bread: 0, wood: 0, people: 0 };
      for (let i = 0; i < worth; i += 1) change[GOODS[(seed + i) % GOODS.length]] += 1;
      const forksBefore = this.forks;
      this.count += 1;
      this.doneOn = day;
      this.nextOn = day + EVERY[noiseAt(day, 8) > 0.5 ? 1 : 0];
      this.last = [...guests];
      this.said = [...this.said, ...plan.wishes.map(({ line }) => line)].slice(-REMEMBERS);
      let friends = null;
      if (isPerfect) {
        this.perfect += 1;
        friends = this.findFriends(plan);
      }
      this.plan = null;
      const differences = kingdom.stockBar.apply(change);
      kingdom.tell('did', 'supper', 1);
      return { content, isPerfect, forgiven, differences, friends, hasNewFork: this.forks > forksBefore };
    }

    // Two who have sat next to each other, or opposite. Those who know each other already are left out.
    findFriends({ columns, hasFoot, guests, chairs, seed }) {
      const table = tableOf({ columns, hasFoot });
      const inChair = (chair) => chairs.indexOf(chair + 1);
      const pairs = table.flatMap(({ chair, next, across }) => [...next, across].filter((other) => other > chair).map((other) => [guests[inChair(chair)], guests[inChair(other)]]));
      const isNew = ([a, b]) => !this.friends.some((pair) => (pair.a === a && pair.b === b) || (pair.a === b && pair.b === a));
      const fresh = pairs.filter(isNew);
      if (fresh.length === 0) return null;
      const [a, b] = fresh[Math.floor(noiseAt(seed, 3) * fresh.length)];
      const friends = { a, b, line: this.friends.length % SUPPER_FRIENDS.length, day: kingdom.day };
      this.friends.push(friends);
      this.news = true;
      return friends;
    }

    tellFriends({ a, b, line }) {
      const [first, second] = [a, b].map((key) => supperGuests.of(key)?.call ?? 'Somebody');
      const text = SUPPER_FRIENDS[line % SUPPER_FRIENDS.length].replace('{a}', first).replace('{b}', second);
      return text[0].toUpperCase() + text.slice(1);
    }

    // The way back to the throne. The night goes on by itself.
    goHome() {
      kingdom.places.go('hall');
    }

    leftTable() {
      this.isOn = false;
      if (this.plan) { // he has left before it was served: everything waits until tomorrow
        this.nextOn = kingdom.day + 1;
        kingdom.places.announce('Your supper guests keep their chairs warm for you');
      }
      this.doneOn = kingdom.day;
    }

    // ---- the question of the cook, in the evening
    buildWindow() {
      const window = new KingdomWindow({ id: 'supper-menu', title: 'Guests for supper', close: 'Not tonight', className: 'supper-window' });
      window.mustChoose = true;
      window.dialog.addEventListener('cancel', () => this.notTonight());
      window.onOpen = () => {
        window.dialog.closedBy = 'closerequest'; // there is a way to say no, so the escape key says it
        this.showMenus();
      };
      this.window = window;
    }

    notTonight() {
      this.nextOn = kingdom.day + LATER;
      this.doneOn = kingdom.day;
      this.plan = null;
      this.window.close();
    }

    showMenus() {
      const { body, foot, title } = this.window;
      const { guests } = this.plan;
      const isFirst = this.count === 0;
      title.textContent = isFirst ? 'Guests for supper' : `${countOf(guests.length, 'guest')} for supper`;
      body.innerHTML = '<div class="supper-faces" aria-hidden="true"></div><p class="supper-line"></p><div class="supper-menus"></div>';
      body.querySelector('.supper-faces').innerHTML = pictureOf(supperArt.company(guests.map((key) => supperGuests.of(key))));
      body.querySelector('.supper-line').textContent = isFirst ? 'Some guests of these days stay for supper. Each has one wish about the chair. What shall the cook make?' : 'They have washed their hands. What shall the cook make tonight?';
      body.querySelector('.supper-menus').append(...Object.entries(SUPPER_MENUS).map(([id, menu]) => this.menuCard(id, menu)));
      const later = document.createElement('button');
      later.type = 'button';
      later.className = 'answer start-over supper-later';
      later.innerHTML = '<span class="face">Not tonight</span>';
      later.addEventListener('click', () => this.notTonight());
      foot.replaceChildren(later);
    }

    menuCard(id, { title, price, about }) {
      const card = document.createElement('button');
      const canPay = kingdom.canPay(price);
      const [[key, amount] = []] = Object.entries(price);
      card.type = 'button';
      card.className = `deal supper-menu${canPay ? '' : ' is-poor'}`;
      card.disabled = !canPay;
      card.innerHTML = `<span class="deal-face">${pictureOf(supperArt.menuPicture(id))}<b></b><span></span><i>${key ? `${amount}${iconPicture(key)}` : 'Free'}</i></span>`;
      card.querySelector('b').textContent = title;
      card.querySelector('.deal-face > span').textContent = canPay ? about : `The cook shakes his head. This needs ${amount} ${key}.`;
      card.addEventListener('click', () => this.order(id));
      return card;
    }

    order(id) {
      if (!this.plan || this.plan.menu || !kingdom.pay(SUPPER_MENUS[id].price, { x: 60, y: 40 })) return;
      this.plan.menu = id;
      sound.play('pouch', { volume: 0.5 });
      this.window.close();
      this.sitDown();
    }

    // ---- in the hall: the fork over the throne, and friends who look in through the window while the other one speaks
    morning() {
      if (this.forks > this.forksSeen) this.sparkles = 0;
    }

    update(delta) {
      this.time += delta;
      if (kingdom.game.state === 'bedtime' && windowQueue.current?.isOpen) this.busyOn = kingdom.day; // somebody else has something to tell tonight
      if (!kingdom.places.isAway) this.updateFriend();
      if (this.sparkles === undefined || this.sparkles === null) return;
      if (kingdom.game.darkness > 0.05) return;
      if (this.sparkles === 0) sound.play('shimmer', { volume: 0.4 });
      this.sparkles += delta;
      this.forksSeen = this.forks;
      if (this.sparkles > 3.4) this.sparkles = null;
    }

    drawInFront(painter) {
      if (this.forks === 0) return;
      const shown = this.sparkles === 0 ? this.forksSeen : this.forks;
      if (shown > 0) painter.stamp(supperArt.goldenFork(shown), FORK.x - 21, FORK.y - 9); // the corner of the king is drawn over the wall, so it hangs here
      if (wantsLessMotion.matches) return;
      const { x, y } = FORK;
      const shine = (left, top, age) => {
        if (age <= 0 || age >= 1) return;
        const reach = Math.round(2 * arch(age));
        painter.rect(left - reach, top, reach * 2 + 1, 1, '#ffffff');
        painter.rect(left, top - reach, 1, reach * 2 + 1, '#ffffff');
      };
      shine(x + 14, y - 2, (this.time % 11) / 0.6);
      if (this.sparkles) for (let i = 0; i < 12; i += 1) shine(x + (noiseAt(i, 5) - 0.5) * 40, y + (noiseAt(i, 6) - 0.5) * 16, (this.sparkles - i * 0.2) / 0.7);
    }

    // The friend of whoever stands before the king, if that one is not in the hall as well.
    get friendOutside() {
      const { state, queue } = kingdom.game;
      if (this.friends.length === 0 || !['asking', 'reacting'].includes(state)) return null;
      const key = idOf(queue.first.request.name);
      const pair = this.friends.find(({ a, b }) => a === key || b === key);
      const friend = pair && (pair.a === key ? pair.b : pair.a);
      return !friend || queue.everyone().some(({ request }) => idOf(request.name) === friend) ? null : supperGuests.of(friend);
    }

    // He comes a moment after the other one has begun to speak, and leaves with him.
    updateFriend() {
      const friend = this.friendOutside;
      if (friend && this.waving?.friend !== friend) this.waving = { friend, from: this.time + 1.1, until: null };
      if (!this.waving) return;
      if (this.waving.friend !== friend) this.waving.until ??= this.time;
      if (this.waving.until !== null && this.time > this.waving.until + 0.5) this.waving = null;
    }

    drawOverTown(painter) {
      const { game } = kingdom;
      if (!this.waving) return;
      const { waving, time } = this;
      const { friend } = waving;
      const up = wantsLessMotion.matches ? Number(waving.until === null) : overshoot(shareOf(time, waving.from, 0.45)) * (1 - smooth(shareOf(time, waving.until ?? time, 0.4)));
      if (time < waving.from || up <= 0) return;
      const isGlad = game.state === 'reacting' && game.queue.first?.reaction === 'happy';
      const beat = (time * (isGlad ? 2.3 : 1.1)) % 1;
      const hop = wantsLessMotion.matches ? 0 : arch(beat) * (isGlad ? 4 : 1.6);
      const pose = { ...supperGuests.AT_TABLE, smiling: true, mouthOpen: isGlad && beat < 0.5, eyesClosed: time % 5 < 0.13 };
      const y = WINDOW.y + (1 - up) * 26 - hop + Math.max(-8, Math.min(5, friend.height - 25));
      stampPerson(painter, personSprite(friend.look, pose, false, game.levels.bread), WINDOW.x, y);
      const age = (time * 0.45) % 1;
      painter.faded(Math.min(1, (1 - age) * 2), () => painter.stamp(supperArt.heart(), WINDOW.x + 3 + Math.sin(age * 6) * 1.5, y - friend.height - 8 - age * 9));
    }

    // ---- the page of the book: who has found a friend at the king's table
    showPage(page) {
      this.news = false;
      const { friends, perfect, forks } = this;
      const missing = FORK_EVERY - (perfect % FORK_EVERY);
      kingsBook.note.textContent = `${countOf(this.count, 'supper')}, ${perfect} without a grumpy face`;
      const list = document.createElement('ul');
      list.className = 'friend-list';
      list.append(...[...friends].reverse().map((pair) => {
        const card = document.createElement('li');
        const guests = [pair.a, pair.b].map((key) => supperGuests.of(key)).filter(Boolean);
        card.innerHTML = `${pictureOf(supperArt.friends(guests))}<p></p><small></small>`;
        card.querySelector('p').textContent = this.tellFriends(pair);
        card.querySelector('small').textContent = `Since day ${pair.day}`;
        return card;
      }));
      const goal = document.createElement('p');
      goal.className = 'friend-goal';
      goal.innerHTML = pictureOf(supperArt.goldenFork(Math.min(FORK_STAGES, forks + Number(forks < FORK_STAGES))));
      goal.append(forks < FORK_STAGES ? `${countOf(missing, 'more supper')} without a grumpy face, and something golden hangs over the throne.` : 'Fork, knife and spoon hang over the throne. The cook dusts them every Friday.');
      page.append(goal, list);
    }

    // ---- saving
    pack() {
      const { count, perfect, nextOn, doneOn, busyOn, friends, last, said, news, forksSeen, plan } = this;
      return { count, perfect, nextOn, doneOn, busyOn, friends, last, said, news, forksSeen, ...(plan && { plan }) };
    }

    unpack({ plan = null, ...saved }) {
      const { friends, last, said, ...numbers } = structuredClone(saved);
      Object.assign(this, numbers, { friends, last, said, plan: structuredClone(plan), isSure: false }); // see layTable()
    }
  }

  // Whether a saved table is complete: all of its guests are in the game, each of them once, and each has a wish that this table knows.
  // Only the album knows everybody, so nobody asks before it is ready.
  function isWholePlan({ columns, hasFoot, soup, cake, guests, chairs, wishes, menu }) {
    const count = columns * 2 + Number(hasFoot);
    const taken = chairs.filter((chair) => chair > 0);
    const isOnce = (list) => new Set(list).size === list.length;
    const isKnown = ({ rel, what, who, line }, me) => {
      const words = Object.hasOwn(SUPPER_WISHES, rel) ? SUPPER_WISHES[rel] : {};
      const isAbout = what === 'who' ? who !== guests[me] && guests.includes(who) : who === '' && [...WORDS, 'king', 'soup', 'cake'].includes(what);
      return isAbout && Object.hasOwn(words, what) && Object.values(words).flat().includes(line);
    };
    return count <= 6 && [guests, chairs, wishes].every(({ length }) => length === count) && isOnce(guests) && guests.every((key) => supperGuests.of(key))
      && isOnce(taken) && taken.every((chair) => chair <= count) && soup !== cake && Math.max(soup, cake) <= columns
      && (menu === '' || Object.hasOwn(SUPPER_MENUS, menu)) && wishes.every(isKnown);
  }
  return kingdom.add('royal-supper', new RoyalSupper());
})();

// ---- the evening itself
ROOMS.supper = (() => {
  const art = supperArt;
  const { top: TOP, lower: LOWER } = SUPPER_ROWS;
  const { gold, white, red, pink, brown, black, orange } = PALETTE;
  const BODY = 24; // squares, from the shoes to the hair of a grown-up
  const FAR_FOOT = 26; // they stand behind the table, so their legs are never seen
  const NEAR_FOOT = 62;
  const END_FOOT = 48;
  const WAITING = { y: 101, middle: 89, wide: 106, most: 26 };
  const HOP = { seconds: 0.34, height: 9 };
  const SPEED = 62; // squares in a second, from the door to the waiting row
  const DRAG_FROM = 3; // squares, or it was only a tap
  const SHOW = { runs: 0.95, plates: 1, plateGap: 0.13, lifts: 2.7, eats: 3.5, talks: 4.6, throws: 4.5, fightEnds: 10.4 };
  const KING = -1;
  const SHOWS_FROM = 5; // seconds: when nobody touches anything at the first supper, the guests begin to speak by themselves
  const SHOWS_EVERY = 3.6;
  const HINT = 'Everybody has one wish. Give each of them a chair, and watch the faces.';
  const RESULTS = {
    perfect: ['Everybody is content, and the candles stand up straighter.', 'Not one grumpy face! The cook dances with the big spoon.', 'All of them are happy. Even the soup looked proud.'],
    some: ['A good supper. Some went home singing, some went home muttering.', 'The plates are empty, and most of the faces are friendly.', 'Nobody is hungry, and that is half of all happiness.'],
    fight: ['It was loud, and it was wonderful. The maid has asked for a boat.', 'More food was on the walls than in the guests. They want to come again!', 'The room smells of victory and of gravy.'],
  };

  // Where everything stands. A gap is the place between two columns.
  const placesOf = ({ columns, hasFoot }) => {
    const wide = columns === 3 ? 28 : 30;
    const left = columns === 3 ? 45 : hasFoot ? 47 : 53;
    const first = left + (columns === 3 ? 14 : 26);
    const columnAt = (column) => first + column * wide;
    const gapAt = (gap) => (gap === 0 ? left + 9 : columnAt(gap - 1) + wide / 2 + (gap === columns ? 1 : 0));
    return { left, right: gapAt(columns) + 11, columnAt, gapAt, king: { x: left - 9, y: END_FOOT }, end: { x: gapAt(columns) + 21, y: END_FOOT } };
  };

  const strongEnd = (value) => 1 - (1 - value) ** 3;
  const fromTo = (from, to, share) => from + (to - from) * share;

  // A layer without the empty squares around it, and with the light or the shade already in it. A guest fills only a small part of
  // his sheet, but the browser has to look at every square of it, in every frame.
  const trimmed = (part, glow = null) => {
    const { width, height } = part;
    const { left, right, top } = boundsOf(part);
    if (right <= left) return null;
    const { data } = part.context.getImageData(0, 0, width, height);
    let bottom = height;
    while (!data.subarray((bottom - 1) * width * 4, bottom * width * 4).some(Boolean)) bottom -= 1;
    const layer = new PixelLayer(right - left, bottom - top);
    layer.stamp(part, -left, -top);
    if (glow) {
      layer.context.globalCompositeOperation = 'source-atop';
      layer.context.globalAlpha = 0.16;
      layer.stamp(glow, -left, -top);
    }
    return { layer, left, top };
  };
  const trimmedParts = (parts, glows = {}) => Object.fromEntries(Object.entries(parts).map(([name, part]) => [name, trimmed(part, glows[name])]));
  const inLight = remembered((sprite) => trimmedParts(sprite, litParts(sprite, PERSON_BEAM)));
  const inShade = remembered((sprite) => trimmedParts(sprite, shadedParts(sprite)));
  const asKing = remembered((sprite) => trimmedParts(sprite));
  const asItIs = remembered((layer) => trimmed(layer));
  const put = (painter, piece, x, y) => {
    if (piece) painter.stamp(piece.layer, x + piece.left, y + piece.top);
  };

  return class SupperPlace extends Place {
    constructor(tools) {
      super('supper', tools);
      this.phase = null;
      this.guests = [];
      this.buildPanel();
      this.buildNote();
      this.spots = this.add('div', 'supper-spots');
      this.root.addEventListener('keydown', (event) => this.walkSpots(event));
    }

    // ---- what is written: a name with a wish, the button, and the note at the end
    buildPanel() {
      const panel = this.add('section', 'panel supper-panel');
      panel.innerHTML = '<span class="frame" aria-hidden="true"><i></i><i></i><i></i></span><p class="name"><span class="name-plate"><span class="name-text"></span></span></p><p class="words" aria-live="polite"></p><button type="button" class="answer accept supper-serve"><span class="face">Serve!</span></button>';
      this.panel = panel;
      this.nameText = panel.querySelector('.name-text');
      this.words = panel.querySelector('.words');
      this.serveButton = panel.querySelector('.supper-serve');
      this.serveButton.addEventListener('click', () => this.serve());
    }

    buildNote() {
      const note = this.add('section', 'panel note supper-note');
      note.innerHTML = '<span class="frame" aria-hidden="true"><i></i><i></i><i></i></span><p class="name"><span class="name-plate"><span class="name-text"></span></span></p><p class="words" aria-live="polite"></p><div class="supper-news"></div><button type="button" class="answer accept"><span class="face">Good night</span></button>';
      this.note = note;
      note.querySelector('.answer').addEventListener('click', () => royalSupper.goHome());
    }

    tell(name, text) {
      this.nameText.textContent = name;
      this.words.textContent = text;
    }

    // ---- the king comes in, and the guests come after him
    enter() {
      royalSupper.isOn = true;
      const plan = royalSupper.layTable();
      this.isPlaying = true; // so no news comes down from the upper edge
      this.sparks = [];
      this.hearts = [];
      this.flying = [];
      this.splats = [];
      this.show = null;
      this.held = null;
      this.chosen = null;
      this.wanted = null;
      this.sprung = 0; // the table jumps a little when a plate lands hard
      this.note.classList.remove('is-open');
      if (!plan) {
        this.phase = 'over';
        royalSupper.goHome();
        return;
      }
      plan.menu ||= 'strange';
      this.plan = plan;
      this.menu = plan.menu;
      this.places = placesOf(plan);
      this.table = supperPuzzle.tableOf(plan);
      this.kingLevel = this.game.levels.gold;
      this.guests = plan.guests.map((key, i) => {
        const guest = supperGuests.of(key);
        const chair = plan.chairs[i] - 1;
        const goal = chair >= 0 ? this.chairSpot(chair, guest) : this.waitingSpot(i);
        sound.prepareVoice(guest.person);
        return {
          ...guest, i, wish: plan.wishes[i], chair, x: chair >= 0 ? goal.x : 214 + i * 13, y: goal.y, goal, hop: null, shown: chair >= 0 ? 1 : 0, mood: 0, moodAt: -9, reactAt: null, voiceTone: guest.person.tone ?? 0,
          kind: Math.floor(noiseAt(plan.seed, i, 4) * 3), least: 54,
        };
      });
      this.scene = { table: this.table, guests: this.guests, soup: plan.soup, cake: plan.cake, columns: plan.columns };
      this.guests.forEach((guest) => { guest.mood = this.moodOf(guest); });
      this.phase = 'seats';
      this.root.classList.remove('is-shown');
      this.isFirst = royalSupper.count === 0;
      this.hints = this.isFirst ? 0 : null; // how many have spoken by themselves
      this.came = this.time;
      this.tell('The royal supper', this.isFirst ? HINT : `${countOf(this.guests.length, 'guest')}, ${this.guests.length} wishes, one table.`);
      this.panel.getBoundingClientRect();
      this.panel.classList.add('is-open');
      this.buildSpots();
      this.startButton = this.spots.firstElementChild;
      sound.play('bell', { volume: 0.3, tone: 5, delay: 0.3 });
    }

    leave() {
      this.isPlaying = false;
      this.phase = null;
      this.painter.context.canvas.style.cursor = '';
      this.panel.classList.remove('is-open');
      this.note.classList.remove('is-open');
      this.root.classList.remove('is-shown');
      this.root.querySelectorAll('.gain').forEach((gain) => gain.remove());
      royalSupper.leftTable();
    }

    escape() {
      if (this.phase === 'seats') royalSupper.goHome();
      else if (this.phase === 'show') this.endShow();
      else if (this.phase === 'over') royalSupper.goHome();
    }

    // ---- where somebody sits or waits: the place of the shoes, also of those that nobody sees
    chairSpot(chair, { height }) {
      const { side, column } = this.table[chair];
      const { columnAt, end } = this.places;
      if (side === 'far') return { x: columnAt(column), y: Math.min(FAR_FOOT, height + 6) };
      if (side === 'near') return { x: columnAt(column), y: height < 22 ? NEAR_FOOT - 7 : NEAR_FOOT };
      return { x: end.x, y: height < 20 ? END_FOOT - 10 : END_FOOT };
    }

    waitingSpot(i) {
      const count = this.plan.guests.length;
      const gap = Math.min(WAITING.most, WAITING.wide / (count - 1));
      return { x: Math.round(WAITING.middle + (i - (count - 1) / 2) * gap), y: supperGuests.of(this.plan.guests[i]).height < 20 ? WAITING.y - 3 : WAITING.y };
    }

    seating() {
      const seating = this.table.map(() => null);
      this.guests.forEach(({ i, chair }) => { if (chair >= 0) seating[chair] = i; });
      return seating;
    }

    inChair(chair) {
      return this.guests.find((guest) => guest.chair === chair) ?? null;
    }

    moodOf({ wish, i, chair }) {
      return chair < 0 ? 0 : supperPuzzle.check(wish, i, chair, this.seating(), this.scene);
    }

    // ---- the player's hand
    guestAt(x, y) {
      const order = [...this.guests].sort((a, b) => b.y - a.y);
      const isOn = (guest) => {
        const top = guest.y - guest.height - 2;
        const bottom = guest.chair >= 0 && this.table[guest.chair].side === 'far' ? 24 : guest.y + 3;
        return Math.abs(x - guest.x) <= 11 && y >= top && y <= bottom;
      };
      const isOnBubble = (guest) => {
        const box = this.bubbleSpot(guest);
        return guest.mood !== 1 && x >= box.x && x < box.x + art.BUBBLE.width && y >= box.y && y < box.y + art.BUBBLE.height;
      };
      return order.find(isOn) ?? order.find(isOnBubble) ?? null;
    }

    // The chair that is meant when somebody lets go here.
    chairAt(x, y, isGenerous = false) {
      const more = isGenerous ? 6 : 0;
      const wide = this.plan.columns === 3 ? 14 : 15;
      const found = this.table.find(({ side, column }) => {
        const middle = side === 'foot' ? this.places.end.x : this.places.columnAt(column);
        if (Math.abs(x - middle) > wide + (side === 'foot' ? more : 0)) return false;
        if (side === 'far') return y >= -12 - more && y < 31;
        if (side === 'near') return y >= 31 && y <= 68 + more;
        return y >= 8 && y <= 62 + more;
      });
      return found ? found.chair : -1;
    }

    tap(x, screenY) {
      if (this.phase !== 'seats') return;
      const y = screenY - LOWER;
      const guest = this.guestAt(x, y);
      this.hints = null;
      if (guest) {
        this.pressed = { guest, x, y };
        this.choose(guest);
        return;
      }
      const chair = this.chairAt(x, y);
      if (chair >= 0 && this.chosen) this.sit(this.chosen, chair);
      else if (this.chosen && y > 68) this.standUp(this.chosen);
    }

    point(x, screenY) {
      if (this.phase !== 'seats') return;
      const y = screenY - LOWER;
      this.pointer = { x, y };
      const { pressed } = this;
      if (pressed && !this.held && Math.hypot(x - pressed.x, y - pressed.y) > DRAG_FROM) {
        this.held = { guest: pressed.guest, x: pressed.guest.x, y: pressed.guest.y, lean: 0 };
        pressed.guest.hop = null;
        sound.play('hop', { volume: 0.25, tone: 3 });
      }
      this.wanted = this.held ? this.chairAt(x, y, true) : -1;
      this.painter.context.canvas.style.cursor = this.held ? 'grabbing' : this.guestAt(x, y) ? 'grab' : '';
    }

    release() {
      const { held, pointer } = this;
      this.pressed = null;
      this.held = null;
      this.wanted = -1;
      if (!held || this.phase !== 'seats') return;
      held.guest.x = held.x;
      held.guest.y = held.y;
      const chair = this.chairAt(pointer.x, pointer.y, true);
      if (chair >= 0) this.sit(held.guest, chair);
      else this.standUp(held.guest);
    }

    // His wish is said again, and whoever is meant looks up.
    choose(guest, isSilent = false) {
      this.chosen = guest;
      this.tell(guest.name, royalSupper.wordsOf(guest.wish));
      guest.spokeAt = this.time;
      this.spots.querySelectorAll('button').forEach((spot) => spot.classList.toggle('is-chosen', Number(spot.dataset.guest) === guest.i));
      if (!isSilent) sound.say(guest.person.voice, guest.mood < 0 ? 'sad' : 'ask', 0, guest.voiceTone, 0.4);
      const meant = guest.wish.who && this.guests.find(({ key }) => key === guest.wish.who);
      if (meant && !meant.hop) this.hopTo(meant, meant.goal, 5, 0.12);
    }

    hopTo(guest, goal, height = HOP.height, wait = 0) {
      guest.goal = goal;
      guest.hop = { from: { x: guest.x, y: guest.y }, time: -wait, height, isSmall: height < HOP.height };
    }

    sit(guest, chair) {
      const other = this.inChair(chair);
      if (other === guest) {
        this.hopTo(guest, guest.goal, 4);
        return;
      }
      if (other) { // they change places
        other.chair = guest.chair;
        this.hopTo(other, other.chair >= 0 ? this.chairSpot(other.chair, other) : this.waitingSpot(other.i), HOP.height, 0.08);
      }
      guest.chair = chair;
      this.hopTo(guest, this.chairSpot(chair, guest));
      this.changed(guest);
    }

    standUp(guest) {
      const wasSitting = guest.chair >= 0;
      guest.chair = -1;
      this.hopTo(guest, this.waitingSpot(guest.i));
      if (wasSitting) this.changed(guest);
    }

    // After every move all faces are right again: first the one who was moved, then the others, one after the other.
    changed(first) {
      this.plan.chairs = this.guests.map(({ chair }) => chair + 1);
      let wait = HOP.seconds + 0.05;
      [first, ...this.guests.filter((guest) => guest !== first)].forEach((guest) => {
        const mood = this.moodOf(guest);
        if (mood === (guest.nextMood ?? guest.mood) && guest !== first) return;
        guest.nextMood = mood;
        guest.reactAt = this.time + wait;
        wait += 0.16;
      });
      this.nameSpots();
      this.saveSoon();
    }

    saveSoon() {
      kingdom.places.rooms.harbour?.saveSoon?.();
    }

    react(guest) {
      const mood = guest.nextMood;
      guest.reactAt = null;
      const isNew = mood !== guest.mood;
      guest.mood = mood;
      guest.nextMood = undefined;
      if (!isNew && mood === 0) return;
      guest.moodAt = this.time;
      const head = guest.goal.y - guest.height;
      if (mood > 0) {
        const count = this.guests.filter((other) => other.mood > 0).length;
        supperNote(count * 2 + 2, { volume: 0.13 });
        supperNote(count * 2 + 6, { volume: 0.1, delay: 0.08 });
        sound.say(guest.person.voice, 'happy', 0.02, guest.voiceTone, 0.32);
        [0, 1, 2].forEach((n) => this.hearts.push({ x: guest.goal.x - 4 + n * 4, y: head + 4 - n * 2, time: -n * 0.13, sway: n * 2 }));
      } else if (mood < 0) {
        sound.say(guest.person.voice, 'sad', 0.02, guest.voiceTone, 0.36);
        sound.play('log2', { volume: 0.18, tone: -8 });
      }
    }

    // ---- keyboard and screen readers: a button on every guest and on every chair
    buildSpots() {
      const spot = (kind, number, act) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'supper-spot';
        button.dataset[kind] = number;
        button.addEventListener('click', act);
        return button;
      };
      this.spots.replaceChildren(
        ...this.guests.map((guest) => spot('guest', guest.i, () => {
          this.hints = null;
          if (this.phase === 'seats') this.choose(guest);
        })),
        ...this.table.map(({ chair }) => spot('chair', chair, () => {
          if (this.phase !== 'seats') return;
          this.hints = null;
          const other = this.inChair(chair);
          if (this.chosen && this.chosen !== other) this.sit(this.chosen, chair);
          else if (other) this.choose(other);
        })),
      );
      this.nameSpots();
    }

    nameSpots() {
      const SAID = { 1: 'content', 0: 'waits for neighbours', '-1': 'not content' };
      this.spots.querySelectorAll('button').forEach((button) => {
        const { guest: i, chair: number } = button.dataset;
        if (i !== undefined) {
          const guest = this.guests[i];
          const { x, y } = guest.chair >= 0 ? this.chairSpot(guest.chair, guest) : this.waitingSpot(guest.i);
          button.hidden = guest.chair >= 0;
          button.setAttribute('aria-label', `${guest.name}, waits. ${royalSupper.wordsOf(guest.wish)}`);
          this.put(button, x, y - 11 + LOWER);
          return;
        }
        const seat = this.table[number];
        const guest = this.inChair(Number(number));
        const at = seat.side === 'foot' ? [this.places.end.x, 34] : [this.places.columnAt(seat.column), seat.side === 'far' ? 9 : 50];
        const where = { far: 'behind the table', near: 'in front of the table', foot: 'at the end of the table' }[seat.side];
        button.setAttribute('aria-label', `Chair ${Number(number) + 1}, ${where}${seat.next.includes(KING) ? ', beside the king' : ''}: ${guest ? `${guest.name}, ${SAID[this.moodOf(guest)]}` : 'empty'}`);
        this.put(button, at[0], at[1] + LOWER);
      });
    }

    // The arrow keys go to the next guest or chair in their direction.
    walkSpots(event) {
      const way = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
      const from = event.target.closest('.supper-spot');
      if (!way || !from) return;
      event.preventDefault();
      const middleOf = (element) => { const box = element.getBoundingClientRect(); return [box.left + box.width / 2, box.top + box.height / 2]; };
      const [x, y] = middleOf(from);
      const steps = [...this.spots.querySelectorAll('button:not([hidden])')].filter((spot) => spot !== from).map((spot) => {
        const [right, down] = middleOf(spot).map((value, i) => value - [x, y][i]);
        const ahead = right * way[0] + down * way[1];
        return { spot, ahead, cost: ahead + Math.abs(right * way[1] + down * way[0]) * 2.2 };
      }).filter(({ ahead }) => ahead > 4).sort((a, b) => a.cost - b.cost);
      steps[0]?.spot.focus();
    }

    // ---- "Serve!"
    serve() {
      if (this.phase !== 'seats') return;
      this.release();
      this.phase = 'show';
      this.painter.context.canvas.style.cursor = '';
      this.chosen = null;
      this.wanted = -1;
      document.activeElement?.blur();
      const free = this.table.map(({ chair }) => chair).filter((chair) => !this.inChair(chair));
      this.guests.filter(({ chair }) => chair < 0).forEach((guest, i) => {
        guest.chair = free[i];
        this.hopTo(guest, this.chairSpot(guest.chair, guest), 14, i * 0.1);
        if (guest.hop) guest.hop.seconds = 0.6;
      });
      this.plan.chairs = this.guests.map(({ chair }) => chair + 1);
      const moods = this.guests.map((guest) => this.moodOf(guest) > 0);
      this.guests.forEach((guest, i) => {
        const mood = moods[i] ? 1 : -1;
        if (mood === guest.mood) return;
        guest.nextMood = mood;
        guest.reactAt = this.time + 0.75 + i * 0.05;
      });
      const { seed } = this.plan;
      this.result = royalSupper.settle(moods);
      this.saveSoon();
      this.makeShow(moods, seed);
      this.panel.classList.remove('is-open');
      this.root.classList.add('is-shown');
      sound.play('plates', { volume: 0.55 });
      sound.play('button', { volume: 0.4 });
    }

    // Everything that will happen at this table, in a list with times. Only the seed of the supper decides.
    makeShow(moods, seed) {
      const dice = supperPuzzle.diceOf(seed + 77);
      const grumpy = this.guests.filter((_, i) => !moods[i]);
      const glad = this.guests.filter((_, i) => moods[i]);
      const isFight = grumpy.length * 2 > this.guests.length;
      const acts = [];
      const add = (at, act) => acts.push({ at, act });
      const eaters = [KING, ...this.guests.map(({ i }) => i)];
      const styles = ['neat', 'shovel', 'dive', 'stare'];
      const plates = eaters.map((who, n) => {
        const lands = SHOW.plates + n * SHOW.plateGap + 0.5;
        const style = who === KING ? 'neat' : this.guests[who].isAnimal ? 'dive' : styles[Math.floor(dice() * styles.length)];
        const begins = SHOW.eats + dice() * 0.7 + (style === 'stare' ? 1.7 : 0);
        const gap = { neat: 1.15, shovel: 0.62, dive: 0.7, stare: 0.12 }[style];
        const bites = [0, 1, 2, 3].map((turn) => begins + turn * gap + dice() * 0.12);
        add(lands - SOUND_AHEAD, () => { sound.play('button', { volume: 0.34, tone: 8 + n * 1.5, delay: SOUND_AHEAD }); });
        add(lands, () => { this.sprung = 1; });
        bites.forEach((at, turn) => add(at, () => this.bite(who, style, turn)));
        return { who, lands, style, bites, kind: who === KING ? 0 : this.guests[who].kind };
      });
      add(SHOW.lifts - SOUND_AHEAD, () => { sound.play('shimmer', { volume: 0.36, tone: this.menu === 'strange' ? -5 : 0, delay: SOUND_AHEAD }); });
      add(SHOW.lifts + 0.12, () => this.steam());

      // those who like each other lift their glasses
      const clinks = [];
      const pairs = this.table.flatMap(({ chair, next, across }) => [...next, across].filter((other) => other > chair || (other === KING && next.includes(KING)))
        .map((other) => [this.inChair(chair).i, other === KING ? KING : this.inChair(other).i])).filter((pair) => pair.every((who) => who === KING || moods[who]));
      const talksUntil = isFight ? SHOW.throws : 8.6;
      supperPuzzle.shuffled(pairs, dice).slice(0, 7).forEach((pair, n) => {
        const at = SHOW.talks + n * 0.62 - (isFight ? 0.9 : 0);
        if (at + 0.4 > talksUntil) return;
        clinks.push({ pair, at });
        add(at - SOUND_AHEAD, () => { sound.play('coin1', { volume: 0.3, tone: 9 + (n % 3) * 2, delay: SOUND_AHEAD }); });
        add(at, () => {
          const { x, y } = this.clinkSpot(pair);
          this.flying.push({ isSpark: true, x, y, time: 0 });
          pair.filter((who) => who !== KING).forEach((who) => { this.guests[who].laughAt = this.time; });
        });
        add(at + 0.1, () => { const who = pair.find((one) => one !== KING); const guest = this.guests[who]; sound.say(guest.person.voice, 'happy', 0, guest.voiceTone + 1, 0.3); });
      });

      // and those who do not, find another use for a bun
      const throwIt = (at, from, to, kind) => {
        add(at - 0.16, () => { this.guests[from].throwAt = this.time; });
        add(at, () => this.launch(from, to, kind));
      };
      if (isFight) {
        let at = SHOW.throws;
        for (let n = 0; at < SHOW.fightEnds - 1.2; n += 1) {
          const from = n < grumpy.length ? grumpy[n].i : Math.floor(dice() * this.guests.length);
          const others = eaters.filter((who) => who !== from);
          const to = dice() < 0.3 ? null : others[Math.floor(dice() * others.length)];
          throwIt(at, from, to, n === 0 ? 0 : Math.floor(dice() * 6));
          at += n < 3 ? 0.62 : 0.07 + dice() * 0.14;
        }
        add(SHOW.throws + 1.4, () => { this.guests.forEach((guest) => { guest.isOverIt = true; }); }); // it is too much fun to stay angry
        add(SHOW.throws + 0.4, () => sound.play('cheer', { volume: 0.4, tone: 3 }));
        add(SHOW.throws + 2.6, () => sound.play('row', { volume: 0.4 }));
        add(SHOW.fightEnds, () => { this.kingUp = this.time; this.guests.forEach((guest, i) => { guest.laughAt = this.time + i * 0.05; guest.isOverIt = true; }); sound.play('cheer', { volume: 0.5 }); });
      } else {
        grumpy.forEach(({ i, chair }, n) => {
          const around = this.table[chair].next.map((other) => (other === KING ? KING : this.inChair(other).i));
          [0, 1].forEach((turn) => throwIt(5.1 + n * 0.55 + turn * 1.9, i, around[turn % around.length], turn === 1 && this.menu === 'fine' ? 2 : 0));
        });
      }

      // the glass, the speech
      const speaks = isFight ? SHOW.fightEnds + 1.5 : 9.2;
      const speaker = (isFight ? grumpy : glad.length > 0 ? glad : grumpy).filter(({ isAnimal }) => !isAnimal)[0] ?? this.guests.find(({ isAnimal }) => !isAnimal) ?? this.guests[0];
      const kinds = isFight ? 'fight' : dice() < 0.4 ? this.menu : grumpy.length === 0 ? 'perfect' : 'some';
      const lines = SUPPER_TOASTS[kinds];
      const text = lines[Math.floor(dice() * lines.length)];
      [0, 0.22].forEach((more) => add(speaks - 0.7 + more, () => sound.play('coin1', { volume: 0.28, tone: 12 })));
      add(speaks, () => {
        this.tell(speaker.name, text);
        this.panel.classList.add('is-open');
        sound.say(speaker.person.voice, 'ask', 0.1, speaker.voiceTone, 0.5);
      });
      const cheers = speaks + 3.3;
      add(cheers, () => {
        sound.play('toast', { volume: 0.55 });
        sound.play('cheer', { volume: 0.45, delay: 0.12 });
        this.guests.forEach((guest, i) => { guest.laughAt = this.time + i * 0.06; });
        if (grumpy.length === 0) this.guests.forEach(({ goal, height }, i) => [0, 1, 2].forEach((n) => this.hearts.push({ x: goal.x - 5 + n * 5, y: goal.y - height + 3, time: -i * 0.07 - n * 0.16, sway: n * 2 + i })));
        if (this.menu === 'fine') [40, 88, 136].forEach((x) => this.scatter(x, 8, gold, 12, 1.2));
      });
      this.show = { time: 0, acts: acts.sort((a, b) => a.at - b.at), next: 0, plates, clinks, isFight, speaker, speaks, cheers, ends: cheers + 1.9, seed };
      this.kingUp = null;
    }

    headOf(who) {
      if (who === KING) return { x: this.places.king.x + 2, y: END_FOOT - 24 };
      const { x, y, height } = this.guests[who];
      return { x, y: y - Math.min(height, BODY) + 7 };
    }

    plateSpot(who) {
      if (who === KING) return { x: this.places.left + 9, y: 31, side: 'king' };
      const { chair } = this.guests[who];
      const { side, column } = this.table[chair];
      if (side === 'foot') return { x: this.places.right - 10, y: 31, side };
      return { x: this.places.columnAt(column), y: side === 'far' ? 25 : 35, side };
    }

    clinkSpot(pair) {
      const [a, b] = pair.map((who) => this.headOf(who));
      return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 + (Math.abs(a.y - b.y) > 14 ? 0 : 5) };
    }

    steam() {
      const color = { simple: 'rgba(255, 246, 222, .75)', fine: '#fff18e', strange: '#8bd668' }[this.menu];
      this.show.plates.forEach(({ who }) => {
        const { x, y } = this.plateSpot(who);
        this.puff(x, y - 5, color, 5, { spread: 7, rise: 12, size: 3, seconds: 1.1 });
      });
    }

    bite(who, style, turn) {
      const { x, y } = this.plateSpot(who);
      const tone = who === KING ? -4 : 2 + (who % 4) * 2;
      sound.play('chop', { volume: style === 'neat' ? 0.05 : 0.09, tone: 8 + tone });
      if (style !== 'neat') this.scatter(x, y - 4, { simple: orange, fine: gold, strange: PALETTE.leaf }[this.menu], style === 'dive' ? 6 : 3, 0.7);
      if (who === KING) return;
      const guest = this.guests[who];
      guest.biteAt = this.time;
      if (this.menu === 'strange' && turn % 2 === 1) {
        guest.tint = ['#4aa84f', '#8a4fc0', '#3f8fd8', '#e66a9a'][(who + turn) % 4];
        guest.tintAt = this.time;
        const head = this.headOf(who);
        this.puff(head.x + 5, head.y - 2, guest.tint, 3, { spread: 5, rise: 13, size: 3, seconds: 0.9 });
      }
      if (this.menu === 'simple' && turn === 3 && !guest.isAnimal) { // a button gives up
        this.flying.push({ isButton: true, x: guest.x, y: guest.y - 10, speedX: (who % 2 ? 1 : -1) * 34, speedY: -58, time: 0 });
        sound.play('housepop', { volume: 0.2, tone: 9 + who });
      }
    }

    launch(from, to, kind) {
      const start = this.headOf(from);
      const target = to === null ? this.wallSpot() : this.headOf(to);
      this.flying.push({ isFood: true, kind, from: { x: start.x, y: start.y - 6 }, target, to, time: 0, seconds: 0.46 + Math.hypot(target.x - start.x, target.y - start.y) / 260 });
      sound.play('whoosh', { volume: 0.13, tone: 7 });
    }

    // Where a bad throw ends: on the wall, or on the cloth.
    wallSpot() {
      const n = this.splats.length + this.flying.length * 3;
      const isCloth = noiseAt(n, 5) < 0.4;
      return isCloth ? { x: this.places.left + 8 + noiseAt(n, 1) * (this.places.right - this.places.left - 16), y: 42 + noiseAt(n, 2) * 5, isCloth } : { x: 30 + noiseAt(n, 1) * 134, y: -11 + noiseAt(n, 2) * 18, isCloth };
    }

    hit({ kind, to, target }) {
      const ramp = [orange, red, white, PALETTE.blue, PALETTE.plaster, red][kind];
      sound.play(kind === 0 ? 'log2' : 'egg', { volume: 0.26, tone: kind === 0 ? 6 : kind * 1.5 });
      this.scatter(target.x, target.y, ramp, kind === 0 ? 4 : 9, 0.9);
      if (to === null) this.splats.push({ ...target, kind, seed: Math.round(target.x) });
      else if (to === KING) this.kingHit = { at: this.time, kind };
      else {
        const guest = this.guests[to];
        guest.hitAt = this.time;
        if (kind > 0) guest.mess = kind;
        sound.say(guest.person.voice, 'sad', 0, guest.voiceTone + 2, 0.18);
      }
    }

    // Whoever does not want to wait, or the end of the speech: the goods fly to the numbers, and the note says what has come of it.
    endShow() {
      if (this.phase !== 'show') return;
      this.phase = 'over';
      const { content, isPerfect, forgiven, differences, friends, hasNewFork } = this.result;
      const lines = RESULTS[isPerfect ? 'perfect' : this.show.isFight ? 'fight' : 'some'];
      this.panel.classList.remove('is-open');
      this.goods.carry(differences, { x: 88, y: 28 + LOWER });
      this.note.querySelector('.name-text').textContent = isPerfect ? 'A perfect supper' : `${content} of ${this.guests.length} content`;
      this.note.querySelector('.words').textContent = lines[this.show.seed % lines.length] + (forgiven ? ' One of the grumpy ones has forgiven you, because of the gold.' : '');
      const news = this.note.querySelector('.supper-news');
      news.replaceChildren();
      const row = (layer, text, kind) => {
        const line = document.createElement('p');
        line.className = `supper-${kind}`;
        line.innerHTML = pictureOf(layer);
        line.append(text);
        news.append(line);
      };
      if (friends) row(art.friends([friends.a, friends.b].map((key) => supperGuests.of(key))), royalSupper.tellFriends(friends), 'friends');
      if (isPerfect) {
        const { forks, perfect } = royalSupper;
        const missing = 3 - (perfect % 3);
        if (hasNewFork) row(art.goldenFork(forks), forks === 1 ? 'And a golden fork for the wall over the throne!' : forks === 2 ? 'And a golden knife! It hangs beside the fork.' : 'And a golden spoon! The wall over the throne is complete.', 'fork');
        else if (forks < 3) row(art.goldenFork(forks + 1), `${countOf(missing, 'more supper')} like this, and it hangs over the throne.`, 'goal');
      }
      this.note.getBoundingClientRect();
      this.note.classList.add('is-open');
      sound.play(isPerfect ? 'fanfare' : 'win', { volume: 0.4 });
      setTimeout(() => { if (this.phase === 'over') this.note.querySelector('.answer').focus({ preventScroll: true }); }, 350);
    }

    press() {}

    // ---- every frame
    update(delta) {
      super.update(delta);
      if (this.phase === null || !this.plan) return;
      this.guests.forEach((guest) => this.moveGuest(guest, delta));
      this.moveHeld(delta);
      this.sprung = Math.max(0, this.sprung - delta * 7);
      this.hearts.forEach((one) => { one.time += delta; });
      this.hearts = this.hearts.filter(({ time }) => time < 1.1);
      this.updateFlying(delta);
      if (this.phase === 'seats' && this.hints !== null && this.time - this.came > SHOWS_FROM + this.hints * SHOWS_EVERY) {
        this.choose(this.guests[this.hints]);
        this.hints = this.hints + 1 < this.guests.length ? this.hints + 1 : null;
      }
      if (this.phase === 'seats') this.serveButton.classList.toggle('is-ready', this.guests.every(({ chair }) => chair >= 0));
      if (this.phase !== 'show') return;
      const { show } = this;
      show.time += delta;
      while (this.show === show && show.next < show.acts.length && show.acts[show.next].at <= show.time) {
        show.acts[show.next].act();
        show.next += 1;
      }
      if (show.time > show.ends) this.endShow();
    }

    moveGuest(guest, delta) {
      const { goal } = guest;
      if (guest.reactAt !== null && this.time >= guest.reactAt) this.react(guest);
      // the wishes of those who wait make room for those who sit in front of them
      const isInTheWay = this.guests.some((other) => other.chair >= 0 && other.mood < 1 && this.table[other.chair].side === 'near' && Math.abs(other.goal.x - goal.x) < 23);
      guest.least += clamp((isInTheWay ? 62 : 54) - guest.least, -delta * 45, delta * 45);
      if (this.held?.guest === guest) return;
      if (guest.hop) {
        const { hop } = guest;
        hop.time += delta;
        const share = clamp(hop.time / (hop.seconds ?? HOP.seconds), 0, 1);
        guest.x = fromTo(hop.from.x, goal.x, smooth(share));
        guest.y = fromTo(hop.from.y, goal.y, smooth(share));
        guest.lift = arch(share) * hop.height;
        if (share < 1) return;
        guest.lift = 0;
        guest.landedAt = this.time;
        guest.hop = null;
        if (!hop.isSmall) sound.play(guest.chair >= 0 ? 'sit' : 'step1', { volume: 0.34, tone: guest.isAnimal ? 5 : 0 });
        return;
      }
      if (guest.x === goal.x) {
        guest.shown = Math.min(1, guest.shown + delta * 5);
        return;
      }
      guest.x = Math.max(goal.x, guest.x - SPEED * delta); // they come from the door on the right
      if (guest.x > goal.x) return;
      guest.landedAt = this.time;
      supperNote(guest.i * 2, { volume: 0.09 });
    }

    // Somebody hangs in the hand of the king's will: a little late, and the shoes swing.
    moveHeld(delta) {
      const { held, pointer } = this;
      if (!held) return;
      const speed = wantsLessMotion.matches ? 1 : 1 - Math.exp(-delta * 22);
      const before = held.x;
      held.x = fromTo(held.x, clamp(pointer.x, 12, 196), speed);
      held.y = fromTo(held.y, clamp(pointer.y + Math.min(held.guest.height, BODY) * 0.55, 8, 108), speed);
      const wanted = clamp(((held.x - before) / Math.max(delta, 0.001)) * -0.03, -4, 4);
      held.push = (held.push ?? 0) + ((wanted - held.lean) * 130 - (held.push ?? 0) * 11) * delta;
      held.lean += held.push * delta;
      held.guest.x = held.x;
      held.guest.y = held.y;
    }

    updateFlying(delta) {
      this.flying.forEach((one) => {
        one.time += delta;
        if (!one.isButton) return;
        one.speedY += 150 * delta;
        one.x += one.speedX * delta;
        one.y += one.speedY * delta;
      });
      this.flying.filter((one) => one.isFood && one.time >= one.seconds).forEach((one) => this.hit(one));
      this.flying = this.flying.filter((one) => one.time < (one.isFood ? one.seconds : one.isSpark ? 0.3 : 1.1));
    }

    // ---- drawing
    draw() {
      const { painter, plan } = this;
      if (!plan) return;
      const { left, right, columnAt, king, end } = this.places;
      painter.context.save();
      painter.context.translate(0, LOWER * ROOM_SCALE);
      painter.stamp(art.drawRoom(), 0, TOP);
      this.drawFire();
      const drawSplats = (isOnCloth) => this.splats.forEach(({ x, y, kind, seed, isCloth }) => { if (isCloth === isOnCloth) painter.stamp(art.splat(kind, seed), Math.round(x) - 8, Math.round(y) - 7); });
      drawSplats(false);
      this.drawDog();
      const wants = (chair) => this.wanted === chair || (!this.held && this.chosen && this.phase === 'seats' && !this.inChair(chair) && this.time % 1.1 < 0.55);
      const inHand = this.held?.guest;
      const sitting = (side) => this.guests.filter((guest) => guest !== inHand && guest.chair >= 0 && this.table[guest.chair].side === side);
      this.table.forEach(({ side, chair, column }) => { if (side === 'far') painter.stamp(art.chairBack(wants(chair)), columnAt(column) - 12, -2); });
      sitting('far').forEach((guest) => this.drawGuest(guest));
      painter.stamp(art.sideChair(true, false), king.x - 17, END_FOOT - 45);
      drawShadow(painter, king.x, END_FOOT + 1, 12);
      const foot = this.table.find(({ side }) => side === 'foot');
      if (foot) {
        drawShadow(painter, end.x, END_FOOT + 2, 12);
        painter.stamp(this.turnedChair(wants(foot.chair)), end.x - 12, END_FOOT - 45);
      }
      this.drawKing(king);
      put(painter, asItIs(art.drawTable(left, right)), 0, TOP);
      drawSplats(true);
      this.drawOnTable();
      sitting('foot').forEach((guest) => this.drawGuest(guest));
      this.table.forEach(({ side, chair, column }) => {
        if (side !== 'near') return;
        const x = columnAt(column);
        drawShadow(painter, x, NEAR_FOOT + 3, 11);
        painter.stamp(art.stool(wants(chair)), x - 10, NEAR_FOOT - 9);
      });
      sitting('near').forEach((guest) => this.drawGuest(guest));
      const waiting = this.guests.filter((guest) => guest !== inHand && guest.chair < 0);
      waiting.forEach((guest) => this.drawGuest(guest));
      this.drawMice();
      this.drawMugsInHands();
      this.drawLight();
      this.drawFlying();
      this.guests.filter((guest) => guest !== inHand).forEach((guest) => this.drawCloud(guest));
      if (this.phase === 'seats') this.guests.filter((guest) => guest !== inHand).sort((a, b) => a.y - b.y).forEach((guest) => this.drawBubble(guest));
      if (inHand) {
        this.drawGuest(inHand);
        this.drawBubble(inHand);
      }
      this.hearts.forEach(({ x, y, time, sway }) => {
        if (time <= 0) return;
        painter.faded(Math.min(1, (1.1 - time) * 3), () => painter.stamp(art.heart(), x - 4 + Math.sin(time * 5 + sway) * 2, y - strongEnd(Math.min(1, time)) * 15));
      });
      this.drawSparks();
      painter.context.restore();
    }

    turnedChair(isWanted) {
      this.turned ??= new Map();
      if (!this.turned.has(isWanted)) this.turned.set(isWanted, mirrored(art.sideChair(false, isWanted)));
      return this.turned.get(isWanted);
    }

    // How somebody holds himself in this moment, and the face that goes with it.
    poseOf(guest) {
      const { time } = this;
      const calm = wantsLessMotion.matches;
      const since = time - guest.moodAt;
      const isHeld = this.held?.guest === guest;
      const isWalking = !guest.hop && !isHeld && guest.x > guest.goal.x;
      const isSpeaking = guest.spokeAt !== undefined && time - guest.spokeAt < 1.3;
      const isGrumpy = guest.mood < 0 && !guest.isOverIt;
      const isGlad = guest.mood > 0 || guest.isOverIt;
      const landed = time - (guest.landedAt ?? -9);
      const laugh = time - (guest.laughAt ?? -9);
      const bitten = time - (guest.biteAt ?? -9);
      const thrown = time - (guest.throwAt ?? -9);
      const beaten = time - (guest.hitAt ?? -9);
      const breath = Math.sin(time * 1.7 + guest.i * 1.9) * 0.35 + 0.35;
      const motion = { lift: guest.lift ?? 0, sink: isWalking ? walkingSink(guest.x - guest.goal.x) : breath * 0.6, headDrop: 0, lean: 0, shake: 0 };
      if (!calm) {
        if (landed < 0.32) motion.sink += arch(landed / 0.32) * 2.6;
        if (isGlad && since < 0.75) motion.lift += Math.abs(Math.sin((since / 0.75) * Math.PI * 2)) * 4;
        if (isGrumpy && since < 0.55) motion.shake = Math.sin(since * 46) * (0.55 - since) * 3.4;
        if (laugh >= 0 && laugh < 0.9) motion.lift += Math.abs(Math.sin(laugh * 12)) * 1.8;
        if (thrown < 0.4) motion.lean = (thrown < 0.16 ? -(thrown / 0.16) * 3 : fromTo(3.5, 0, shareOf(thrown, 0.16, 0.24))) * (this.facesLeft(guest) ? -1 : 1);
        if (beaten < 0.5) motion.lean += Math.sin(beaten * 26) * (0.5 - beaten) * 6;
        if (isGlad && since > 1 && this.phase === 'seats') motion.lean += Math.sin(time * 3 + guest.i) * 0.5;
      }
      const eats = this.show && bitten < 0.55;
      if (eats) motion.headDrop = arch(bitten / 0.55) * ({ dive: 7, shovel: 4, stare: 3, neat: 2 }[this.styleOf(guest)] ?? 2);
      if (this.show?.speaker === guest) motion.lift += overshoot(shareOf(this.show.time, this.show.speaks - 0.7, 0.4)) * 5;
      if (isHeld) motion.lean = this.held.lean;
      const isTalking = isSpeaking || (this.show?.speaker === guest && this.show.time > this.show.speaks && this.show.time < this.show.cheers);
      const chews = this.show && bitten < 0.9 && bitten > 0.25;
      return {
        motion, isGrumpy: isGrumpy && !isHeld, isGlad: isGlad && !isHeld, isHeld,
        pose: {
          ...supperGuests.AT_TABLE, legs: isWalking ? walkingLegs(guest.x - guest.goal.x) : isHeld || guest.hop ? (time % 0.3 < 0.15 ? 'stride' : 'push') : isGrumpy && time % 0.5 < 0.25 ? 'push' : 'stand',
          eyesClosed: (time + guest.i * 0.7) % 4.3 < 0.12 || (laugh >= 0 && laugh < 0.9) || beaten < 0.3, smiling: Boolean(isGlad), mouthOpen: (isTalking && time % 0.26 < 0.14) || (laugh >= 0 && laugh < 0.9) || Boolean(chews && time % 0.24 < 0.12) || isHeld,
          headTurned: isGrumpy && !isHeld && since > 0.4 && !this.show,
        },
      };
    }

    styleOf({ i }) {
      return this.show.plates.find(({ who }) => who === i).style;
    }

    facesLeft(guest) {
      if (guest.chair < 0) return guest.x > WAITING.middle || guest.x > guest.goal.x;
      const { side, column } = this.table[guest.chair];
      return side === 'foot' || column >= this.plan.columns / 2;
    }

    drawGuest(guest) {
      const { painter } = this;
      const { motion, pose, isGrumpy, isGlad, isHeld } = this.poseOf(guest);
      const isFlipped = this.facesLeft(guest);
      const sprite = personSprite(guest.look, pose, isFlipped, this.game.levels.bread);
      const x = guest.x + motion.shake;
      const isWaiting = guest.chair < 0;
      if (isWaiting || isHeld) drawShadow(painter, guest.x, isHeld ? Math.max(guest.y + 7, 0) : guest.y, isHeld ? 6 : 8, isHeld ? 0.22 : 0.35);
      const left = x - SPRITE.footX;
      const top = guest.y - SPRITE.footY - motion.lift;
      const headX = left + motion.lean * (isHeld ? 0.5 : 1.4);
      const headY = top + motion.sink + motion.headDrop;
      const { legs, body, head } = isWaiting && !isHeld ? inShade(sprite) : inLight(sprite);
      put(painter, legs, left - (isHeld ? motion.lean : 0), top);
      put(painter, body, left + (isHeld ? 0 : motion.lean), top + motion.sink);
      put(painter, head, headX, headY);
      this.drawFeelings(guest, sprite, { headX, headY, left: left + motion.lean, top: top + motion.sink, isFlipped, isGrumpy, isGlad, pose });
    }

    // Rosy cheeks, angry brows, folded arms, a face in another colour, and what stuck to it.
    drawFeelings(guest, sprite, { headX, headY, left, top, isFlipped, isGrumpy, isGlad, pose }) {
      const { painter, time } = this;
      const { look } = guest;
      const tinted = guest.tint ? time - guest.tintAt : 9;
      if (tinted < 1.5) painter.faded(Math.min(0.72, (1.5 - tinted) * 1.4), () => put(painter, asItIs(this.tintedHead(sprite.head, guest.tint)), headX, headY));
      if (!guest.isAnimal) {
        const [right, down] = [look.build === 'old' ? 2 : 0, look.build === 'child' ? 5 : look.build === 'old' ? 2 : 0];
        const turned = pose.headTurned !== isFlipped;
        const dot = (column, row, wide, color) => {
          const at = SPRITE.footX - 6 + column + right;
          painter.rect(headX + (turned ? SPRITE.width - at - wide : at), headY + SPRITE.footY - BODY + down + row, wide, 1, color);
        };
        if (isGlad) [[4, 7], [10, 7]].forEach(([column, row]) => dot(column, row, 1, '#f0708a'));
        if (isGrumpy) {
          [[4, 3], [10, 3]].forEach(([column, row]) => dot(column, row, 1, brown[0]));
          [[5, 4], [8, 4]].forEach(([column, row]) => dot(column, row, 2, brown[0]));
          if (!look.beard) dot(6, 8, 3, brown[1]);
        }
      }
      if (isGrumpy && !guest.isAnimal && time - guest.moodAt > 0.35 && !(this.show && time - (guest.throwAt ?? -9) < 0.5)) {
        const cloth = PALETTE[look.top] ?? PALETTE.stone;
        const [x, y] = [left + SPRITE.footX, top + SPRITE.footY - (look.build === 'child' ? 10 : 12)];
        painter.rect(x - 6, y - 1, 12, 4, OUTLINE);
        painter.rect(x - 5, y, 10, 2, cloth[2]);
        painter.rect(x - 5, y, 8, 1, cloth[3]);
        painter.rect(isFlipped ? x - 5 : x + 3, y, 2, 2, PALETTE.skin?.[3] ?? '#f0b48a');
      }
      if (guest.mess) {
        const [x, y] = [headX + SPRITE.footX - 5, headY + SPRITE.footY - Math.min(guest.height, 30) - 1];
        const color = [orange[3], red[3], white[4], PALETTE.blue[3], PALETTE.plaster[2], red[2]][guest.mess];
        painter.rect(x, y, 10, 4, OUTLINE);
        painter.rect(x + 1, y + 1, 8, 2, color);
        painter.rect(x + 2, y, 6, 1, color);
        painter.rect(x + 2, y + 3, 1, 3, color);
        painter.rect(x + 7, y + 3, 1, 2, color);
      }
    }

    tintedHead(head, color) {
      this.tinted ??= new Map();
      const of = this.tinted.get(head) ?? new Map();
      this.tinted.set(head, of);
      if (!of.has(color)) {
        const layer = new PixelLayer(SPRITE.width, SPRITE.height);
        layer.stamp(head);
        layer.context.globalCompositeOperation = 'source-atop';
        layer.context.globalAlpha = 0.7;
        layer.rect(0, 0, SPRITE.width, SPRITE.height, color);
        of.set(color, layer);
      }
      return of.get(color);
    }

    // ---- the wish over the head: white while it waits, a small thunderstorm when it is broken, and gone when it is fulfilled
    bubbleSpot(guest) {
      const { width, height } = art.BUBBLE;
      const side = guest.chair >= 0 && this.held?.guest !== guest ? this.table[guest.chair].side : '';
      const x = Math.round(guest.x - width / 2);
      if (side) return { x, y: { far: 15, near: NEAR_FOOT - 14, foot: END_FOOT - 14 }[side], isUnder: true }; // so the faces and the dishes can be seen
      return { x, y: Math.max(this.held?.guest === guest ? TOP : guest.least, Math.round(guest.y - Math.min(guest.height, 30) - height - 1)), isUnder: false };
    }

    drawBubble(guest) {
      const { painter, time } = this;
      const since = time - guest.moodAt;
      if (guest.hop && !guest.hop.isSmall) return;
      if (guest.mood > 0 && since > 0.12) return;
      const isHeld = this.held?.guest === guest;
      const share = wantsLessMotion.matches ? Number(guest.shown > 0) : guest.shown;
      if (share <= 0) return;
      const { rel, what, who } = guest.wish;
      const isStorm = guest.mood < 0 && !isHeld;
      const spot = this.bubbleSpot(guest);
      const bob = wantsLessMotion.matches ? 0 : Math.sin(time * 2.2 + guest.i * 1.3) * 0.6 + (isStorm && since < 0.5 ? Math.sin(since * 50) * (0.5 - since) * 4 : 0);
      const y = spot.y + bob + (1 - overshoot(share)) * (spot.isUnder ? -5 : 5) - (this.chosen === guest ? 1 : 0);
      painter.faded(Math.min(1, share * 2), () => painter.stamp(art.wishBubble(rel, what, who, isStorm, spot.isUnder, this.chosen === guest), spot.x, y));
    }

    // A thunderstorm of his own.
    drawCloud(guest) {
      const { painter, time } = this;
      const since = time - guest.moodAt;
      if (guest.mood >= 0 || guest.isOverIt || guest.hop || since < 0.15) return;
      const calm = wantsLessMotion.matches;
      const y = Math.max(TOP, guest.y - Math.min(guest.height, 30) - 9) - (calm ? 0 : (1 - overshoot(shareOf(since, 0.15, 0.3))) * 6);
      const x = guest.x - 7 + (calm ? 0 : Math.sin(time * 1.4 + guest.i) * 1.5);
      const flash = (time + guest.i * 0.6) % 2.1;
      if (!calm && (flash < 0.1 || (flash > 0.17 && flash < 0.34))) painter.stamp(art.bolt(), x + 4, y + 6);
      painter.stamp(art.cloud(), x, y);
    }

    // ---- the king, the table, the light
    drawKing({ x, y }) {
      const { painter, time, show } = this;
      const plate = show?.plates[0];
      const bitten = plate ? plate.bites.map((at) => show.time - at).find((age) => age >= 0 && age < 0.55) : undefined;
      const isHiding = show?.isFight && show.time > SHOW.throws + 0.7 && show.time < SHOW.fightEnds;
      const down = !show?.isFight ? 0 : smooth(shareOf(show.time, SHOW.throws + 0.5, 0.25)) - overshoot(shareOf(show.time, SHOW.fightEnds, 0.35));
      const peeks = isHiding && (show.time % 1.9) > 1.4 ? 0.45 : 1;
      const glad = show && (show.time > show.cheers || (show.isFight && show.time > SHOW.fightEnds));
      const toast = show && show.time > show.cheers - 0.3;
      const breath = 0.4 + Math.sin(time * 1.6) * 0.4;
      const hands = toast ? [[31, 36], [36, 26]] : bitten !== undefined ? [[32, 36], [33, 32 - Math.round(arch(bitten / 0.55) * 3)]] : [[33, 35], [35, 37]];
      const sprite = actingKing(this.kingLevel, { hands, mouthOpen: Boolean(glad && time % 0.4 < 0.2) || (bitten > 0.2 && time % 0.24 < 0.12), eyesClosed: time % 5.1 < 0.13 || Boolean(glad && time % 0.4 < 0.2) });
      const drop = down * peeks * 15;
      const lift = glad && !wantsLessMotion.matches ? Math.abs(Math.sin(time * 9)) * 1.5 : 0;
      const top = y - 1 + drop - SPRITE.footY - lift;
      const { legs, body, head } = asKing(sprite);
      painter.within(0, TOP, VIEW.width, END_FOOT - TOP + 2, () => {
        put(painter, legs, x - SPRITE.footX, top);
        put(painter, body, x - SPRITE.footX, top + breath);
        put(painter, head, x - SPRITE.footX, top + breath + (bitten !== undefined ? arch(bitten / 0.55) * 2 : 0));
      });
      if (this.kingHit && show?.isFight && time - this.kingHit.at < 9) { // now the crown has some cream
        painter.rect(x - 5, y - 32 + drop - lift + breath, 9, 3, white[4]);
        painter.rect(x - 4, y - 29 + drop - lift + breath, 1, 3, white[4]);
        painter.rect(x + 1, y - 29 + drop - lift + breath, 2, 2, white[4]);
      }
      if (isHiding) painter.stamp(art.SOUPS[this.menu](), x - 9, y - 36 + drop);
    }

    drawOnTable() {
      const { painter, plan, menu, time, show } = this;
      const { gapAt } = this.places;
      const jump = wantsLessMotion.matches ? 0 : arch(this.sprung) * 0.8;
      const standing = (layer, x, foot) => {
        painter.rect(Math.round(x - layer.width / 2) + 1, foot - 1, layer.width - 1, 2, 'rgba(70, 28, 48, .32)');
        painter.stamp(layer, Math.round(x - layer.width / 2), foot - layer.height + 1 - jump);
      };
      const isHiding = show?.isFight && show.time > SHOW.throws + 0.7 && show.time < SHOW.fightEnds;
      this.drawPlates('far');
      if (plan.columns === 2) standing(art.candelabra(), gapAt(0) + 1, 27);
      for (let gap = 1; gap <= plan.columns; gap += 1) {
        const x = gapAt(gap);
        if (gap === plan.soup) { if (!isHiding) standing(art.SOUPS[menu](), x, 32); }
        else if (gap === plan.cake) standing(art.CAKES[menu](), x, 32);
        else standing(art.candelabra(), x, 31);
      }
      if (this.phase === 'seats' && Math.floor(time * 1.6) % 2 === 0 && !wantsLessMotion.matches) {
        const x = gapAt(plan.soup);
        [0, 1, 2].forEach((n) => { const age = (time * 0.5 + n / 3) % 1; painter.faded((1 - age) * 0.5, () => painter.rect(Math.round(x - 4 + n * 4 + Math.sin(age * 6 + n) * 1.5), Math.round(13 - age * 11), 2, 2, menu === 'strange' ? '#8bd668' : '#fff6de')); });
      }
      ['king', 'foot', 'near'].forEach((side) => this.drawPlates(side));
    }

    // Empty plates first. After "Serve!" others come through the air, with covers.
    drawPlates(side) {
      const { painter, menu, show } = this;
      const jump = wantsLessMotion.matches ? 0 : arch(this.sprung) * 0.8;
      if (!show) {
        const { columnAt, left, right } = this.places;
        const spots = side === 'king' ? [[left + 9, 31]] : side === 'foot' ? (this.plan.hasFoot ? [[right - 10, 31]] : []) : this.table.filter((seat) => seat.side === side).map(({ column }) => [columnAt(column), side === 'far' ? 25 : 35]);
        spots.forEach(([x, y]) => {
          painter.stamp(art.plate(menu), x - 7, y - 4);
        });
        return;
      }
      show.plates.forEach((plate) => {
        const { who, lands, bites, kind } = plate;
        const { x, y, side: where } = this.plateSpot(who);
        if (where !== side) return;
        const { time } = show;
        const isUp = show.clinks.some(({ pair, at }) => pair.includes(who) && Math.abs(time - at) < 0.36) || time > show.cheers - 0.3 || (show.speaker.i === who && time > show.speaks - 0.8);
        const share = wantsLessMotion.matches ? Number(time >= lands) : shareOf(time, lands - 0.5, 0.5);
        if (share < 1 || time < lands) painter.stamp(art.plate(menu), x - 7, y - 4);
        if (!isUp) painter.stamp(art.mug(menu), x + 7, y - 8 - jump);
        if (share <= 0) return;
        const flyX = fromTo(-16, x, share);
        const flyY = fromTo(-2, y, share ** 1.5) - arch(share) * 12 - (share === 1 ? jump * 2 : 0);
        painter.stamp(art.plate(menu), flyX - 7, flyY - 4);
        const lifts = shareOf(time, SHOW.lifts, 0.55);
        const eaten = bites.filter((at) => time >= at).length;
        const wobble = menu === 'strange' && eaten < 4 && lifts > 0 && !wantsLessMotion.matches ? Math.max(0, Math.sin(time * 7 + x)) * 2.4 : 0;
        if (lifts > 0) painter.stamp(art.food(menu, kind, eaten), flyX - 7, flyY - 9 - wobble);
        if (lifts < 1) painter.stamp(art.cover(), flyX - 7 + lifts * 5, flyY - 10 - lifts * lifts * 60 + arch(Math.min(1, lifts * 4)) * 0.8);
      });
    }

    // The glasses that are up: two that meet, or all of them for the toast.
    drawMugsInHands() {
      const { painter, show, menu } = this;
      if (!show) return;
      const { time } = show;
      const mug = art.mug(menu);
      show.clinks.forEach(({ pair, at }) => {
        const share = 1 - Math.abs(time - at) / 0.36;
        if (share <= 0) return;
        const middle = this.clinkSpot(pair);
        pair.forEach((who, n) => {
          const { x, y } = this.plateSpot(who);
          const isRight = this.headOf(who).x > this.headOf(pair[1 - n]).x || (this.headOf(who).x === this.headOf(pair[1 - n]).x && n === 1);
          const goal = { x: middle.x + (isRight ? 3 : -4), y: middle.y };
          painter.stamp(mug, fromTo(x + 11, goal.x, smooth(share)) - 4, fromTo(y - 4, goal.y, smooth(share)) - 4);
        });
      });
      const lifted = (who, share) => {
        if (share <= 0) return;
        const { x, y } = this.plateSpot(who);
        const head = this.headOf(who);
        painter.stamp(mug, fromTo(x + 11, head.x + 9, share) - 4, fromTo(y - 4, head.y - 5, overshoot(share)) - 4);
      };
      lifted(show.speaker.i, shareOf(time, show.speaks - 0.8, 0.35));
      show.plates.filter(({ who }) => who !== show.speaker.i).forEach(({ who }) => lifted(who, shareOf(time, show.cheers - 0.3, 0.35)));
    }

    drawFlying() {
      const { painter } = this;
      this.flying.forEach((one) => {
        if (one.isSpark) painter.stamp(art.spark(Math.min(2, Math.floor(one.time / 0.1))), one.x - 4, one.y - 8);
        else if (one.isButton) painter.rect(Math.round(one.x), Math.round(one.y), 2, 2, gold[3]);
        else {
          const share = one.time / one.seconds;
          const layer = one.kind === 0 ? art.bun(Math.floor(one.time * 14) % 2) : art.missile(one.kind);
          painter.stamp(layer, fromTo(one.from.x, one.target.x, share) - layer.width / 2, fromTo(one.from.y, one.target.y, share) - arch(share) * 15 - layer.height / 2);
        }
      });
    }

    get candlesAt() {
      const { columns, soup, cake } = this.plan;
      const { gapAt } = this.places;
      if (columns === 2) return { x: gapAt(0) + 1, y: 27 };
      return { x: gapAt([1, 2, 3].find((gap) => gap !== soup && gap !== cake)), y: 31 };
    }

    drawLight() {
      const { painter, time } = this;
      const { x, y } = this.candlesAt;
      const layer = art.candelabra();
      const [left, top] = [Math.round(x - layer.width / 2), y - layer.height + 1];
      const calm = wantsLessMotion.matches;
      const flicker = calm ? 0.9 : 0.82 + noiseAt(Math.floor(time * 9), 3) * 0.18;
      painter.faded(flicker, () => painter.stamp(art.halo(24), left + 9.5 - 24, top + 2 - 24));
      art.CANDLES.forEach(([right, down], i) => painter.stamp(art.flame(calm ? 0 : Math.floor(time * 8 + i * 1.7) % 4), left + right - 1, top + down - 6));
    }

    // He dreams of a bone, until food begins to fly.
    drawDog() {
      const { painter, time, show } = this;
      const isAwake = Boolean(show && show.time > SHOW.lifts + 0.4);
      const hop = show && show.isFight && show.time > SHOW.throws && !wantsLessMotion.matches ? Math.abs(Math.sin(show.time * 6)) * 3 : isAwake && !wantsLessMotion.matches ? Math.max(0, Math.sin(time * 5)) * 0.8 : 0;
      drawShadow(painter, 184, 31, 11);
      painter.stamp(art.dog(isAwake), 172, 16 - hop + (isAwake || wantsLessMotion.matches ? 0 : Math.sin(time * 1.5) * 0.35));
      if (isAwake || wantsLessMotion.matches) return;
      const age = (time * 0.4) % 1;
      painter.faded((1 - age) * 0.8, () => painter.stamp(art.sleepLetter(), 171 + Math.sin(age * 5) * 2, 17 - age * 11));
    }

    // Where food falls, somebody small comes out of the wall.
    drawMice() {
      const { painter, show } = this;
      if (!show || wantsLessMotion.matches) return;
      [[4.4, 80, 1], [6.2, 92, -1], [8.1, 85, 1], [10.6, 95, 1]].forEach(([from, y, way], i) => {
        const age = show.time - from;
        if (age < 0) return;
        // runs, stops for a crumb, runs on
        const stop = 1.1 + noiseAt(i, 4) * 0.5;
        const run = age < stop ? age : age < stop + 0.9 ? stop : age - 0.9;
        const isEating = age >= stop && age < stop + 0.9;
        const x = way > 0 ? -12 + run * 62 : 220 - run * 62;
        if (x < -14 || x > 222) return;
        const layer = way > 0 ? art.mouse(isEating ? 0 : Math.floor(age * 14) % 2) : this.mouseBack(isEating ? 0 : Math.floor(age * 14) % 2);
        drawShadow(painter, x + 6, y + 7, 4, 0.25);
        painter.stamp(layer, x, y - (isEating ? Math.floor(age * 10) % 2 : Math.abs(Math.sin(age * 22)) * 1.2));
        if (age > stop) painter.rect(Math.round(x + (way > 0 ? 10 : 0)), y + 3, 2, 2, orange[4]);
        else painter.rect(Math.round((way > 0 ? -12 + stop * 62 : 220 - stop * 62) + (way > 0 ? 10 : 0)), y + 6, 2, 2, orange[4]);
      });
    }

    mouseBack(step) {
      this.backMice ??= [0, 1].map((one) => mirrored(art.mouse(one)));
      return this.backMice[step];
    }

    // The fire in the wall on the right.
    drawFire() {
      const { painter, time } = this;
      const { left } = art.FIREPLACE;
      const clock = wantsLessMotion.matches ? 2 : Math.floor(time * 9);
      for (let i = 0; i < 9; i += 1) {
        const middle = 1 - Math.abs(i - 4) / 5;
        const height = Math.round((4 + noiseAt(i, clock, 2) * 6) * middle + 2);
        const x = left + 8 + i * 2;
        painter.rect(x, 14 - height, 2, height, red[3]);
        painter.rect(x, 14 - Math.round(height * 0.72), 2, Math.round(height * 0.72), orange[3]);
        painter.rect(x, 14 - Math.round(height * 0.4), 2, Math.round(height * 0.4), gold[4]);
      }
      painter.rect(left + 9, 13, 16, 2, brown[1]);
      painter.rect(left + 11, 12, 11, 1, brown[2]);
    }
  };
})();
