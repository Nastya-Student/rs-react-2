import { Link } from 'react-router-dom';
import { CartItemRow } from '../components/CartItemRow.tsx';
import { clearCart } from '../store/cartSlice.ts';
import { useAppDispatch, useAppSelector } from '../store/hooks.ts';
import { selectCartItems } from '../store/selectors.ts';

export function CartPage() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);

  return (
    <section>
      <h1>Cart</h1>
      {items.length === 0 ? (
        <p>
          Your cart is empty. <Link to="/">Browse products</Link>
        </p>
      ) : (
        <>
          <ul className="cart-list">
            {items.map((item) => (
              <CartItemRow key={item.id} item={item} />
            ))}
          </ul>
          <button type="button" onClick={() => dispatch(clearCart())}>
            Clear cart
          </button>
        </>
      )}
    </section>
  );
}
