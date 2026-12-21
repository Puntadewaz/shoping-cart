import { formatPrice } from '../utils';

export function CartItem({ item, onQuantityChange, onRemove }) {
  return (
    <li className="cart-item">
      <div className="cart-item-info">
        <span className="cart-item-name">{item.name}</span>
        <span className="cart-item-price">{formatPrice(item.price * item.quantity)}</span>
      </div>
      <div className="cart-item-controls">
        <button aria-label="Decrease" disabled={item.quantity <= 1} onClick={() => onQuantityChange(item.quantity - 1)}>−</button>
        <input
          type="number"
          min="1"
          aria-label={`Quantity of ${item.name}`}
          value={item.quantity}
          onChange={(e) => onQuantityChange(e.target.value)}
        />
        <button aria-label="Increase" onClick={() => onQuantityChange(item.quantity + 1)}>+</button>
        <button className="danger" onClick={onRemove}>Remove</button>
      </div>
    </li>
  );
}
