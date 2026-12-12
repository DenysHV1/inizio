import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/shared/lib/classes';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'outline' | 'icon';
};
const variants = {
  primary: 'bg-brand text-white',
  outline: 'border border-[#dadce0] bg-white text-[#3c4043] hover:bg-[#f8f9fa]',
  icon: 'size-11 min-h-11 rounded-full bg-transparent p-2.5 text-brand hover:bg-[#f1f5f0]',
};
export const Button = ({
  variant = 'primary',
  className,
  type = 'button',
  ...props
}: ButtonProps) => (
  <button
    type={type}
    className={cn(
      'inline-flex min-h-11 cursor-pointer items-center justify-center rounded-md border-0 px-[18px] py-2.5 text-sm whitespace-nowrap',
      'focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-muted disabled:cursor-default disabled:opacity-50',
      variants[variant],
      className,
    )}
    {...props}
  />
);
