import test from 'node:test';
import assert from 'node:assert/strict';
import { searchGoogle } from '../search.mjs';
import { normalizeResults, validateQuery } from '../lib/search-results.mjs';
import { createApp } from '../index.mjs';
const payload = {
  search_metadata: { status: 'Success' },
  ads: [{ title: 'Advertisement', link: 'https://ad.test' }],
  organic_results: [
    {
      position: 1,
      title: 'React',
      link: 'https://react.dev/',
      snippet: 'Documentation',
    },
    { position: 2, title: 'Unsafe', link: 'javascript:alert(1)' },
    { position: 3, title: 'Node', link: 'https://nodejs.org/' },
  ],
};
test('exact organic output excludes ads, unsafe links and provider metadata', () => {
  assert.deepEqual(normalizeResults(payload), [
    {
      position: 1,
      title: 'React',
      url: 'https://react.dev/',
      snippet: 'Documentation',
    },
    { position: 3, title: 'Node', url: 'https://nodejs.org/', snippet: '' },
  ]);
});
test('empty results are valid; malformed/provider errors are rejected', () => {
  assert.deepEqual(normalizeResults({ organic_results: [] }), []);
  assert.deepEqual(
    normalizeResults({
      search_information: { organic_results_state: 'Fully empty' },
    }),
    [],
  );
  for (const value of [
    null,
    {},
    { error: 'secret detail' },
    { organic_results: {} },
  ])
    assert.throws(() => normalizeResults(value));
});
test('query validation trims Unicode and rejects empty/long values', () => {
  assert.equal(validateQuery('  Praha čaj  '), 'Praha čaj');
  for (const value of ['', '  ', 'a'.repeat(201), null])
    assert.throws(() => validateQuery(value));
});
test('provider request uses Google first page and exports no secret or ads', async () => {
  const result = await searchGoogle(' React ', {
    apiKey: 'test-secret',
    fetchImpl: async (url) => {
      assert.equal(url.origin, 'https://serpapi.com');
      assert.equal(url.searchParams.get('start'), '0');
      assert.equal(url.searchParams.get('engine'), 'google');
      assert.equal(url.searchParams.get('q'), 'React');
      assert.equal(url.searchParams.has('num'), false);
      return { ok: true, json: async () => payload };
    },
  });
  assert.equal(result.query, 'React');
  assert.equal(result.page, 1);
  assert.deepEqual(result.results, normalizeResults(payload));
  assert.ok(!JSON.stringify(result).includes('test-secret'));
  assert.deepEqual(JSON.parse(JSON.stringify(result)), result);
});
test('missing key, timeout, HTTP error and invalid JSON are handled safely', async () => {
  await assert.rejects(searchGoogle('x', { apiKey: '' }), { status: 503 });
  await assert.rejects(
    searchGoogle('x', {
      apiKey: 'secret',
      fetchImpl: async () => {
        throw Error('secret');
      },
    }),
    { status: 504 },
  );
  await assert.rejects(
    searchGoogle('x', {
      apiKey: 'secret',
      fetchImpl: async () => ({ ok: false }),
    }),
    { status: 502 },
  );
  await assert.rejects(
    searchGoogle('x', {
      apiKey: 'secret',
      fetchImpl: async () => ({
        ok: true,
        json: async () => {
          throw Error('secret');
        },
      }),
    }),
    { status: 502 },
  );
});
test('HTTP API: JSON, validation, methods, unknown routes, throttling and secret-safe errors', async (t) => {
  const server = createApp({
    rateLimit: 5,
    search: async (q) => {
      validateQuery(q);
      if (q === 'fail') throw Error('private-key');
      return { query: q, results: normalizeResults(payload) };
    },
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(
    () =>
      new Promise((resolve) => {
        server.close(resolve);
        server.closeAllConnections();
      }),
  );
  const base = `http://127.0.0.1:${server.address().port}`;
  const good = await fetch(`${base}/api/search?q=React`);
  assert.equal(good.status, 200);
  assert.deepEqual((await good.json()).results, normalizeResults(payload));
  assert.equal((await fetch(`${base}/api/search?q=`)).status, 400);
  assert.equal((await fetch(`${base}/api/search?q=a&q=b`)).status, 400);
  assert.equal(
    (await fetch(`${base}/api/search`, { method: 'POST' })).status,
    405,
  );
  assert.equal((await fetch(`${base}/api/missing`)).status, 404);
  const failed = await fetch(`${base}/api/search?q=fail`);
  assert.equal(failed.status, 500);
  assert.ok(!(await failed.text()).includes('private-key'));
  await fetch(`${base}/api/search?q=x`);
  assert.equal((await fetch(`${base}/api/search?q=x`)).status, 429);
  assert.equal((await fetch(`${base}/api/health`)).status, 200);
});

test('malformed provider empty-state metadata produces a controlled 502', async () => {
  for (const payload of [
    42,
    [],
    { search_information: { organic_results_state: 42 } },
    { search_information: { organic_results_state: {} } },
  ]) {
    assert.throws(() => normalizeResults(payload), { status: 502 });
    await assert.rejects(
      searchGoogle('x', {
        apiKey: 'fixture-key',
        fetchImpl: async () => ({ ok: true, json: async () => payload }),
      }),
      { status: 502 },
    );
  }
});
