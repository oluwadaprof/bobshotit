import { useRef } from 'react';
import type { UseFormReturn } from 'react-hook-form';

import {
  Box,
  Button,
  DateField,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Grid,
  Heading,
  Input,
  Textarea,
} from '../../../design-system';
import type { BookingValues } from '../schema/booking-schema';

import { OccasionField } from './occasion-field';
import { SendFailed } from './send-failed';

export interface BookingFormProps {
  form: UseFormReturn<BookingValues>;
  /** `website` is the hidden field that only bots fill in. */
  onSubmit: (values: BookingValues, website: string) => Promise<void>;
}

const TEXT_FIELDS = [
  { name: 'place', label: 'Place', autoComplete: 'address-level2' },
  { name: 'name', label: 'Your name', autoComplete: 'name' },
  { name: 'reach', label: 'Phone or email', autoComplete: 'tel' },
] as const;

export const BookingForm = ({ form, onSubmit }: BookingFormProps) => {
  const trapRef = useRef<HTMLInputElement>(null);
  const { isSubmitting, errors } = form.formState;
  const send = form.handleSubmit((values) => onSubmit(values, trapRef.current?.value ?? ''));

  return (
    <Form {...form}>
      <form noValidate onSubmit={send}>
        <Heading as="h1" size="hero" className="text-[clamp(46px,7vw,104px)]">
          Book a shoot
        </Heading>
        <FormField
          control={form.control}
          name="occasion"
          render={({ field }) => <OccasionField value={field.value} onChange={field.onChange} />}
        />
        <Grid className="mt-11 gap-x-grid gap-y-8 md:grid-cols-2">
          <FormField
            control={form.control}
            name="date"
            render={({ field: { ref, value, onChange, onBlur } }) => (
              <FormItem>
                <FormLabel>Date</FormLabel>
                <FormControl>
                  <DateField ref={ref} value={value} onChange={onChange} onBlur={onBlur} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {TEXT_FIELDS.map(({ name, label, autoComplete }) => (
            <FormField
              key={name}
              control={form.control}
              name={name}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{label}</FormLabel>
                  <FormControl>
                    <Input autoComplete={autoComplete} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          ))}
          <FormField
            control={form.control}
            name="note"
            render={({ field }) => (
              <FormItem className="md:col-span-2">
                <FormLabel>Anything Bob should know</FormLabel>
                <FormControl>
                  <Textarea {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </Grid>
        <Box aria-hidden="true" className="absolute -left-[9999px]">
          <label htmlFor="website">Leave this empty</label>
          <input ref={trapRef} id="website" name="website" tabIndex={-1} autoComplete="off" />
        </Box>
        {errors.root?.send && <SendFailed values={form.getValues()} />}
        <Button type="submit" aria-disabled={isSubmitting} className="mt-11">
          {isSubmitting ? 'Sending to Bob' : 'Send to Bob'}
        </Button>
      </form>
    </Form>
  );
};
