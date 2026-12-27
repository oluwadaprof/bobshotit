import {
  BookingEmailError,
  isEmailConfigured,
  sendBooking,
} from '../server/booking/send-booking.js';
import { bookingPayloadSchema } from '../src/modules/booking/schema/booking-schema.js';

const LONGEST_BODY = 5_000;

const reply = (status: number, body: Record<string, unknown>) => Response.json(body, { status });

/** Browsers always send Origin with a POST, so another site's page cannot use this form. */
const isFromThisSite = (request: Request) => {
  const origin = request.headers.get('origin');
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
  return Boolean(origin && host && URL.canParse(origin) && new URL(origin).host === host);
};

const readJson = async (request: Request): Promise<unknown> => {
  const body = await request.text();
  if (body.length > LONGEST_BODY) return null;
  try {
    return JSON.parse(body);
  } catch {
    return null;
  }
};

/** Open /api/booking in a browser to see whether this deployment has its Resend key. */
export const GET = (): Response => reply(200, { emailReady: isEmailConfigured() });

export const POST = async (request: Request): Promise<Response> => {
  if (!isFromThisSite(request)) return reply(403, { error: 'Wrong origin' });

  const parsed = bookingPayloadSchema.safeParse(await readJson(request));
  if (!parsed.success) return reply(400, { error: 'Check the details and try again' });

  // Only a bot fills in the hidden field. It is told all went well, so it does not try again.
  if (parsed.data.website) return reply(200, { sent: true });

  try {
    await sendBooking(parsed.data);
    return reply(200, { sent: true });
  } catch (error) {
    console.error('Booking email failed:', error);
    const reason = error instanceof BookingEmailError ? error.problem : 'resend-unreachable';
    return reply(reason === 'key-missing' ? 503 : 502, { error: 'Not sent', reason });
  }
};
