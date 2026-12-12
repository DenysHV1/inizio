import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, writeFile, unlink, rmdir } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import {
  validatePage,
  normalizePagination,
} from '../server/lib/pagination.mjs';
import { searchGoogle } from '../server/search.mjs';
import { createApp } from '../server/index.mjs';

const payload = {
  search_metadata: { status: 'Success' },
  organic_results: [
    {
      position: 1,
      title: 'Page two result',
      link: 'https://example.com/two',
      snippet: 'Second page',
    },
  ],
  serpapi_pagination: {
    next: 'https://serpapi.com/search.json?start=20&api_key=provider-secret',
    other_pages: {
      1: 'first',
      3: 'third',
      101: 'out-of-range',
      invalid: 'invalid',
    },
  },
};

test('provider page 2 uses start=10 with one request and exposes no provider pagination URLs or keys', async () => {
  let calls = 0;
  const data = await searchGoogle('React', {
    page: 2,
    apiKey: 'private-test-key',
    fetchImpl: async (url) => {
      calls++;
      assert.equal(url.searchParams.get('start'), '10');
      return { ok: true, json: async () => payload };
    },
  });
  assert.equal(calls, 1);
  assert.equal(data.page, 2);
  assert.deepEqual(data.results, [
    {
      position: 1,
      title: 'Page two result',
      url: 'https://example.com/two',
      snippet: 'Second page',
    },
  ]);
  assert.deepEqual(data.pagination, { hasNext: true, pages: [1, 2, 3] });
  assert.ok(!JSON.stringify(data).includes('secret'));
  assert.ok(!JSON.stringify(data).includes('private-test-key'));
});

test('pagination validates page bounds and handles first, last and empty pages', () => {
  assert.equal(validatePage(), 1);
  assert.equal(validatePage('100'), 100);
  for (const value of [0, -1, 101, 1.5, '01', '', '1e2', 'a', null])
    assert.throws(() => validatePage(value), { status: 400 });
  assert.deepEqual(normalizePagination({}, 1, true), {
    hasNext: false,
    pages: [1],
  });
  assert.deepEqual(normalizePagination(payload, 2, false), {
    hasNext: false,
    pages: [1, 2],
  });
  assert.equal(normalizePagination(payload, 100, true).hasNext, false);
});

test('HTTP pages validate input and preserve search and 404 document routes', async (t) => {
  const dist = await mkdtemp(join(tmpdir(), 'denvik-pages-'));
  await writeFile(
    join(dist, 'index.html'),
    '<!doctype html><title>DenVik INIZIO</title>',
  );
  const server = createApp({
    dist,
    search: async (query, { page }) => ({ query, page, results: [] }),
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(async () => {
    await new Promise((resolve) => {
      server.close(resolve);
      server.closeAllConnections();
    });
    await unlink(join(dist, 'index.html'));
    await rmdir(dist);
  });
  const base = `http://127.0.0.1:${server.address().port}`;
  const data = await (await fetch(`${base}/api/search?q=React&page=2`)).json();
  assert.equal(data.page, 2);
  assert.equal((await fetch(`${base}/api/search?q=React&page=0`)).status, 400);
  assert.equal(
    (await fetch(`${base}/api/search?q=React&page=1&page=2`)).status,
    400,
  );
  const page = await fetch(`${base}/search?q=React&page=2`);
  assert.equal(page.status, 200);
  assert.ok((await page.text()).includes('DenVik INIZIO'));
  assert.equal((await fetch(`${base}/assets/missing.js`)).status, 404);
  assert.equal((await fetch(`${base}/%`)).status, 400);
  assert.equal((await fetch(`${base}/api/health`)).status, 200);
  const htmlRequest = { headers: { Accept: 'text/html' } };
  const notFound = await fetch(`${base}/unknown-page`, htmlRequest);
  assert.equal(notFound.status, 404);
  assert.match(notFound.headers.get('Content-Type'), /text\/html/);
  assert.ok((await notFound.text()).includes('DenVik INIZIO'));
  const missingAsset = await fetch(`${base}/assets/missing.js`, htmlRequest);
  assert.equal(missingAsset.status, 404);
  assert.match(missingAsset.headers.get('Content-Type'), /application\/json/);
  const missingApi = await fetch(`${base}/api/missing`, htmlRequest);
  assert.equal(missingApi.status, 404);
  assert.match(missingApi.headers.get('Content-Type'), /application\/json/);
});

test('malformed pagination metadata cannot invent next pages', () => {
  for (const metadata of [
    'unexpected',
    [],
    42,
    { next: {}, other_pages: 'bad' },
    { next: true, other_pages: [] },
  ]) {
    assert.deepEqual(
      normalizePagination({ serpapi_pagination: metadata }, 1, true),
      { hasNext: false, pages: [1] },
    );
  }
});
