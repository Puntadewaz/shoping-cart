import { ProductCard } from './ProductCard';

export function ProductList({ products, onAdd }) {
  if (products.length === 0) return <p className="empty">No products match your search.</p>;
  return (
    <div className="product-grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onAdd={onAdd} />
      ))}
    </div>
  );
}
