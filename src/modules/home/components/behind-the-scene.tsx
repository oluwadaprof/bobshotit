import { Columns, Film, Heading, Section, Stack, Text } from '../../../design-system';

export const BehindTheScene = () => (
  <Section className="px-gutter pt-2 pb-18 md:pt-10 md:pb-30">
    <Columns className="items-end gap-y-8">
      <Film
        name="bts-shoot"
        label="Bob checking a frame on the back of his camera, then talking a couple through a pose"
        className="md:col-span-6"
        filmClassName="object-[50%_60%]"
      />
      <Stack className="gap-5 md:col-span-3 md:self-start md:pt-15">
        <Heading as="h2">Behind the scene</Heading>
        <Text size="lead">Check the frame. Talk it through. Go again.</Text>
      </Stack>
      <Film
        name="bts-desk"
        label="Editors at laptops sorting photos"
        className="max-md:w-3/5 md:col-span-3"
        windowClassName="aspect-[9/14] clip-frame"
      />
    </Columns>
  </Section>
);
