/** @jest-environment node */
import { POST } from '../../api/booking.js';

const booking = {
  occasion: 'parties',
  date: '2027-02-14',
  place: 'Ikeja',
  name: 'Ada',
  reach: 'ada@example.com',
  note: '',
  requestId: 'a'.repeat(32),
};

const post = (body: unknown, origin = 'https://bobshotit.vercel.app') =>
  POST(
    new Request('https://bobshotit.vercel.app/api/booking', {
      method: 'POST',
      headers: { origin, host: 'bobshotit.vercel.app' },
      body: JSON.stringify(body),
    }),
  );

describe('POST /api/booking', () => {
  const resend = jest.fn();

  beforeEach(() => {
    resend.mockReset().mockResolvedValue(new Response('{}', { status: 200 }));
    globalThis.fetch = resend;
    process.env.RESEND_API_KEY = 'test';
    jest.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  it('emails Bob and lets him reply to the visitor', async () => {
    expect((await post(booking)).status).toBe(200);

    const [, { headers, body }] = resend.mock.lastCall;
    expect(headers['Idempotency-Key']).toBe(`booking/${booking.requestId}`);
    expect(JSON.parse(body)).toMatchObject({
      to: ['bobolatimothyayomide@gmail.com'],
      reply_to: 'ada@example.com',
    });
  });

  it('refuses other sites and incomplete requests', async () => {
    expect((await post(booking, 'https://elsewhere.example')).status).toBe(403);
    expect((await post({ ...booking, name: '' })).status).toBe(400);
    expect(resend).not.toHaveBeenCalled();
  });

  it('drops bots quietly', async () => {
    expect((await post({ ...booking, website: 'spam' })).status).toBe(200);
    expect(resend).not.toHaveBeenCalled();
  });

  it('says so when the email could not go out', async () => {
    resend.mockResolvedValue(new Response('no', { status: 403 }));
    expect((await post(booking)).status).toBe(502);

    delete process.env.RESEND_API_KEY;
    expect((await post(booking)).status).toBe(503);
  });
});
