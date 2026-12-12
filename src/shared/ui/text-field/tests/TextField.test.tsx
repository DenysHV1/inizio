import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { TextField } from '../ui/TextField';

it('generates unique accessible IDs for multiple fields', () => {
  render(
    <>
      <TextField label="First" />
      <TextField label="Second" />
    </>,
  );
  expect(screen.getByLabelText('First').id).not.toBe(
    screen.getByLabelText('Second').id,
  );
  expect(screen.getByLabelText('First').id).toBeTruthy();
});
it('combines explicit IDs, hidden labels, hints and external descriptions', () => {
  render(
    <>
      <p id="external">External help</p>
      <TextField
        id="query"
        label="Search"
        hideLabel
        hint="Field help"
        aria-describedby="external"
      />
    </>,
  );
  const input = screen.getByLabelText('Search');
  expect(input).toHaveAttribute('id', 'query');
  expect(input).toHaveAccessibleDescription('External help Field help');
  expect(input).toHaveAttribute('aria-describedby', 'external query-hint');
});
it('forwards input changes and renders the supplied action', async () => {
  const onChange = vi.fn();
  render(
    <TextField
      label="Query"
      onChange={onChange}
      action={<button>Go</button>}
    />,
  );
  await userEvent.type(screen.getByLabelText('Query'), 'React');
  expect(screen.getByLabelText('Query')).toHaveValue('React');
  expect(onChange).toHaveBeenCalledTimes(5);
  expect(screen.getByRole('button', { name: 'Go' })).toBeVisible();
});
