// What players think of the game: ideas, answers below them and votes. Everybody can read, writing needs a sign-in.
// Others see only the nickname that a player has chosen here, never anything from the Google account.
import { HttpError, json, readJsonObject, requireSameOrigin } from './http.mjs';

const IDEAS_ON_PAGE = 20;
const ANSWERS_AT_FIRST = 3; // below every idea
const ANSWERS_ON_PAGE = 50;
const MOST_PER_DAY = { ideas: 5, answers: 30, changes: 300 }; // a change is a vote, an edit or a new nickname
const MOST_LETTERS = 1000;
const KINDS = ['better', 'broken'];
const PLACE_PATTERN = /^(-1|\d{1,9})\.(\d{1,15})$/; // rank and id of the last idea on the page before

const NAME_PATTERN = /^[\p{Script=Latin}0-9](?:[\p{Script=Latin}0-9 ._-]{0,18})[\p{Script=Latin}0-9]$/u; // one alphabet, so nobody can copy a name with look-alikes
const FALSE_NAMES = /admin|moderator/i;

const CONTROL_LETTERS = /[^\P{Cc}\n]|[\u202a-\u202e\u2066-\u2069]/gu; // also those that turn the direction of writing around
const PILED_MARKS = /(\p{M}{3})\p{M}+/gu; // letters with towers of accents
const EMPTY_LINES = /\n\s*\n\s*/g;

const TROUBLES = {
  name_needed: [409, 'Choose a nickname first'],
  name_taken: [409, 'Somebody already has this nickname'],
  no_name: [409, 'You have no nickname yet'],
  too_soon: [429, 'You have changed it in the last seven days'],
  too_many: [429, 'That was enough for today. Come back tomorrow'],
  not_yours: [403, 'This was written by somebody else'],
  gone: [404, 'This is not here any more'],
};

// ---- checking what comes in
function wordsFrom(value) {
  if (typeof value !== 'string') throw new HttpError(400, 'The words are missing');
  const wellFormed = value.toWellFormed();
  const withoutReturns = wellFormed.replace(/\r\n?/g, '\n');
  const withoutControls = withoutReturns.replace(CONTROL_LETTERS, '');
  const withoutTowers = withoutControls.replace(PILED_MARKS, '$1');
  const words = withoutTowers.replace(EMPTY_LINES, '\n\n').trim();
  const isEmpty = !/[\p{L}\p{N}\p{P}\p{S}]/u.test(words);
  if (isEmpty) throw new HttpError(400, 'Write something first');
  const length = [...words].length;
  if (length > MOST_LETTERS) throw new HttpError(400, `This is ${length} letters long. ${MOST_LETTERS} is the most`);
  return words;
}

function nameFrom(value) {
  if (value === undefined || value === null || value === '') return null;
  if (typeof value !== 'string') throw new HttpError(400, 'The nickname must be a text');
  const sameLetters = value.normalize('NFKC'); // letters that only look different become the same
  const name = sameLetters.replace(/\s+/g, ' ').trim();
  if (!NAME_PATTERN.test(name)) throw new HttpError(400, 'A nickname has 2 to 20 letters or numbers');
  const letters = name.replace(/[ ._-]/g, '');
  if (FALSE_NAMES.test(letters)) throw new HttpError(400, 'Please choose another nickname');
  return name;
}

function idFrom(value) {
  const isId = Number.isSafeInteger(value) && value > 0;
  if (!isId) throw new HttpError(400, 'The number is missing');
  return value;
}

function kindFrom(value) {
  if (!KINDS.includes(value)) throw new HttpError(400, 'It must be better or broken');
  return value;
}

function switchFrom(value) {
  if (typeof value !== 'boolean') throw new HttpError(400, 'It must be true or false');
  return value;
}

function placeFrom(text) {
  if (text === null) return { rank: null, id: null };
  const parts = PLACE_PATTERN.exec(text);
  if (!parts) throw new HttpError(400, 'There is no such page');
  return { rank: Number(parts[1]), id: Number(parts[2]) };
}

// ---- the database
function requireDatabase(database) {
  if (!database) throw new HttpError(503, 'There is no database yet');
}

async function change(database, name, values) {
  const result = await database.call(name, values);
  if (!result.trouble) return result;
  const [status, message] = TROUBLES[result.trouble];
  throw new HttpError(status, message, { trouble: result.trouble });
}

// Every change begins like this: from our own page, by somebody who is signed in.
async function readChange(request, { config, database, visitor }) {
  requireSameOrigin(request, config.appOrigin);
  const player = await visitor.requirePlayer();
  requireDatabase(database);
  const body = await readJsonObject(request);
  return { player, body };
}

async function readMark(request, { config, database, visitor }) {
  requireSameOrigin(request, config.appOrigin);
  await visitor.requireAdmin();
  requireDatabase(database);
  return readJsonObject(request);
}

// ---- ideas
export async function readIdeas(request, { database, visitor, loginSwitch }) {
  requireDatabase(database);
  const url = new URL(request.url);
  const byVotes = url.searchParams.get('order') === 'votes';
  const place = placeFrom(url.searchParams.get('after'));
  const [loginReady, player] = await Promise.all([loginSwitch.isReady(), visitor.findPlayer()]);
  const wanted = {
    by_votes: byVotes, after_rank: place.rank, after_id: place.id, reader: player?.id ?? null, with_hidden: player?.isAdmin ?? false, most: IDEAS_ON_PAGE, most_answers: ANSWERS_AT_FIRST,
  };
  const page = await database.call('find_ideas', wanted);
  const next = page.next ? `${page.next.rank}.${page.next.id}` : null;
  const reader = player ? await readerFrom(player, database) : null;
  return json({ ideas: page.ideas, next, reader, loginReady });
}

async function readerFrom(player, database) {
  const name = await database.call('find_idea_name', { player: player.id });
  return { name, isAdmin: player.isAdmin };
}

export async function changeName(request, services) {
  const { player, body } = await readChange(request, services);
  const newName = nameFrom(body.name);
  if (!newName) throw new HttpError(400, 'Write a nickname first');
  const values = { player: player.id, new_name: newName, most: MOST_PER_DAY.changes };
  const { name } = await change(services.database, 'change_name', values);
  return json({ name });
}

export async function writeIdea(request, services) {
  const { player, body } = await readChange(request, services);
  const values = { player: player.id, new_name: nameFrom(body.name), new_kind: kindFrom(body.kind), new_words: wordsFrom(body.words), most: MOST_PER_DAY.ideas };
  const { idea } = await change(services.database, 'write_idea', values);
  return json({ idea }, { status: 201 });
}

export async function editIdea(request, services) {
  const { player, body } = await readChange(request, services);
  const values = { player: player.id, wanted_idea: idFrom(body.id), new_words: wordsFrom(body.words), most: MOST_PER_DAY.changes };
  const { words } = await change(services.database, 'edit_idea', values);
  return json({ words });
}

export async function removeIdea(request, services) {
  const { player, body } = await readChange(request, services);
  const values = { player: player.id, is_admin: player.isAdmin, wanted_idea: idFrom(body.id) };
  await change(services.database, 'remove_idea', values);
  return json({ removed: true });
}

export async function markIdea(request, services) {
  const body = await readMark(request, services);
  const hidden = body.isHidden === undefined ? null : switchFrom(body.isHidden);
  const done = body.isDone === undefined ? null : switchFrom(body.isDone);
  const values = { wanted_idea: idFrom(body.id), hidden, done };
  await change(services.database, 'mark_idea', values);
  return json({ marked: true });
}

export async function voteForIdea(request, services) {
  const { player, body } = await readChange(request, services);
  const values = { player: player.id, wanted_idea: idFrom(body.id), is_on: switchFrom(body.isVoted), most: MOST_PER_DAY.changes };
  const { votes } = await change(services.database, 'vote_for_idea', values);
  return json({ votes });
}

// ---- answers
export async function readAnswers(request, { database, visitor }) {
  requireDatabase(database);
  const url = new URL(request.url);
  const idea = idFrom(Number(url.searchParams.get('idea')));
  const before = idFrom(Number(url.searchParams.get('before')));
  const player = await visitor.findPlayer();
  const wanted = { wanted_idea: idea, before_id: before, reader: player?.id ?? null, with_hidden: player?.isAdmin ?? false, most: ANSWERS_ON_PAGE };
  const answers = await database.call('find_answers', wanted);
  return json({ answers });
}

export async function writeAnswer(request, services) {
  const { player, body } = await readChange(request, services);
  const values = { player: player.id, new_name: nameFrom(body.name), wanted_idea: idFrom(body.idea), new_words: wordsFrom(body.words), most: MOST_PER_DAY.answers };
  const { answer } = await change(services.database, 'write_answer', values);
  return json({ answer }, { status: 201 });
}

export async function editAnswer(request, services) {
  const { player, body } = await readChange(request, services);
  const values = { player: player.id, wanted_answer: idFrom(body.id), new_words: wordsFrom(body.words), most: MOST_PER_DAY.changes };
  const { words } = await change(services.database, 'edit_answer', values);
  return json({ words });
}

export async function removeAnswer(request, services) {
  const { player, body } = await readChange(request, services);
  const values = { player: player.id, is_admin: player.isAdmin, wanted_answer: idFrom(body.id) };
  await change(services.database, 'remove_answer', values);
  return json({ removed: true });
}

export async function markAnswer(request, services) {
  const body = await readMark(request, services);
  const values = { wanted_answer: idFrom(body.id), hidden: switchFrom(body.isHidden) };
  await change(services.database, 'mark_answer', values);
  return json({ marked: true });
}
