import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-market-sentiment.ts';
import '@/ai/flows/generate-looking-forward-statement.ts';
import '@/ai/flows/generate-market-recap.ts';
import '@/ai/flows/summarize-news.ts';
