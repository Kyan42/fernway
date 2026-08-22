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
    expect(totals.shippingCents).toBe(0);
    expect(totals.totalCents).toBe(0);
  });

  it("sums line totals into the subtotal", () => {
    const totals = computeTotals([line(1800, 2), line(2400, 1)]);
    expect(totals.subtotalCents).toBe(6000);
  });

  it("charges flat shipping on small orders", () => {
    const totals = computeTotals([line(1800, 1)]);
    expect(totals.shippingCents).toBe(599);
    expect(totals.totalCents).toBe(2399);
  });

  it("ships free over the threshold", () => {
    const totals = computeTotals([line(3800, 2)]);
    expect(totals.shippingCents).toBe(0);
    expect(totals.totalCents).toBe(7600);
  });
});
