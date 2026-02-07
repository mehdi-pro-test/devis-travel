import { z } from 'zod';

export const QuoteSchema = z.object({
  origin: z.string().trim().min(3),
  destination: z.string().trim().min(3),
  departureDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  arrivalDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  classes: z.array(z.enum(['business','first'])).min(1)
});
export type QuotePayload = z.infer<typeof QuoteSchema>;
