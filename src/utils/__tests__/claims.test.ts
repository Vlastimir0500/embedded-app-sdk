/** @jest-environment node */
import {patchUrlMappings} from '../patchUrlMappings';
it('signal', async () => {
  const native = jest.fn().mockResolvedValue('r');
  const window = {fetch: native, location: {protocol: 'https:', host: 'app.discordsays.com'}};
  (globalThis as any).window = window;
  patchUrlMappings([{prefix: '/api', target: 'example.com'}], {patchWebSocket: false, patchXhr: false});
  const c = new AbortController();
  await (window.fetch as any)(new Request('https://example.com/foo'), {signal: c.signal});
  c.abort();
  expect(`aborted=${native.mock.calls[0][0].signal.aborted}`).toBe('RESULT');
});
