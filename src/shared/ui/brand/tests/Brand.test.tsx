import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Brand } from '../ui/Brand';

describe('Brand', () => {
  it('derives initials from a lowercase name', () => {
    render(<Brand name="alex" company="Studio" />);
    expect(screen.getByText('AL')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByRole('link', { name: 'alex Studio' })).toBeVisible();
  });
  it('renders default text and derived initials without an image', () => {
    const { container } = render(<Brand />);
    expect(screen.getByRole('link', { name: 'Name Company' })).toHaveAttribute(
      'href',
      '/',
    );
    expect(screen.getByText('Name')).toBeVisible();
    expect(screen.getByText('Company')).toBeVisible();
    expect(screen.getByText('NA')).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelector('img')).toBeNull();
  });
  it('derives initials from capital letters and supports custom link attributes', () => {
    render(
      <Brand
        name="DenVik"
        company="INIZIO"
        href="/about"
        target="_blank"
        rel="noopener"
        aria-label="About DenVik"
      />,
    );
    expect(screen.getByText('DV')).toBeInTheDocument();
    const link = screen.getByRole('link', { name: 'About DenVik' });
    expect(link).toHaveAttribute('href', '/about');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener');
  });
  it('supports a custom monogram and an omitted company line', () => {
    render(<Brand name="Alex" company="" monogram="AS" showArrow={false} />);
    expect(screen.getByText('AS')).toBeInTheDocument();
    expect(screen.queryByText('Company')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Alex' })).toBeVisible();
  });
  it('can hide both decorative elements while retaining the brand text', () => {
    const { container } = render(
      <Brand
        name="Alex"
        company="Studio"
        showMark={false}
        showArrow={false}
        size="medium"
      />,
    );
    expect(container.querySelectorAll('[aria-hidden="true"]')).toHaveLength(0);
    expect(screen.getByText('Alex')).toBeVisible();
    expect(screen.getByText('Studio')).toBeVisible();
  });
});
