// Barnaby arrives in a regular's place. He waits until he can see the queue to choose his bet.
{
  const P = PALETTE;
  const ink = {
    W: P.white[4], s: P.black[2], S: P.black[3],
    b: P.wood[2], B: P.wood[4], h: P.skin[3], H: P.skin[4], r: P.red[2], R: P.red[3],
    t: P.teal[2], T: P.teal[3], g: P.gold[3], G: P.gold[4],
  };
  ITEMS.wagerSlate = rowsItem(11, 9, ink, [
    '.BBBBBBBBBb.', 'BBSSSSSSSSbb', 'Bssssssssssb', 'BsWsWsWsWssb', 'BsWsWsWWWssb',
    'BsWsWWWsWssb', 'BsWWWsWsWssb', 'BsWsWsWsWssb', 'Bhsssssssssb', '.bbbbbbbbbb.',
  ]);
  HATS.wagerCap = (brush) => {
    brushRows(brush, [
      '....RRRRRRRR...', '..RRRRRRRRRrr..', '.RRRRRrrrrrrrr.', '.rrrrrrrrrrrrr.',
      '.TTTTTTTTTGGtt.', 'TTTTTTTTTTggttt', 'ttttttttttttttt',
    ], ink, -2, -5);
  };
  // The hand stays visible even on the Day of Wrong Hats.
  const scratchEar = (brush, pose) => {
    const lift = pose.mouthOpen ? 1 : 0;
    brushRows(brush, ['..Hh', '.Hh.', 'HHh.', 'hhh.', 'TTt.', 'Ttt.', '.Tt.', '.Ttt', '..tt'], ink, -4, 5 - lift);
  };
  const barnaby = (scratches) => ({
    name: 'Barnaby Wager', voice: 'robin', tone: -1,
    look: { id: scratches ? 'wager-ear' : 'wager', face: scratches ? scratchEar : null, hair: 'orange', beard: 'orange', top: 'teal', legs: 'brown', hat: 'wagerCap', item: 'wagerSlate' },
  });
  const liar = (request) => Boolean(request.isLie || request.court?.promise);
  const known = (key) => Object.hasOwn(WAGER_WORDS, key);
  const stake = (key) => key === 'big' ? 100 : 20;
  // A test gives a verdict as soon as the answer is known. A limit of zero means until supper.
  // atSupper: who has won when the day ends before the last mark, because somebody was sent away.
  const row = (limit, picture, test, atSupper = () => true) => ({ limit, picture, test, atSupper });
  const all = (limit, picture, fits) => row(limit, picture, (bet, turn) => !fits(turn) ? false : bet.marks.length === bet.goal ? true : null);
  const some = (limit, picture, fits) => row(limit, picture, (bet, turn) => fits(turn) ? true : bet.marks.length === bet.goal ? false : null, () => false);
  const pair = (same) => row(2, 'turns', ({ marks }) => marks.length < 2 ? null : (marks[0] === marks[1]) === same);
  const majority = (mark) => row(3, mark === 'Y' ? 'tick' : 'cross', ({ marks }) => {
    const count = [...marks].filter((letter) => letter === mark).length;
    return count >= 2 ? true : marks.length - count >= 2 ? false : null;
  });
  const rules = {
    bold: all(1, 'tick', ({ accepted }) => accepted),
    firm: all(1, 'cross', ({ accepted }) => !accepted),
    four: all(4, 'cross', ({ accepted }) => !accepted),
    twice: all(2, 'tick', ({ accepted }) => accepted),
    change: pair(false), same: pair(true), kind: majority('Y'), stern: majority('N'),
    bread: all(0, 'bread', ({ change }) => !(change.bread < 0)),
    wood: all(2, 'wood', ({ change }) => !(change.wood < 0)),
    liar: all(0, 'mask', ({ request, accepted }) => !accepted || !liar(request)),
    chest: row(0, 'purse', ({ marks, goal, gold }, turn) => marks.length === goal ? turn.gold >= gold : null, (bet, gold) => gold >= bet.gold),
    bakery: some(2, 'bread', ({ change }) => change.bread > 0),
    toll: some(2, 'gold', ({ change }) => change.gold > 0),
    thrift: all(2, 'lock', ({ change }) => !(change.gold < 0)),
    homes: some(0, 'people', ({ change }) => change.people > 0),
    smiles: all(2, 'heart', ({ change }) => !(change.happiness < 0)),
    big: row(3, 'turns', ({ marks }) => /YY|NN/.test(marks) ? false : marks.length === 3 ? true : null),
  };

  function mark(bet, turn) {
    bet.marks += turn.accepted ? 'Y' : 'N';
    return rules[bet.key].test(bet, turn);
  }

  // Try both affordable answers to each guest already in sight. A good wager has a way to win and a way to lose.
  function possible(key, waiting, stock, left) {
    const goal = rules[key].limit || left;
    if (goal < 1) return false;
    if (!rules[key].limit && left > waiting.length && key !== 'liar') return false;
    const start = amountsAfter(stock, court.scaled({ gold: -stake(key), mood: 2 }));
    const outcomes = new Set();
    function tryNext(bet, before) {
      const request = waiting[bet.marks.length];
      if (!request) {
        // The fourth guest is still outside. Four refusals remain possible if the first three worked.
        if (key === 'four' && bet.marks === 'NNN') outcomes.add(true);
        if (key === 'liar') outcomes.add(true); // the remaining guests can all be refused
        return;
      }
      for (const accepted of [true, false]) {
        if (!accepted && request.isForced) continue;
        const change = courtScales.changeOf(request, accepted);
        if (accepted && (missingGoodFor(change, before) || missingGoodFor(courtScales.scaledFor(request, request.court?.promise?.yes), before))) continue;
        const after = amountsAfter(before, change);
        const next = { ...bet };
        const won = mark(next, { accepted, request, gold: after.gold, change: Object.fromEntries(STOCK_ITEMS.map(({ key }) => [key, after[key] - before[key]])) });
        if (won === null) tryNext(next, after);
        else outcomes.add(won);
      }
    }
    tryNext({ key, goal, marks: '', gold: start.gold }, start);
    return outcomes.size === 2;
  }

  class Bets {
    constructor() {
      this.example = {
        wins: wholeFrom(0), losses: wholeFrom(0), towardsBig: wholeFrom(0), recent: [''], passed: false,
        active: maybe({ key: known, marks: (value) => typeof value === 'string' && /^[YN]*$/.test(value), goal: wholeFrom(1, 16), gold: Number.isInteger, purse: wholeFrom(1) }),
        result: maybe({ key: known, won: false, purse: wholeFrom(1) }),
      };
      this.wins = 0;
      this.losses = 0;
      this.towardsBig = 0;
      this.recent = [];
      this.passed = false;
      this.turn = null; // the guest who stands before the king: { accepted, request, change }
    }

    start() {
      if (dailyKingdom) return;
      this.slate = document.createElement('div');
      this.slate.className = 'wager-slate';
      this.slate.setAttribute('role', 'img');
      document.querySelector('.hud').append(this.slate);
      this.show();
      if (this.result) this.callBack();
    }

    choose() {
      const { game } = kingdom;
      const waiting = game.openRequests.slice(1);
      const left = game.decisionsWanted - game.decisions - 1;
      const stock = game.stock.amounts();
      const can = (key) => possible(key, waiting, stock, left);
      if (this.towardsBig >= 3 && can('big')) return this.requestOf('big');
      const available = Object.keys(rules).filter((key) => key !== 'big' && can(key));
      const fresh = available.filter((key) => !this.recent.includes(key));
      // Take a rare chance while it is here. A plain row can wait for another day.
      const close = fresh.filter((key) => !rules[key].limit || ['wood', 'bakery', 'toll', 'thrift'].includes(key));
      const pool = close.length && Math.random() < 0.4 ? close : fresh.length ? fresh : available;
      const key = oneOf(pool) || 'four';
      return this.requestOf(key);
    }

    requestOf(key) {
      // A caller that only takes a request from the queue can play the simple four-no bet directly.
      if (key === 'offer') return { ...this.requestOf('four'), id: specialId('bet', key), atThrone: () => this.choose() };
      if (!known(key)) return null;
      const hint = WAGER_HINTS[key];
      const memory = this.passed ? 'You passed last time. I told the whole inn.' : this.recent.length ? 'Barnaby again! I kept your last bet on the back of my slate.' : 'Barnaby Wager, sire. I bet on kings. I only know the one.';
      const terms = key === 'big' ? 'You beat me three times! We each put in a big purse of gold. Winner takes both.' : 'We each put in a small purse of gold. Winner takes both.';
      const words = WAGER_WORDS[key][0] + ' Take the bet?';
      const pages = [memory, ...(hint ? [hint] : []), terms, words];
      return {
        ...barnaby(Boolean(hint)), id: specialId('bet', key), isWager: true, isExact: true, wager: key, words,
        dialogue: pages.map((line) => ({ side: 'left', words: line })), answers: { yes: 'Bet on it', no: 'Pass' },
        thanks: 'I shall hang my slate here. The first mark is for the next guest.',
        sorry: 'No bet! Wait till I tell them at the inn!',
        change: { gold: -stake(key), mood: 2 }, changeIfRefused: { bread: -3, mood: -1 },
        news: { yes: 'Barnaby put both purses under his hat. The royal task can wait.', no: 'Barnaby told the inn. The crowd came to see the careful king and stayed for tea.' },
      };
    }

    answered(request, accepted, differences) {
      if (dailyKingdom || (!request.isWager && !this.active)) return;
      const { game } = kingdom;
      const gold = game.stock.amountOf('gold');
      const change = Object.fromEntries(differences.map(({ key, difference }) => [key, difference]));
      if (request.isWager) {
        const key = request.wager;
        this.passed = !accepted;
        this.recent = [...this.recent, key].slice(-6);
        if (!accepted) {
          if (key === 'big') this.towardsBig = 0;
          return;
        }
        if (!(change.gold < 0)) return; // a replay without a payment cannot start a second wager
        const goal = rules[key].limit || game.decisionsWanted - game.decisions;
        this.active = { key, goal, gold, purse: -change.gold, marks: '' };
        this.show();
        return;
      }
      if (request.isForced && rules[this.active.key].limit) return;
      this.turn = { accepted, request, change };
      this.endTurn();
    }

    // Whoever asks several times makes one mark: his first answer counts, and everything that he has moved.
    wentOn(request, accepted, differences) {
      const { turn } = this;
      if (!turn) return;
      differences.forEach(({ key, difference }) => { turn.change[key] = (turn.change[key] ?? 0) + difference; });
      this.endTurn();
    }

    endTurn() {
      const { game } = kingdom;
      if (game.nextRequest) return; // he has another question
      const { turn } = this;
      this.turn = null;
      const won = mark(this.active, { ...turn, gold: game.stock.amountOf('gold') });
      sound.play('chalkmark', { volume: 0.4, delay: 0.5 });
      this.show();
      if (won !== null) this.finish(won);
    }

    evening() {
      const bet = this.active;
      if (bet && rules[bet.key].limit === 0) this.finish(rules[bet.key].atSupper(bet, kingdom.game.stock.amountOf('gold')));
    }

    // The last guest of a bet that lasts until supper cannot be sent away.
    isWaitingFor({ decisions, decisionsWanted }) {
      return Boolean(this.active) && rules[this.active.key].limit === 0 && decisionsWanted - decisions === 1;
    }

    finish(won) {
      const { key, purse } = this.active;
      this.active = undefined;
      if (key === 'big') this.towardsBig = 0;
      else if (won) this.towardsBig += 1;
      if (won) {
        this.wins += 1;
        kingdom.give({ gold: purse * 2 });
      } else this.losses += 1;
      this.result = { key, purse, won };
      this.callBack();
    }

    callBack() {
      const { game } = kingdom;
      const moment = game.decisions >= game.decisionsWanted ? 'evening' : 'calm';
      windowQueue.add(moment, () => {
        if (!this.result) return null;
        const { key, won, purse } = this.result;
        this.visit ??= new KingdomWindow({ id: 'wager-result', title: 'Barnaby Wager', className: 'wager-result' });
        const visit = this.visit;
        const payment = won ? 'You did it! Here are both purses. ' + (purse * 2) + ' gold for you.' : 'I win! I shall keep your purse of ' + purse + ' gold.';
        writeInto(visit.body, pictureOf(drawGiver(barnaby(false).look)) + '<div>We bet you could ' + WAGER_WORDS[key][1] + '.<br><b>' + payment + '</b></div>');
        visit.onClose = () => {
          this.result = undefined;
          this.show();
        };
        visit.open();
        sound.play('purseclink', { volume: 0.5 });
        if (won) sound.play('cheer', { volume: 0.35, delay: 0.5 });
        return visit;
      });
    }

    show() {
      if (!this.slate) return;
      const bet = this.active;
      this.slate.hidden = !bet;
      if (!bet) return;
      const { key, goal, marks } = bet;
      const icon = royalTasks.drawPicture(rules[key].picture);
      const slots = Array.from({ length: goal }, (_, i) => '<i class="' + (marks[i] ?? '') + '"></i>');
      writeInto(this.slate, icon + '<span>' + slots.join('') + '</span>');
      this.slate.setAttribute('aria-label', WAGER_WORDS[key][0] + ' ' + marks.length + ' of ' + goal);
    }

    pack() {
      const { wins, losses, towardsBig, recent, passed, active, result } = this;
      return { wins, losses, towardsBig, recent, passed, active, result };
    }

    unpack(saved) {
      Object.assign(this, saved, { active: saved.active, result: saved.result });
    }
  }

  const bets = kingdom.add('bets', new Bets());
  SPECIALS.bet = {
    from: 8, every: 7, regularPlace: true,
    next: (present) => dailyKingdom || bets.active || present.includes('Barnaby Wager') ? null : bets.requestOf('offer'),
    requestOf: (key) => bets.requestOf(key),
  };
}
