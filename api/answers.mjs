import { editAnswer, markAnswer, readAnswers, removeAnswer, writeAnswer } from '../lib/ideas.mjs';
import { serve } from '../lib/serve.mjs';

export const GET = serve(readAnswers);
export const POST = serve(writeAnswer);
export const PUT = serve(editAnswer);
export const PATCH = serve(markAnswer);
export const DELETE = serve(removeAnswer);
