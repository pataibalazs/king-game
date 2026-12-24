// Small helpers for requests and answers.
export const MAX_BODY_BYTES = 64 * 1024; // a real kingdom has about 13 KB
const JSON_TYPE = 'application/json';

// An error that the player's browser may see. Everything else becomes a plain 500.
export class HttpError extends Error {
  constructor(status, message, details = {}) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

export function json(body, { status = 200, cacheControl = 'no-store' } = {}) {
  const headers = new Headers({ 'Content-Type': JSON_TYPE, 'Cache-Control': cacheControl });
  const text = JSON.stringify(body);
  return new Response(text, { status, headers });
}

export function redirect(location) {
  const headers = new Headers({ Location: location, 'Cache-Control': 'no-store' });
  return new Response(null, { status: 302, headers });
}

// ---- requests that change something
// A page of somebody else can send requests with the player's cookie, but it cannot change the Origin header.
export function requireSameOrigin(request, appOrigin) {
  const origin = request.headers.get('origin');
  const ownOrigin = appOrigin ?? new URL(request.url).origin;
  if (origin !== ownOrigin) throw new HttpError(403, 'This request came from another site');
}

export function requireJson(request) {
  const header = request.headers.get('content-type') ?? '';
  const [mediaType] = header.split(';');
  const isJson = mediaType.trim().toLowerCase() === JSON_TYPE;
  if (!isJson) throw new HttpError(415, 'The content type must be application/json');
}

// Counts the bytes while they arrive, because the Content-Length header can be missing or wrong.
async function readBytes(body) {
  const chunks = [];
  let size = 0;
  for await (const chunk of body ?? []) {
    size += chunk.byteLength;
    if (size > MAX_BODY_BYTES) throw new HttpError(413, 'The request is too large');
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

export async function readJsonObject(request) {
  requireJson(request);
  const bytes = await readBytes(request.body);
  const text = bytes.toString('utf8');
  let value;
  try {
    value = JSON.parse(text);
  } catch {
    throw new HttpError(400, 'The request is not valid JSON');
  }
  if (!isObject(value)) throw new HttpError(400, 'The request must be a JSON object');
  return value;
}

export function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}
