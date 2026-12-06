import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Drink } from "../types/Drink";

export type CartState = {
  items: Drink[];
};

const initialState: CartState = { items: [] };

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<Drink>) {
      if (!state.items.some((i) => i.id === action.payload.id)) {
        state.items.push(action.payload);
      }
    },

    removeFromCart(state, action: PayloadAction<string>) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
  },
});

export const selectCartCount = (state: { cart: CartState }) =>
  state.cart.items.length;
export const selectCartTotal = (state: { cart: CartState }) =>
  state.cart.items.reduce((sum, i) => sum + i.price, 0);

export const { addToCart, removeFromCart } = cartSlice.actions;
export const cartReducer = cartSlice.reducer;
