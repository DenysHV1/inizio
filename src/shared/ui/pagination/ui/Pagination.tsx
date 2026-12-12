import { getVisiblePages } from '../helpers/get-visible-pages';
import type { PaginationProps } from '../model/types';
import { cn } from '@/shared/lib/classes';

const linkClass = cn(
  'inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full px-2.5',
  'text-sm text-brand no-underline hover:bg-[#f1f5f0]',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-muted',
);
export const Pagination = ({
  page,
  pages,
  hasNext,
  getHref,
}: PaginationProps) => {
  if (page === 1 && !hasNext && pages.length <= 1) return null;
  return (
    <nav
      className="mt-[34px] mb-12 flex flex-wrap items-center justify-center gap-1"
      aria-label="Results pagination"
    >
      {page > 1 && (
        <a
          className={linkClass}
          href={getHref(page - 1)}
          rel="prev"
          aria-label="Previous page"
        >
          ←
        </a>
      )}
      {getVisiblePages(page, pages).map((number) =>
        number === page ? (
          <span
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-brand px-2.5 text-sm text-white"
            key={number}
            aria-current="page"
            aria-label={`Page ${number}`}
          >
            {number}
          </span>
        ) : (
          <a
            className={linkClass}
            href={getHref(number)}
            key={number}
            aria-label={`Page ${number}`}
          >
            {number}
          </a>
        ),
      )}
      {hasNext && (
        <a
          className={linkClass}
          href={getHref(page + 1)}
          rel="next"
          aria-label="Next page"
        >
          →
        </a>
      )}
    </nav>
  );
};
