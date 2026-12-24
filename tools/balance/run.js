// node tools/balance/run.js <results.json> [kingdoms] [days] [option,option]
// Plays all kinds of players in parallel processes and writes what was measured. report.js makes the tables out of it.
const { fork } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const { loadGame } = require('./load-game.js');
const { measure } = require('./measure.js');
const { PLAYERS } = require('./players.js');
const { HABITS } = require('./places-income.js');
const { OPTIONS } = require('./options.js');
const { summarize } = require('./summary.js');

function listTasks(kingdoms, days, options) {
  const tasks = [];
  options.forEach((option) => {
    Object.keys(HABITS).forEach((places) => {
      Object.keys(PLAYERS).forEach((player) => {
        tasks.push({ option, places, player, kingdoms, days, firstSeed: 1 });
      });
    });
  });
  return tasks;
}

function runAsWorker() {
  const game = loadGame();
  process.on('message', (task) => {
    const measured = measure(game, task);
    const summary = summarize(measured, task);
    process.send({ task, summary });
  });
}

function runAsMain() {
  const [, , outPath, kingdomsText = '1000', daysText = '60', optionsText = ''] = process.argv;
  if (!outPath) throw new Error('Where should the results go? node tools/balance/run.js results.json');
  const options = optionsText ? optionsText.split(',') : Object.keys(OPTIONS);
  const tasks = listTasks(Number(kingdomsText), Number(daysText), options);
  const results = [];
  const workerCount = Math.min(tasks.length, Math.max(1, os.cpus().length - 4));
  const startedAt = Date.now();
  const total = tasks.length;
  const giveTask = (worker) => {
    const task = tasks.shift();
    if (task) worker.send(task);
    else worker.disconnect();
  };
  const finish = () => {
    fs.writeFileSync(outPath, JSON.stringify(results));
    const seconds = (Date.now() - startedAt) / 1000;
    console.log(`${total} tasks of ${kingdomsText} kingdoms x ${daysText} days in ${seconds.toFixed(1)} s -> ${outPath}`);
  };
  for (let i = 0; i < workerCount; i += 1) {
    const worker = fork(__filename, ['worker']);
    worker.on('message', (result) => {
      results.push(result);
      if (results.length === total) finish();
      giveTask(worker);
    });
    worker.on('exit', (code) => {
      if (code !== 0) process.exitCode = 1;
    });
    giveTask(worker);
  }
}

if (process.argv[2] === 'worker') runAsWorker();
else runAsMain();
