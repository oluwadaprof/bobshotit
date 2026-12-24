import { Photo, photoRatio, Span, type PhotoName } from '../../primitives';
import { cn, cssVars } from '../../utils';

export interface PhotoFrameProps {
  name: PhotoName;
  alt: string;
  sizes: string;
  /** Width over height; the photo's own shape unless given. */
  ratio?: number;
  className?: string;
  photoClassName?: string;
  eager?: boolean;
}

/** A straight frame that takes the occasion's silhouette when its `group/frame` is hovered. */
export const PhotoFrame = ({
  name,
  alt,
  sizes,
  ratio = photoRatio(name),
  className,
  photoClassName,
  eager,
}: PhotoFrameProps) => (
  <Span
    style={cssVars({ '--ratio': ratio })}
    className={cn(
      'block aspect-(--ratio) overflow-hidden clip-frame motion-occasion group-hover/frame:clip-shape group-focus-visible/frame:clip-shape',
      className,
    )}
  >
    <Photo
      name={name}
      alt={alt}
      sizes={sizes}
      eager={eager}
      className={cn('motion-occasion group-hover/frame:scale-106', photoClassName)}
    />
  </Span>
);
