import { useEffect } from 'react';

import { Box, Center, cn, Logo, Shape, Span } from '../../../design-system';
import { usePreloader } from '../hooks/use-preloader';

/** Bob's signature writes itself while the first photos load, then the page opens from its dot. */
export const Preloader = () => {
  const { phase, signatureRef } = usePreloader();
  const isOpening = phase === 'opening';
  const isDone = phase === 'done';

  useEffect(() => {
    document.documentElement.classList.toggle('overflow-hidden', !isDone);
  }, [isDone]);

  if (isDone) return null;

  return (
    <Center
      role="status"
      className={cn(
        'fixed inset-0 z-50 overflow-hidden bg-night text-paper',
        isOpening && 'opacity-0 transition-opacity delay-400 duration-250',
      )}
    >
      <Span className="sr-only">Loading Bob Shotit</Span>
      <Box className="relative w-[min(70vw,480px)] [&_.pen-dot]:fill-accent">
        <Logo ref={signatureRef} aria-hidden="true" className="[--pen:0]" />
        <Shape
          className={cn(
            'absolute top-[57.4%] left-[72.5%] w-[300vmax] -translate-1/2 scale-0 rotate-0 bg-ground duration-500 ease-in',
            isOpening && 'scale-100 rotate-30',
          )}
        />
      </Box>
    </Center>
  );
};
