import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils';
import { CartItem } from './CartItem';

export function Cart({ confirm, onCheckedOut, onBrowse }) {
  const { items, totalQuantity, totalPrice, setQuantity, removeItem, clearCart } = useCart();
  const empty = items.length === 0;

  const askRemove = (item) =>
    confirm({
      variant: 'remove',
      title: `Hapus ${item.name} dari keranjang?`,
      message: `Jumlah ${item.quantity} item akan dihapus. Anda bisa menambahkannya lagi nanti.`,
      cancelLabel: 'Batal',
      confirmLabel: 'Hapus',
      onConfirm: () => removeItem(item.id),
    });

  const askCheckout = () =>
    confirm({
      variant: 'checkout',
      title: 'Lanjutkan checkout?',
      message: `${totalQuantity} item · total ${formatPrice(totalPrice)}`,
      note: 'Ini simulasi; tidak ada pembayaran yang diproses.',
      cancelLabel: 'Kembali',
      confirmLabel: 'Ya, checkout',
      onConfirm: () => {
        clearCart();
        onCheckedOut();
      },
    });

  return (
    <aside className="cart" id="cart" tabIndex={-1} aria-labelledby="cart-title">
      <h2 id="cart-title">Keranjang</h2>
      {empty ? (
        <div className="empty-state">
          <p className="empty-title">Keranjang masih kosong</p>
          <p>Tambahkan produk untuk mulai belanja.</p>
          <button type="button" className="secondary" onClick={onBrowse}>
            Lihat produk
          </button>
        </div>
      ) : (
        <ul className="cart-list">
          {items.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onQuantityChange={(q) => setQuantity(item.id, q)}
              onRemove={() => askRemove(item)}
            />
          ))}
        </ul>
      )}
      <div className="cart-footer">
        <div className="cart-summary">
          <span>Total {totalQuantity} item</span>
          <strong className="tabular">{formatPrice(totalPrice)}</strong>
        </div>
        {empty && <p className="field-message">Tambahkan produk dulu sebelum checkout.</p>}
        <button type="button" className="checkout" disabled={empty} onClick={askCheckout}>
          Checkout
        </button>
      </div>
    </aside>
  );
}
