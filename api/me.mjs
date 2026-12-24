import { deleteAccount } from '../lib/account.mjs';
import { whoAmI } from '../lib/login.mjs';
import { serve } from '../lib/serve.mjs';

export const GET = serve(whoAmI);
export const DELETE = serve(deleteAccount);
