import { useMemo, useState } from 'react';

export function useProductSearch(products) {
  const [query, setQuery] = useState('');
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? products.filter((p) => p.name.toLowerCase().includes(q)) : products;
  }, [products, query]);
  return { query, setQuery, results };
}
