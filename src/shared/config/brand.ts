import type { BrandProps } from '../ui/brand';

export const siteBrand = {
  name: 'DenVik',
  company: 'INZO',
  href: '/',
} as const satisfies Pick<BrandProps, 'name' | 'company' | 'href'>;
