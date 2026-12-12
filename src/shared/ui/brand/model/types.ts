import type { AnchorHTMLAttributes } from 'react';

export type BrandProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  'children' | 'name'
> & {
  name?: string;
  company?: string;
  size?: 'small' | 'medium' | 'large';
  monogram?: string;
  showMark?: boolean;
  showArrow?: boolean;
};
