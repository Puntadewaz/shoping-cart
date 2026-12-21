import { createContext, useContext, useMemo, useReducer } from 'react';

const CartContext = createContext(null);

// Quantities are always parsed and clamped here, so the UI can pass raw input values.
const toQty = (value) => {
  const n = Math.floor(Number(value));
  return Number.isFinite(n) && n > 0 ? n : 1;
};

function cartReducer(items, action) {
  switch (action.type) {
    case 'add': {
      const qty = toQty(action.quantity ?? 1);
      const existing = items.find((i) => i.id === action.product.id);
      if (existing) {
        return items.map((i) => (i.id === existing.id ? { ...i, quantity: i.quantity + qty } : i));
      }
      return [...items, { ...action.product, quantity: qty }];
    }
    case 'setQuantity':
      return items.map((i) => (i.id === action.id ? { ...i, quantity: toQty(action.quantity) } : i));
    case 'remove':
      return items.filter((i) => i.id !== action.id);
    case 'clear':
      return [];
    default:
      return items;
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, []);

  const value = useMemo(() => {
    const totalQuantity = items.reduce((sum, i) => sum + i.quantity, 0);
    const totalPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    return {
      items,
      totalQuantity,
      totalPrice,
      addItem: (product, quantity) => dispatch({ type: 'add', product, quantity }),
      setQuantity: (id, quantity) => dispatch({ type: 'setQuantity', id, quantity }),
      removeItem: (id) => dispatch({ type: 'remove', id }),
      clearCart: () => dispatch({ type: 'clear' }),
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
