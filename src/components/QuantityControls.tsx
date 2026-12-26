import { changeQuantity, removeFromCart } from '../store/cartSlice.ts';
import { useAppDispatch } from '../store/hooks.ts';

interface QuantityControlsProps {
  id: number;
  quantity: number;
}

export function QuantityControls({ id, quantity }: QuantityControlsProps) {
  const dispatch = useAppDispatch();

  return (
    <div className="quantity-controls">
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={() => dispatch(changeQuantity({ id, quantity: quantity - 1 }))}
      >
        -
      </button>
      <span data-testid={`quantity-${id}`}>{quantity}</span>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => dispatch(changeQuantity({ id, quantity: quantity + 1 }))}
      >
        +
      </button>
      <button type="button" onClick={() => dispatch(removeFromCart(id))}>
        remove
      </button>
    </div>
  );
}
