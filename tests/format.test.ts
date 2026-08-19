import { describe, it, expect } from "vitest";
import { formatCents } from "@/lib/format";

describe("formatCents", () => {
  it("formats zero", () => {
    expect(formatCents(0)).toBe("$0.00");
  });

  it("formats whole dollars", () => {
    expect(formatCents(3800)).toBe("$38.00");
  });

  it("pads single-digit cents", () => {
    expect(formatCents(1205)).toBe("$12.05");
  });

  it("formats negative amounts", () => {
    expect(formatCents(-1000)).toBe("-$10.00");
  });
});
