import { readPlans, writePlans } from '../../lib/plans.mjs';
import { serve } from '../../lib/serve.mjs';

export const GET = serve(readPlans);
export const PUT = serve(writePlans);
