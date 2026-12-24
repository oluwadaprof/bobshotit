import * as React from 'react';

import { cn } from '../../utils';

/** The occasion's silhouette, filled with its accent colour. Always decorative. */
export const Shape = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(
  ({ className, ...props }, ref) => (
    <i
      ref={ref}
      aria-hidden="true"
      className={cn('block aspect-square shrink-0 bg-accent clip-shape motion-occasion', className)}
      {...props}
    />
  ),
);
Shape.displayName = 'Shape';
