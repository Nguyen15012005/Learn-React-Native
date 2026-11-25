import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Drink } from '../components/DrinkCard';

export type CartState = { items: Drink[] };

const initialState: CartState = { items: [] };

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<Drink>) {
      // không thêm trùng
      if (!state.items.some((i) => i.id === action.payload.id)) {
        state.items.push(action.payload);
      }
    },
    removeFromCart(state, action: PayloadAction<string>) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
  },
});

export const { addToCart, removeFromCart } = cartSlice.actions;

// Selectors
export const selectCartCount = (state: { cart: CartState }) =>
  state.cart.items.length;
export const selectCartTotal = (state: { cart: CartState }) =>
  state.cart.items.reduce((sum, i) => sum + i.price, 0);

export default cartSlice.reducer;