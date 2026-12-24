import { ROUTES } from '../../../constants/routes';
import { Columns, Heading, PhotoCard, Section, Text } from '../../../design-system';

export const PoolTherapy = () => (
  <Section className="px-gutter py-18 md:py-30">
    <Columns>
      <Heading as="h2" className="text-[clamp(64px,10vw,150px)] leading-[0.86] md:col-span-7">
        Pool Therapy 2.0
      </Heading>
      <Text size="lead" className="mt-3 md:col-span-4 md:col-start-9 md:self-end">
        Red light, cold drinks, and water guns indoors.
      </Text>
      <PhotoCard
        to={ROUTES.booking}
        name="party-shrug"
        ratio={1.333}
        alt="Woman in sunglasses and a turquoise top, hands open, laughing at the camera"
        sizes="(min-width: 768px) 66vw, 92vw"
        className="mt-4 md:col-span-8 md:mt-10"
      />
      <PhotoCard
        to={ROUTES.booking}
        name="party-dance"
        ratio={1.333}
        alt="Woman in braids and sunglasses dancing beside a yellow water gun"
        sizes="(min-width: 768px) 58vw, 92vw"
        className="z-1 md:col-span-7 md:col-start-6 md:-mt-36"
      />
    </Columns>
  </Section>
);
