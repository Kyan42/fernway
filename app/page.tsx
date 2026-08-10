import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

export default function CatalogPage() {
  return (
    <>
      <h1 className="page-title">The catalog</h1>
      <p className="page-subtitle">Houseplants worth coming home to.</p>
      <div className="catalog-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}
