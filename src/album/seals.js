// The royal seals: small honours for meeting people and for answering them. An empty one shows only its title.
// isEarned(album, visit): visit is { id, accepted, isStoryOver } right after an answer, otherwise null.
// wax: a colour of the palette, sign: a drawing in pictures.js
const ENOUGH = { animals: 10, refusals: 10, visits: 5 };

const metAtLeast = (count) => (album) => album.metCount() >= count;
const metWholeGroup = (group) => (album) => album.isGroupComplete(group);

const ROYAL_SEALS = [
  { id: 'first-guest', title: 'Somebody at the Door', words: 'Your very first guest. You even looked up.', wax: 'red', sign: 'door', isEarned: metAtLeast(1) },
  { id: 'faces-10', title: 'Ten Names to Forget', words: 'Ten faces met. You still call all of them Ben.', wax: 'red', sign: 'ten', isEarned: metAtLeast(10) },
  { id: 'faces-25', title: 'The Carpet Wears Thin', words: '25 faces met. Somebody should sweep.', wax: 'red', sign: 'twentyFive', isEarned: metAtLeast(25) },
  { id: 'faces-50', title: 'The Royal Waving Arm', words: '50 faces met. The arm may rest on Sundays.', wax: 'red', sign: 'fifty', isEarned: metAtLeast(50) },
  { id: 'faces-100', title: 'A Hundred Handshakes', words: '100 faces met. Now please wash your hands.', wax: 'gold', sign: 'hundred', isEarned: metAtLeast(100) },
  { id: 'everybody', title: 'Not One Stranger Left', words: 'You know everybody. Everybody knows your nightgown.', wax: 'gold', sign: 'crown', isEarned: (album) => album.isComplete() },
  { id: 'whole-village', title: 'Every Door in the Village', words: 'All the villagers met. They expect soup.', wax: 'green', sign: 'house', isEarned: metWholeGroup('village') },
  { id: 'whole-court', title: 'So Much Bowing', words: 'The whole court met. Nobody can stand up straight now.', wax: 'purple', sign: 'shield', isEarned: metWholeGroup('court') },
  { id: 'whole-crafts', title: 'All Tools on the Table', words: 'All the crafts met. Something is hammering again.', wax: 'orange', sign: 'hammer', isEarned: metWholeGroup('crafts') },
  { id: 'whole-animals', title: 'Who Let Them In?', words: 'All the animals met. The carpet will never be the same.', wax: 'brown', sign: 'paw', isEarned: metWholeGroup('animals') },
  { id: 'whole-special', title: 'Nothing Is Odd Any More', words: 'All the curious ones met. They find you curious too.', wax: 'blue', sign: 'question', isEarned: metWholeGroup('special') },
  { id: 'animal-lover', title: 'Hair on the Throne', words: 'Ten animals got a yes. The royal brush has resigned.', wax: 'pink', sign: 'heart', isEarned: (album) => album.animalsWithYes() >= ENOUGH.animals },
  { id: 'ten-refusals', title: 'No, No and Also No', words: 'Ten refusals in a row. The queue went very quiet.', wax: 'black', sign: 'cross', isEarned: (album) => album.refusedInRow >= ENOUGH.refusals },
  { id: 'regular', title: 'The Usual, Your Majesty?', words: 'Somebody came five times. That is almost family.', wax: 'orange', sign: 'mug', isEarned: (album) => album.mostVisits() >= ENOUGH.visits },
  { id: 'story-end', title: 'And Then What Happened?', words: 'You heard a story to its end. Nobody fell asleep.', wax: 'teal', sign: 'book', isEarned: (album, visit) => Boolean(visit?.isStoryOver) },
  { id: 'rare-guest', title: 'Once in a Blue Moon', words: 'A guest who almost never comes. You had crumbs in your beard.', wax: 'blue', sign: 'moon', isEarned: (album) => album.hasMetOneOf(RARE_GUESTS) },
];
