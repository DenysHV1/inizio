import type { SearchResponse } from '@/entities/search';

export const makeSearchResponse = (
  overrides: Partial<SearchResponse> = {},
): SearchResponse => ({
  query: 'React',
  page: 1,
  provider: 'SerpApi / Google',
  locale: { domain: 'google.com', language: 'en', country: 'us' },
  fetchedAt: '2026-12-12T12:00:00.000Z',
  pagination: { hasNext: true, pages: [1, 2, 3] },
  results: [
    {
      position: 1,
      title: 'React documentation',
      url: 'https://react.dev/learn',
      snippet: 'Learn React.',
    },
    {
      position: 2,
      title: 'TypeScript documentation',
      url: 'https://www.typescriptlang.org/docs/',
      snippet: 'Learn TypeScript.',
    },
  ],
  ...overrides,
});
