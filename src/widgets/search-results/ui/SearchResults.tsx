import { useSearch } from '@/features/search';
import { StatusMessage } from '@/shared/ui/status-message';
import type { SearchResultsProps } from '../model/types';
import { SearchResultsContent } from './SearchResultsContent';

export const SearchResults = ({ query, page }: SearchResultsProps) => {
  const state = useSearch(query, page);
  return (
    <section
      className="w-full"
      aria-label="Search results"
      aria-live="polite"
      aria-busy={state.status === 'loading'}
    >
      {state.status === 'loading' && <StatusMessage>Searching…</StatusMessage>}
      {state.status === 'error' && (
        <StatusMessage tone="error">{state.error}</StatusMessage>
      )}
      {state.status === 'success' && <SearchResultsContent data={state.data} />}
    </section>
  );
};
