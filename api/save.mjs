import { readSave, writeSave } from '../lib/saves.mjs';
import { serve } from '../lib/serve.mjs';

export const GET = serve(readSave);
export const PUT = serve(writeSave);
