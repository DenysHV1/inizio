import type { SearchResponse } from '@/entities/search';
export type SearchResultsProps = { query: string; page: number };
export type SearchResultsContentProps = { data: SearchResponse };
