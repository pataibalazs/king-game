// One short kingdom for the whole world. Midnight is the same instant for everybody.
let dailyKingdom = null;
{
  const DAY = 86400000;
  const COUNT = 8;
  const TITLE = 'Kingdom of the day';
  const dateOf = (time) => new Date(time).toISOString().slice(0, 10);
  const nameOfDay = (date) => new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });
  const keyOf = (date) => 'king-game-daily-' + date;
  const DRAFT = 'king-game-daily-turn';
  const VERDICTS = [
    ['Eight closed doors. Even the key went home.'],
    ['One yes! The clerk put it in a frame.', 'One lucky guest. Seven on the waiting list.', 'The royal nod is a rare bird.'],
    ['Two yeses. Just enough for a dance.', 'Six guests are writing to your mother.', 'The king nodded twice. Both times made the news.'],
    ['Three cheers and five very long sighs.', 'The royal pen ran out of yes.', 'Five guests are checking the spelling of no.'],
    ['A perfect tie. Send for a goose to decide!', 'Four of each. The scales can take the day off.', 'The royal scales did not move an inch.'],
    ['Five happy guests. The other three started a club.', 'Three long faces and a very short meeting.', 'Five cheers! The last three are still in the post.'],
    ['Six yeses! The gate has lost a hinge.', 'Two guests would like a second opinion.', 'Six guests are naming a pie after you.'],
    ['One no. The clerk had to look it up.', 'Seven nods and one very surprised neck.', 'Seven guests are saving you a seat at supper.'],
    ['Eight yeses! Tomorrow the whole town will ask.'],
  ];
  function verdict(answers) {
    const yes = answers.filter(Boolean).length;
    const row = VERDICTS[yes];
    const pattern = answers.reduce((n, answer) => n * 2 + Number(answer), 0);
    return row[pattern % row.length];
  }

  function best(date) {
    try {
      const score = JSON.parse(localStorage.getItem(keyOf(date)));
      return wholeFrom(0)(score) ? score : null;
    } catch {
      return null;
    }
  }

  function remember(date, points) {
    if (points <= best(date)) return;
    try {
      localStorage.setItem(keyOf(date), String(points));
    } catch {
      // The score can still be copied.
    }
  }

  function actions(label, action, style = '') {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer ' + style;
    button.innerHTML = '<span class="face"></span>';
    button.firstElementChild.textContent = label;
    button.addEventListener('click', action);
    return button;
  }

  function calendar(sheet, date) {
    const heading = document.createElement('h3');
    heading.textContent = 'Your best scores';
    const strip = document.createElement('div');
    strip.className = 'daily-strip';
    for (let i = 13; i >= 0; i -= 1) {
      const day = dateOf(Date.parse(date) - i * DAY);
      const points = best(day);
      const square = document.createElement('span');
      square.title = nameOfDay(day);
      square.setAttribute('aria-label', square.title + (points === null ? ', no score' : ', ' + points + ' points'));
      const score = document.createElement('b');
      score.textContent = points ?? '-';
      square.append(String(Number(day.slice(-2))), score);
      square.classList.toggle('is-played', points !== null);
      strip.append(square);
    }
    sheet.body.append(heading, strip);
  }

  function travel(hash) {
    history.replaceState(null, '', location.pathname + location.search + hash);
    location.reload();
  }

  function invite() {
    const sheet = new KingdomWindow({ id: 'daily-invite', title: TITLE, className: 'daily-sheet' });
    sheet.onOpen = () => {
      const date = dateOf(Date.now());
      sheet.body.innerHTML = '<h3></h3><p>Meet the same eight guests as everyone else and score one point for each coin, loaf, log, person and smile in a kingdom of its own.</p>';
      sheet.body.firstElementChild.textContent = nameOfDay(date);
      calendar(sheet, date);
      sheet.foot.replaceChildren(actions('Play today', () => travel('#daily')));
    };
    const play = actions(TITLE, () => {
      kingdom.places.map.close();
      sheet.open();
    }, 'daily-play');
    document.querySelector('.map-foot')?.insertBefore(play, document.getElementById('start-over'));
  }

  function share(sheet, words) {
    const copy = actions('Copy score', async () => {
      try {
        await navigator.clipboard.writeText(words);
        copy.firstElementChild.textContent = 'Copied!';
      } catch {
        // On a page without a clipboard, leave the line selected for Copy.
        const text = sheet.body.querySelector('textarea') ?? document.createElement('textarea');
        text.readOnly = true;
        text.value = words;
        text.setAttribute('aria-label', 'Copy this score');
        sheet.body.append(text);
        text.focus();
        text.select();
        text.scrollIntoView({ block: 'nearest' });
      }
    });
    copy.setAttribute('aria-live', 'polite');
    return copy;
  }

  class DailySummary extends DaySummary {
    open(day, results) {
      const { answers, date, guests } = dailyKingdom;
      const points = results.reduce((sum, item) => sum + item.amount, 0);
      remember(date, points);
      const sheet = new KingdomWindow({ id: 'daily-result', title: TITLE, className: 'daily-sheet' });
      sheet.mustChoose = true;
      const yes = answers.filter(Boolean).length;
      const only = yes === 1 ? ' for ' + guests[answers.indexOf(true)].name : '';
      const tally = yes + ' yes' + only + ', ' + (COUNT - yes) + ' no';
      const colors = answers.map((answer) => answer ? '\u{1f7e9}' : '\u{1f7e5}').join('');
      const words = 'King game, ' + nameOfDay(date) + ': ' + tally + '. ' + points + ' points. ' + colors;
      sheet.body.innerHTML = '<h3></h3><div class="daily-totals"></div><p></p><div class="daily-answers"></div>';
      sheet.body.querySelector('h3').textContent = nameOfDay(date) + '   /   ' + points + ' points';
      const totals = sheet.body.querySelector('.daily-totals');
      for (const { key, label, amount } of results) {
        const item = document.createElement('span');
        item.innerHTML = iconPicture(key);
        item.append(String(amount));
        item.setAttribute('aria-label', label + ' ' + amount);
        totals.append(item);
      }
      sheet.body.querySelector('p').textContent = verdict(answers);
      const row = sheet.body.querySelector('.daily-answers');
      answers.forEach((answer, i) => {
        const square = document.createElement('b');
        square.className = answer ? 'yes' : 'no';
        square.textContent = answer ? 'Y' : 'N';
        square.title = guests[i].name + (answer ? ': Yes' : ': No');
        square.setAttribute('aria-label', square.title);
        row.append(square);
      });
      calendar(sheet, date);
      sheet.foot.append(share(sheet, words), actions('Play again', () => {
        dailyKingdom.keep([]);
        location.reload();
      }), actions('My kingdom', () => travel('')));
      sheet.open();
      sound.play('win', { volume: 0.4 });
    }
  }

  // The queue always keeps six places filled. Deal a few spare cards for those who stand behind the last guest.
  function deal(book, date) {
    const ids = [...book.guests.keys()].filter((id) => !GUEST_NEEDS[id] && id !== TAKES_ALL.guest).sort(); // nobody owns enough gold here for the man who wants all of it
    let seed = Date.parse(date) / DAY;
    return Array.from({ length: COUNT + QUEUE_PLACES.length }, () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const [id] = ids.splice(Math.floor(seed / 4294967296 * ids.length), 1);
      const { name, look, rank, words, thanks, sorry, change, changeIfRefused, givesItem } = book.requestOf(id);
      return courtScales.weigh({ id, name, look, rank, words, thanks, sorry, change, changeIfRefused, givesItem, ...CAST_VOICES[id] }, `${id}#0`);
    });
  }

  class DailyAudience extends Audience {
    constructor() {
      super();
      this.date = dateOf(Date.now());
      this.guests = deal(this.guestBook, this.date);
      this.answers = [];
      this.summary = new DailySummary(document.getElementById('summary'));
      document.querySelector('.stage').classList.add('is-daily');
      document.querySelector('.stage').append(actions('My kingdom', () => travel(''), 'daily-home'));
    }

    countOf() { return COUNT; }

    get supper() { return null; } // nobody lives here for more than a day

    next() {
      return this.guests[this.place++];
    }

    // Only the eight answers belong to this tab. The kingdom's own save stays closed.
    keep(answers) {
      try {
        sessionStorage.setItem(DRAFT, JSON.stringify({ date: this.date, answers }));
      } catch {
        // Without storage a reload starts a fresh round.
      }
    }

    resume(stock) {
      const morning = stock.amounts();
      try {
        const turn = JSON.parse(sessionStorage.getItem(DRAFT));
        if (fits(turn, { date: '', answers: [false] }) && turn.date === this.date && turn.answers.length <= COUNT) this.answers = turn.answers;
      } catch {
        // The first guest is waiting.
      }
      this.answers.forEach((yes, i) => stock.apply(yes ? this.guests[i].change : this.guests[i].changeIfRefused));
      stock.set(stock.amounts());
      this.place = this.answers.length;
      return { day: 1, decisions: this.place, morning };
    }

    record(request, day, accepted) {
      this.answers.push(accepted);
      this.keep(this.answers);
    }
  }

  if (location.hash === '#daily') {
    kingdomSave.isOff = true;
    kingdom.parts.clear();
    bonuses.list.length = 0;
    dailyKingdom = new DailyAudience();
  } else kingdom.add('daily', { start: invite });
}
