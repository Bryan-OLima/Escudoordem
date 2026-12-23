import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react';

const TOAST_DURATION_MS = 2000;

interface ToastContextValue {
  message: string | null;
  showToast: (msg: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

/** Estado do aviso rápido (toast). O elemento visual é desenhado por `<ToastView />`. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setMessage(msg);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setMessage(null), TOAST_DURATION_MS);
  }, []);

  return <ToastContext.Provider value={{ message, showToast }}>{children}</ToastContext.Provider>;
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast deve ser usado dentro de ToastProvider.');
  return ctx;
}

/** Desenha o toast atual, se houver. Posicione onde o aviso deve entrar no DOM. */
export function ToastView() {
  const { message } = useToast();
  return message ? <div className="toast">{message}</div> : null;
}
