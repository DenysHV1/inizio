import { useId } from 'react';
import { cn } from '@/shared/lib/classes';
import type { TextFieldProps } from '../model/types';

export const TextField = ({
  label,
  hideLabel = false,
  hint,
  action,
  id,
  className,
  ...props
}: TextFieldProps) => {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = `${inputId}-hint`;
  const describedBy =
    [props['aria-describedby'], hint ? hintId : null]
      .filter(Boolean)
      .join(' ') || undefined;
  return (
    <div className="w-full">
      <label
        className={hideLabel ? 'sr-only' : 'mb-2 block text-sm'}
        htmlFor={inputId}
      >
        {label}
      </label>
      <div
        className={cn(
          'flex min-h-[54px] w-full items-center rounded-full border border-[#dfe1e5] bg-white py-1 pr-1.5 pl-[21px]',
          'transition-[box-shadow,border-color] duration-150 hover:border-transparent hover:shadow-[0_1px_6px_#20212435]',
          'focus-within:border-transparent focus-within:shadow-[0_1px_6px_#20212435]',
        )}
      >
        <input
          {...props}
          id={inputId}
          aria-describedby={describedBy}
          className={cn(
            'w-full min-w-0 flex-1 border-0 bg-transparent px-1 py-2.5 text-base text-[#202124] outline-none',
            '[&::-webkit-search-cancel-button]:cursor-pointer',
            className,
          )}
        />
        {action}
      </div>
      {hint && (
        <p
          className="mt-2 text-xs leading-normal wrap-anywhere text-[#70757a]"
          id={hintId}
        >
          {hint}
        </p>
      )}
    </div>
  );
};
