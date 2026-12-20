// Server-side price lookup. Prices ALWAYS come from here, never from the browser.
import { PRODUCTS } from "@/data/products"; // ← same products array as the adapter

export function serverPrice(slug: string): { name: string; price: number } | null {
  const p = (PRODUCTS as any[]).find((x) => x.slug === slug);
  if (!p || !Number.isFinite(Number(p.price)) || Number(p.price) <= 0) return null;
  return { name: String(p.name), price: Number(p.price) };
}

export const SHIPPING_FEE = Math.max(0, Number(process.env.SHIPPING_FEE_INR || 0));
