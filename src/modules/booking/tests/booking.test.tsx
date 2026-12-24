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
    await userEvent.click(screen.getByRole('button', { name: 'Send to Bob' }));
    expect(await screen.findAllByRole('alert')).toHaveLength(4);
    expect(screen.getByLabelText('Date')).toHaveAttribute('aria-invalid', 'true');
  });

  describe('sending', () => {
    const send = jest.fn();

    const fillAndSend = async () => {
      const user = userEvent.setup();
      render(<Booking />);
      await user.click(screen.getByLabelText('Date'));
      await user.click(screen.getByRole('button', { name: 'Next month' }));
      await user.click(screen.getByRole('button', { name: /^\w+, 15 / }));
      await user.type(screen.getByLabelText('Place'), 'Ikeja');
      await user.type(screen.getByLabelText('Your name'), 'Ada');
      await user.type(screen.getByLabelText('Phone or email'), 'ada@example.com');
      await user.click(screen.getByRole('button', { name: 'Send to Bob' }));
      return user;
    };

    beforeEach(() => {
      send.mockReset();
      Object.assign(globalThis, { fetch: send });
      Object.assign(AbortSignal, { timeout: () => new AbortController().signal });
    });

    it('sends the answers and confirms them', async () => {
      send.mockResolvedValue({ ok: true });
      await fillAndSend();

      expect(await screen.findByRole('heading', { name: 'Bob has it' })).toHaveFocus();
      const [url, { body }] = send.mock.lastCall;
      expect(url).toBe('/api/booking');
      expect(JSON.parse(body)).toMatchObject({ occasion: 'parties', place: 'Ikeja', name: 'Ada' });
    });

    it('keeps the answers and offers other ways when it fails', async () => {
      send.mockResolvedValue({ ok: false, status: 502 });
      const user = await fillAndSend();

      expect(await screen.findByRole('alert')).toHaveTextContent('did not send');
      expect(screen.getByLabelText('Place')).toHaveValue('Ikeja');
      expect(screen.getByRole('link', { name: 'send it from your own email' })).toHaveAttribute(
        'href',
        expect.stringContaining('Ikeja'),
      );

      send.mockResolvedValue({ ok: true });
      await user.click(screen.getByRole('button', { name: 'Send to Bob' }));
      expect(await screen.findByRole('heading', { name: 'Bob has it' })).toBeInTheDocument();
      const ids = send.mock.calls.map(([, { body }]) => JSON.parse(body).requestId);
      expect(ids[0]).toBe(ids[1]);
    });
  });
});
