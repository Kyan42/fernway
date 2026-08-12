import type { Totals } from "@/lib/totals";
import { formatCents } from "@/lib/format";

export default function OrderSummary({ totals }: { totals: Totals }) {
  return (
    <div className="order-summary">
      <h2>Order summary</h2>
      <div className="summary-row">
        <span>Subtotal</span>
        <span data-testid="subtotal">{formatCents(totals.subtotalCents)}</span>
      </div>
      <div className="summary-row total">
        <span>Total</span>
        <span data-testid="order-total">{formatCents(totals.totalCents)}</span>
      </div>
    </div>
  );
}
