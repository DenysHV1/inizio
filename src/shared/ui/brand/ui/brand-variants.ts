export const brandVariants = {
  small: {
    root: 'gap-2.5',
    mark: 'size-9 text-[15.48px]',
    name: 'text-[22px]',
    company: 'text-[9px]',
    arrow: 'w-[30px]',
  },
  medium: {
    root: 'gap-3.5',
    mark: 'size-12 text-[20.64px]',
    name: 'text-[28px]',
    company: 'text-[10px]',
    arrow: 'w-10',
  },
  large: {
    root: 'gap-[18px] max-[380px]:gap-[13px]',
    mark: 'size-[66px] text-[28.38px] max-[380px]:size-[54px] max-[380px]:text-[23.22px]',
    name: 'text-[38px] max-[380px]:text-[32px]',
    company: 'text-xs',
    arrow: 'w-[50px] max-[380px]:w-[34px]',
  },
} as const;
