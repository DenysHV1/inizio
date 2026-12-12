import type { BrandProps } from '../ui/brand';

export const siteBrand = {
  name: 'DenVik',
  company: 'INIZIO',
  href: '/',
} as const satisfies Pick<BrandProps, 'name' | 'company' | 'href'>;
