import { useCallback, useState } from 'react';

// Holds one pending confirmation: { title, message, onConfirm }.
export function useConfirm() {
  const [dialog, setDialog] = useState(null);
  const confirm = useCallback((options) => setDialog(options), []);
  const close = useCallback(() => setDialog(null), []);
  const accept = useCallback(() => {
    dialog?.onConfirm();
    setDialog(null);
  }, [dialog]);
  return { dialog, confirm, close, accept };
}
