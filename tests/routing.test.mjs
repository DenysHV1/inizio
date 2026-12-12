import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveRoute } from '../src/app/model/route.ts';

test('route selection uses the 404 page for every unknown pathname', () => {
  assert.equal(resolveRoute('/'), 'home');
  assert.equal(resolveRoute('/search'), 'search');
  assert.equal(resolveRoute('/search/'), 'search');
  for (const pathname of ['/missing', '/missing/nested', '/search/missing']) {
    assert.equal(resolveRoute(pathname), 'not-found');
  }
});
