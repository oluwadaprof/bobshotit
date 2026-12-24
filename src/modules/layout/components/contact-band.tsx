import { CONTACT } from '../../../constants/contact';
import { Box, Columns, Heading, Section, Stack } from '../../../design-system';

import { BookButton } from './book-button';

export interface ContactBandProps {
  title: string;
  bookingLabel: string;
}

export const ContactBand = ({ title, bookingLabel }: ContactBandProps) => (
  <Section className="border-t-2 border-ink px-gutter py-16 md:py-27">
    <Columns className="items-end gap-y-10">
      <Box className="md:col-span-7">
        <Heading as="h2">{title}</Heading>
        <BookButton className="mt-8">{bookingLabel}</BookButton>
      </Box>
      <Stack className="items-start gap-1 md:col-span-5 md:col-start-8">
        <a
          href={CONTACT.phoneHref}
          className="text-contact font-[650] tracking-[-0.02em] no-underline hover:underline"
        >
          {CONTACT.phone}
        </a>
        <a
          href={CONTACT.emailHref}
          className="inline-flex min-h-11 max-w-full items-center text-[clamp(16px,1.55vw,23px)] wrap-anywhere underline decoration-1 underline-offset-4 hover:decoration-[3px]"
        >
          {CONTACT.email}
        </a>
      </Stack>
    </Columns>
  </Section>
);
