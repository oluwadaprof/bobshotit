import * as React from 'react';

import { PHOTO_MANIFEST } from '../../../constants/photo-manifest';
import { cn } from '../../utils';

import { fallbackSource, photoSources, type PhotoName } from './photo-sources';

export interface PhotoProps {
  name: PhotoName;
  /** Pass an empty string when the photo repeats one that is already described. */
  alt: string;
  sizes: string;
  className?: string;
  /** The preloader waits for eager photos; the rest load as they come near. */
  eager?: boolean;
}

export const Photo = React.forwardRef<HTMLImageElement, PhotoProps>(
  ({ name, alt, sizes, className, eager = false }, ref) => {
    const { width, height } = PHOTO_MANIFEST[name];

    return (
      <picture className="contents">
        {photoSources(name).map(({ type, srcSet }) => (
          <source key={type} type={type} srcSet={srcSet} sizes={sizes} />
        ))}
        <img
          ref={ref}
          src={fallbackSource(name)}
          alt={alt}
          width={width}
          height={height}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          draggable={false}
          className={cn('block size-full object-cover', className)}
        />
      </picture>
    );
  },
);
Photo.displayName = 'Photo';
