import { readSearchResponse } from './search-response.ts';
type SearchOptions = {
  page?: number;
  signal?: AbortSignal;
  fetchImpl?: typeof fetch;
};
export const searchGoogle = async (
  query: string,
  { page = 1, signal, fetchImpl = fetch }: SearchOptions = {},
) => {
  const params = new URLSearchParams({ q: query.trim(), page: String(page) });
  let response: Response;
  try {
    response = await fetchImpl(`/api/search?${params}`, { signal });
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new Error(
      'Unable to reach the search service. Check your connection and try again.',
      { cause: error },
    );
  }
  return readSearchResponse(response);
};
