import { validatePage, normalizePagination } from './lib/pagination.mjs';
import {
  SearchError,
  validateQuery,
  normalizeResults,
} from './lib/search-results.mjs';
export const searchGoogle = async (
  query,
  { apiKey = process.env.SERPAPI_API_KEY, fetchImpl = fetch, page = 1 } = {},
) => {
  query = validateQuery(query);
  page = validatePage(page);
  if (!apiKey)
    throw new SearchError(
      'Search is not configured. The server needs a SerpApi API key.',
      503,
    );
  const url = new URL('https://serpapi.com/search.json');
  url.search = new URLSearchParams({
    engine: 'google',
    q: query,
    start: String((page - 1) * 10),
    google_domain: 'google.com',
    hl: 'en',
    gl: 'us',
    api_key: apiKey,
  }).toString();
  let response;
  try {
    response = await fetchImpl(url, { signal: AbortSignal.timeout(20000) });
  } catch {
    throw new SearchError(
      'Search provider is unavailable or timed out. Please try again.',
      504,
    );
  }
  if (!response.ok)
    throw new SearchError(
      'Search provider is unavailable. Check the API key and quota on the server.',
    );
  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new SearchError('Unexpected response from search provider.');
  }
  const results = normalizeResults(payload);
  return {
    query,
    page,
    provider: 'SerpApi / Google',
    locale: { domain: 'google.com', language: 'en', country: 'us' },
    fetchedAt: new Date().toISOString(),
    results,
    pagination: normalizePagination(payload, page, results.length > 0),
  };
};
