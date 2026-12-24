import { Box, Shape } from '../../primitives';
import { cn } from '../../utils';

import { Tripod } from './tripod';
import { useTripodScroll } from './use-tripod-scroll';

/**
 * The page's scrollbar: a small tripod that floats beside the content and can be dragged. It
 * mirrors the browser's own scrolling, so wheel, keyboard and touch are untouched and assistive
 * technology can ignore it.
 */
export const TripodScrollbar = () => {
  const { tripodRef, isDragging, handlers } = useTripodScroll();

  return (
    <Box
      ref={tripodRef}
      aria-hidden="true"
      data-tripod
      className={cn(
        'group/tripod fixed top-0 right-[max(3px,calc(var(--gutter)-88px))] z-30 hidden w-[clamp(42px,calc(var(--gutter)-24px),64px)] translate-y-(--top) cursor-grab touch-none select-none data-idle:invisible lg:pointer-fine:block',
        isDragging && 'cursor-grabbing',
      )}
      {...handlers}
    >
      <Box className={cn('animate-float', isDragging && '[animation-play-state:paused]')}>
        <Box className="origin-bottom rotate-(--tilt) transition-transform duration-300 ease-out">
          <Tripod />
          <Shape
            className={cn(
              'absolute top-[17.5%] left-1/2 w-[26%] -translate-1/2 group-hover/tripod:scale-120',
              isDragging && 'scale-130',
            )}
          />
        </Box>
      </Box>
    </Box>
  );
};
