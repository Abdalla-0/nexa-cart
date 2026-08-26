import { CartState } from "@/lib/types";
import { createSlice } from "@reduxjs/toolkit";

const initialState: CartState = {
  cartItems: [],
  isLoading: false,
};
export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addCartItem: (state, action) => {
      const existingItem = state.cartItems.find(
        (item) =>
          item.productId === action.payload.productId &&
          item.variantId === action.payload.variantId,
      );
      if (existingItem) {
        existingItem.quantity = (existingItem.quantity || 0) + 1;
      } else {
        state.cartItems.push({ ...action.payload, quantity: 1 });
      }
    },
    minusCartItem: (state, action) => {
      const existingItem = state.cartItems.find(
        (item) =>
          item.productId === action.payload.productId &&
          item.variantId === action.payload.variantId,
      );
      if (existingItem) {
        if (existingItem.quantity! <= 1) {
          state.cartItems = state.cartItems.filter(
            (item) =>
              !(
                item.productId === action.payload.productId &&
                item.variantId === action.payload.variantId
              ),
          );
        } else {
          existingItem.quantity! -= 1;
        }
      }
    },
    removeCartItem: (state, action) => {
      state.cartItems = state.cartItems.filter(
        (item) =>
          !(
            item.productId === action.payload.productId &&
            item.variantId === action.payload.variantId
          ),
      );
    },
    ClearCart: (state) => {
      state.cartItems = [];
    },
  },
});

export const { addCartItem, minusCartItem, removeCartItem, ClearCart } =
  cartSlice.actions;
export default cartSlice.reducer;
