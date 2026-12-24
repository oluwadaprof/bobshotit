import { useState } from 'react';

import { Box, Center, cssVars, Photo } from '../../../design-system';

const SIZES = '92vw';

/** Two frames of one moment. The range input covers the photo, so it drags, taps and arrows. */
export const FrameScrubber = () => {
  const [position, setPosition] = useState(50);

  return (
    <Box
      style={cssVars({ '--position': `${position}%` })}
      className="relative aspect-square overflow-hidden focus-within:outline-3 focus-within:outline-offset-4 focus-within:outline-accent md:aspect-[1344/760]"
    >
      <Photo
        name="bf-camera"
        alt="Man in a blue suit, arms folded, looking into the camera"
        sizes={SIZES}
        className="absolute inset-0"
      />
      <Photo
        name="bf-circle"
        alt="The same man a moment later, listening to the person beside him"
        sizes={SIZES}
        className="absolute inset-0 [clip-path:inset(0_0_0_var(--position))]"
      />
      <Box
        aria-hidden="true"
        className="absolute inset-y-0 left-(--position) w-1 -translate-x-1/2 bg-white"
      >
        <Center className="absolute top-1/2 left-1/2 size-14 -translate-1/2 bg-white text-[#10151c]">
          <svg viewBox="0 0 28 16" className="w-7 fill-none stroke-current stroke-[2.5]">
            <path d="M8 2 2 8l6 6M20 2l6 6-6 6" />
          </svg>
        </Center>
      </Box>
      <input
        type="range"
        min={0}
        max={100}
        value={position}
        aria-label="Slide between two frames"
        onChange={(event) => setPosition(Number(event.target.value))}
        className="absolute inset-0 m-0 size-full cursor-ew-resize touch-pan-y opacity-0"
      />
    </Box>
  );
};
