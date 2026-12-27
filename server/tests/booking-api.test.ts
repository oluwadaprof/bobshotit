/** @jest-environment node */
import { GET, POST } from '../../api/booking.js';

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

  it('forgives spaces and quotes around the key', async () => {
    process.env.RESEND_API_KEY = ' "re_key" ';
    await post(booking);
    expect(resend.mock.lastCall[1].headers.Authorization).toBe('Bearer re_key');
  });

  it('tells whether the key is there without showing it', async () => {
    expect(await GET().json()).toEqual({ emailReady: true });
    process.env.RESEND_API_KEY = '';
    expect(await GET().json()).toEqual({ emailReady: false });
  });

  it('says so when the email could not go out', async () => {
    resend.mockResolvedValue(new Response('no', { status: 403 }));
    expect((await post(booking)).status).toBe(502);

    delete process.env.RESEND_API_KEY;
    expect((await post(booking)).status).toBe(503);
  });

  it.each([
    [401, 'API key is invalid', 'key-rejected'],
    [400, 'API key is invalid', 'key-rejected'],
    [
      403,
      'You can only send testing emails to your own email address (owner@example.com). ' +
        'To send emails to other recipients, please verify a domain at resend.com/domains',
      'recipient-not-allowed',
    ],
    [403, 'The example.com domain is not verified', 'sender-not-verified'],
    [429, 'You have reached your daily email sending quota', 'resend-refused'],
  ])('explains a %i from Resend without repeating its message', async (status, message, reason) => {
    resend.mockResolvedValue(Response.json({ message }, { status }));
    const response = await post(booking);

    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({ error: 'Not sent', reason });
  });

  it('says when Resend cannot be reached or the key is missing', async () => {
    resend.mockRejectedValue(new TypeError('fetch failed'));
    const unreachable = await post(booking);
    expect(unreachable.status).toBe(502);
    expect(await unreachable.json()).toMatchObject({ reason: 'resend-unreachable' });

    delete process.env.RESEND_API_KEY;
    const missing = await post(booking);
    expect(missing.status).toBe(503);
    expect(await missing.json()).toMatchObject({ reason: 'key-missing' });
  });
});
