import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';

import { Box, Columns } from '../../../design-system';
import { useOccasionTheme } from '../../../hooks/use-occasion-theme';
import { useOccasionStore } from '../../../stores/use-occasion-store';
import { bookingSchema, type BookingValues } from '../schema/booking-schema';

import { BookingAside } from './booking-aside';
import { BookingForm } from './booking-form';
import { BookingReady } from './booking-ready';

export const Booking = () => {
  const { occasion: startingOccasion, setOccasion } = useOccasionStore();
  const [request, setRequest] = useState<BookingValues | null>(null);
  const form = useForm<BookingValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      occasion: startingOccasion,
      date: '',
      place: '',
      name: '',
      reach: '',
      note: '',
    },
  });
  const occasion = useWatch({ control: form.control, name: 'occasion' });

  useOccasionTheme(occasion);
  useEffect(() => setOccasion(occasion), [occasion, setOccasion]);

  return (
    <Columns className="items-start gap-y-14 px-gutter pt-6 pb-18 md:pt-12 md:pb-30">
      <Box className="md:col-span-7">
        {request ? (
          <BookingReady request={request} onEdit={() => setRequest(null)} />
        ) : (
          <BookingForm form={form} onSubmit={setRequest} />
        )}
      </Box>
      <BookingAside occasion={occasion} />
    </Columns>
  );
};
