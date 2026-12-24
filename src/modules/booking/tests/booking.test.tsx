import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { useOccasionStore } from '../../../stores/use-occasion-store';
import { Booking } from '../components/booking';

jest.mock('../../../design-system/components/film', () => ({ Film: () => null }));

describe('Booking', () => {
  beforeEach(() => useOccasionStore.setState({ occasion: 'parties' }));

  it('starts from the occasion the visitor was looking at', () => {
    render(<Booking />);
    expect(screen.getByRole('radio', { name: 'Parties' })).toBeChecked();
  });

  it('takes on the colours of the chosen occasion', async () => {
    render(<Booking />);
    await userEvent.click(screen.getByRole('radio', { name: 'Raves' }));
    expect(document.documentElement).toHaveAttribute('data-occasion', 'raves');
  });

  it('says what is missing', async () => {
    render(<Booking />);
    await userEvent.click(screen.getByRole('button', { name: 'Write my request' }));
    expect(await screen.findAllByRole('alert')).toHaveLength(4);
    expect(screen.getByLabelText('Date')).toHaveAttribute('aria-invalid', 'true');
  });

  it('prepares the email and keeps the answers when going back', async () => {
    const user = userEvent.setup();
    render(<Booking />);

    await user.click(screen.getByLabelText('Date'));
    await user.click(screen.getByRole('button', { name: 'Next month' }));
    await user.click(screen.getByRole('button', { name: /^\w+, 15 / }));
    await user.type(screen.getByLabelText('Place'), 'Ikeja');
    await user.type(screen.getByLabelText('Your name'), 'Ada');
    await user.type(screen.getByLabelText('Phone or email'), 'ada@example.com');
    await user.click(screen.getByRole('button', { name: 'Write my request' }));

    expect(await screen.findByRole('heading', { name: 'One tap left' })).toHaveFocus();
    expect(screen.getByRole('link', { name: 'Open it in email' })).toHaveAttribute(
      'href',
      expect.stringContaining('Ikeja'),
    );

    await user.click(screen.getByRole('button', { name: 'Change something' }));
    expect(screen.getByLabelText('Place')).toHaveValue('Ikeja');
  });
});
