import { describe, it, expect } from "vitest";
import { computeTotals, lineTotal, type CartItem } from "@/lib/totals";

const line = (priceCents: number, qty: number): CartItem => ({
  productId: "p",
  name: "Plant",
  priceCents,
  qty,
});

describe("lineTotal", () => {
  it("multiplies unit price by quantity", () => {
    expect(lineTotal(line(1800, 3))).toBe(5400);
  });
});

describe("computeTotals", () => {
  it("returns zero for an empty cart", () => {
    const totals = computeTotals([]);
    expect(totals.subtotalCents).toBe(0);
    expect(totals.totalCents).toBe(0);
  });

  it("sums line totals into the subtotal", () => {
    const totals = computeTotals([line(1800, 2), line(2400, 1)]);
    expect(totals.subtotalCents).toBe(6000);
  });
});
