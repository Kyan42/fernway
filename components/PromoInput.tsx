"use client";

import { useState } from "react";
import { formatCents } from "@/lib/format";

interface PromoInputProps {
  /** Called after a code is applied so the surface can refresh its totals. */
  onApplied: () => void;
}

export default function PromoInput({ onApplied }: PromoInputProps) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [applied, setApplied] = useState<{
    code: string;
    discountCents: number;
  } | null>(null);

  async function apply() {
    if (!code.trim() || applied?.code === code.trim().toUpperCase()) return;
    setError("");

    const res = await fetch("/api/promo", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code }),
    });
    const data = await res.json();

    if (!res.ok) {
      // keep the field contents so the shopper can fix a typo
      setError(data.error ?? "That code isn’t valid");
      setApplied(null);
      return;
    }

    setApplied({ code: data.code, discountCents: data.discountCents });
    onApplied();
  }

  return (
    <div className="promo-input" data-testid="promo-input">
      <label>
        Promo code
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onBlur={apply}
          placeholder="e.g. FERN10"
          data-testid="promo-code"
        />
      </label>
      {error && (
        <p className="form-error" data-testid="promo-error">
          {error}
        </p>
      )}
      {applied && (
        <p className="promo-applied" data-testid="promo-applied">
          {applied.code} applied — you save {formatCents(applied.discountCents)}
        </p>
      )}
    </div>
  );
}
