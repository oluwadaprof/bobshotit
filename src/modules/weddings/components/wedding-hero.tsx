import { OCCASION_DETAILS } from '../../../constants/occasions';
import {
  Box,
  Button,
  Flex,
  Heading,
  LensHero,
  Photo,
  Text,
  type PhotoName,
} from '../../../design-system';
import { BookButton } from '../../layout';
import { WEDDING_ALT } from '../wedding-photos';

const PETAL_CLASS =
  'absolute w-[34vw] aspect-square overflow-hidden clip-shape motion-occasion hover:clip-frame md:w-[min(20vw,300px)]';

const SIDE_PETALS: { photo: PhotoName; alt: string; className: string; focus: string }[] = [
  {
    photo: 'wed-notes',
    alt: WEDDING_ALT.notes,
    className: '-left-[6vw] top-[330px] md:left-[5vw] md:top-[300px]',
    focus: 'object-[56%_50%]',
  },
  {
    photo: 'wed-bride',
    alt: WEDDING_ALT.bride,
    className: '-right-[6vw] top-[300px] md:right-[5vw] md:top-[210px]',
    focus: 'object-[60%_50%]',
  },
];

export const WeddingHero = () => (
  <LensHero
    occasion="weddings"
    spotClassName="top-24 left-[max(12vw,calc(50vw-190px))] w-[min(76vw,380px)] md:top-25 md:left-[calc(50vw-min(18vw,250px))] md:w-[min(36vw,500px)]"
    className="flex min-h-[calc(min(76vw,380px)+560px)] flex-col md:min-h-[calc(min(36vw,500px)+510px)]"
  >
    {SIDE_PETALS.map(({ photo, alt, className, focus }) => (
      <Box key={photo} className={`${PETAL_CLASS} ${className}`}>
        <Photo
          eager
          name={photo}
          alt={alt}
          sizes="(min-width: 768px) 300px, 50vw"
          className={focus}
        />
      </Box>
    ))}
    <Box className="mt-auto px-gutter pb-18 text-center">
      <Heading as="h1" size="hero" className="text-[clamp(52px,11.6vw,178px)] tracking-[-0.035em]">
        Weddings
      </Heading>
      <Text size="lead" className="mx-auto mt-4.5">
        {OCCASION_DETAILS.weddings.line}
      </Text>
      <Flex className="mt-8 flex-wrap justify-center gap-3">
        <BookButton>Book your date</BookButton>
        <Button asChild variant="outline">
          <a href="#walk">Walk through one</a>
        </Button>
      </Flex>
    </Box>
  </LensHero>
);
