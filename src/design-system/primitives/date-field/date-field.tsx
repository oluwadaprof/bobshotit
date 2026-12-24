import * as React from 'react';

import { cn } from '../../utils';
import { fieldClass } from '../input';
import { Popover, PopoverContent, PopoverTrigger } from '../popover';
import { Shape } from '../shape';
import { Span } from '../text';

import { Calendar } from './calendar';
import { formatLongDate, toIsoDate } from './calendar-dates';

export interface DateFieldProps {
  /** Selected day as `YYYY-MM-DD`, or empty. */
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  /** Earliest day that can be chosen; today unless given. */
  min?: string;
  id?: string;
  className?: string;
  'aria-invalid'?: boolean;
  'aria-describedby'?: string;
}

export const DateField = React.forwardRef<HTMLButtonElement, DateFieldProps>(
  (
    {
      value,
      onChange,
      onBlur,
      placeholder = 'Choose a day',
      min = toIsoDate(new Date()),
      className,
      ...props
    },
    ref,
  ) => {
    const [open, setOpen] = React.useState(false);

    const handleOpenChange = (next: boolean) => {
      setOpen(next);
      if (!next) onBlur?.();
    };

    const handleSelect = (next: string) => {
      onChange(next);
      setOpen(false);
    };

    return (
      <Popover open={open} onOpenChange={handleOpenChange}>
        <PopoverTrigger asChild>
          <button
            ref={ref}
            type="button"
            className={cn(
              fieldClass,
              'group/date flex h-14 cursor-pointer items-center justify-between gap-3 text-left data-[state=open]:border-b-4',
              className,
            )}
            {...props}
          >
            <Span className={cn('truncate', !value && 'opacity-70')}>
              {formatLongDate(value) || placeholder}
            </Span>
            <Shape className="w-6 bg-ink group-hover/date:bg-accent group-data-[state=open]/date:rotate-45 group-data-[state=open]/date:bg-accent" />
          </button>
        </PopoverTrigger>
        <PopoverContent
          aria-label="Choose a day"
          onOpenAutoFocus={(event) => event.preventDefault()}
        >
          <Calendar value={value} onSelect={handleSelect} min={min} />
        </PopoverContent>
      </Popover>
    );
  },
);
DateField.displayName = 'DateField';
