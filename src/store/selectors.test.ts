import { configureStore } from '@reduxjs/toolkit';
import { productsApi, type Product } from './api.ts';
import cartReducer, { addToCart, changeQuantity } from './cartSlice.ts';
import {
  selectCartCount,
  selectCartItemQuantity,
  selectCartTotal,
  selectProductById,
} from './selectors.ts';

const product: Product = {
  id: 1,
  title: 'Test product',
  price: 12.5,
  description: 'A product for tests',
  category: 'test',
  image: 'https://example.com/image.png',
  rating: { rate: 4, count: 10 },
};

function createTestStore() {
  return configureStore({
    reducer: {
      cart: cartReducer,
      [productsApi.reducerPath]: productsApi.reducer,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(productsApi.middleware),
  });
}

describe('cart selectors', () => {
  it('derives count and per-product quantity from cart state', () => {
    const store = createTestStore();
    store.dispatch(addToCart(1));
    store.dispatch(changeQuantity({ id: 1, quantity: 3 }));

    expect(selectCartCount(store.getState())).toBe(3);
    expect(selectCartItemQuantity(store.getState(), 1)).toBe(3);
    expect(selectCartItemQuantity(store.getState(), 99)).toBe(0);
  });

  it('derives the total from cached product prices and cart quantities', async () => {
    const store = createTestStore();
    await store.dispatch(productsApi.util.upsertQueryData('getProductById', 1, product));
    store.dispatch(addToCart(1));
    store.dispatch(changeQuantity({ id: 1, quantity: 2 }));

    expect(selectProductById(store.getState(), 1)).toEqual(product);
    expect(selectCartTotal(store.getState())).toBe(25);
  });

  it('ignores cart items whose product is not cached yet', () => {
    const store = createTestStore();
    store.dispatch(addToCart(42));
    expect(selectCartTotal(store.getState())).toBe(0);
  });
});
