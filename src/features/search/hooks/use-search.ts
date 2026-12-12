import { useEffect, useState } from 'react';
import { searchGoogle } from '@/entities/search';
import type { SearchState } from '@/entities/search';
const loading: SearchState = { status: 'loading', data: null, error: null };
export const useSearch = (query: string, page: number): SearchState => {
  const key = `${query}\u0000${page}`;
  const [snapshot, setSnapshot] = useState<{
    key: string;
    state: SearchState;
  }>({ key, state: loading });
  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      // StrictMode can cancel its first mount before it sends a paid request.
      await Promise.resolve();
      if (controller.signal.aborted) return;
      try {
        const data = await searchGoogle(query, {
          page,
          signal: controller.signal,
        });
        if (!controller.signal.aborted)
          setSnapshot({ key, state: { status: 'success', data, error: null } });
      } catch (error) {
        if (!controller.signal.aborted)
          setSnapshot({
            key,
            state: {
              status: 'error',
              data: null,
              error:
                error instanceof Error
                  ? error.message
                  : 'Search failed. Please try again.',
            },
          });
      }
    };
    void load();
    return () => controller.abort();
  }, [query, page, key]);
  return snapshot.key === key ? snapshot.state : loading;
};
