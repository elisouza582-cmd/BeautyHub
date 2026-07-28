import { SelectHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';
export function Select({ className, ...props }: SelectHTMLAttributes<HTMLSelectElement>) { return <select className={cn('w-full rounded-xl border border-black/10 bg-white px-3 py-2 text-sm outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100', className)} {...props} />; }
