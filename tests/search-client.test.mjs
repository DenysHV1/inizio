import test from 'node:test';
import assert from 'node:assert/strict';
import { searchGoogle } from '../src/entities/search/api/search-api.ts';
import { isSearchResponse } from '../src/entities/search/api/search-response.ts';
import {
  parseSearchLocation,
  getSearchHref,
} from '../src/entities/search/model/location.ts';
import { serializeJson } from '../src/shared/lib/json.ts';
import { getHostname, isHttpUrl } from '../src/shared/lib/url.ts';
import { createRateLimiter } from '../server/lib/rate-limit.mjs';

const result = {
  query: 'Praha čaj',
  page: 2,
  provider: 'SerpApi / Google',
  locale: { domain: 'google.com', language: 'en', country: 'us' },
  fetchedAt: '2026-12-12T12:00:00.000Z',
  pagination: { hasNext: true, pages: [1, 2, 3] },
  results: [
    {
      position: 1,
      title: 'Tea',
      url: 'https://example.com/',
      snippet: 'Tea in Prague',
    },
  ],
};

test('client encodes the query and requested page, preserving response metadata', async () => {
  assert.deepEqual(
    await searchGoogle('  Praha čaj  ', {
      page: 2,
      fetchImpl: async (url) => {
        const parsed = new URL(url, 'http://localhost');
        assert.equal(parsed.searchParams.get('q'), 'Praha čaj');
        assert.equal(parsed.searchParams.get('page'), '2');
        return Response.json(result);
      },
    }),
    result,
  );
});

test('client handles empty 502 and HTML without exposing JSON parsing errors', async () => {
  for (const body of ['', '<html>Bad gateway</html>']) {
    await assert.rejects(
      searchGoogle('x', {
        fetchImpl: async () => new Response(body, { status: 502 }),
      }),
      {
        message: 'The search service is unavailable. Please try again shortly.',
      },
    );
  }
});

test('client preserves API errors and rejects malformed results or pagination', async () => {
  const error = 'Search is not configured. The server needs a SerpApi API key.';
  await assert.rejects(
    searchGoogle('x', {
      fetchImpl: async () => Response.json({ error }, { status: 503 }),
    }),
    { message: error },
  );
  for (const data of [
    null,
    {},
    { ...result, results: null },
    { ...result, page: 0 },
    { ...result, pagination: null },
    { ...result, pagination: { hasNext: true, pages: [1] } },
    {
      ...result,
      results: [{ ...result.results[0], url: 'javascript:alert(1)' }],
    },
  ]) {
    assert.equal(isSearchResponse(data), false);
    await assert.rejects(
      searchGoogle('x', { fetchImpl: async () => Response.json(data) }),
      {
        message:
          'The search service returned an invalid response. Please try again.',
      },
    );
  }
  assert.equal(isSearchResponse({ ...result, results: [] }), true);
});

test('client forwards cancellation and gives readable connection errors', async () => {
  const controller = new AbortController();
  controller.abort();
  await assert.rejects(
    searchGoogle('x', {
      signal: controller.signal,
      fetchImpl: async (_url, options) => {
        assert.equal(options.signal, controller.signal);
        throw new DOMException('Aborted', 'AbortError');
      },
    }),
    { name: 'AbortError' },
  );
  await assert.rejects(
    searchGoogle('x', {
      fetchImpl: async () => {
        throw new TypeError('fetch failed');
      },
    }),
    {
      message:
        'Unable to reach the search service. Check your connection and try again.',
    },
  );
});

test('JSON export preserves Unicode, requested page, ordering and metadata', () => {
  assert.deepEqual(JSON.parse(serializeJson(result)), result);
});

test('location helpers keep shareable query/page URLs and reset new searches to page 1', () => {
  assert.deepEqual(parseSearchLocation('?q=Praha+%C4%8Daj&page=2'), {
    query: 'Praha čaj',
    page: 2,
    error: null,
  });
  assert.deepEqual(
    parseSearchLocation(getSearchHref('Praha čaj', 3).split('?')[1]),
    { query: 'Praha čaj', page: 3, error: null },
  );
  assert.equal(parseSearchLocation('?q=React').page, 1);
  assert.equal(
    new URL(getSearchHref('new query'), 'http://localhost').searchParams.get(
      'page',
    ),
    '1',
  );
  for (const search of [
    '?q=x&page=0',
    '?q=x&page=-1',
    '?q=x&page=101',
    '?q=x&page=1.5',
    '?q=x&page=01',
    '?q=x&page=1&page=2',
    '?q=',
    '?q=x&q=y',
  ]) {
    assert.ok(parseSearchLocation(search).error, search);
  }
});

test('URL helpers reject script links and safely render invalid hostnames', () => {
  assert.equal(isHttpUrl('javascript:alert(1)'), false);
  assert.equal(isHttpUrl('https://react.dev/learn'), true);
  assert.equal(getHostname('https://react.dev/learn'), 'react.dev');
  assert.equal(getHostname('invalid'), 'invalid');
});

test('rate limit isolates clients and resets when a window expires', () => {
  const allowed = createRateLimiter(2, 1000);
  assert.equal(allowed('a', 0), true);
  assert.equal(allowed('a', 100), true);
  assert.equal(allowed('a', 200), false);
  assert.equal(allowed('b', 200), true);
  assert.equal(allowed('a', 1000), true);
});
