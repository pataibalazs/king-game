// The small window with everything that goes on for many days: who runs it, what it brings and costs every evening, for how
// long, and a cross that stops it, see quests/missions.js.
function countedEvenings(evenings) {
  if (evenings === OPEN_END) return 'until you send him away';
  return evenings === 1 ? '1 more evening' : `${evenings} more evenings`;
}

const signedAmount = (amount) => (amount > 0 ? `+${amount}` : `\u2212${Math.abs(amount)}`);

class MissionWindow {
  constructor(dialog, button, game) {
    Object.assign(this, { dialog, button, game });
    this.list = dialog.querySelector('.missions-list');
    this.empty = dialog.querySelector('.missions-empty');
    this.rule = dialog.querySelector('.missions-rule');
    this.shownCount = null;
    button.innerHTML = pixelSvg('hourglass');
    button.addEventListener('click', () => this.open());
    const closeButton = dialog.querySelector('#missions-close');
    closeButton.addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => sound.play('button'));
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close(); // a tap on the dark area around the window
    });
  }

  get missions() {
    return this.game.audience.effects.missions;
  }

  open() {
    this.write();
    this.dialog.showModal();
    sound.play('panel');
  }

  // The number on the button.
  showCount() {
    const count = this.missions.length;
    if (count === this.shownCount) return;
    this.shownCount = count;
    this.button.dataset.count = count > 0 ? count : '';
    this.button.setAttribute('aria-label', count > 0 ? `Missions, ${count} running` : 'Missions');
  }

  write() {
    const { missions } = this;
    const rows = missions.map((mission) => this.rowOf(mission));
    this.list.replaceChildren(...rows);
    this.empty.hidden = missions.length > 0;
    this.rule.hidden = missions.length === 0;
  }

  rowOf(mission) {
    const { id, evenings, isStopping, isSecret } = mission;
    const { name, look } = this.game.audience.personOf(id);
    const { title } = mission.title && !isSecret ? mission : MISSIONS[id];
    const row = document.createElement('li');
    const face = document.createElement('div');
    const about = document.createElement('div');
    const heading = document.createElement('h3');
    const owner = document.createElement('p');
    const lines = isSecret ? this.secretLines(mission) : this.knownLines(mission);
    const picture = faceCanvas({ id, look }, true);
    picture.setAttribute('aria-hidden', 'true');
    face.className = 'mission-face';
    face.append(picture);
    heading.textContent = title;
    owner.textContent = isStopping ? `${name} is on the way to you.` : `${name}, ${countedEvenings(evenings)}`;
    about.append(heading, owner, ...lines);
    row.append(face, about, this.crossFor(mission, title));
    return row;
  }

  // What it has cost or brought on the first day, what it does at the end of every day, and all of that together until now.
  // A mission of an older kingdom only knows its evenings.
  knownLines(mission) {
    const { atOnce = {}, soFar } = mission;
    const lines = [this.lineOf('At once', atOnce), ...this.eveningLines(mission)];
    if (soFar) lines.push(this.lineOf('All together so far', sumOfMission(mission), 'is-sum'));
    return lines.filter(Boolean);
  }

  eveningLines(mission) {
    const { nights, goodNight, badNight, diary, friends = 0 } = mission;
    if (diary) return [this.lineOf(friends === 1 ? 'One friend' : `${friends} friends`, { gold: friends * JOURNEY.goldOfFriend })];
    if (nights === undefined) return [this.lineOf('Every evening', partOfEvening(mission))];
    return [this.lineOf('Good evenings', goodNight), this.lineOf('Bad evenings', badNight)];
  }

  secretLines({ atOnce = {} }) {
    const secret = document.createElement('p');
    secret.className = 'mission-line';
    secret.textContent = 'This evening we will know what it does.';
    return [this.lineOf('At once', atOnce), secret].filter(Boolean);
  }

  lineOf(label, change, kind = '') {
    const parts = this.changesOf(change);
    if (parts.length === 0 && kind === '') return null;
    const line = document.createElement('p');
    const name = document.createElement('span');
    line.className = `mission-line ${kind}`.trim();
    name.className = 'mission-label';
    name.textContent = label;
    line.append(name, ...(parts.length > 0 ? parts : ['nothing']));
    return line;
  }

  changesOf(change) {
    const entries = Object.entries(change).filter(([, amount]) => amount !== 0);
    return entries.map(([key, amount]) => {
      const part = document.createElement('span');
      const name = document.createElement('span');
      part.className = amount < 0 ? 'mission-change is-loss' : 'mission-change';
      part.innerHTML = iconPicture(key);
      name.className = 'only-for-readers';
      name.textContent = ` ${key}`;
      part.append(signedAmount(amount), name);
      return part;
    });
  }

  // Whatever nobody has seen yet cannot be stopped either.
  crossFor({ id, isStopping, isSecret }, title) {
    const cross = document.createElement('button');
    cross.type = 'button';
    cross.className = 'mission-cross';
    cross.innerHTML = pixelSvg('cross');
    cross.setAttribute('aria-label', `Stop: ${title}`);
    cross.disabled = isStopping === true || isSecret === true;
    cross.addEventListener('click', () => this.stop(id));
    return cross;
  }

  stop(id) {
    this.game.stopMission(id);
    sound.play('refuse', { volume: 0.3 });
    this.write();
    this.dialog.querySelector('#missions-close').focus();
  }
}
