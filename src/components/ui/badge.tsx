import { HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';
export function Badge({ className, ...props }: HTMLAttributes<HTMLSpanElement>) { return <span className={cn('inline-flex rounded-full bg-brand-100 px-2.5 py-1 text-xs font-medium text-brand-900', className)} {...props} />; }
