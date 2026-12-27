import { randomBytes } from 'node:crypto';
import path from 'node:path';

import { createServer } from 'vite';

// Sends Bob one sample booking with the key in .env.local, to prove the email side works.
const root = path.resolve(import.meta.dirname, '..');
const server = await createServer({
  root,
  logLevel: 'error',
  server: { middlewareMode: true, hmr: false, ws: false },
  optimizeDeps: { noDiscovery: true },
});

const sample = {
  occasion: 'birthdays',
  date: '2027-02-14',
  place: 'Lagos',
  name: 'Test booking',
  reach: '08000000000',
  note: 'This is a test from the website. No reply needed.',
  requestId: randomBytes(16).toString('hex'),
};

try {
  const { sendBooking } = await server.ssrLoadModule('/server/booking/send-booking.ts');
  await sendBooking(sample);
  console.log('Sent. Check the inbox, and the spam folder the first time.');
} catch (error) {
  console.error(`Not sent. ${error.message}`);
  process.exitCode = 1;
} finally {
  await server.close();
}
