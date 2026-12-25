// Until somebody has baked the first bread there are only potatoes. The kingdom counts them as it counts bread later, but one can see
// what they are: in the amounts on the left, in everything that flies there, and in what the evening tells about the supper.
{
  const FIRST_BREAD = 'first-bread'; // a fact of the founders
  const EYES = ['.d......', '......d.', '...d....', '.......d', '.d...d..'];
  const POTATO = {
    label: 'Potatoes', size: [20, 15],
    draw: (layer) => layer.outlined((part) => {
      part.blob(10, 7.5, 8.6, 5.6, [PALETTE.wood[2], PALETTE.plaster[0], PALETTE.plaster[1], PALETTE.plaster[2], PALETTE.plaster[3]], 0.1);
      part.map(EYES, { d: PALETTE.wood[2] }, 6, 5);
    }),
  };
  const BREAD = { label: 'Bread', ...ICONS.bread };

  // The supper of the evening, as in economy.js: "loaves" and "logs" are written with their numbers.
  const POTATO_SUPPERS = {
    loaves: [
      'Supper: {loaves}, with the skin.', 'We ate {loaves}. Nobody said the word potato.', 'Supper was {loaves}. Rufus called it a surprise.',
      'We ate {loaves}. One of them looked like Holt.', '{loaves} for supper. Somebody thanked the sack.', 'Supper: {loaves}, and a story about an orange.',
    ],
    fire: [
      'We baked {loaves} over {logs}. One rolled away.', 'Supper: {loaves} at a fire of {logs}. Nobody talked about Before.',
      '{logs} for the fire, {loaves} in the ashes. Mo burned a finger.', 'We ate {loaves}. {logs} dried all the socks.',
    ],
    saving: ['We ate only {loaves}. Ottoline looked at everybody.', 'Supper: {loaves}. The rest is for later, whenever that is.'],
    cold: ['No wood, no fire. We ate {loaves} and sat very close together.', 'No wood is left. We ate {loaves} with our gloves on.'],
    hungry: ['Only {loaves} for supper. Everybody counted, and nobody said it.', 'Supper was {loaves}. Rufus did not shout.'],
  };
  const potatoesOf = (count) => (count === 0 ? 'the smell of a potato' : count === 1 ? '1 potato' : `${count} potatoes`);

  class Potatoes {
    constructor() {
      this.isShown = false;
    }

    get isEaten() {
      return founders.waitsFor(FIRST_BREAD);
    }

    // What the household tells in the evening, see economy.js.
    get menu() {
      return this.isEaten ? { lines: POTATO_SUPPERS, countOf: potatoesOf } : null;
    }

    start() {
      this.show();
    }

    answered() {
      this.show();
    }

    show() {
      if (this.isShown === this.isEaten) return;
      this.isShown = this.isEaten;
      const { label, size, draw } = this.isShown ? POTATO : BREAD;
      ICONS.bread = { size, draw };
      iconPictures.delete('bread');
      kingdom.stockBar.rename?.('bread', label);
      if (kingdom.goods?.strips) kingdom.goods.strips.bread = tokenStrip('bread');
    }
  }
  kingdom.add('potatoes', new Potatoes());
}
