export type SearchResult = {
  position: number;
  title: string;
  url: string;
  snippet: string;
};
export type SearchResponse = {
  query: string;
  page: number;
  provider: string;
  locale: { domain: string; language: string; country: string };
  fetchedAt: string;
  pagination: { hasNext: boolean; pages: number[] };
  results: SearchResult[];
};
export type SearchState =
  | { status: 'loading'; data: null; error: null }
  | { status: 'success'; data: SearchResponse; error: null }
  | { status: 'error'; data: null; error: string };
