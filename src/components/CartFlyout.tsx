import { Link } from 'react-router-dom';
import { useGetProductsQuery } from '../store/api.ts';
import { useAppSelector } from '../store/hooks.ts';
import { selectCartCount, selectCartTotal } from '../store/selectors.ts';

export function CartFlyout() {
  const count = useAppSelector(selectCartCount);
  const total = useAppSelector(selectCartTotal);

  // Ensures product prices are in the RTK Query cache even after a reload on a non-product page.
  useGetProductsQuery(undefined, { skip: count === 0 });

  return (
    <aside className="cart-flyout" aria-label="Cart summary">
      <span>
        Cart: {count} {count === 1 ? 'item' : 'items'} · ${total.toFixed(2)}
      </span>
      <Link to="/cart">View cart</Link>
    </aside>
  );
}
