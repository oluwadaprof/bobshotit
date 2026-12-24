import { CONTACT } from '../../../constants/contact';
import { Box, Button, Columns, Flex, Heading, Section, Shape, Text } from '../../../design-system';
import { BookButton } from '../../layout';

export const DateCall = () => (
  <Section className="px-gutter py-18 md:py-30">
    <Columns className="items-center">
      <Shape className="w-3/5 md:order-2 md:col-span-4 md:col-start-9 md:w-full" />
      <Box className="md:col-span-7">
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
