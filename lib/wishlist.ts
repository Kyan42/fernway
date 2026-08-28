"use client";

/**
 * Client-side wishlist, persisted to localStorage. Components subscribe to
 * WISHLIST_EVENT and re-render from the event detail.
 */

export const WISHLIST_EVENT = "fernway:wishlist";

const STORAGE_KEY = "fernway.wishlist";

export interface WishlistState {
  items: string[];
}

export function getWishlistState(): WishlistState {
  if (typeof window === "undefined") return { items: [] };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const items = raw ? JSON.parse(raw) : [];
    return { items: Array.isArray(items) ? items : [] };
  } catch {
    return { items: [] };
  }
}

function write(state: WishlistState) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
  window.dispatchEvent(new CustomEvent(WISHLIST_EVENT, { detail: state }));
}

export function toggleWishlist(productId: string): WishlistState {
  const state = getWishlistState();
  const items = state.items.includes(productId)
    ? state.items.filter((id) => id !== productId)
    : [...state.items, productId];
  const next = { items };
  write(next);
  return next;
}

export function removeFromWishlist(productId: string): WishlistState {
  const state = getWishlistState();
  const next = { items: state.items.filter((id) => id !== productId) };
  write(next);
  return next;
}
