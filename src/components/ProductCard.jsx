import { useState } from 'react';
import { formatPrice } from '../utils';

export function ProductCard({ product, onAdd }) {
  const [quantity, setQuantity] = useState(1);
  return (
    <article className="product-card">
      <img src={product.image} alt={product.name} loading="lazy" />
      <h3>{product.name}</h3>
      <p className="price">{formatPrice(product.price)}</p>
      <div className="product-actions">
        <input
          type="number"
          min="1"
          aria-label={`Quantity of ${product.name}`}
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
        <button
          onClick={() => {
            onAdd(product, quantity);
            setQuantity(1);
          }}
        >
          Add to cart
        </button>
      </div>
    </article>
  );
}
