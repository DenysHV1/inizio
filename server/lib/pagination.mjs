import { SearchError } from './search-results.mjs';

export const MAX_PAGE = 100;
export const validatePage = (value = 1) => {
  const page = Number(value);
  if (
    !/^[1-9]\d*$/.test(String(value)) ||
    !Number.isInteger(page) ||
    page > MAX_PAGE
  ) {
    throw new SearchError(`Choose a page between 1 and ${MAX_PAGE}.`, 400);
  }
  return page;
};

export const normalizePagination = (payload, page, hasResults) => {
  const metadata = payload.serpapi_pagination ?? payload.pagination;
  const provider =
    metadata && typeof metadata === 'object' && !Array.isArray(metadata)
      ? metadata
      : {};
  const hasNext =
    hasResults &&
    page < MAX_PAGE &&
    [provider.next, provider.next_link].some(
      (link) => typeof link === 'string' && link.trim().length > 0,
    );
  const pages = new Set([1, page]);
  if (page > 1) pages.add(page - 1);
  if (hasNext) pages.add(page + 1);
  const otherPages = provider.other_pages;
  if (
    hasResults &&
    otherPages &&
    typeof otherPages === 'object' &&
    !Array.isArray(otherPages)
  ) {
    for (const key of Object.keys(otherPages)) {
      const number = Number(key);
      if (
        /^[1-9]\d*$/.test(key) &&
        Number.isInteger(number) &&
        number <= MAX_PAGE
      )
        pages.add(number);
    }
  }
  return { hasNext, pages: [...pages].sort((a, b) => a - b) };
};
