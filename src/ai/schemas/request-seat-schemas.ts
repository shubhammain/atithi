import { z } from 'genkit';

/**
 * @fileOverview Zod schemas for the requestSeat flow.
 *
 * - SeatRequestInputSchema - The Zod schema for the requestSeat function's input.
 * - SeatRequestInput - The TypeScript type for the requestSeat function's input.
 * - SeatRequestOutputSchema - The Zod schema for the requestSeat function's output.
 * - SeatRequestOutput - The TypeScript type for the requestSeat function's output.
 */

export const SeatRequestInputSchema = z.object({
  guestName: z.string().describe('The name of the guest requesting the seat.'),
  transportId: z.string().describe('The ID of the transport service.'),
});
export type SeatRequestInput = z.infer<typeof SeatRequestInputSchema>;

export const SeatRequestOutputSchema = z.object({
  success: z.boolean().describe('Whether the request was successfully sent.'),
  message: z.string().describe('A message confirming the action or explaining the failure.'),
});
export type SeatRequestOutput = z.infer<typeof SeatRequestOutputSchema>;
