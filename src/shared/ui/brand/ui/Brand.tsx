import { cn } from '@/shared/lib/classes';
import type { BrandProps } from '../model/types';
import { getMonogram } from '../helpers/get-monogram';
import { brandVariants } from './brand-variants';

export const Brand = ({
  name = 'Name',
  company = 'Company',
  size = 'small',
  monogram,
  showMark = true,
  showArrow = true,
  href = '/',
  className,
  'aria-label': ariaLabel,
  ...anchorProps
}: BrandProps) => {
  const variant = brandVariants[size];
  return (
    <a
      {...anchorProps}
      href={href}
      aria-label={ariaLabel ?? [name, company].filter(Boolean).join(' ')}
      className={cn(
        'inline-flex min-h-11 max-w-full min-w-0 cursor-pointer items-center rounded-md text-brand-ink no-underline',
        'focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-brand-muted',
        variant.root,
        className,
      )}
    >
      {showMark && (
        <span
          aria-hidden="true"
          className={cn(
            'inline-flex shrink-0 items-center justify-center rounded-[28%] bg-brand pr-[.1em]',
            'leading-none font-bold tracking-[-.1em] text-brand-accent',
            variant.mark,
          )}
        >
          {monogram ?? getMonogram(name)}
        </span>
      )}
      <span className="flex min-w-0 flex-col gap-[5px] wrap-anywhere">
        <span
          className={cn(
            'leading-[1.05] font-bold tracking-[-.04em]',
            variant.name,
          )}
        >
          {name}
        </span>
        {company && (
          <span
            className={cn(
              'leading-[1.3] font-bold tracking-[.4em] text-brand-muted uppercase',
              variant.company,
            )}
          >
            {company}
          </span>
        )}
      </span>
      {showArrow && (
        <span
          aria-hidden="true"
          className={cn(
            'relative ml-1.5 h-0.5 shrink-0 bg-brand-muted',
            'after:absolute after:top-1/2 after:right-0 after:size-2.5 after:-translate-y-1/2 after:rotate-45',
            "after:border-t-2 after:border-r-2 after:border-brand-muted after:content-['']",
            variant.arrow,
          )}
        />
      )}
    </a>
  );
};
