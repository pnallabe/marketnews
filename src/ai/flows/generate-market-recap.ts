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
  marketSentiment: z.string().describe('Overall market sentiment (bullish, bearish, neutral) with a summary.'),
  newsSummary: z.string().describe('A summary of the top 5 market-moving news articles.'),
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
  prompt: `You are an expert financial analyst. Your task is to generate a narrative-driven market recap that is engaging and easy to understand for a general audience.

**Today's Market Data:**
- **Stock Data:**
{{{stockData}}}

- **Market Sentiment:**
{{{marketSentiment}}}

- **News Summary:**
{{{newsSummary}}}

**Instructions:**
- Weave the data into a cohesive story about the day's market activity.
- Start with a strong opening that captures the main theme of the day (e.g., 'Tech stocks led a broad market rally today...').
- Explain the 'why' behind the numbers. Connect market movements to the news and sentiment.
- Use clear and concise language. Avoid jargon where possible.
- Conclude with a brief summary of the day's key takeaways.

**Market Recap:**`,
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
