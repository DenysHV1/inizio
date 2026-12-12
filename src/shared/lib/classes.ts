import { twMerge } from 'tailwind-merge';

export const cn = (...classes: Parameters<typeof twMerge>) =>
  twMerge(...classes);
