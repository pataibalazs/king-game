// Gives every function in api/ what it needs, and turns errors into answers.
import { readConfig } from './config.mjs';
import { connect } from './database.mjs';
import { HttpError, json } from './http.mjs';
import { LoginSwitch } from './login-switch.mjs';
import { Visitor } from './visitor.mjs';

let services = null; // made with the first request and kept while the function is warm

function getServices() {
  if (services) return services;
  const config = readConfig(process.env);
  const database = config.hasDatabase ? connect(config) : null;
  const loginSwitch = new LoginSwitch(config);
  services = { config, database, loginSwitch };
  return services;
}

async function handleSafely(handle, request, services) {
  try {
    return await handle(request, services);
  } catch (error) {
    if (error instanceof HttpError) {
      const body = { error: error.message, ...error.details };
      return json(body, { status: error.status });
    }
    console.error('Request failed:', error.message);
    return json({ error: 'Something went wrong' }, { status: 500 });
  }
}

// "send" is the fetch towards Supabase Auth, the tests have their own.
export async function answer(handle, request, services, send) {
  const visitor = new Visitor(request, services.config, send);
  const response = await handleSafely(handle, request, { ...services, visitor });
  visitor.addCookiesTo(response); // Supabase may have renewed the session on the way
  return response;
}

export function serve(handle) {
  return (request) => {
    const services = getServices();
    return answer(handle, request, services);
  };
}
