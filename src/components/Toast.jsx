import { useEffect, useRef } from 'react';
import { TOAST_DURATION_MS } from '../hooks/useToast';

// Auto-dismisses after TOAST_DURATION_MS. Hover or focus pauses the timer,
// leaving it resumes with the time that was left.
export function Toast({ toast, onDismiss }) {
  const remaining = useRef(TOAST_DURATION_MS);
  const startedAt = useRef(0);
  const timer = useRef(null);

  const start = () => {
    clearTimeout(timer.current);
    startedAt.current = Date.now();
    timer.current = setTimeout(() => onDismiss(toast.id), remaining.current);
  };
  const pause = () => {
    clearTimeout(timer.current);
    remaining.current -= Date.now() - startedAt.current;
  };

  useEffect(() => {
    start();
    return () => clearTimeout(timer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="toast" onMouseEnter={pause} onMouseLeave={start} onFocus={pause} onBlur={start}>
      <span className="toast-icon" aria-hidden="true">✓</span>
      <span className="toast-message">{toast.message}</span>
      {toast.action && (
        <button type="button" className="toast-action" onClick={toast.action.onClick}>
          {toast.action.label}
        </button>
      )}
      <button type="button" className="toast-close" aria-label="Tutup notifikasi" onClick={() => onDismiss(toast.id)}>
        ×
      </button>
    </div>
  );
}
