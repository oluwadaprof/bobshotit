import { Box, Heading, Loupe, Section, Text } from '../../../design-system';

export const QuietPart = () => (
  <Section className="relative bg-[#05070a] text-white">
    <Loupe
      name="prayer"
      alt="Man with head bowed, hand at his mouth, seen from behind in black and white"
      sizes="100vw"
      className="h-[120vw] max-h-[900px] [--loupe:64cqw] [--x:30cqw] [--y:56cqh] md:h-[56vw] md:[--loupe:34cqw]"
      dimClassName="brightness-[0.34]"
    />
    <Box className="pointer-events-none absolute bottom-7 left-gutter grid gap-2.5 md:bottom-14 md:left-[62%]">
      <Heading as="h2">The quiet part</Heading>
      <Text size="lead">Bring the light to him.</Text>
    </Box>
  </Section>
);
