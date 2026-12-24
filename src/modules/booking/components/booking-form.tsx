import type { UseFormReturn } from 'react-hook-form';

import {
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

export interface BookingFormProps {
  form: UseFormReturn<BookingValues>;
  onSubmit: (values: BookingValues) => void;
}

const TEXT_FIELDS = [
  { name: 'place', label: 'Place', autoComplete: 'address-level2' },
  { name: 'name', label: 'Your name', autoComplete: 'name' },
  { name: 'reach', label: 'Phone or email', autoComplete: 'tel' },
] as const;

export const BookingForm = ({ form, onSubmit }: BookingFormProps) => (
  <Form {...form}>
    <form noValidate onSubmit={form.handleSubmit(onSubmit)}>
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
      <Button type="submit" className="mt-11">
        Write my request
      </Button>
    </form>
  </Form>
);
