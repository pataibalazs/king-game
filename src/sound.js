// Everything that can be heard: short effects, the visitors' babble, the music and the quiet room behind it.
// Browsers only allow sound after the first tap or key press, so nothing plays before that.
const SOUND_STORAGE_KEY = 'king-game-muted';
const SOUND_FOLDER = 'sound/';
const DECODING_RATE = 48000; // of most loudspeakers
const MUSIC_FADE_SPEED = 0.8; // per second
const PICTURE_DELAY = 0.02; // seconds from a change in the game until it can be seen
const SOFT_KNOB = 0.03; // seconds; a knob that jumps would click
const BACKGROUND = {
  day: { 'music-day': 0.3, hall: 0.12, 'amb-court': 0.2 },
  dusk: { 'music-dusk': 0.42, evening: 0.3 }, // while the king looks back at the day
  night: { 'music-night': 0.5, evening: 0.35 },
  // the places on the map
  harbour: { 'music-day': 0.14, harbour: 0.45 },
  kitchen: { 'music-day': 0.14, kitchen: 0.4 },
  forest: { 'music-day': 0.1, forest: 0.5 },
  inn: { tavern: 0.5 },
  // the great evenings, see court/table.js
  growing: { evening: 0.3 },
  council: { 'music-council': 0.4 },
  seated: { 'music-seat': 0.55 },
  farewell: { evening: 0.5 },
};
// The band in the hall does not play one tune again and again. Its tunes take turns, with some quiet in between, and when
// the king is in trouble it plays another one. A name that stands here is no file: these are its tunes.
const BAND = 'music-day';
const TUNES = {
  usual: ['music-hall-1', 'music-hall-2', 'music-hall-3', 'music-hall-4'],
  city: ['music-city'], // more players, from this rank on
  worry: ['music-worry'], // the chest is empty, or nobody smiles
};
const PAUSE_OF_THE_BAND = [6, 15]; // seconds
const DYING = 2; // seconds, for a tune that does not fit any more
const DAY_MUSIC = BACKGROUND.day[BAND];
const CITY = 3; // rank
const EFFECTS = [
  'button', 'button-in', 'stamp', 'accept', 'refuse', 'panel', 'log1', 'log2', 'coin1', 'coin2',
  'coinfinal', 'pouch', 'heart', 'cheer', 'row', 'scroll', 'news', 'step1', 'hop', 'whoosh', 'night', 'iris', 'rooster',
  'hammer', 'housepop', 'shimmer', 'chest', 'armour', 'sit', 'cluck', 'egg', 'lute', 'fanfare', 'bell', 'mill', 'sneeze',
  'squirrel', 'sheep', 'hush', 'storyend', 'mapopen', 'build', 'shipbell', 'liar', 'fate', 'trial', 'grumble',
  'applause', 'chair', 'gavel', 'gasp', 'drumroll', 'rankup', 'crown', 'downfall', 'vote', 'law', 'townbells', 'laughter',
];
const PLACE_EFFECTS = [
  'launch', 'upgrade', 'cast', 'bite', 'catch', 'boot', 'chop', 'chopbad', 'treefall', 'roll', 'burnt', 'card', 'pair', 'whistle',
  'win', 'gull', 'splash', 'wave', 'flame', 'hiss', 'pump', 'bubble', 'bang', 'gears', 'pickaxe', 'dig', 'rumble',
  'sprout', 'giggle', 'crunch', 'gallop', 'slide', 'quill', 'scales', 'pillow', 'toast', 'plates', 'reload', 'tiptoe',
  'chalkmark', 'purseclink', 'growl', 'fuse', 'snore', 'boxrattle', 'faceoff', 'seal', 'paper', 'moo', 'hoots', 'bigsnore', 'smash', 'hiccup', 'boatwheels',
  'icewind', 'ratfeet', 'cometsong', 'farcheer', 'snailplops', 'allsneeze',
  'babycry', 'babygiggle', 'chalkdraw', 'toadcroak', 'mirrorcrack',
];
const MOODS = ['ask', 'happy', 'sad'];
const HAPPY_SCALE = [0, 2, 4, 7, 9, 12, 14, 16]; // half tones; gains climb it, losses go down
const STEP_VOLUME = 0.16;
const VOICE_VOLUME = 0.55;
const HAS_VOICES = false; // the babble is switched off, people speak only in writing

class GameSound {
  constructor() {
    this.decoder = new OfflineAudioContext(1, 1, DECODING_RATE); // it may work before the first tap
    this.loading = new Map(); // name -> a promise for its buffer
    this.buffers = new Map(); // decoded sounds: they start exactly on time
    this.files = new Map(); // the same as audio elements, for a page opened from a file, where nothing can be decoded
    this.context = null;
    this.knob = null; // for all short sounds
    this.isMuted = this.savedMute();
    this.isAllowed = false;
    this.canDecode = true;
    this.time = 'day'; // day | night | the name of a place
    this.band = new Band(this, BAND);
    this.loops = new Map(); // name -> the music or the noise that goes round, from the first time it is wanted
    this.speakers = () => []; // gives the requests of everybody in the queue, see main.js
    this.isReady = false; // it is known whether sounds can be decoded here
    ['pointerup', 'keydown'].forEach((kind) => document.addEventListener(kind, () => this.allow()));
    document.addEventListener('visibilitychange', () => this.updatePlaying());
    window.addEventListener('load', () => this.loadAll());
  }

  savedMute() {
    try {
      return localStorage.getItem(SOUND_STORAGE_KEY) === 'yes';
    } catch {
      return false;
    }
  }

  // Not every key counts for the browser, and a phone call can stop everything, so every tap asks again.
  allow() {
    if (navigator.userActivation?.hasBeenActive === false) return;
    if (this.context && (this.isSilent || this.context.state === 'running')) return;
    if (!this.context) {
      this.context = new AudioContext();
      this.turnKnob();
      this.isAllowed = true;
    }
    this.updatePlaying();
  }

  // What is needed first comes first. With the sound off nothing is loaded.
  async loadAll() {
    if (this.isMuted || this.isLoading) return;
    this.isLoading = true;
    this.canDecode = Boolean(await this.load(EFFECTS[0]));
    this.isReady = true;
    this.speakers().slice(0, 1).forEach((first) => this.prepareVoice(first)); // the others follow with the next frame
    await Promise.all(EFFECTS.map((name) => this.prepare(name)));
    PLACE_EFFECTS.forEach((name) => this.prepare(name));
  }

  // Some marks, like a lute or a bell, are things; those that end in "-ask" are the voices of animals.
  isMarkHeard(mark) {
    if (!mark) return false;
    const isVoice = mark.endsWith('-ask');
    return HAS_VOICES || !isVoice;
  }

  // There are too many voices to load them all, but whoever joins the queue has some time before it is his turn.
  prepareVoice({ voice, mark }) {
    if (this.isMarkHeard(mark)) this.prepare(mark);
    if (voice && HAS_VOICES) MOODS.forEach((mood) => this.prepare(`${voice}-${mood}`));
  }

  // Where nothing can be decoded at least the file gets ready.
  prepare(name) {
    return this.canDecode ? this.load(name) : this.fileOf(name);
  }

  // Gives the decoded sound, or null when that is not possible.
  load(name) {
    if (!this.canDecode) return null;
    if (!this.loading.has(name)) this.loading.set(name, this.decode(name).catch(() => null));
    return this.loading.get(name);
  }

  async decode(name) {
    const response = await fetch(`${SOUND_FOLDER}${name}.mp3`);
    const data = await response.arrayBuffer();
    const buffer = await this.decoder.decodeAudioData(data);
    this.buffers.set(name, buffer);
    return buffer;
  }

  fileOf(name) {
    if (!this.files.has(name)) {
      const audio = new Audio(`${SOUND_FOLDER}${name}.mp3`);
      audio.preload = 'auto';
      this.files.set(name, audio);
    }
    return this.files.get(name);
  }

  setMuted(isMuted) {
    this.isMuted = isMuted;
    if (this.context) this.turnKnob();
    this.updatePlaying();
    this.loadAll();
    try {
      localStorage.setItem(SOUND_STORAGE_KEY, isMuted ? 'yes' : 'no');
    } catch {
      // without storage the choice lasts until the page is closed
    }
  }

  // A new knob for the short sounds. Whatever was still going to be heard through the old one is dropped.
  turnKnob() {
    this.knob?.disconnect();
    this.knob = this.context.createGain();
    this.knob.connect(this.context.destination);
  }

  get isSilent() {
    return this.isMuted || !this.isAllowed || document.hidden;
  }

  // While nothing may be heard everything stands still, and goes on from there later.
  updatePlaying() {
    if (!this.context) return;
    if (this.isSilent) this.context.suspend();
    else this.context.resume();
    this.loops.forEach((loop) => loop.updateFile());
  }

  // Slides the music and the room towards the present time of day, and gets the voices of the queue ready.
  update(delta) {
    if (this.isReady && !this.isMuted) this.speakers().forEach((request) => this.prepareVoice(request));
    const step = MUSIC_FADE_SPEED * delta;
    Object.keys(BACKGROUND[this.time]).filter((name) => !this.loops.has(name)).forEach((name) => this.loops.set(name, name === BAND ? this.band : new SoundLoop(this, name)));
    this.loops.forEach((loop, name) => {
      const wanted = BACKGROUND[this.time][name] || 0;
      if (loop.volume !== wanted) loop.setVolume(loop.volume + clamp(wanted - loop.volume, -step, step));
      if (loop.volume > 0 && !loop.isOn && !this.isSilent && loop.isRested(delta)) loop.play();
    });
  }

  // "isQuiet": the king has written a tune of his own, see rooms/music.js. "isWorried": there are debts, or nobody smiles.
  playForRank(rank, { isQuiet = false, isWorried = false } = {}) {
    BACKGROUND.day[BAND] = isQuiet ? 0 : DAY_MUSIC;
    this.band.choose(isWorried ? TUNES.worry : rank >= CITY ? [...TUNES.usual, ...TUNES.city] : TUNES.usual);
  }

  // "tone" is in half tones, "delay" in seconds.
  play(name, { volume = 0.6, tone = 0, delay = 0 } = {}) {
    if (this.isSilent) return;
    const speed = 2 ** (tone / 12);
    const buffer = this.buffers.get(name);
    if (buffer) this.playBuffer(buffer, volume, speed, delay);
    else if (delay > 0) setTimeout(() => this.play(name, { volume, tone }), delay * 1000); // perhaps it is decoded by then
    else this.playFile(name, volume, speed);
  }

  // A sound that is known in advance starts a bit earlier, by the time it needs to reach the loudspeaker.
  playBuffer(buffer, volume, speed, delay) {
    const { context } = this;
    const source = context.createBufferSource();
    const gain = context.createGain();
    const latency = context.outputLatency || context.baseLatency || 0;
    source.buffer = buffer;
    source.playbackRate.value = speed;
    gain.gain.value = volume;
    source.connect(gain).connect(this.knob);
    source.start(context.currentTime + Math.max(0, delay + PICTURE_DELAY - latency));
  }

  playFile(name, volume, speed) {
    if (this.isSilent) return;
    const audio = this.fileOf(name).cloneNode();
    audio.volume = volume;
    audio.preservesPitch = false;
    audio.playbackRate = speed;
    audio.play().catch(() => {});
  }

  // How long a sound is in seconds, or null when it is not known yet.
  lengthOf(name) {
    const seconds = this.buffers.get(name)?.duration ?? this.files.get(name)?.duration;
    return seconds > 0 ? seconds : null;
  }

  // mood: ask | happy | sad. Returns the length of the babble, so that the words can keep pace with it.
  say(voice, mood, delay = 0, tone = 0, volume = VOICE_VOLUME) {
    if (!HAS_VOICES || !voice || this.isSilent) return null;
    this.play(`${voice}-${mood}`, { volume, delay, tone });
    const seconds = this.lengthOf(`${voice}-${mood}`);
    return seconds && seconds / 2 ** (tone / 12);
  }

  step() {
    this.play('step1', { volume: STEP_VOLUME, tone: randomBetween(-1.5, 1.5) });
  }

  answer(accepted) {
    this.play('button', { volume: 0.7 });
    this.play('stamp', { volume: 0.9, delay: 0.1 });
    this.play(accepted ? 'accept' : 'refuse', { volume: 0.3, delay: 0.3 });
  }

  // One coin, log, loaf or person of a row leaves the left edge or lands on it, "delay" seconds from now.
  goods(key, index, count, isGain, delay) {
    const place = isGain ? index : count - 1 - index;
    const tone = HAPPY_SCALE[clamp(place, 0, HAPPY_SCALE.length - 1)];
    const isLast = index === count - 1;
    if (key === 'gold') this.play(isGain ? 'coin1' : 'coin2', { volume: 0.35, tone: tone - 7, delay });
    if (key === 'wood') this.play(index % 2 ? 'log2' : 'log1', { volume: 0.4, tone: randomBetween(-2, 2), delay });
    if (key === 'bread') this.play('heart', { volume: 0.32, tone: tone - 8, delay });
    if (key === 'happiness') this.play('heart', { volume: 0.22, tone: tone - (isGain ? 1 : 13), delay });
    if (key === 'people') this.play('hop', { volume: 0.3, tone: tone - 4, delay });
    if (isLast && isGain && key === 'gold') this.play('coinfinal', { volume: 0.3, delay: delay + 0.05 });
    if (isLast && isGain && key === 'people') this.play('cheer', { volume: 0.25, delay });
  }

  // Something was thrown.
  throw(tone) {
    this.play('whoosh', { volume: 0.12, tone });
  }

  summary(rowCount) {
    this.play('scroll', { volume: 0.5 });
    for (let i = 0; i < rowCount; i += 1) {
      this.play('row', { volume: 0.4, tone: i, delay: SUMMARY_TIMES.firstRow + i * SUMMARY_TIMES.rowGap });
    }
  }

  fallDusk() {
    this.time = 'dusk';
  }

  fallNight() {
    this.time = 'night';
    this.play('night', { volume: 0.45 });
  }

  breakDay() {
    this.time = 'day';
    this.play('rooster', { volume: 0.22, delay: 0.25 });
  }

  // A new house rises, or stands.
  building(stands) {
    if (stands) this.play('housepop', { volume: 0.5, tone: randomBetween(-2, 2) });
    else this.play('hammer', { volume: 0.35, tone: randomBetween(-1, 2) });
  }
}

// Music, or the quiet noise of a place, that goes round and round. A decoded sound begins again without a gap; where
// nothing can be decoded an audio element has to do.
class SoundLoop {
  constructor(owner, name) {
    this.owner = owner;
    this.name = name;
    this.volume = 0;
    this.isOn = false;
    this.source = null;
    this.knob = null;
    this.audio = null;
  }

  // Only what can be heard is playing.
  setVolume(volume) {
    this.volume = clamp(volume, 0, 1);
    if (this.audio && !this.knob) this.audio.volume = this.volume;
    this.knob?.gain.setTargetAtTime(this.volume, this.owner.context.currentTime, SOFT_KNOB);
    if (this.volume === 0) this.stop();
  }

  // The next round begins at once.
  isRested() {
    return true;
  }

  async play() {
    this.isOn = true;
    const buffer = await this.owner.load(this.name);
    if (!this.isOn || this.source || this.audio) return;
    if (buffer) this.playBuffer(buffer);
    else this.playFile();
  }

  playBuffer(buffer) {
    const { context } = this.owner;
    this.knob = context.createGain();
    this.knob.gain.value = 0;
    this.knob.connect(context.destination);
    this.source = context.createBufferSource();
    this.source.buffer = buffer;
    this.source.loop = true;
    this.source.connect(this.knob);
    this.source.start();
    this.knob.gain.setTargetAtTime(this.volume, context.currentTime, SOFT_KNOB * 8); // it may come late, but never suddenly
  }

  playFile(name = this.name) {
    this.audio = new Audio(`${SOUND_FOLDER}${name}.mp3`);
    this.audio.loop = true;
    this.audio.volume = this.volume;
    this.updateFile();
  }

  updateFile() {
    if (this.owner.isSilent) this.audio?.pause();
    else this.audio?.play().catch(() => {});
  }

  stop() {
    this.isOn = false;
    this.source?.stop(this.owner.context.currentTime + SOFT_KNOB * 5);
    this.audio?.pause();
    this.source = null;
    this.audio = null;
    this.knob = null;
  }
}

// Plays one tune after the other, never the same one twice, and rests in between. A tune is long and does not have to begin
// again without a gap, so it comes straight from its file: decoded, all of them would fill the memory of a phone.
class Band extends SoundLoop {
  constructor(owner, name) {
    super(owner, name);
    this.tunes = TUNES.usual;
    this.last = null; // the tune that is played, or that was played before
    this.rest = 0; // seconds until the next one
  }

  // When the present tune does not fit any more it dies away, and another one begins.
  choose(tunes) {
    this.tunes = tunes;
    if (this.isOn && !tunes.includes(this.last)) this.dieAway();
  }

  isRested(delta) {
    this.rest -= delta;
    return this.rest <= 0;
  }

  play() {
    const fresh = this.tunes.filter((tune) => tune !== this.last);
    this.isOn = true;
    this.last = oneOf(fresh.length > 0 ? fresh : this.tunes);
    this.playFile(this.last);
    const { audio } = this;
    audio.loop = false;
    audio.addEventListener('ended', () => {
      if (audio !== this.audio) return;
      this.stop();
      this.rest = randomBetween(...PAUSE_OF_THE_BAND);
    });
    if (this.owner.canDecode) this.playThroughKnob(audio);
  }

  // Some phones do not let a page change how loud a file is, but every knob can be turned.
  playThroughKnob(audio) {
    const { context } = this.owner;
    this.knob = context.createGain();
    this.knob.gain.value = this.volume;
    context.createMediaElementSource(audio).connect(this.knob).connect(context.destination);
    audio.volume = 1;
  }

  dieAway() {
    const { knob, audio, owner: { context } } = this;
    this.audio = null;
    this.stop();
    this.rest = DYING;
    knob?.gain.setTargetAtTime(0, context.currentTime, DYING / 5);
    setTimeout(() => audio.pause(), knob ? DYING * 1000 : 0);
  }
}

const sound = new GameSound();

// The button next to the gear: one tap turns every sound off or on.
class SoundButton {
  constructor(button) {
    this.button = button;
    this.show();
    button.addEventListener('click', () => {
      sound.setMuted(!sound.isMuted);
      this.show();
      sound.play('button-in');
    });
  }

  show() {
    this.button.innerHTML = soundPicture(!sound.isMuted);
    this.button.setAttribute('aria-pressed', String(!sound.isMuted));
  }
}
