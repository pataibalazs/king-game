// Signing in and out, and who is signed in.
import { HttpError, json, readJsonObject, redirect, requireSameOrigin } from './http.mjs';

const RETURN_PATHS = { game: '/play', admin: '/admin.html', ideas: '/ideas' }; // the only places a sign-in can lead to

export async function whoAmI(request, { visitor, loginSwitch }) {
  const [loginReady, player] = await Promise.all([loginSwitch.isReady(), visitor.findPlayer()]);
  if (!player) return json({ loginReady, user: null });
  const { name, picture, isAdmin } = player;
  return json({ loginReady, user: { name, picture, isAdmin } });
}

function placeFrom(value) {
  const isKnown = Object.hasOwn(RETURN_PATHS, value ?? '');
  return isKnown ? value : 'game';
}

async function requireLoginReady(loginSwitch) {
  const isReady = await loginSwitch.isReady();
  if (!isReady) throw new HttpError(503, 'Signing in is not set up yet');
}

export async function startLogin(request, { config, visitor, loginSwitch }) {
  await requireLoginReady(loginSwitch);
  const url = new URL(request.url);
  const from = placeFrom(url.searchParams.get('from'));
  // The cookie must be set on the host that Google comes back to.
  if (url.origin !== config.appOrigin) return redirect(`${config.appOrigin}/api/auth/google?from=${from}`);
  const address = await visitor.beginLogin(from);
  return redirect(address);
}

// Always leads back to one of our pages; what went wrong is written only in the server's log.
export async function finishLogin(request, { config, visitor, loginSwitch }) {
  await requireLoginReady(loginSwitch);
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const from = placeFrom(visitor.cameFrom);
  const path = RETURN_PATHS[from];
  const failurePath = from === 'ideas' ? RETURN_PATHS.ideas : RETURN_PATHS.game; // the pages that can tell about it
  const wasCancelled = url.searchParams.get('error') === 'access_denied';
  if (wasCancelled) return redirect(`${config.appOrigin}${path}`);
  try {
    if (!code) throw new Error('There is no code');
    await visitor.endLogin(code);
    return redirect(`${config.appOrigin}${path}`);
  } catch (error) {
    console.error('Sign-in failed:', error.message);
    await visitor.signOut();
    return redirect(`${config.appOrigin}${failurePath}?login=failed`);
  }
}

export async function logout(request, { config, visitor }) {
  requireSameOrigin(request, config.appOrigin);
  await readJsonObject(request);
  await visitor.signOut();
  return json({ user: null });
}
