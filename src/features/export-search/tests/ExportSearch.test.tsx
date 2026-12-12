import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { makeSearchResponse } from '../../../../tests/fixtures';
import { downloadJson } from '@/shared/lib/json';
import { ExportSearch } from '../ui/ExportSearch';

vi.mock('@/shared/lib/json', () => ({ downloadJson: vi.fn() }));
it('downloads exactly the visible page and includes the page number in the filename', async () => {
  const data = makeSearchResponse({ page: 2 });
  render(<ExportSearch data={data} />);
  await userEvent.click(screen.getByRole('button', { name: 'JSON ↓' }));
  expect(downloadJson).toHaveBeenCalledExactlyOnceWith(
    data,
    'google-organic-results-page-2.json',
  );
});
