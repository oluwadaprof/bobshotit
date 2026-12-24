import { useEffect, useRef } from 'react';

import { CONTACT } from '../../../constants/contact';
import { Button, Flex, Heading, Text, VStack } from '../../../design-system';
import { bookingEmailHref } from '../lib/booking-email';
import type { BookingValues } from '../schema/booking-schema';

export interface BookingReadyProps {
  request: BookingValues;
  onEdit: () => void;
}

export const BookingReady = ({ request, onEdit }: BookingReadyProps) => {
  const headingRef = useRef<HTMLHeadingElement>(null);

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
        One tap left
      </Heading>
      <Text size="lead">
        Your request is written, {request.name}. Send it from your own email, or call Bob now.
      </Text>
      <Flex className="flex-wrap gap-3">
        <Button asChild>
          <a href={bookingEmailHref(request)}>Open it in email</a>
        </Button>
        <Button asChild variant="outline">
          <a href={CONTACT.phoneHref}>Call {CONTACT.phone}</a>
        </Button>
        <Button variant="outline" onClick={onEdit}>
          Change something
        </Button>
      </Flex>
    </VStack>
  );
};
