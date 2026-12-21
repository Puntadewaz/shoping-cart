import { useCallback } from 'react';
import { CartProvider, useCart } from './context/CartContext';
import { PRODUCTS } from './data/products';
import { useConfirm } from './hooks/useConfirm';
import { useProductSearch } from './hooks/useProductSearch';
import { useToast } from './hooks/useToast';
import { Header } from './components/Header';
import { SearchBox } from './components/SearchBox';
import { ProductList } from './components/ProductList';
import { Cart } from './components/Cart';
import { ConfirmDialog } from './components/ConfirmDialog';
import { ToastContainer } from './components/ToastContainer';

function Shop() {
  const { addItem } = useCart();
  const { query, setQuery, clearQuery, results, appliedQuery } = useProductSearch(PRODUCTS);
  const { toasts, showToast, dismissToast } = useToast();
  const { dialog, confirm, close, accept } = useConfirm();

  const focusCart = useCallback(() => {
    const cart = document.getElementById('cart');
    cart?.scrollIntoView({ block: 'start' });
    cart?.focus({ preventScroll: true });
  }, []);

  const focusSearch = useCallback(() => {
    document.getElementById('product-search')?.focus();
  }, []);

  const handleAdd = (product, quantity) => {
    addItem(product, quantity);
    showToast({
      message: (
        <>
          <strong>{product.name}</strong> ditambahkan ke keranjang
        </>
      ),
      action: { label: 'Lihat keranjang', onClick: focusCart },
    });
  };

  return (
    <>
      <Header onOpenCart={focusCart} />
      <main className="layout">
        <section className="catalog" aria-labelledby="products-title">
          <h2 id="products-title">Produk</h2>
          <SearchBox value={query} onChange={setQuery} onClear={clearQuery} />
          <ProductList products={results} query={appliedQuery} onAdd={handleAdd} onClearSearch={clearQuery} />
        </section>
        <Cart
          confirm={confirm}
          onBrowse={focusSearch}
          onCheckedOut={() => showToast({ message: 'Checkout simulasi berhasil. Tidak ada pembayaran yang diproses.' })}
        />
      </main>
      <ConfirmDialog dialog={dialog} onCancel={close} onConfirm={accept} />
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </>
  );
}

export default function App() {
  return (
    <CartProvider>
      <Shop />
    </CartProvider>
  );
}
