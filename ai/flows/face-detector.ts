'use server';

/**
 * @fileOverview An AI flow to detect faces in a photo, identify people, and categorize the event.
 *
 * - detectFaces - A function that handles face detection and event categorization.
 * - DetectFacesInput - The input type for the detectFaces function.
 * - DetectFacesOutput - The return type for the detectFaces function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { weddingEvents } from '@/lib/data';

const eventNames = [...new Set(weddingEvents.map(e => e.name))];

const DetectFacesInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of people, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type DetectFacesInput = z.infer<typeof DetectFacesInputSchema>;

const DetectFacesOutputSchema = z.object({
  people: z.array(z.string()).describe('A list of names of the people identified in the photo.'),
  event: z.enum(eventNames as [string, ...string[]]).describe('The most likely wedding event category for the photo.'),
});
export type DetectFacesOutput = z.infer<typeof DetectFacesOutputSchema>;

export async function detectFaces(input: DetectFacesInput): Promise<DetectFacesOutput> {
  return detectFacesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectFacesPrompt',
  input: {schema: DetectFacesInputSchema},
  output: {schema: DetectFacesOutputSchema},
  prompt: `You are an expert at identifying people and categorizing events in photographs.
You will be given a photo from a wedding. The bride's name is Shreya and the groom's name is Shubham.
Identify the people in the photo. If you can't identify someone, label them as 'Guest'.
If no faces are visible, return an empty array for the people field.

Based on the content of the photo (attire, decorations, time of day), determine which of the following wedding events it most likely belongs to.
Possible events: ${eventNames.join(', ')}.

Photo: {{media url=photoDataUri}}`,
});

const detectFacesFlow = ai.defineFlow(
  {
    name: 'detectFacesFlow',
    inputSchema: DetectFacesInputSchema,
    outputSchema: DetectFacesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
