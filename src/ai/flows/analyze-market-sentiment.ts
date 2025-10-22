'use server';

/**
 * @fileOverview Analyzes stock data to determine overall market sentiment (bullish, bearish, neutral).
 *
 * - analyzeMarketSentiment - A function that analyzes market sentiment.
 * - AnalyzeMarketSentimentInput - The input type for the analyzeMarketSentiment function.
 * - AnalyzeMarketSentimentOutput - The return type for the analyzeMarketSentiment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const AnalyzeMarketSentimentInputSchema = z.object({
  topGainers: z.array(z.object({
    ticker: z.string(),
    changePercent: z.number(),
  })).describe('List of top gaining stocks with their ticker symbol and percentage change.'),
  topLosers: z.array(z.object({
    ticker: z.string(),
    changePercent: z.number(),
  })).describe('List of top losing stocks with their ticker symbol and percentage change.'),
  indicesPerformance: z.array(z.object({
    index: z.string(),
    changePercent: z.number(),
  })).describe('List of key market indices and their percentage change.'),
  newsHeadlines: z.array(z.string()).describe('List of recent market news headlines.'),
});
export type AnalyzeMarketSentimentInput = z.infer<typeof AnalyzeMarketSentimentInputSchema>;

const AnalyzeMarketSentimentOutputSchema = z.object({
  sentiment: z.enum(['bullish', 'bearish', 'neutral']).describe('Overall market sentiment.'),
  summary: z.string().describe('A brief summary explaining the market sentiment.'),
});
export type AnalyzeMarketSentimentOutput = z.infer<typeof AnalyzeMarketSentimentOutputSchema>;

export async function analyzeMarketSentiment(input: AnalyzeMarketSentimentInput): Promise<AnalyzeMarketSentimentOutput> {
  return analyzeMarketSentimentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeMarketSentimentPrompt',
  input: {schema: AnalyzeMarketSentimentInputSchema},
  output: {schema: AnalyzeMarketSentimentOutputSchema},
  prompt: `You are an expert financial analyst. Analyze the following market data and news to determine the overall market sentiment (bullish, bearish, or neutral).

Top Gainers:
{{#each topGainers}}
- {{ticker}}: {{changePercent}}%
{{/each}}

Top Losers:
{{#each topLosers}}
- {{ticker}}: {{changePercent}}%
{{/each}}

Indices Performance:
{{#each indicesPerformance}}
- {{index}}: {{changePercent}}%
{{/each}}

News Headlines:
{{#each newsHeadlines}}
- {{this}}
{{/each}}

Based on this information, what is the overall market sentiment? Provide a brief summary explaining your reasoning.

Output in JSON format:
{
  "sentiment": "(bullish|bearish|neutral)",
  "summary": "summary of the market sentiment"
}`,
});

const analyzeMarketSentimentFlow = ai.defineFlow(
  {
    name: 'analyzeMarketSentimentFlow',
    inputSchema: AnalyzeMarketSentimentInputSchema,
    outputSchema: AnalyzeMarketSentimentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
