"use client";

import type { CartItem } from "@/lib/totals";
import { lineTotal } from "@/lib/totals";
import { formatCents } from "@/lib/format";
import { getProduct } from "@/lib/products";

interface CartLineProps {
  item: CartItem;
  onQtyChange: (productId: string, qty: number) => void;
  onRemove: (productId: string) => void;
}

export default function CartLine({ item, onQtyChange, onRemove }: CartLineProps) {
  const product = getProduct(item.productId);

  return (
    <div className="cart-line" data-testid="cart-line">
      <div className="cart-line-art" aria-hidden>
        {product?.emoji ?? "🪴"}
      </div>
      <div className="cart-line-info">
        <p className="cart-line-name">{item.name}</p>
        <p className="cart-line-unit">{formatCents(item.priceCents)} each</p>
      </div>
      <div className="qty-stepper" data-testid="qty-stepper">
        <button
          aria-label="Decrease quantity"
          onClick={() => onQtyChange(item.productId, item.qty - 1)}
          disabled={item.qty <= 1}
        >
          −
        </button>
        <span data-testid="qty">{item.qty}</span>
        <button
          aria-label="Increase quantity"
          onClick={() => onQtyChange(item.productId, item.qty + 1)}
        >
          +
        </button>
      </div>
      <span className="cart-line-total" data-testid="line-total">
        {formatCents(lineTotal(item))}
      </span>
      <button className="remove-btn" onClick={() => onRemove(item.productId)}>
        Remove
      </button>
    </div>
  );
}
