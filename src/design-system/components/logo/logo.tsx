import * as React from 'react';

import { cn, cssVars } from '../../utils';

import { LOGO_DOT, LOGO_LETTERS, LOGO_VIEW_BOX, type LogoLetters } from './logo-paths';

export type LogoProps = Omit<React.ComponentPropsWithoutRef<'svg'>, 'children' | 'viewBox'>;

const Letters = ({ letters, maskId }: { letters: LogoLetters; maskId: string }) => (
  <>
    <mask id={maskId} maskUnits="userSpaceOnUse" x="-20" y="-20" width="1060" height="630">
      {letters.strokes.map(({ path, from, to }) => (
        <path
          key={path}
          d={path}
          pathLength={1}
          className="pen-stroke"
          style={cssVars({ '--from': from, '--to': to })}
        />
      ))}
    </mask>
    <path d={letters.ink} fillRule="evenodd" className="opacity-20" />
    <path d={letters.ink} fillRule="evenodd" mask={`url(#${maskId})`} />
  </>
);

/**
 * The signature. `--pen` runs from 0 to 1 and writes it stroke by stroke: the preloader drives it
 * with loading progress, and hovering anything in a `group/logo` writes it again.
 */
export const Logo = React.forwardRef<SVGSVGElement, LogoProps>(({ className, ...props }, ref) => {
  const id = React.useId().replace(/:/g, '');

  return (
    <svg
      ref={ref}
      viewBox={LOGO_VIEW_BOX}
      role="img"
      aria-label="Bob Shotit"
      className={cn(
        'block h-auto w-full overflow-visible fill-current group-hover/logo:animate-write group-focus-visible/logo:animate-write',
        className,
      )}
      {...props}
    >
      {LOGO_LETTERS.map((letters) => (
        <Letters key={letters.id} letters={letters} maskId={`${id}-${letters.id}`} />
      ))}
      <rect
        x={LOGO_DOT.x}
        y={LOGO_DOT.y}
        width={LOGO_DOT.size}
        height={LOGO_DOT.size}
        className="pen-dot transition-colors duration-300 group-hover/logo:fill-accent group-focus-visible/logo:fill-accent"
      />
    </svg>
  );
});
Logo.displayName = 'Logo';
