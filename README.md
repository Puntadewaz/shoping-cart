# Shopping Cart (React + Vite)

Frontend architecture test: a product list with a shopping cart, rebuilt in React.

## Run
```bash
npm install
npm run dev
```

## Features
1. **Confirmation dialog** before checkout and before removing an item (`ConfirmDialog` + `useConfirm`).
2. **Toast notification** when an item is added to the cart (`useToast`).
3. **Total quantity** shown in the header badge and the cart summary (derived in `CartContext`).
4. **Search box** that filters products by name (`useProductSearch`).
5. **Quantity fix**: product cards and cart items accept any whole number. Input is parsed with `Number()` and clamped to at least 1 in the reducer, which avoids the usual bug where string concatenation (`"1" + 1`) or a fixed `+1` step stops quantities from updating by multiples.

## Structure
- `src/context/CartContext.jsx`: cart state using `useReducer` + Context. Totals are derived with `useMemo`.
- `src/hooks/`: custom hooks (`useToast`, `useConfirm`, `useProductSearch`).
- `src/components/`: presentational components.
- `src/styles/index.css`: one stylesheet with CSS variables and a responsive grid layout.

## Note
The original `index.html` from the brief was not included with the assignment and the repository was empty, so the app was rebuilt from the task description.

## Penggunaan AI
- Kode awal (baseline React + Vite) dibuat dengan bantuan AI assistant (Claude) dari deskripsi tugas.
- Pengguna tetap bertanggung jawab memeriksa dan menguji hasil AI sebelum dipakai.
- Build diverifikasi dengan `npm run build`. Pengujian manual di browser dan kesesuaian dengan desain UI (AFO-276) belum divalidasi karena dokumen desain belum tersedia.
