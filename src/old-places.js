// Until December 2026 a map led to a harbour with ships, a kitchen, a forest and an inn. They are gone, but older kingdoms
// still have in their save what the king had bought there. The ranking has to know it, so it is kept as it was.
const NO_FLEET = {
  ships: [0], isNew: [false], levels: { sails: 0, hold: 0, chest: 0 }, hasMaster: false, gold: 0, worked: 0, workedAway: 0, worms: 0, wormDay: 0, festivals: 0, guests: 0,
};
const NO_VISITS = { kitchen: 0, forest: 0, inn: 0 };

class OldPlaces {
  constructor(saved) {
    const { fleet, paid, known, shown } = { fleet: NO_FLEET, paid: NO_VISITS, known: [], shown: [], ...saved };
    Object.assign(this, { fleet, paid, known, shown });
  }

  // What still waited in the harbour moves to the castle, once: the gold in the chest and the guests of a festival.
  takeRest() {
    const { gold, guests = 0 } = this.fleet;
    const wholeGold = Math.floor(gold);
    const partOfCoin = gold - wholeGold;
    this.fleet = { ...this.fleet, gold: partOfCoin, guests: 0 };
    return { gold: wholeGold, people: guests };
  }

  pack() {
    const { fleet, paid, known, shown } = this;
    return { fleet, paid, known, shown };
  }
}
