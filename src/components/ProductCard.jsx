import { useState } from 'react';
import { formatPrice } from '../utils';
import { QuantityStepper } from './QuantityStepper';

export function ProductCard({ product, onAdd }) {
  const step = product.step ?? 1;
  const soldOut = product.stock === 0;
  const [quantity, setQuantity] = useState(step);

  return (
    <article className="product-card">
      <img src={product.image} alt="" loading="lazy" />
      <h3>{product.name}</h3>
      <p className="price">{formatPrice(product.price)}</p>
      <QuantityStepper product={product} label={`Jumlah ${product.name}`} value={quantity} onChange={setQuantity} />
      <button
        type="button"
        className="add-button"
        disabled={soldOut}
        onClick={() => {
          onAdd(product, quantity);
          setQuantity(step);
        }}
      >
        {soldOut ? 'Stok habis' : 'Tambah ke keranjang'}
      </button>
    </article>
  );
}
