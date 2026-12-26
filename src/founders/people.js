// Who the founders are. Most of them are people whom the game has known for a long time, and they look as they always did.
//   Ottoline      sold the tickets of the castle, keeps the book. Numbers, "sir", never a word too many
//   Rufus         cooks. SHOUTS, and always about supper
//   Captain Holt  looked after the car park, looks after the gate. Reports, "sire", and is offended by disorder
//   Mo            nine, born after it. Asks whether that is true
//   Humbert       remembers everything from Before, and has the wrong word for it. "Before, we had..."
//   Ines          waits for her brother. Says little, and never makes a joke
//   Hazel         cuts trees. Short sentences, and a war with the squirrels
//   Bruna         hits metal. HA!
//   Marla         sells things from Before. "My dearest customer!", and everything is wonderful
//   Doctor Pull   was a dentist, is everything now. Polite, and he always begins with the teeth
//   Mrs. Thimblewick  cleans. "It is nothing, really, dear", and then it is something
//   Grizel        did the weather on television. "Back to you!" She is right about storms and wrong about the sun
//   Mr. Loft      sells houses that he does not have. Whatever is broken is charming
//   Smoulder      the dragon. Slow, polite and lonely, "little king"
//   the cat       says nothing
//   Walt          the potatoes are his. He only went out to buy butter, and clears it all up, one step after the other
//   Jonas         the brother of Ines. Asks whether this is the queue. Comes only when he has been found
{
  const known = (who) => NEW_PEOPLE[who] ?? KNOWN_PEOPLE[who];
  const own = (who, { look, ...person }) => ({ ...person, look: { id: `founder-${who}`, ...look } }); // with an id somebody is drawn like the cast, with its builds and hats
  const guest = (id) => { const { name, look } = CAST.find((one) => one.id === id); return { name, look, ...CAST_VOICES[id] }; };
  Object.assign(FOUNDERS, {
    ottoline: { name: 'Ottoline Quill', like: 'advisor-hello' },
    rufus: known('basil'),
    holt: known('holt'),
    mo: own('mo', { name: 'Mo', voice: 'child', tone: 1.4, look: { build: 'child', skin: 'tan', hair: 'black', style: 'spiky', top: 'orange', legs: 'blue', item: 'villageBook' } }),
    humbert: own('humbert', { name: 'Old Humbert', voice: 'ambrose', tone: -2.4, look: { build: 'old', hair: 'white', top: 'green', legs: 'brown', beard: 'white', hat: 'courtEarWool', item: 'villageCane' } }),
    ines: own('ines', { name: 'Ines', voice: 'lilac', tone: -2.2, look: { hair: 'brown', style: 'long', top: 'blue', skirt: true, item: 'courtLantern' } }),
    hazel: known('hazel'),
    bruna: guest('bruna-the-blacksmith'),
    marla: known('marla'),
    doctor: own('doctor', { name: 'Doctor Pull', voice: 'stranger', tone: 1.1, rank: 'court', look: { hair: 'black', skin: 'brown', top: 'white', legs: 'stone', face: (brush) => FACES.glasses(brush, {}), hat: 'courtDoctorHat', item: 'taleMolar' } }),
    thimblewick: { name: 'Mrs. Thimblewick', like: 'thimblewick-gutter' },
    grizel: { name: 'Grizel', like: 'grizel-hens' },
    loft: own('loft', { name: 'Mr. Loft', voice: 'quill', tone: 1.8, rank: 'noble', look: { hair: 'gold', top: 'purple', legs: 'black', hat: 'tall', face: (brush) => FACES.moustache(brush, { hair: 'gold' }), item: 'townKey' } }),
    smoulder: { name: 'Smoulder', like: 'smoulder-bed' },
    cat: { name: 'The Grey Cat', like: 'cat-fish' },
    walt: known('walt'),
    jonas: own('jonas', { name: 'Jonas', voice: 'stranger', tone: -0.6, look: { hair: 'brown', style: 'spiky', beard: 'brown', top: 'green', legs: 'blue', item: 'rivalCan' } }),
  });
}
const FOUNDERS_AMONG_REGULARS = { advisor: 'ottoline', thimblewick: 'thimblewick', grizel: 'grizel', smoulder: 'smoulder', cat: 'cat' };
