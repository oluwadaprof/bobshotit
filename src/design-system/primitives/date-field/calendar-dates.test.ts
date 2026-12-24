import {
  addMonths,
  formatLongDate,
  monthWeeks,
  moveByKey,
  parseIsoDate,
  toIsoDate,
} from './calendar-dates';

describe('calendar dates', () => {
  it('reads and writes the same local day', () => {
    expect(toIsoDate(parseIsoDate('2027-02-14') as Date)).toBe('2027-02-14');
  });

  it('refuses a day that does not exist', () => {
    expect(parseIsoDate('2027-02-30')).toBeNull();
    expect(parseIsoDate('14/02/2027')).toBeNull();
  });

  it('keeps to the last day when the next month is shorter', () => {
    expect(toIsoDate(addMonths(new Date(2027, 0, 31), 1))).toBe('2027-02-28');
  });

  it('covers the month in whole weeks', () => {
    const weeks = monthWeeks(new Date(2027, 1, 14));
    expect(weeks.every((week) => week.length === 7)).toBe(true);
    expect(toIsoDate(weeks[0][0])).toBe('2027-01-31');
    expect(toIsoDate(weeks.flat().at(-1) as Date)).toBe('2027-03-06');
  });

  it.each([
    ['ArrowLeft', '2027-02-09'],
    ['ArrowDown', '2027-02-17'],
    ['Home', '2027-02-07'],
    ['End', '2027-02-13'],
    ['PageDown', '2027-03-10'],
  ])('moves with %s', (key, expected) => {
    expect(toIsoDate(moveByKey(new Date(2027, 1, 10), key) as Date)).toBe(expected);
  });

  it('spells the day out', () => {
    expect(formatLongDate('2027-02-14')).toBe('Sunday, 14 February 2027');
    expect(formatLongDate('')).toBe('');
  });
});
