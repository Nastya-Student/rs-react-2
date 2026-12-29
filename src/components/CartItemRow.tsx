import { useGetProductByIdQuery } from '../store/api.ts';
import type { CartItem } from '../store/cartSlice.ts';
import { QuantityControls } from './QuantityControls.tsx';

interface CartItemRowProps {
  item: CartItem;
}

export function CartItemRow({ item }: CartItemRowProps) {
  const { data: product, isLoading, isError } = useGetProductByIdQuery(item.id);

  if (isLoading) {
    return <li className="cart-item">Loading product #{item.id}...</li>;
  }

  if (isError || !product) {
    return <li className="cart-item">Product #{item.id} is unavailable</li>;
  }

  return (
    <li className="cart-item">
      <img src={product.image} alt={product.title} className="cart-thumb" />
      <div className="cart-item-info">
        <h2>{product.title}</h2>
        <p className="price">${product.price.toFixed(2)}</p>
      </div>
      <QuantityControls id={item.id} quantity={item.quantity} />
    </li>
  );
}
