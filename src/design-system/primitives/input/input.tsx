import * as React from 'react';

import { cn } from '../../utils';

export const fieldClass =
  'w-full rounded-none border-0 border-b-2 border-ink bg-transparent text-[20px] leading-[1.4] font-[450] text-ink placeholder:text-ink/60 focus-visible:border-b-4 focus-visible:outline-0 aria-invalid:border-b-4';

export const Input = React.forwardRef<HTMLInputElement, React.ComponentPropsWithoutRef<'input'>>(
  ({ className, type = 'text', ...props }, ref) => (
    <input ref={ref} type={type} className={cn(fieldClass, 'h-14', className)} {...props} />
  ),
);
Input.displayName = 'Input';
