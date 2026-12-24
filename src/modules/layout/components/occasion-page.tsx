import { useEffect, type ReactNode } from 'react';

import { OCCASION_DETAILS, type Occasion } from '../../../constants/occasions';
import { Main } from '../../../design-system';
import { useDocumentTitle } from '../../../hooks/use-document-title';
import { useOccasionTheme } from '../../../hooks/use-occasion-theme';
import { useOccasionStore } from '../../../stores/use-occasion-store';

import { ContactBand } from './contact-band';
import { NextOccasion } from './next-occasion';

export interface OccasionPageProps {
  occasion: Occasion;
  invitation: string;
  bookingLabel: string;
  children: ReactNode;
}

export const OccasionPage = ({
  occasion,
  invitation,
  bookingLabel,
  children,
}: OccasionPageProps) => {
  const setOccasion = useOccasionStore((state) => state.setOccasion);

  useOccasionTheme(occasion);
  useDocumentTitle(OCCASION_DETAILS[occasion].name);
  useEffect(() => setOccasion(occasion), [occasion, setOccasion]);

  return (
    <Main id="content" className="overflow-x-clip">
      {children}
      <ContactBand title={invitation} bookingLabel={bookingLabel} />
      <NextOccasion after={occasion} />
    </Main>
  );
};
