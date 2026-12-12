import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { Button } from '../Button';

it('defaults to a non-submitting button and forwards clicks', async () => {
  const onClick = vi.fn();
  render(<Button onClick={onClick}>Action</Button>);
  expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  await userEvent.click(screen.getByRole('button'));
  expect(onClick).toHaveBeenCalledOnce();
});
it('does not call the click handler when disabled', async () => {
  const onClick = vi.fn();
  render(
    <Button disabled onClick={onClick}>
      Action
    </Button>,
  );
  await userEvent.click(screen.getByRole('button'));
  expect(onClick).not.toHaveBeenCalled();
});
it('supports explicit submit behavior and accessible icon labels', () => {
  render(
    <Button type="submit" variant="icon" aria-label="Search">
      →
    </Button>,
  );
  expect(screen.getByRole('button', { name: 'Search' })).toHaveAttribute(
    'type',
    'submit',
  );
});
