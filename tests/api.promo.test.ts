import { describe, it, expect, beforeEach } from "vitest";
import { POST } from "@/app/api/promo/route";
import { writeDb } from "@/lib/db";

function promoRequest(code: string): Request {
  return new Request("http://localhost:3000/api/promo", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code }),
  });
}

beforeEach(() => {
  writeDb({
    cart: [{ productId: "monstera", name: "Monstera", priceCents: 3800, qty: 1 }],
    orders: [],
    appliedPromo: null,
    promos: [],
    expiredCodes: [],
  });
});

describe("POST /api/promo", () => {
  it("applies a valid fixed-amount code", async () => {
    const res = await POST(promoRequest("FERN10"));
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.valid).toBe(true);
    expect(data.code).toBe("FERN10");
    expect(data.discountCents).toBe(1000);
  });

  it("is case-insensitive", async () => {
    const res = await POST(promoRequest("fern10"));
    expect(res.status).toBe(200);
  });

  it("rejects an unknown code", async () => {
    const res = await POST(promoRequest("NOTACODE"));
    expect(res.status).toBe(400);
    const data = await res.json();
    expect(data.valid).toBe(false);
  });
});
