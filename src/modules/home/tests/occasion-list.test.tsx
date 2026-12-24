import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { OccasionList } from '../components/occasion-list';

describe('OccasionList', () => {
  it('marks the current occasion and reports a new one', async () => {
    const onChange = jest.fn();
    render(<OccasionList value="parties" onChange={onChange} />);

    expect(screen.getByRole('button', { name: 'Parties' })).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(screen.getByRole('button', { name: 'Weddings' }));
    expect(onChange).toHaveBeenCalledWith('weddings');
  });
});
