import type { CSSProperties } from 'react';

type CssVars = Record<`--${string}`, string | number>;

/** Types a set of custom properties for `style`, the only inline styling the site uses. */
export const cssVars = (vars: CssVars): CSSProperties => vars as CSSProperties;
