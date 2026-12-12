import { render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { SearchPage } from '../ui/SearchPage';

const { searchResultsMock } = vi.hoisted(() => ({
  searchResultsMock: vi.fn(),
}));
vi.mock('@/widgets/search-results', () => ({
  SearchResults: (props: { query: string; page: number }) => {
    searchResultsMock(props);
    return <section aria-label="Mock results">Results</section>;
  },
}));

it('passes a valid URL query and page to the result widget', () => {
  window.history.replaceState({}, '', '/search?q=Praha+%C4%8Daj&page=2');
  render(<SearchPage />);
  expect(screen.getByRole('searchbox')).toHaveValue('Praha čaj');
  expect(searchResultsMock).toHaveBeenCalledWith({
    query: 'Praha čaj',
    page: 2,
  });
});
it('rejects invalid page numbers without starting a result request', () => {
  window.history.replaceState({}, '', '/search?q=React&page=0');
  render(<SearchPage />);
  expect(screen.getByRole('alert')).toHaveTextContent('Choose a page');
  expect(searchResultsMock).not.toHaveBeenCalled();
});
it('rejects a missing query while keeping the search form available', () => {
  window.history.replaceState({}, '', '/search');
  render(<SearchPage />);
  expect(screen.getByRole('alert')).toHaveTextContent('Enter a search query');
  expect(screen.getByRole('searchbox')).toBeVisible();
  expect(searchResultsMock).not.toHaveBeenCalled();
});
