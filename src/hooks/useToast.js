import { useCallback, useRef, useState } from 'react';

export function useToast(duration = 2500) {
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(0);

  const showToast = useCallback(
    (message) => {
      const id = nextId.current++;
      setToasts((t) => [...t, { id, message }]);
      setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), duration);
    },
    [duration],
  );

  return { toasts, showToast };
}
