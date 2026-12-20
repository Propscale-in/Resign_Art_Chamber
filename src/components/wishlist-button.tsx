"use client";

import { useEffect, useState } from "react";

function readWishlist(): string[] {
  try {
    const stored: unknown = JSON.parse(
      localStorage.getItem("rac-wish") ?? "[]",
    );
    return Array.isArray(stored)
      ? stored.filter((slug): slug is string => typeof slug === "string")
      : [];
  } catch (error) {
    console.error("Failed to load the wishlist from local storage.", error);
    return [];
  }
}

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
    try {
      localStorage.setItem("rac-wish", JSON.stringify(next));
    } catch (error) {
      console.error("Failed to save the wishlist to local storage.", error);
    }
    setSaved(next.includes(productSlug));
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
