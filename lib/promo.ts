export interface PromoCode {
  code: string;
  kind: "percent" | "fixed";
  value: number; // percent (0-100) or cents
}

export const BUILT_IN_PROMOS: PromoCode[] = [
  { code: "FERN10", kind: "fixed", value: 1000 },
  { code: "PLANTPAL15", kind: "percent", value: 15 },
];

export function normalizeCode(code: string): string {
  return code.trim().toUpperCase();
}

export function findPromo(
  code: string,
  customPromos: PromoCode[] = [],
  expiredCodes: string[] = [],
): PromoCode | undefined {
  const normalized = normalizeCode(code);
  if (!normalized || expiredCodes.includes(normalized)) return undefined;
  return [...BUILT_IN_PROMOS, ...customPromos].find(
    (promo) => promo.code === normalized,
  );
}

export function discountFor(promo: PromoCode, subtotalCents: number): number {
  const raw =
    promo.kind === "percent"
      ? Math.round((subtotalCents * promo.value) / 100)
      : promo.value;
  return Math.max(0, Math.min(raw, subtotalCents));
}
