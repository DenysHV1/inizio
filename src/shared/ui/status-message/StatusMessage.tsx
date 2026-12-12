import type { ReactNode } from 'react';
import { cn } from '@/shared/lib/classes';

type StatusMessageProps = { children: ReactNode; tone?: 'neutral' | 'error' };
export const StatusMessage = ({
  children,
  tone = 'neutral',
}: StatusMessageProps) => (
  <p
    role={tone === 'error' ? 'alert' : undefined}
    className={cn(
      'my-6 rounded-lg px-[18px] py-4 text-sm leading-[1.6] wrap-anywhere',
      tone === 'error'
        ? 'bg-[#fceeea] text-[#873527]'
        : 'bg-[#f8f9fa] text-[#5f6368]',
    )}
  >
    {children}
  </p>
);
