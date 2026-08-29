"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getProduct } from "@/lib/products";
import { formatCents } from "@/lib/format";
import {
  WISHLIST_EVENT,
  getWishlistState,
  removeFromWishlist,
} from "@/lib/wishlist";

export default function WishlistPage() {
  const [ids, setIds] = useState<string[] | null>(null);

  useEffect(() => {
    const sync = () => setIds(getWishlistState().items);
    sync();
    window.addEventListener(WISHLIST_EVENT, sync);
    return () => window.removeEventListener(WISHLIST_EVENT, sync);
  }, []);

  async function moveToCart(productId: string) {
    await fetch("/api/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId }),
    });
    removeFromWishlist(productId);
  }

  if (ids === null) {
    return <p className="page-subtitle">Loading wishlist…</p>;
  }

  const plants = ids
    .map((id) => getProduct(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  if (plants.length === 0) {
    return (
      <div className="empty-cart" data-testid="empty-wishlist">
        <h1 className="page-title">Nothing saved yet</h1>
        <p>
          Tap the heart on any plant in the <Link href="/">catalog</Link> and it
          will wait for you here.
        </p>
      </div>
    );
  }

  return (
    <>
      <h1 className="page-title">Your wishlist</h1>
      <p className="page-subtitle">Saved for a rainy (watering) day.</p>
      <div className="cart-lines" style={{ paddingBottom: "3rem" }}>
        {plants.map((plant) => (
          <div className="cart-line" key={plant.id} data-testid="wishlist-line">
            <div className="cart-line-art" aria-hidden>
              {plant.emoji}
            </div>
            <div className="cart-line-info">
              <p className="cart-line-name">{plant.name}</p>
              <p className="cart-line-unit">{formatCents(plant.priceCents)}</p>
            </div>
            <button
              className="add-btn"
              onClick={() => moveToCart(plant.id)}
              data-testid="move-to-cart"
            >
              Move to cart
            </button>
            <button
              className="remove-btn"
              onClick={() => removeFromWishlist(plant.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
