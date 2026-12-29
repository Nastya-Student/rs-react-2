import { useGetProductsQuery } from '../store/api.ts';
import { ProductCard } from '../components/ProductCard.tsx';

export function HomePage() {
  const { data: products = [], isLoading, isError } = useGetProductsQuery();

  return (
    <section>
      <h1>Products</h1>
      {isLoading && <p>Loading products...</p>}
      {isError && <p>Could not load products.</p>}
      {!isLoading && !isError && (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
