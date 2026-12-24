import type { BookingPayload } from '../schema/booking-schema';

const TIMEOUT = 15_000;

/** Posts the request to the site's own endpoint, which emails it to Bob. */
export const sendBooking = async (payload: BookingPayload) => {
  const response = await fetch('/api/booking', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(TIMEOUT),
  });
  if (!response.ok) throw new Error(`Booking was not sent (${response.status})`);
};
