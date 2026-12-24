import { Columns, Heading, Section, Text } from '../../../design-system';

export const RaveEnding = () => (
  <Section className="px-gutter pt-14 pb-18 md:pt-25 md:pb-32">
    <Columns className="items-end">
      <Heading as="h2" size="poster" className="md:col-span-8">
        Stay till the lights come on
      </Heading>
      <Text size="lead" className="mt-3 md:col-span-4 md:col-start-9 md:mt-0">
        Bring the dark. Bob brings the flash.
      </Text>
    </Columns>
  </Section>
);
