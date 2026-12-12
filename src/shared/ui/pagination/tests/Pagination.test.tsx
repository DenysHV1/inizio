import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { Pagination } from '../ui/Pagination';

const getHref = (page: number) => `/search?q=React&page=${page}`;
it('hides pagination for a single page', () => {
  render(<Pagination page={1} pages={[1]} hasNext={false} getHref={getHref} />);
  expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
});
it('offers the next page without a previous link on page one', () => {
  render(<Pagination page={1} pages={[1, 2]} hasNext getHref={getHref} />);
  expect(
    screen.queryByRole('link', { name: 'Previous page' }),
  ).not.toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Next page' })).toHaveAttribute(
    'href',
    '/search?q=React&page=2',
  );
  expect(screen.getByLabelText('Page 1')).toHaveAttribute(
    'aria-current',
    'page',
  );
});
it('marks the current page and limits distant numeric links', () => {
  render(
    <Pagination
      page={5}
      pages={[1, 2, 3, 4, 5, 6, 7, 8, 9]}
      hasNext
      getHref={getHref}
    />,
  );
  expect(screen.getByRole('link', { name: 'Previous page' })).toHaveAttribute(
    'href',
    '/search?q=React&page=4',
  );
  expect(screen.getByRole('link', { name: 'Next page' })).toHaveAttribute(
    'rel',
    'next',
  );
  expect(screen.getByLabelText('Page 5')).toHaveAttribute(
    'aria-current',
    'page',
  );
  expect(screen.getByRole('link', { name: 'Page 1' })).toBeVisible();
  expect(
    screen.queryByRole('link', { name: 'Page 9' }),
  ).not.toBeInTheDocument();
});
it('retains a previous link and omits Next on the last page', () => {
  render(
    <Pagination page={2} pages={[1, 2]} hasNext={false} getHref={getHref} />,
  );
  expect(screen.getByRole('link', { name: 'Previous page' })).toHaveAttribute(
    'rel',
    'prev',
  );
  expect(
    screen.queryByRole('link', { name: 'Next page' }),
  ).not.toBeInTheDocument();
});
