import { RootState } from "@/store";
import { createSelector } from "@reduxjs/toolkit";

export const getCartQuantitySelector = createSelector(
  (state: RootState) => state.cart.cartItems,
  (cartItems) => {
    const totalQuantity = cartItems.reduce((total, item) => {
      return total + item.quantity!;
    }, 0);
    return totalQuantity;
  },
);

export const getItemQuantitySelector = (
  productId: string,
  variantId?: string,
) =>
  createSelector(
    (state: RootState) => state.cart.cartItems,
    (cartItems) => {
      return (
        cartItems.find(
          (item) =>
            item.productId === productId && item.variantId === variantId,
        )?.quantity || 0
      );
    },
  );

export const getItemTotalPriceSelector = (productId: string) =>
  createSelector(
    (state: RootState) => state.cart.cartItems,
    (cartItems) => {
      return cartItems
        .filter((item) => item.productId === productId)
        .reduce((total, item) => {
          const price = item.price - (item.discount || 0);
          return total + price * (item.quantity || 1);
        }, 0);
    },
  );

  

export const getCartSubtotalSelector = createSelector(
  (state: RootState) => state.cart.cartItems,
  (cartItems) =>
    cartItems.reduce((acc, item) => acc + item.price * (item.quantity || 1), 0),
);

export const getCartTotalDiscountSelector = createSelector(
  (state: RootState) => state.cart.cartItems,
  (cartItems) =>
    cartItems.reduce(
      (acc, item) => acc + (item.discount || 0) * (item.quantity || 1),
      0,
    ),
);

export const getCartFinalTotalSelector = createSelector(
  getCartSubtotalSelector,
  getCartTotalDiscountSelector,
  (subtotal, discount) => subtotal - discount,
);
