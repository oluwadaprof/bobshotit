import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useRef, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';

import { Box, Columns } from '../../../design-system';
import { useOccasionTheme } from '../../../hooks/use-occasion-theme';
import { useOccasionStore } from '../../../stores/use-occasion-store';
import { createRequestId } from '../lib/create-request-id';
import { sendBooking } from '../lib/send-booking';
import { bookingSchema, type BookingValues } from '../schema/booking-schema';

import { BookingAside } from './booking-aside';
import { BookingForm } from './booking-form';
import { BookingSent } from './booking-sent';

export const Booking = () => {
  const { occasion: startingOccasion, setOccasion } = useOccasionStore();
  const [request, setRequest] = useState<BookingValues | null>(null);
  const requestId = useRef(createRequestId());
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

  const handleSubmit = async (values: BookingValues, website: string) => {
    try {
      await sendBooking({ ...values, website, requestId: requestId.current });
      setRequest(values);
    } catch {
      form.setError('root.send', { message: 'Your request did not send.' });
    }
  };

  const handleRestart = () => {
    requestId.current = createRequestId();
    form.reset({ ...form.getValues(), date: '', note: '' });
    setRequest(null);
  };

  return (
    <Columns className="items-start gap-y-14 px-gutter pt-6 pb-18 md:pt-12 md:pb-30">
      <Box className="md:col-span-7">
        {request ? (
          <BookingSent request={request} onRestart={handleRestart} />
        ) : (
          <BookingForm form={form} onSubmit={handleSubmit} />
        )}
      </Box>
      <BookingAside occasion={occasion} />
    </Columns>
  );
};
