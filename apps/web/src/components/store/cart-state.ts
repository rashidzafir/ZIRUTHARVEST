"use client";

import { productById, type CartLine } from "@zirut/commerce";

const key = "zirut-cart";
const empty: CartLine[] = [];
let snapshot = empty;
let storageValue: string | null | undefined;
const listeners = new Set<() => void>();

function normalize(value: unknown): CartLine[] {
  if (!Array.isArray(value)) return empty;
  const lines = new Map<string, CartLine>();
  for (const entry of value.slice(0, 50)) {
    if (!entry || typeof entry !== "object") continue;
    const { productId = entry.id, size, quantity = entry.qty } = entry;
    const product = productById.get(productId);
    if (
      !product?.inStock ||
      !product.sizes.includes(size) ||
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > 99
    )
      continue;
    const sku = JSON.stringify([productId, size]);
    const count = Math.min(99, quantity + (lines.get(sku)?.quantity ?? 0));
    lines.set(sku, { productId, size, quantity: count });
  }
  return Array.from(lines.values());
}

export function getCart() {
  try {
    const value =
      localStorage.getItem(key) ?? localStorage.getItem("zirut-enquiry-cart");
    if (value !== storageValue) {
      storageValue = value;
      snapshot = normalize(value ? JSON.parse(value) : null);
    }
  } catch {
    /* The cart is still usable in memory. */
  }
  return snapshot;
}

export function emptyCart() {
  return empty;
}
function notify() {
  listeners.forEach((listener) => listener());
}
export function subscribeCart(listener: () => void) {
  if (listeners.size === 0) window.addEventListener("storage", notify);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", notify);
  };
}
export function setCart(lines: CartLine[]) {
  snapshot = normalize(lines);
  try {
    const value = JSON.stringify(snapshot);
    localStorage.setItem(key, value);
    storageValue = value;
  } catch {
    /* The cart is still usable in memory. */
  }
  notify();
}
