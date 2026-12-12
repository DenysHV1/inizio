export class SearchError extends Error {
  constructor(message, status = 502) {
    super(message);
    this.status = status;
  }
}
export const validateQuery = (value) => {
  if (typeof value !== 'string' || !value.trim() || value.trim().length > 200) {
    throw new SearchError(
      'Enter a search query between 1 and 200 characters.',
      400,
    );
  }
  return value.trim();
};
export const normalizeResults = (payload) => {
  if (
    !payload ||
    typeof payload !== 'object' ||
    Array.isArray(payload) ||
    payload.error ||
    (payload.search_metadata?.status &&
      payload.search_metadata.status !== 'Success')
  ) {
    throw new SearchError(
      'Search provider could not complete the request. Please try again.',
    );
  }
  if (
    payload.organic_results !== undefined &&
    !Array.isArray(payload.organic_results)
  ) {
    throw new SearchError('Unexpected response from search provider.');
  }
  const state = payload.search_information?.organic_results_state;
  if (
    payload.organic_results === undefined &&
    !(typeof state === 'string' && state.startsWith('Fully empty'))
  ) {
    throw new SearchError('Unexpected response from search provider.');
  }
  return (payload.organic_results || [])
    .filter((item) => {
      if (
        !item ||
        typeof item.title !== 'string' ||
        !item.title.trim() ||
        typeof item.link !== 'string' ||
        !Number.isInteger(item.position) ||
        item.position < 1
      )
        return false;
      try {
        return ['http:', 'https:'].includes(new URL(item.link).protocol);
      } catch {
        return false;
      }
    })
    .map((item) => ({
      position: item.position,
      title: item.title,
      url: item.link,
      snippet: typeof item.snippet === 'string' ? item.snippet : '',
    }));
};
