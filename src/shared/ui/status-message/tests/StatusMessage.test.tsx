import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { StatusMessage } from '../StatusMessage';

it('announces errors as alerts', () => {
  render(<StatusMessage tone="error">Search failed</StatusMessage>);
  expect(screen.getByRole('alert')).toHaveTextContent('Search failed');
});
it('renders neutral messages without an error alert', () => {
  render(<StatusMessage>Searching…</StatusMessage>);
  expect(screen.getByText('Searching…')).toBeVisible();
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});
