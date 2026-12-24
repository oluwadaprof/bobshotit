import { useState } from 'react';

import { Box, Button, cn, Photo } from '../../../design-system';
import { STUDIO_LIGHTS } from '../official-photos';

/** Swaps one studio light for the other with a hard, straight wipe. */
export const LightSwitch = () => {
  const [current, setCurrent] = useState(0);
  const other = STUDIO_LIGHTS[1 - current];

  return (
    <Box className="relative aspect-[5/7] overflow-hidden bg-night">
      {STUDIO_LIGHTS.map(({ photo, alt }, index) => (
        <Box
          key={photo}
          aria-hidden={index !== current}
          className={cn(
            'absolute inset-0 [clip-path:inset(100%_0_0_0)] motion-occasion duration-600',
            index === current && 'z-10 [clip-path:inset(0)]',
          )}
        >
          <Photo name={photo} alt={alt} sizes="(min-width: 768px) 50vw, 92vw" />
        </Box>
      ))}
      <Button
        className="absolute bottom-5 left-5 z-20 bg-white text-[#10151c]"
        onClick={() => setCurrent(1 - current)}
      >
        Switch to {other.name.toLowerCase()}
      </Button>
    </Box>
  );
};
