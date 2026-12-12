import { parseSearchLocation } from '@/entities/search';
import { SearchResults } from '@/widgets/search-results';
import { StatusMessage } from '@/shared/ui/status-message';
import { SearchHeader } from './SearchHeader';

export const SearchPage = () => {
  const { query, page, error } = parseSearchLocation(window.location.search);
  return (
    <div className="grid grid-cols-[20px_minmax(0,1fr)_20px] md:grid-cols-search">
      <SearchHeader query={query} />
      <main className="col-start-2 col-end-3 min-w-0 md:col-start-4 md:col-end-5">
        {error ? (
          <StatusMessage tone="error">{error}</StatusMessage>
        ) : (
          <SearchResults query={query} page={page} />
        )}
      </main>
    </div>
  );
};
