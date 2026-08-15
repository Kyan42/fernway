import { notFound } from "next/navigation";
import Link from "next/link";
import { readDb } from "@/lib/db";
import OrderSummary from "@/components/OrderSummary";
import { formatCents } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function OrderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const db = readDb();
  const order = db.orders.find((o) => o.id === id);
  if (!order) notFound();

  return (
    <div className="confirmation">
      <h1 className="page-title">Order confirmed 🌿</h1>
      <p className="order-id">Order {order.id}</p>
      <p>
        Thanks, {order.name}. {order.items.length}{" "}
        {order.items.length === 1 ? "plant is" : "plants are"} on the way to{" "}
        {order.address}.
      </p>
      <div className="order-summary">
        <h2>What you ordered</h2>
        {order.items.map((item) => (
          <div className="summary-row" key={item.productId}>
            <span>
              {item.name} × {item.qty}
            </span>
            <span>{formatCents(item.priceCents * item.qty)}</span>
          </div>
        ))}
        <div className="summary-row total">
          <span>Total</span>
          <span data-testid="order-total">{formatCents(order.totalCents)}</span>
        </div>
      </div>
      <p style={{ marginTop: "1.5rem" }}>
        <Link href="/">Back to the catalog</Link>
      </p>
    </div>
  );
}
