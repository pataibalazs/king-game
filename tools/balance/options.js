// The game as it is now, and what the three difficulty options would change. Nothing of this is built into the game.
// mustPay: a yes only counts when the king can pay the price
// start: other amounts on the first day
// gainShare: what visitors bring, compared with today
// pricePerLevel: visitors ask more from a richer king, for every step of the picture (LEVEL_STARTS in prosperity.js)
// askBack: whoever only brings something asks for this part of its worth in another good
// upkeep: every evening the people eat, and for every loaf that is missing somebody moves away
const FEWER_PEOPLE_MORE_GOLD = { gold: 1.5, people: 0.6 };

const OPTIONS = {
  now: {},
  easy: { mustPay: true, gainShare: FEWER_PEOPLE_MORE_GOLD, pricePerLevel: 0.25, start: { wood: 40 } },
  medium: { mustPay: true, gainShare: FEWER_PEOPLE_MORE_GOLD, pricePerLevel: 0.5, upkeep: { peoplePerLoaf: 50 } },
  hard: { mustPay: true, gainShare: FEWER_PEOPLE_MORE_GOLD, pricePerLevel: 0.5, upkeep: { peoplePerLoaf: 30 }, askBack: 0.25 },
};

module.exports = { OPTIONS };
