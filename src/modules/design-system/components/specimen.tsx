import type { ReactNode } from 'react';

import { Box, Columns, Heading, Section, Text } from '../../../design-system';

export interface SpecimenProps {
  title: string;
  note: string;
  children: ReactNode;
}

export const Specimen = ({ title, note, children }: SpecimenProps) => (
  <Section className="border-t-2 border-ink px-gutter py-14 md:py-20">
    <Columns className="gap-y-8">
      <Box className="md:col-span-3">
        <Heading as="h2" size="subtitle">
          {title}
        </Heading>
        <Text size="note" className="mt-2 max-w-[24em]">
          {note}
        </Text>
      </Box>
      <Box className="min-w-0 md:col-span-9">{children}</Box>
    </Columns>
  </Section>
);
