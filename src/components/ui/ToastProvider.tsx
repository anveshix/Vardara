import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

export type ToastVariant = 'info' | 'success' | 'warning' | 'error';

export interface ToastItem {
  id: string;
  message: string;
  variant: ToastVariant;
}

type ToastListener = (message: string, variant: ToastVariant) => void;

const listeners = new Set<ToastListener>();

export function showToast(message: string, variant: ToastVariant = 'info') {
  listeners.forEach((listener) => listener(message, variant));
}

interface ToastContextValue {
  notify: (message: string, variant?: ToastVariant) => void;
}

const ToastContext = createContext<ToastContextValue>({
  notify: showToast,
});

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const notify = useCallback(
    (message: string, variant: ToastVariant = 'info') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, message, variant }]);
      window.setTimeout(() => dismiss(id), 4500);
    },
    [dismiss]
  );

  useEffect(() => {
    listeners.add(notify);
    return () => {
      listeners.delete(notify);
    };
  }, [notify]);

  return (
    <ToastContext.Provider value={{ notify }}>
      {children}
      <div
        aria-live="polite"
        className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 max-w-sm w-[calc(100vw-2rem)] pointer-events-none font-nunito"
      >
        <AnimatePresence>
          {toasts.map((item) => {
            const styles =
              item.variant === 'error'
                ? 'bg-red-50 border-red-300 text-red-900'
                : item.variant === 'warning'
                ? 'bg-amber-50 border-amber-300 text-amber-900'
                : item.variant === 'success'
                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                : 'bg-white border-linden text-pine';

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.96 }}
                className={`pointer-events-auto flex items-start gap-2.5 p-3 rounded-xl border shadow-lg text-xs sm:text-sm font-semibold ${styles}`}
              >
                <span className="shrink-0 mt-0.5">
                  {item.variant === 'success' ? (
                    <CheckCircle2 size={16} className="text-emerald-600" />
                  ) : item.variant === 'error' || item.variant === 'warning' ? (
                    <AlertCircle size={16} className={item.variant === 'error' ? 'text-red-600' : 'text-amber-600'} />
                  ) : (
                    <Info size={16} className="text-moss" />
                  )}
                </span>
                <span className="flex-1 leading-snug">{item.message}</span>
                <button
                  type="button"
                  onClick={() => dismiss(item.id)}
                  aria-label="Dismiss notification"
                  className="shrink-0 opacity-60 hover:opacity-100 cursor-pointer"
                >
                  <X size={14} />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
