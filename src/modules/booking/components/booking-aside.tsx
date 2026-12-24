import { CONTACT } from '../../../constants/contact';
import { OCCASION_DETAILS, type Occasion } from '../../../constants/occasions';
import { Aside, Film, Stack, Text } from '../../../design-system';

export const BookingAside = ({ occasion }: { occasion: Occasion }) => (
  <Aside className="md:col-span-4 md:col-start-9 md:pt-6">
    <Film name="bts-shoot" label="Bob checking a frame on the back of his camera" />
    <Text size="lead" className="mt-6">
      {OCCASION_DETAILS[occasion].line}
    </Text>
    <Stack className="mt-6 items-start gap-0">
      <a href={CONTACT.phoneHref} className="inline-flex min-h-11 items-center font-[650]">
        {CONTACT.phone}
      </a>
      <a
        href={CONTACT.emailHref}
        className="inline-flex min-h-11 items-center text-[16px] md:text-[14px] lg:text-[16px] font-[650] wrap-anywhere underline underline-offset-4"
      >
        {CONTACT.email}
      </a>
      <Text className="flex min-h-11 items-center">{CONTACT.city}</Text>
    </Stack>
  </Aside>
);
