'use server';

/**
 * @fileOverview Generates a concise market recap based on stock data, sentiment analysis, and news articles.
 *
 * - generateMarketRecap - A function that generates the market recap.
 * - GenerateMarketRecapInput - The input type for the generateMarketRecap function.
 * - GenerateMarketRecapOutput - The return type for the generateMarketRecap function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMarketRecapInputSchema = z.object({
  stockData: z.string().describe('Stock data for top gainers, losers, and indices.'),
  marketSentiment: z.string().describe('Overall market sentiment (bullish, bearish, neutral).'),
  newsArticles: z.string().describe('Top 5 market-moving news articles.'),
});
export type GenerateMarketRecapInput = z.infer<typeof GenerateMarketRecapInputSchema>;

const GenerateMarketRecapOutputSchema = z.object({
  marketRecap: z.string().describe('A concise market recap.'),
});
export type GenerateMarketRecapOutput = z.infer<typeof GenerateMarketRecapOutputSchema>;

export async function generateMarketRecap(input: GenerateMarketRecapInput): Promise<GenerateMarketRecapOutput> {
  return generateMarketRecapFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMarketRecapPrompt',
  input: {schema: GenerateMarketRecapInputSchema},
  output: {schema: GenerateMarketRecapOutputSchema},
  prompt: `You are an expert financial analyst. Generate a concise market recap based on the following information:

Stock Data: {{{stockData}}}

Market Sentiment: {{{marketSentiment}}}

News Articles: {{{newsArticles}}}

Write a cohesive summary of the data.`,
});

const generateMarketRecapFlow = ai.defineFlow(
  {
    name: 'generateMarketRecapFlow',
    inputSchema: GenerateMarketRecapInputSchema,
    outputSchema: GenerateMarketRecapOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
