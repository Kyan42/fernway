"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import OrderSummary from "@/components/OrderSummary";
import type { CartItem, Totals } from "@/lib/totals";

interface CartState {
  items: CartItem[];
  totals: Totals;
}

export default function CheckoutPage() {
  const router = useRouter();
  const [cart, setCart] = useState<CartState | null>(null);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");
  const [placing, setPlacing] = useState(false);

  useEffect(() => {
    fetch("/api/cart")
      .then((res) => res.json())
      .then(setCart);
  }, []);

  async function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    setPlacing(true);
    setError("");

    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, address }),
    });
    const data = await res.json();

    if (!res.ok) {
      setError(data.error ?? "Something went wrong");
      setPlacing(false);
      return;
    }

    router.push(`/orders/${data.order.id}`);
  }

  if (!cart) {
    return <p className="page-subtitle">Loading checkout…</p>;
  }

  if (cart.items.length === 0) {
    return (
      <div className="empty-cart">
        <h1 className="page-title">Nothing to check out</h1>
        <p>
          Your cart is empty. Head back to the <Link href="/">catalog</Link>.
        </p>
      </div>
    );
  }

  return (
    <>
      <h1 className="page-title">Checkout</h1>
      <p className="page-subtitle">Where should the plants go?</p>
      <div className="cart-layout">
        <form className="form-grid" onSubmit={placeOrder}>
          <label>
            Full name
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              data-testid="checkout-name"
            />
          </label>
          <label>
            Shipping address
            <input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
              data-testid="checkout-address"
            />
          </label>
          {error && <p className="form-error">{error}</p>}
          <button className="checkout-btn" disabled={placing} data-testid="place-order">
            {placing ? "Placing order…" : "Place order"}
          </button>
        </form>
        <OrderSummary totals={cart.totals} />
      </div>
    </>
  );
}
