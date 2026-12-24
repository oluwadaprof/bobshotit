import { OCCASION_DETAILS, OCCASIONS } from '../../../constants/occasions';
import { Box, cn, Flex, Grid, Heading, Logo, Shape, Stack, Text } from '../../../design-system';

import { Specimen } from './specimen';

const COLOURS = [
  { name: 'ground', className: 'bg-ground' },
  { name: 'ink', className: 'bg-ink' },
  { name: 'accent', className: 'bg-accent' },
  { name: 'support', className: 'bg-support' },
];

export const Foundations = () => (
  <>
    <Specimen title="Logo" note="Hover it to write it again. The dot takes the occasion's shape.">
      <Box className="group/logo max-w-110">
        <Logo />
      </Box>
    </Specimen>
    <Specimen
      title="Occasions"
      note="Each one sets colour, type width and weight, corner, pace and silhouette in one attribute."
    >
      <Grid className="grid-cols-2 gap-grid lg:grid-cols-3">
        {OCCASIONS.map((occasion) => (
          <Box key={occasion} data-occasion={occasion} className="bg-ground p-5 text-ink">
            <Shape className="w-16" />
            <Heading as="h3" size="subtitle" className="mt-5 mb-4 text-[clamp(20px,2.4vw,34px)]">
              {OCCASION_DETAILS[occasion].name}
            </Heading>
            <Flex>
              {COLOURS.map(({ name, className }) => (
                <Box
                  key={name}
                  title={name}
                  className={cn('h-8 flex-1 border border-ink/30', className)}
                />
              ))}
            </Flex>
          </Box>
        ))}
      </Grid>
    </Specimen>
    <Specimen title="Type" note="Archivo throughout. Headings speak in the occasion's voice.">
      <Stack className="gap-6">
        <Heading as="h3" size="poster">
          Poster
        </Heading>
        <Heading as="h3" size="title">
          Section title
        </Heading>
        <Heading as="h3" size="subtitle">
          Subtitle
        </Heading>
        <Text size="lead">Lead text introduces a section in a sentence or two.</Text>
        <Text>Body text carries everything else.</Text>
        <Text size="note">Notes and captions.</Text>
      </Stack>
    </Specimen>
  </>
);
