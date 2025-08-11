'use server';

import { suggestBidIncrement, type SuggestBidIncrementInput, type SuggestBidIncrementOutput } from '@/ai/flows/suggest-bid-increment';

export async function getAISuggestion(
  input: SuggestBidIncrementInput
): Promise<{ success: true; data: SuggestBidIncrementOutput } | { success: false; error: string }> {
  try {
    const result = await suggestBidIncrement(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('AI suggestion failed:', error);
    return { success: false, error: 'Failed to get AI suggestion. Please try again.' };
  }
}
