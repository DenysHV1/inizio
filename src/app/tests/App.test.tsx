import { render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { App } from '../App';

vi.mock('@/pages/home', () => ({ HomePage: () => <div>Home route</div> }));
vi.mock('@/pages/search', () => ({
  SearchPage: () => <div>Search route</div>,
}));
vi.mock('@/pages/not-found', () => ({
  NotFoundPage: () => <div>404 route</div>,
}));
it.each([
  ['/', 'Home route'],
  ['/search?q=React', 'Search route'],
  ['/search/', 'Search route'],
  ['/unknown', '404 route'],
])('renders the right page for %s', (path, expected) => {
  window.history.replaceState({}, '', path);
  render(<App />);
  expect(screen.getByText(expected)).toBeVisible();
});
