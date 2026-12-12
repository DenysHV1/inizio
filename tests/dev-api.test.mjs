import test from 'node:test';
import assert from 'node:assert/strict';
import { devApiPlugin } from '../scripts/dev-api.mjs';
import { searchGoogle } from '../server/search.mjs';
const setup = (options) => {
  let middleware;
  devApiPlugin(options).configureServer({
    middlewares: {
      use: (value) => {
        middleware = value;
      },
    },
  });
  return async (url) => {
    let status,
      body,
      next = false;
    const headers = {};
    await middleware(
      { url, method: 'GET', socket: { remoteAddress: '127.0.0.1' } },
      {
        setHeader: (key, value) => {
          headers[key] = value;
        },
        writeHead: (value, extra) => {
          status = value;
          Object.assign(headers, extra);
        },
        end: (value) => {
          body = JSON.parse(value);
        },
      },
      () => {
        next = true;
      },
    );
    return { status, body, headers, next };
  };
};
test('dev mode serves real API routes in the Vite process without a proxy or second terminal', async () => {
  const request = setup({
    search: async (query) => ({ query, page: 1, results: [] }),
  });
  assert.deepEqual((await request('/api/health')).body, { status: 'ok' });
  const result = await request('/api/search?q=React');
  assert.equal(result.status, 200);
  assert.deepEqual(result.body, { query: 'React', page: 1, results: [] });
  assert.equal(
    result.headers['Content-Type'],
    'application/json; charset=utf-8',
  );
  assert.equal((await request('/src/main.tsx')).next, true);
  assert.equal((await request('/apiary')).next, true);
});
test('dev mode without a key returns a JSON 503 instead of an empty proxy failure', async () => {
  const request = setup({
    search: (query) => searchGoogle(query, { apiKey: '' }),
  });
  const response = await request('/api/search?q=Something');
  assert.equal(response.status, 503);
  assert.deepEqual(response.body, {
    error: 'Search is not configured. The server needs a SerpApi API key.',
  });
  assert.equal(response.next, false);
});
