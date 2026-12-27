import { CONTACT } from '../../src/constants/contact.js';
import type { BookingPayload } from '../../src/modules/booking/schema/booking-schema.js';

import { createBookingEmail } from './booking-template.js';
import { readReach } from './reach.js';

const RESEND_URL = 'https://api.resend.com/emails';
const TEST_SENDER = 'Bob Shotit <onboarding@resend.dev>';

export type EmailProblem =
  | 'key-missing'
  | 'key-rejected'
  | 'recipient-not-allowed'
  | 'sender-not-verified'
  | 'resend-refused';

/** Carries a short code that is safe to show publicly. The message is for the server log only. */
export class BookingEmailError extends Error {
  constructor(
    readonly problem: EmailProblem,
    message: string,
  ) {
    super(message);
  }
}

const findProblem = (status: number, answer: string): EmailProblem => {
  if (status === 401 || /api[ _]key/i.test(answer)) return 'key-rejected';
  if (status === 403 && /testing emails/i.test(answer)) return 'recipient-not-allowed';
  if (status === 403 && /domain/i.test(answer)) return 'sender-not-verified';
  return 'resend-refused';
};

/** A key pasted into a dashboard often brings a space or quotes along. */
const readSetting = (name: string) => process.env[name]?.trim().replace(/^["']|["']$/g, '') ?? '';

export const isEmailConfigured = () => readSetting('RESEND_API_KEY') !== '';

/** Sends the request to Bob. When the visitor left an email, Bob can simply press reply. */
export const sendBooking = async (request: BookingPayload) => {
  if (!isEmailConfigured()) {
    throw new BookingEmailError(
      'key-missing',
      'RESEND_API_KEY is not set in this deployment. Add it, then redeploy.',
    );
  }

  const { subject, html, text } = createBookingEmail(request);
  const { isEmail } = readReach(request.reach, subject);

  const response = await fetch(RESEND_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${readSetting('RESEND_API_KEY')}`,
      'Content-Type': 'application/json',
      'Idempotency-Key': `booking/${request.requestId}`,
    },
    body: JSON.stringify({
      from: readSetting('BOOKING_FROM') || TEST_SENDER,
      to: [readSetting('BOOKING_TO') || CONTACT.email],
      reply_to: isEmail ? request.reach : undefined,
      subject,
      html,
      text,
    }),
  });

  if (!response.ok) {
    const answer = await response.text();
    throw new BookingEmailError(
      findProblem(response.status, answer),
      `Resend answered ${response.status}: ${answer}`,
    );
  }
};
