import { deleteAccount } from '../lib/account.mjs';
import { nameKingdom } from '../lib/kingdom-name.mjs';
import { whoAmI } from '../lib/login.mjs';
import { serve } from '../lib/serve.mjs';

export const GET = serve(whoAmI);
export const PUT = serve(nameKingdom);
export const DELETE = serve(deleteAccount);
