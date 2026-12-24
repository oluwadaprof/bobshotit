import { CONTACT } from '../../../constants/contact';
import { Box, Text } from '../../../design-system';
import { bookingEmailHref } from '../lib/booking-email';
import type { BookingValues } from '../schema/booking-schema';

const linkClass = 'font-[650] underline underline-offset-4';

/** The request must never be lost, so a failed send offers two other ways to reach Bob. */
export const SendFailed = ({ values }: { values: BookingValues }) => (
  <Box role="alert" className="mt-9 border-l-4 border-ink pl-5">
    <Text className="font-[650]">Your request did not send.</Text>
    <Text>
      Press the button to try again,{' '}
      <a href={bookingEmailHref(values)} className={linkClass}>
        send it from your own email
      </a>{' '}
      or{' '}
      <a href={CONTACT.phoneHref} className={linkClass}>
        call {CONTACT.phone}
      </a>
      .
    </Text>
  </Box>
);
