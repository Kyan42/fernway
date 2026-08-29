import type { Totals } from "@/lib/totals";
import { formatCents } from "@/lib/format";
import { FREE_SHIPPING_THRESHOLD_CENTS } from "@/lib/shipping";

export default function OrderSummary({ totals }: { totals: Totals }) {
  return (
    <div className="order-summary">
      <h2>Order summary</h2>
      <div className="summary-row">
        <span>Subtotal</span>
        <span data-testid="subtotal">{formatCents(totals.subtotalCents)}</span>
      </div>
      {totals.discountCents > 0 && (
        <div className="summary-row">
          <span>Discount</span>
          <span data-testid="discount">
            −{formatCents(totals.discountCents)}
          </span>
        </div>
      )}
      <div className="summary-row">
        <span>Shipping</span>
        <span data-testid="shipping">{formatCents(totals.shippingCents)}</span>
      </div>
      <div className="summary-row total">
        <span>Total</span>
        <span data-testid="order-total">{formatCents(totals.totalCents)}</span>
      </div>
      <p className="summary-note">
        Free shipping on orders over{" "}
        {formatCents(FREE_SHIPPING_THRESHOLD_CENTS)}.
      </p>
    </div>
  );
}
