import { productsApi } from './api.ts';
import type { RootState } from './store.ts';

export const selectCartItems = (state: RootState) => state.cart.items;

export const selectCartCount = (state: RootState) =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0);

export const selectCartItemQuantity = (state: RootState, id: number) =>
  state.cart.items.find((item) => item.id === id)?.quantity ?? 0;

export const selectProductById = (state: RootState, id: number) =>
  productsApi.endpoints.getProductById.select(id)(state).data;

export const selectProducts = (state: RootState) =>
  productsApi.endpoints.getProducts.select()(state).data;

export const selectCartTotal = (state: RootState) => {
  const products = selectProducts(state);
  return state.cart.items.reduce((total, item) => {
    const product =
      selectProductById(state, item.id) ?? products?.find((entry) => entry.id === item.id);
    return total + (product?.price ?? 0) * item.quantity;
  }, 0);
};
