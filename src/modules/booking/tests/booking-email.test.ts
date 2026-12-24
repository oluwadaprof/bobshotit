import { bookingEmailHref } from '../lib/booking-email';
import type { BookingValues } from '../schema/booking-schema';

const request: BookingValues = {
  occasion: 'weddings',
  date: '2027-02-14',
  place: 'Ikeja & Lekki',
  name: 'Ada',
  reach: '08012345678',
  note: '',
};

describe('bookingEmailHref', () => {
  it('writes the whole request to Bob', () => {
    const url = new URL(bookingEmailHref(request));

    expect(url.pathname).toBe('bobolatimothyayomide@gmail.com');
    expect(url.searchParams.get('subject')).toBe('Booking: Weddings, Sunday, 14 February 2027');
    expect(url.searchParams.get('body')).toContain('Place: Ikeja & Lekki');
  });

  it('leaves out an empty note', () => {
    expect(new URL(bookingEmailHref(request)).searchParams.get('body')).toMatch(/08012345678$/);
  });
});
