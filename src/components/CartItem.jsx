import { formatPrice } from '../utils';
import { QuantityStepper } from './QuantityStepper';

export function CartItem({ item, onQuantityChange, onRemove }) {
  return (
    <li className="cart-item">
      <img src={item.image} alt="" className="cart-thumb" loading="lazy" />
      <div className="cart-item-body">
        <div className="cart-item-info">
          <span className="cart-item-name">{item.name}</span>
          <span className="cart-item-subtotal tabular">{formatPrice(item.price * item.quantity)}</span>
        </div>
        <span className="cart-item-unit">{formatPrice(item.price)} / satuan</span>
        <div className="cart-item-controls">
          <QuantityStepper product={item} label={`Jumlah ${item.name}`} value={item.quantity} onChange={onQuantityChange} />
          <button type="button" className="remove-button" onClick={onRemove}>
            Hapus
          </button>
        </div>
      </div>
    </li>
  );
}
