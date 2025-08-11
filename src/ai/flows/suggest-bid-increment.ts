'use server';

/**
 * @fileOverview AI agent to suggest bidding increments for property auctions.
 *
 * - suggestBidIncrement - A function that suggests a bidding increment.
 * - SuggestBidIncrementInput - The input type for the suggestBidIncrement function.
 * - SuggestBidIncrementOutput - The return type for the suggestBidIncrement function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestBidIncrementInputSchema = z.object({
  currentBid: z.number().describe('The current highest bid on the property.'),
  propertyValue: z.number().describe('The estimated value of the property.'),
});
export type SuggestBidIncrementInput = z.infer<typeof SuggestBidIncrementInputSchema>;

const SuggestBidIncrementOutputSchema = z.object({
  suggestedIncrement: z
    .number()
    .describe('The suggested increment for the next bid, based on the current bid and property value.'),
  reasoning: z
    .string()
    .describe('The AI agents reasoning for suggesting the increment, explaining the strategy.'),
});
export type SuggestBidIncrementOutput = z.infer<typeof SuggestBidIncrementOutputSchema>;

export async function suggestBidIncrement(
  input: SuggestBidIncrementInput
): Promise<SuggestBidIncrementOutput> {
  return suggestBidIncrementFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestBidIncrementPrompt',
  input: {schema: SuggestBidIncrementInputSchema},
  output: {schema: SuggestBidIncrementOutputSchema},
  prompt: `You are an expert real estate bidding strategist.

  Given the current bid and the property value, suggest an appropriate bidding increment.
  Consider the following factors:
  - The current bid as a percentage of the property value.
  - The urgency of the auction (is it ending soon?).
  - A reasonable increment that will entice the other bidders to drop out without overpaying.

  Current Bid: {{currentBid}}
  Property Value: {{propertyValue}}

  Provide both the suggested increment and the reasoning behind it.
`,
});

const suggestBidIncrementFlow = ai.defineFlow(
  {
    name: 'suggestBidIncrementFlow',
    inputSchema: SuggestBidIncrementInputSchema,
    outputSchema: SuggestBidIncrementOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
