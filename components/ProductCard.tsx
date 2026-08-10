"use client";

import { useState } from "react";
import type { Product } from "@/lib/products";
import { formatCents } from "@/lib/format";

export default function ProductCard({ product }: { product: Product }) {
  const [adding, setAdding] = useState(false);

  async function addToCart() {
    setAdding(true);
    await fetch("/api/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId: product.id }),
    });
    setAdding(false);
  }

  return (
    <article className="product-card" data-testid="product-card">
      <div className="product-art" aria-hidden>
        {product.emoji}
      </div>
      <div className="product-body">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-latin">{product.latin}</p>
        <p className="product-price">{formatCents(product.priceCents)}</p>
        <button
          className="add-btn"
          onClick={addToCart}
          disabled={adding}
          data-testid="add-to-cart"
        >
          {adding ? "Adding…" : "Add to cart"}
        </button>
      </div>
    </article>
  );
}
