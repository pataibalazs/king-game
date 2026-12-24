// Used by validate.js in the real page and in the simulator: before everything that decides who comes, chance begins
// again from a known number. So the clouds and the blinking of the page cannot change who stands in the queue.
{
  let calls = 0;
  let state = 0;
  // One function for good, because the planner keeps the one that it has found at the beginning.
  Math.random = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
  const RealAudience = Audience;
  const beginAgain = () => {
    calls += 1;
    state = (VALIDATION_SEED * 100003 + calls * 7919) >>> 0;
  };
  Audience = class extends RealAudience {
    constructor() {
      beginAgain();
      super();
      // The game shuffles the villagers with a sort by chance, and Node and Chrome do that in different steps.
      this.storybook.jobs.sort((one, other) => (one.job < other.job ? -1 : 1));
    }

    next(present) {
      beginAgain();
      return super.next(present);
    }

    record(...answer) {
      beginAgain();
      super.record(...answer);
    }
  };
  // Whether the tax collector comes is decided in the night, when the page has used chance for other things.
  const hasRealm = typeof realmVisitorsAfter !== 'undefined';
  if (hasRealm) {
    const realVisitorsAfter = realmVisitorsAfter;
    realmVisitorsAfter = (evening) => {
      beginAgain();
      const chance = Math.random();
      return realVisitorsAfter(evening, chance);
    };
  }
}
