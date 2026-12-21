import { ProductCard } from './ProductCard';

export function ProductList({ products, query, onAdd, onClearSearch }) {
  if (products.length === 0) {
    return query ? (
      <div className="empty-state">
        <p className="empty-title">Tidak ada produk untuk "{query}".</p>
        <p>Coba kata kunci lain atau hapus pencarian.</p>
        <button type="button" className="secondary" onClick={onClearSearch}>
          Hapus pencarian
        </button>
      </div>
    ) : (
      <p className="empty-state">Belum ada produk.</p>
    );
  }
  return (
    <>
      <div className="product-grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} onAdd={onAdd} />
        ))}
      </div>
      {query && (
        <p className="result-count" aria-live="polite">
          Menampilkan {products.length} produk untuk "{query}"
        </p>
      )}
    </>
  );
}
