import { createContext, type ReactNode, useCallback, useContext, useMemo, useState } from 'react';

type Toast = { id: string; message: string };
const ToastContext = createContext<{ toast: (message: string) => void } | null>(null);
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toast = useCallback((message: string) => { const id = crypto.randomUUID(); setToasts((items) => [...items, { id, message }]); window.setTimeout(() => setToasts((items) => items.filter((item) => item.id !== id)), 3500); }, []);
  const value = useMemo(() => ({ toast }), [toast]);
  return <ToastContext.Provider value={value}>{children}<div className="fixed bottom-4 right-4 z-[60] space-y-2">{toasts.map((item) => <div key={item.id} className="rounded-2xl bg-ink px-4 py-3 text-sm font-medium text-white shadow-soft">{item.message}</div>)}</div></ToastContext.Provider>;
}
export function useToast() { const context = useContext(ToastContext); if (!context) throw new Error('useToast must be used inside ToastProvider.'); return context; }
