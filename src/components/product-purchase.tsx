"use client";

import { useState } from "react";
import type { Product } from "@/data/products";
import AddToCart from "./add-to-cart";
import WishlistButton from "./wishlist-button";

export default function ProductPurchase({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);

  function updateQuantity(value: number) {
    setQuantity(Math.max(1, Math.min(10, value || 1)));
  }

  return (
    <>
      <div className="qty">
        <label htmlFor="qty">Quantity</label>
        <div className="qty-ctl">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => updateQuantity(quantity - 1)}
          >
            −
          </button>
          <input
            id="qty"
            type="number"
            min="1"
            max="10"
            value={quantity}
            inputMode="numeric"
            onChange={(event) => updateQuantity(Number(event.target.value))}
          />
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => updateQuantity(quantity + 1)}
          >
            +
          </button>
        </div>
      </div>
      <div className="actions">
        <AddToCart product={product} quantity={quantity} className="btn" />
        <WishlistButton
          productSlug={product.slug}
          productName={product.name}
          variant="action"
        />
      </div>
    </>
  );
}
