import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { ResultCard } from '../ui/ResultCard';

const result = {
  position: 1,
  title: 'React',
  url: 'https://react.dev/learn',
  snippet: 'Learn React.',
};
it('renders the hostname, title, snippet and a safe external link', () => {
  render(<ResultCard result={result} />);
  expect(screen.getByText('react.dev')).toBeVisible();
  expect(screen.getByText('Learn React.')).toBeVisible();
  expect(screen.getByRole('link', { name: 'React' })).toHaveAttribute(
    'href',
    result.url,
  );
  expect(screen.getByRole('link')).toHaveAttribute(
    'rel',
    'noopener noreferrer',
  );
  expect(screen.getByRole('link')).toHaveAttribute('target', '_blank');
});
it('omits the snippet element when there is no snippet', () => {
  const { container } = render(
    <ResultCard result={{ ...result, snippet: '' }} />,
  );
  expect(container.querySelectorAll('p')).toHaveLength(1);
});
