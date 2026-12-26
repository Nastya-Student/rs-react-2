import cartReducer, {
  addToCart,
  changeQuantity,
  clearCart,
  removeFromCart,
  type CartState,
} from './cartSlice.ts';

const withItems = (items: CartState['items']): CartState => ({ items });

describe('cartSlice', () => {
  it('adds a new product with quantity 1', () => {
    const next = cartReducer(withItems([]), addToCart(1));
    expect(next.items).toEqual([{ id: 1, quantity: 1 }]);
  });

  it('increases quantity when the product is already in the cart', () => {
    const next = cartReducer(withItems([{ id: 1, quantity: 2 }]), addToCart(1));
    expect(next.items).toEqual([{ id: 1, quantity: 3 }]);
  });

  it('changes quantity and removes the item at 0 or below', () => {
    const state = withItems([
      { id: 1, quantity: 2 },
      { id: 2, quantity: 1 },
    ]);
    expect(cartReducer(state, changeQuantity({ id: 1, quantity: 5 })).items).toEqual([
      { id: 1, quantity: 5 },
      { id: 2, quantity: 1 },
    ]);
    expect(cartReducer(state, changeQuantity({ id: 1, quantity: 0 })).items).toEqual([
      { id: 2, quantity: 1 },
    ]);
    expect(cartReducer(state, changeQuantity({ id: 99, quantity: 3 })).items).toEqual(state.items);
  });

  it('removes a product and clears the cart', () => {
    const state = withItems([
      { id: 1, quantity: 2 },
      { id: 2, quantity: 1 },
    ]);
    expect(cartReducer(state, removeFromCart(1)).items).toEqual([{ id: 2, quantity: 1 }]);
    expect(cartReducer(state, clearCart()).items).toEqual([]);
  });

  it('starts with an empty cart', () => {
    expect(cartReducer(undefined, { type: 'init' }).items).toEqual([]);
  });
});
