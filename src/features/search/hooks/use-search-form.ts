import { useState } from 'react';
import type { FormEvent } from 'react';
import { isQueryValid } from '../helpers/is-query-valid';

export const useSearchForm = (initialQuery: string) => {
  const [query, setQuery] = useState(initialQuery);
  const canSubmit = isQueryValid(query);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    if (!canSubmit) event.preventDefault();
  };
  return { query, setQuery, canSubmit, handleSubmit };
};
