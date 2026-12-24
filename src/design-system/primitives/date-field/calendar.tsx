import * as React from 'react';

import { cn } from '../../utils';
import { Button } from '../button';
import { Box, HStack } from '../layout';
import { Span } from '../text';

import {
  addMonths,
  formatLongDate,
  isSameMonth,
  MONTHS,
  monthWeeks,
  moveByKey,
  parseIsoDate,
  toIsoDate,
  WEEKDAYS,
} from './calendar-dates';

export interface CalendarProps {
  /** Selected day as `YYYY-MM-DD`, or empty. */
  value: string;
  onSelect: (value: string) => void;
  /** Earliest day that can be chosen, as `YYYY-MM-DD`. */
  min: string;
}

const laterOf = (date: Date, min: string) => {
  const earliest = parseIsoDate(min);
  return earliest && date < earliest ? earliest : date;
};

const Chevron = ({ direction }: { direction: 'back' | 'forward' }) => (
  <svg viewBox="0 0 16 16" className="size-4 fill-none stroke-current stroke-[2.5]" aria-hidden>
    <path d={direction === 'back' ? 'M10.5 2.5 5 8l5.5 5.5' : 'M5.5 2.5 11 8l-5.5 5.5'} />
  </svg>
);

interface DayCellProps {
  day: Date;
  isSelected: boolean;
  isFocusTarget: boolean;
  isOutside: boolean;
  isDisabled: boolean;
  isToday: boolean;
  onSelect: (value: string) => void;
}

const DayCell = ({
  day,
  isSelected,
  isFocusTarget,
  isOutside,
  isDisabled,
  isToday,
  onSelect,
}: DayCellProps) => {
  const iso = toIsoDate(day);

  return (
    <td aria-selected={isSelected} className="p-0">
      <button
        type="button"
        data-day={iso}
        tabIndex={isFocusTarget ? 0 : -1}
        disabled={isDisabled}
        aria-label={formatLongDate(iso)}
        aria-current={isToday ? 'date' : undefined}
        onClick={() => onSelect(iso)}
        className={cn(
          'group/day relative isolate grid size-11 cursor-pointer place-items-center text-body leading-none font-[550] tabular-nums focus-visible:outline-offset-[-2px] disabled:cursor-not-allowed disabled:line-through disabled:opacity-35',
          isOutside && 'font-normal',
          isSelected && 'font-extrabold text-ground',
        )}
      >
        <Span
          aria-hidden="true"
          className={cn(
            'absolute inset-0 -z-10 scale-0 bg-ink clip-shape motion-occasion',
            isSelected && 'scale-105',
            !isSelected && !isDisabled && 'bg-support group-hover/day:scale-100',
          )}
        />
        {day.getDate()}
        {isToday && (
          <Span aria-hidden="true" className="absolute bottom-1.5 h-0.5 w-4 bg-current" />
        )}
      </button>
    </td>
  );
};

/** A month grid with the usual keys: arrows, Home and End, Page Up and Page Down. */
export const Calendar = ({ value, onSelect, min }: CalendarProps) => {
  const gridRef = React.useRef<HTMLTableElement>(null);
  const shouldFocus = React.useRef(true);
  const [active, setActive] = React.useState(() => laterOf(parseIsoDate(value) ?? new Date(), min));

  const activeIso = toIsoDate(active);
  const today = toIsoDate(new Date());
  const canGoBack = toIsoDate(new Date(active.getFullYear(), active.getMonth(), 0)) >= min;
  const title = `${MONTHS[active.getMonth()]} ${active.getFullYear()}`;

  React.useEffect(() => {
    if (!shouldFocus.current) return;
    shouldFocus.current = false;
    gridRef.current?.querySelector<HTMLElement>(`[data-day="${activeIso}"]`)?.focus();
  }, [activeIso]);

  const showMonth = (months: number) => setActive((day) => laterOf(addMonths(day, months), min));

  const handleKeyDown = (event: React.KeyboardEvent) => {
    const next = moveByKey(active, event.key);
    if (!next) return;
    event.preventDefault();
    shouldFocus.current = true;
    setActive(laterOf(next, min));
  };

  return (
    <Box>
      <HStack className="mb-3 justify-between">
        <Button
          size="icon"
          variant="plain"
          aria-label="Previous month"
          disabled={!canGoBack}
          onClick={() => showMonth(-1)}
        >
          <Chevron direction="back" />
        </Button>
        <Span aria-live="polite" className="voice text-subtitle leading-none">
          {title}
        </Span>
        <Button size="icon" variant="plain" aria-label="Next month" onClick={() => showMonth(1)}>
          <Chevron direction="forward" />
        </Button>
      </HStack>

      {/* The keys are handled once here for the focusable days inside. */}
      <table ref={gridRef} role="grid" aria-label={title} onKeyDown={handleKeyDown}>
        <thead>
          <tr>
            {WEEKDAYS.map((weekday) => (
              <th key={weekday} scope="col" className="pb-1 text-[14px] font-[550]">
                {weekday}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {monthWeeks(active).map((week) => (
            <tr key={toIsoDate(week[0])}>
              {week.map((day) => {
                const iso = toIsoDate(day);
                return (
                  <DayCell
                    key={iso}
                    day={day}
                    isSelected={iso === value}
                    isFocusTarget={iso === activeIso}
                    isOutside={!isSameMonth(day, active)}
                    isDisabled={iso < min}
                    isToday={iso === today}
                    onSelect={onSelect}
                  />
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </Box>
  );
};
