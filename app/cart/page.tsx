"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import CartLine from "@/components/CartLine";
import OrderSummary from "@/components/OrderSummary";
import PromoInput from "@/components/PromoInput";
import type { CartItem, Totals } from "@/lib/totals";

interface CartState {
  items: CartItem[];
  totals: Totals;
}

export default function CartPage() {
  const [cart, setCart] = useState<CartState | null>(null);

  const load = useCallback(async () => {
    const res = await fetch("/api/cart");
    setCart(await res.json());
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function changeQty(productId: string, qty: number) {
    const res = await fetch("/api/cart", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, qty }),
    });
    setCart(await res.json());
  }

  async function removeLine(productId: string) {
    const res = await fetch("/api/cart", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId }),
    });
    setCart(await res.json());
  }

  if (!cart) {
    return <p className="page-subtitle">Loading cart…</p>;
  }

  if (cart.items.length === 0) {
    return (
      <div className="empty-cart" data-testid="empty-cart">
        <h1 className="page-title">Your cart is empty</h1>
        <p>
          Go find something leafy in the <Link href="/">catalog</Link>.
        </p>
      </div>
    );
  }

  return (
    <>
      <h1 className="page-title">Your cart</h1>
      <p className="page-subtitle">
        {cart.items.length} {cart.items.length === 1 ? "plant" : "plants"} waiting
        on you.
      </p>
      <div className="cart-layout">
        <div className="cart-lines">
          {cart.items.map((item) => (
            <CartLine
              key={item.productId}
              item={item}
              onQtyChange={changeQty}
              onRemove={removeLine}
            />
          ))}
        </div>
        <div>
          <OrderSummary totals={cart.totals} />
          <PromoInput onApplied={load} />
          <Link href="/checkout" className="checkout-btn">
            Check out
          </Link>
        </div>
      </div>
    </>
  );
}
