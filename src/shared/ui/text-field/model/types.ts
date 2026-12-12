import type { InputHTMLAttributes, ReactNode } from 'react';
export type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  hideLabel?: boolean;
  hint?: string;
  action?: ReactNode;
};
