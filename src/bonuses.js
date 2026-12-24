// Who works for the king, what stands in the town, the season and the decree of the day: many things make a gain larger or
// smaller. They are all collected here, so nobody has to know the others.
//
// bonuses.add(on, by, change)
//   on: kitchen | forest | inn     the reward of a round there
//       ships                      gold of the fleet; asked every frame, so keep it quick
//       worms                      worms of a day for fishing
//       visitor                    what an answer moves. "amount" is the whole change here: { gold, bread, wood, people }
//       supper                     how much bread the town eats in the evening
//       market | cellar | garden | stable | work
//   by: who it is, a short name for people: 'The royal cook'
//   change(amount, details): the new amount. The same amount when it has nothing to say.
const bonuses = {
  list: [],

  add(on, by, change) {
    this.list.push({ on, by, change });
  },

  // Returns { amount, helpers }: the names of those who have changed it.
  apply(on, amount, details) {
    const helpers = [];
    const changed = this.list.filter((bonus) => bonus.on === on).reduce((before, { by, change }) => {
      const after = change(before, details);
      if (after !== before) helpers.push(by);
      return after;
    }, amount);
    return { amount: changed, helpers };
  },

  amount(on, amount, details) {
    return this.apply(on, amount, details).amount;
  },
};
