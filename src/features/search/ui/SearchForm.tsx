import { Button } from '@/shared/ui/button';
import { TextField } from '@/shared/ui/text-field';
import { useSearchForm } from '../hooks/use-search-form';
import type { SearchFormProps } from '../model/types';

export const SearchForm = ({ initialQuery = '' }: SearchFormProps) => {
  const { query, setQuery, canSubmit, handleSubmit } =
    useSearchForm(initialQuery);
  return (
    <form
      className="m-0 w-full"
      action="/search"
      method="get"
      role="search"
      onSubmit={handleSubmit}
    >
      <TextField
        label="Search"
        hideLabel
        name="q"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        required
        maxLength={200}
        autoComplete="off"
        action={
          <Button
            type="submit"
            variant="icon"
            disabled={!canSubmit}
            aria-label="Search"
          >
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="10.8"
                cy="10.8"
                r="6.8"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="m16 16 4.5 4.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </Button>
        }
      />
    </form>
  );
};
