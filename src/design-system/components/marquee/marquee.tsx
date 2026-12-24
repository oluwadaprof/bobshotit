import type { ReactNode } from 'react';

import { Box, Flex } from '../../primitives';
import { cn } from '../../utils';

export interface MarqueeProps {
  children: ReactNode;
  className?: string;
  /** Spacing and type for one run of the content. */
  runClassName?: string;
  /** Speed or direction, such as `[animation-duration:40s]`. */
  trackClassName?: string;
}

/** Repeats its content once so the loop has no seam; the copy is hidden from screen readers. */
export const Marquee = ({ children, className, runClassName, trackClassName }: MarqueeProps) => (
  <Box className={cn('group/marquee overflow-hidden', className)}>
    <Flex
      className={cn(
        'w-max animate-run group-hover/marquee:[animation-play-state:paused]',
        trackClassName,
      )}
    >
      <Flex className={cn('shrink-0 items-center', runClassName)}>{children}</Flex>
      <Flex aria-hidden="true" className={cn('shrink-0 items-center', runClassName)}>
        {children}
      </Flex>
    </Flex>
  </Box>
);
