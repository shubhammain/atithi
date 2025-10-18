import { z } from 'genkit';

/**
 * @fileOverview Zod schemas for the aiPlannerAgent flow.
 *
 * - AIPlannerAgentInputSchema - The Zod schema for the askAIPlannerAgent function's input.
 * - AIPlannerAgentInput - The TypeScript type for the askAIPlannerAgent function's input.
 * - AIPlannerAgentOutputSchema - The Zod schema for the askAIPlannerAgent function's output.
 * - AIPlannerAgentOutput - The TypeScript type for the askAIPlannerAgent function's output.
 */

export const AIPlannerAgentInputSchema = z.object({
  query: z.string().describe('The user\'s request or question.'),
});
export type AIPlannerAgentInput = z.infer<typeof AIPlannerAgentInputSchema>;

export const AIPlannerAgentOutputSchema = z.object({
  response: z.string().describe('The AI\'s final response to the user.'),
});
export type AIPlannerAgentOutput = z.infer<typeof AIPlannerAgentOutputSchema>;
