'use server';

/**
 * @fileOverview Generates a 'looking forward' statement summarizing the market outlook based on current data and news.
 *
 * - generateLookingForwardStatement - A function that generates the looking forward statement.
 * - GenerateLookingForwardStatementInput - The input type for the generateLookingForwardStatement function.
 * - GenerateLookingForwardStatementOutput - The return type for the generateLookingForwardStatement function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLookingForwardStatementInputSchema = z.object({
  marketSummary: z.string().describe('A summary of the current market conditions.'),
  topNews: z.array(z.string()).describe('A list of the top 5 market-moving news articles.'),
});
export type GenerateLookingForwardStatementInput = z.infer<
  typeof GenerateLookingForwardStatementInputSchema
>;

const GenerateLookingForwardStatementOutputSchema = z.object({
  lookingForwardStatement: z
    .string()
    .describe('A statement summarizing the market outlook based on current data and news.'),
});
export type GenerateLookingForwardStatementOutput = z.infer<
  typeof GenerateLookingForwardStatementOutputSchema
>;

export async function generateLookingForwardStatement(
  input: GenerateLookingForwardStatementInput
): Promise<GenerateLookingForwardStatementOutput> {
  return generateLookingForwardStatementFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateLookingForwardStatementPrompt',
  input: {schema: GenerateLookingForwardStatementInputSchema},
  output: {schema: GenerateLookingForwardStatementOutputSchema},
  prompt: `You are an expert financial strategist. Your task is to provide a 'looking forward' statement that outlines the potential market trajectory.

Use the provided market summary and top news to identify key trends, risks, and opportunities. Your statement should be forward-looking and provide a strategic perspective for investors.

**Market Summary:**
{{{marketSummary}}}

**Top News:**
{{#each topNews}}
- {{{this}}}
{{/each}}

**Instructions:**
- Synthesize the information to create a strategic outlook.
- Highlight potential catalysts or inhibitors for market performance.
- Avoid simply restating the news. Provide an analytical perspective on what may happen next.
- The statement should be concise, clear, and actionable for an investor.

**Looking Forward Statement:**`,
});

const generateLookingForwardStatementFlow = ai.defineFlow(
  {
    name: 'generateLookingForwardStatementFlow',
    inputSchema: GenerateLookingForwardStatementInputSchema,
    outputSchema: GenerateLookingForwardStatementOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
