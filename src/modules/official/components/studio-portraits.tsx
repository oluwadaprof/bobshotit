import {
  Box,
  Columns,
  Figure,
  Heading,
  PhotoFrame,
  Section,
  SectionIntro,
  Stack,
  Text,
} from '../../../design-system';

import { LightSwitch } from './light-switch';

export const StudioPortraits = () => (
  <Section id="portraits" className="grid gap-18 px-gutter pb-18 md:gap-30 md:pb-30">
    <Box>
      <SectionIntro title="Pick the light, then the face">
        Same studio, two moods. Press the switch.
      </SectionIntro>
      <Columns className="mt-10 items-end md:mt-14">
        <Box className="md:col-span-6">
          <LightSwitch />
        </Box>
        <Figure className="group/frame md:col-span-6">
          <PhotoFrame
            name="studio-gele"
            alt="Woman in a blue gele and hoop earrings, eyes closed, against a red sunburst"
            ratio={5 / 7}
            sizes="(min-width: 768px) 48vw, 92vw"
          />
        </Figure>
      </Columns>
    </Box>
    <Columns className="items-end">
      <Stack className="mb-3 gap-4 md:col-span-3 md:mb-0 md:self-start">
        <Heading as="h2">One stool, one light</Heading>
        <Text size="lead">Portraits for profiles, passes and programmes.</Text>
      </Stack>
      <Figure className="group/frame md:col-span-5">
        <PhotoFrame
          name="studio-lean"
          alt="Woman in a blue gele and black dress leaning on a white box in front of a red sunburst"
          sizes="(min-width: 768px) 40vw, 92vw"
        />
      </Figure>
      <Figure className="group/frame md:col-span-4">
        <PhotoFrame
          name="portrait-white"
          alt="Smiling man in a white shirt and checked tie on a stool"
          ratio={0.8}
          sizes="(min-width: 768px) 32vw, 92vw"
        />
      </Figure>
    </Columns>
  </Section>
);
