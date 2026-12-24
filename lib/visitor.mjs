// Who sends a request. Supabase Auth does the sign-in with Google (PKCE); its tokens live only in cookies that
// the page's scripts cannot read.
import { createServerClient, parseCookieHeader, serializeCookieHeader } from '@supabase/ssr';
import { createClient, isAuthRetryableFetchError } from '@supabase/supabase-js';
import { HttpError } from './http.mjs';

// The __Host- prefix makes the browser refuse a cookie without Secure, or one that another host has set.
const SESSION_COOKIE = '__Host-king';
const RETURN_COOKIE = '__Host-return';
const VERIFIER_END = '-code-verifier'; // the library's name for the secret of a sign-in that has begun
const SESSION_SECONDS = 30 * 24 * 60 * 60;
const LOGIN_SECONDS = 10 * 60;
const MAX_NAME = 80;

// A long session is cut into several cookies: name.0, name.1, ...
function isSessionCookie(name) {
  return name === SESSION_COOKIE || name.startsWith(`${SESSION_COOKIE}.`);
}

export class Visitor {
  // "send" is another fetch in the tests.
  constructor(request, config, send = fetch) {
    this.config = config;
    this.send = send;
    const header = request.headers.get('cookie') ?? '';
    this.received = parseCookieHeader(header);
    this.cookies = new Map(); // what the answer sets, by name
    this.hasSession = this.received.some(({ name }) => isSessionCookie(name));
  }

  // Made only when it is needed: most of the players are not signed in.
  get auth() {
    if (this.client) return this.client.auth;
    const { supabaseUrl, publishableKey } = this.config;
    const cookies = {
      encode: 'tokens-only', // name and email are not written into the cookie
      getAll: () => this.received,
      setAll: (changes) => changes.forEach((change) => this.keepChange(change)),
    };
    const cookieOptions = { name: SESSION_COOKIE };
    const global = { fetch: this.send };
    this.client = createServerClient(supabaseUrl, publishableKey, { cookies, cookieOptions, global });
    return this.client.auth;
  }

  keepChange({ name, value, options }) {
    const isRemoved = options.maxAge === 0;
    const lifetime = name.endsWith(VERIFIER_END) ? LOGIN_SECONDS : SESSION_SECONDS;
    this.setCookie(name, value, isRemoved ? 0 : lifetime);
  }

  setCookie(name, value, maxAge) {
    const options = { path: '/', httpOnly: true, secure: true, sameSite: 'lax', maxAge };
    const cookie = serializeCookieHeader(name, value, options);
    this.cookies.set(name, cookie);
  }

  addCookiesTo(response) {
    this.cookies.forEach((cookie) => response.headers.append('Set-Cookie', cookie));
  }

  readCookie(name) {
    const cookie = this.received.find((one) => one.name === name);
    return cookie?.value ?? null;
  }

  // Supabase is asked every time, so a session that has ended somewhere else is over here as well.
  async findPlayer() {
    if (!this.config.hasLogin || !this.hasSession) return null;
    const { data, error } = await this.auth.getUser();
    if (error && isAuthRetryableFetchError(error)) throw new HttpError(503, 'The sign-in service does not answer');
    if (error) return null;
    return playerFrom(data.user, this.config.adminEmails);
  }

  async requirePlayer() {
    const player = await this.findPlayer();
    if (!player) throw new HttpError(401, 'Please sign in first');
    return player;
  }

  async requireAdmin() {
    const player = await this.requirePlayer();
    if (!player.isAdmin) throw new HttpError(403, 'Only an admin can do this');
    return player;
  }

  // Returns the address that leads to Google. "from" is remembered until the player comes back.
  async beginLogin(from) {
    const redirectTo = `${this.config.appOrigin}/api/auth/callback`;
    const queryParams = { prompt: 'select_account' };
    const options = { redirectTo, queryParams, skipBrowserRedirect: true };
    const { data, error } = await this.auth.signInWithOAuth({ provider: 'google', options });
    if (error) throw error;
    this.setCookie(RETURN_COOKIE, from, LOGIN_SECONDS);
    return data.url;
  }

  get cameFrom() {
    return this.readCookie(RETURN_COOKIE);
  }

  // The code is worth something only together with the verifier in this browser's cookie.
  async endLogin(code) {
    this.setCookie(RETURN_COOKIE, '', 0);
    const { data, error } = await this.auth.exchangeCodeForSession(code);
    if (error) throw error;
    this.hasSession = true;
    const player = playerFrom(data.user, this.config.adminEmails);
    if (!player) throw new Error('This account did not come from Google');
  }

  // Ends only this device's session. The cookies go in any case, also when Supabase does not answer.
  async signOut() {
    if (this.config.hasLogin && this.hasSession) {
      const { error } = await this.auth.signOut({ scope: 'local' });
      if (error) console.error('Signing out at Supabase failed:', error.message);
    }
    this.forgetSession();
  }

  // With the account go its sessions, and through the foreign keys everything in our tables that belongs to it.
  // Two clicks at the same moment are fine: what is gone already counts as deleted.
  async deleteAccount(player) {
    const { supabaseUrl, secretKey } = this.config;
    const auth = { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false };
    const client = createClient(supabaseUrl, secretKey, { auth, global: { fetch: this.send } });
    const { error } = await client.auth.admin.deleteUser(player.id);
    const isGone = !error || error.code === 'user_not_found';
    if (!isGone) throw error;
    this.forgetSession();
  }

  forgetSession() {
    const receivedNames = this.received.map(({ name }) => name);
    const names = [...receivedNames, ...this.cookies.keys()];
    const ownNames = names.filter((name) => name.startsWith(SESSION_COOKIE));
    ownNames.forEach((name) => this.setCookie(name, '', 0));
  }
}

// Only what Google itself said counts. user_metadata is not used, because players can change it themselves.
export function playerFrom(user, adminEmails) {
  const identities = user?.identities ?? [];
  const google = identities.find(({ provider }) => provider === 'google');
  if (!google) return null;
  const facts = google.identity_data ?? {};
  const isVerified = facts.email_verified === true && typeof facts.email === 'string';
  const email = isVerified ? facts.email.toLowerCase() : null;
  const isAdmin = email !== null && adminEmails.includes(email);
  const name = nameFrom(facts.name ?? facts.full_name);
  const picture = pictureFrom(facts.picture ?? facts.avatar_url);
  return { id: user.id, name, picture, isAdmin };
}

function nameFrom(value) {
  const text = typeof value === 'string' ? value : '';
  const cleanText = text.replace(/\p{C}/gu, '').trim();
  const letters = [...cleanText].slice(0, MAX_NAME);
  return letters.join('') || 'Player';
}

function pictureFrom(value) {
  let url;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  const isGoogle = url.protocol === 'https:' && url.hostname.endsWith('.googleusercontent.com');
  return isGoogle ? url.href : null;
}
