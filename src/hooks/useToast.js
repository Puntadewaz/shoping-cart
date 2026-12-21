import { useCallback, useRef, useState } from 'react';

export const MAX_TOASTS = 3;
export const TOAST_DURATION_MS = 4000;

// Toasts are { id, message, action? }. The oldest one is dropped beyond MAX_TOASTS.
export function useToast() {
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(0);

  const showToast = useCallback((toast) => {
    const id = nextId.current++;
    setToasts((t) => [...t, { id, ...toast }].slice(-MAX_TOASTS));
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((t) => t.filter((x) => x.id !== id));
  }, []);

  return { toasts, showToast, dismissToast };
}
