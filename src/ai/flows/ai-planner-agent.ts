'use server';

/**
 * @fileOverview An AI agent for wedding planners that can use tools.
 *
 * - askAIPlannerAgent - A function that can process a query and use tools to perform actions.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { AIPlannerAgentInputSchema, AIPlannerAgentOutputSchema, type AIPlannerAgentInput, type AIPlannerAgentOutput } from '@/ai/schemas/ai-planner-agent-schemas';

// Define the schema for the addTask tool
const addTaskSchema = z.object({
  description: z.string().describe('The detailed description of the task to add.'),
});

// Define the addTask tool
const addTask = ai.defineTool(
  {
    name: 'addTask',
    description: 'Adds a task to the wedding planner\'s checklist. Use this when the user asks to add a reminder, a to-do, or a task.',
    inputSchema: addTaskSchema,
    outputSchema: z.string(),
  },
  async (input) => {
    // In a real application, you would save this to a database.
    // For now, we'll just log it to the console.
    console.log(`AI TASK ADDED: ${input.description}`);
    return `Successfully added task: "${input.description}"`;
  }
);

// Define the schema for the sendNotification tool
const sendNotificationSchema = z.object({
    message: z.string().describe('The content of the notification to send.'),
    group: z.enum(['All Guests', 'Bride\'s Side', 'Groom\'s Side', 'Friends']).describe('The group of guests to send the notification to.'),
});

// Define the sendNotification tool
const sendNotification = ai.defineTool(
    {
        name: 'sendNotification',
        description: 'Sends an instant notification to a specified group of guests.',
        inputSchema: sendNotificationSchema,
        outputSchema: z.string(),
    },
    async (input) => {
        // In a real application, this would trigger a push notification or email service.
        console.log(`AI NOTIFICATION SENT to ${input.group}: ${input.message}`);
        return `Successfully sent notification to ${input.group}.`;
    }
);

// Define the main agent prompt, making the tools available
const plannerAgent = ai.definePrompt({
    name: 'plannerAgent',
    input: { schema: AIPlannerAgentInputSchema },
    output: { schema: AIPlannerAgentOutputSchema },
    tools: [addTask, sendNotification],
    prompt: `You are an AI wedding planner assistant. Your goal is to help the user manage their tasks and communications.
    - If the user asks you to add a task, a to-do, or a reminder, use the 'addTask' tool.
    - If the user asks you to send a notification, an announcement, or a message to a group, use the 'sendNotification' tool.
    - If the user asks a question, provide a helpful answer without using a tool.
    - After using a tool, confirm the action was completed.
    
    User Query: {{{query}}}`,
});

// Define the flow that orchestrates the agent
const aiPlannerAgentFlow = ai.defineFlow(
  {
    name: 'aiPlannerAgentFlow',
    inputSchema: AIPlannerAgentInputSchema,
    outputSchema: AIPlannerAgentOutputSchema,
  },
  async (input) => {
    const { output } = await plannerAgent(input);
    return { response: output!.response };
  }
);

export async function askAIPlannerAgent(input: AIPlannerAgentInput): Promise<AIPlannerAgentOutput> {
  return aiPlannerAgentFlow(input);
}
