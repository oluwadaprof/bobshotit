import type { MouseEventHandler, ReactNode } from 'react';

import { OCCASION_DETAILS, type Occasion } from '../../../constants/occasions';
import { Box, Photo, Section } from '../../primitives';
import { cn } from '../../utils';

import { useLens } from './use-lens';

export const LENS_SIZES = '(min-width: 1400px) 640px, (min-width: 768px) 46vw, 90vw';

export interface LensHeroProps {
  occasion: Occasion;
  /** The occasions whose photos the lens needs; just its own unless given. */
  occasions?: readonly Occasion[];
  /** Places and sizes the lens. Keep the hero taller than it, so the form is never cut. */
  spotClassName: string;
  className?: string;
  bpm?: number;
  onClick?: MouseEventHandler<HTMLElement>;
  children: ReactNode;
}

/** The opening of a page: one glass lens that takes the occasion's form around its photo. */
export const LensHero = ({
  occasion,
  occasions = [occasion],
  spotClassName,
  className,
  bpm = 0,
  onClick,
  children,
}: LensHeroProps) => {
  const { canvasRef, spotRef, isFlat, handlePointerMove, handlePointerLeave } = useLens(
    occasion,
    bpm,
  );

  return (
    <Section
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn('relative isolate -mt-header pt-header', className)}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 -z-10 h-[calc(100%+200px)] w-full"
      />
      <Box
        ref={spotRef}
        aria-hidden="true"
        className={cn(
          'absolute -z-20 aspect-square overflow-hidden bg-accent clip-shape motion-occasion',
          !isFlat && 'invisible',
          spotClassName,
        )}
      >
        {occasions.map((name) => (
          <Box
            key={name}
            data-photo={name}
            className={cn('absolute inset-0', name !== occasion && 'opacity-0')}
          >
            <Photo eager name={OCCASION_DETAILS[name].photo} alt="" sizes={LENS_SIZES} />
          </Box>
        ))}
      </Box>
      {children}
    </Section>
  );
};
