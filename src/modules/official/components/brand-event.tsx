import { Figure, Grid, Heading, PhotoFrame, Section } from '../../../design-system';
import { PEAK_PHOTOS } from '../official-photos';

export const BrandEvent = () => (
  <Section id="brands" className="px-gutter py-18 md:py-30">
    <Heading as="h2" className="mb-10 md:mb-12">
      Back to school with Peak
    </Heading>
    <Grid className="grid-cols-2 gap-grid lg:grid-cols-4">
      {PEAK_PHOTOS.map(({ photo, alt }) => (
        <Figure key={photo} className="group/frame">
          <PhotoFrame name={photo} alt={alt} sizes="(min-width: 1024px) 24vw, 46vw" />
        </Figure>
      ))}
    </Grid>
  </Section>
);
