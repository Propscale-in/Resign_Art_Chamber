"use client";

import { useCart } from "@/components/cart-provider";
import { products, type Product } from "@/data/products";

type CheckoutProduct = Omit<Product, "price"> & { price: number };

export function getProduct(slug: string): CheckoutProduct | undefined {
  const product = products.find((candidate) => candidate.slug === slug);
  if (!product || typeof product.price !== "number") return undefined;
  return { ...product, price: product.price };
}

export function useCheckoutCart() {
  const { items: cartItems, loaded, clear } = useCart();

  return {
    items: cartItems.map(({ slug, qty }) => ({ slug, qty })),
    ready: loaded,
    clear,
  };
}
