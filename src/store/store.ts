import { configureStore } from '@reduxjs/toolkit';
import { productsApi } from './api.ts';
import cartReducer from './cartSlice.ts';
import { loadCartItems, saveCartItems } from './persistence.ts';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    [productsApi.reducerPath]: productsApi.reducer,
  },
  preloadedState: {
    cart: { items: loadCartItems() },
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productsApi.middleware),
});

store.subscribe(() => {
  saveCartItems(store.getState().cart.items);
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
