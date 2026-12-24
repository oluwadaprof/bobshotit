import { useEffect } from 'react';

const SITE_NAME = 'Bob Shotit';

export const useDocumentTitle = (title: string) => {
  useEffect(() => {
    document.title = `${title} | ${SITE_NAME}`;
  }, [title]);
};
