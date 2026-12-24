import { Main } from '../../design-system';
import { useDocumentTitle } from '../../hooks/use-document-title';
import { Booking } from '../../modules/booking';

export const BookingPage = () => {
  useDocumentTitle('Book a shoot');

  return (
    <Main id="content" className="overflow-x-clip">
      <Booking />
    </Main>
  );
};
