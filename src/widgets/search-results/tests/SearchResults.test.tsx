import { render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { makeSearchResponse } from '../../../../tests/fixtures';
import { SearchResults } from '../ui/SearchResults';

const { useSearchMock } = vi.hoisted(() => ({ useSearchMock: vi.fn() }));
vi.mock('@/features/search', () => ({ useSearch: useSearchMock }));

it('renders the loading state and marks the region busy', () => {
  useSearchMock.mockReturnValue({ status: 'loading', data: null, error: null });
  render(<SearchResults query="React" page={1} />);
  expect(screen.getByText('Searching…')).toBeVisible();
  expect(screen.getByRole('region')).toHaveAttribute('aria-busy', 'true');
  expect(screen.queryByRole('list')).not.toBeInTheDocument();
});
it('renders a readable error instead of results', () => {
  useSearchMock.mockReturnValue({
    status: 'error',
    data: null,
    error: 'API unavailable',
  });
  render(<SearchResults query="React" page={1} />);
  expect(screen.getByRole('alert')).toHaveTextContent('API unavailable');
  expect(screen.queryByRole('list')).not.toBeInTheDocument();
});
it('renders the actual results, page controls and export action', () => {
  useSearchMock.mockReturnValue({
    status: 'success',
    data: makeSearchResponse(),
    error: null,
  });
  render(<SearchResults query="React" page={1} />);
  expect(screen.getAllByRole('listitem')).toHaveLength(2);
  expect(
    screen.getByRole('link', { name: 'React documentation' }),
  ).toHaveAttribute('href', 'https://react.dev/learn');
  expect(screen.getByRole('link', { name: 'Next page' })).toHaveAttribute(
    'href',
    '/search?q=React&page=2',
  );
  expect(screen.getByRole('button', { name: 'JSON ↓' })).toBeEnabled();
  expect(useSearchMock).toHaveBeenCalledWith('React', 1);
});
it('renders empty results and retains backward navigation on a later page', () => {
  useSearchMock.mockReturnValue({
    status: 'success',
    data: makeSearchResponse({
      page: 2,
      results: [],
      pagination: { hasNext: false, pages: [1, 2] },
    }),
    error: null,
  });
  render(<SearchResults query="React" page={2} />);
  expect(screen.getByText('No results found.')).toBeVisible();
  expect(screen.getByRole('link', { name: 'Previous page' })).toHaveAttribute(
    'href',
    '/search?q=React&page=1',
  );
  expect(
    screen.queryByRole('link', { name: 'Next page' }),
  ).not.toBeInTheDocument();
});
