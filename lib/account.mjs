// Deleting one's own account, with everything that belongs to it. Whose account it is comes only from the session.
import { HttpError, json, readJsonObject, requireSameOrigin } from './http.mjs';

const MOST_TRIES_PER_DAY = 10; // the first one works, unless Supabase has a problem

export async function deleteAccount(request, { config, database, visitor }) {
  requireSameOrigin(request, config.appOrigin);
  const player = await visitor.requirePlayer();
  await readJsonObject(request);
  const isAllowed = await database.call('use_up', { player: player.id, wanted: 'deletion', most: MOST_TRIES_PER_DAY });
  if (!isAllowed) throw new HttpError(429, 'That was enough for today. Come back tomorrow.');
  await visitor.deleteAccount(player);
  return json({ user: null });
}
