import { logout } from '../../lib/login.mjs';
import { serve } from '../../lib/serve.mjs';

export const POST = serve(logout);
