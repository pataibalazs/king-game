import { editIdea, markIdea, readIdeas, removeIdea, writeIdea } from '../lib/ideas.mjs';
import { serve } from '../lib/serve.mjs';

export const GET = serve(readIdeas);
export const POST = serve(writeIdea);
export const PUT = serve(editIdea);
export const PATCH = serve(markIdea);
export const DELETE = serve(removeIdea);
