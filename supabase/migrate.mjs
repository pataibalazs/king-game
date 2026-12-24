// npm run migrate: brings the database up to date with supabase/migrations. What has run already is skipped.
// The address comes from .env.local: vercel env pull .env.local
import { spawnSync } from 'node:child_process';
import { loadEnvFile } from 'node:process';

const CLI = 'supabase@3.8.0';
const folder = new URL('..', import.meta.url);
const settings = new URL('.env.local', folder);
loadEnvFile(settings);
const address = process.env.POSTGRES_URL_NON_POOLING;
if (!address) {
  console.error('POSTGRES_URL_NON_POOLING is missing in .env.local');
  process.exit(1);
}
const command = ['--yes', CLI, 'db', 'push', '--db-url', address];
const { status } = spawnSync('npx', command, { cwd: folder, stdio: 'inherit' });
process.exit(status ?? 1);
