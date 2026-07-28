import { ButtonHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';
export function Button({ className, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) { return <button className={cn('rounded-xl bg-ink px-4 py-2 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-900', className)} {...props} />; }
