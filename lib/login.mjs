// Signing in and out, and who is signed in.
import { json, readJsonObject, redirect, requireSameOrigin } from './http.mjs';
import { findKingdomName } from './kingdom-name.mjs';

const RETURN_PATHS = { game: '/play', admin: '/admin.html', ideas: '/ideas' }; // the only places a sign-in can lead to

// "kingdomName" is null until the player has named the kingdom; without a name nobody plays.
export async function whoAmI(request, { database, visitor, loginSwitch }) {
  const [loginReady, player] = await Promise.all([loginSwitch.isReady(), visitor.findPlayer()]);
  if (!player) return json({ loginReady, user: null });
  const { name, picture, isAdmin } = player;
  const kingdomName = await findKingdomName(database, player);
  return json({ loginReady, user: { name, picture, isAdmin, kingdomName } });
}

function placeFrom(value) {
  const isKnown = Object.hasOwn(RETURN_PATHS, value ?? '');
  return isKnown ? value : 'game';
}

// The player sees these addresses as pages, so whatever goes wrong leads back to one of ours that can tell about it.
function failurePathFor(from) {
  const page = from === 'ideas' ? RETURN_PATHS.ideas : RETURN_PATHS.game;
  return `${page}?login=failed`;
}

export async function startLogin(request, { config, visitor, loginSwitch }) {
  const url = new URL(request.url);
  const from = placeFrom(url.searchParams.get('from'));
  const isReady = await loginSwitch.isReady();
  if (!isReady) return redirect(failurePathFor(from));
  // The cookie must be set on the host that Google comes back to.
  if (url.origin !== config.appOrigin) return redirect(`${config.appOrigin}/api/auth/google?from=${from}`);
  try {
    const address = await visitor.beginLogin(from);
    return redirect(address);
  } catch (error) {
    console.error('Sign-in did not begin:', error.message);
    return redirect(failurePathFor(from));
  }
}

// Always leads back to one of our pages; what went wrong is written only in the server's log.
export async function finishLogin(request, { config, visitor, loginSwitch }) {
  const isReady = await loginSwitch.isReady();
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const from = placeFrom(visitor.cameFrom);
  const path = RETURN_PATHS[from];
  const failurePath = failurePathFor(from);
  if (!isReady) return redirect(failurePath);
  const wasCancelled = url.searchParams.get('error') === 'access_denied';
  if (wasCancelled) return redirect(`${config.appOrigin}${path}`);
  try {
    if (!code) throw new Error('There is no code');
    await visitor.endLogin(code);
    return redirect(`${config.appOrigin}${path}`);
  } catch (error) {
    console.error('Sign-in failed:', error.message);
    await visitor.signOut();
    return redirect(`${config.appOrigin}${failurePath}`);
  }
}

export async function logout(request, { config, visitor }) {
  requireSameOrigin(request, config.appOrigin);
  await readJsonObject(request);
  await visitor.signOut();
  return json({ user: null });
}
