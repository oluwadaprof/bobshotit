import {
  cn,
  Columns,
  Figure,
  FigureCaption,
  Heading,
  PhotoFrame,
  Section,
  Text,
} from '../../../design-system';
import { WEDDING_MOMENTS } from '../wedding-photos';

export const WeddingWalk = () => (
  <Section id="walk" className="scroll-mt-10 px-gutter pb-20 md:pb-37">
    <Columns className="gap-y-14 md:gap-y-30">
      <Heading as="h2" className="text-center md:col-span-12">
        One wedding, in order
      </Heading>
      {WEDDING_MOMENTS.map(({ photo, alt, title, line, className, captionClassName }) => (
        <Figure key={photo} className={cn('group/frame grid gap-4.5', className)}>
          <PhotoFrame name={photo} alt={alt} sizes="(min-width: 768px) 58vw, 92vw" />
          <FigureCaption className={captionClassName}>
            <Heading as="h3" size="subtitle">
              {title}
            </Heading>
            <Text>{line}</Text>
          </FigureCaption>
        </Figure>
      ))}
    </Columns>
  </Section>
);
