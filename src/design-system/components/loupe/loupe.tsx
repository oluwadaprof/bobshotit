import type { PointerEvent } from 'react';

import { Box, Photo, type PhotoName } from '../../primitives';
import { cn } from '../../utils';

export interface LoupeProps {
  name: PhotoName;
  alt: string;
  sizes: string;
  /** Sets the height or ratio, and `--loupe`, `--x`, `--y` in cqw and cqh. */
  className?: string;
  /** Filter classes for the photo outside the loupe. */
  dimClassName: string;
}

const followPointer = ({ currentTarget, clientX, clientY }: PointerEvent<HTMLElement>) => {
  const box = currentTarget.getBoundingClientRect();
  currentTarget.style.setProperty('--x', `${clientX - box.left}px`);
  currentTarget.style.setProperty('--y', `${clientY - box.top}px`);
};

/** A muted photo with the real one showing through a silhouette that follows the pointer. */
export const Loupe = ({ name, alt, sizes, className, dimClassName }: LoupeProps) => (
  <Box
    onPointerMove={followPointer}
    onPointerDown={followPointer}
    className={cn(
      'relative w-full overflow-hidden [container-type:size] [--loupe:60cqw] [--x:55cqw] [--y:45cqh] md:[--loupe:32cqw]',
      className,
    )}
  >
    <Photo name={name} alt={alt} sizes={sizes} className={dimClassName} />
    <Box
      aria-hidden="true"
      className="absolute top-0 left-0 size-(--loupe) translate-x-[calc(var(--x)-var(--loupe)/2)] translate-y-[calc(var(--y)-var(--loupe)/2)] overflow-hidden clip-shape"
    >
      <Photo
        name={name}
        alt=""
        sizes={sizes}
        className="absolute top-0 left-0 h-[100cqh] w-[100cqw] max-w-none translate-x-[calc(var(--loupe)/2-var(--x))] translate-y-[calc(var(--loupe)/2-var(--y))]"
      />
    </Box>
  </Box>
);
