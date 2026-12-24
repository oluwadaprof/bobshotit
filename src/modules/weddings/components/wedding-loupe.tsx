import { Box, Heading, Loupe, Section, Text } from '../../../design-system';
import { WEDDING_ALT } from '../wedding-photos';

export const WeddingLoupe = () => (
  <Section className="px-gutter pb-20 text-center md:pb-37">
    <Heading as="h2">Colour follows your hand</Heading>
    <Text size="lead" className="mx-auto mt-4.5">
      Move across the photo, or touch it.
    </Text>
    <Box className="mt-12">
      <Loupe
        name="wed-bride"
        alt={WEDDING_ALT.bride}
        sizes="92vw"
        className="aspect-[1/1.1] md:aspect-[5/3]"
        dimClassName="grayscale contrast-105"
      />
    </Box>
  </Section>
);
