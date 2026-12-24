import type { FocusEventHandler, MouseEventHandler } from 'react';
import { Link } from 'react-router-dom';

import type { Occasion } from '../../../constants/occasions';
import { Span } from '../../primitives';
import { cn, cssVars } from '../../utils';

import { PhotoFrame, type PhotoFrameProps } from './photo-frame';

export interface PhotoCardProps extends Omit<PhotoFrameProps, 'ratio' | 'eager' | 'className'> {
  to: string;
  title?: string;
  caption?: string;
  occasion?: Occasion;
  ratio: number;
  className?: string;
  frameClassName?: string;
  onMouseEnter?: MouseEventHandler<HTMLAnchorElement>;
  onFocus?: FocusEventHandler<HTMLAnchorElement>;
}

/** A framed photo that links somewhere. `--ratio` also sizes it inside a justified row. */
export const PhotoCard = ({
  to,
  title,
  caption,
  occasion,
  ratio,
  className,
  frameClassName,
  onMouseEnter,
  onFocus,
  ...frame
}: PhotoCardProps) => (
  <Link
    to={to}
    data-occasion={occasion}
    onMouseEnter={onMouseEnter}
    onFocus={onFocus}
    style={cssVars({ '--ratio': ratio })}
    className={cn('group/frame block text-inherit no-underline', className)}
  >
    <PhotoFrame ratio={ratio} className={frameClassName} {...frame} />
    {title && (
      <Span className="mt-3 block text-note">
        <Span className="block font-[650]">{title}</Span>
        {caption}
      </Span>
    )}
  </Link>
);
