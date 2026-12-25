import './without-founders.mjs';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const { openKingdom, play } = createRequire(import.meta.url)('../tools/balance/court.js');

test('Barnaby keeps one purse, saves the run and settles only once', () => {
  const { run, game, kingdom } = openKingdom(43);
  const bets = kingdom.part('bets');
  const tasks = kingdom.part('royal-tasks');
  const offer = bets.requestOf('four');
  const answer = (request, accepted) => {
    const change = run('courtScales').changeOf(request, accepted);
    kingdom.tell('answered', request, accepted, game.stock.apply(change));
  };
  const plain = { name: 'Finn', id: 'guest', look: {}, change: {}, changeIfRefused: {} };
  const gold = () => game.stock.amountOf('gold');
  const start = gold();
  tasks.task = { kind: 'yes', count: 2, goal: 3, reward: {}, size: 0 };
  answer(offer, true);
  assert.equal(gold(), start - 20);
  answer(plain, false);
  answer({ ...plain, isForced: true }, true);
  assert.equal(bets.active.marks, 'N');
  const save = JSON.parse(JSON.stringify(bets.pack()));
  assert.ok(run('fits')(save, bets.example));
  answer(plain, true);
  assert.equal(bets.losses, 1);
  assert.equal(gold(), start - 20);
  bets.unpack(save);
  for (let i = 0; i < 3; i++) answer(plain, false);
  assert.equal(tasks.task.count, 2);
  assert.equal(bets.wins, 1);
  assert.equal(gold(), start + 20);
  answer(plain, false);
  assert.equal(gold(), start + 20);
  assert.equal(tasks.task.count, 0);
});

test('each wager has clear terms, a win and a loss', () => {
  const { run, kingdom, game } = openKingdom(13);
  const bets = kingdom.part('bets');
  game.stock.apply({ bread: 300, wood: 300 });
  const wins = { bold: 'Y', firm: 'N', four: 'NNNN', twice: 'YY', change: 'YN', same: 'NN', kind: 'NYY', stern: 'YNN', bread: 'NN', wood: 'NN', liar: 'NN', chest: 'NN', bakery: 'Y', toll: 'Y', thrift: 'NN', homes: 'Y', smiles: 'NN', big: 'NYN' };
  const losses = { bold: 'N', firm: 'Y', four: 'NNY', twice: 'YN', change: 'YY', same: 'NY', kind: 'YNN', stern: 'NYY', bread: 'Y', wood: 'Y', liar: 'Y', chest: 'YY', bakery: 'NN', toll: 'NN', thrift: 'Y', homes: 'NN', smiles: 'Y', big: 'NYY' };
  assert.deepEqual([...run('Object.keys(WAGER_WORDS)')], Object.keys(wins));
  game.decisions = game.decisionsWanted - 2;
  for (const [won, attempts] of [[true, wins], [false, losses]]) {
    for (const [key, answers] of Object.entries(attempts)) {
      const offer = bets.requestOf(key);
      assert.equal(kingdom.part('specials').requestOf(offer).wager, key);
      for (const line of offer.dialogue) {
        assert.ok(line.words.length <= 100, line.words);
        assert.doesNotMatch(line.words, /\d/);
      }
      bets.answered(offer, true, [{ key: 'gold', difference: offer.change.gold }]);
      for (const answer of answers) {
        const accepted = answer === 'Y';
        const change = accepted ? { bread: key === 'bakery' ? 3 : -3, wood: -2, happiness: key === 'smiles' ? -5 : 0, gold: key === 'toll' ? 20 : -10, people: 1 } : {};
        bets.answered({ isLie: true }, accepted, game.stock.apply(change));
      }
      assert.equal(bets.active, undefined, key);
      assert.equal(bets.result.won, won, key);
    }
  }
  bets.towardsBig = 3;
  assert.equal(bets.choose().wager, 'big');
  bets.answered(bets.requestOf('big'), false, []);
  assert.ok(bets.passed);
  assert.equal(bets.active, undefined);
  assert.match(bets.requestOf('bold').dialogue[0].words, /passed/);
});

test('six marked rows lead to surprise chests and preserve a matching start', () => {
  const { kingdom } = openKingdom(27);
  const tasks = kingdom.part('royal-tasks');
  const rows = Object.entries(tasks.kinds).filter(([, kind]) => kind.surprise);
  assert.equal(rows.length, 6);
  for (const [kind, { sizes: [goal], marks }] of rows) {
    tasks.task = { kind, goal, count: 0, reward: {}, thing: 'chest', size: 1 };
    for (let i = 0; i < goal; i++) tasks.answered({ id: 'guest' }, marks(i), []);
    assert.ok(tasks.task.isReached, kind);
  }
  tasks.task = { kind: 'bookends', goal: 5, count: 2 };
  tasks.answered({ id: 'guest' }, true, []);
  assert.equal(tasks.task.count, 1);
});

test('the sensible king sees a wager about once a week', () => {
  const days = [];
  let previous = 0;
  play('sensible', 6, 40, ({ day, kingdom }) => {
    const bets = kingdom.part('bets');
    if (bets.recent.length > previous) days.push(day);
    previous = bets.recent.length;
  });
  assert.ok(days.length >= 4 && days.length <= 6, days.join());
  assert.ok(days[0] >= 5);
  for (let i = 1; i < days.length; i++) assert.ok(days[i] - days[i - 1] >= 6);
});
