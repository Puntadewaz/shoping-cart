import { createContext, useContext, useMemo, useReducer } from 'react';
import { validateQuantity } from '../quantity';

const CartContext = createContext(null);

// The reducer is the last line of defence: every quantity is validated against
// the product's step and stock, whatever the UI sent.
function cartReducer(items, action) {
  switch (action.type) {
    case 'add': {
      const current = items.find((i) => i.id === action.product.id)?.quantity ?? 0;
      const { quantity } = validateQuantity(current + Number(action.quantity ?? 1), action.product);
      if (!quantity || quantity === current) return items;
      if (current > 0) {
        return items.map((i) => (i.id === action.product.id ? { ...i, quantity } : i));
      }
      return [...items, { ...action.product, quantity }];
    }
    case 'setQuantity': {
      const target = items.find((i) => i.id === action.id);
      if (!target) return items;
      const { quantity } = validateQuantity(action.quantity, target);
      if (!quantity) return items;
      return items.map((i) => (i.id === action.id ? { ...i, quantity } : i));
    }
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
