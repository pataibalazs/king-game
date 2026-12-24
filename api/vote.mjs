import { voteForIdea } from '../lib/ideas.mjs';
import { serve } from '../lib/serve.mjs';

export const PUT = serve(voteForIdea);
