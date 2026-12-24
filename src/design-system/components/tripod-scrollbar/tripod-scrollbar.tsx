import { Box, Shape } from '../../primitives';
import { cn } from '../../utils';

import { tripodLegs } from './tripod-geometry';
import { useTripodScroll } from './use-tripod-scroll';

const CASING = 3;
const SECTIONS = tripodLegs(0, 0).sections;

const Legs = () => (
  <svg className="pointer-events-none absolute inset-0 size-full fill-none [stroke-linecap:round]">
    <g className="stroke-ground">
      {SECTIONS.map(({ width }, index) => (
        <path key={width} data-leg={index} strokeWidth={width + CASING} />
      ))}
      <path data-brace strokeWidth={1.5 + CASING} />
    </g>
    <g className="stroke-ink">
      <path data-brace strokeWidth={1.5} />
      {SECTIONS.map(({ width }, index) => (
        <path key={width} data-leg={index} strokeWidth={width} />
      ))}
    </g>
    <path data-clamps strokeWidth={5} className="stroke-accent [stroke-linecap:butt]" />
  </svg>
);

const Camera = () => (
  <svg viewBox="0 0 44 34" className="absolute inset-0 size-full overflow-visible">
    <path
      d="M5 7h8l2.5-4h13L31 7h8a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2H27v3h3v5H14v-5h3v-3H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"
      className="fill-ink stroke-ground stroke-[1.5]"
    />
  </svg>
);

/**
 * The page's scrollbar: drag the camera and the legs follow. It mirrors the browser's own
 * scrolling, so wheel, keyboard and touch are untouched and assistive technology can ignore it.
 */
export const TripodScrollbar = () => {
  const { stripRef, cameraRef, isDragging, stepTowards, cameraHandlers } = useTripodScroll();

  return (
    <Box
      ref={stripRef}
      aria-hidden="true"
      data-tripod
      onPointerDown={stepTowards}
      className="fixed inset-y-0 right-0.5 z-30 hidden w-11 touch-none select-none data-idle:invisible lg:pointer-fine:block"
    >
      <Legs />
      <Box
        ref={cameraRef}
        className={cn(
          'group/camera absolute inset-x-0 top-(--camera) h-8.5 cursor-grab',
          isDragging && 'cursor-grabbing',
        )}
        {...cameraHandlers}
      >
        <Box className="absolute inset-0 origin-bottom rotate-(--tilt) transition-transform duration-200 ease-out">
          <Camera />
          <Shape
            className={cn(
              'absolute top-2 left-1/2 w-4 -translate-x-1/2 group-hover/camera:scale-125',
              isDragging && 'scale-140',
            )}
          />
        </Box>
      </Box>
    </Box>
  );
};
