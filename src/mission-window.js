// The small window with everything that goes on for many days: who runs it, what it brings and costs every evening, for how
// long, and a cross that stops it, see quests/missions.js.
function countedEvenings(evenings) {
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
    const { id, evenings, isStopping } = mission;
    const { name, look } = this.game.audience.personOf(id);
    const { title } = MISSIONS[id];
    const row = document.createElement('li');
    const face = document.createElement('div');
    const about = document.createElement('div');
    const heading = document.createElement('h3');
    const owner = document.createElement('p');
    const daily = document.createElement('p');
    const picture = faceCanvas({ id, look }, true);
    picture.setAttribute('aria-hidden', 'true');
    face.className = 'mission-face';
    face.append(picture);
    heading.textContent = title;
    owner.textContent = isStopping ? `${name} is on the way to you.` : `${name}, ${countedEvenings(evenings)}`;
    daily.className = 'mission-daily';
    daily.append(...this.changesOf(mission), 'every evening');
    about.append(heading, owner, daily);
    row.append(face, about, this.crossFor(mission, title));
    return row;
  }

  changesOf(mission) {
    const change = partOfEvening(mission);
    return Object.entries(change).map(([key, amount]) => {
      const part = document.createElement('span');
      const name = document.createElement('span');
      part.className = amount < 0 ? 'is-loss' : '';
      part.innerHTML = iconPicture(key);
      name.className = 'only-for-readers';
      name.textContent = ` ${key}`;
      part.append(signedAmount(amount), name);
      return part;
    });
  }

  crossFor({ id, isStopping }, title) {
    const cross = document.createElement('button');
    cross.type = 'button';
    cross.className = 'mission-cross';
    cross.innerHTML = pixelSvg('cross');
    cross.setAttribute('aria-label', `Stop: ${title}`);
    cross.disabled = isStopping === true;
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
