import type { IncomingMessage, ServerResponse } from 'node:http';

import { loadEnv, type Plugin, type ViteDevServer } from 'vite';

const HANDLER = '/api/booking.ts';

const readBody = async (request: IncomingMessage) => {
  const chunks: Buffer[] = [];
  for await (const chunk of request) chunks.push(chunk as Buffer);
  return Buffer.concat(chunks).toString();
};

const handle = async (
  server: ViteDevServer,
  incoming: IncomingMessage,
  outgoing: ServerResponse,
) => {
  const { GET, POST } = await server.ssrLoadModule(HANDLER);
  const { host = 'localhost', origin = '' } = incoming.headers;
  const post = async () =>
    POST(
      new Request(`http://${host}/api/booking`, {
        method: 'POST',
        headers: { host, origin, 'content-type': 'application/json' },
        body: await readBody(incoming),
      }),
    );
  const response: Response = await (incoming.method === 'POST' ? post() : GET());
  outgoing.writeHead(response.status, { 'content-type': 'application/json' });
  outgoing.end(await response.text());
};

/** Brings the keys from .env.local into the server code. */
export const loadBookingEnv = (root: string) => {
  Object.assign(process.env, loadEnv('development', root, ['RESEND_', 'BOOKING_']));
};

/** Runs the Vercel function inside `pnpm dev`, with the keys from .env.local. */
export const devApi = (): Plugin => ({
  name: 'dev-api',
  apply: 'serve',
  configureServer: (server) => {
    loadBookingEnv(server.config.root);
    server.middlewares.use('/api/booking', (incoming, outgoing, next) => {
      handle(server, incoming, outgoing).catch(next);
    });
  },
});
