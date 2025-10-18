'use server';

/**
 * @fileOverview An AI assistant for wedding guests.
 *
 * - askAIWeddingAssistant - A function that answers wedding-related questions.
 * - AIWeddingAssistantInput - The input type for the askAIWeddingAssistant function.
 * - AIWeddingAssistantOutput - The return type for the askAIWeddingAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIWeddingAssistantInputSchema = z.object({
  question: z.string().describe('The question asked by the wedding guest.'),
});
export type AIWeddingAssistantInput = z.infer<typeof AIWeddingAssistantInputSchema>;

const AIWeddingAssistantOutputSchema = z.object({
  answer: z.string().describe('The answer to the wedding guest question.'),
});
export type AIWeddingAssistantOutput = z.infer<typeof AIWeddingAssistantOutputSchema>;

export async function askAIWeddingAssistant(input: AIWeddingAssistantInput): Promise<AIWeddingAssistantOutput> {
  return aiWeddingAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiWeddingAssistantPrompt',
  input: {schema: AIWeddingAssistantInputSchema},
  output: {schema: AIWeddingAssistantOutputSchema},
  prompt: `You are a helpful AI assistant for wedding guests. Answer questions about the wedding, such as dress code, timings, and directions.

Question: {{{question}}}`,
});

const aiWeddingAssistantFlow = ai.defineFlow(
  {
    name: 'aiWeddingAssistantFlow',
    inputSchema: AIWeddingAssistantInputSchema,
    outputSchema: AIWeddingAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
