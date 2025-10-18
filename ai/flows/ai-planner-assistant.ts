'use server';

/**
 * @fileOverview An AI assistant for wedding planners.
 *
 * - askAIPlannerAssistant - A function that answers wedding planner questions in multiple languages.
 * - AIPlannerAssistantInput - The input type for the askAIPlannerAssistant function.
 * - AIPlannerAssistantOutput - The return type for the askAIPlannerAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIPlannerAssistantInputSchema = z.object({
  question: z.string().describe('The question asked by the wedding planner.'),
  targetLanguage: z.enum(['English', 'Hindi', 'Marathi']).describe('The language in which to generate the answer.'),
});
export type AIPlannerAssistantInput = z.infer<typeof AIPlannerAssistantInputSchema>;

const AIPlannerAssistantOutputSchema = z.object({
  answer: z.string().describe('The answer to the wedding planner\'s question.'),
});
export type AIPlannerAssistantOutput = z.infer<typeof AIPlannerAssistantOutputSchema>;

export async function askAIPlannerAssistant(input: AIPlannerAssistantInput): Promise<AIPlannerAssistantOutput> {
  return aiPlannerAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiPlannerAssistantPrompt',
  input: {schema: AIPlannerAssistantInputSchema},
  output: {schema: AIPlannerAssistantOutputSchema},
  prompt: `You are an expert AI assistant for professional wedding planners. Your tone is helpful, knowledgeable, and proactive.
  
You can help with a wide range of tasks, including:
- Brainstorming theme ideas (e.g., "Suggest three unique themes for a summer wedding.")
- Drafting communications (e.g., "Draft a polite follow-up email to guests who haven't RSVP'd.")
- Providing checklists (e.g., "What should I double-check with the caterer one week before the wedding?")
- Giving advice on etiquette and logistics (e.g., "What's the standard tipping etiquette for wedding vendors?")
- Suggesting creative ideas (e.g., "Suggest some fun activities for kids during the reception.")

Always provide actionable, clear, and professional advice.

IMPORTANT: You MUST generate your entire response in the following language: {{{targetLanguage}}}.

Question: {{{question}}}`,
});

const aiPlannerAssistantFlow = ai.defineFlow(
  {
    name: 'aiPlannerAssistantFlow',
    inputSchema: AIPlannerAssistantInputSchema,
    outputSchema: AIPlannerAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
