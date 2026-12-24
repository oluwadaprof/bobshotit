import { Slot } from 'radix-ui';
import * as React from 'react';
import {
  Controller,
  FormProvider,
  type ControllerProps,
  type FieldPath,
  type FieldValues,
} from 'react-hook-form';

import { cn } from '../../utils';
import { Label } from '../label';
import { Stack } from '../layout';
import { Text, type TextProps } from '../text';

import { FormFieldContext, FormItemContext, useFormField } from './form-context';

export const Form = FormProvider;

export const FormField = <Values extends FieldValues, Name extends FieldPath<Values>>(
  props: ControllerProps<Values, Name>,
) => (
  <FormFieldContext.Provider value={{ name: props.name }}>
    <Controller {...props} />
  </FormFieldContext.Provider>
);

export const FormItem = ({ className, ...props }: React.HTMLAttributes<HTMLElement>) => {
  const id = React.useId();

  return (
    <FormItemContext.Provider value={{ id }}>
      <Stack className={cn('gap-1.5', className)} {...props} />
    </FormItemContext.Provider>
  );
};

export const FormLabel = (props: React.ComponentPropsWithoutRef<typeof Label>) => {
  const { controlId } = useFormField();
  return <Label htmlFor={controlId} {...props} />;
};

export const FormControl = (props: React.ComponentPropsWithoutRef<typeof Slot.Root>) => {
  const { controlId, messageId, error } = useFormField();

  return (
    <Slot.Root
      id={controlId}
      aria-invalid={Boolean(error)}
      aria-describedby={error ? messageId : undefined}
      {...props}
    />
  );
};

export const FormMessage = ({ className, ...props }: TextProps) => {
  const { error, messageId } = useFormField();
  if (!error?.message) return null;

  return (
    <Text
      id={messageId}
      role="alert"
      size="note"
      className={cn('font-semibold', className)}
      {...props}
    >
      {error.message}
    </Text>
  );
};
