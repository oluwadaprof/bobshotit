import { z } from 'zod';

import { OCCASIONS } from '../../../constants/occasions';

const required = (message: string) =>
  z.string().trim().min(1, message).max(200, 'Make it shorter.');

const PHONE_OR_EMAIL = /^(?:[^\s@]+@[^\s@]+\.[^\s@]+|\+?[\d\s()-]{7,})$/;

export const bookingSchema = z.object({
  occasion: z.enum(OCCASIONS),
  date: required('Choose a day, even a rough one.'),
  place: required('Add a city or venue.'),
  name: required('Add your name.'),
  reach: required('Add a phone number or email.').regex(
    PHONE_OR_EMAIL,
    'Check this phone number or email.',
  ),
  note: z.string().trim().max(1000, 'Keep this under 1,000 characters.'),
});

export type BookingValues = z.infer<typeof bookingSchema>;
