// Everything that is set from outside, see .env.example. The game itself works without any of it.
const LOCAL_HOSTS = ['localhost', '127.0.0.1'];

// Only an exact origin is accepted ("https://example.com", no path), because the return address is built from it.
function readOrigin(text) {
  if (!text) return null;
  let url;
  try {
    url = new URL(text);
  } catch {
    return null;
  }
  const isLocal = LOCAL_HOSTS.includes(url.hostname);
  const isSafe = url.protocol === 'https:' || isLocal;
  const isExact = url.origin === text;
  return isSafe && isExact ? text : null;
}

function readEmails(text) {
  const parts = (text ?? '').split(',');
  const emails = parts.map((part) => part.trim().toLowerCase());
  return emails.filter((email) => email.includes('@'));
}

export function readConfig(env) {
  const supabaseUrl = env.SUPABASE_URL || null;
  const publishableKey = env.SUPABASE_PUBLISHABLE_KEY || null; // for signing in
  const secretKey = env.SUPABASE_SECRET_KEY || null; // for the tables; it never leaves the server
  const appOrigin = readOrigin(env.APP_ORIGIN);
  const adminEmails = readEmails(env.ADMIN_EMAILS);
  const hasDatabase = Boolean(supabaseUrl && secretKey);
  const hasLogin = Boolean(hasDatabase && publishableKey && appOrigin);
  return { supabaseUrl, publishableKey, secretKey, appOrigin, adminEmails, hasDatabase, hasLogin };
}
