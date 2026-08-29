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
    <div className="cart-card" data-testid="cart-line">
      <div className="cart-card-thumb" aria-hidden>
        {product?.emoji ?? "🪴"}
      </div>
      <div className="cart-card-main">
        <div className="cart-card-top">
          <p className="cart-card-name">{item.name}</p>
          <button
            className="cart-card-remove"
            aria-label={`Remove ${item.name} from cart`}
            title="Remove"
            onClick={() => onRemove(item.productId)}
          >
            ×
          </button>
        </div>
        <p className="cart-card-latin">{product?.latin}</p>
        <div className="cart-card-bottom">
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
          <p className="cart-card-price">
            <span className="cart-card-unit">
              {formatCents(item.priceCents)} each ·
            </span>{" "}
            <strong data-testid="line-total">{formatCents(lineTotal(item))}</strong>
          </p>
        </div>
      </div>
    </div>
  );
}
