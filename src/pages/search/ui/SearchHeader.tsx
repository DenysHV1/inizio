import { siteBrand } from '@/shared/config/brand';
import { Brand } from '@/shared/ui/brand';
import { SearchForm } from '@/features/search';
import { cn } from '@/shared/lib/classes';

type SearchHeaderProps = { query: string };
export const SearchHeader = ({ query }: SearchHeaderProps) => (
  <header className="col-span-full grid grid-cols-subgrid border-b border-[#ebedef] bg-white">
    <div
      className={cn(
        'col-start-2 col-end-3 flex flex-col items-center gap-5 pt-5 pb-[18px]',
        'md:col-end-5 md:grid md:grid-cols-subgrid md:gap-0 md:py-6',
      )}
    >
      <Brand {...siteBrand} />
      <div className="w-full min-w-0 md:col-start-3 md:col-end-4">
        <SearchForm initialQuery={query} />
      </div>
    </div>
  </header>
);
