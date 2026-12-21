import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils';
import { CartItem } from './CartItem';

export function Cart({ confirm, onCheckedOut }) {
  const { items, totalQuantity, totalPrice, setQuantity, removeItem, clearCart } = useCart();

  const askRemove = (item) =>
    confirm({
      title: 'Remove item',
      message: `Remove "${item.name}" from your cart?`,
      confirmLabel: 'Remove',
      onConfirm: () => removeItem(item.id),
    });

  const askCheckout = () =>
    confirm({
      title: 'Confirm checkout',
      message: `Checkout ${totalQuantity} item(s) for ${formatPrice(totalPrice)}?`,
      confirmLabel: 'Checkout',
      onConfirm: () => {
        clearCart();
        onCheckedOut();
      },
    });

  return (
    <aside className="cart">
      <h2>Cart ({totalQuantity})</h2>
      {items.length === 0 ? (
        <p className="empty">Your cart is empty.</p>
      ) : (
        <>
          <ul className="cart-list">
            {items.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onQuantityChange={(q) => setQuantity(item.id, q)}
                onRemove={() => askRemove(item)}
              />
            ))}
          </ul>
          <div className="cart-summary">
            <span>Total items: {totalQuantity}</span>
            <strong>{formatPrice(totalPrice)}</strong>
          </div>
          <button className="checkout" onClick={askCheckout}>Checkout</button>
        </>
      )}
    </aside>
  );
}
