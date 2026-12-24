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
  if (incoming.method !== 'POST') {
    outgoing.writeHead(405).end();
    return;
  }
  const { POST } = await server.ssrLoadModule(HANDLER);
  const { host = 'localhost', origin = '' } = incoming.headers;
  const request = new Request(`http://${host}/api/booking`, {
    method: 'POST',
    headers: { host, origin, 'content-type': 'application/json' },
    body: await readBody(incoming),
  });
  const response: Response = await POST(request);
  outgoing.writeHead(response.status, { 'content-type': 'application/json' });
  outgoing.end(await response.text());
};

/** Runs the Vercel function inside `pnpm dev`, with the keys from .env.local. */
export const devApi = (): Plugin => ({
  name: 'dev-api',
  apply: 'serve',
  configureServer: (server) => {
    Object.assign(
      process.env,
      loadEnv(server.config.mode, server.config.root, ['RESEND_', 'BOOKING_']),
    );
    server.middlewares.use('/api/booking', (incoming, outgoing, next) => {
      handle(server, incoming, outgoing).catch(next);
    });
  },
});
