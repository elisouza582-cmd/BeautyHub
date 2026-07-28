import { HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';
export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) { return <div className={cn('rounded-3xl border border-black/5 bg-white/85 p-5 shadow-soft backdrop-blur', className)} {...props} />; }
