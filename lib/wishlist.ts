"use client";

/**
 * Client-side wishlist, persisted to localStorage. Components subscribe to
 * WISHLIST_EVENT and re-render from the event detail.
 */

export const WISHLIST_EVENT = "fernway:wishlist";

const STORAGE_KEY = "fernway.wishlist";

export interface WishlistState {
  saved: string[];
}

export function getWishlistState(): WishlistState {
  if (typeof window === "undefined") return { saved: [] };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const saved = raw ? JSON.parse(raw) : [];
    return { saved: Array.isArray(saved) ? saved : [] };
  } catch {
    return { saved: [] };
  }
}

function write(state: WishlistState) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.saved));
  window.dispatchEvent(new CustomEvent(WISHLIST_EVENT, { detail: state }));
}

export function toggleWishlist(productId: string): WishlistState {
  const state = getWishlistState();
  const saved = state.saved.includes(productId)
    ? state.saved.filter((id) => id !== productId)
    : [...state.saved, productId];
  const next = { saved };
  write(next);
  return next;
}

export function removeFromWishlist(productId: string): WishlistState {
  const state = getWishlistState();
  const next = { saved: state.saved.filter((id) => id !== productId) };
  write(next);
  return next;
}
