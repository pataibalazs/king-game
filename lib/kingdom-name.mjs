// The name of a kingdom: everybody who plays has one, and everybody can read it in the ranking.
import { HttpError, json } from './http.mjs';
import { MOST_PER_DAY, change, readChange } from './ideas.mjs';
import { judgeSave } from './ranking.mjs';

const LEAST_LETTERS = 2;
const MOST_LETTERS = 24;
const RULE = 'A name has 2 to 24 letters or numbers. Spaces, hyphens and apostrophes are fine too.';
const WRITTEN_APOSTROPHES = /[\u2018\u2019\u02bc]/g; // phones write these by themselves
const ALLOWED = /^(?:[\p{L}\p{Nd}]\p{M}{0,3}|[ '-])+$/u; // of every language, with their accents but without towers of them
const INVISIBLE = /\p{Default_Ignorable_Code_Point}/u; // there are letters that nobody can see
const LETTER = /[\p{L}\p{Nd}]/u;

export function kingdomNameFrom(value) {
  if (typeof value !== 'string') throw new HttpError(400, RULE);
  const sameLetters = value.normalize('NFKC'); // letters that only look different become the same
  const withPlainMarks = sameLetters.replace(WRITTEN_APOSTROPHES, "'");
  const name = withPlainMarks.replace(/\s+/g, ' ').trim();
  const { length } = [...name];
  const isLongEnough = length >= LEAST_LETTERS && length <= MOST_LETTERS;
  const isReadable = ALLOWED.test(name) && LETTER.test(name) && !INVISIBLE.test(name);
  if (!isLongEnough || !isReadable) throw new HttpError(400, RULE);
  return name;
}

// Two names with the same key are the same name. First to capital letters, because some letters are two there.
export function keyOf(name) {
  const capitals = name.toUpperCase();
  const small = capitals.toLowerCase();
  return small.normalize('NFKC');
}

export async function findKingdomName(database, player) {
  if (!database) return null;
  return database.call('find_kingdom_name', { player: player.id });
}

// The first name and every later one. A kingdom that was saved before there was a ranking is judged now.
export async function nameKingdom(request, services) {
  const { player, body } = await readChange(request, services);
  const { database } = services;
  const newName = kingdomNameFrom(body.kingdomName);
  const save = await database.call('find_save', { player: player.id });
  const result = save ? await judgeSave(database, player, save) : null;
  const values = { player: player.id, new_name: newName, new_key: keyOf(newName), result, most: MOST_PER_DAY.changes };
  const { name } = await change(database, 'name_kingdom', values);
  return json({ kingdomName: name });
}
