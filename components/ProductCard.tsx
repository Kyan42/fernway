"use client";

import { useState } from "react";
import type { CareLevel, Product } from "@/lib/products";
import { formatCents } from "@/lib/format";

const CARE_LABELS: Record<CareLevel, string> = {
  easy: "Easy",
  medium: "Medium",
  tricky: "Tricky",
};

const CARE_COLORS: Record<CareLevel, { bg: string; fg: string }> = {
  easy: { bg: "#e3efe0", fg: "#2c4f33" },
  medium: { bg: "#f5ecd7", fg: "#7a5c1e" },
  tricky: { bg: "#f6e2dd", fg: "#a4442f" },
};

interface ProductCardProps {
  product: Product;
  onCareBadgeClick?: (level: CareLevel) => void;
}

export default function ProductCard({
  product,
  onCareBadgeClick,
}: ProductCardProps) {
  const [adding, setAdding] = useState(false);
  const care = CARE_COLORS[product.careLevel];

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
        <button
          data-testid="care-badge"
          data-care={product.careLevel}
          onClick={() => onCareBadgeClick?.(product.careLevel)}
          style={{
            alignSelf: "flex-start",
            border: "none",
            borderRadius: 999,
            padding: "0.15rem 0.6rem",
            fontSize: "0.78rem",
            background: care.bg,
            color: care.fg,
          }}
        >
          {CARE_LABELS[product.careLevel]}
        </button>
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
