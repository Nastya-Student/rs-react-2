import { loadCartItems, saveCartItems } from './persistence.ts';

describe('cart persistence', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('saves and reloads cart items', () => {
    const items = [
      { id: 1, quantity: 2 },
      { id: 3, quantity: 1 },
    ];
    saveCartItems(items);
    expect(loadCartItems()).toEqual(items);
  });

  it('returns an empty array when storage is empty or corrupted', () => {
    expect(loadCartItems()).toEqual([]);
    localStorage.setItem('mini-shop-cart', '{not json');
    expect(loadCartItems()).toEqual([]);
    localStorage.setItem('mini-shop-cart', '{"id":1}');
    expect(loadCartItems()).toEqual([]);
  });

  it('drops invalid entries from a stored array', () => {
    localStorage.setItem(
      'mini-shop-cart',
      JSON.stringify([
        { id: 1, quantity: 2 },
        { id: 'bad', quantity: 1 },
        { id: 2, quantity: 0 },
        null,
      ]),
    );
    expect(loadCartItems()).toEqual([{ id: 1, quantity: 2 }]);
  });
});
