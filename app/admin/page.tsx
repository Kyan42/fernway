"use client";

import { useCallback, useEffect, useState } from "react";
import type { PromoCode } from "@/lib/promo";

interface PromoListing {
  promos: PromoCode[];
  expiredCodes: string[];
}

export default function AdminPage() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const [listing, setListing] = useState<PromoListing | null>(null);
  const [newCode, setNewCode] = useState("");
  const [newKind, setNewKind] = useState<"fixed" | "percent">("fixed");
  const [newValue, setNewValue] = useState("");

  const loadPromos = useCallback(async () => {
    const res = await fetch("/api/promo");
    if (res.ok) setListing(await res.json());
  }, []);

  useEffect(() => {
    fetch("/api/admin/login")
      .then((res) => {
        setAuthed(res.ok);
        if (res.ok) loadPromos();
      })
      .catch(() => setAuthed(false));
  }, [loadPromos]);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      setAuthed(true);
      loadPromos();
    } else {
      const data = await res.json();
      setError(data.error ?? "Login failed");
    }
  }

  async function createPromo(e: React.FormEvent) {
    e.preventDefault();
    const value =
      newKind === "fixed"
        ? Math.round(parseFloat(newValue) * 100)
        : parseInt(newValue, 10);
    const res = await fetch("/api/promo", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: newCode, kind: newKind, value }),
    });
    if (res.ok) {
      setNewCode("");
      setNewValue("");
      loadPromos();
    }
  }

  async function expirePromo(code: string) {
    await fetch("/api/promo", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code }),
    });
    loadPromos();
  }

  if (authed === null) {
    return <p className="page-subtitle">Checking session…</p>;
  }

  if (!authed) {
    return (
      <div className="admin-panel">
        <h1 className="page-title">Admin</h1>
        <p className="page-subtitle">Sign in to manage the shop.</p>
        <form className="form-grid" onSubmit={login} data-testid="admin-login">
          <label>
            Admin password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              data-testid="admin-password"
            />
          </label>
          {error && <p className="form-error">{error}</p>}
          <button className="checkout-btn">Sign in</button>
        </form>
      </div>
    );
  }

  return (
    <div className="admin-panel">
      <h1 className="page-title">Promo codes</h1>
      <p className="page-subtitle">Create codes, expire the ones that leaked.</p>

      {listing && (
        <div className="cart-lines" data-testid="promo-list">
          {listing.promos.map((promo) => {
            const expired = listing.expiredCodes.includes(promo.code);
            return (
              <div className="cart-line" key={promo.code}>
                <div className="cart-line-info">
                  <p className="cart-line-name">
                    {promo.code}
                    {expired && " (expired)"}
                  </p>
                  <p className="cart-line-unit">
                    {promo.kind === "fixed"
                      ? `$${(promo.value / 100).toFixed(2)} off`
                      : `${promo.value}% off`}
                  </p>
                </div>
                {!expired && (
                  <button
                    className="remove-btn"
                    onClick={() => expirePromo(promo.code)}
                    data-testid="expire-promo"
                  >
                    Expire
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

      <h2 className="page-title" style={{ fontSize: "1.2rem" }}>
        New code
      </h2>
      <form className="form-grid" onSubmit={createPromo} data-testid="promo-create">
        <label>
          Code
          <input
            value={newCode}
            onChange={(e) => setNewCode(e.target.value)}
            required
          />
        </label>
        <label>
          Type
          <select
            value={newKind}
            onChange={(e) => setNewKind(e.target.value as "fixed" | "percent")}
            style={{
              padding: "0.55rem 0.7rem",
              border: "1px solid var(--line)",
              borderRadius: 6,
              fontFamily: "inherit",
              fontSize: "1rem",
              background: "var(--surface)",
            }}
          >
            <option value="fixed">Dollars off</option>
            <option value="percent">Percent off</option>
          </select>
        </label>
        <label>
          {newKind === "fixed" ? "Amount (dollars)" : "Percent"}
          <input
            value={newValue}
            onChange={(e) => setNewValue(e.target.value)}
            required
            inputMode="decimal"
          />
        </label>
        <button className="checkout-btn">Create promo</button>
      </form>
    </div>
  );
}
