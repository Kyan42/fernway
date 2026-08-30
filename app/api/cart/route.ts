import { NextResponse } from "next/server";
import { appliedDiscountCents, readDb, writeDb } from "@/lib/db";
import { getProduct } from "@/lib/products";
import { computeTotals } from "@/lib/totals";

export async function GET() {
  const db = readDb();
  return NextResponse.json({
    items: db.cart,
    totals: computeTotals(db.cart, appliedDiscountCents(db)),
  });
}

export async function POST(request: Request) {
  const { productId } = await request.json();
  const product = getProduct(productId);
  if (!product) {
    return NextResponse.json({ error: "Unknown product" }, { status: 404 });
  }

  const db = readDb();
  const existing = db.cart.find((item) => item.productId === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    db.cart.push({
      productId: product.id,
      name: product.name,
      priceCents: product.priceCents,
      qty: 1,
    });
  }
  writeDb(db);

  return NextResponse.json({
    items: db.cart,
    totals: computeTotals(db.cart, appliedDiscountCents(db)),
  });
}

export async function PATCH(request: Request) {
  const { productId, qty } = await request.json();
  const db = readDb();
  const item = db.cart.find((line) => line.productId === productId);
  if (!item) {
    return NextResponse.json({ error: "Not in cart" }, { status: 404 });
  }

  item.qty = Math.max(1, Math.min(99, Number(qty) || 1));
  writeDb(db);

  return NextResponse.json({
    items: db.cart,
    totals: computeTotals(db.cart, appliedDiscountCents(db)),
  });
}

export async function DELETE(request: Request) {
  const { productId } = await request.json();
  const db = readDb();
  db.cart = db.cart.filter((line) => line.productId !== productId);
  writeDb(db);

  return NextResponse.json({
    items: db.cart,
    totals: computeTotals(db.cart, appliedDiscountCents(db)),
  });
}
