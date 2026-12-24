import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

import { Box } from '../../../design-system';

/** Browsers read a new title out on a full page load; this does it for in-app navigation. */
export const RouteAnnouncer = () => {
  const { pathname } = useLocation();
  const [firstPath] = useState(pathname);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (pathname !== firstPath || message) setMessage(document.title);
    // The message only changes with the page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <Box aria-live="polite" className="sr-only">
      {message}
    </Box>
  );
};
