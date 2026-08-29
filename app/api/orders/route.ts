import { NextResponse } from "next/server";
import { appliedDiscountCents, readDb, writeDb } from "@/lib/db";
import { computeTotals } from "@/lib/totals";

export async function POST(request: Request) {
  const { name, address } = await request.json();
  if (!name || !address) {
    return NextResponse.json(
      { error: "Name and address are required" },
      { status: 400 },
    );
  }

  const db = readDb();
  if (db.cart.length === 0) {
    return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
  }

  const totals = computeTotals(db.cart, appliedDiscountCents(db));
  const order = {
    id: `FW-${(db.orders.length + 1001).toString()}`,
    items: db.cart,
    name,
    address,
    subtotalCents: totals.subtotalCents,
    totalCents: totals.totalCents,
    placedAt: new Date().toISOString(),
  };

  db.orders.push(order);
  db.cart = [];
  db.appliedPromo = null;
  writeDb(db);

  return NextResponse.json({ order });
}

export async function GET() {
  const db = readDb();
  return NextResponse.json({ orders: db.orders });
}
