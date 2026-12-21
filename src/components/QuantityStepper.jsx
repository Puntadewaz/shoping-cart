import { useEffect, useId, useState } from 'react';
import { validateQuantity } from '../quantity';

// Controlled by `value` (number). Typed input is validated on blur or Enter:
// rounded to the product's step with a message, capped at stock, or reverted.
export function QuantityStepper({ product, label, value, onChange }) {
  const step = product.step ?? 1;
  const stock = product.stock ?? Infinity;
  const soldOut = stock === 0;
  const [draft, setDraft] = useState(String(value));
  const [message, setMessage] = useState(null);
  const messageId = useId();

  useEffect(() => {
    setDraft(String(value));
  }, [value]);

  const commit = (raw) => {
    const result = validateQuantity(raw, { step, stock });
    if (!result.quantity) {
      setDraft(String(value));
      setMessage(result.message);
      return;
    }
    if (result.quantity !== value) onChange(result.quantity);
    setDraft(String(result.quantity));
    setMessage(result.message);
  };

  const canDecrease = value - step >= step;
  const canIncrease = value + step <= stock;

  return (
    <div className="stepper-wrap">
      <div className="stepper">
        <button
          type="button"
          className="stepper-btn"
          aria-label={`Kurangi ${label}`}
          disabled={soldOut || !canDecrease}
          onClick={() => commit(value - step)}
        >
          −
        </button>
        <input
          type="text"
          inputMode="numeric"
          className="stepper-input"
          aria-label={label}
          aria-describedby={message ? messageId : undefined}
          value={draft}
          disabled={soldOut}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={() => commit(draft)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              commit(draft);
            }
          }}
        />
        <button
          type="button"
          className="stepper-btn"
          aria-label={`Tambah ${label}`}
          disabled={soldOut || !canIncrease}
          onClick={() => commit(value + step)}
        >
          +
        </button>
      </div>
      {message && (
        <p id={messageId} className="field-message" role="status">
          {message}
        </p>
      )}
    </div>
  );
}
