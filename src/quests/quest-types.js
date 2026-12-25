// The kinds of quests:
// once      comes one time with one question
// same      a trader: always the same offer
// varied    comes again and again, always with something else
// series    a story: every yes is followed by the next part a few days later
// changer   after a yes something stays changed for good, see the lasting effects below
// collector brings a thing for the trophy room and gives nothing else
// gamble    only days later does it turn out whether the yes was a good idea
const COMES_FOREVER = ['same', 'varied'];

// Lasting effects that give one of something at the end of every day. Until December 2026 it came in the morning, hence the names.
const MORNING_EFFECTS = ['gold', 'bread', 'wood', 'people'];
// Lasting effects that change who comes: more guests a day, more odd people, more animals.
// Lasting effects that open something: pier, kitchen, forest, inn, and at the harbour crane and lighthouse.
// Not built yet, only written in the stories: tower, garden, night.
const GUESTS_A_DAY = { plain: 2, odd: 5 };
