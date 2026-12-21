// Quantity rules from AFO-276 (F5): a valid quantity is a multiple of `step`
// and never exceeds `stock`. Missing step defaults to 1 (free number);
// missing stock means unlimited.

const toStep = (step) => {
  const n = Math.floor(Number(step));
  return Number.isFinite(n) && n >= 1 ? n : 1;
};

const toMaxStock = (stock) => {
  if (stock === undefined || stock === null) return Infinity;
  const n = Math.floor(Number(stock));
  return Number.isFinite(n) && n >= 0 ? n : 0;
};

// Returns { quantity, message }.
// quantity: null = input is not a number, 0 = cannot be bought, otherwise a valid quantity.
export function validateQuantity(raw, { step, stock } = {}) {
  const s = toStep(step);
  const max = toMaxStock(stock);

  if (max === 0) return { quantity: 0, message: 'Stok habis.' };

  if (typeof raw === 'string' && raw.trim() === '') {
    return { quantity: null, message: 'Masukkan angka.' };
  }
  const num = Number(raw);
  if (!Number.isFinite(num)) return { quantity: null, message: 'Masukkan angka.' };
  if (num <= 0) return { quantity: null, message: 'Minimal 1.' };

  let quantity = Math.max(s, Math.round(num / s) * s);
  let message = quantity !== num ? `Dibulatkan ke kelipatan ${s}.` : null;

  if (quantity > max) {
    const capped = Math.floor(max / s) * s;
    if (capped === 0) {
      return { quantity: 0, message: `Stok tersisa ${max}, kurang dari kelipatan ${s}.` };
    }
    return { quantity: capped, message: `Stok tersisa ${max}.` };
  }
  return { quantity, message };
}
