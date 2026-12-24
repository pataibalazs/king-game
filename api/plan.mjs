import { readPlan } from '../lib/plans.mjs';
import { serve } from '../lib/serve.mjs';

export const GET = serve(readPlan);
