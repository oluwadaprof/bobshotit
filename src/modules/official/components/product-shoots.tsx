import {
  Box,
  cn,
  Columns,
  Figure,
  Flex,
  Heading,
  Photo,
  Section,
  SectionIntro,
  Text,
} from '../../../design-system';
import { POPCORN_PANELS } from '../official-photos';

const PopcornPanels = () => (
  <Flex className="mt-10 flex-wrap gap-2.5 md:mt-12 md:h-[min(48vw,700px)] md:flex-nowrap md:gap-0">
    {POPCORN_PANELS.map(({ photo, alt, cut, focus }) => (
      <Figure
        key={photo}
        className="aspect-[0.72] min-w-0 flex-[1_1_45%] motion-occasion md:-mr-[4.2vw] md:aspect-auto md:flex-[1_1_0] md:last:mr-0 md:hover:grow-[1.7]"
      >
        <Box className={cn('h-full', cut)}>
          <Photo name={photo} alt={alt} sizes="(min-width: 768px) 40vw, 46vw" className={focus} />
        </Box>
      </Figure>
    ))}
  </Flex>
);

export const ProductShoots = () => (
  <Box id="products">
    <Section className="bg-[#c93a57] px-gutter py-18 text-white [--ink:#fff] md:py-30">
      <SectionIntro title="So Yummy, in four panels">
        Caramel popcorn. Open, pour, catch, laugh.
      </SectionIntro>
      <PopcornPanels />
    </Section>
    <Section className="bg-[#1b3f9c] text-white">
      <Columns className="gap-0">
        <Figure className="md:col-span-7">
          <Photo
            name="studio-pocari"
            alt="Smiling woman in blue lace and a patterned gele under a fringed umbrella, holding out a Pocari Sweat can"
            sizes="(min-width: 768px) 58vw, 100vw"
          />
        </Figure>
        <Box className="grid content-end gap-5 px-gutter py-12 md:col-span-5 md:py-24">
          <Heading as="h2">Pocari Sweat, held out to you</Heading>
          <Text size="lead">
            One can, one umbrella, and the blue on the label picked up in the lace.
          </Text>
        </Box>
      </Columns>
    </Section>
  </Box>
);
