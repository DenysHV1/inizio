import type { SearchResponse } from '../model/types.ts';
import { MAX_PAGE } from '../model/location.ts';
import { isHttpUrl } from '../../../shared/lib/url.ts';
const isRecord = (value: unknown): value is Record<string, unknown> => {
  return typeof value === 'object' && value !== null;
};
const isPage = (value: unknown): value is number => {
  return (
    typeof value === 'number' &&
    Number.isInteger(value) &&
    value >= 1 &&
    value <= MAX_PAGE
  );
};
export const isSearchResponse = (value: unknown): value is SearchResponse => {
  if (
    !isRecord(value) ||
    typeof value.query !== 'string' ||
    !isPage(value.page) ||
    typeof value.provider !== 'string' ||
    typeof value.fetchedAt !== 'string' ||
    !isRecord(value.locale) ||
    typeof value.locale.domain !== 'string' ||
    typeof value.locale.language !== 'string' ||
    typeof value.locale.country !== 'string' ||
    !isRecord(value.pagination) ||
    typeof value.pagination.hasNext !== 'boolean' ||
    !Array.isArray(value.pagination.pages) ||
    !value.pagination.pages.every(isPage) ||
    !value.pagination.pages.includes(value.page) ||
    !Array.isArray(value.results)
  )
    return false;
  return value.results.every(
    (item) =>
      isRecord(item) &&
      Number.isInteger(item.position) &&
      Number(item.position) > 0 &&
      typeof item.title === 'string' &&
      typeof item.snippet === 'string' &&
      typeof item.url === 'string' &&
      isHttpUrl(item.url),
  );
};
export const readSearchResponse = async (
  response: Response,
): Promise<SearchResponse> => {
  const fallback = response.ok
    ? 'The search service returned an invalid response. Please try again.'
    : 'The search service is unavailable. Please try again shortly.';
  let body: unknown;
  try {
    body = await response.json();
  } catch {
    throw new Error(fallback);
  }
  if (!response.ok) {
    throw new Error(
      isRecord(body) && typeof body.error === 'string' && body.error.trim()
        ? body.error
        : fallback,
    );
  }
  if (!isSearchResponse(body)) throw new Error(fallback);
  return body;
};
