import { hideRanked, readRankings } from '../lib/ranking.mjs';
import { serve } from '../lib/serve.mjs';

export const GET = serve(readRankings);
export const PATCH = serve(hideRanked);
