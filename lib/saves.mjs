// One kingdom for every player. The browser checks a kingdom thoroughly before it uses it (isKingdom in src/save.js),
// here only its frame and its size are checked.
import { HttpError, isObject, json, readJsonObject, requireSameOrigin } from './http.mjs';
import { judgeSave } from './ranking.mjs';

const NO_SAVE = { kingdom: null, savedAt: null };

async function findSave(database, player) {
  const save = await database.call('find_save', { player: player.id });
  return save ?? NO_SAVE;
}

export async function readSave(request, { database, visitor }) {
  const player = await visitor.requirePlayer();
  const save = await findSave(database, player);
  return json(save);
}

function isMoment(value) {
  return Number.isSafeInteger(value) && value > 0;
}

function checkSave({ kingdom, savedAt, baseSavedAt }) {
  const isWhole = isObject(kingdom) && Number.isSafeInteger(kingdom.version) && Number.isSafeInteger(kingdom.day) && kingdom.day >= 1;
  if (!isWhole) throw new HttpError(400, 'This is not a kingdom');
  if (!isMoment(savedAt)) throw new HttpError(400, 'savedAt must be a time in milliseconds');
  const isBase = baseSavedAt === null || isMoment(baseSavedAt);
  if (!isBase) throw new HttpError(400, 'baseSavedAt must be null or a time in milliseconds');
}

export async function writeSave(request, { config, database, visitor }) {
  requireSameOrigin(request, config.appOrigin);
  const player = await visitor.requirePlayer();
  const body = await readJsonObject(request);
  checkSave(body);
  const { kingdom, savedAt, baseSavedAt, isChosen } = body;
  const result = await judgeSave(database, player, { kingdom, savedAt, isChosen: isChosen === true });
  const values = { player: player.id, new_kingdom: kingdom, new_saved_at: savedAt, base_saved_at: baseSavedAt, result };
  const isWritten = await database.call('write_judged_save', values);
  if (!isWritten) {
    const newerSave = await findSave(database, player);
    throw new HttpError(409, 'Another device has saved since', newerSave);
  }
  return json({ savedAt });
}
