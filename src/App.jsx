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
  const { query, setQuery, results } = useProductSearch(PRODUCTS);
  const { toasts, showToast } = useToast();
  const { dialog, confirm, close, accept } = useConfirm();

  const handleAdd = (product, quantity) => {
    addItem(product, quantity);
    const qty = Math.max(1, Math.floor(Number(quantity)) || 1);
    showToast(`Added ${qty} × ${product.name} to cart`);
  };

  return (
    <>
      <Header />
      <main className="layout">
        <section>
          <SearchBox value={query} onChange={setQuery} />
          <ProductList products={results} onAdd={handleAdd} />
        </section>
        <Cart confirm={confirm} onCheckedOut={() => showToast('Checkout successful!')} />
      </main>
      <ConfirmDialog dialog={dialog} onCancel={close} onConfirm={accept} />
      <ToastContainer toasts={toasts} />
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
