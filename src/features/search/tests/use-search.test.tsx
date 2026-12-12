import { StrictMode } from 'react';
import type { PropsWithChildren } from 'react';
import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, expect, it, vi } from 'vitest';
import type { SearchResponse } from '@/entities/search';
import { makeSearchResponse } from '../../../../tests/fixtures';
import { useSearch } from '../hooks/use-search';

const { searchGoogleMock } = vi.hoisted(() => ({ searchGoogleMock: vi.fn() }));
vi.mock('@/entities/search', () => ({ searchGoogle: searchGoogleMock }));
beforeEach(() => {
  searchGoogleMock.mockReset();
});

it('starts loading and returns received results', async () => {
  const response = makeSearchResponse();
  searchGoogleMock.mockResolvedValue(response);
  const { result } = renderHook(() => useSearch('React', 1));
  expect(result.current.status).toBe('loading');
  await waitFor(() => expect(result.current.status).toBe('success'));
  expect(result.current.data).toEqual(response);
  expect(searchGoogleMock).toHaveBeenCalledWith(
    'React',
    expect.objectContaining({ page: 1, signal: expect.any(AbortSignal) }),
  );
});
it('exposes API errors and provides a fallback for non-Error failures', async () => {
  searchGoogleMock.mockRejectedValueOnce(new Error('Quota exhausted'));
  const { result, rerender } = renderHook(
    ({ page }) => useSearch('React', page),
    { initialProps: { page: 1 } },
  );
  await waitFor(() => expect(result.current.error).toBe('Quota exhausted'));
  searchGoogleMock.mockRejectedValueOnce('unexpected');
  rerender({ page: 2 });
  await waitFor(() =>
    expect(result.current.error).toBe('Search failed. Please try again.'),
  );
});
it('aborts the prior request and never replaces new results with stale data', async () => {
  let resolveFirst!: (data: SearchResponse) => void;
  let resolveSecond!: (data: SearchResponse) => void;
  searchGoogleMock
    .mockImplementationOnce(
      () =>
        new Promise<SearchResponse>((resolve) => {
          resolveFirst = resolve;
        }),
    )
    .mockImplementationOnce(
      () =>
        new Promise<SearchResponse>((resolve) => {
          resolveSecond = resolve;
        }),
    );
  const { result, rerender } = renderHook(
    ({ page }) => useSearch('React', page),
    { initialProps: { page: 1 } },
  );
  await waitFor(() => expect(searchGoogleMock).toHaveBeenCalledOnce());
  const oldSignal = searchGoogleMock.mock.calls[0][1].signal as AbortSignal;
  rerender({ page: 2 });
  await waitFor(() => expect(searchGoogleMock).toHaveBeenCalledTimes(2));
  expect(oldSignal.aborted).toBe(true);
  await act(async () => resolveFirst(makeSearchResponse()));
  expect(result.current.status).toBe('loading');
  await act(async () => resolveSecond(makeSearchResponse({ page: 2 })));
  expect(result.current.data?.page).toBe(2);
});
it('aborts an in-flight request on unmount', async () => {
  searchGoogleMock.mockReturnValue(new Promise(() => {}));
  const { unmount } = renderHook(() => useSearch('React', 1));
  await waitFor(() => expect(searchGoogleMock).toHaveBeenCalledOnce());
  const signal = searchGoogleMock.mock.calls[0][1].signal as AbortSignal;
  unmount();
  expect(signal.aborted).toBe(true);
});
it('does not send a duplicate request during StrictMode mount replay', async () => {
  searchGoogleMock.mockResolvedValue(makeSearchResponse());
  const wrapper = ({ children }: PropsWithChildren) => (
    <StrictMode>{children}</StrictMode>
  );
  const { result } = renderHook(() => useSearch('React', 1), { wrapper });
  await waitFor(() => expect(result.current.status).toBe('success'));
  expect(searchGoogleMock).toHaveBeenCalledOnce();
});
