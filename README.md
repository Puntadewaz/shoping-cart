# Shopping Cart (React + Vite)

Frontend architecture test: a product list with a shopping cart, built with React. Design spec: AFO-276. Structure: AFO-277.

## Run
```bash
npm install
npm run dev     # development
npm run build   # production build (must pass before commit)
```

## Features
1. **Confirmation dialog** before checkout and before removing an item. `ConfirmDialog` is an `alertdialog`; focus starts on the safe button (Batal / Kembali), Esc and backdrop close it, focus returns to the trigger.
2. **Toast** when an item is added: check icon + text + "Lihat keranjang" (scrolls to the cart). Auto-dismiss after 4 s, paused on hover or focus, max 3 visible (`useToast`, `Toast`).
3. **Total quantity**: header badge shows total units (`99+` cap, `aria-hidden`; the button has the full label). Cart footer shows "Total N item". A `sr-only` live region announces changes.
4. **Search**: `<input type="search">` with a visible-on-focus label, 200 ms debounce, whitespace-trimmed and case-insensitive match, clear button and Esc to clear, result count, empty state with "Hapus pencarian" (`useProductSearch`).
5. **Quantity**: `QuantityStepper` accepts any whole number. Typed input is validated on blur or Enter:
   - not a multiple of `step` → rounded, with the message "Dibulatkan ke kelipatan N.";
   - above `stock` → capped, with the message "Stok tersisa N.";
   - not a number → reverted, with the message "Masukkan angka.".
   Rules live in `src/quantity.js` and are re-checked in the cart reducer. The old bug (string concatenation / fixed `+1`) is fixed by parsing input with `Number()` and validating every change.

## Data
`src/data/products.js`: `step` (default 1 = free number) and `stock` (0 = sold out). The data is demo data.

## Structure
- `src/quantity.js`: pure quantity rules (`validateQuantity`). Easy to unit test.
- `src/context/CartContext.jsx`: cart state with `useReducer` and Context. Totals are derived with `useMemo`.
- `src/hooks/`: `useToast`, `useConfirm`, `useProductSearch`.
- `src/components/`: presentational components (`Header`, `SearchBox`, `ProductList`, `ProductCard`, `QuantityStepper`, `Cart`, `CartItem`, `ConfirmDialog`, `ToastContainer`, `Toast`).
- `src/styles/index.css`: design tokens in three layers (primitive → semantic → component). Light is the default; `[data-theme="dark"]` is defined but there is no toggle yet. Reduced motion is respected.

## Deviations from the design (AFO-276), on purpose
- **No separate cart page or tablet drawer.** The repo has no routing. On desktop the cart is a sticky side panel; on mobile it sits below the products.
- **No loading state in checkout.** Checkout is a simulation and runs synchronously. Add a loading and error state when there is a real request.
- **Toasts:** when there are more than 3, the oldest one is dropped. The design says "condensed". Not implemented.
- **Search** sits above the grid on all sizes, not in the header.
- **Stock check on add:** the cart caps quantity at stock, but a toast still shows when the cap was hit.

## Known gaps (not verified)
- Only `npm run build` was run. The five features were not tested manually in a browser.
- Color-blind check: the design notes that danger and success are not distinguishable for deuteranopia. The design mitigates with icon + text + shape. Not validated.
- No automated tests. Adding a test runner is a new dependency and was not added.

## Penggunaan AI
- Kode awal (baseline React + Vite) dan revisi fitur ini dibuat dengan bantuan AI assistant (Claude) dari deskripsi tugas dan spesifikasi desain AFO-276.
- Pengguna tetap bertanggung jawab memeriksa dan menguji hasil AI sebelum dipakai.
- Build diverifikasi dengan `npm run build`. Logika kuantitas diverifikasi dengan pengecekan manual terhadap `src/quantity.js`. Pengujian manual di browser dan validasi kontras serta buta warna belum dilakukan.
