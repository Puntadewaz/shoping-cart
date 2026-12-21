export function SearchBox({ value, onChange, onClear }) {
  return (
    <div className="search">
      <label htmlFor="product-search" className="sr-only">
        Cari produk
      </label>
      <input
        id="product-search"
        className="search-input"
        type="search"
        placeholder="Cari produk…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && value) {
            e.preventDefault();
            onClear();
          }
        }}
      />
      {value && (
        <button type="button" className="search-clear" aria-label="Hapus pencarian" onClick={onClear}>
          ×
        </button>
      )}
    </div>
  );
}
