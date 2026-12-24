import { createClient } from '@supabase/supabase-js';

// The only way to the tables: the functions in supabase/migrations, called with the secret key.
// Their values travel as JSON, never as a part of a query.
export function connect({ supabaseUrl, secretKey }) {
  const auth = { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false };
  const client = createClient(supabaseUrl, secretKey, { auth });
  return {
    async call(name, values) {
      const { data, error } = await client.rpc(name, values);
      if (error) throw new Error(`${name} failed: ${error.message}`);
      return data;
    },
  };
}
