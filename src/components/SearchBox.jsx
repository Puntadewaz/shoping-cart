export function SearchBox({ value, onChange }) {
  return (
    <input
      className="search-box"
      type="search"
      placeholder="Search products..."
      aria-label="Search products"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
