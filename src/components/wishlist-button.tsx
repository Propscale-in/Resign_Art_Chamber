"use client";

import { useEffect, useState } from "react";
import { readWishlist, writeWishlist } from "@/lib/wishlist";

export default function WishlistButton({
  productSlug,
  productName,
  variant = "icon",
}: {
  productSlug: string;
  productName: string;
  variant?: "icon" | "action";
}) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSaved(readWishlist().includes(productSlug));
  }, [productSlug]);

  function toggleWishlist() {
    const current = readWishlist();
    const next = current.includes(productSlug)
      ? current.filter((slug) => slug !== productSlug)
      : [...current, productSlug];
    if (writeWishlist(next)) setSaved(next.includes(productSlug));
  }

  return (
    <button
      className={variant === "action" ? "btn ghost" : "wish"}
      type="button"
      aria-label={`${saved ? "Remove" : "Save"} ${productName} ${
        saved ? "from" : "to"
      } wishlist`}
      aria-pressed={saved}
      onClick={toggleWishlist}
    >
      {variant === "action" ? (
        "Save to wishlist"
      ) : (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
        </svg>
      )}
    </button>
  );
}
