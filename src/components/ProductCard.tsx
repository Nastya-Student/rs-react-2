import type { Product } from '../store/api.ts';
import { addToCart } from '../store/cartSlice.ts';
import { useAppDispatch, useAppSelector } from '../store/hooks.ts';
import { selectCartItemQuantity } from '../store/selectors.ts';
import { QuantityControls } from './QuantityControls.tsx';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch();
  const quantity = useAppSelector((state) => selectCartItemQuantity(state, product.id));

  return (
    <article className="product-card">
      <img src={product.image} alt={product.title} className="product-image" />
      <h2>{product.title}</h2>
      <p className="price">${product.price.toFixed(2)}</p>
      <p className="description">{product.description}</p>
      <div className="card-actions">
        {quantity === 0 ? (
          <button type="button" onClick={() => dispatch(addToCart(product.id))}>
            Add
          </button>
        ) : (
          <QuantityControls id={product.id} quantity={quantity} />
        )}
      </div>
    </article>
  );
}
