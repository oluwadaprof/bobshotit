import { Box, Heading } from '../../../design-system';
import { useOccasionTheme } from '../../../hooks/use-occasion-theme';
import { useOccasionStore } from '../../../stores/use-occasion-store';
import { OccasionField } from '../../booking/components/occasion-field';

import { Controls } from './controls';
import { Foundations } from './foundations';
import { Photography } from './photography';

export const DesignSystem = () => {
  const { occasion, setOccasion } = useOccasionStore();
  useOccasionTheme(occasion);

  return (
    <>
      <Box className="px-gutter pt-8 pb-14">
        <Heading as="h1" size="hero" className="text-[clamp(46px,7vw,104px)]">
          Design system
        </Heading>
        <OccasionField value={occasion} onChange={setOccasion} />
      </Box>
      <Foundations />
      <Controls />
      <Photography />
    </>
  );
};
