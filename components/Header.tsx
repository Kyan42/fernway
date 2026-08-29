"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { WISHLIST_EVENT, getWishlistState } from "@/lib/wishlist";

export default function Header() {
  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    const sync = (event: Event) => {
      const detail = (event as CustomEvent).detail;
      setSavedCount(detail?.saved?.length ?? 0);
    };
    // hydrate from storage, then stay in sync with the store
    sync(new CustomEvent(WISHLIST_EVENT, { detail: getWishlistState() }));
    window.addEventListener(WISHLIST_EVENT, sync);
    return () => window.removeEventListener(WISHLIST_EVENT, sync);
  }, []);

  return (
    <header className="site-header">
      <div className="container">
        <Link href="/" className="logo">
          Fernway
        </Link>
        <nav className="nav-links">
          <Link href="/">Catalog</Link>
          <Link href="/wishlist" data-testid="wishlist-link">
            Wishlist
            <span className="wishlist-badge" data-testid="wishlist-count">
              {savedCount}
            </span>
          </Link>
          <Link href="/cart" className="cart-link" data-testid="cart-link">
            Cart
          </Link>
        </nav>
      </div>
    </header>
  );
}
