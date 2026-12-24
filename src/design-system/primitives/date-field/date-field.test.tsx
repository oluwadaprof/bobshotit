import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';

import { DateField } from './date-field';

const Harness = ({ start = '2027-02-10' }: { start?: string }) => {
  const [value, setValue] = useState(start);
  return <DateField value={value} onChange={setValue} min="2027-02-05" />;
};

describe('DateField', () => {
  it('chooses a day from the calendar and closes', async () => {
    const user = userEvent.setup();
    render(<Harness />);

    await user.click(screen.getByRole('button', { name: /10 February 2027/ }));
    await user.click(screen.getByRole('button', { name: 'Sunday, 14 February 2027' }));

    expect(screen.queryByRole('grid')).not.toBeInTheDocument();
    expect(screen.getByRole('button')).toHaveTextContent('Sunday, 14 February 2027');
  });

  it('works from the keyboard alone', async () => {
    const user = userEvent.setup();
    render(<Harness />);

    await user.tab();
    await user.keyboard('{Enter}');
    await user.keyboard('{ArrowDown}{ArrowRight}{Enter}');

    expect(screen.getByRole('button')).toHaveTextContent('Thursday, 18 February 2027');
  });

  it('does not offer days before the earliest one', async () => {
    const user = userEvent.setup();
    render(<Harness />);

    await user.click(screen.getByRole('button'));

    expect(screen.getByRole('button', { name: 'Thursday, 4 February 2027' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Previous month' })).toBeDisabled();
  });
});
