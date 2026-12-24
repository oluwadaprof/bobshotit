import { useLayoutEffect } from 'react';

import type { Occasion } from '../constants/occasions';

/** Puts the occasion on <html>, so every token below it, popovers included, follows. */
export const useOccasionTheme = (occasion: Occasion) => {
  useLayoutEffect(() => {
    document.documentElement.dataset.occasion = occasion;
  }, [occasion]);
};
