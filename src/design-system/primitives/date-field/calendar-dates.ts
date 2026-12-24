export const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

export const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

const DAYS_IN_WEEK = 7;

const pad = (value: number) => String(value).padStart(2, '0');

/** `YYYY-MM-DD` in local time, so a day never shifts with the time zone. */
export const toIsoDate = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const parseIsoDate = (value: string) => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const [year, month, day] = match.slice(1).map(Number);
  const date = new Date(year, month - 1, day);
  return date.getMonth() === month - 1 ? date : null;
};

export const addDays = (date: Date, days: number) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);

/** Moves by whole months and keeps the day, or the month's last day when it is shorter. */
export const addMonths = (date: Date, months: number) => {
  const lastDay = new Date(date.getFullYear(), date.getMonth() + months + 1, 0).getDate();
  return new Date(date.getFullYear(), date.getMonth() + months, Math.min(date.getDate(), lastDay));
};

export const monthWeeks = (month: Date) => {
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const dayCount = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const weekCount = Math.ceil((first.getDay() + dayCount) / DAYS_IN_WEEK);
  const start = addDays(first, -first.getDay());

  return Array.from({ length: weekCount }, (_week, week) =>
    Array.from({ length: DAYS_IN_WEEK }, (_day, day) => addDays(start, week * DAYS_IN_WEEK + day)),
  );
};

export const isSameMonth = (one: Date, other: Date) =>
  one.getFullYear() === other.getFullYear() && one.getMonth() === other.getMonth();

export const formatLongDate = (value: string) => {
  const date = parseIsoDate(value);
  if (!date) return '';
  const weekday = date.toLocaleDateString('en-GB', { weekday: 'long' });
  return `${weekday}, ${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
};

const KEY_MOVES: Record<string, (date: Date) => Date> = {
  ArrowLeft: (date) => addDays(date, -1),
  ArrowRight: (date) => addDays(date, 1),
  ArrowUp: (date) => addDays(date, -DAYS_IN_WEEK),
  ArrowDown: (date) => addDays(date, DAYS_IN_WEEK),
  Home: (date) => addDays(date, -date.getDay()),
  End: (date) => addDays(date, DAYS_IN_WEEK - 1 - date.getDay()),
  PageUp: (date) => addMonths(date, -1),
  PageDown: (date) => addMonths(date, 1),
};

export const moveByKey = (date: Date, key: string) => KEY_MOVES[key]?.(date) ?? null;
