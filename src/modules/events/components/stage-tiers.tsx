import { ROUTES } from '../../../constants/routes';
import { Columns, Heading, PhotoCard, Section, Stack, Text } from '../../../design-system';

const FRAME_CLASS = 'rounded-occasion';
const SIZES = '(min-width: 768px) 56vw, 92vw';

export const StageTiers = () => (
  <Section className="px-gutter py-18 md:py-35">
    <Columns className="gap-y-10 md:gap-y-14">
      <PhotoCard
        to={ROUTES.booking}
        name="speaker-hand"
        ratio={0.797}
        alt="Speaker with one hand raised, in black and white"
        title="Breaking New Grounds"
        caption="71st Annual Convention"
        sizes={SIZES}
        frameClassName={FRAME_CLASS}
        className="md:col-span-5 md:mt-30"
      />
      <PhotoCard
        to={ROUTES.booking}
        name="conductor"
        ratio={1.25}
        alt="Conductor in white with a baton at a music stand"
        title="Completion Perfection"
        caption="70th Annual Convention, day six"
        sizes={SIZES}
        frameClassName={FRAME_CLASS}
        className="md:col-span-7"
      />
      <PhotoCard
        to={ROUTES.booking}
        name="speaker-reach"
        ratio={0.797}
        alt="Speaker reaching out over flowers"
        title="Breaking New Grounds"
        caption="71st Annual Convention"
        sizes={SIZES}
        frameClassName={FRAME_CLASS}
        className="md:col-span-4 md:col-start-3 lg:-mt-22"
      />
      <Stack className="gap-4 md:col-span-5 md:col-start-8 md:self-center">
        <Heading as="h2">From the stage to the back row</Heading>
        <Text size="lead">The sermon, the choir, and the shot from behind the flowers.</Text>
      </Stack>
    </Columns>
  </Section>
);
