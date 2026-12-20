// ─────────────────────────────────────────────────────────────
// ADAPTER: the only file that may need small edits for your project.
// It connects the checkout to (1) your product data and (2) your cart.
// If an import name below doesn't match your project, ask Copilot:
// "Fix src/lib/checkout-adapter.ts to use our product data and cart provider."
// ─────────────────────────────────────────────────────────────
"use client";

import { useEffect, useState } from "react";
import { PRODUCTS } from "@/data/products"; // ← your products array (slug, name, price, img)

export type CatalogItem = { slug: string; name: string; price: number; img: string };

/** Price list used by the browser for display only. The server re-checks every price. */
export function getProduct(slug: string): CatalogItem | undefined {
  const p = (PRODUCTS as any[]).find((x) => x.slug === slug);
  if (!p) return undefined;
  return { slug: p.slug, name: p.name, price: Number(p.price), img: p.img };
}

/**
 * Returns the cart as [{ slug, qty }] plus a clear() function.
 * Default: reads the same localStorage key your cart provider uses.
 * ⚠ If your cart provider exposes a hook (e.g. useCart()), replace this body with it.
 */
const CART_KEY = "rac-cart"; // ← change to your cart provider's localStorage key if different

export function useCheckoutCart() {
  const [items, setItems] = useState<{ slug: string; qty: number }[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(CART_KEY) || "{}");
      // Supports both { slug: qty } and [{ slug, qty }] shapes
      const list = Array.isArray(raw)
        ? raw.map((x: any) => ({ slug: String(x.slug), qty: Number(x.qty ?? x.quantity ?? 1) }))
        : Object.entries(raw).map(([slug, qty]) => ({ slug, qty: Number(qty) }));
      setItems(list.filter((x) => x.qty > 0));
    } catch {
      setItems([]);
    }
    setReady(true);
  }, []);

  const clear = () => {
    try { localStorage.removeItem(CART_KEY); } catch {}
    setItems([]);
    window.dispatchEvent(new Event("storage")); // lets the header count refresh
  };

  return { items, ready, clear };
}
