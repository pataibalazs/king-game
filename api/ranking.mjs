import { hideRanked, joinRanking, leaveRanking, readRankings } from '../lib/ranking.mjs';
import { serve } from '../lib/serve.mjs';

export const GET = serve(readRankings);
export const POST = serve(joinRanking);
export const DELETE = serve(leaveRanking);
export const PATCH = serve(hideRanked);
