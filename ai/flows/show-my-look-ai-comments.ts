'use server';
/**
 * @fileOverview Provides AI-generated comments on a guest's outfit photo.
 *
 * - getAIOutfitComments - A function that takes an outfit photo and returns AI comments.
 * - ShowMyLookAICommentsInput - The input type for the getAIOutfitComments function.
 * - ShowMyLookAICommentsOutput - The return type for the getAIOutfitComments function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ShowMyLookAICommentsInputSchema = z.object({
  outfitPhotoDataUri: z
    .string()
    .describe(
      "A photo of the guest's outfit, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ShowMyLookAICommentsInput = z.infer<typeof ShowMyLookAICommentsInputSchema>;

const ShowMyLookAICommentsOutputSchema = z.object({
  comments: z.array(z.string()).describe('AI-generated comments on the outfit.'),
});
export type ShowMyLookAICommentsOutput = z.infer<typeof ShowMyLookAICommentsOutputSchema>;

export async function getAIOutfitComments(input: ShowMyLookAICommentsInput): Promise<ShowMyLookAICommentsOutput> {
  return showMyLookAICommentsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'showMyLookAICommentsPrompt',
  input: {schema: ShowMyLookAICommentsInputSchema},
  output: {schema: ShowMyLookAICommentsOutputSchema},
  prompt: `You are a fashion consultant providing feedback on wedding guest outfits. Provide 3 short comments on the outfit.

Outfit Photo: {{media url=outfitPhotoDataUri}}`,
});

const showMyLookAICommentsFlow = ai.defineFlow(
  {
    name: 'showMyLookAICommentsFlow',
    inputSchema: ShowMyLookAICommentsInputSchema,
    outputSchema: ShowMyLookAICommentsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
