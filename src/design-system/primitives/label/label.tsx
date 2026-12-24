import { Label as LabelPrimitive } from 'radix-ui';
import * as React from 'react';

import { cn } from '../../utils';

export const Label = React.forwardRef<
  HTMLLabelElement,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>
>(({ className, ...props }, ref) => (
  <LabelPrimitive.Root ref={ref} className={cn('font-[650]', className)} {...props} />
));
Label.displayName = 'Label';
