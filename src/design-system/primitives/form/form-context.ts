import * as React from 'react';
import { useFormContext } from 'react-hook-form';

export const FormFieldContext = React.createContext<{ name: string } | null>(null);
export const FormItemContext = React.createContext<{ id: string } | null>(null);

export const useFormField = () => {
  const field = React.useContext(FormFieldContext);
  const item = React.useContext(FormItemContext);
  const { getFieldState, formState } = useFormContext();

  if (!field || !item) {
    throw new Error('useFormField must be used within <FormField> and <FormItem>');
  }

  return {
    controlId: `${item.id}-control`,
    messageId: `${item.id}-message`,
    ...getFieldState(field.name, formState),
  };
};
