import { useState } from 'react';

import {
  Box,
  Button,
  cn,
  Columns,
  Figure,
  FigureCaption,
  Heading,
  Photo,
  Section,
  Text,
  VStack,
} from '../../../design-system';
import { BIRTHDAY_PRINTS } from '../birthday-photos';

const PLACES = [
  'z-3 -rotate-2',
  'z-2 rotate-5 translate-x-6.5 translate-y-2.5',
  'z-1 -rotate-8 -translate-x-7.5 translate-y-4.5',
];
const UNDERNEATH = 'opacity-0';

export const PrintPile = () => {
  const [top, setTop] = useState(0);
  const count = BIRTHDAY_PRINTS.length;

  return (
    <Section className="overflow-hidden px-gutter pb-24 md:pb-37">
      <Columns className="items-center gap-y-12">
        <VStack className="gap-5 md:col-span-5">
          <Heading as="h2">Pick a print</Heading>
          <Text size="lead">The pile, straight off the table.</Text>
          <Button onClick={() => setTop((current) => (current + 1) % count)}>Next print</Button>
          <Text role="status" className="sr-only">
            Print {top + 1} of {count}: {BIRTHDAY_PRINTS[top].caption}
          </Text>
        </VStack>
        <Box className="relative mx-4.5 aspect-[0.86] md:col-span-5 md:col-start-7 md:mx-0">
          {BIRTHDAY_PRINTS.map(({ photo, alt, caption }, index) => (
            <Figure
              key={photo}
              aria-hidden={index !== top}
              className={cn(
                'absolute inset-0 bg-white px-4.5 pt-4.5 pb-17 shadow-[0_14px_30px_#2a150033] motion-occasion',
                PLACES[(index - top + count) % count] ?? UNDERNEATH,
              )}
            >
              <Photo name={photo} alt={alt} sizes="(min-width: 768px) 40vw, 86vw" />
              <FigureCaption className="absolute bottom-5 left-5.5 font-semibold text-[#2a1500]">
                {caption}
              </FigureCaption>
            </Figure>
          ))}
        </Box>
      </Columns>
    </Section>
  );
};
