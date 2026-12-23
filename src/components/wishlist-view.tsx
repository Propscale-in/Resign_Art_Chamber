"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Breadcrumbs from "@/components/breadcrumbs";
import ProductCard from "@/components/product-card";
import { products } from "@/data/products";
import { readWishlist, WISHLIST_CHANGE_EVENT } from "@/lib/wishlist";

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Wishlist", href: "/wishlist/" },
];

export default function WishlistView() {
  const [savedSlugs, setSavedSlugs] = useState<string[] | null>(null);

  useEffect(() => {
    const updateWishlist = () => setSavedSlugs(readWishlist());
    updateWishlist();
    window.addEventListener(WISHLIST_CHANGE_EVENT, updateWishlist);
    window.addEventListener("storage", updateWishlist);

    return () => {
      window.removeEventListener(WISHLIST_CHANGE_EVENT, updateWishlist);
      window.removeEventListener("storage", updateWishlist);
    };
  }, []);

  const savedProducts =
    savedSlugs === null
      ? []
      : savedSlugs
          .map((slug) => products.find((product) => product.slug === slug))
          .filter((product) => product !== undefined);

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <section className="band top">
        <div className="wrap">
          <div className="sec-head">
            <h1>Your wishlist</h1>
            <p>Keep the resin art you love together in one place.</p>
          </div>
          {savedSlugs === null ? null : savedProducts.length > 0 ? (
            <div className="grid">
              {savedProducts.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          ) : (
            <div className="cart-empty">
              <h2>Your wishlist is empty</h2>
              <p>Save your favourite pieces and they will appear here.</p>
              <Link className="btn" href="/shop/">
                Explore the shop
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
