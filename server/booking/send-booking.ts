import { CONTACT } from '../../src/constants/contact.js';
import type { BookingPayload } from '../../src/modules/booking/schema/booking-schema.js';

import { createBookingEmail } from './booking-template.js';
import { readReach } from './reach.js';

const RESEND_URL = 'https://api.resend.com/emails';
const TEST_SENDER = 'Bob Shotit <onboarding@resend.dev>';

export class EmailNotConfiguredError extends Error {}

/** Sends the request to Bob. When the visitor left an email, Bob can simply press reply. */
export const sendBooking = async (request: BookingPayload) => {
  const { RESEND_API_KEY, BOOKING_FROM, BOOKING_TO } = process.env;
  if (!RESEND_API_KEY) throw new EmailNotConfiguredError('RESEND_API_KEY is not set');

  const { subject, html, text } = createBookingEmail(request);
  const { isEmail } = readReach(request.reach, subject);

  const response = await fetch(RESEND_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json',
      'Idempotency-Key': `booking/${request.requestId}`,
    },
    body: JSON.stringify({
      from: BOOKING_FROM || TEST_SENDER,
      to: [BOOKING_TO || CONTACT.email],
      reply_to: isEmail ? request.reach : undefined,
      subject,
      html,
      text,
    }),
  });

  if (!response.ok) {
    throw new Error(`Resend answered ${response.status}: ${await response.text()}`);
  }
};
