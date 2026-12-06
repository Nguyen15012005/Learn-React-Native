import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Drink } from "../types/Drink";

export type CartState = { items: Drink[] }; //khởi tạo danh sách sản phẩm => items

const initialState: CartState = { items: [] };

// trong redux toolkit luôn có 3 giá trị trong slice là : name, initialState (giá trị ban đầu thường sẽ là dữ liệu trống), reducers (các hành động/ chức năng crud)
const cartSlice = createSlice({
  name: "cart",
  initialState,
  //Câu 9 a
  reducers: {
    // thêm sản phẩm vào giỏ hàng
    addToCart(state, action: PayloadAction<Drink>) {
      // không thêm trùng
      if (!state.items.some((i) => i.id === action.payload.id)) {
        state.items.push(action.payload);
      }
    },

    // xóa sản phẩm khỏi giỏ hàng
    removeFromCart(state, action: PayloadAction<string>) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
  },
});

// === Selector : câu 10 a
export const selectCartCount = (state: { cart: CartState }) =>
  state.cart.items.length;
export const selectCartTotal = (state: { cart: CartState }) =>
  state.cart.items.reduce((sum, i) => sum + i.price, 0);

// === EXPORT : luôn luôn phải export cái tên hành động bên trong reducers mới sài được  === //
export const { addToCart, removeFromCart } = cartSlice.actions;
export const cartReducer = cartSlice.reducer; // export cái này để cho store nhận được
