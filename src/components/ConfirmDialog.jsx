import { useEffect } from 'react';

export function ConfirmDialog({ dialog, onCancel, onConfirm }) {
  useEffect(() => {
    if (!dialog) return;
    const onKey = (e) => e.key === 'Escape' && onCancel();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [dialog, onCancel]);

  if (!dialog) return null;
  return (
    <div className="dialog-backdrop" onClick={onCancel}>
      <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title" onClick={(e) => e.stopPropagation()}>
        <h3 id="dialog-title">{dialog.title}</h3>
        <p>{dialog.message}</p>
        <div className="dialog-actions">
          <button className="secondary" onClick={onCancel}>Cancel</button>
          <button onClick={onConfirm} autoFocus>{dialog.confirmLabel ?? 'OK'}</button>
        </div>
      </div>
    </div>
  );
}
