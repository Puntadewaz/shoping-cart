import { useCart } from '../context/CartContext';

export function Header({ onOpenCart }) {
  const { totalQuantity } = useCart();
  const badge = totalQuantity > 99 ? '99+' : String(totalQuantity);
  return (
    <header className="header">
      <h1>Shop</h1>
      <button type="button" className="cart-button" onClick={onOpenCart} aria-label={`Keranjang, ${totalQuantity} item`}>
        <span aria-hidden="true">🛒</span>
        <span className="cart-badge" aria-hidden="true">{badge}</span>
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        Keranjang sekarang {totalQuantity} item
      </span>
    </header>
  );
}
