import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import { finishLogin, logout, startLogin, whoAmI } from '../../lib/login.mjs';
import { readConfig } from '../../lib/config.mjs';
import { CONFIG, FakeSupabase, ORIGIN, SUPABASE, addPlayer, call, cookieFrom, makeRequest, makeServices, makeUser } from './helpers.mjs';

let supabase;
let services;
beforeEach(() => {
  supabase = new FakeSupabase();
  services = makeServices(supabase);
});

async function begin(path = '/api/auth/google') {
  const answer = await call(startLogin, makeRequest(path), services);
  const address = new URL(answer.headers.get('location'));
  return { answer, address, cookie: cookieFrom(answer.cookies) };
}

// Google and Supabase agree: the browser comes back with a code for this user.
async function comeBack({ address, cookie, user = makeUser() }) {
  supabase.codes.set('the-code', { challenge: address.searchParams.get('code_challenge'), user });
  const answer = await call(finishLogin, makeRequest('/api/auth/callback?code=the-code', { cookie }), services);
  return { answer, location: answer.headers.get('location'), cookie: cookieFrom(answer.cookies) };
}

const me = (cookie) => call(whoAmI, makeRequest('/api/me', { cookie }), services);

test('the way to Google goes through Supabase with PKCE and the configured return address', async () => {
  const { answer, address } = await begin();
  const parameters = address.searchParams;
  assert.equal(answer.status, 302);
  assert.equal(address.origin + address.pathname, `${SUPABASE}/auth/v1/authorize`);
  assert.equal(parameters.get('provider'), 'google');
  assert.equal(parameters.get('redirect_to'), `${ORIGIN}/api/auth/callback`);
  assert.equal(parameters.get('code_challenge_method'), 's256');
  assert.ok(parameters.get('code_challenge').length >= 43);
  assert.ok(answer.cookies.length >= 2);
  answer.cookies.forEach((cookie) => assert.match(cookie, /^__Host-[^;]+; Max-Age=600; Path=\/; HttpOnly; Secure; SameSite=Lax$/));
});

test('a wrong Host never gets into the return address', async () => {
  const request = new Request('https://evil.example/api/auth/google?from=https://evil.example');
  const answer = await call(startLogin, request, services);
  assert.equal(answer.headers.get('location'), `${ORIGIN}/api/auth/google?from=game`);
  assert.equal(answer.cookies.length, 0);
});

test('a whole sign-in ends with a session in cookies that no script can read, without name and email', async () => {
  const { location, answer, cookie } = await comeBack(await begin());
  assert.equal(location, `${ORIGIN}/play`);
  const sessionCookies = answer.cookies.filter((text) => text.startsWith('__Host-king') && !text.includes('Max-Age=0'));
  assert.ok(sessionCookies.length > 0);
  sessionCookies.forEach((text) => assert.match(text, /; Max-Age=2592000; Path=\/; HttpOnly; Secure; SameSite=Lax$/));
  const values = cookie.split('; ').map((pair) => pair.slice(pair.indexOf('=') + 1).replace('base64-', ''));
  const content = Buffer.from(values.join(''), 'base64url').toString();
  assert.equal(/ada/i.test(content), false);
  const answerOfMe = await me(cookie);
  assert.deepEqual(answerOfMe.body, { loginReady: true, user: { name: 'Ada King', picture: 'https://lh3.googleusercontent.com/a/x', isAdmin: false, kingdomName: null } });
  assert.equal(answerOfMe.headers.get('cache-control'), 'no-store');
});

test('a code is worth nothing in another browser, a second time, or without the verifier', async () => {
  const first = await begin();
  const other = await begin();
  const attempts = [{ ...first, cookie: other.cookie }, { ...first, cookie: undefined }, { ...first, cookie: '__Host-king-code-verifier=wrong' }];
  for (const attempt of attempts) {
    const { location, cookie } = await comeBack(attempt);
    assert.equal(location, `${ORIGIN}/play?login=failed`);
    assert.equal(cookie, '');
  }
  await comeBack(first);
  const again = await call(finishLogin, makeRequest('/api/auth/callback?code=the-code', { cookie: first.cookie }), services);
  assert.equal(again.headers.get('location'), `${ORIGIN}/play?login=failed`);
});

test('an answer without a code and a cancelled sign-in lead back to the game', async () => {
  const { cookie } = await begin('/api/auth/google?from=admin');
  const finish = async (query) => (await call(finishLogin, makeRequest(`/api/auth/callback${query}`, { cookie }), services)).headers.get('location');
  assert.equal(await finish(''), `${ORIGIN}/play?login=failed`);
  assert.equal(await finish('?error=server_error'), `${ORIGIN}/play?login=failed`);
  assert.equal(await finish('?error=access_denied'), `${ORIGIN}/admin.html`);
});

test('the admin page gets its admin back', async () => {
  const user = makeUser({ email: 'Admin@Example.com' });
  const { location, cookie } = await comeBack({ ...(await begin('/api/auth/google?from=admin')), user });
  assert.equal(location, `${ORIGIN}/admin.html`);
  assert.equal((await me(cookie)).body.user.isAdmin, true);
});

test('the page with the ideas gets its player back, also when it did not work', async () => {
  const { location } = await comeBack(await begin('/api/auth/google?from=ideas'));
  assert.equal(location, `${ORIGIN}/ideas`);
  const { cookie } = await begin('/api/auth/google?from=ideas');
  const failed = await call(finishLogin, makeRequest('/api/auth/callback?error=server_error', { cookie }), services);
  assert.equal(failed.headers.get('location'), `${ORIGIN}/ideas?login=failed`);
  const strange = await begin('/api/auth/google?from=constructor');
  assert.equal((await comeBack(strange)).location, `${ORIGIN}/play`);
});

test('only a verified address that Google itself gave makes an admin', async () => {
  const isAdmin = async (user) => (await me((await addPlayer(services, user)).cookie)).body.user?.isAdmin;
  assert.equal(await isAdmin(makeUser({ email: 'admin@example.com' })), true);
  assert.equal(await isAdmin(makeUser({ email: 'admin@example.com', isVerified: false })), false);
  assert.equal(await isAdmin(makeUser({ metadata: { email: 'admin@example.com', email_verified: true, isAdmin: true } })), false);
  const withOtherAddress = { ...makeUser(), email: 'admin@example.com' };
  assert.equal(await isAdmin(withOtherAddress), false);
  services = makeServices(supabase, null, { ...CONFIG, adminEmails: [] });
  assert.equal(await isAdmin(makeUser({ email: 'admin@example.com' })), false, 'at once, when the list changes');
});

test('an account without Google is nobody here', async () => {
  const { cookie } = await addPlayer(services, makeUser({ email: 'admin@example.com', provider: 'email' }));
  assert.equal((await me(cookie)).body.user, null);
  const { location, cookie: left } = await comeBack({ ...(await begin()), user: makeUser({ provider: 'email' }) });
  assert.equal(location, `${ORIGIN}/play?login=failed`);
  assert.equal(left, '');
});

test('names and pictures are cleaned', async () => {
  const user = makeUser({ name: `A\u0000\u202e${'b'.repeat(200)}` });
  user.identities[0].identity_data.picture = 'javascript:alert(1)';
  const { cookie } = await addPlayer(services, user);
  assert.deepEqual((await me(cookie)).body.user, { name: `A${'b'.repeat(79)}`, picture: null, isAdmin: false, kingdomName: null });
});

test('an old session is renewed in the cookies, an ended one is over', async () => {
  const { cookie, user, session } = await addPlayer(services, makeUser(), -10);
  supabase.refreshable = user;
  const renewed = await me(cookie);
  assert.equal(renewed.body.user.name, 'Ada King');
  assert.notEqual(cookieFrom(renewed.cookies), '');
  supabase.refreshable = null;
  assert.equal((await me(cookie)).body.user, null);
  const other = await addPlayer(services);
  supabase.users.delete(other.session.access_token);
  assert.equal((await me(other.cookie)).body.user, null);
  assert.ok(session);
});

test('signing out ends the session here and at Supabase, only from our own page', async () => {
  const { cookie } = await addPlayer(services);
  const signOut = (options) => call(logout, makeRequest('/api/auth/logout', { method: 'POST', cookie, body: {}, ...options }), services);
  assert.equal((await signOut({ origin: 'https://evil.example' })).status, 403);
  assert.equal((await signOut({ origin: null })).status, 403);
  assert.equal((await signOut({ type: 'text/plain' })).status, 415);
  assert.notEqual((await me(cookie)).body.user, null);
  const answer = await signOut({});
  assert.equal(answer.status, 200);
  assert.ok(answer.cookies.some((text) => text.startsWith('__Host-king=; Max-Age=0')));
  assert.equal((await me(cookie)).body.user, null);
});

test('when Supabase does not answer nobody is signed out by mistake', async () => {
  const { cookie } = await addPlayer(services);
  supabase.isDown = true;
  const answer = await me(cookie);
  assert.equal(answer.status, 503);
  assert.equal(answer.cookies.length, 0);
});

test('signing in is off without the settings, and while Google is off in Supabase; then the way leads back to our page', async () => {
  const config = readConfig({ SUPABASE_URL: SUPABASE, SUPABASE_PUBLISHABLE_KEY: 'a', SUPABASE_SECRET_KEY: 'b' });
  assert.equal(config.hasLogin, false);
  supabase.isGoogleOn = false;
  const ways = [[startLogin, '/api/auth/google', '/play'], [startLogin, '/api/auth/google?from=ideas', '/ideas'], [finishLogin, '/api/auth/callback?code=x', '/play']];
  for (const off of [makeServices(supabase, null, config), makeServices(supabase)]) {
    for (const [handle, path, page] of ways) {
      const answer = await call(handle, makeRequest(path), off);
      assert.deepEqual([answer.status, answer.headers.get('location')], [302, `${page}?login=failed`]);
    }
    assert.deepEqual((await call(whoAmI, makeRequest('/api/me'), off)).body, { loginReady: false, user: null });
  }
});

test('Supabase is not asked about players without a cookie', async () => {
  await me();
  await me('other=1; __Host-other=2');
  assert.deepEqual(supabase.asked, ['settings']);
});

test('only an exact origin is taken from the settings', () => {
  const originOf = (APP_ORIGIN) => readConfig({ APP_ORIGIN }).appOrigin;
  assert.equal(originOf('https://king.example'), 'https://king.example');
  assert.equal(originOf('http://localhost:3000'), 'http://localhost:3000');
  ['https://king.example/', 'http://king.example', 'king.example', '', undefined].forEach((text) => assert.equal(originOf(text), null));
});
