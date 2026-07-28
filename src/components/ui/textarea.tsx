import { TextareaHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';
export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) { return <textarea className={cn('min-h-24 w-full rounded-xl border border-black/10 bg-white px-3 py-2 text-sm outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100', className)} {...props} />; }
