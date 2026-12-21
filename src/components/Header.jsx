import { useCart } from '../context/CartContext';

export function Header() {
  const { totalQuantity } = useCart();
  return (
    <header className="header">
      <h1>Shop</h1>
      <span className="cart-badge" aria-label={`${totalQuantity} items in cart`}>🛒 {totalQuantity}</span>
    </header>
  );
}
