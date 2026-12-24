import { z } from 'zod';

import { OCCASIONS } from '../../../constants/occasions.js';

const required = (message: string) =>
  z.string().trim().min(1, message).max(200, 'Make it shorter.');

const PHONE_OR_EMAIL = /^(?:[^\s@]+@[^\s@]+\.[^\s@]+|\+?[\d\s()-]{7,})$/;

/** The form and the server check a request against this same schema. */
export const bookingSchema = z.object({
  occasion: z.enum(OCCASIONS),
  date: required('Choose a day, even a rough one.').regex(
    /^\d{4}-\d{2}-\d{2}$/,
    'Choose a day from the calendar.',
  ),
  place: required('Add a city or venue.'),
  name: required('Add your name.'),
  reach: required('Add a phone number or email.').regex(
    PHONE_OR_EMAIL,
    'Check this phone number or email.',
  ),
  note: z.string().trim().max(1000, 'Keep this under 1,000 characters.'),
});

/** What the form posts: the answers, a key that stops double sends, and a trap for bots. */
export const bookingPayloadSchema = bookingSchema.extend({
  requestId: z.string().regex(/^[\da-f]{32}$/),
  website: z.string().max(200).optional(),
});

export type BookingValues = z.infer<typeof bookingSchema>;
export type BookingPayload = z.infer<typeof bookingPayloadSchema>;
