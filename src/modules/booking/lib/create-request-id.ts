/** Names one booking, so pressing send twice still brings Bob a single email. */
export const createRequestId = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) =>
    byte.toString(16).padStart(2, '0'),
  ).join('');
