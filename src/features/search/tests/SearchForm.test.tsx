import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import { SearchForm } from '../ui/SearchForm';

it('disables empty and whitespace-only searches', async () => {
  render(<SearchForm />);
  expect(screen.getByRole('button', { name: 'Search' })).toBeDisabled();
  await userEvent.type(screen.getByRole('searchbox'), '   ');
  expect(screen.getByRole('button', { name: 'Search' })).toBeDisabled();
});
it('updates the query and enables search when it is valid', async () => {
  render(<SearchForm initialQuery="React" />);
  await userEvent.clear(screen.getByRole('searchbox'));
  await userEvent.type(screen.getByRole('searchbox'), 'Praha čaj');
  expect(screen.getByRole('searchbox')).toHaveValue('Praha čaj');
  expect(screen.getByRole('button', { name: 'Search' })).toBeEnabled();
});
it('prevents submission of a blank query', () => {
  render(<SearchForm initialQuery="   " />);
  expect(fireEvent.submit(screen.getByRole('search'))).toBe(false);
});
it('blocks queries exceeding the server limit', () => {
  render(<SearchForm initialQuery={'x'.repeat(201)} />);
  expect(screen.getByRole('button', { name: 'Search' })).toBeDisabled();
  expect(fireEvent.submit(screen.getByRole('search'))).toBe(false);
});
it('submits a native GET search without a stale page number', async () => {
  render(<SearchForm initialQuery="New query" />);
  const form = screen.getByRole('search') as HTMLFormElement;
  let preventedBeforeBrowser = true;
  form.addEventListener('submit', (event) => {
    preventedBeforeBrowser = event.defaultPrevented;
    event.preventDefault();
  });
  await userEvent.click(screen.getByRole('button', { name: 'Search' }));
  expect(preventedBeforeBrowser).toBe(false);
  expect(form).toHaveAttribute('method', 'get');
  expect(form).toHaveAttribute('action', '/search');
  expect([...new FormData(form).entries()]).toEqual([['q', 'New query']]);
});
