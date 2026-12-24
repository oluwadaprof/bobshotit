/** @jest-environment node */
import type { BookingValues } from '../../src/modules/booking/schema/booking-schema.js';
import { createBookingEmail } from '../booking/booking-template.js';
import { readReach } from '../booking/reach.js';

const request: BookingValues = {
  occasion: 'weddings',
  date: '2027-02-14',
  place: 'Ikeja & Lekki',
  name: 'Ada <script>alert(1)</script>',
  reach: '0801 234 5678',
  note: 'First line\nSecond line',
};

describe('createBookingEmail', () => {
  it('puts the occasion and day in the subject', () => {
    expect(createBookingEmail({ ...request, name: 'Ada' }).subject).toBe(
      'Weddings, Sunday, 14 February 2027: Ada',
    );
  });

  it('escapes what the visitor typed', () => {
    const { html } = createBookingEmail(request);
    expect(html).not.toContain('<script>');
    expect(html).toContain('Ikeja &amp; Lekki');
    expect(html).toContain('First line<br>Second line');
  });

  it('leaves the note out when there is none', () => {
    const { html, text } = createBookingEmail({ ...request, note: '' });
    expect(`${html}${text}`).not.toContain('Anything Bob should know');
  });
});

describe('readReach', () => {
  it('turns a local number into one Bob can tap from anywhere', () => {
    expect(readReach('0801 234 5678', '').href).toBe('tel:+2348012345678');
    expect(readReach('+44 7700 900123', '').href).toBe('tel:+447700900123');
  });

  it('answers an email address with an email', () => {
    expect(readReach('ada@example.com', 'Hello there')).toMatchObject({
      isEmail: true,
      href: 'mailto:ada@example.com?subject=Hello%20there',
    });
  });
});
