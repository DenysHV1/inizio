import { getSearchHref, ResultCard } from '@/entities/search';
import { ExportSearch } from '@/features/export-search';
import { Pagination } from '@/shared/ui/pagination';
import { StatusMessage } from '@/shared/ui/status-message';
import type { SearchResultsContentProps } from '../model/types';

export const SearchResultsContent = ({ data }: SearchResultsContentProps) => (
  <>
    <div className="flex items-center justify-between gap-5 pt-[18px] pb-[25px] text-xs text-[#70757a]">
      <span>Page {data.page}</span>
      <ExportSearch data={data} />
    </div>
    {data.results.length === 0 ? (
      <StatusMessage>No results found.</StatusMessage>
    ) : (
      <ol className="m-0 list-none p-0">
        {data.results.map((result) => (
          <ResultCard
            key={`${result.position}-${result.url}`}
            result={result}
          />
        ))}
      </ol>
    )}
    <Pagination
      page={data.page}
      pages={data.pagination.pages}
      hasNext={data.pagination.hasNext}
      getHref={(page) => getSearchHref(data.query, page)}
    />
  </>
);
