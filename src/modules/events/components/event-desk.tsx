import { Columns, Film, Heading, Section, Stack, Text } from '../../../design-system';

export const EventDesk = () => (
  <Section className="px-gutter pt-5 pb-20 md:pb-35">
    <Columns className="items-center gap-y-8">
      <Film
        name="bts-desk"
        label="Editors at laptops sorting photos at the Alumni Fellowship"
        className="md:col-span-6"
      />
      <Stack className="gap-5 md:col-span-5 md:col-start-8">
        <Heading as="h2">Behind the scene</Heading>
        <Text size="lead">Alumni Fellowship. Cameras down, laptops open, frames being sorted.</Text>
      </Stack>
    </Columns>
  </Section>
);
