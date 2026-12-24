import { Figure, FigureCaption, Grid, Heading, PhotoFrame, Section } from '../../../design-system';
import { WEDDING_DETAILS } from '../wedding-photos';

export const WeddingDetails = () => (
  <Section className="px-gutter pb-27 text-center md:pb-48">
    <Heading as="h2" className="mb-10 md:mb-14">
      The small things, kept
    </Heading>
    <Grid className="grid-cols-2 gap-grid md:grid-cols-4">
      {WEDDING_DETAILS.map(({ photo, alt, caption }) => (
        <Figure key={photo} className="group/frame even:translate-y-14">
          <PhotoFrame
            name={photo}
            alt={alt}
            ratio={1}
            sizes="(min-width: 768px) 24vw, 46vw"
            className="clip-shape"
            photoClassName="group-hover/frame:scale-112 group-hover/frame:-rotate-8"
          />
          <FigureCaption className="mt-3.5">{caption}</FigureCaption>
        </Figure>
      ))}
    </Grid>
  </Section>
);
