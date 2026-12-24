import { CONTACT } from '../../../constants/contact';
import { Box, Button, Columns, Flex, Heading, Section, Text } from '../../../design-system';
import { BookButton } from '../../layout';

import { BobPortrait } from './bob-portrait';

export const DateCall = () => (
  <Section className="px-gutter py-18 md:py-30">
    <Columns className="items-center">
      <Box className="mb-6 max-w-110 md:order-2 md:col-span-5 md:col-start-8 md:mb-0 md:max-w-none">
        <BobPortrait />
      </Box>
      <Box className="md:col-span-6">
        <Heading as="h2">Got a date? Tell Bob.</Heading>
        <Text size="lead" className="mt-5">
          Say what it is, when it is and where. That is enough to start.
        </Text>
        <Flex className="mt-8 flex-wrap gap-3">
          <BookButton>Book a shoot</BookButton>
          <Button asChild variant="outline">
            <a href={CONTACT.phoneHref}>Call {CONTACT.phone}</a>
          </Button>
        </Flex>
      </Box>
    </Columns>
  </Section>
);
