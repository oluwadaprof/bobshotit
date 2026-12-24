import * as React from 'react';

import { cn } from '../../utils';
import { fieldClass } from '../input';

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.ComponentPropsWithoutRef<'textarea'>
>(({ className, rows = 3, ...props }, ref) => (
  <textarea
    ref={ref}
    rows={rows}
    className={cn(fieldClass, 'block min-h-24 resize-y py-3', className)}
    {...props}
  />
));
Textarea.displayName = 'Textarea';
