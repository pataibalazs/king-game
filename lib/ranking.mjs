// Two rankings: who has most people, and who has most gold. The numbers come only from the saves that are here, and only
// from kingdoms that can be real (ranking-rules.mjs). Nobody is shown who has not joined.
import { MOST_PER_DAY, change, nameFrom, readChange, readMark, requireDatabase, switchFrom } from './ideas.mjs';
import { HttpError, json } from './http.mjs';
import { judge } from './ranking-rules.mjs';

const PLACES_SHOWN = 10;
const FOR_EVERYBODY = 'public, max-age=0, s-maxage=30'; // Vercel asks us at most twice a minute, however many are looking

// ---- judging
async function findNotes(database, player, now) {
  const { isKnown, notes, wasMarked } = await database.call('find_ranking_notes', { player: player.id });
  if (isKnown) return notes;
  return wasMarked ? { proof: null, markedAt: now } : null;
}

// Null when something goes wrong here, because saving is more important than the ranking.
export async function judgeSave(database, player, save) {
  try {
    const now = Date.now();
    const notes = await findNotes(database, player, now);
    return judge({ ...save, notes, now });
  } catch (error) {
    console.error('Judging a kingdom failed:', error.message);
    return null;
  }
}

// ---- reading. With ?me the answer is for one player and never kept anywhere; without it, it is the same for everybody.
export async function readRankings(request, { database, visitor }) {
  requireDatabase(database);
  const url = new URL(request.url);
  const isPersonal = url.searchParams.has('me');
  const player = isPersonal ? await visitor.findPlayer() : null;
  const isAdmin = player?.isAdmin ?? false;
  const wanted = { reader: player?.id ?? null, with_hidden: isAdmin, most: PLACES_SHOWN };
  const rankings = await database.call('find_rankings', wanted);
  return json(rankings, isPersonal ? {} : { cacheControl: FOR_EVERYBODY });
}

// ---- joining is the player's own choice
export async function joinRanking(request, services) {
  const { player, body } = await readChange(request, services);
  const { database } = services;
  const newName = nameFrom(body.name);
  const save = await database.call('find_save', { player: player.id });
  const result = save ? await judgeSave(database, player, save) : null;
  const values = { player: player.id, new_name: newName, result, most: MOST_PER_DAY.changes };
  await change(database, 'join_ranking', values);
  return json({ joined: true });
}

export async function leaveRanking(request, services) {
  const { player } = await readChange(request, services);
  await change(services.database, 'leave_ranking', { player: player.id });
  return json({ joined: false });
}

// For admins, who know a player only by the nickname.
export async function hideRanked(request, services) {
  const body = await readMark(request, services);
  const isName = typeof body.name === 'string' && body.name.length > 0;
  if (!isName) throw new HttpError(400, 'The name is missing');
  const values = { wanted_name: body.name, hidden: switchFrom(body.isHidden) };
  await change(services.database, 'hide_ranked', values);
  return json({ hidden: values.hidden });
}
