import { useEffect, useId, useRef } from 'react';

// Dialog contract: { title, message, note?, cancelLabel, confirmLabel, onConfirm, variant }.
// variant 'remove' = destructive (danger button). Focus starts on the safe cancel button.
export function ConfirmDialog({ dialog, onCancel, onConfirm }) {
  const titleId = useId();
  const descId = useId();
  const dialogRef = useRef(null);
  const cancelRef = useRef(null);

  useEffect(() => {
    if (!dialog) return undefined;
    const returnTo = document.activeElement;
    cancelRef.current?.focus();
    return () => returnTo?.focus?.();
  }, [dialog]);

  useEffect(() => {
    if (!dialog) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        onCancel();
        return;
      }
      if (e.key !== 'Tab') return;
      const focusable = dialogRef.current?.querySelectorAll('button:not(:disabled)');
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [dialog, onCancel]);

  if (!dialog) return null;
  const isDestructive = dialog.variant === 'remove';

  return (
    <div className="dialog-backdrop" onClick={onCancel}>
      <div
        ref={dialogRef}
        className="dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        onClick={(e) => e.stopPropagation()}
      >
        <h3 id={titleId}>{dialog.title}</h3>
        <p id={descId}>{dialog.message}</p>
        {dialog.note && <p className="dialog-note">{dialog.note}</p>}
        <div className="dialog-actions">
          <button ref={cancelRef} type="button" className="secondary" onClick={onCancel}>
            {dialog.cancelLabel}
          </button>
          <button type="button" className={isDestructive ? 'danger' : 'primary'} onClick={onConfirm}>
            {dialog.confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
