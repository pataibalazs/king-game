// A real Postgres inside the test process (PGlite), and Supabase Auth played by a small fetch function.
import { createHash, randomUUID } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import { PGlite } from '@electric-sql/pglite';
import { answer } from '../../lib/serve.mjs';
import { LoginSwitch } from '../../lib/login-switch.mjs';

export const ORIGIN = 'https://king.example';
export const SUPABASE = 'https://project.supabase.example';
export const CONFIG = {
  supabaseUrl: SUPABASE, publishableKey: 'publishable', secretKey: 'secret', appOrigin: ORIGIN, adminEmails: ['admin@example.com'], hasDatabase: true, hasLogin: true,
};
const MIGRATIONS = new URL('../../supabase/migrations/', import.meta.url);

// What every Supabase project has before the first migration, also its generous default privileges.
const SUPABASE_BASE = `
  CREATE ROLE anon; CREATE ROLE authenticated; CREATE ROLE service_role BYPASSRLS;
  CREATE SCHEMA auth; CREATE TABLE auth.users (id uuid PRIMARY KEY);
  GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
  ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO anon, authenticated, service_role;
  ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON FUNCTIONS TO anon, authenticated, service_role;`;

const CALLS = {
  use_up: ['player', 'wanted', 'most'],
  find_save: ['player'],
  write_save: ['player', 'new_kingdom', 'new_saved_at', 'base_saved_at'],
  write_judged_save: ['player', 'new_kingdom', 'new_saved_at', 'base_saved_at', 'result'],
  find_ranking_notes: ['player'],
  find_rankings: ['reader', 'with_hidden', 'most'],
  join_ranking: ['player', 'new_name', 'result', 'most'],
  leave_ranking: ['player'],
  hide_ranked: ['wanted_name', 'hidden'],
  find_kingdom_name: ['player'],
  name_kingdom: ['player', 'new_name', 'new_key', 'result', 'most'],
  find_kingdom_rankings: ['reader', 'with_hidden', 'most'],
  hide_kingdom: ['wanted_name', 'hidden'],
  find_day_plans: ['first_day', 'last_day'],
  write_day_plans: ['days'],
  find_ideas: ['by_votes', 'after_rank', 'after_id', 'reader', 'with_hidden', 'most', 'most_answers'],
  find_answers: ['wanted_idea', 'before_id', 'reader', 'with_hidden', 'most'],
  find_idea_name: ['player'],
  change_name: ['player', 'new_name', 'most'],
  write_idea: ['player', 'new_name', 'new_words', 'most'],
  write_answer: ['player', 'new_name', 'wanted_idea', 'new_words', 'most'],
  vote_for_idea: ['player', 'wanted_idea', 'is_on', 'most'],
  edit_idea: ['player', 'wanted_idea', 'new_words', 'most'],
  edit_answer: ['player', 'wanted_answer', 'new_words', 'most'],
  remove_idea: ['player', 'is_admin', 'wanted_idea'],
  remove_answer: ['player', 'is_admin', 'wanted_answer'],
  mark_idea: ['wanted_idea', 'hidden', 'done'],
  mark_answer: ['wanted_answer', 'hidden'],
};

export async function makeDatabase() {
  const postgres = new PGlite();
  await postgres.exec(SUPABASE_BASE);
  const files = await readdir(MIGRATIONS);
  for (const file of files.sort()) {
    const migration = await readFile(new URL(file, MIGRATIONS), 'utf8');
    await postgres.exec(migration);
  }
  return {
    postgres,
    // Like the Data API: by name, and with the rights of the secret key's role.
    async call(name, values) {
      const names = CALLS[name];
      const places = names.map((key, index) => `${key} => $${index + 1}`);
      const parameters = names.map((key) => (values[key] !== null && typeof values[key] === 'object' ? JSON.stringify(values[key]) : values[key]));
      await postgres.exec('SET ROLE service_role');
      try {
        const result = await postgres.query(`SELECT public.${name}(${places.join(', ')}) AS value`, parameters);
        return result.rows[0].value;
      } finally {
        await postgres.exec('RESET ROLE');
      }
    },
  };
}

export class FakeSupabase {
  constructor() {
    this.users = new Map(); // by access token
    this.codes = new Map(); // code -> { challenge, user }
    this.asked = [];
    this.isGoogleOn = true;
    this.isDown = false;
    this.database = null; // where a deleted user disappears as well
    this.send = (address, options = {}) => this.answer(new URL(address), options);
  }

  answer(url, { method = 'GET', headers, body }) {
    const path = url.pathname.replace('/auth/v1/', '');
    this.asked.push(path);
    if (this.isDown) return new Response('{}', { status: 503 });
    const bearer = new Headers(headers).get('authorization')?.replace('Bearer ', '');
    if (path === 'settings') return Response.json({ external: { google: this.isGoogleOn } });
    if (path === 'token') return this.giveSession(url.searchParams.get('grant_type'), JSON.parse(body));
    if (path === 'user') return this.users.has(bearer) ? Response.json(this.users.get(bearer)) : this.refuse(403, 'session_not_found');
    if (path === 'logout' && method === 'POST') {
      this.users.delete(bearer);
      return new Response(null, { status: 204 });
    }
    if (path.startsWith('admin/users/')) return this.answerAdmin(method, path.split('/')[2], bearer);
    return this.refuse(404, 'not_found');
  }

  // The library reads a user before it deletes the user.
  async answerAdmin(method, id, bearer) {
    if (bearer !== CONFIG.secretKey) return this.refuse(403, 'not_admin');
    const known = [...this.users.values()].find((user) => user.id === id);
    if (!known) return this.refuse(404, 'user_not_found');
    if (method === 'GET') return Response.json(known);
    return this.deleteUser(id);
  }

  async deleteUser(id) {
    this.users.forEach((user, token) => user.id === id && this.users.delete(token));
    await this.database?.postgres.query('DELETE FROM auth.users WHERE id = $1', [id]);
    return Response.json({});
  }

  refuse(status, code) {
    return Response.json({ code, error_code: code, msg: code }, { status });
  }

  giveSession(grant, values) {
    if (grant === 'refresh_token') {
      const user = this.refreshable;
      return user ? Response.json(this.makeSession(user)) : this.refuse(400, 'refresh_token_not_found');
    }
    const flow = this.codes.get(values.auth_code);
    this.codes.delete(values.auth_code);
    const challenge = createHash('sha256').update(values.code_verifier ?? '').digest('base64url');
    if (!flow || flow.challenge !== challenge) return this.refuse(400, 'bad_code_verifier');
    return Response.json(this.makeSession(flow.user));
  }

  makeSession(user, lifetime = 3600) {
    const part = (value) => Buffer.from(JSON.stringify(value)).toString('base64url');
    const expiresAt = Math.floor(Date.now() / 1000) + lifetime;
    const token = `${part({ alg: 'ES256', typ: 'JWT' })}.${part({ sub: user.id, exp: expiresAt, jti: randomUUID() })}.${part('signature')}`;
    this.users.set(token, user);
    return { access_token: token, refresh_token: randomUUID(), token_type: 'bearer', expires_in: lifetime, expires_at: expiresAt, user };
  }
}

export function makeUser({ email = 'ada@example.com', isVerified = true, provider = 'google', name = 'Ada King', metadata = {} } = {}) {
  const facts = { email, email_verified: isVerified, name, picture: 'https://lh3.googleusercontent.com/a/x' };
  return { id: randomUUID(), aud: 'authenticated', email, user_metadata: metadata, identities: [{ provider, identity_data: facts }] };
}

export function makeServices(supabase, database = null, config = CONFIG) {
  const loginSwitch = new LoginSwitch(config, supabase.send);
  supabase.database = database;
  return { config, database, loginSwitch, supabase };
}

export function makeRequest(path, { method = 'GET', cookie, origin = ORIGIN, type = 'application/json', body } = {}) {
  const headers = new Headers();
  const isChange = method !== 'GET';
  if (cookie) headers.set('Cookie', cookie);
  if (isChange && origin) headers.set('Origin', origin);
  if (isChange && type) headers.set('Content-Type', type);
  const text = typeof body === 'object' ? JSON.stringify(body) : body;
  return new Request(`${ORIGIN}${path}`, { method, headers, body: text });
}

export async function call(handle, request, services) {
  const response = await answer(handle, request, services, services.supabase.send);
  const text = await response.text();
  const body = text ? JSON.parse(text) : null;
  return { status: response.status, headers: response.headers, body, cookies: response.headers.getSetCookie() };
}

// What a browser would send back after these answers.
export function cookieFrom(setCookies) {
  const kept = setCookies.filter((text) => !text.includes('Max-Age=0'));
  const pairs = kept.map((text) => text.split(';')[0]);
  return pairs.join('; ');
}

// The cookie exactly as the library writes it, for a player who has signed in before.
export async function addPlayer({ supabase, database }, user = makeUser(), lifetime = 3600) {
  await database?.postgres.query('INSERT INTO auth.users (id) VALUES ($1)', [user.id]);
  const session = supabase.makeSession(user, lifetime);
  const text = JSON.stringify(session);
  const cookie = `__Host-king=base64-${Buffer.from(text).toString('base64url')}`;
  return { cookie, user, session };
}
