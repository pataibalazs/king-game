import { startLogin } from '../../lib/login.mjs';
import { serve } from '../../lib/serve.mjs';

export const GET = serve(startLogin);
