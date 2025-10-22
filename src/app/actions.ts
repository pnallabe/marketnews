'use server';

import { 
  analyzeMarketSentiment, 
  type AnalyzeMarketSentimentInput 
} from '@/ai/flows/analyze-market-sentiment';
import { 
  generateMarketRecap,
  type GenerateMarketRecapInput,
} from '@/ai/flows/generate-market-recap';
import { 
  generateLookingForwardStatement,
  type GenerateLookingForwardStatementInput,
} from '@/ai/flows/generate-looking-forward-statement';
import { 
  summarizeNews, 
  type SummarizeNewsInput 
} from '@/ai/flows/summarize-news';

export async function analyzeMarketSentimentAction(input: AnalyzeMarketSentimentInput) {
  try {
    const result = await analyzeMarketSentiment(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to analyze market sentiment.' };
  }
}

export async function generateMarketRecapAction(input: GenerateMarketRecapInput) {
    try {
        const result = await generateMarketRecap(input);
        return { success: true, data: result };
    } catch (error) {
        console.error(error);
        return { success: false, error: 'Failed to generate market recap.' };
    }
}

export async function generateLookingForwardStatementAction(input: GenerateLookingForwardStatementInput) {
    try {
        const result = await generateLookingForwardStatement(input);
        return { success: true, data: result };
    } catch (error) {
        console.error(error);
        return { success: false, error: 'Failed to generate looking forward statement.' };
    }
}

export async function summarizeNewsAction(input: SummarizeNewsInput) {
  try {
    const result = await summarizeNews(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to summarize news.' };
  }
}
