"use client";

import type { Product } from "@/data/products";
import { useCart } from "./cart-provider";

export default function AddToCart({
  product,
  quantity = 1,
  className = "btn sm",
}: {
  product: Product;
  quantity?: number;
  className?: string;
}) {
  const { add } = useCart();
  const price = product.price;

  if (price === undefined) return null;

  return (
    <button
      className={className}
      type="button"
      onClick={() => {
        add(
          {
            slug: product.slug,
            name: product.name,
            price,
            image: product.image,
          },
          quantity,
        );
        alert("Added to your demo cart.");
      }}
    >
      Add to cart
    </button>
  );
}