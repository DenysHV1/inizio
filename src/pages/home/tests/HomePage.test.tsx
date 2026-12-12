import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { HomePage } from '../ui/HomePage';

it('provides the logo and one search field on the minimal home page', () => {
  render(<HomePage />);
  expect(screen.getByRole('link', { name: 'DenVik INIZIO' })).toHaveAttribute(
    'href',
    '/',
  );
  expect(screen.getAllByRole('searchbox')).toHaveLength(1);
  expect(screen.getByRole('button', { name: 'Search' })).toBeDisabled();
});
