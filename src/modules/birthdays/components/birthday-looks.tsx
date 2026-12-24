import {
  Columns,
  Figure,
  FigureCaption,
  Heading,
  PhotoFrame,
  Section,
  Stack,
  Text,
} from '../../../design-system';
import { BIRTHDAY_LOOKS } from '../birthday-photos';

const { brown, white } = BIRTHDAY_LOOKS;

export const BirthdayLooks = () => (
  <Section className="px-gutter py-18 md:py-30">
    <Columns className="items-end gap-y-10">
      <Figure className="group/frame md:col-span-7">
        <PhotoFrame
          name={brown.photo}
          alt={brown.alt}
          ratio={0.86}
          sizes="(min-width: 1536px) 830px, (min-width: 768px) 56vw, 92vw"
        />
        <FigureCaption className="mt-3.5">{brown.caption}</FigureCaption>
      </Figure>
      <Stack className="gap-10 max-md:contents md:col-span-5 md:h-full md:justify-between md:pl-[8%]">
        <Stack className="gap-5 max-md:order-first">
          <Heading as="h2">Dress for the photo</Heading>
          <Text size="lead">Wear the thing you have been saving. Bob brings the stool.</Text>
        </Stack>
        <Figure className="group/frame">
          <PhotoFrame
            name={white.photo}
            alt={white.alt}
            sizes="(min-width: 1536px) 520px, (min-width: 768px) 34vw, 92vw"
          />
          <FigureCaption className="mt-3.5">{white.caption}</FigureCaption>
        </Figure>
      </Stack>
    </Columns>
  </Section>
);
