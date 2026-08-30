import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { readDb, writeDb } from "@/lib/db";
import {
  BUILT_IN_PROMOS,
  discountFor,
  findPromo,
  normalizeCode,
  type PromoCode,
} from "@/lib/promo";
import { computeTotals } from "@/lib/totals";

async function isAdmin(): Promise<boolean> {
  const jar = await cookies();
  return jar.get("fernway_admin")?.value === "1";
}

/** Apply a promo code to the current cart. */
export async function POST(request: Request) {
  const { code } = await request.json();
  const db = readDb();
  const promo = findPromo(code ?? "", db.promos, db.expiredCodes);

  if (!promo) {
    return NextResponse.json(
      { valid: false, error: "That code isn’t valid" },
      { status: 400 },
    );
  }

  db.appliedPromo = promo.code;
  writeDb(db);

  const subtotal = computeTotals(db.cart).subtotalCents;
  return NextResponse.json({
    valid: true,
    code: promo.code,
    discountCents: discountFor(promo, subtotal),
  });
}

/** List promo codes (admin). */
export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Admin only" }, { status: 401 });
  }
  const db = readDb();
  return NextResponse.json({
    promos: [...BUILT_IN_PROMOS, ...db.promos],
    expiredCodes: db.expiredCodes,
  });
}

/** Create a promo code (admin). */
export async function PUT(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Admin only" }, { status: 401 });
  }

  const { code, kind, value } = await request.json();
  const normalized = normalizeCode(code ?? "");
  if (!normalized || !["percent", "fixed"].includes(kind) || !(value > 0)) {
    return NextResponse.json({ error: "Invalid promo" }, { status: 400 });
  }

  const db = readDb();
  const promo: PromoCode = { code: normalized, kind, value };
  db.promos = [...db.promos.filter((p) => p.code !== normalized), promo];
  db.expiredCodes = db.expiredCodes.filter((c) => c !== normalized);
  writeDb(db);

  return NextResponse.json({ promo });
}

/** Expire a promo code (admin). */
export async function DELETE(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Admin only" }, { status: 401 });
  }

  const { code } = await request.json();
  const normalized = normalizeCode(code ?? "");
  const db = readDb();
  if (!db.expiredCodes.includes(normalized)) {
    db.expiredCodes.push(normalized);
  }
  if (db.appliedPromo === normalized) {
    db.appliedPromo = null;
  }
  writeDb(db);

  return NextResponse.json({ expired: normalized });
}
