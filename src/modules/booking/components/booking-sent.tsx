import { useEffect, useRef } from 'react';

import { CONTACT } from '../../../constants/contact';
import { OCCASION_DETAILS } from '../../../constants/occasions';
import { Button, Flex, formatLongDate, Heading, Text, VStack } from '../../../design-system';
import type { BookingValues } from '../schema/booking-schema';

export interface BookingSentProps {
  request: BookingValues;
  onRestart: () => void;
}

export const BookingSent = ({ request, onRestart }: BookingSentProps) => {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const { occasion, date, place, name, reach } = request;

  useEffect(() => headingRef.current?.focus(), []);

  return (
    <VStack className="gap-6">
      <Heading
        ref={headingRef}
        as="h1"
        size="hero"
        tabIndex={-1}
        className="text-[clamp(46px,7vw,104px)] outline-none"
      >
        Bob has it
      </Heading>
      <Text size="lead">
        Thank you, {name}. {OCCASION_DETAILS[occasion].name} on {formatLongDate(date)}, {place}. Bob
        will reach you on {reach}.
      </Text>
      <Flex className="flex-wrap gap-3">
        <Button asChild>
          <a href={CONTACT.phoneHref}>Call {CONTACT.phone}</a>
        </Button>
        <Button variant="outline" onClick={onRestart}>
          Book another day
        </Button>
      </Flex>
    </VStack>
  );
};
