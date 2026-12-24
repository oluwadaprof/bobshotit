import { CONTACT } from '../../../constants/contact';
import { OCCASION_DETAILS } from '../../../constants/occasions';
import { formatLongDate } from '../../../design-system';
import type { BookingValues } from '../schema/booking-schema';

/** A mailto link holding the whole request, ready for the visitor to send themselves. */
export const bookingEmailHref = ({ occasion, date, place, name, reach, note }: BookingValues) => {
  const occasionName = OCCASION_DETAILS[occasion].name;
  const day = formatLongDate(date);
  const body = [
    `Occasion: ${occasionName}`,
    `Date: ${day}`,
    `Place: ${place}`,
    `Name: ${name}`,
    `Reach me on: ${reach}`,
    note,
  ].filter(Boolean);

  const subject = encodeURIComponent(`Booking: ${occasionName}, ${day}`);
  return `${CONTACT.emailHref}?subject=${subject}&body=${encodeURIComponent(body.join('\r\n'))}`;
};
