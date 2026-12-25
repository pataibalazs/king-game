// The doors of the database: what the public roles of Supabase's Data API could do with it.
import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { makeDatabase } from './helpers.mjs';

const PLAYER = '00000000-0000-4000-8000-000000000001';
const STATEMENTS = [
  'SELECT * FROM public.saves', 'SELECT * FROM public.day_plans', 'DELETE FROM public.saves', "INSERT INTO public.day_plans VALUES ('2026-01-01', '[]')",
  'TRUNCATE public.day_plans', `SELECT public.find_save('${PLAYER}')`, `SELECT public.write_save('${PLAYER}', '{}', 1, null)`,
  "SELECT public.find_day_plans('2026-01-01', '2026-12-31')", "SELECT public.write_day_plans('{}')",
  ...['idea_names', 'ideas', 'idea_answers', 'idea_votes', 'idea_uses'].flatMap((table) => [`SELECT * FROM public.${table}`, `DELETE FROM public.${table}`]),
  "SELECT public.find_ideas(false, null, null, null, true, 20, 3)", 'SELECT public.find_answers(1, null, null, true, 3)', `SELECT public.find_idea_name('${PLAYER}')`,
  `SELECT public.write_idea('${PLAYER}', 'Eve', 'x', 5)`, `SELECT public.write_answer('${PLAYER}', 'Eve', 1, 'x', 5)`, `SELECT public.vote_for_idea('${PLAYER}', 1, true, 5)`,
  `SELECT public.edit_idea('${PLAYER}', 1, 'x', 5)`, `SELECT public.edit_answer('${PLAYER}', 1, 'x', 5)`, `SELECT public.remove_idea('${PLAYER}', true, 1)`, `SELECT public.remove_answer('${PLAYER}', true, 1)`,
  `SELECT public.change_name('${PLAYER}', 'Eve', 5)`,
  'SELECT * FROM public.ranking', 'DELETE FROM public.ranking', `SELECT public.find_ranking_notes('${PLAYER}')`, `SELECT public.note_ranking('${PLAYER}', '{}')`,
  `SELECT public.write_judged_save('${PLAYER}', '{}', 1, null, null)`, 'SELECT * FROM public.ranked_kingdoms(true)', 'SELECT public.find_ranked(true, null, 10)',
  'SELECT public.find_rankings(null, true, 10)', `SELECT public.join_ranking('${PLAYER}', 'Eve', null, 5)`, `SELECT public.leave_ranking('${PLAYER}')`, "SELECT public.hide_ranked('Eve', true)",
  'SELECT * FROM public.kingdom_names', 'DELETE FROM public.kingdom_names', `SELECT public.find_kingdom_name('${PLAYER}')`,
  `SELECT public.name_kingdom('${PLAYER}', 'Eve', 'eve', null, 5)`, 'SELECT * FROM public.named_kingdoms(true)', 'SELECT public.find_named(true, null, 10)',
  'SELECT public.find_kingdom_rankings(null, true, 10)', "SELECT public.hide_kingdom('Eve', true)",
  'SELECT public.mark_idea(1, true, true)', 'SELECT public.mark_answer(1, true)', `SELECT public.use_up('${PLAYER}', 'idea', 5)`, `SELECT public.name_trouble('${PLAYER}', 'Eve')`,
];
let postgres;
before(async () => {
  ({ postgres } = await makeDatabase());
});
after(() => postgres.close());

test('the public roles can do nothing at all', async () => {
  for (const role of ['anon', 'authenticated']) {
    await postgres.exec(`SET ROLE ${role}`);
    for (const statement of STATEMENTS) await assert.rejects(postgres.query(statement), /permission denied/, `${role}: ${statement}`);
    await postgres.exec('RESET ROLE');
  }
});

test('no function of ours is open to them', async () => {
  const { rows } = await postgres.query(`SELECT proname FROM pg_proc WHERE pronamespace = 'public'::regnamespace
    AND (has_function_privilege('anon', oid, 'EXECUTE') OR has_function_privilege('authenticated', oid, 'EXECUTE') OR prosecdef)`);
  assert.deepEqual(rows, []);
});

test('row level security is on everywhere, and later tables and functions are closed as well', async () => {
  await postgres.exec('CREATE TABLE public.later (id int); CREATE FUNCTION public.later_too() RETURNS int LANGUAGE sql AS $$ SELECT 1 $$');
  const { rows } = await postgres.query("SELECT relname FROM pg_class WHERE relnamespace = 'public'::regnamespace AND relkind = 'r' AND NOT relrowsecurity");
  assert.deepEqual(rows, [{ relname: 'later' }]);
  await postgres.exec('SET ROLE anon');
  await assert.rejects(postgres.query('SELECT * FROM public.later'), /permission denied/);
  await assert.rejects(postgres.query('SELECT public.later_too()'), /permission denied/);
  await postgres.exec('RESET ROLE');
});

test('a save goes away with its player', async () => {
  await postgres.query('INSERT INTO auth.users (id) VALUES ($1)', [PLAYER]);
  await postgres.query("SELECT public.write_save($1, '{}', 1, null)", [PLAYER]);
  await postgres.query('DELETE FROM auth.users');
  const { rows } = await postgres.query('SELECT * FROM public.saves');
  assert.equal(rows.length, 0);
});
