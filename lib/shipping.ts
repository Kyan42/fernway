/** Orders at or above this subtotal ship free. */
export const FREE_SHIPPING_THRESHOLD_CENTS = 5000;

/** Flat rate applied below the free shipping threshold. */
export const FLAT_SHIPPING_CENTS = 599;

export function shippingFor(amountCents: number): number {
  return amountCents >= FREE_SHIPPING_THRESHOLD_CENTS ? 0 : FLAT_SHIPPING_CENTS;
}
