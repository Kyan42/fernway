import { shippingFor } from "./shipping";

export interface CartItem {
  productId: string;
  name: string;
  priceCents: number;
  qty: number;
}

export interface Totals {
  subtotalCents: number;
  shippingCents: number;
  totalCents: number;
}

export function lineTotal(item: CartItem): number {
  return item.priceCents * item.qty;
}

/** The one place order math happens. Every surface renders from this. */
export function computeTotals(items: CartItem[]): Totals {
  const subtotalCents = items.reduce((sum, item) => sum + lineTotal(item), 0);
  const shippingCents = items.length === 0 ? 0 : shippingFor(subtotalCents);
  return {
    subtotalCents,
    shippingCents,
    totalCents: subtotalCents + shippingCents,
  };
}
