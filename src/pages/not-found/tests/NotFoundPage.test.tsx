import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { NotFoundPage } from '../ui/NotFoundPage';

it('shows a 404 and a native link back to the home page', () => {
  render(<NotFoundPage />);
  expect(screen.getByText('404')).toBeVisible();
  expect(screen.getByRole('heading', { name: 'Page not found' })).toBeVisible();
  expect(screen.getByRole('link', { name: 'Back to home' })).toHaveAttribute(
    'href',
    '/',
  );
});
