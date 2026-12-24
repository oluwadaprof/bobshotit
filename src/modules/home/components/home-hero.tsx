import { Link } from 'react-router-dom';

import { OCCASION_DETAILS, OCCASIONS, type Occasion } from '../../../constants/occasions';
import { occasionRoute } from '../../../constants/routes';
import { Box, Button, LensHero, Text } from '../../../design-system';

import { OccasionList } from './occasion-list';

export interface HomeHeroProps {
  occasion: Occasion;
  onChoose: (occasion: Occasion) => void;
}

export const HomeHero = ({ occasion, onChoose }: HomeHeroProps) => {
  const { name, line, credit } = OCCASION_DETAILS[occasion];

  return (
    <LensHero
      occasion={occasion}
      occasions={OCCASIONS}
      className="md:min-h-[min(880px,calc(44vw+240px))]"
      spotClassName="top-32 right-[15vw] w-[70vw] max-w-85 max-md:right-[max(15vw,calc(50vw-170px))] md:top-28 md:right-[3vw] md:w-[min(44vw,640px)] md:max-w-none"
    >
      <Box className="px-gutter md:w-[52%] md:pt-9">
        <h1 className="pb-[min(80vw,400px)] text-[clamp(26px,2.4vw,36px)] leading-[1.1] font-[650] tracking-[-0.01em] md:pb-0">
          What are we shooting?
        </h1>
        <OccasionList value={occasion} onChange={onChoose} />
      </Box>
      <Box className="flex flex-col items-start gap-5 px-gutter pt-6 pb-12 md:w-[62%] md:flex-row md:items-center md:gap-8 md:pt-10 md:pb-14">
        <Button asChild className="shrink-0">
          <Link to={occasionRoute(occasion)}>Enter {name.toLowerCase()}</Link>
        </Button>
        <Text className="max-w-[21em]">{line}</Text>
      </Box>
      <Text
        size="note"
        className="absolute right-gutter bottom-15 hidden max-w-[24%] text-right md:block"
      >
        {credit}
      </Text>
    </LensHero>
  );
};
