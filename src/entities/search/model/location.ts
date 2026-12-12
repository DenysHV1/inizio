export const MAX_PAGE = 100;
export const getSearchHref = (query: string, page = 1): string => {
  const params = new URLSearchParams({ q: query.trim(), page: String(page) });
  return `/search?${params}`;
};
export const parseSearchLocation = (search: string) => {
  const params = new URLSearchParams(search);
  const query = params.get('q')?.trim() ?? '';
  const pageValue = params.get('page') ?? '1';
  const page = Number(pageValue);
  let error: string | null = null;
  if (params.getAll('q').length !== 1 || !query || query.length > 200) {
    error = 'Enter a search query between 1 and 200 characters.';
  } else if (
    params.getAll('page').length > 1 ||
    !/^[1-9]\d*$/.test(pageValue) ||
    page > MAX_PAGE
  ) {
    error = `Choose a page between 1 and ${MAX_PAGE}.`;
  }
  return { query, page: error ? 1 : page, error };
};
