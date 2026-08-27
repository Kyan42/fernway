"use client";

import { useState } from "react";
import ProductCard from "@/components/ProductCard";
import { products, type CareLevel } from "@/lib/products";

export default function CatalogPage() {
  const [careFilter, setCareFilter] = useState<CareLevel | null>(null);

  const visible = careFilter
    ? products.filter((p) => p.careLevel === careFilter)
    : products;

  return (
    <>
      <h1 className="page-title">The catalog</h1>
      <p className="page-subtitle">
        Houseplants worth coming home to.
        {careFilter && (
          <>
            {" "}
            Showing <strong>{careFilter}</strong> care plants.{" "}
            <button
              className="remove-btn"
              onClick={() => setCareFilter(null)}
              data-testid="clear-care-filter"
            >
              Show all
            </button>
          </>
        )}
      </p>
      <div className="catalog-grid">
        {visible.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onCareBadgeClick={setCareFilter}
          />
        ))}
      </div>
    </>
  );
}
