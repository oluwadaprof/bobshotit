import { useId } from 'react';

import { OCCASION_DETAILS, OCCASIONS, type Occasion } from '../../../constants/occasions';
import { Box, Choice, ChoiceGroup, Shape, Text } from '../../../design-system';

export interface OccasionFieldProps {
  value: Occasion;
  onChange: (occasion: Occasion) => void;
}

export const OccasionField = ({ value, onChange }: OccasionFieldProps) => {
  const labelId = useId();

  return (
    <Box className="mt-8 md:mt-12">
      <Text id={labelId} className="mb-3 font-[650]">
        What are we shooting?
      </Text>
      <ChoiceGroup
        value={value}
        onValueChange={(next) => onChange(next as Occasion)}
        aria-labelledby={labelId}
        className="max-w-160 grid-cols-2 lg:grid-cols-3"
      >
        {OCCASIONS.map((occasion) => (
          <Choice key={occasion} value={occasion}>
            <OccasionMark occasion={occasion} />
            {OCCASION_DETAILS[occasion].name}
          </Choice>
        ))}
      </ChoiceGroup>
    </Box>
  );
};

const OccasionMark = ({ occasion }: { occasion: Occasion }) => (
  <Shape data-occasion={occasion} className="w-4.5 bg-current" />
);
