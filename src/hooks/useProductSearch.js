import { useCallback, useEffect, useMemo, useState } from 'react';

export const SEARCH_DEBOUNCE_MS = 200;

// Trims and collapses whitespace; keeps case for display.
export const cleanQuery = (text) => text.trim().replace(/\s+/g, ' ');

// Filters on the debounced query so typing does not re-filter on every key.
export function useProductSearch(products) {
  const [query, setQuery] = useState('');
  const [appliedQuery, setAppliedQuery] = useState('');

  useEffect(() => {
    const id = setTimeout(() => setAppliedQuery(cleanQuery(query)), SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(id);
  }, [query]);

  const clearQuery = useCallback(() => {
    setQuery('');
    setAppliedQuery('');
  }, []);

  const results = useMemo(() => {
    const q = appliedQuery.toLowerCase();
    return q ? products.filter((p) => p.name.toLowerCase().includes(q)) : products;
  }, [products, appliedQuery]);

  return { query, setQuery, clearQuery, results, appliedQuery };
}
